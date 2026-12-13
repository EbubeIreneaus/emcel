(function () {
	'use strict';

	var revealScheduled = false;
	var pendingMotionRoots = [];

	function revealMotionElements(roots) {
		var textElements = [];
		if (!roots) {
			textElements = Array.prototype.slice.call(document.querySelectorAll('.wixui-rich-text'));
		} else {
			roots.forEach(function (root) {
				if (root.matches('.wixui-rich-text')) textElements.push(root);
				Array.prototype.push.apply(textElements, root.querySelectorAll('.wixui-rich-text'));
			});
		}
		var inspectedElements = new WeakSet();
		textElements.forEach(function (textElement) {
			var element = textElement;
			while (element && element !== document.body) {
				var isComponent = element.id && element.id.indexOf('comp-') === 0;
				if (isComponent && !inspectedElements.has(element)) {
					inspectedElements.add(element);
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

	function scheduleMotionReveal(roots) {
		Array.prototype.push.apply(pendingMotionRoots, roots);
		if (revealScheduled) return;
		revealScheduled = true;
		window.requestAnimationFrame(function () {
			revealScheduled = false;
			var rootsToReveal = pendingMotionRoots.splice(0, pendingMotionRoots.length);
			revealMotionElements(rootsToReveal);
		});
	}

	function setupHeaderScrollBehavior() {
		var headers = Array.prototype.slice.call(document.querySelectorAll('.wixui-header')).map(function (header) {
			var pinnedLayer = header.closest('[id$="-pinned-layer"]');
			if (pinnedLayer) pinnedLayer.classList.add('emcel-header-pinned-layer');
			return {
				header: header,
				pinnedLayer: pinnedLayer,
				isHomeHeader: pinnedLayer && pinnedLayer.id === 'comp-lk6v3ld3-pinned-layer'
			};
		});

		if (!headers.length) return;

		function updateHeader() {
			var scrollTop = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0);

			headers.forEach(function (entry) {
				var isHidden = entry.isHomeHeader ? scrollTop > 360 : scrollTop > 0;
				entry.header.classList.toggle(
					'emcel-header-scrolled',
					Boolean(entry.isHomeHeader && scrollTop > 0 && !isHidden)
				);
				if (!entry.pinnedLayer) return;

				entry.pinnedLayer.classList.toggle('emcel-header-hidden', isHidden);
				entry.pinnedLayer.inert = isHidden;
			});
		}

		updateHeader();
		window.addEventListener('scroll', updateHeader, { passive: true });
	}

	function setupMobileMenu() {
		document.querySelectorAll('.wixui-header').forEach(function (header) {
			if (header.hasAttribute('data-emcel-menu-ready')) return;

			var openButton = header.querySelector('.wixui-hamburger-open-button');
			header.setAttribute('data-emcel-menu-ready', '');

			var nativeNav = openButton && openButton.closest('nav');
			if (nativeNav) nativeNav.classList.add('emcel-native-menu-trigger');
			var nativeOverlay = header.querySelector('[data-hook="hamburger-overlay-root"]');
			if (nativeOverlay) {
				nativeOverlay.setAttribute('data-visible', 'false');
				nativeOverlay.inert = true;
			}

			var existingOverlay = document.querySelector('.emcel-mobile-menu-overlay');
			if (existingOverlay) existingOverlay.remove();

			var toggle = document.createElement('button');
			toggle.type = 'button';
			toggle.className = 'emcel-mobile-menu-control';
			toggle.setAttribute('aria-label', 'Open menu');
			toggle.setAttribute('aria-expanded', 'false');
			toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"></path></svg>';
			header.appendChild(toggle);

			var overlay = document.createElement('div');
			overlay.className = 'emcel-mobile-menu-overlay';
			overlay.hidden = true;
			overlay.setAttribute('aria-hidden', 'true');
			overlay.inert = true;

			var closeButton = document.createElement('button');
			closeButton.type = 'button';
			closeButton.className = 'emcel-mobile-menu-close';
			closeButton.setAttribute('aria-label', 'Close menu');
			closeButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"></path></svg>';

			var nav = document.createElement('nav');
			var list = document.createElement('ul');
			nav.className = 'emcel-mobile-nav';
			nav.setAttribute('aria-label', 'Site');

			header.querySelectorAll('.wixui-horizontal-menu a[data-part="menu-item-link"]').forEach(function (sourceLink) {
				var label = sourceLink.textContent.replace(/\s+/g, ' ').trim();
				var href = sourceLink.getAttribute('href');
				if (!href || !label) return;

				var item = document.createElement('li');
				var link = document.createElement('a');
				link.href = href;
				link.textContent = label;
				item.appendChild(link);
				list.appendChild(item);
			});

			nav.appendChild(list);
			overlay.appendChild(closeButton);
			overlay.appendChild(nav);
			document.body.appendChild(overlay);

			function setMenuOpen(isOpen, restoreFocus) {
				overlay.hidden = !isOpen;
				overlay.setAttribute('aria-hidden', String(!isOpen));
				overlay.inert = !isOpen;
				toggle.setAttribute('aria-expanded', String(isOpen));
				document.body.classList.toggle('emcel-mobile-menu-open', isOpen);

				if (isOpen) {
					closeButton.focus();
				} else if (restoreFocus) {
					toggle.focus();
				}
			}

			toggle.addEventListener('click', function () {
				setMenuOpen(true, false);
			});
			closeButton.addEventListener('click', function (event) {
				event.preventDefault();
				setMenuOpen(false, true);
			});
			overlay.addEventListener('click', function (event) {
				if (event.target === overlay) setMenuOpen(false, true);
			});
			nav.addEventListener('click', function (event) {
				if (event.target.closest && event.target.closest('a')) setMenuOpen(false, false);
			});
			document.addEventListener('keydown', function (event) {
				if (event.key === 'Escape' && !overlay.hidden) {
					setMenuOpen(false, true);
				}
			});
		});
	}

	function init() {
		revealMotionElements();
		setupHeaderScrollBehavior();
		setupMobileMenu();

		window.addEventListener('load', function () { revealMotionElements(); }, { once: true });

		if (window.MutationObserver) {
			var observer = new MutationObserver(function (records) {
				var addedNodes = [];
				var headerAdded = false;
				records.forEach(function (record) {
					Array.prototype.forEach.call(record.addedNodes, function (node) {
						if (node.nodeType !== 1) return;
						if (node.matches('.wixui-header') || node.querySelector('.wixui-header')) headerAdded = true;
						if (node.matches('.wixui-rich-text') || node.querySelector('.wixui-rich-text')) addedNodes.push(node);
					});
				});
				if (headerAdded) setupMobileMenu();
				if (addedNodes.length) scheduleMotionReveal(addedNodes);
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
