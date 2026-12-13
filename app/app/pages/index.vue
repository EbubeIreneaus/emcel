<script setup lang="ts">
import page from '~/data/pages/home.json'

useHead({
  title: page.title,
  meta: page.meta,
  link: [...page.icons, { rel: 'canonical', href: page.canonical }, ...page.stylesheets.map((href) => ({ rel: 'stylesheet', href }))],
  script: [...page.structuredData.map((innerHTML) => ({ type: 'application/ld+json', innerHTML })), ...[{"src":"/assets/js/site-fallback.js","defer":true},{"src":"/assets/js/featured-projects-carousel.js","defer":true}]]
})
</script>

<template>
<div id="SITE_CONTAINER">
        <div id="main_MF" class="main_MF">
            <div id="SCROLL_TO_TOP" class="qe3oTb ignore-focus SCROLL_TO_TOP" role="region" tabindex="-1"
                aria-label="top of page"><span class="TvbeET">top of page</span></div>
            <div id="site-root" class="site-root">
                <div id="masterPage" class="masterPage css-editing-scope">
                    <div id="SITE_PAGES" class="Y3K28_ SITE_PAGES">
                        <div id="c1dmp" class="ETqrjz theme-vars c1dmp">
                            <div class="g0IvTF wixui-page" data-testid="page-bg"></div>
                            <div>
                                <div class="c1dmp-overflow-wrapper ku1hVK" data-testid="responsive-container-overflow">
                                    <div data-testid="responsive-container-content" tabindex="-1" role="group"
                                        class="c1dmp-container">
                                        
<SiteHeader :attributes="page.header.attributes" :markup="page.header.markup" />
<PageSections :attributes="page.main.attributes" :sections="page.main.sections" />
<SiteFooter :attributes="page.footer.attributes" :markup="page.footer.markup" />

                                        <div id="comp-kd5px9q0-pinned-layer" class="comp-kd5px9q0-pinned-layer QED8q1">
                                            <div id="comp-kd5px9q0" class="comp-kd5px9q0 S829f_ comp-kd5px9q0-container">
                                                <div id="comp-kd5px9q0_r_comp-kd5px9hr"
                                                    class="vO4l6e comp-kd5px9q0_r_comp-kd5px9hr">
                                                    <div id="overlay-comp-kd5px9q0_r_comp-kd5px9hr" class="KyTZlx">
                                                    </div>
                                                    <div id="container-comp-kd5px9q0_r_comp-kd5px9hr" class="V1WvhC"
                                                        data-block-level-container="MenuContainer">
                                                        <div class="qINwWP"></div>
                                                        <div id="inlineContentParent-comp-kd5px9q0_r_comp-kd5px9hr"
                                                            class="dz6k8U">
                                                            <div class="comp-kd5px9q0_r_comp-kd5px9hr-overflow-wrapper dz6k8U wixui-mobile-menu ku1hVK"
                                                                data-testid="responsive-container-overflow">
                                                                <div data-testid="responsive-container-content"
                                                                    tabindex="-1" role="dialog"
                                                                    aria-label="Site navigation"
                                                                    class="comp-kd5px9q0_r_comp-kd5px9hr-container">
                                                                    
                                                                    <nav id="comp-kd5px9q0_r_comp-kd5px9kk"
                                                                        aria-label="Site"
                                                                        class="d2V6sy comp-kd5px9q0_r_comp-kd5px9kk wixui-vertical-menu">
                                                                        <ul class="OXEw4D">
                                                                            <li data-testid="comp-kd5px9q0_r_comp-kd5px9kk-0"
                                                                                aria-current="page"
                                                                                class="Onlmt7 GrMktH WIf5uD wixui-vertical-menu__item jqR3kU">
                                                                                <div data-testid="itemWrapper"
                                                                                    class="keDKhi"><span
                                                                                        data-testid="linkWrapper"
                                                                                        class="j945c8"><a
                                                                                            data-testid="linkElement"
                                                                                            href="/"
                                                                                            target="_self"
                                                                                            class="G7GdaI wixui-vertical-menu__item-label">HOME</a></span>
                                                                                </div>
                                                                            </li>
                                                                            <li data-testid="comp-kd5px9q0_r_comp-kd5px9kk-1"
                                                                                class="Onlmt7 GrMktH WIf5uD wixui-vertical-menu__item">
                                                                                <div data-testid="itemWrapper"
                                                                                    class="keDKhi"><span
                                                                                        data-testid="linkWrapper"
                                                                                        class="j945c8"><a
                                                                                            data-testid="linkElement"
                                                                                            href="/services"
                                                                                            target="_self"
                                                                                            class="G7GdaI wixui-vertical-menu__item-label">SERVICES</a></span>
                                                                                </div>
                                                                            </li>
                                                                            <li data-testid="comp-kd5px9q0_r_comp-kd5px9kk-2"
                                                                                class="Onlmt7 GrMktH WIf5uD wixui-vertical-menu__item">
                                                                                <div data-testid="itemWrapper"
                                                                                    class="keDKhi"><span
                                                                                        data-testid="linkWrapper"
                                                                                        class="j945c8"><a
                                                                                            data-testid="linkElement"
                                                                                            href="/projects"
                                                                                            target="_self"
                                                                                            class="G7GdaI wixui-vertical-menu__item-label">
                                                                                            PROJECTS </a></span></div>
                                                                            </li>
                                                                            <li data-testid="comp-kd5px9q0_r_comp-kd5px9kk-3"
                                                                                class="Onlmt7 GrMktH WIf5uD wixui-vertical-menu__item">
                                                                                <div data-testid="itemWrapper"
                                                                                    class="keDKhi"><span
                                                                                        data-testid="linkWrapper"
                                                                                        class="j945c8"><a
                                                                                            data-testid="linkElement"
                                                                                            href="/about-us"
                                                                                            target="_self"
                                                                                            class="G7GdaI wixui-vertical-menu__item-label">ABOUT
                                                                                            US</a></span></div>
                                                                            </li>
                                                                            <li data-testid="comp-kd5px9q0_r_comp-kd5px9kk-4"
                                                                                class="Onlmt7 GrMktH WIf5uD wixui-vertical-menu__item">
                                                                                <div data-testid="itemWrapper"
                                                                                    class="keDKhi"><span
                                                                                        data-testid="linkWrapper"
                                                                                        class="j945c8"><a
                                                                                            data-testid="linkElement"
                                                                                            data-anchor="anchors-lkfh8y1l"
                                                                                            href="/get-a-quote"
                                                                                            target="_self"
                                                                                            class="G7GdaI wixui-vertical-menu__item-label">CONTACT
                                                                                            US</a></span></div>
                                                                            </li>
                                                                        </ul>
                                                                    </nav><button
                                                                        id="comp-kd5px9q0_r_comp-kkmqi5tc"
                                                                        class="comp-kd5px9q0_r_comp-kkmqi5tc wixui-vector-image">
                                                                        <div data-testid="svgRoot-comp-kd5px9q0_r_comp-kkmqi5tc"
                                                                            class="iL7Pq5 gx51wo LXgYyC">
                                                                            <svg preserveAspectRatio="none"
                                                                                data-bbox="65.35 65.35 69.3 69.3"
                                                                                viewBox="65.35 65.35 69.3 69.3"
                                                                                xmlns="http://www.w3.org/2000/svg"
                                                                                data-type="shape" role="img"
                                                                                aria-label="Back to site">
                                                                                <g>
                                                                                    <path
                                                                                        d="M134.65 128.99L105.66 100l28.99-28.99-5.66-5.66L100 94.34 71.01 65.35l-5.66 5.66L94.34 100l-28.99 28.99 5.66 5.66L100 105.66l28.99 28.99 5.66-5.66z">
                                                                                    </path>
                                                                                </g>
                                                                            </svg>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div id="SCROLL_TO_BOTTOM" class="qe3oTb ignore-focus SCROLL_TO_BOTTOM" role="region" tabindex="-1"
                aria-label="bottom of page"><span class="TvbeET">bottom of page</span></div>
        </div>
    </div>
</template>
