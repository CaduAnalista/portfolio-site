/* BLOG: monta o sumário (blog.html) e a página de leitura (artigo.html) a partir de dados/blog.js
   e dos textos em blog/*.md (escritos em Markdown simples). Usa esc() e waLink() de assets/paginas.js. */
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const fmtData=d=>{const [a,m,dd]=String(d||'').split('-');return a&&m&&dd?`${dd} ${MESES[+m-1]} ${a}`:''};
const slugify=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const minutos=txt=>Math.max(1,Math.round(String(txt).split(/\s+/).filter(Boolean).length/200));

/* lista em ordem: mais novo primeiro; o capítulo é a ordem de publicação (o mais antigo é o 01) */
function posts(){
  const L=(window.BLOG||[]).filter(p=>p.publicado!==false).slice().sort((a,b)=>String(a.data).localeCompare(String(b.data)));
  L.forEach((p,i)=>{p.cap=i+1;p.slug=p.slug||slugify(p.titulo)});
  return L.reverse();
}
const capTxt=n=>'Capítulo '+String(n).padStart(2,'0');

/* ---------- Markdown simples -> HTML (seguro: o texto é escapado antes) ---------- */
function safeUrl(u){u=String(u).trim();return /^(https?:|mailto:|#|\/|\.{0,2}\/|[\w-]+[\w./-]*$)/i.test(u)&&!/^javascript:/i.test(u)?u:'#'}
function inline(t){
  t=esc(t);
  t=t.replace(/`([^`]+)`/g,(m,c)=>`<code>${c}</code>`);
  t=t.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,(m,a,s)=>`<img src="${safeUrl(s)}" alt="${a}" loading="lazy">`);
  t=t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,x,u)=>{const ext=/^https?:/i.test(u);return `<a href="${safeUrl(u)}"${ext?' target="_blank" rel="noopener"':''}>${x}</a>`});
  t=t.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/__([^_]+)__/g,'<strong>$1</strong>');
  t=t.replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<em>$2</em>').replace(/(^|[\s(])_([^_\n]+)_/g,'$1<em>$2</em>');
  return t;
}
function md(src){
  const L=String(src).replace(/\r\n?/g,'\n').split('\n');let out=[],para=[],i=0;
  const flush=()=>{if(para.length){out.push(`<p>${inline(para.join(' '))}</p>`);para=[]}};
  while(i<L.length){
    const l=L[i],t=l.trim();let m;
    if(!t){flush();i++;continue}
    if(t.startsWith('```')){flush();const code=[];i++;while(i<L.length&&!L[i].trim().startsWith('```'))code.push(L[i++]);i++;out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);continue}
    if(m=t.match(/^(#{1,3})\s+(.*)$/)){flush();const lv=m[1].length===3?3:2;out.push(`<h${lv} id="${slugify(m[2])}">${inline(m[2])}</h${lv}>`);i++;continue}
    if(/^(-{3,}|\*{3,})$/.test(t)){flush();out.push('<hr>');i++;continue}
    if(m=t.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/)){flush();out.push(`<figure><img src="${safeUrl(m[2])}" alt="${esc(m[1])}" loading="lazy">${m[1]?`<figcaption>${esc(m[1])}</figcaption>`:''}</figure>`);i++;continue}
    if(t.startsWith('>')){flush();const q=[];while(i<L.length&&L[i].trim().startsWith('>'))q.push(L[i++].trim().replace(/^>\s?/,''));out.push(`<blockquote>${q.join('\n').split(/\n\s*\n/).map(p=>`<p>${inline(p.replace(/\n/g,' '))}</p>`).join('')}</blockquote>`);continue}
    if(/^[-*+]\s+/.test(t)||/^\d+[.)]\s+/.test(t)){flush();const ol=/^\d/.test(t),it=[];
      while(i<L.length&&(ol?/^\d+[.)]\s+/:/^[-*+]\s+/).test(L[i].trim()))it.push(L[i++].trim().replace(/^([-*+]|\d+[.)])\s+/,''));
      out.push(`<${ol?'ol':'ul'}>${it.map(x=>`<li>${inline(x)}</li>`).join('')}</${ol?'ol':'ul'}>`);continue}
    if(t.startsWith('|')&&L[i+1]&&/^\|?\s*:?-{3,}/.test(L[i+1].trim())){flush();const row=s=>s.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
      const h=row(t);i+=2;const rows=[];while(i<L.length&&L[i].trim().startsWith('|'))rows.push(row(L[i++]));
      out.push(`<table><thead><tr>${h.map(c=>`<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);continue}
    para.push(t);i++;
  }
  flush();return out.join('\n');
}

const ARR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const tagsHTML=p=>[...(p.tags||[]).map(t=>`<span>${esc(t)}</span>`),p.exemplo?'<span class="ex-tag">Exemplo</span>':''].join('');

/* ---------- SUMÁRIO (blog.html) ---------- */
function montarIndice(){
  const P=posts(),book=document.getElementById('bookSlot'),toc=document.getElementById('toc'),fl=document.getElementById('bFilters');
  if(!P.length){book.innerHTML='';toc.innerHTML='<li class="b-empty">Os primeiros textos estão sendo escritos. Volte em breve.</li>';return}
  const f=P[0];
  book.innerHTML=`<a class="book card-in" href="artigo.html?p=${encodeURIComponent(f.slug)}">
    <div class="book-l">
      <div><span class="kicker">Mais recente · ${capTxt(f.cap)}</span><h2>${esc(f.titulo)}</h2>${f.frase?`<p class="quote">${esc(f.frase)}</p>`:''}</div>
      <div class="meta"><span>${fmtData(f.data)}</span><span id="bookMin"></span>${(f.tags||[]).slice(0,2).map(t=>`<span>${esc(t)}</span>`).join('')}${f.exemplo?'<span>Exemplo</span>':''}</div>
    </div>
    <div class="book-r"><p>${esc(f.resumo)}</p><span class="read">Começar a leitura ${ARR}</span></div>
  </a>`;
  fetch(f.arquivo).then(r=>r.ok?r.text():'').then(t=>{if(t)document.getElementById('bookMin').textContent=minutos(t)+' min de leitura'}).catch(()=>{});
  toc.innerHTML=P.map(p=>`<li data-tags="${esc((p.tags||[]).join('|'))}"><a href="artigo.html?p=${encodeURIComponent(p.slug)}">
    <span class="num">${String(p.cap).padStart(2,'0')}</span>
    <span class="t"><b>${esc(p.titulo)}</b><i aria-hidden="true"></i></span>
    <span class="when">${fmtData(p.data)}</span>
    <span class="res">${esc(p.resumo)}</span>
    <span class="tag">${tagsHTML(p)}</span></a></li>`).join('');
  const tags=['Todos',...new Set(P.flatMap(p=>p.tags||[]))];
  if(tags.length>2){
    fl.innerHTML=tags.map((t,k)=>`<button type="button" aria-pressed="${k===0}" data-t="${esc(t)}">${esc(t)}</button>`).join('');
    fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
      toc.querySelectorAll('li').forEach(li=>li.hidden=!(b.dataset.t==='Todos'||li.dataset.tags.split('|').includes(b.dataset.t)))});
  }
}

/* ---------- LEITURA (artigo.html) ---------- */
function montarArtigo(){
  const P=posts(),slug=new URLSearchParams(location.search).get('p'),k=P.findIndex(p=>p.slug===slug),leaf=document.getElementById('leaf');
  if(k<0){leaf.innerHTML=`<div class="notfound"><p class="chap">Página não encontrada</p><h1>Esse texto não está aqui</h1><p class="sub">Talvez o endereço tenha mudado.</p><p style="margin-top:28px;text-align:center"><a class="back" href="blog.html">← Voltar ao sumário</a></p></div>`;return}
  const p=P[k],newer=P[k-1],older=P[k+1];
  document.title=p.titulo+' · Blog · Carlos Porto';
  const md_=document.querySelector('meta[name=description]');if(md_)md_.content=p.resumo||'';
  fetch(p.arquivo).then(r=>{if(!r.ok)throw 0;return r.text()}).then(txt=>{
    leaf.innerHTML=`
      <a class="back" href="blog.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Sumário</a>
      <p class="chap">${capTxt(p.cap)}</p>
      <h1>${esc(p.titulo)}</h1>
      ${p.resumo?`<p class="sub">${esc(p.resumo)}</p>`:''}
      <div class="meta"><span>${fmtData(p.data)}</span><span>${minutos(txt)} min de leitura</span><span>Por Carlos Porto</span></div>
      <div class="art-tags">${tagsHTML(p)}</div>
      ${p.capa?`<figure class="cover"><img src="${esc(p.capa)}" alt="" loading="eager"></figure>`:''}
      <article class="prose" id="prose">${md(txt)}</article>
      <div class="end" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c2 3 5 4 9 4-1 6-4 10-9 14C7 17 4 13 3 7c4 0 7-1 9-4Z" opacity=".85"/></svg></div>
      <div class="share">
        <a href="${waLink(p.titulo+' — '+location.href)}" target="_blank" rel="noopener">Compartilhar no WhatsApp</a>
        <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(location.href)}" target="_blank" rel="noopener">LinkedIn</a>
        <button type="button" id="copyLink">Copiar link</button>
      </div>
      <div class="author"><span class="mark" aria-hidden="true">CP</span><div><b>Carlos Porto</b><p>Analista, desenvolvedor e gestor. Escrevo aqui o que estudo sobre dados, gestão e processos.</p></div></div>
      <nav class="turn" aria-label="Outros capítulos">
        ${older?`<a href="artigo.html?p=${encodeURIComponent(older.slug)}"><small>← Capítulo anterior</small><b>${esc(older.titulo)}</b></a>`:''}
        ${newer?`<a class="nx" href="artigo.html?p=${encodeURIComponent(newer.slug)}"><small>Próximo capítulo →</small><b>${esc(newer.titulo)}</b></a>`:''}
      </nav>`;
    const cp=document.getElementById('copyLink');cp.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href).then(()=>{cp.textContent='Link copiado';setTimeout(()=>cp.textContent='Copiar link',2000)})});
    // sumário lateral a partir dos subtítulos
    const hs=[...document.querySelectorAll('#prose h2')],side=document.getElementById('sideToc');
    if(hs.length>1){side.innerHTML=`<h4>Neste texto</h4><ol>${hs.map(h=>`<li><a href="#${h.id}">${h.textContent}</a></li>`).join('')}</ol>`;
      const links=[...side.querySelectorAll('a')];
      const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'0px 0px -70% 0px'});hs.forEach(h=>io.observe(h));
    }
  }).catch(()=>{leaf.innerHTML=`<div class="notfound"><h1>Não consegui abrir o texto</h1><p class="sub">Tente recarregar a página.</p></div>`});
  // barra de progresso da leitura
  const bar=document.getElementById('progress');
  const upd=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`};
  addEventListener('scroll',upd,{passive:true});upd();
  // tamanho da letra (fica guardado no navegador)
  const prose=()=>document.getElementById('prose');let fs=+(localStorage.getItem('blogFs')||0);
  const apply=()=>{const el=prose();if(el)el.style.setProperty('--fs',(matchMedia('(max-width:860px)').matches?18.5:20)+fs*1.5+'px')};
  document.getElementById('fsMinus').addEventListener('click',()=>{fs=Math.max(-2,fs-1);localStorage.setItem('blogFs',fs);apply()});
  document.getElementById('fsPlus').addEventListener('click',()=>{fs=Math.min(4,fs+1);localStorage.setItem('blogFs',fs);apply()});
  new MutationObserver(apply).observe(leaf,{childList:true});
}
