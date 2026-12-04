window.PFAppFigure = image => {
  if (Array.isArray(image)) return `<div class="architecture-diagrams">${image.map(item=>window.PFAppFigure(item)).join('')}</div>`;
  const { esc } = PF;
  const src = typeof image.src === 'string' ? image.src : image.src[window.PFLocale?.lang || 'en'];
  return `<figure class="architecture-figure"><a href="${esc(src)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size diagram"><img src="${esc(src)}" alt="${esc(image.alt)}" width="${Number(image.width)}" height="${Number(image.height)}" loading="lazy"></a>${image.notes?.length ? `<figcaption><ul class="architecture-notes">${image.notes.map(note=>`<li><strong>${esc(note.title)}</strong><p>${esc(note.text)}</p></li>`).join('')}</ul></figcaption>` : ''}</figure>`;
};

window.PFAppIcon = app => app.icon ? `<img class="app-title-icon" src="${PF.esc(app.icon)}" alt="" width="96" height="96">` : '';
window.PFAppStack = app => app.techStack?.length ? `<ul class="app-tech-stack" aria-label="${PF.esc(window.PFLocale?.text('Technology stack') || 'Technology stack')}">${app.techStack.map(technology=>`<li>${PF.esc(technology)}</li>`).join('')}</ul>` : '';
window.PFAppPreview = () => '<div class="app-video-placeholder"><span class="preview-play" aria-hidden="true">▷</span><span>App walkthrough</span><small>Video coming soon</small></div>';

window.PFAppIntro = intro => {
  if (!intro) return '';
  const { esc } = PF;
  const code = intro.code[window.PFLocale?.lang || 'en'];
  let highlighted = esc(code);
  try { if (window.hljs?.getLanguage('swift')) highlighted = hljs.highlight(code, {language:'swift'}).value; } catch { /* Plain text remains readable if highlighting is unavailable. */ }
  return `<div class="delivery-intro"><h4>${esc(intro.title)}</h4><p>${esc(intro.text)}</p><pre class="delivery-code"><code class="language-swift hljs">${highlighted}</code></pre><div class="delivery-rule-table"><table><thead><tr>${intro.table.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${intro.table.rows.map(row=>`<tr>${row.map((cell,i)=>i===0?`<th scope="row">${esc(cell)}</th>`:`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
};

window.PFAppScreens = screenshots => {
  if (!screenshots?.length) return '';
  const { esc } = PF;
  return `<div class="detail-screens section-screens">${screenshots.map(shot=>{
    const src = typeof shot.src === 'string' ? shot.src : shot.src[window.PFLocale?.lang || 'en'];
    return `<figure><a href="${esc(src)}" target="_blank" rel="noopener noreferrer"><img src="${esc(src)}" alt="${esc(shot.caption)}" loading="lazy"></a><figcaption>${esc(shot.caption)}</figcaption></figure>`;
  }).join('')}</div>`;
};

window.PFMarkerGuide = guide => {
  const { esc } = PF;
  const target = row => `${guide.id}-${row.target || row.key}`;
  const captures = guide.captures || [];
  return `<div class="marker-guide" id="${esc(guide.id)}"><h5>${esc(guide.title)}</h5><div class="marker-guide-layout"><div class="marker-type-table"><table><thead><tr>${guide.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${guide.rows.map(row=>`<tr><th scope="row"><code>${esc(row.key)}</code></th><td><code>${esc(row.format)}</code></td><td>${esc(row.role)}</td><td><a class="marker-callout" href="#${esc(target(row))}" aria-label="${esc(row.key)} ${esc(row.badge)}">${esc(row.badge)}</a></td></tr>`).join('')}</tbody></table></div>
    <div class="marker-preview-list"><p class="marker-preview-note">App screenshots — matched to markers A–E</p>${captures.map(capture=>`<figure class="marker-preview actual-capture" id="${esc(guide.id)}-${esc(capture.id)}"><figcaption>${capture.keys.map(key=>{const row=guide.rows.find(row=>row.key===key);return `<span class="marker-badge">${esc(row.badge)}</span><code>${esc(row.key)}</code>`;}).join('')}</figcaption><div class="marker-capture-images">${capture.screenshots.map(shot=>`<div class="marker-capture-image"><a href="${esc(shot.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size diagram"><img src="${esc(shot.src)}" alt="${esc(shot.caption)}" loading="lazy"></a><p>${esc(shot.caption)}</p></div>`).join('')}</div><a class="marker-return" href="#${esc(guide.id)}">Back to marker table</a></figure>`).join('')}</div></div></div>`;
};

window.PFSwiftCode = (source, language = 'swift') => {
    let value = PF.esc(source);
    try { if (window.hljs?.getLanguage(language)) value = hljs.highlight(source, {language, ignoreIllegals:true}).value; } catch {}
    return `<pre class="delivery-code"><code class="language-${PF.esc(language)} hljs">${value}</code></pre>`;
  };

window.PFMarkerImplementation = (implementation, markerGuide) => {
  const { esc } = PF;
  const code = window.PFSwiftCode;
  const comparison = implementation.comparison;
  return `<div class="marker-implementation"><p>${esc(implementation.intro)}</p>${markerGuide ? PFMarkerGuide(markerGuide) : ''}<div class="marker-implementation-parts">${implementation.parts.map(part=>`<section><h5>${esc(part.title)}</h5><p>${esc(part.text)}</p><p class="implementation-code-label">${esc(implementation.codeLabel)}</p><div class="implementation-code-steps">${part.steps.map(step=>`<details><summary>${esc(step.title)}</summary>${code(step.code)}</details>`).join('')}</div><ul class="implementation-notes">${part.notes.map(note=>`<li>${esc(note)}</li>`).join('')}</ul></section>`).join('')}</div><div class="flow-table marker-comparison"><table><thead><tr>${comparison.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${comparison.rows.map(row=>`<tr>${row.map((cell,i)=>i===0?`<th scope="row">${esc(cell)}</th>`:`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
};

window.PFAppBlocks = blocks => {
  const { esc } = PF;
  const slot = block => block.pending ? `<p class="draft-slot">${esc(block.pending)}</p>` : '';
  const table = value => value ? `<div class="flow-table"><table><thead><tr>${value.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${value.rows.map(row=>`<tr>${row.map((cell,i)=>i===0?`<th scope="row"><code>${esc(cell)}</code></th>`:`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  return `<div class="content-flow">${blocks.map(block=>`<article class="content-step${block.rich ? ' rich' : ''}">${block.hideHeading ? '' : `<div class="content-step-heading"><p class="eyebrow">${esc(block.label)}</p><h4>${esc(block.title)}</h4></div>`}<div class="content-step-body">
    <p${block.keyPoint ? ' class="implementation-key-point"' : ''}>${block.keyPoint ? `<strong>${esc(block.keyPoint)}</strong> ` : ''}${esc(block.text)}</p>
    ${block.introTable ? `<section class="state-inventory"><h5>${esc(block.introTable.title)}</h5>${table(block.introTable)}</section>` : ''}
    ${block.codeIntro ? `<div class="state-code-intro"><h5>${esc(block.codeIntro.title)}</h5><p>${esc(block.codeIntro.text)}</p></div>` : ''}
    ${block.code ? `<div class="code-evidence${block.codeTable ? ' has-table' : ''}">${PFSwiftCode(typeof block.code === 'string' ? block.code : block.code[window.PFLocale?.lang || 'en'], block.codeLanguage || 'swift')}${block.codeTable ? `<aside class="record-size-evidence"><p>${esc(block.codeTable.intro)}</p>${table(block.codeTable)}<p class="record-size-caption">${esc(block.codeTable.caption)}</p></aside>` : ''}</div>` : ''}
    ${block.postCodeText ? `<p class="table-explanation">${esc(block.postCodeText)}</p>` : ''}
    ${block.links?.length ? `<div class="btns">${block.links.filter(link=>PF.isUrl(link.url)).map(link=>`<a class="btn" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`).join('')}</div>` : ''}
    ${block.pendingFirst ? slot(block) : ''}
    ${block.imageIntro ? `<p class="table-explanation">${esc(block.imageIntro)}</p>` : ''}
    ${block.image ? PFAppFigure(block.image) : ''}
    ${block.imageFollowup ? `<section class="image-followup"><h5>${esc(block.imageFollowup.title)}</h5><p>${esc(block.imageFollowup.text)}</p>${PFSwiftCode(block.imageFollowup.code[window.PFLocale?.lang || 'en'])}<p>${esc(block.imageFollowup.explanation)}</p><ol class="renderer-explanation">${block.imageFollowup.steps.map(step=>`<li><strong>${esc(step.title)}</strong><p>${esc(step.text)}</p></li>`).join('')}</ol></section>` : ''}
    ${block.afterRendering ? `<section class="image-followup highlight-persistence"><h5>${esc(block.afterRendering.title)}</h5><p>${esc(block.afterRendering.text)}</p>${PFSwiftCode(block.afterRendering.swift[window.PFLocale?.lang || 'en'])}<p>${esc(block.afterRendering.jsonIntro)}</p>${PFSwiftCode(block.afterRendering.json[window.PFLocale?.lang || 'en'], 'json')}${block.afterRendering.restoreNote ? `<p>${esc(block.afterRendering.restoreNote)}</p>` : ''}</section>` : ''}
    ${block.cards?.length ? `<div class="schema-groups">${block.cards.map(card=>`<details><summary>${esc(card.title)}</summary><p>${esc(card.text)}</p>${card.decision ? `<p class="schema-decision">${esc(card.decision)}</p>` : ''}</details>`).join('')}</div>` : ''}
    ${block.takeaways?.length ? `<ul class="flow-takeaways">${block.takeaways.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>` : ''}
    ${table(block.table)}
    ${block.postTableText ? `<p class="table-explanation">${esc(block.postTableText)}</p>` : ''}
    ${table(block.comparisonTable)}
    ${block.comparison?.length ? `<div class="query-comparison">${block.comparison.map(item=>`<section><h5>${esc(item.title)}</h5><p>${esc(item.text)}</p><span class="measurement-tag">${esc(item.tag)}</span></section>`).join('')}</div>` : ''}
    ${block.implementation ? PFMarkerImplementation(block.implementation, block.markerGuide) : ''}
    ${block.markerExplanation?.length ? `<ul class="marker-explanation">${block.markerExplanation.map(item=>`<li><strong>${esc(item.title)}</strong><p>${esc(item.text)}</p></li>`).join('')}</ul>` : ''}
    ${block.markerGuide && !block.implementation ? PFMarkerGuide(block.markerGuide) : ''}
    ${block.snippet ? `<pre class="marker-example"><code>${esc(block.snippet)}</code></pre>` : ''}
    ${block.steps?.length ? `<ol class="data-flow-steps">${block.steps.map(step=>`<li><strong>${esc(step.title)}</strong><p>${esc(step.text)}</p></li>`).join('')}</ol>` : ''}
    ${block.details ? `<details class="pipeline-details"><summary>${esc(block.details.title)}</summary><ol>${block.details.items.map(item=>`<li>${esc(item)}</li>`).join('')}</ol></details>` : ''}
    ${block.subsections?.length ? `<div class="technical-subsections">${block.subsections.map(part=>`<section class="technical-subsection">${part.title ? `<h5>${esc(part.title)}</h5>` : ''}${part.text ? `<p>${esc(part.text)}</p>` : ''}${part.code ? PFSwiftCode(part.code[window.PFLocale?.lang || 'en']) : ''}${part.afterCodeText ? `<p>${esc(part.afterCodeText)}</p>` : ''}${table(part.table)}${part.takeaways?.length ? `<ul class="flow-takeaways">${part.takeaways.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>` : ''}${part.steps?.length ? `<ol class="data-flow-steps">${part.steps.map(step=>`<li><strong>${esc(step.title)}</strong><p>${esc(step.text)}</p></li>`).join('')}</ol>` : ''}${part.comparison?.length ? `<div class="query-comparison">${part.comparison.map(item=>`<section><h6>${esc(item.title)}</h6><p>${esc(item.text)}</p><span class="measurement-tag">${esc(item.tag)}</span></section>`).join('')}</div>` : ''}</section>`).join('')}</div>` : ''}
    ${block.pendingFirst ? '' : slot(block)}
  </div></article>`).join('')}</div>`;
};
