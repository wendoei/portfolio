// Presentation layer only. Original profile, project data, and print content stay intact.
window.PFScrapbook = {
  async decorate(root, pf, projects) {
    const appsData = window.PFLocale ? PFLocale.data(await PF.loadJSON('data/apps.json')) : await PF.loadJSON('data/apps.json');
    const { esc } = PF;
    const appsPending = appsData.some(app => app.isPlaceholder);
    const hero = root.querySelector('.hero');
    hero.querySelector('.hero-mark')?.remove();
    hero.querySelector('.wrap').classList.add('original-cover');
    const floatLink = (cls, target, label, visual) => `<a class="float-object ${cls}" href="${target}" aria-label="${label}"><span class="object-art">${visual}</span><span class="object-label">${label}</span></a>`;
    hero.insertAdjacentHTML('afterbegin', `<div class="desk wrap no-print">
      <p class="desk-note">A LITTLE SPACE FOR<br>THINGS I MAKE &amp; CARE ABOUT.</p>
      <span class="corner-note">DIGITAL WORKSPACE / PORTFOLIO</span>
      ${floatLink('float-phone', '#ios-apps', 'iOS apps', '<span class="mini-phone"><span class="phone-island"></span><span class="phone-flower">✳</span><span class="phone-caption">made for<br>every day.</span><span class="phone-home"></span></span>')}
      ${floatLink('float-code', '#stack', 'Under the hood', '<span class="code-sticker">&lt;/&gt;</span>')}
      ${floatLink('float-game', '#selected-work', '3D Projects', '<span class="gamepad"><i class="dpad"></i><i class="game-button one"></i><i class="game-button two"></i><i class="game-light"></i></span>')}
      ${floatLink('float-photo', projects[0] ? `#p-${esc(projects[0].id)}` : '#selected-work', 'A work in progress', `<span class="polaroid">${projects[0]?.cover ? `<img src="${esc(PF.srcPath(projects[0].id, projects[0].cover))}" alt="" loading="eager">` : '<span>PLAY</span>'}<span>little things, built with care</span></span>`) }
      <span class="float-object float-star" aria-hidden="true"><span class="object-art paper-star">✳</span></span>
      <span class="float-object float-disc" aria-hidden="true"><span class="object-art disc"></span></span>
      <span class="desk-sticker">a little curious.<br>a little playful.</span>
      <div class="desk-title"><p class="desk-kicker">HELLO, WELCOME TO MY</p><h2>little corner<br>of the <em>internet.</em><span class="title-star" aria-hidden="true">✳</span></h2></div>
      <div class="desk-bottom"><p>코드로 만들고, 경험으로 다듬는 작은 공간.</p><a class="text-link" href="#selected-work">Explore my work <span aria-hidden="true">＋</span></a></div>
    </div>`);
    const topName = root.querySelector('.top-name');
    topName.innerHTML = `<span class="brand-symbol" aria-hidden="true">✳</span> ${esc(pf.profile?.nameEn || pf.profile?.name || 'Portfolio')}<span class="brand-suffix"> / portfolio</span>`;
    root.querySelector('.upd')?.classList.add('no-print');
    const nav = root.querySelector('.top nav ul');
    nav.innerHTML = '<li><a href="#intro">About</a></li><li><a href="#ios-apps">iOS apps</a></li><li><a href="#selected-work">3D Projects</a></li><li><a href="#contact">Contact</a></li>';
    const aboutHead = root.querySelector('#intro .sec-head');
    aboutHead?.insertAdjacentHTML('beforeend', '<span class="about-stamp no-print" aria-hidden="true">thoughtfully<br><em>made.</em></span>');
    const intro = root.querySelector('#intro');
    const originalCover = hero.querySelector('.original-cover');
    const identity = document.createElement('div');
    identity.className = 'identity no-print';
    identity.innerHTML = `<p class="identity-name">${esc(pf.profile?.name || '')}<span>${esc(pf.profile?.nameEn || '')}</span></p><p>${esc(pf.profile?.headline || '')}</p>`;
    intro?.querySelector('.about')?.prepend(identity);
    const career = window.PFLocale ? PFLocale.data(await PF.loadJSON('content/experience.json')) : await PF.loadJSON('content/experience.json');
    const experience = document.createElement('section');
    experience.className = 'work-experience'; experience.id = 'work-experience';
    experience.innerHTML = `<header><p class="eyebrow">Professional experience and selected work case studies</p><h3>${esc(career.title)}</h3></header><div class="career-list">${career.roles.map((role,index)=>`<article class="career-role"><div class="career-heading"><div><h4>${esc(role.company)}</h4><p class="career-position">${esc(role.role)}</p></div><p class="career-period">${esc(role.period)}</p></div><p class="career-summary">${esc(role.summary)}</p><ul>${role.bullets.map(item=>`<li>${esc(item)}</li>`).join('')}</ul><div class="career-cases" aria-label="${esc(career.caseLabel)}">${role.cases.map((item,j)=>`<details id="work-case-${index+1}-${j+1}"><summary>${esc(item.title)}</summary><div><p>${esc(item.text)}</p><ul>${item.items.map(point=>`<li>${esc(point)}</li>`).join('')}</ul></div></details>`).join('')}</div></article>`).join('')}</div>`;
    intro?.querySelector('.about')?.append(experience);
    originalCover.classList.add('print-cover');
    const apps = document.createElement('section');
    apps.id = 'ios-apps'; apps.className = 'sec apps-section no-print';
    apps.innerHTML = `<div class="wrap"><div class="section-heading"><div><p class="eyebrow">SMALL APPS, EVERYDAY IDEAS</p><h2>made for <em>every day.</em></h2></div><p class="section-aside">iOS APPS<br>${appsPending ? 'DETAILS IN PROGRESS' : 'DEVELOPMENT & OPERATIONS'}</p></div><p class="section-description">Explore my iOS projects, from the people they serve to the decisions behind them.</p><div class="app-grid">${appsData.map(app=>`<article class="app-placeholder ${['sage','blue','sand'].includes(app.tone) ? app.tone : 'sage'}"><a class="app-preview" href="#ios-${esc(app.id)}" aria-label="View ${esc(app.title)} project">${PFAppPreview()}<span class="placeholder-tag">VIEW PROJECT</span></a><div class="app-caption"><h3 class="app-card-title">${PFAppIcon(app)}<span>${esc(app.title)}</span></h3>${app.isPlaceholder ? '<span class="coming-soon">In progress</span>' : ''}</div><p>${esc(app.summary)}</p><div class="app-card-links"><a class="app-project-link" href="#ios-${esc(app.id)}">VIEW PROJECT <span aria-hidden="true">＋</span></a>${PF.isUrl(app.appStore) ? `<a class="app-link-note" href="${esc(app.appStore)}" target="_blank" rel="noopener noreferrer">App Store</a>` : '<span class="app-link-note">App Store link coming soon</span>'}</div></article>`).join('')}</div></div>`;
    intro?.after(apps);
    const work = document.createElement('section');work.id = 'selected-work';work.className='sec work-overview no-print';
    work.innerHTML = `<div class="wrap"><div class="section-heading"><div><p class="eyebrow">FROM AN IDEA TO SOMETHING PLAYABLE</p><h2>a little more <em>play.</em><span class="heading-spark" aria-hidden="true">✳</span></h2></div><p class="section-aside">UNITY PROJECTS<br>현재는 템플릿 샘플입니다</p></div><div class="work-grid">${projects.map(p=>`<a class="work-card" href="#p-${esc(p.id)}"><div class="work-image">${p.cover?`<img src="${esc(PF.srcPath(p.id,p.cover))}" alt="${esc(p.title)} 게임 화면" loading="lazy">`:''}<span>VIEW PROJECT</span></div><div class="work-card-title"><h3>${esc(p.title)}</h3><span aria-hidden="true">＋</span></div><p>${esc(p.tagline || '')}</p></a>`).join('')}</div></div>`;
    // Both platforms use the same flow: cards followed by on-page project details.
    let appDetailTail = apps;
    for (const app of appsData) {
      const detail = document.createElement('section');
      detail.id = `ios-${app.id}`; detail.className = 'sec app-inline-detail';
      const appUrl = `app.html?p=${encodeURIComponent(app.id)}`;
      const anchor = sectionId => `${detail.id}-${sectionId}`;
      detail.innerHTML = `<div class="wrap">
        <div class="app-detail-hero"><div><p class="eyebrow">iOS / PERSONAL PROJECT</p><h2 class="app-detail-title">${PFAppIcon(app)}<span>${esc(app.title)}</span></h2><p class="detail-summary">${esc(app.summary)}</p>${PFAppStack(app)}
          <div class="btns no-print">${PF.isUrl(app.appStore) ? `<a class="btn primary" href="${esc(app.appStore)}" target="_blank" rel="noopener noreferrer">App Store</a>` : ''}<a class="btn" href="${esc(appUrl)}">Full project page</a></div>
          ${app.isPlaceholder ? '<p class="app-link-note">DETAILS IN PROGRESS</p>' : ''}</div>
          <div class="detail-icon app-placeholder ${['sage','blue','sand'].includes(app.tone) ? app.tone : 'sage'}"><div class="app-preview">${PFAppPreview()}<span class="placeholder-tag">APP PREVIEW</span></div></div></div>
        <nav class="detail-nav no-print" aria-label="${esc(app.title)} contents">${app.sections.map(section=>`<a href="#${esc(anchor(section.id))}">${esc(section.title)}</a>`).join('')}</nav>
        ${app.sections.map(section=>`<div class="detail-section${(section.image || section.images || section.blocks || section.screenshots?.length) ? ' diagram-section' : ''}" id="${esc(anchor(section.id))}"><div><p class="eyebrow">${esc(section.label)}</p><h3>${esc(section.title)}</h3></div>${section.blocks ? PFAppBlocks(section.blocks) : (section.image || section.images) ? PFAppIntro(section.intro) + PFAppFigure(section.images || section.image) : `<p>${esc(section.text)}</p>`}${PFAppScreens(section.screenshots)}</div>`).join('')}
      </div>`;
      appDetailTail.after(detail); appDetailTail = detail;
    }
    appDetailTail.after(work);
    const stack = root.querySelector('#stack');
    root.querySelector('#glance')?.before(stack);
    const label = root.querySelector('#stack .sec-head h2');if(label)label.textContent='경험으로 쌓은 기술';
    // Emphasize a few existing implementation phrases; never change the source copy.
    const emphasis = ['축별 BoxCast로 충돌을 해결', '클래스 하나로 묶음', '효과 클래스로 분리'];
    stack?.querySelectorAll('.skill li > span').forEach(el => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      for (const node of nodes) {
        const phrase = emphasis.find(text => node.textContent.includes(text));
        if (!phrase) continue;
        const start = node.textContent.indexOf(phrase);
        const mark = document.createElement('span');
        mark.className = 'proof-underline'; mark.textContent = phrase;
        node.replaceWith(document.createTextNode(node.textContent.slice(0, start)), mark,
          document.createTextNode(node.textContent.slice(start + phrase.length)));
      }
    });
    const contactHead = document.createElement('h2');contactHead.className='contact-title no-print';contactHead.innerHTML="let’s build<br><em>something good.</em>";
    root.querySelector('#contact .eyebrow')?.after(contactHead);
    root.querySelector('#contact .wrap')?.insertAdjacentHTML('beforeend','<div class="footer-note no-print"><span>MADE WITH CARE, AND A LITTLE CURIOSITY.</span><a href="#cover">Back to top ＋</a></div>');
    root.querySelector('main')?.insertAdjacentHTML('afterbegin','<div class="preview-banner no-print">DESIGN PREVIEW <span>샘플 프로필·게임 프로젝트와 임시 앱 카드로 구성한 디자인 시안입니다.</span></div>');
  }
};
