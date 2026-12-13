import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from '@vue/compiler-dom'

const root = process.cwd()
const sourceRoot = join(root, '..')
const pages = [
  { key: 'home', route: '/', file: 'index.html', css: ['index.css', 'featured-projects.css'] },
  { key: 'services', route: '/services', file: 'services.html', css: ['services.css'] },
  { key: 'projects', route: '/projects', file: 'projects.html', css: ['projects.css'] },
  { key: 'about', route: '/about-us', file: 'about-us.html', css: ['about-us.css'] },
  { key: 'quote', route: '/get-a-quote', file: 'get-a-quote.html', css: ['get-a-quote.css'] },
  { key: 'privacy', route: '/privacy-policy', file: 'privacy-policy.html', css: ['privacy-policy.css'] }
]
const scriptRanges = []

function properties(node) {
  return Object.fromEntries(node.props
    .filter((prop) => prop.type === 6)
    .map((prop) => [prop.name, prop.value ? prop.value.content : true]))
}

function findNode(node, predicate) {
  if (node.type === 1 && predicate(node)) return node
  for (const child of node.children || []) {
    const found = findNode(child, predicate)
    if (found) return found
  }
  return null
}

function collectScripts(node) {
  if (node.type === 1 && node.tag === 'script') {
    scriptRanges.push([node.loc.start.offset, node.loc.end.offset])
  }
  for (const child of node.children || []) collectScripts(child)
}

function openingTagEnd(source, start) {
  let quote = null
  for (let index = start; index < source.length; index += 1) {
    const character = source[index]
    if (quote) {
      if (character === quote) quote = null
    } else if (character === '"' || character === "'") {
      quote = character
    } else if (character === '>') {
      return index + 1
    }
  }
  return start
}

function removeScripts(html, startOffset) {
  const endOffset = startOffset + html.length
  const ranges = scriptRanges
    .filter(([start, end]) => start >= startOffset && end <= endOffset)
    .map(([start, end]) => [start - startOffset, end - startOffset])
    .sort((left, right) => right[0] - left[0])

  for (const [start, end] of ranges) html = html.slice(0, start) + html.slice(end)
  return html
}

function normalizeLinks(markup) {
  return markup
    .replace(/((?:href|src)=["'])media\//g, '$1/media/')
    .replace(/(href=["'])index\.html(["'])/g, '$1/$2')
    .replace(/(href=["'])services\.html(["'])/g, '$1/services$2')
    .replace(/(href=["'])projects\.html(["'])/g, '$1/projects$2')
    .replace(/(href=["'])about-us\.html(["'])/g, '$1/about-us$2')
    .replace(/(href=["'])get-a-quote\.html(["'])/g, '$1/get-a-quote$2')
    .replace(/(href=["'])privacy-policy\.html(["'])/g, '$1/privacy-policy$2')
    .replace(/\s+(?:slots|wix)="\[object Object\]"/g, '')
    .replace(/<!--\/?\$-->/g, '')
}

function innerMarkup(source, node) {
  const openEnd = openingTagEnd(source, node.loc.start.offset)
  const closeStart = source.lastIndexOf(`</${node.tag}`, node.loc.end.offset)
  if (closeStart < openEnd) return ''
  return normalizeLinks(removeScripts(source.slice(openEnd, closeStart), openEnd))
}

function textContent(node) {
  if (node.type === 2 || node.type === 3) return node.content
  return (node.children || []).map(textContent).join('')
}

function readPage(page) {
  const source = readFileSync(join(sourceRoot, page.file), 'utf8')
  const errors = []
  const ast = parse(source, { onError: (error) => errors.push(error.message) })
  if (errors.length) console.warn(`${page.file}: ${errors.join('; ')}`)
  scriptRanges.length = 0
  collectScripts(ast)

  const site = findNode(ast, (node) => properties(node).id === 'SITE_CONTAINER')
  const header = findNode(ast, (node) => node.tag === 'header')
  const main = findNode(ast, (node) => node.tag === 'main')
  const footer = findNode(ast, (node) => node.tag === 'footer')
  const head = findNode(ast, (node) => node.tag === 'head')
  const title = head.children.find((node) => node.type === 1 && node.tag === 'title')

  if (!site || !header || !main || !footer) {
    throw new Error(`Could not find the site wrapper, header, main, and footer in ${page.file}`)
  }

  const headerId = properties(header).id
  const headerLayer = findNode(ast, (node) => properties(node).id === `${headerId}-pinned-layer`) || header

  const meta = []
  const icons = []
  const structuredData = []
  for (const node of head.children) {
    if (node.type !== 1) continue
    if (node.tag === 'meta') {
      const values = properties(node)
      if (values.name && !['generator', 'viewport', 'format-detection', 'skype_toolbar'].includes(values.name)) {
        meta.push({ name: values.name, content: values.content || '' })
      } else if (values.property) {
        meta.push({ property: values.property, content: values.content || '' })
      }
    }
    if (node.tag === 'link') {
      const values = properties(node)
      if (String(values.rel || '').includes('icon')) {
        icons.push({
          rel: values.rel,
          href: String(values.href || '').replace(/^media\//, '/media/'),
          type: values.type || undefined,
          sizes: values.sizes || undefined
        })
      }
    }
    if (node.tag === 'script' && properties(node).type === 'application/ld+json') {
      structuredData.push(textContent(node))
    }
  }

  const sections = main.children
    .filter((node) => node.type === 1 && node.tag !== 'script')
    .map((node) => {
      const markup = innerMarkup(source, node)
      const featured = markup.includes('pro-gallery-comp-lj2hf0xg')
      const projects = markup.includes('pro-gallery-comp-ljcl0x5o')
      return {
        tag: node.tag,
        attributes: properties(node),
        markup,
        galleryType: featured ? 'featured' : projects ? 'projects' : null
      }
    })

  const containerStart = site.loc.start.offset
  const containerEnd = site.loc.end.offset
  return {
    title: textContent(title).trim(),
    canonical: `https://www.emcelpropertiesltd.com${page.route}`,
    meta,
    icons,
    structuredData,
    stylesheets: [...page.css, 'site-fallback.css'].map((name) => `/assets/css/${name}`),
    header: { attributes: properties(headerLayer), markup: innerMarkup(source, headerLayer) },
    main: { attributes: properties(main), sections },
    footer: { attributes: properties(footer), markup: innerMarkup(source, footer) },
    prefix: normalizeLinks(removeScripts(source.slice(containerStart, headerLayer.loc.start.offset), containerStart)),
    suffix: normalizeLinks(removeScripts(source.slice(footer.loc.end.offset, containerEnd), footer.loc.end.offset))
  }
}

const staticPages = Object.fromEntries(pages.map((page) => [page.key, readPage(page)]))
const dataDirectory = join(root, 'app', 'data')
const pagesDirectory = join(root, 'app', 'pages')
const scriptsDirectory = join(root, 'public', 'assets', 'js')
mkdirSync(dataDirectory, { recursive: true })
mkdirSync(pagesDirectory, { recursive: true })
mkdirSync(scriptsDirectory, { recursive: true })
writeFileSync(join(dataDirectory, 'static-pages.json'), JSON.stringify(staticPages))

for (const name of ['site-fallback.js', 'featured-projects-carousel.js', 'gallery-fallback.js']) {
  copyFileSync(join(sourceRoot, 'assets', 'js', name), join(scriptsDirectory, name))
}

for (const page of pages) {
  const pageData = `pages.${page.key}`
  const scripts = [
    { src: '/assets/js/site-fallback.js', defer: true },
    ...(page.key === 'home' ? [{ src: '/assets/js/featured-projects-carousel.js', defer: true }] : []),
    ...(page.key === 'projects' ? [{ src: '/assets/js/gallery-fallback.js', defer: true }] : [])
  ]
  const body = `${staticPages[page.key].prefix}\n<SiteHeader :attributes="page.header.attributes" :markup="page.header.markup" />\n<PageSections :attributes="page.main.attributes" :sections="page.main.sections" />\n<SiteFooter :attributes="page.footer.attributes" :markup="page.footer.markup" />\n${staticPages[page.key].suffix}`
  const generated = `<script setup lang="ts">\nimport pages from '~/data/static-pages.json'\n\nconst page = ${pageData}\nuseHead({\n  title: page.title,\n  meta: page.meta,\n  link: [...page.icons, { rel: 'canonical', href: page.canonical }, ...page.stylesheets.map((href) => ({ rel: 'stylesheet', href }))],\n  script: [...page.structuredData.map((innerHTML) => ({ type: 'application/ld+json', innerHTML })), ...${JSON.stringify(scripts)}]\n})\n</script>\n\n<template>\n${body}\n</template>\n`
  const file = page.key === 'home' ? 'index.vue' : `${page.key === 'about' ? 'about-us' : page.key === 'quote' ? 'get-a-quote' : page.key === 'privacy' ? 'privacy-policy' : page.key}.vue`
  writeFileSync(join(pagesDirectory, file), generated)
}

console.log(`Generated ${pages.length} Nuxt routes from untouched HTML sources.`)