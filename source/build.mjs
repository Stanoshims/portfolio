import { createHash } from 'node:crypto';
import { writeFile, readFile, copyFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, projects, sections } from './professional-content.mjs';

const site = process.argv[2] ? resolve(process.argv[2]) : fileURLToPath(new URL('../', import.meta.url));
const courseContent = new URL('./course-content.json', import.meta.url);
const viewerVersion = createHash('sha256')
  .update(await readFile(courseContent))
  .update(await readFile(new URL('../js/viewer.js', import.meta.url)))
  .update(await readFile(new URL('../css/template.css', import.meta.url)))
  .digest('hex').slice(0, 12);
const professionalStyleVersion = createHash('sha256')
  .update(await readFile(new URL('../css/professional.css', import.meta.url)))
  .digest('hex').slice(0, 12);
const cv = 'assets/stanislaus-oshimeje-cv.pdf';
const linkedin = 'https://www.linkedin.com/in/stanislaus-oshimeje';
const github = 'https://github.com/Stanoshims';
const scholar = 'https://scholar.google.com/citations?user=2PeA70IAAAAJ&hl=en';
const orcid = 'https://orcid.org/0000-0001-6092-7180';
const mail = 'mailto:soshimej@mtu.edu';
const google = 'https://sites.google.com/view/stanislaus-oshimeje';
const navigation = [
  ['index.html', 'Home'], ['about.html', 'About Me'], ['projects.html', 'Research & Projects'],
  ['skills.html', 'Technical Skills'], ['experience.html', 'Experience'],
  ['presentations.html', 'Presentations'], ['cv.html', 'CV'], ['contact.html', 'Contact']
];
const icons = {
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7m0-10v.1m4 10v-7m0 3a3 3 0 0 1 6 0v4"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2c-3.13.68-3.79-1.32-3.79-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.23.71-1.52-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.1 1.15a10.77 10.77 0 0 1 5.64 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.27c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/>',
  scholar: '<path d="m2 9 10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5m4-2v6"/>',
  orcid: '<circle cx="12" cy="12" r="9"/><path d="M8 10v6m0-9v.1m4 3h2a3 3 0 0 1 0 6h-2z"/>',
  cv: '<path d="M12 3v12m-4-4 4 4 4-4M5 17v3h14v-3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'
};
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const icon = (id) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
const link = (url, label, opts = '') => `<a href="${escape(url)}"${opts ? ' ' + opts : ''}>${escape(label)}</a>`;
function profiles() {
  return `<div class="profile-links">
    <a href="${linkedin}">${icon('linkedin')} LinkedIn</a>
    <a href="${escape(scholar)}">${icon('scholar')} Google Scholar</a>
    <a href="${orcid}">${icon('orcid')} ORCID</a>
    <a href="${github}">${icon('github')} GitHub</a>
    <a href="${cv}" download>${icon('cv')} Download CV</a>
  </div>`;
}
function layout(title, description, active, content, script = false) {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} | Stanislaus Oshimeje</title><meta name="description" content="${escape(description)}">
<link rel="stylesheet" href="css/template.css${script ? `?v=${viewerVersion}` : ''}"><link rel="stylesheet" href="css/professional.css${active === 'index.html' ? `?v=${professionalStyleVersion}` : ''}">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap head"><a class="brand" href="index.html">Stanislaus Oshimeje</a>
<nav aria-label="Primary"><ul class="nav">${navigation.map(([url, label]) =>
  `<li>${link(url, label, active === url ? 'aria-current="page"' : '')}</li>`).join('')}</ul></nav>
</div></header>
<main id="main">${content}</main>
<footer class="site-footer"><div class="wrap foot"><div><strong>Stanislaus Oshimeje</strong><p>Human factors and UX research · Houghton, Michigan</p></div>${profiles()}</div></footer>
${script ? `<script src="js/viewer.js?v=${viewerVersion}" data-content-url="content.json?v=${viewerVersion}"></script>` : ''}
</body>
</html>`;
}
function intro(title, description) {
  return `<header class="page-intro"><h1>${escape(title)}</h1><p class="lede">${escape(description)}</p></header>`;
}
const wrap = (inner) => `<div class="wrap page-wrap">${inner}</div>`;
const projectHref = (item) => `project-${item.id}.html`;
const tags = (values) => `<ul class="skill-tags" aria-label="Methods and skills">${values.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
function media(item, decorative = false) {
  if (item.image) return `<img src="${escape(item.image)}" alt="${decorative ? '' : escape(item.alt)}" loading="lazy">`;
  return '';
}
function card(item) {
  const visual = media(item, true);
  return `<article class="card project-card" id="${item.id}">
    ${visual ? `<a class="card-thumb" href="${projectHref(item)}" aria-label="Read ${escape(item.title)}">${visual}</a>` : ''}
    <div class="card-body"><p class="meta">${escape(item.status)}</p>
    <h3>${link(projectHref(item), item.title)}</h3><p>${escape(item.summary)}</p>
    </div></article>`;
}
function textSection(title, body) {
  return `<section><h2>${escape(title)}</h2><p>${escape(body)}</p></section>`;
}
function itemLinks(items) {
  return items?.length ? `<ul class="evidence-links">${items.map(([label, url]) =>
    `<li>${link(url, label, url.endsWith('.pptx') ? 'download' : '')}</li>`).join('')}</ul>` : '';
}
function comparisonImage(image) {
  if (!image) return '';
  const [src, alt, caption] = image;
  return `<figure><a href="${escape(src)}" aria-label="${escape('Open screenshot: ' + alt)}">
    <img src="${escape(src)}" alt="${escape(alt)}" loading="lazy"></a>
    <figcaption>${escape(caption)}</figcaption></figure>`;
}
function researchComparison({ before, recommendation, after, beforeImage, afterImage, afterLink }) {
  return `<section class="research-comparison" aria-labelledby="comparison-heading">
    <h2 id="comparison-heading">Before and after</h2>
    <div class="comparison-grid">
      <section><h3>Original interface</h3><p>${escape(before)}</p>${comparisonImage(beforeImage)}</section>
      <section><h3>Research recommendation</h3><p>${escape(recommendation)}</p></section>
      <section><h3>Subsequent improvements</h3><p>${escape(after)}</p>${comparisonImage(afterImage)}
      ${afterLink ? link(afterLink[1], afterLink[0]) : ''}</section>
    </div>
  </section>`;
}
async function page(path, title, description, active, content, script) {
  await writeFile(join(site, path), layout(title, description, active, content, script), 'utf8');
}

await page('index.html', 'Human Factors & UX Research', 'A portfolio of human factors research, AI evaluation, and technology innovation.', 'index.html', `
<section class="home-hero"><div class="wrap hero-layout"><div class="hero-copy">
  <p class="kicker">Human Factors &amp; UX Research</p>
  <h1>Stanislaus<br>Oshimeje<span>.</span></h1>
  <p class="hero-lede">I study human capabilities and limitations and use those insights to design technology that helps people learn, think, and make decisions.</p>
  <p class="hero-affiliation">PhD researcher · Michigan Technological University</p>
  <div class="actions"><a class="btn btn-primary" href="projects.html">Explore selected work</a></div>
  ${profiles()}
</div><figure class="hero-photo"><img src="assets/stanislaus.jpg" alt="Stanislaus Oshimeje speaking with event attendees"></figure></div></section>
<section class="wrap page-wrap accomplishments" aria-labelledby="accomplishments-heading">
  <h2 id="accomplishments-heading">Research and professional accomplishments</h2>
  <dl class="accomplishment-grid">
    <div><dt>Research participant sessions</dt><dd class="accomplishment-value">520+</dd><dd>Online and laboratory studies</dd></div>
    <div><dt>Customer discovery interviews</dt><dd class="accomplishment-value">100+</dd><dd>Technology commercialization research</dd></div>
    <div><dt>${link('#ux-impact', 'Websites improved')}</dt><dd class="accomplishment-value">3</dd><dd>Research-informed usability improvements</dd></div>
    <div><dt>${link('research.html', 'First-author publications')}</dt><dd class="accomplishment-value">2</dd><dd>Published academic research</dd></div>
    <div><dt>Research assistants supervised</dt><dd class="accomplishment-value">5</dd><dd>Research leadership and coordination</dd></div>
  </dl>
</section>
<section class="wrap page-wrap impact-feature" id="ux-impact" aria-labelledby="ux-impact-heading">
  <h2 id="ux-impact-heading">UX Research with Real-World Impact</h2>
  <p class="lede">I study how people interact with digital interfaces, including websites, video games, research simulators, and AI tools. I turn behavioral evidence into design recommendations that have informed improvements to web platforms.</p>
  <div class="card-grid">${projects.filter(item => item.impact).map(card).join('')}</div>
</section>
<section class="wrap page-wrap featured"><div class="section-head"><h2>Selected work</h2>${link('projects.html', 'All projects')}</div>
  <div class="card-grid">${projects.filter(item => item.featured).slice(0, 3).map(card).join('')}</div>
</section>
<section class="home-bottom"><div class="wrap home-bottom-inner"><div><h2>From training to technology research</h2>
<p>I bring experience teaching, designing curricula, and facilitating workplace training to research on how people learn and use intelligent systems.</p></div>
<a class="btn" href="experience.html">View experience</a></div></section>`);

await page('about.html', 'About Me', 'Education, research interests, and background.', 'about.html', wrap(`
${intro('About me', 'I am a Ph.D. researcher in Applied Cognitive Science and Human Factors at Michigan Technological University, passionate about understanding human behavior and designing technologies that enhance human performance and user experience.')}
<div class="about-grid"><div class="prose">
<p>My research spans human–AI interaction, human–robot interaction, usability evaluation, and judgment and decision-making. I have conducted and contributed to mixed-methods research involving over 520 participant sessions, applying qualitative interviews, controlled experiments, surveys, eye tracking, and statistical analysis using R and Python.</p>
<p>I translate research findings into practical solutions, including usability recommendations that have informed improvements to operational websites. Through interdisciplinary research, entrepreneurship, and collaborative projects, I aim to bridge the gap between academic research and real-world technological innovation.</p>
<p>Before graduate research, I worked internationally in education, curriculum development, and workplace training. That work taught me to observe what people need to learn, design for their context, and evaluate whether an intervention helps.</p>
<h2>Education</h2>
<ul class="degree-list"><li><strong>PhD, Applied Cognitive Science and Human Factors</strong><span>Michigan Technological University · in progress</span></li>
<li><strong>MS, Applied Cognitive Science and Human Factors</strong><span>Michigan Technological University</span></li>
<li><strong>Master’s in Education</strong><span>Universidad de Especialidades Espíritu Santo (UEES)</span></li>
<li><strong>Food Process Engineering</strong><span>Polytechnic University of Tachira</span></li></ul>
<a class="btn btn-primary" href="${cv}" download>${icon('cv')} Download CV</a>
</div><figure class="about-photo"><img src="assets/conference-portrait.png" alt="Stanislaus Oshimeje presenting in a lecture hall"><figcaption>Presenting at the 18th International Conference on Naturalistic Decision Making (NDM) at the University of Virginia in Charlottesville, Virginia.</figcaption></figure></div>`));
await page('projects.html', 'Research and Projects', 'Case studies grouped by research and technical field.', 'projects.html', wrap(`
${intro('Research and projects', 'Usability studies, graduate research, technology prototypes, and data analysis.')}
<nav class="jump-links" aria-label="Project categories">${categories.map(([id, label]) => link('#' + id, label)).join('')}${link('research.html', 'Research and publications')}${link('course-projects.html', 'All six HF5430 projects')}</nav>
${categories.map(([id, label]) => `<section class="category" id="${id}"><h2>${escape(label)}</h2><div class="card-grid">${projects.filter(item => item.category === id).map(card).join('')}</div>${id === 'innovation' ? '<p><a href="presentations.html#fellowship">View Entrepreneurial Fellowship projects and slides</a></p>' : ''}</section>`).join('')}
<div class="resource-strip"><div><h2>HF5430 course portfolio</h2><p>Group projects and individual presentations from Human–AI Interaction at Michigan Tech.</p></div><a class="btn" href="hf5430.html">Browse course work</a></div>`));

for (const item of projects) {
  const visual = item.comparison ? '' : media(item);
  const learningDemo = item.id === 'llm-transparency' ? `<details class="demo"><summary>Explore the prototype flow</summary><ol>
    <li><strong>Clarify the request.</strong> Supply an audience, duration, and purpose.</li>
    <li><strong>Review the plan.</strong> Confirm or revise each suggested default.</li>
    <li><strong>Inspect a claim.</strong> Check whether it draws on a named source or needs verification.</li>
  </ol></details>` : '';
  const interactive = item.embed ? `<details class="demo"><summary>Explore the interactive map</summary>
   <iframe title="Interactive R Leaflet map" src="${escape(item.embed)}" loading="lazy" sandbox="allow-scripts" width="900" height="600"></iframe></details>` : '';
  const video = item.video ? `<section class="project-video"><h2>${escape(item.video.title)}</h2>
    <video controls playsinline preload="metadata" poster="${escape(item.video.poster || item.image)}" aria-label="${escape(item.video.title)}">
      <source src="${escape(item.video.src)}" type="video/mp4">
    </video><p>${escape(item.video.description)}</p></section>` : '';
  const poster = item.poster ? `<section id="research-poster" class="research-poster"><h2>Research poster</h2>
    <a href="${escape(item.poster.src)}" aria-label="Open the full-size Rocket League research poster"><img src="${escape(item.poster.preview)}" alt="${escape(item.poster.alt)}" loading="lazy"></a>
    <p>${link(item.poster.src, 'Open the full-size poster')}</p></section>` : '';
  const componentDemo = item.id === 'figma-component-tutorial' ? `<details class="demo"><summary>Try the linked-component behavior</summary>
    <div class="demo-fields"><span id="linked-example">Linked instance</span><span>Standalone field</span></div>
    <label class="demo-toggle"><input type="checkbox" aria-controls="linked-example"> Apply a stronger border to the main component</label>
    <p>The linked instance inherits the update. The standalone field retains its local border.</p></details>` : '';
  await page(projectHref(item), item.title, item.summary, 'projects.html', wrap(`
  <article class="case-study">
    <a class="back-link" href="projects.html#${escape(item.category)}">All research and projects</a>
    <header class="case-head"><p class="meta">${escape(item.categoryLabel || categories.find(([id]) => id === item.category)[1])} · ${escape(item.status)}</p>
      <h1>${escape(item.title)}</h1><p class="lede">${escape(item.summary)}</p></header>
    ${item.impact ? `<div class="case-impact">${textSection('Research impact', item.impact)}</div>` : ''}
    ${visual ? `<figure class="case-media">${visual}${item.caption ? `<figcaption>${escape(item.caption)}</figcaption>` : ''}</figure>` : ''}
    <div class="case-grid"><div class="prose">
      ${textSection(item.impact ? 'Research objective' : 'Research question', item.question)}
      ${textSection(item.impact ? 'Research methods' : 'Approach', item.method)}
      ${textSection(item.status === 'Research proposal' ? 'Planned analysis' : item.impact ? 'Key usability findings' : 'Findings and deliverables', item.outcome)}
      ${learningDemo}${componentDemo}${interactive}${video}${poster}
    </div><aside class="case-aside">
      ${item.stakeholder ? `<h2>Stakeholder</h2><p>${escape(item.stakeholder)}</p>` : ''}
      <h2>My contribution</h2><p>${escape(item.role)}</p>
      ${item.team ? `<h2>Collaborators</h2><p>${escape(item.team)}</p>` : ''}
      <h2>Methods and skills</h2>${tags(item.skills)}
      ${item.links?.length ? `<h2>Project materials</h2>${itemLinks(item.links)}` : ''}
    </aside></div>
    ${item.comparison ? researchComparison(item.comparison) : ''}
  </article>`));
}

await page('skills.html', 'Technical Skills', 'Research methods, data analysis, and prototyping skills.', 'skills.html', wrap(`
${intro('Technical skills', 'How I design studies, analyze behavior, prototype interactions, and help teams evaluate emerging technology.')}
<div class="skills-grid">${sections.skills.map(([title, copy, methods, examples]) => `<article class="surface skill-card">
  <h2>${escape(title)}</h2><p>${escape(copy)}</p>
  <p class="skill-methods">${escape(methods)}</p>
  ${itemLinks(examples)}
</article>`).join('')}</div>`));
await page('experience.html', 'Professional Experience', 'Research, commercialization, education, and training experience.', 'experience.html', wrap(`
${intro('Professional experience', 'Human factors research and technology commercialization, grounded in international teaching and workplace training.')}
<div class="timeline">${sections.experience.map(([title, org, date, copy, materials, lesson]) => `<article${lesson ? ' id="stem-teacher"' : ''}><p class="meta">${escape(date)}</p>
<div><h2>${escape(title)}</h2><p class="org">${escape(org)}</p><p>${escape(copy)}</p>
${lesson ? `<details class="demo teaching-video"><summary>${escape(lesson.title)}</summary>
<iframe title="${escape(lesson.title)}" src="${escape(lesson.embed)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
</details>` : ''}${itemLinks(materials)}</div></article>`).join('')}</div>
<section class="resource-strip"><div><h2>Teach Galápagos</h2><p>Curriculum design and professional development for English teachers, with lesson observation and feedback.</p>
${itemLinks([['Content and Language Integrated Learning workshop (PowerPoint)', 'assets/clil-teacher-training.pptx'],['Project-based learning workshop (PowerPoint)', 'assets/project-based-teaching.pptx']])}</div>
<a class="btn" href="${google}/project-page">View teaching project</a></section>
<section class="prose lower"><h2>Leadership and service</h2><p>Department representative for Graduate Student Government, program manager for the Michigan Tech NSBE chapter, and summer youth counselor. Participated in ${link('https://gis-production-eu.s3.eu-west-1.amazonaws.com/attachments/opportunityapplication/1500657793_original.pdf', 'AIESEC’s Global Talent Exchange in Colombia (certificate PDF)')}.</p></section>`));

await page('presentations.html', 'Presentations and Achievements', 'Conference presentations, course decks, and professional recognition.', 'presentations.html', wrap(`
${intro('Presentations and achievements', 'Selected talks, conference contributions, and recognition.')}
<nav class="jump-links" aria-label="Presentation collections"><a href="#fellowship">Entrepreneurial Fellowship slides</a><a href="course-presentations.html">HF5430 course presentations</a></nav>
<div class="timeline">${sections.achievements.map(([title, org, copy, url, materials]) => `<article><p class="meta">${escape(org)}</p><div>
<h2>${url ? link(url, title) : escape(title)}</h2><p>${escape(copy)}</p>${itemLinks(materials)}</div></article>`).join('')}</div>
<section class="category" id="fellowship" aria-labelledby="fellowship-title">
  <h2 id="fellowship-title">Entrepreneurial Fellowship</h2>
  <p class="lede">Team presentations from my technology commercialization work with Michigan Tech’s Office of Innovation and Commercialization.</p>
  <div class="project-gallery presentation-gallery" data-render="presentations" data-collection="fellowship"></div>
</section>
<div class="resource-strip"><div><h2>Course presentations</h2><p>Six individual HF5430 presentations with slide viewers.</p></div><a class="btn" href="course-presentations.html">View course presentations</a></div>`), true);
await page('research.html', 'Research and Publications', 'Verified publications, academic contributions, and research profiles.', 'projects.html', wrap(`
${intro('Research and publications', 'Published work in human factors and educational research.')}
<div class="publication-list">${sections.publications.slice(0, 2).map(([title, citation, uri], index) => `<article><p class="meta">Publication</p><h2>${link(uri, title)}</h2><p>${escape(citation)}</p>
${index === 1 ? `<p class="related-source">${link(sections.publications[2][2], 'Related 2023 university repository version with Flores Barahona and Contreras Falcones')}</p>` : ''}</article>`).join('')}</div>
<section class="publication-list lower" aria-labelledby="conference-works"><h2 id="conference-works">Conference paper</h2><article>
<h3>${link('https://scholar.google.com/citations?view_op=view_citation&hl=en&user=2PeA70IAAAAJ&citation_for_view=2PeA70IAAAAJ:d1gkVwhDpl0C', 'Using Task Diagrams to Improve Cognitive Esports Training')}</h3>
<p>Oshimeje, S., McDougald, N., Roose, K., &amp; Veinott, E. S. (2026). 18th International Conference on Naturalistic Decision Making, 1–6.</p>
<p class="related-source">${link('https://naturalisticdecisionmaking.org/wp-content/uploads/2026/02/NDM18Agenda.pdf#page=11', 'Official conference program')}</p>
</article></section>
<div class="resource-strip"><div><h2>Research presentations</h2><p>Conference talks and posters are listed with their venues and supporting links.</p></div>
<a class="btn" href="presentations.html">View presentations</a></div><p class="lower"><a href="${orcid}">${icon('orcid')} View ORCID record</a></p>`));
await page('cv.html', 'Curriculum Vitae', 'Download the current public-facing CV.', 'cv.html', wrap(`
${intro('Curriculum vitae', 'Education, research appointments, professional experience, leadership, and selected project work.')}
<p><a class="btn btn-primary" href="${cv}" download>${icon('cv')} Download CV (PDF)</a> <a class="btn" href="${cv}">Open PDF</a></p>`));
await page('contact.html', 'Contact', 'Connect with Stanislaus Oshimeje about research and technology opportunities.', 'contact.html', wrap(`
${intro('Contact', 'I’m interested in opportunities in human factors, human-centered AI, UX research, data analysis, and technology innovation.')}
<div class="contact-card surface"><h2>Stanislaus Oshimeje</h2><p>Michigan Technological University · Houghton, Michigan</p>
<a class="btn btn-primary" href="${mail}">${icon('mail')} soshimej@mtu.edu</a>${profiles()}</div>`));

await page('hf5430.html', 'HF5430 Human–AI Interaction', 'Stanley Oshimeje’s Fall 2026 course portfolio.', 'projects.html', wrap(`
<div class="course-banner"><img src="assets/stanislaus.jpg" alt="Stanley Oshimeje">
<div><p class="meta">Course portfolio</p><h1>Stanley Oshimeje</h1><p class="lede">Human–AI Interaction · Michigan Tech</p>
<p>HF5430 · Fall 2026<br>Houghton, MI</p><p>Coursework from HF5430 Human–AI Interaction at Michigan Tech. Projects are shared with classmates where the work was joint. Course presentations are Stanley’s own.</p>
<div class="actions"><a class="btn btn-primary" href="course-projects.html">Course projects</a><a class="btn" href="course-presentations.html">Course presentations</a><a class="btn" href="research.html">Research outside the course</a></div>
</div></div>`));
await page('course-projects.html', 'HF5430 Course Projects', 'Group projects and course deliverables.', 'projects.html', wrap(`
<a class="back-link" href="hf5430.html">HF5430 course portfolio</a>
<div data-project-intro>${intro('Human–AI Interaction projects', 'Six projects from HF5430. Each group project credits its collaborators.')}</div>
<div class="project-gallery" data-render="projects"></div><article class="project-detail" data-project-detail hidden></article>`), true);
await page('course-presentations.html', 'HF5430 Course Presentations', 'Individual Human–AI Interaction presentations by Stanley Oshimeje.', 'presentations.html', wrap(`
<a class="back-link" href="hf5430.html">HF5430 course portfolio</a>
${intro('Course presentations', 'Six individual presentations from HF5430 Human–AI Interaction.')}
<div class="project-gallery presentation-gallery" data-render="presentations"></div>`), true);
await copyFile(courseContent, join(site, 'content.json'));
