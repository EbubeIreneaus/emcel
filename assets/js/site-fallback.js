(function () {
	'use strict';

	var revealScheduled = false;

	function revealMotionElements() {
		document.querySelectorAll('.wixui-rich-text').forEach(function (textElement) {
			var element = textElement;
			while (element && element !== document.body) {
				var isComponent = element.id && element.id.indexOf('comp-') === 0;
				if (isComponent) {
					var motionNames = window.getComputedStyle(element).animationName.split(',');
					var hasWixMotion = motionNames.some(function (name) {
						return name.trim().indexOf('motion-') === 0;
					});

					if (hasWixMotion) {
						element.setAttribute('data-motion-enter', 'done');
						element.classList.add('emcel-motion-visible');
					}
				}
				element = element.parentElement;
			}
		});
	}

	function scheduleMotionReveal() {
		if (revealScheduled) return;
		revealScheduled = true;
		window.requestAnimationFrame(function () {
			revealScheduled = false;
			revealMotionElements();
		});
	}

	function setupHeaderScrollBehavior() {
		var headers = Array.prototype.slice.call(document.querySelectorAll('.wixui-header')).map(function (header) {
			var pinnedLayer = header.closest('[id$="-pinned-layer"]');
			if (pinnedLayer) pinnedLayer.classList.add('emcel-header-pinned-layer');
			return { header: header, pinnedLayer: pinnedLayer };
		});

		if (!headers.length) return;

		function updateHeader() {
			var scrollTop = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0);
			var isHidden = scrollTop > 0;

			headers.forEach(function (entry) {
				entry.header.classList.remove('emcel-header-scrolled');
				entry.header.style.setProperty('--bg-overlay-color', 'transparent', 'important');
				if (!entry.pinnedLayer) return;

				entry.pinnedLayer.classList.toggle('emcel-header-hidden', isHidden);
				entry.pinnedLayer.inert = isHidden;
			});
		}

		updateHeader();
		window.addEventListener('scroll', updateHeader, { passive: true });
	}

	function setupMobileMenu() {
		var header = document.querySelector('.wixui-header');
		if (!header) return;

		var openButton = header.querySelector('.wixui-hamburger-open-button');
		var closeButton = header.querySelector('.wixui-hamburger-close-button');
		var overlay = header.querySelector('[data-hook="hamburger-overlay-root"]');
		var menuContainer = overlay && overlay.querySelector('.wixui-hamburger-menu-container');
		var backdrop = overlay && overlay.querySelector('[data-hook="hamburger-overlay-dialog"]');
		if (!openButton || !closeButton || !overlay || !menuContainer) return;

		if (!menuContainer.querySelector('.emcel-mobile-nav')) {
			var sourceLinks = header.querySelectorAll('.wixui-horizontal-menu a[data-part="menu-item-link"]');
			var nav = document.createElement('nav');
			var list = document.createElement('ul');
			nav.className = 'emcel-mobile-nav';
			nav.setAttribute('aria-label', 'Site');

			sourceLinks.forEach(function (sourceLink) {
				var label = sourceLink.textContent.replace(/\s+/g, ' ').trim();
				if (!sourceLink.href || !label) return;

				var item = document.createElement('li');
				var link = document.createElement('a');
				link.href = sourceLink.getAttribute('href');
				link.textContent = label;
				item.appendChild(link);
				list.appendChild(item);
			});

			nav.appendChild(list);
			menuContainer.appendChild(nav);
		}

		function setMenuOpen(isOpen, restoreFocus) {
			overlay.classList.toggle('HamburgerOverlay547129737--isMenuOpen', isOpen);
			overlay.setAttribute('data-visible', String(isOpen));
			overlay.setAttribute('aria-hidden', String(!isOpen));
			overlay.inert = !isOpen;
			menuContainer.setAttribute('aria-hidden', String(!isOpen));
			openButton.setAttribute('aria-expanded', String(isOpen));
			document.body.classList.toggle('emcel-mobile-menu-open', isOpen);

			if (isOpen) {
				closeButton.focus();
			} else if (restoreFocus) {
				openButton.focus();
			}
		}

		setMenuOpen(false, false);
		openButton.addEventListener('click', function () { setMenuOpen(true, false); });
		closeButton.addEventListener('click', function () { setMenuOpen(false, true); });
		if (backdrop) {
			backdrop.addEventListener('click', function (event) {
				if (event.target === backdrop) setMenuOpen(false, true);
			});
		}
		document.addEventListener('keydown', function (event) {
			if (event.key === 'Escape' && overlay.getAttribute('data-visible') === 'true') {
				setMenuOpen(false, true);
			}
		});
	}

	function init() {
		revealMotionElements();
		setupHeaderScrollBehavior();
		setupMobileMenu();

		window.addEventListener('load', revealMotionElements, { once: true });

		if (window.MutationObserver) {
			var observer = new MutationObserver(function (records) {
				if (records.some(function (record) { return record.addedNodes.length > 0; })) {
					scheduleMotionReveal();
				}
			});
			observer.observe(document.documentElement, { childList: true, subtree: true });
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init, { once: true });
	} else {
		init();
	}
})();
