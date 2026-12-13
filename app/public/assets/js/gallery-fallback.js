(function () {
  'use strict';

  var projectNames = {
    'b5811fc7-5737-4619-a416-1058dfc36d74': 'EMCEL COURT 1 - IKOTA VILLA ESTATE',
    '7cf75db3-09fe-428d-8f2f-322e13125d39': 'EMCEL GARDEN - ORCHID, LEKKI',
    'fcd59037-1b1a-4e0f-974d-b0a14840357f': 'EMCEL PRIME 1 - LEKKI PHASE 1',
    '18092256-7836-4173-b1ca-ecca075b5692': 'EMCEL APARTMENTS, IKATE',
    'ba86b455-5e51-4b56-8149-fd89953d45e5': 'EMCEL PRIME 1 - LEKKI PHASE 1',
    'e7aa0000-6a5d-4f79-a139-29b536bc69c3': 'EMCEL APARTMENTS, IKATE',
    'd62f5486-a174-49a3-94a8-b7292e8b37ad': 'EMCEL COURT PHASE 1 - IKOTA VILLA ESTATE',
    '054dde7d-da35-4db9-8295-a58bf7c59fc6': 'EMCEL GARDEN - ORCHID, LEKKI',
    '8052a646-cbbb-4ee0-90c5-6a3f12eff83e': 'EMCEL COURT 1 - IKOTA VILLA ESTATE',
    '0b2befdc-97a2-46a6-b03c-9185b7af23a1': 'EMCEL PROJECT',
    '4c0a95d3-4eb9-4323-8e96-273e1e53b28b': 'EMCEL PROJECT'
  };

  function nameFor(hash) {
    return projectNames[hash] || 'EMCEL PROJECT';
  }

  function getItems(galleryId) {
    var gallery = document.getElementById(galleryId);
    if (!gallery) return [];
    return Array.prototype.slice.call(gallery.querySelectorAll('[data-hook="item-container"]'));
  }

  function ensureCaptions(galleryId) {
    getItems(galleryId).forEach(function (item) {
      if (item.querySelector('[data-hook="item-title"], .emcel-gallery-caption')) return;
      var hash = item.getAttribute('data-hash');
      var caption = document.createElement('div');
      caption.className = 'emcel-gallery-caption';
      caption.textContent = nameFor(hash);
      item.appendChild(caption);
    });
  }

  function addProjectLinks(galleryId) {
    getItems(galleryId).forEach(function (item) {
      var hash = item.getAttribute('data-hash');
      item.style.cursor = 'pointer';
      item.setAttribute('role', 'link');
      item.setAttribute('aria-label', nameFor(hash));
      item.onclick = function (event) {
        if (event.target && event.target.closest && event.target.closest('a')) return;
        window.location.href = '/projects?pgid=ljcl0x5o-' + encodeURIComponent(hash);
      };
    });
  }

  function makeCarousel(galleryId) {
    var gallery = document.getElementById(galleryId);
    if (!gallery) return;
    var inner = gallery.querySelector('[data-key="pro-gallery-inner-container"]');
    if (!inner) return;
    gallery.classList.add('emcel-gallery-fallback');
    inner.classList.add('emcel-carousel-track');

    if (!gallery.parentElement.querySelector('.emcel-carousel-controls')) {
      var controls = document.createElement('div');
      controls.className = 'emcel-carousel-controls';
      controls.innerHTML = '<button type="button" class="emcel-prev" aria-label="Previous project">&#8249;</button><button type="button" class="emcel-next" aria-label="Next project">&#8250;</button>';
      gallery.parentElement.appendChild(controls);
      controls.querySelector('.emcel-prev').onclick = function () {
        gallery.scrollBy({ left: -Math.min(gallery.clientWidth * 0.75, 700), behavior: 'smooth' });
      };
      controls.querySelector('.emcel-next').onclick = function () {
        gallery.scrollBy({ left: Math.min(gallery.clientWidth * 0.75, 700), behavior: 'smooth' });
      };
    }

    var startX = null;
    gallery.addEventListener('pointerdown', function (event) { startX = event.clientX; });
    gallery.addEventListener('pointerup', function (event) {
      if (startX === null) return;
      var distance = event.clientX - startX;
      startX = null;
      if (Math.abs(distance) < 40) return;
      gallery.scrollBy({ left: (distance < 0 ? 1 : -1) * Math.min(gallery.clientWidth * 0.75, 700), behavior: 'smooth' });
    });
  }

  function makeProjectGrid(galleryId) {
    var gallery = document.getElementById(galleryId);
    if (!gallery) return;
    var inner = gallery.querySelector('[data-key="pro-gallery-inner-container"]');
    if (!inner) return;
    gallery.classList.add('emcel-project-gallery');
    inner.classList.add('emcel-project-grid');

    getItems(galleryId).forEach(function (item) {
      var image = item.querySelector('img');
      if (image && !image.alt) image.alt = nameFor(item.getAttribute('data-hash'));
      item.onclick = function () { openProjectModal(galleryId, item.getAttribute('data-hash')); };
    });
  }

  function openProjectModal(galleryId, hash) {
    var items = getItems(galleryId);
    var index = items.findIndex(function (item) { return item.getAttribute('data-hash') === hash; });
    if (index < 0) return;

    var modal = document.querySelector('.emcel-project-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'emcel-project-modal';
      modal.innerHTML = '<button type="button" class="emcel-modal-close" aria-label="Close">&times;</button><button type="button" class="emcel-modal-prev" aria-label="Previous project">&#8249;</button><div class="emcel-modal-content"></div><button type="button" class="emcel-modal-next" aria-label="Next project">&#8250;</button>';
      document.body.appendChild(modal);
      modal.querySelector('.emcel-modal-close').onclick = function () { modal.remove(); };
      modal.onclick = function (event) { if (event.target === modal) modal.remove(); };
    }

    function render(nextIndex) {
      index = (nextIndex + items.length) % items.length;
      var sourceItem = items[index];
      var image = sourceItem.querySelector('img');
      var content = modal.querySelector('.emcel-modal-content');
      content.innerHTML = '';
      if (image) {
        var copy = document.createElement('img');
        copy.src = image.currentSrc || image.src;
        copy.alt = nameFor(sourceItem.getAttribute('data-hash'));
        content.appendChild(copy);
      }
      var title = document.createElement('h2');
      title.textContent = nameFor(sourceItem.getAttribute('data-hash'));
      content.appendChild(title);
      window.history.replaceState(null, '', '/projects?pgid=ljcl0x5o-' + encodeURIComponent(sourceItem.getAttribute('data-hash')));
    }

    modal.querySelector('.emcel-modal-prev').onclick = function () { render(index - 1); };
    modal.querySelector('.emcel-modal-next').onclick = function () { render(index + 1); };
    render(index);
  }

  function openProjectFromQuery(galleryId) {
    var params = new URLSearchParams(window.location.search);
    var pgid = params.get('pgid');
    if (!pgid) return;
    var hash = pgid.split('-').slice(1).join('-');
    var item = getItems(galleryId).find(function (entry) {
      return entry.getAttribute('data-hash') === hash;
    });
    if (!item) return;

    item.classList.add('emcel-project-selected');
    item.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function init() {
    var projectGallery = 'pro-gallery-comp-ljcl0x5o';
    var gallery = document.getElementById(projectGallery);
    if (gallery && !gallery.hasAttribute('data-emcel-project-grid-ready')) {
      ensureCaptions(projectGallery);
      makeProjectGrid(projectGallery);
      gallery.setAttribute('data-emcel-project-grid-ready', '');

      var params = new URLSearchParams(window.location.search);
      if (params.get('pgid')) {
        var hash = params.get('pgid').split('-').slice(1).join('-');
        openProjectModal(projectGallery, hash);
      } else {
        openProjectFromQuery(projectGallery);
      }
    }

    document.querySelectorAll('#comp-lj1guuy32, #comp-lj1guuy54, #comp-lj1gsp8s, #comp-lj1grg70, #comp-lj1gvobr, #comp-lj1gvobt, #comp-lj1guuy1, #comp-lj1gtikn, #comp-lj1gvobp, #comp-lj5hkkum2, #comp-lj5hkkui').forEach(function (element) {
      element.setAttribute('data-motion-enter', 'done');
      element.style.setProperty('opacity', '1', 'important');
      element.style.setProperty('visibility', 'visible', 'important');
      element.style.setProperty('animation', 'none', 'important');
      element.style.setProperty('transform', 'none', 'important');
      element.style.setProperty('scale', '1', 'important');
      element.style.setProperty('rotate', '0deg', 'important');
    });
  }

  function start() {
    init();
    if (!window.MutationObserver) return;

    var observer = new MutationObserver(function (records) {
      var gallery = document.getElementById('pro-gallery-comp-ljcl0x5o');
      if (gallery && !gallery.hasAttribute('data-emcel-project-grid-ready') &&
        records.some(function (record) { return record.addedNodes.length > 0; })) {
        init();
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
