/*!
* Start Bootstrap - Resume v7.0.1 (https://startbootstrap.com/theme/resume)
* Copyright 2013-2021 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-resume/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const sideNav = document.body.querySelector('#sideNav');
    if (sideNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#sideNav',
            offset: 74,
        });
    };

    // Bootstrap can occasionally mark the next section active at scrollY 0 after
    // layout restyling; keep the top of the page anchored to Contact/About.
    const setTopNavState = () => {
        if (window.scrollY > 2) {
            return;
        }
        document.querySelectorAll('#sideNav .nav-link').forEach(navLink => {
            navLink.classList.remove('active');
        });
        const aboutNavLink = document.querySelector('#sideNav .nav-link[href="#about"]');
        if (aboutNavLink) {
            aboutNavLink.classList.add('active');
        }
    };
    window.addEventListener('scroll', () => window.requestAnimationFrame(setTopNavState), { passive: true });
    window.requestAnimationFrame(setTopNavState);

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});

$('.carousel').carousel({
    interval: false,
  });
