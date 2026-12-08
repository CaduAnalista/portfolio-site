/* Páginas internas: menu do celular, entrada suave ao rolar, WhatsApp fixo e desenhos de exemplo dos projetos. */
const WA = 'https://wa.me/5521980404025';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink = msg => WA + (msg ? '?text=' + encodeURIComponent(msg) : '');

/* desenhos animados que ficam no lugar da imagem do projeto (sem números inventados) */
function mockHTML(p){
  if(p.imagem) return `<div class="mock"><img src="${esc(p.imagem)}" alt="${esc(p.titulo)}" loading="lazy"></div>`;
  const v = {
    barras:`<span class="lbl" style="left:22px;top:22px">Metas do mês</span><div class="m-bars">${[38,52,46,64,58,76,88].map((h,i)=>`<i style="--h:${h}%;--d:${i}"${i===6?' class="g"':''}></i>`).join('')}</div><svg class="m-line" viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="1" vector-effect="non-scaling-stroke" d="M2 80 C18 70 26 60 38 62 S58 40 70 36 S88 18 98 10"/></svg>`,
    fluxo:`<span class="lbl" style="left:22px;top:22px">Fluxo do processo</span><div class="m-flow"></div>${[0,1,2,3].map(i=>`<span class="m-node" style="left:calc(24px + (100% - 48px) * ${(i/3).toFixed(3)});--d:${i}">0${i+1}</span>`).join('')}<span class="m-dot"></span><span class="lbl" style="left:22px;bottom:22px">Entrada</span><span class="lbl" style="right:22px;bottom:22px">Entrega</span>`,
    planilhas:`<span class="lbl" style="left:22px;top:18px">Planilhas</span><span class="lbl" style="right:22px;top:18px">Relatório</span><div class="m-sheets">${[0,1,2].map(i=>`<div class="m-sheet" style="--d:${i}"><i></i><i></i></div>`).join('')}</div><div class="m-report"><div class="m-donut"></div></div>`,
    kpis:`<span class="lbl" style="left:22px;top:22px">Indicadores</span><div class="m-kpis">${[[70,0],[55,1],[85,2]].map(([w,d])=>`<div class="m-kpi"><i></i><b style="--w:${w}%;--d:${d}"></b></div>`).join('')}<div class="m-spark"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><defs><linearGradient id="mg" x1="0" x2="1"><stop offset="0" stop-color="#D9A877"/><stop offset="1" stop-color="#8CC0A0"/></linearGradient></defs><path pathLength="1" vector-effect="non-scaling-stroke" d="M0 32 C12 30 18 22 28 24 S44 14 56 16 S76 6 100 4"/></svg></div></div>`,
    funil:`<span class="lbl" style="left:22px;top:22px">Funil</span><div class="m-funnel">${[100,80,60,42,26].map((w,i)=>`<i style="--w:${w}%;--d:${i}"></i>`).join('')}</div>`,
    tabela:`<span class="lbl" style="left:22px;top:20px">Controle</span><div class="m-table">${[0,1,2,3,4].map(i=>`<div class="m-row" style="--d:${i}"><i></i><i></i><b></b></div>`).join('')}</div>`
  };
  return `<div class="mock" aria-hidden="true">${v[p.visual] || v.barras}</div>`;
}

/* entrada suave ao rolar */
const io_ = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io_.unobserve(e.target) } }), {threshold:.08, rootMargin:'0px 0px -6% 0px'});
function watchReveal(root=document){ root.querySelectorAll('.reveal,.card-in').forEach(el => still ? el.classList.add('in') : io_.observe(el)) }

document.addEventListener('DOMContentLoaded', () => {
  watchReveal();

  /* WhatsApp: no celular sempre fixo; no computador aparece depois do topo da página */
  const wa = document.getElementById('waFloat'), mq = matchMedia('(max-width:860px)'), hero = document.querySelector('.page-hero');
  if(wa){ let off = false;
    const set = () => { const on = mq.matches || off; wa.classList.toggle('show', on); wa.tabIndex = on ? 0 : -1; wa.setAttribute('aria-hidden', !on) };
    if(hero) new IntersectionObserver(es => { off = !es[0].isIntersecting; set() }, {threshold:0}).observe(hero);
    else { const chk = () => { off = scrollY > 420; set() }; addEventListener('scroll', chk, {passive:true}); chk() } // página sem topo escuro (artigo do blog)
    mq.addEventListener('change', set); set();
  }

  /* menu do celular (mesmo da Home) */
  const top_ = document.getElementById('top'), mb = top_.querySelector('.menu-btn'); let closeT;
  function setMenu(o){
    clearTimeout(closeT);
    mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu');
    if(o){
      top_.style.height = top_.offsetHeight + 'px';
      const b = mb.getBoundingClientRect(), bar = top_.querySelector('.bar').getBoundingClientRect();
      top_.style.setProperty('--mx', (b.left + b.width/2) + 'px'); top_.style.setProperty('--my', (b.top + b.height/2 - bar.top) + 'px');
      top_.classList.remove('closing'); top_.classList.add('open');
    } else if(top_.classList.contains('open')){
      if(still){ top_.classList.remove('open'); top_.style.height = ''; return }
      top_.classList.add('closing');
      closeT = setTimeout(() => { top_.classList.remove('open','closing'); top_.style.height = '' }, 450);
    }
  }
  mb.addEventListener('click', () => setMenu(!top_.classList.contains('open') || top_.classList.contains('closing')));
  top_.addEventListener('click', e => { if(e.target === top_) setMenu(false) });
  top_.querySelectorAll('.nav a,.btn-top,.menu-social a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if(e.key === 'Escape' && top_.classList.contains('open') && !top_.classList.contains('closing')){ setMenu(false); mb.focus() } });
  addEventListener('resize', () => { if(top_.classList.contains('open') && innerWidth > 860) setMenu(false) });
});
