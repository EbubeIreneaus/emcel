const IMAGE_CDN = 'https://static.wixstatic.com/media/'
const VIDEO_CDN = 'https://video.wixstatic.com/'

function originalImageUrl(url: string) {
  const match = url.match(/(?:https?:\/\/[^/]+)?\/?media\/([^/?#]+)(?:\/v1\/|$)/i)
  return match ? `${IMAGE_CDN}${match[1]}` : url
}

function replaceAttribute(attributes: string, name: string, value: string) {
  const pattern = new RegExp(`\\s${name}(?:\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+))?`, 'i')
  return `${attributes.replace(pattern, '')} ${name}="${value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`
}

function removeAttribute(attributes: string, name: string) {
  return attributes.replace(new RegExp(`\\s${name}(?:\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+))?`, 'i'), '')
}

function videoInfo(attributes: string) {
  const match = attributes.match(/\bdata-video-info=(['"])(.*?)\1/i)
  if (!match) return null

  try {
    const json = match[2]
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/&#39;|&#x27;/g, "'")
    return JSON.parse(json) as {
      qualities?: Array<{ quality?: string; url?: string }>
    }
  } catch {
    return null
  }
}

function nativeVideo(attributes: string, contents: string) {
  const info = videoInfo(attributes)
  const qualities = info?.qualities || []
  const bestQuality = qualities
    .filter((quality) => quality.url)
    .sort((left, right) => Number.parseInt(right.quality || '0', 10) - Number.parseInt(left.quality || '0', 10))[0]
  if (!bestQuality?.url) return `<wix-video${attributes}>${contents}</wix-video>`

  const posterMatch = contents.match(/<img\b[^>]*\bsrc=(['"])(.*?)\1[^>]*>/i)
  const poster = posterMatch ? originalImageUrl(posterMatch[2]) : ''
  const source = new URL(bestQuality.url, VIDEO_CDN).href
  const withoutWixPoster = contents.replace(/<wow-image\b[^>]*>[\s\S]*?<\/wow-image>/gi, '')
  const videoMarkup = withoutWixPoster.replace(/<video\b([^>]*)>/i, (_tag, rawAttributes: string) => {
    let videoAttributes = rawAttributes
    const classMatch = videoAttributes.match(/\bclass=(['"])(.*?)\1/i)
    const classes = (classMatch?.[2] || '').split(/\s+/).filter((name) => name && name !== 'X9nqm0')
    if (!classes.includes('emcel-native-video')) classes.push('emcel-native-video')
    videoAttributes = replaceAttribute(videoAttributes, 'class', classes.join(' '))
    videoAttributes = replaceAttribute(videoAttributes, 'src', source)
    videoAttributes = replaceAttribute(videoAttributes, 'preload', 'auto')
    videoAttributes = replaceAttribute(videoAttributes, 'style', 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:1')
    if (poster) videoAttributes = replaceAttribute(videoAttributes, 'poster', poster)
    for (const name of ['autoplay', 'muted', 'loop', 'playsinline']) {
      videoAttributes = replaceAttribute(videoAttributes, name, '')
    }
    return `<video${videoAttributes}>`
  })

  const cleanWrapperAttributes = removeAttribute(attributes, 'data-video-info')
  return `<wix-video${cleanWrapperAttributes}>${videoMarkup}</wix-video>`
}

export function useNativeMedia(markup: string) {
  let result = markup.replace(/<wix-video\b([^>]*)>([\s\S]*?)<\/wix-video>/gi, (_tag, attributes: string, contents: string) =>
    nativeVideo(attributes, contents)
  )

  result = result.replace(/\b(srcset|srcSet)=(['"])(.*?)\2/gi, (_attribute, name: string, quote: string, value: string) => {
    const rootedPaths = value.replace(/(^|[\s,])media\//g, '$1/media/')
    return `${name}=${quote}${rootedPaths}${quote}`
  })

  return result.replace(/<img\b[^>]*>/gi, (tag) => {
    let image = tag.replace(/\s+loading=(['"])lazy\1/i, ' loading="eager"')
    if (!/\bloading=/i.test(image)) image = image.replace(/\s*\/?>$/, (close) => ` loading="eager"${close}`)

    if (!/\bsrcset=/i.test(image)) {
      image = image.replace(/\bsrc=(['"])(.*?)\1/i, (_attribute, quote: string, url: string) => {
        const isPlaceholder = /\/v1\/.*(?:blur_\d+|w_\d{1,3}(?:,|\/))/i.test(url)
        return `src=${quote}${isPlaceholder ? originalImageUrl(url) : url}${quote}`
      })
    }

    return image
  })
}