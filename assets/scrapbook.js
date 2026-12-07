// Presentation layer only. Original profile, project data, and print content stay intact.
window.PFScrapbook = {
  show3DProjects: false,
  projectSkills(project, pf) {
    const { esc, inline } = PF;
    const skills = (pf.skills || []).map(skill => ({...skill, evidence:skill.evidence.filter(item => item.project === project.id)})).filter(skill => skill.evidence.length);
    return `<section id="project-skills" class="sec project-skills"><div class="wrap"><p class="eyebrow">Project experience</p><h2>Skills through experience</h2><div class="project-skill-tags">${(project.tags || []).map(tag=>`<span>${esc(tag)}</span>`).join('')}</div>${skills.length ? `<ul class="project-skill-evidence">${skills.map(skill=>`<li><h3>${esc(skill.name)}</h3><ul>${skill.evidence.map(item=>`<li>${inline(item.text)}</li>`).join('')}</ul></li>`).join('')}</ul>` : ''}</div></section>`;
  },
  async decorate(root, pf, projects) {
    const appsData = window.PFLocale ? PFLocale.data(await PF.loadJSON('data/apps.json')) : await PF.loadJSON('data/apps.json');
    const { esc } = PF;
    const show3D = this.show3DProjects;
    const detailUrl = id => `index.html?project=${encodeURIComponent(id)}`;
    const appsPending = appsData.some(app => app.isPlaceholder);
    const hero = root.querySelector('.hero');
    hero.querySelector('.hero-mark')?.remove();
    hero.querySelector('.wrap').classList.add('original-cover');
    // Reuse the supplied JPEGs unchanged. CSS blends white paper into the grid.
    const collage = (name, target, label, crop) => {
      const [width,height,x,y,cropWidth,cropHeight] = crop;
      const visual = `<span class="object-art collage-window" style="aspect-ratio:${cropWidth}/${cropHeight}"><img src="assets/images/cover-stickers/${name}.jpg" alt="" width="${width}" height="${height}" fetchpriority="high" style="width:${width/cropWidth*100}%;left:${-x/cropWidth*100}%;top:${-y/cropHeight*100}%"></span>`;
      return target ? `<a class="float-object collage-sticker sticker-${name}" href="${target}" aria-label="${label}">${visual}<span class="object-label">${label}</span></a>` : `<span class="float-object collage-sticker sticker-${name}" aria-hidden="true">${visual}</span>`;
    };
    hero.insertAdjacentHTML('afterbegin', `<svg class="collage-filters" aria-hidden="true" width="0" height="0"><defs><filter id="paper-cutout" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -8 -8 -8 0 23.2"/></filter></defs></svg><div class="desk wrap no-print">
      <p class="desk-note">A LITTLE SPACE FOR<br>THINGS I MAKE &amp; CARE ABOUT.</p>
      <span class="corner-note">DIGITAL WORKSPACE / PORTFOLIO</span>
      ${collage('journal', '#ios-apps', 'iOS apps', [600,600,105,135,400,335])}
      ${collage('coffee', '#work-experience', 'Work Experience', [500,500,90,100,315,285])}
      ${collage('blue-figures', show3D ? '#selected-work' : null, '3D Projects', [538,630,0,0,538,630])}
      ${collage('books', null, '', [736,736,40,140,640,495])}
      ${collage('tea', null, '', [600,600,165,150,270,310])}
      ${collage('sugar', null, '', [800,1200,235,495,330,250])}
      ${collage('exclamation', null, '', [736,1308,205,350,335,780])}
      ${collage('snowman', null, '', [600,600,120,40,360,510])}
      ${collage('tree', null, '', [697,1024,25,75,650,920])}
      <div class="desk-title"><p class="desk-kicker">HELLO, WELCOME TO MY</p><h2>little corner<br>of the <em>internet.</em><span class="title-star" aria-hidden="true">✳</span></h2></div>
      <div class="desk-bottom"><p>코드로 만들고, 경험으로 다듬는 작은 공간.</p><a class="text-link" href="#ios-apps">Explore my work <span aria-hidden="true">＋</span></a></div>
    </div>`);
    const topName = root.querySelector('.top-name');
    topName.innerHTML = `<span class="brand-symbol" aria-hidden="true">✳</span> ${esc(pf.profile?.nameEn || pf.profile?.name || 'Portfolio')}<span class="brand-suffix"> / portfolio</span>`;
    root.querySelector('.upd')?.classList.add('no-print');
    const nav = root.querySelector('.top nav ul');
    nav.innerHTML = '<li><a href="#work-experience">Work Experience</a></li><li><a href="#ios-apps">iOS apps</a></li>' + (show3D ? '<li><a href="#selected-work">3D Projects</a></li>' : '') + '<li><a href="#contact">Contact</a></li>';
    const intro = root.querySelector('#intro');
    const originalCover = hero.querySelector('.original-cover');
    const coverIntro = document.createElement('div');
    coverIntro.className = 'cover-intro';
    intro?.querySelectorAll('.about > p').forEach(p => coverIntro.append(p));
    const coverTitle = hero.querySelector('.desk-title');
    coverTitle.innerHTML = `<p class="desk-kicker">iOS · GAMES · XR</p><h1 class="cover-name">${esc(pf.profile?.name || '')}</h1><p class="cover-headline">${esc(pf.profile?.headline || '')}</p>`;
    coverTitle.append(coverIntro);
    coverTitle.insertAdjacentHTML('beforeend', '<a class="btn primary cover-experience-link" href="#work-experience">Work Experience</a>');
    const career = window.PFLocale ? PFLocale.data(await PF.loadJSON('content/experience.json')) : await PF.loadJSON('content/experience.json');
    const experience = document.createElement('section');
    experience.className = 'work-experience'; experience.id = 'work-experience';
    const selectedRole = new URL(location.href).searchParams.get('experience');
    const roleKey = role => role.company.toLowerCase();
    const roleDetail = career.roles.find(role => roleKey(role) === selectedRole);
    const visibleRoles = roleDetail ? [roleDetail] : career.roles;
    experience.classList.add('sec');
    experience.innerHTML = `<div class="wrap"><div class="career-section-heading"><p class="eyebrow">Professional experience and selected work case studies</p><h2>${esc(roleDetail ? roleDetail.company : career.title)}</h2></div><div class="career-list">${visibleRoles.map(role=>`<article class="career-role"><div class="career-heading"><div><h3>${esc(role.company)}</h3><p class="career-position">${esc(role.role)}</p></div><p class="career-period">${esc(role.period)}</p></div><p class="career-summary">${esc(role.summary)}</p>${roleDetail ? `<ul>${role.bullets.map(item=>`<li>${esc(item)}</li>`).join('')}</ul><div class="career-cases" aria-label="${esc(career.caseLabel)}">${role.cases.map((item,j)=>`<details open id="work-case-${roleKey(role)}-${j+1}"><summary>${esc(item.title)}</summary><div><p>${esc(item.text)}</p><ul>${item.items.map(point=>`<li>${esc(point)}</li>`).join('')}</ul></div></details>`).join('')}</div>` : `<a class="career-detail-link" href="index.html?experience=${encodeURIComponent(roleKey(role))}">View work experience</a>`}</article>`).join('')}</div></div>`;
    intro?.replaceWith(experience);
    originalCover.classList.add('print-cover');
    const apps = document.createElement('section');
    apps.id = 'ios-apps'; apps.className = 'sec apps-section no-print';
    apps.innerHTML = `<div class="wrap"><div class="section-heading"><div><p class="eyebrow">SMALL APPS, EVERYDAY IDEAS</p><h2>made for <em>every day.</em></h2></div><p class="section-aside">iOS APPS<br>${appsPending ? 'DETAILS IN PROGRESS' : 'DEVELOPMENT & OPERATIONS'}</p></div><p class="section-description">Explore my iOS projects, from the people they serve to the decisions behind them.</p><div class="app-grid">${appsData.map(app=>`<article class="app-placeholder ${['sage','blue','sand'].includes(app.tone) ? app.tone : 'sage'}"><a class="app-preview" href="app.html?p=${encodeURIComponent(app.id)}" aria-label="View ${esc(app.title)} project">${PFAppPreview()}<span class="placeholder-tag">VIEW PROJECT</span></a><div class="app-caption"><h3 class="app-card-title">${PFAppIcon(app)}<span>${esc(app.title)}</span></h3>${app.isPlaceholder ? '<span class="coming-soon">In progress</span>' : ''}</div><p>${esc(app.summary)}</p><div class="app-card-links"><a class="app-project-link" href="app.html?p=${encodeURIComponent(app.id)}">VIEW PROJECT <span aria-hidden="true">＋</span></a>${PF.isUrl(app.appStore) ? `<a class="app-link-note" href="${esc(app.appStore)}" target="_blank" rel="noopener noreferrer">App Store</a>` : '<span class="app-link-note">App Store link coming soon</span>'}</div></article>`).join('')}</div></div>`;
    experience.after(apps);
    const work = document.createElement('section');work.id = 'selected-work';work.className='sec work-overview no-print';
    work.innerHTML = `<div class="wrap"><div class="section-heading"><div><p class="eyebrow">FROM AN IDEA TO SOMETHING PLAYABLE</p><h2>a little more <em>play.</em><span class="heading-spark" aria-hidden="true">✳</span></h2></div><p class="section-aside">UNITY PROJECTS<br>현재는 템플릿 샘플입니다</p></div><div class="work-grid">${projects.map(p=>`<a class="work-card" href="${esc(detailUrl(p.id))}"><div class="work-image">${p.cover?`<img src="${esc(PF.srcPath(p.id,p.cover))}" alt="${esc(p.title)} 게임 화면" loading="lazy">`:''}<span>VIEW PROJECT</span></div><div class="work-card-title"><h3>${esc(p.title)}</h3><span aria-hidden="true">＋</span></div><p>${esc(p.tagline || '')}</p></a>`).join('')}</div></div>`;
    // Keep the home page as an overview; project content lives on dedicated pages.
    if (show3D) apps.after(work);
    root.querySelectorAll('a[href^="#p-"]').forEach(a => {
      const anchor = a.getAttribute('href').slice(3);
      const project = projects.find(p => anchor === p.id || anchor.startsWith(`${p.id}-`));
      if (project) a.href = detailUrl(project.id);
    });
    root.querySelector('#stack')?.remove();
    root.querySelector('#glance')?.remove();
    root.querySelector('#contact .ct-lk')?.remove();
    const contactHead = document.createElement('h2');contactHead.className='contact-title no-print';contactHead.innerHTML="let’s build<br><em>something good.</em>";
    root.querySelector('#contact .eyebrow')?.after(contactHead);
    root.querySelector('#contact .wrap')?.insertAdjacentHTML('beforeend','<div class="footer-note no-print"><span>MADE WITH CARE, AND A LITTLE CURIOSITY.</span><a href="#cover">Back to top ＋</a></div>');
  }
};
