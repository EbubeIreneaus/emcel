(function () {
  'use strict';

  var projectHashByFeaturedHash = {
    'b5811fc7-5737-4619-a416-1058dfc36d74': '8052a646-cbbb-4ee0-90c5-6a3f12eff83e',
    '7cf75db3-09fe-428d-8f2f-322e13125d39': '054dde7d-da35-4db9-8295-a58bf7c59fc6',
    'fcd59037-1b1a-4e0f-974d-b0a14840357f': 'ba86b455-5e51-4b56-8149-fd89953d45e5',
    '18092256-7836-4173-b1ca-ecca075b5692': 'e7aa0000-6a5d-4f79-a139-29b536bc69c3',
    '02c209bd-c1d5-4c60-889b-be4f2b721ecb': 'd62f5486-a174-49a3-94a8-b7292e8b37ad',
    '31f0f5e0-be49-4e58-b8c8-3f50fb96ffcc': '0b2befdc-97a2-46a6-b03c-9185b7af23a1',
    '96c83b00-2b08-488f-b1fd-6b5df87e26be': '4c0a95d3-4eb9-4323-8e96-273e1e53b28b'
  };

  function init(gallery) {
    if (!gallery) return;
    if (gallery.hasAttribute('data-emcel-carousel-ready')) return;

    var scrollArea = gallery.querySelector('.gallery-horizontal-scroll');
    var inner = gallery.querySelector('.gallery-horizontal-scroll-inner');
    if (!scrollArea || !inner) return;
    gallery.setAttribute('data-emcel-carousel-ready', '');

    var imageHeight = Math.round(Math.min(430, Math.max(300, window.innerWidth * (window.innerWidth <= 750 ? 0.95 : 0.3))));
    var galleryHeight = imageHeight + 75;

    var seen = {};
    var wrappers = [];
    gallery.querySelectorAll('[data-hook="item-link-wrapper"]').forEach(function (wrapper) {
      var container = wrapper.querySelector('[data-hook="item-container"]');
      var hash = container ? container.getAttribute('data-hash') : wrapper.getAttribute('data-id');
      if (!hash || seen[hash]) {
        wrapper.remove();
        return;
      }
      seen[hash] = true;
      wrappers.push(wrapper);
    });

    inner.textContent = '';

    wrappers.forEach(function (wrapper) {
      var container = wrapper.querySelector('[data-hook="item-container"]');
      var hash = container ? container.getAttribute('data-hash') : wrapper.getAttribute('data-id');
      var projectHash = projectHashByFeaturedHash[hash] || hash;
      var titleElement = container && container.querySelector('[data-hook="item-title"]');
      var title = titleElement ? titleElement.textContent.replace(/\s+/g, ' ').trim() : 'View project';

      wrapper.className = 'emcel-featured-card';
      wrapper.setAttribute('role', 'link');
      wrapper.setAttribute('tabindex', '0');
      wrapper.setAttribute('aria-label', title);
      wrapper.onclick = function () {
        window.location.href = '/projects?pgid=ljcl0x5o-' + encodeURIComponent(projectHash);
      };
      wrapper.onkeydown = function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          window.location.href = '/projects?pgid=ljcl0x5o-' + encodeURIComponent(projectHash);
        }
      };

      if (container) {
        container.style.setProperty('position', 'relative', 'important');
        container.style.setProperty('top', '0', 'important');
        container.style.setProperty('left', '0', 'important');
        container.style.setProperty('width', '100%', 'important');
        container.style.setProperty('height', galleryHeight + 'px', 'important');
        container.style.setProperty('margin', '0', 'important');
        container.style.setProperty('opacity', '1', 'important');
        container.style.setProperty('display', 'block', 'important');
        container.style.setProperty('overflow', 'visible', 'important');

        var imageWrapper = container.querySelector('[data-hook="item-wrapper"]');
        if (imageWrapper) {
          imageWrapper.style.setProperty('width', '100%', 'important');
          imageWrapper.style.setProperty('height', imageHeight + 'px', 'important');
          imageWrapper.style.setProperty('margin', '0', 'important');
        }

        var imageContent = container.querySelector('[data-hook="image-item"]');
        if (imageContent) {
          imageContent.style.setProperty('width', '100%', 'important');
          imageContent.style.setProperty('height', imageHeight + 'px', 'important');
        }

        var titleInfo = container.querySelector('.gallery-item-common-info-outer');
        if (titleInfo) {
          titleInfo.style.setProperty('height', '74.6px', 'important');
          titleInfo.style.setProperty('display', 'block', 'important');
          titleInfo.style.setProperty('visibility', 'visible', 'important');
        }
      }

      inner.appendChild(wrapper);
    });

    var parent = gallery.querySelector('.pro-gallery-parent-container');
    if (parent) {
      parent.style.setProperty('width', '100%', 'important');
      parent.style.setProperty('height', galleryHeight + 'px', 'important');
      parent.style.setProperty('margin', '0', 'important');
    }

    gallery.style.setProperty('height', galleryHeight + 'px', 'important');
    var galleryContainer = gallery.querySelector('.pro-gallery-container');
    if (galleryContainer) {
      galleryContainer.style.setProperty('height', galleryHeight + 'px', 'important');
    }

    scrollArea.style.setProperty('height', galleryHeight + 'px', 'important');
    scrollArea.style.setProperty('overflow-x', 'auto', 'important');
    scrollArea.style.setProperty('overflow-y', 'hidden', 'important');
    scrollArea.style.setProperty('scroll-snap-type', 'x mandatory', 'important');
    inner.style.setProperty('display', 'flex', 'important');
    inner.style.setProperty('width', 'max-content', 'important');
    inner.style.setProperty('height', galleryHeight + 'px', 'important');

    var wrapperElement = document.getElementById('gallery-wrapper-comp-lj2hf0xg');
    if (wrapperElement) {
      wrapperElement.style.setProperty('height', galleryHeight + 'px', 'important');
    }
    var controls = document.createElement('div');
    controls.className = 'emcel-featured-controls';
    controls.style.setProperty('--emcel-control-top', Math.max(0, Math.round(imageHeight / 2 - 26)) + 'px');
    controls.innerHTML = '<button type="button" class="emcel-featured-prev" aria-label="Previous project">&#8249;</button><button type="button" class="emcel-featured-next" aria-label="Next project">&#8250;</button>';
    (wrapperElement || gallery.parentElement).appendChild(controls);
    var previousButton = controls.querySelector('.emcel-featured-prev');
    var nextButton = controls.querySelector('.emcel-featured-next');

    var cardStep = function () {
      var card = inner.querySelector('.emcel-featured-card');
      return card ? card.getBoundingClientRect().width + 10 : gallery.clientWidth / 3;
    };

    function updateControls() {
      var maxScrollLeft = Math.max(0, scrollArea.scrollWidth - scrollArea.clientWidth);
      var atStart = scrollArea.scrollLeft <= 1;
      var atEnd = maxScrollLeft <= 1 || scrollArea.scrollLeft >= maxScrollLeft - 1;
      previousButton.hidden = atStart;
      nextButton.hidden = atEnd;
      previousButton.setAttribute('aria-hidden', String(atStart));
      nextButton.setAttribute('aria-hidden', String(atEnd));
    }

    previousButton.onclick = function () {
      scrollArea.scrollBy({ left: -cardStep(), behavior: 'smooth' });
    };
    nextButton.onclick = function () {
      scrollArea.scrollBy({ left: cardStep(), behavior: 'smooth' });
    };
    scrollArea.addEventListener('scroll', updateControls, { passive: true });
    window.addEventListener('resize', updateControls);
    if (window.ResizeObserver) {
      new ResizeObserver(updateControls).observe(scrollArea);
    }
    updateControls();
  }

  function initFeaturedGalleries() {
    var gallery = document.getElementById('pro-gallery-comp-lj2hf0xg');
    if (gallery) init(gallery);
  }

  function observeFeaturedGalleries() {
    initFeaturedGalleries();
    if (!window.MutationObserver) return;

    var observer = new MutationObserver(function (records) {
      var galleryAdded = records.some(function (record) {
        return Array.prototype.some.call(record.addedNodes, function (node) {
          return node.nodeType === 1 && (
            node.id === 'pro-gallery-comp-lj2hf0xg' ||
            node.querySelector('#pro-gallery-comp-lj2hf0xg')
          );
        });
      });
      if (galleryAdded) initFeaturedGalleries();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeFeaturedGalleries, { once: true });
  } else {
    observeFeaturedGalleries();
  }
})();
