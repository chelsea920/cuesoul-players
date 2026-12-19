import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'dist');
const playersDir = path.join(root, 'content', 'players');
const settings = JSON.parse(fs.readFileSync(path.join(root, 'content', 'site.json'), 'utf8'));
const demo = settings.demo_mode !== false;
const mainUrl = safeSiteUrl(settings.site_url);
const shop = safeExternalUrl(settings.store_url) || 'https://viceuniondartsfriends.com/';
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
function safeExternalUrl(v) { try { const url = new URL(String(v || '')); return url.protocol === 'https:' ? url.toString() : ''; } catch { return ''; } }
function safeSiteUrl(v) { return safeExternalUrl(v).replace(/\/$/, ''); }
function safeImage(v) { const a = String(v ?? '').trim(); return a.startsWith('/images/') && !a.includes('..') && !/[<>"'\x00-\x1F\x7F]/.test(a) ? a : ''; }
function safeName(v) { return String(v ?? '').trim().slice(0,120); }
function ensure(p) { fs.mkdirSync(p, {recursive:true}); }
function write(name, contents) { const dest=path.join(out,name); ensure(path.dirname(dest)); fs.writeFileSync(dest,contents,'utf8'); }
function listPlayers(){
  return fs.readdirSync(playersDir).filter(f=>f.endsWith('.json')).map(f=>{
    const slug=path.basename(f,'.json');
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)){console.warn('파일명은 영문 소문자와 하이픈만 사용:',f);return null;}
    try{const p=JSON.parse(fs.readFileSync(path.join(playersDir,f),'utf8'));
      return {...p,slug,name_ko:safeName(p.name_ko),name_en:safeName(p.name_en)};
    }catch(e){console.warn('선수 파일을 읽지 못했습니다:',f,e.message);return null;}
  }).filter(Boolean).filter(p=>p.published === true && p.name_ko && p.name_en)
  .sort((a,b)=>(Number(a.sort_order)||999)-(Number(b.sort_order)||999)||a.name_en.localeCompare(b.name_en));
}
const players=listPlayers();
fs.rmSync(out,{recursive:true,force:true});ensure(out);
fs.cpSync(path.join(root,'public'),out,{recursive:true});

function photo(src,alt,extraClass=''){
  const clean=safeImage(src);return clean
    ? `<img class="csk-photo ${esc(extraClass)}" src="${esc(clean)}" alt="${esc(alt)}" loading="lazy">`
    : `<div class="csk-no-photo" role="img" aria-label="프로필 사진 등록 예정"><span class="csk-placeholder-mark" aria-hidden="true">△</span><span class="csk-placeholder-label">PHOTO COMING SOON</span></div>`;
}
function pictureGallery(p){
  const sources=[p.photo,p.photo_secondary_1,p.photo_secondary_2,p.photo_secondary_3].map(safeImage).filter(Boolean);
  if(!sources.length) return `<div class="csk-detail-visual"><div class="csk-detail-photo">${photo('', p.name_ko)}<span class="csk-detail-badge"><img src="/brand/union-player-official.png" alt="CUESOUL UNION PLAYER"></span></div></div>`;
  const hero=`<div class="csk-detail-photo">${photo(sources[0],`${p.name_ko} 선수 프로필 사진`,'csk-gallery-main')}<span class="csk-detail-badge"><img src="/brand/union-player-official.png" alt="CUESOUL UNION PLAYER"></span></div>`;
  const thumbs=sources.length>1?`<div class="csk-gallery-strip" role="group" aria-label="${esc(p.name_ko)} 선수 사진 선택">${sources.map((src,i)=>`<button class="csk-gallery-thumb${i===0?' is-active':''}" type="button" data-src="${esc(src)}" data-alt="${esc(p.name_ko)} 선수 사진 ${i+1}" aria-label="${esc(p.name_ko)} 선수 사진 ${i+1} 보기" aria-pressed="${i===0?'true':'false'}"><img src="${esc(src)}" alt="" loading="lazy"></button>`).join('')}</div>`:'';
  return `<div class="csk-detail-visual">${hero}${thumbs}</div>`;
}
function head({title,description,profilePath='',photoPath=''}){
 const canonical=mainUrl && (mainUrl+profilePath);
 const preview=canonical && photoPath ? mainUrl+photoPath : '';
 return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${esc(title)}</title><meta name="description" content="${esc(description)}">
 ${demo ? '<meta name="robots" content="noindex,nofollow">' : ''}
 ${canonical?`<link rel="canonical" href="${esc(canonical)}"><meta property="og:url" content="${esc(canonical)}">`:''}
 <meta property="og:type" content="${profilePath ? 'profile' : 'website'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
 ${preview?`<meta property="og:image" content="${esc(preview)}">`:''}
 <link rel="stylesheet" href="/style.css"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
 </head><body><div class="csk-root">`;
}
const logo=`<div class="csk-brand-bar"><div class="csk-frame csk-brand-bar-inner"><a class="csk-brand-lockup" href="/" aria-label="CUESOUL KOREA 홈"><img src="/brand/cuesoul-official.png" alt="CUESOUL 공식 로고"><span class="csk-brand-lockup-copy"><strong>KOREA</strong><small>OFFICIAL UNION PLAYERS</small></span></a><span class="csk-brand-right"><span>OPERATED BY</span><img src="/brand/viceunion-official.png" alt="Vice Union Darts Friends 공식 로고"><b>VICE UNION DARTS FRIENDS</b></span></div></div>`;
// V7: The public-facing design no longer displays the preview banner.
// Preserve demo_mode for robots/noindex control until the owner chooses to publish for search engines.
const disclaimer = '';
const footer=`<section class="csk-brand-partners" aria-label="CUESOUL 브랜드 로고"><div class="csk-frame"><span class="csk-micro csk-gold">THE CUESOUL FAMILY</span><div class="csk-brand-partners-row"><div class="csk-partner"><img src="/brand/rost-flights.png" alt="ROST Flights"></div><div class="csk-partner"><img src="/brand/tero-flights.png" alt="TERO Flights"></div><div class="csk-partner"><img src="/brand/union-player-official.png" alt="CUESOUL Union Player 공식 로고"></div></div></div></section><section class="csk-banner"><div class="csk-frame csk-banner-inner"><div><span class="csk-micro csk-gold">CUESOUL KOREA · VICE UNION DARTS FRIENDS</span><h3>BE UNIQUE.<br>BE AWESOME.</h3></div><a class="csk-banner-button" target="_blank" rel="noopener noreferrer" href="${esc(shop)}">VISIT OFFICIAL STORE ↗</a></div></section><footer class="csk-frame csk-footer-bar"><span>© CUESOUL KOREA / VICE UNION DARTS FRIENDS</span><span>BE UNIQUE · BE AWESOME</span></footer></div></body></html>`;
function card(p,i){return `<a class="csk-card" href="/players/${esc(p.slug)}/" aria-label="${esc(p.name_ko)} 선수 프로필 보기">
  ${photo(p.photo,`${p.name_ko} 선수 사진`)}
  <span class="csk-card-index">${String(i+1).padStart(2,'0')}</span><span class="csk-card-union"><img src="/brand/union-player-official.png" alt=""></span><div class="csk-card-info"><div class="csk-card-role">CUESOUL UNION PLAYER</div>
  <h3 class="csk-card-en">${esc(p.name_en)}</h3><div class="csk-card-kr"><span class="csk-card-person"><b>${esc(p.name_ko)}</b>${String(p.nickname ?? '').trim()?`<span class="csk-card-nickname">· ${esc(String(p.nickname).trim())}</span>`:''}</span><span class="csk-card-arrow">↗</span></div></div></a>`;}
const description=settings.hero_caption || 'CUESOUL KOREA UNION PLAYERS 공식 선수 소개';
const index=head({title:settings.site_title||'CUESOUL KOREA | UNION PLAYERS',description,profilePath:'/'})+disclaimer+logo+`<main>
<section class="csk-hero"><div class="csk-board-art"></div><div class="csk-frame csk-hero-inner"><p class="csk-overline csk-micro">CUESOUL KOREA / VICE UNION DARTS FRIENDS</p><div class="csk-hero-official"><img src="/brand/union-player-official.png" alt="Official CUESOUL UNION PLAYER"></div><h1 class="csk-hero-title csk-hero-title-v7"><span>BE UNIQUE.</span><span class="csk-stroke">BE AWESOME.</span></h1><div class="csk-hero-bottom"><p class="csk-hero-description"><strong>각자의 스타일, 하나의 팀.</strong><br>${esc(description)}</p><span class="csk-hero-marker">SCROLL TO MEET THE TEAM ↓</span></div></div></section>
<section class="csk-roster" id="players"><div class="csk-frame"><div class="csk-section-heading"><div><span class="csk-micro csk-gold">MEET THE TEAM / 우리의 선수들</span><h2>UNION PLAYERS</h2></div><div class="csk-section-number">${String(players.length).padStart(2,'0')}<em>PLAYERS</em></div></div><div class="csk-intro-line"><span>CUESOUL KOREA TEAM ROSTER</span><span>SELECT A PLAYER TO VIEW PROFILE ↗</span></div><div class="csk-grid">${players.map(card).join('')}</div>${!players.length?'<p class="csk-empty">공개된 선수가 없습니다. 관리 페이지에서 선수를 등록해 주세요.</p>':''}</div></section>
</main>`+footer;
write('index.html',index);
function row(label,value){const text=String(value||'').trim();return text?`<div class="csk-modal-section"><span class="csk-modal-label">${esc(label)}</span><span class="csk-modal-value">${esc(text).replace(/\n/g,'<br>')}</span></div>`:'';}
function externalBtn(url,label){const v=safeExternalUrl(url);return v?`<a class="csk-modal-link" href="${esc(v)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`:'';}
for(const p of players){
 const about=p.intro?.trim()||'CUESOUL KOREA UNION PLAYER';
 const title=`${p.name_ko} (${p.name_en}) | CUESOUL KOREA UNION PLAYER`;
 const desc=`${p.name_ko} 선수 프로필 — ${about}`;
 const contents=head({title,description:desc,profilePath:`/players/${p.slug}/`,photoPath:safeImage(p.photo)})+disclaimer+logo+`<main class="csk-profile-page"><div class="csk-frame"><nav class="csk-profile-breadcrumb"><a href="/">HOME</a><span>/</span><a href="/#players">UNION PLAYERS</a><span>/</span><strong>${esc(p.name_en)}</strong></nav>
 <section class="csk-detail-layout">${pictureGallery(p)}
 <div class="csk-detail-content"><span class="csk-micro csk-gold">OFFICIAL UNION PLAYER</span><h1 class="csk-detail-name">${esc(p.name_en)}</h1><h2 class="csk-detail-ko">${esc(p.name_ko)}${p.nickname?.trim()?` <small>/ ${esc(p.nickname)}</small>`:''}</h2><p class="csk-detail-description">${esc(about).replace(/\n/g,'<br>')}</p>
 ${row('COUNTRY',p.country)}${row('BARREL',p.barrel)}${row('FLIGHT',p.flight)}${row('PHOENIX',p.phoenix_rating)}${row('PERFECT',p.perfect_ranking)}${row('RESULTS',p.achievements)}
 <div class="csk-modal-links">${externalBtn(p.instagram,'INSTAGRAM')}${externalBtn(p.youtube,'YOUTUBE')}${externalBtn(p.shop_url,'SHOP NOW')}</div>
 <div class="csk-detail-actions"><button class="csk-share" type="button" onclick="navigator.clipboard?.writeText(location.href).then(()=>{this.textContent='링크 복사 완료 ✓'},()=>{window.prompt('선수 프로필 주소',location.href)})">선수 프로필 링크 복사 ↗</button><a href="/#players">← ALL PLAYERS</a></div></div></section></div></main>
 <script>document.querySelectorAll('.csk-gallery-thumb').forEach(btn=>btn.addEventListener('click',()=>{const gallery=btn.closest('.csk-detail-visual');const main=gallery?.querySelector('.csk-gallery-main');if(!main)return;main.src=btn.dataset.src;main.alt=btn.dataset.alt;gallery.querySelectorAll('.csk-gallery-thumb').forEach(b=>{const active=b===btn;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});}));</script>`+footer;
 write(`players/${p.slug}/index.html`,contents);
}
write('404.html',head({title:'페이지를 찾을 수 없습니다 | CUESOUL KOREA',description:'요청하신 페이지를 찾을 수 없습니다'})+logo+`<main class="csk-missing"><h1>404</h1><p>페이지를 찾을 수 없습니다.</p><a href="/">← 선수 목록으로 돌아가기</a></main>`+footer);
if(!demo && mainUrl){const urls=['/',...players.map(p=>`/players/${p.slug}/`)];write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(v=>`<url><loc>${esc(mainUrl+v)}</loc></url>`).join('')}</urlset>`)}
fs.writeFileSync(path.join(out,'robots.txt'),demo?'User-agent: *\nDisallow: /\n':'User-agent: *\nAllow: /\n', 'utf8');
console.log(`Build complete: ${players.length} public players; demo mode = ${demo}; output = dist/`);
