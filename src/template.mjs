import { repos, shots, site } from './content.mjs';

const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** The mark: an F cut from three bars, in project colours. In the header it is the first letter of the name. */
const mark = `<svg viewBox="0 0 40 48" aria-hidden="true"><rect width="11" height="48" fill="var(--a)"/><rect x="13" width="27" height="11" fill="var(--b)"/><rect x="13" y="19" width="18" height="11" fill="var(--c)"/></svg>`;

const icon = (name, path) => `<svg class="${name}" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const moon = icon('moon', 'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z');
const sun = icon('sun', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2');

/** Light or dark: like the device until the visitor presses the button, which is then remembered. Runs in <head>, so nothing flashes. */
const themeScript = `
(() => {
    const device = matchMedia('(prefers-color-scheme: dark)');
    let chosen = null;
    try { chosen = localStorage.getItem('theme'); } catch {}
    const show = () => {
        const theme = chosen ?? (device.matches ? 'dark' : 'light');
        document.documentElement.dataset.theme = theme;
        document.querySelector('meta[name=theme-color]').content = theme === 'dark' ? '#0c1a16' : '#edf2ef';
    };
    window.switchTheme = () => {
        chosen = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('theme', chosen); } catch {}
        show();
    };
    device.addEventListener('change', show);
    show();
})();
`;

/** One complete page. `t` is a language from content.mjs, `root` the relative path back to the site root. */
export function page(code, t, root) {
    const otherHref = t.other.code === 'en' ? '../' : 'ar/';

    return `<!DOCTYPE html>
<html lang="${code}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${site.url}/${t.path}">
<link rel="alternate" hreflang="en" href="${site.url}/">
<link rel="alternate" hreflang="ar" href="${site.url}/ar/">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${site.url}/${t.path}">
<meta property="og:image" content="${site.url}/images/social.png">
<meta name="theme-color" content="#edf2ef">
<script>${themeScript}</script>
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}style.css">
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>

<header class="top wrap">
    <a class="mark" href="#main" aria-label="Faisal Al-Atasi"><span dir="ltr" aria-hidden="true">${mark}aisal Al-Atasi</span></a>
    <nav>
        ${Object.entries(t.nav).map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('\n        ')}
    </nav>
    <a class="lang" href="${otherHref}" lang="${t.other.code}" hreflang="${t.other.code}">${esc(t.other.label)}</a>
    <button class="theme" type="button" onclick="switchTheme()" aria-label="${esc(t.theme)}" title="${esc(t.theme)}">${moon}${sun}</button>
</header>

<main id="main">
<section class="hero wrap">
    <p class="name">${esc(t.hero.name)}</p>
    <h1>${esc(t.hero.headline)}</h1>
    <p class="intro">${esc(t.hero.intro)}</p>
    <p class="actions">
        <a class="button" href="mailto:${site.email}">${esc(t.hero.email)}</a>
        <a class="button quiet" href="${root}${site.cv}" download>${esc(t.hero.cv)}</a>
    </p>
</section>

${bar(t)}

<section id="work" class="wrap section">
    <h2>${esc(t.work.title)}</h2>
    <p class="lead">${esc(t.work.intro)}</p>
    ${t.work.items.map((item) => project(item, t, root)).join('\n')}
</section>

<section id="experience" class="wrap section split">
    <h2>${esc(t.experience.title)}</h2>
    <div>
        <h3>${esc(t.experience.role)}, <bdi>${esc(t.experience.company)}</bdi></h3>
        <p class="meta">${esc(t.experience.companyNote)}<br>${esc(t.experience.period)}. ${esc(t.experience.place)}</p>
        <ul class="ticks">
            ${t.experience.points.map((point) => `<li>${esc(point)}</li>`).join('\n            ')}
        </ul>
        <h3 class="gap">${esc(t.experience.education)}</h3>
        <p class="meta">${esc(t.experience.school)}</p>
    </div>
</section>

<section id="skills" class="wrap section split">
    <h2>${esc(t.skills.title)}</h2>
    <dl class="skills">
        ${t.skills.groups.map(([group, list]) => `<div><dt>${esc(group)}</dt><dd>${esc(list)}</dd></div>`).join('\n        ')}
    </dl>
</section>

<section id="contact" class="wrap section split">
    <h2>${esc(t.contact.title)}</h2>
    <div>
        <p class="lead">${esc(t.contact.text)}</p>
        <dl class="contact">
            <div><dt>${esc(t.contact.email)}</dt><dd><a href="mailto:${site.email}" dir="ltr">${site.email}</a></dd></div>
            <div><dt>${esc(t.contact.whatsapp)}</dt><dd><a href="https://wa.me/${site.whatsapp}" dir="ltr">${site.phone}</a></dd></div>
            <div><dt>${esc(t.contact.linkedin)}</dt><dd><a href="${site.linkedin}" dir="ltr">faisal-al-atasi</a></dd></div>
            <div><dt>${esc(t.contact.github)}</dt><dd><a href="${site.github}" dir="ltr">faisal-963</a></dd></div>
            <div><dt>${esc(t.contact.cv)}</dt><dd><a href="${root}${site.cv}" download>${esc(t.hero.cv)}</a></dd></div>
        </dl>
    </div>
</section>
</main>

<footer class="wrap foot">${esc(t.footer)}</footer>
</body>
</html>
`;
}

/** The signature: a stock bar cut into projects, with the leftover hatched like a reusable offcut. */
function bar(t) {
    return `<figure class="bar wrap">
    <div class="stock">
        ${t.work.items.map((item) => `<a class="piece is-${item.id}" href="#${item.id}"><span>${esc(item.short)}</span></a>`).join('\n        ')}
        <a class="piece offcut hatch" href="#contact"><span>${esc(t.bar.offcut)}</span></a>
    </div>
    <figcaption><span>${esc(t.bar.caption)}</span></figcaption>
</figure>`;
}

function project(item, t, root) {
    const repo = repos[item.id];
    const [width, height] = shots[item.id];

    return `<article id="${item.id}" class="project is-${item.id}">
        <div class="text">
            <h3>${esc(item.name)}</h3>
            <p>${esc(item.summary)}</p>
            <div class="hard"><h4>${esc(t.work.hard)}</h4><p>${esc(item.hard)}</p></div>
            <ul class="ticks">
                ${item.points.map((point) => `<li>${esc(point)}</li>`).join('\n                ')}
            </ul>
            <p class="stack" dir="ltr">${item.stack.map((tool) => `<span>${esc(tool)}</span>`).join(' ')}</p>
            ${repo.published ? `<p><a class="source" href="${site.github}/${repo.name}">${esc(t.work.source)}</a></p>` : ''}
        </div>
        <a class="shot" href="${root}images/${item.id}.jpg"><img src="${root}images/${item.id}.jpg" alt="${esc(item.alt)}" width="${width}" height="${height}" loading="lazy"></a>
    </article>`;
}
