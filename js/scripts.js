// Open and close the menu on small screens
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.menu');

function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? 'Close' : 'Menu';
    menu.classList.toggle('is-open', open);
}

menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        menuButton.focus();
    }
});

// Highlight the menu link of the section on screen.
// A section without its own link (such as Conferences) belongs to the last link before it.
const sections = [...document.querySelectorAll('main > section[id]')];
const menuLinks = [...menu.querySelectorAll('a[href^="#"]')];

function linkFor(section) {
    for (let i = sections.indexOf(section); i >= 0; i--) {
        const link = menuLinks.find((item) => item.hash === `#${sections[i].id}`);
        if (link) return link;
    }
    return null;
}

const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        const current = linkFor(entry.target);
        document.querySelector('.topbar').classList.toggle('is-at-top', entry.target.id === 'about');
        menuLinks.forEach((link) => {
            if (link === current) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    });
}, { rootMargin: '-40% 0px -60% 0px' });

sections.forEach((section) => observer.observe(section));
