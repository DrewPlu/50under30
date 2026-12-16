// Shared pieces for every page: the top bar, the slide-out menu and small helpers.
(function () {
    const pages = [
        { href: 'index.html', label: 'The list' },
        { href: 'goals.html', label: 'Progress' }
    ];
    const here = location.pathname.split('/').pop() || 'index.html';

    const header = document.createElement('header');
    header.className = 'topbar';
    header.innerHTML =
        '<button class="menu-button" aria-label="Open menu" aria-expanded="false" aria-controls="site-menu">' +
        '<span></span><span></span><span></span></button>' +
        '<a class="brand" href="index.html">50before30</a><span></span>';

    const menu = document.createElement('nav');
    menu.className = 'menu';
    menu.id = 'site-menu';
    pages.forEach(p => {
        const a = document.createElement('a');
        a.href = p.href;
        a.textContent = p.label;
        if (p.href === here) a.setAttribute('aria-current', 'page');
        menu.appendChild(a);
    });

    const scrim = document.createElement('div');
    scrim.className = 'menu-scrim';

    document.body.prepend(header, menu, scrim);

    const button = header.querySelector('.menu-button');
    function setOpen(open) {
        document.body.classList.toggle('menu-open', open);
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    button.addEventListener('click', () => setOpen(!document.body.classList.contains('menu-open')));
    scrim.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
})();

const STATUS_LABEL = { 'done': 'Done', 'in-progress': 'In progress', 'not-started': 'Not started' };

function formatPct(n) {
    return (Math.round(n * 10) / 10) + '%';
}

function summaryHTML(list) {
    const done = list.filter(g => g.status === 'done').length;
    const active = list.filter(g => g.status === 'in-progress').length;
    return `<strong>${done}</strong> done · <strong>${active}</strong> in progress · ` +
        `<strong>${list.length - done - active}</strong> to go`;
}

function barHTML(goal) {
    const cls = goal.status === 'done' ? 'bar done' : 'bar';
    return `<div class="${cls}" role="progressbar" aria-valuemin="0" aria-valuemax="100" ` +
        `aria-valuenow="${goal.progress}"><span style="width:${goal.progress}%"></span></div>`;
}
