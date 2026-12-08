/* BLOG: monta a lista de textos com barra lateral (blog.html) e a página de leitura (artigo.html) a partir de dados/blog.js
   e dos textos em blog/*.md (escritos em Markdown simples). Usa esc() e waLink() de assets/paginas.js. */
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const fmtData=d=>{const [a,m,dd]=String(d||'').split('-');return a&&m&&dd?`${dd} ${MESES[+m-1]} ${a}`:''};
const slugify=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const minutos=txt=>Math.max(1,Math.round(String(txt).split(/\s+/).filter(Boolean).length/200));

/* lista em ordem: mais novo primeiro */
function posts(){
  const L=(window.BLOG||[]).filter(p=>p.publicado!==false).slice().sort((a,b)=>String(a.data).localeCompare(String(b.data)));
  L.forEach(p=>{p.slug=p.slug||slugify(p.titulo)});
  return L.reverse();
}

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

/* ---------- peças comuns ---------- */
const SV=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I_CAL=SV('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>');
const I_CLK=SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');
const I_SRC=SV('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>');
const I_BACK=SV('<path d="M19 12H5M11 6l-6 6 6 6"/>');
const catOf=p=>p.categoria||(p.tags||[])[0]||'Geral';
const urlOf=p=>'artigo.html?p='+encodeURIComponent(p.slug);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const CORES=['linear-gradient(135deg,#3A2A1E,#6B4224 55%,#8A5530)','linear-gradient(135deg,#1F3A2C,#2F5D46 55%,#6A5A3A)','linear-gradient(135deg,#4A3220,#8A5530 50%,#2F5D46)','linear-gradient(135deg,#2A1E15,#5A4030 60%,#2F5D46)'];
const COR_FIXA={dados:0,gestao:1,processos:2,estudos:3};
const corDe=t=>CORES[norm(t) in COR_FIXA?COR_FIXA[norm(t)]:[...norm(t)].reduce((a,c)=>a+c.charCodeAt(0),0)%CORES.length];
/* capa: a imagem do texto ou, sem imagem, uma capa desenhada com a categoria */
function capaHTML(p,sm){
  if(p.capa) return `<div class="cover-img"><img src="${esc(p.capa)}" alt="" loading="lazy"></div>`;
  const c=catOf(p);
  return `<div class="gcover${sm?' sm':''}" style="--g:${corDe(c)}" aria-hidden="true"><b>${esc(sm?c.charAt(0):c)}</b><i>Caderno de estudos</i></div>`;
}
const chips=p=>`<span class="chip">${esc(catOf(p))}</span>${p.exemplo?'<span class="chip ex">Exemplo</span>':''}`;
/* tempo de leitura: lê o .md uma vez e preenche todos os lugares com data-min */
const _min={};
function tempo(p){
  if(!_min[p.slug]) _min[p.slug]=fetch(p.arquivo).then(r=>r.ok?r.text():'').then(t=>t?minutos(t)+' min de leitura':'').catch(()=>'');
  _min[p.slug].then(t=>document.querySelectorAll(`[data-min="${CSS.escape(p.slug)}"]`).forEach(el=>{el.innerHTML=t?I_CLK+t:'';el.hidden=!t}));
}
const minSpan=p=>`<span data-min="${esc(p.slug)}" hidden></span>`;

/* barra lateral (igual no blog e na leitura) */
function montarLado(P,{st={},atual=null,toc=''}={}){
  const side=document.getElementById('bSide');if(!side)return;
  const cats={},tags={};P.forEach(p=>{cats[catOf(p)]=(cats[catOf(p)]||0)+1;(p.tags||[]).forEach(t=>tags[t]=(tags[t]||0)+1)});
  const on=(k,v)=>st[k]&&norm(st[k])===norm(v)?' aria-current="true"':'';
  const rec=P.filter(p=>p!==atual).slice(0,3);
  const tpl=document.getElementById('sideCta');
  side.innerHTML=`
    <form class="search" action="blog.html" method="get" role="search">
      <label class="sr-only" for="bQ">Buscar no blog</label>
      <input id="bQ" name="q" type="search" placeholder="Buscar no blog…" value="${esc(st.q||'')}" autocomplete="off">
      <button type="submit" aria-label="Buscar">${I_SRC}</button>
    </form>
    <section class="w w-about" aria-labelledby="wAbout">
      <h4 id="wAbout">Sobre o autor</h4>
      <div class="who"><span class="mark" aria-hidden="true">CP</span><div><b>Carlos Porto</b><small>Analista · Dev · Gestor</small></div></div>
      <p>Cursando Ciência de Dados e IA. Escrevo aqui o que estudo sobre dados, gestão e processos.</p>
      <a href="index.html#sobre">Conheça meu trabalho →</a>
    </section>
    <nav class="w" aria-labelledby="wCat">
      <h4 id="wCat">Categorias</h4>
      <div class="cloud"><a href="blog.html" data-f=""${!st.cat&&!st.tag&&!st.q&&!atual?' aria-current="true"':''}>Todos <span class="n">(${P.length})</span></a>${Object.keys(cats).sort().map(c=>`<a href="blog.html?cat=${encodeURIComponent(c)}" data-f="cat" data-v="${esc(c)}"${on('cat',c)}>${esc(c)} <span class="n">(${cats[c]})</span></a>`).join('')}</div>
    </nav>
    ${rec.length?`<section class="w" aria-labelledby="wRec"><h4 id="wRec">${atual?'Outros textos':'Textos recentes'}</h4><ul class="recent">${rec.map(p=>`<li><a href="${urlOf(p)}">${capaHTML(p,true)}<span><small>${fmtData(p.data)}</small><b>${esc(p.titulo)}</b></span></a></li>`).join('')}</ul></section>`:''}
    ${Object.keys(tags).length?`<nav class="w" aria-labelledby="wTag"><h4 id="wTag">Tags</h4><div class="cloud">${Object.keys(tags).sort().map(t=>`<a href="blog.html?tag=${encodeURIComponent(t)}" data-f="tag" data-v="${esc(t)}"${on('tag',t)}>${esc(t)}</a>`).join('')}</div></nav>`:''}
    ${tpl?tpl.innerHTML:''}
    ${toc}`;
}

/* ---------- BLOG (blog.html) ---------- */
function montarIndice(){
  const P=posts(),feat=document.getElementById('featSlot'),grid=document.getElementById('posts'),empty=document.getElementById('bEmpty'),state=document.getElementById('bState');
  const q0=new URLSearchParams(location.search);let st={cat:q0.get('cat')||'',tag:q0.get('tag')||'',q:q0.get('q')||''};
  if(!P.length){montarLado(P);grid.innerHTML='<p class="b-empty">Os primeiros textos estão sendo escritos. Volte em breve.</p>';return}
  const card=p=>`<a class="post card-in" href="${urlOf(p)}">${capaHTML(p)}<div class="body"><div class="tags-row">${chips(p)}</div><h3>${esc(p.titulo)}</h3><p>${esc(p.resumo)}</p><div class="meta"><span>${I_CAL}${fmtData(p.data)}</span>${minSpan(p)}</div></div></a>`;
  function render(){
    const filtro=st.cat||st.tag||st.q;
    const L=P.filter(p=>(!st.cat||norm(catOf(p))===norm(st.cat))&&(!st.tag||(p.tags||[]).some(t=>norm(t)===norm(st.tag)))&&(!st.q||norm([p.titulo,p.resumo,catOf(p),...(p.tags||[])].join(' ')).includes(norm(st.q))));
    const f=!filtro&&L[0];
    feat.innerHTML=f?`<a class="feat-post card-in" href="${urlOf(f)}">${capaHTML(f)}<div class="txt"><span class="lbl">Mais recente</span><div class="tags-row" style="margin-top:14px">${chips(f)}</div><h2>${esc(f.titulo)}</h2><p>${esc(f.resumo)}</p><div class="meta"><span><span class="av" aria-hidden="true">CP</span>Carlos Porto</span><span>${I_CAL}${fmtData(f.data)}</span>${minSpan(f)}</div></div></a>`:'';
    grid.innerHTML=(f?L.slice(1):L).map(card).join('');
    empty.hidden=L.length>0;
    state.hidden=!filtro;
    if(filtro){const n=L.length;state.innerHTML=`<span>${st.q?`Busca por <b>“${esc(st.q)}”</b>`:st.cat?`Categoria <b>${esc(st.cat)}</b>`:`Tag <b>${esc(st.tag)}</b>`}: ${n} ${n===1?'texto':'textos'}</span><button type="button" id="bClear">Limpar filtro</button>`;
      document.getElementById('bClear').onclick=()=>go({})}
    L.forEach(tempo);
    watchReveal(feat);watchReveal(grid);
    montarLado(P,{st});
    // no celular: os assuntos aparecem logo no topo, em uma linha que rola para o lado
    const cats=[...new Set(P.map(catOf))].sort();
    document.getElementById('bTopics').innerHTML=`<a href="blog.html" data-f=""${!filtro?' aria-current="true"':''}>Todos</a>`+cats.map(c=>`<a href="blog.html?cat=${encodeURIComponent(c)}" data-f="cat" data-v="${esc(c)}"${st.cat&&norm(st.cat)===norm(c)?' aria-current="true"':''}>${esc(c)}</a>`).join('');
    ligarLado();
  }
  function go(n,scroll){
    st={cat:n.cat||'',tag:n.tag||'',q:n.q||''};
    const u=new URLSearchParams();Object.entries(st).forEach(([k,v])=>v&&u.set(k,v));
    history.replaceState(null,'',location.pathname+(u.toString()?'?'+u:''));
    render();
    if(scroll&&innerWidth<=900)document.getElementById('bTopics').scrollIntoView({behavior:still?'auto':'smooth',block:'start'});
  }
  function ligarLado(){
    const side=document.getElementById('bSide');
    document.querySelectorAll('#bSide .cloud a,#bTopics a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();go(a.dataset.f?{[a.dataset.f]:a.dataset.v}:{},true)}));
    const f=side.querySelector('.search'),inp=f.querySelector('input');let t;
    f.addEventListener('submit',e=>{e.preventDefault();go({q:inp.value.trim()},true)});
    inp.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>{const pos=inp.selectionStart;go({q:inp.value.trim()});const ni=document.getElementById('bQ');ni.focus();ni.setSelectionRange(pos,pos)},350)});
  }
  render();
}

/* ---------- LEITURA (artigo.html) ---------- */
function montarArtigo(){
  const P=posts(),slug=new URLSearchParams(location.search).get('p'),k=P.findIndex(p=>p.slug===slug),leaf=document.getElementById('leaf');
  const voltar=`<a class="back" href="blog.html">${I_BACK}Voltar ao blog</a>`;
  if(k<0){montarLado(P);leaf.innerHTML=`<div class="notfound">${voltar}<h1>Esse texto não está aqui</h1><p class="sub">Talvez o endereço tenha mudado. Veja os outros textos ao lado.</p></div>`;return}
  const p=P[k],newer=P[k-1],older=P[k+1];
  document.title=p.titulo+' · Blog · Carlos Porto';
  const md_=document.querySelector('meta[name=description]');if(md_)md_.content=p.resumo||'';
  montarLado(P,{atual:p});
  fetch(p.arquivo).then(r=>{if(!r.ok)throw 0;return r.text()}).then(txt=>{
    leaf.innerHTML=`
      ${voltar}
      <div class="art-top"><a class="chip" href="blog.html?cat=${encodeURIComponent(catOf(p))}">${esc(catOf(p))}</a>${p.exemplo?'<span class="chip ex">Exemplo</span>':''}</div>
      <h1>${esc(p.titulo)}</h1>
      ${p.resumo?`<p class="sub">${esc(p.resumo)}</p>`:''}
      <div class="art-bar">
        <div class="meta"><span><span class="av" aria-hidden="true">CP</span>Carlos Porto</span><span>${I_CAL}${fmtData(p.data)}</span><span>${I_CLK}${minutos(txt)} min de leitura</span></div>
        <div class="fs" role="group" aria-label="Tamanho da letra"><button type="button" id="fsMinus" aria-label="Diminuir a letra" title="Diminuir a letra">A−</button><button type="button" id="fsPlus" aria-label="Aumentar a letra" title="Aumentar a letra">A+</button></div>
      </div>
      <div class="cover">${capaHTML(p)}</div>
      <div class="prose" id="prose">${md(txt)}</div>
      <div class="share">
        <span>Compartilhar</span>
        <a href="${waLink(p.titulo+' — '+location.href)}" target="_blank" rel="noopener">WhatsApp</a>
        <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(location.href)}" target="_blank" rel="noopener">LinkedIn</a>
        <button type="button" id="copyLink">Copiar link</button>
      </div>
      ${(p.tags||[]).length?`<div class="art-top" aria-label="Tags">${p.tags.map(t=>`<a class="chip" href="blog.html?tag=${encodeURIComponent(t)}">#${esc(t)}</a>`).join('')}</div>`:''}
      <nav class="turn" aria-label="Outros textos">
        ${older?`<a href="${urlOf(older)}"><small>← Texto anterior</small><b>${esc(older.titulo)}</b></a>`:''}
        ${newer?`<a class="nx" href="${urlOf(newer)}"><small>Próximo texto →</small><b>${esc(newer.titulo)}</b></a>`:''}
      </nav>`;
    const cp=document.getElementById('copyLink');cp.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href).then(()=>{cp.textContent='Link copiado';setTimeout(()=>cp.textContent='Copiar link',2000)})});
    // "Neste texto" na barra lateral, a partir dos subtítulos
    const hs=[...document.querySelectorAll('#prose h2')];
    if(hs.length>1){
      montarLado(P,{atual:p,toc:`<nav class="w w-toc" aria-labelledby="wToc"><h4 id="wToc">Neste texto</h4><ol>${hs.map(h=>`<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`).join('')}</ol></nav>`});
      const links=[...document.querySelectorAll('.w-toc a')];
      const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'0px 0px -70% 0px'});hs.forEach(h=>io.observe(h));
    }
    // tamanho da letra (fica guardado no navegador)
    let fs=+(localStorage.getItem('blogFs')||0);
    const apply=()=>document.getElementById('prose').style.setProperty('--fs',(matchMedia('(max-width:640px)').matches?18:19)+fs*1.5+'px');
    document.getElementById('fsMinus').addEventListener('click',()=>{fs=Math.max(-2,fs-1);localStorage.setItem('blogFs',fs);apply()});
    document.getElementById('fsPlus').addEventListener('click',()=>{fs=Math.min(4,fs+1);localStorage.setItem('blogFs',fs);apply()});
    apply();
  }).catch(()=>{leaf.innerHTML=`<div class="notfound">${voltar}<h1>Não consegui abrir o texto</h1><p class="sub">Tente recarregar a página.</p></div>`});
  // barra de progresso da leitura
  const bar=document.getElementById('progress');
  const upd=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`};
  addEventListener('scroll',upd,{passive:true});upd();
}
