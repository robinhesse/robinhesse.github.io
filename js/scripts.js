/*!
* Start Bootstrap - Resume v7.0.1 (https://startbootstrap.com/theme/resume)
* Copyright 2013-2021 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-resume/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', () => {
    const sectionLinks = Array.from(document.querySelectorAll('#sideNav .nav-link[href^="#"]'))
        .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
        .filter(({ section }) => section);

    if (sectionLinks.length) {
        let framePending = false;
        let activeLink;

        const updateHighlight = () => {
            framePending = false;
            const root = document.documentElement;
            // Match the offset used when an anchor lands below the mobile navbar.
            const headerOffset = parseFloat(window.getComputedStyle(root).scrollPaddingTop) || 0;
            let nextLink = sectionLinks[0].link;

            for (const { link, section } of sectionLinks) {
                if (section.getBoundingClientRect().top > headerOffset + 1) {
                    break;
                }
                nextLink = link;
            }

            const maxScroll = root.scrollHeight - root.clientHeight;
            if (maxScroll > 1 && window.scrollY >= maxScroll - 1) {
                nextLink = sectionLinks[sectionLinks.length - 1].link;
            }

            if (nextLink !== activeLink) {
                activeLink?.classList.remove('active');
                activeLink?.removeAttribute('aria-current');
                nextLink.classList.add('active');
                nextLink.setAttribute('aria-current', 'location');
                activeLink = nextLink;
            }
        };

        const scheduleHighlight = () => {
            if (!framePending) {
                framePending = true;
                window.requestAnimationFrame(updateHighlight);
            }
        };

        window.addEventListener('scroll', scheduleHighlight, { passive: true });
        window.addEventListener('resize', scheduleHighlight);
        window.addEventListener('pageshow', scheduleHighlight);
        const observer = new ResizeObserver(scheduleHighlight);
        sectionLinks.forEach(({ section }) => observer.observe(section));
        scheduleHighlight();
    }

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.querySelector('.navbar-toggler');
    for (const link of document.querySelectorAll('#navbarResponsive .nav-link')) {
        link.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    }
});
