(async () => {
  const root = document.getElementById('app-detail');
  const { esc } = PF;
  try {
    await window.PFLocale?.ready;
    const source = await PF.loadJSON('data/apps.json');
    const apps = window.PFLocale ? PFLocale.data(source) : source;
    const id = new URLSearchParams(location.search).get('p');
    const app = apps.find(a => a.id === id);
    if (!app) throw new Error('앱을 찾을 수 없습니다. 앱 목록에서 프로젝트를 선택해 주세요.');
    document.title = `${app.title} · iOS 프로젝트`;
    const urlLink = (url, label) => PF.isUrl(url) ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>` : '';
    root.innerHTML = `${app.isPlaceholder ? '<div class="detail-notice">DESIGN PREVIEW <span>실제 앱 자료가 들어갈 설명 페이지입니다. 아래 내용은 작성 안내입니다.</span></div>' : ''}
      <section class="app-detail-hero"><div><p class="eyebrow">iOS / PERSONAL PROJECT</p><h1 class="app-detail-title">${PFAppIcon(app)}<span>${esc(app.title)}</span></h1><p class="detail-summary">${esc(app.summary)}</p>${PFAppStack(app)}<div class="btns">${urlLink(app.appStore, 'App Store')}${urlLink(app.github, 'GitHub')}</div>${!app.appStore ? '<p class="app-link-note">App Store 링크 추가 예정</p>' : ''}</div><div class="detail-icon app-placeholder ${esc(app.tone)}"><div class="app-preview">${PFAppPreview()}<span class="placeholder-tag">${app.isPlaceholder ? 'APP PREVIEW' : 'iOS APP'}</span></div></div></section>
      <nav class="detail-nav" aria-label="프로젝트 목차">${app.sections.map(s=>`<a href="#${esc(s.id)}">${esc(s.title)}</a>`).join('')}</nav>
      ${app.sections.map(s=>`<section class="detail-section${(s.image || s.images || s.blocks || s.screenshots?.length) ? ' diagram-section' : ''}" id="${esc(s.id)}"><div><p class="eyebrow">${esc(s.label)}</p><h2>${esc(s.title)}</h2></div>${s.blocks ? PFAppBlocks(s.blocks) : (s.image || s.images) ? PFAppIntro(s.intro) + PFAppFigure(s.images || s.image) : `<p>${esc(s.text)}</p>`}${PFAppScreens(s.screenshots)}</section>`).join('')}
      <section class="detail-section project-skills" id="skills-through-experience"><div><p class="eyebrow">Project experience</p><h2>Skills through experience</h2></div><div><div class="project-skill-tags">${(app.techStack || []).map(skill=>`<span>${esc(skill)}</span>`).join('')}</div>${app.skillsThrough?.length ? `<ul class="project-skill-evidence">${app.skillsThrough.map(skill=>`<li><h3>${esc(skill.name)}</h3><p>${esc(skill.text)}</p></li>`).join('')}</ul>` : ''}</div></section>
      <footer class="detail-footer"><a href="index.html#ios-apps">모든 앱 보기</a><nav aria-label="다른 앱">${apps.filter(a=>a.id!==app.id).map(a=>`<a href="app.html?p=${esc(a.id)}">${esc(a.title)} ＋</a>`).join('')}</nav></footer>`;
    window.PFLocale?.mount();
  } catch (err) {
    root.innerHTML = `<section class="notice"><h1>프로젝트를 열 수 없습니다</h1><p>${esc(err.message)}</p><p><a href="index.html#ios-apps">앱 목록으로 돌아가기</a></p></section>`;
  }
})();
