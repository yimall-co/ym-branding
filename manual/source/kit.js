// Shared pieces of the brand manual and the rendered mockups.
const ARCH='M1400.1 293.95c-46.97-119.36-165.05-253.84-344.01-287.42-21.15-3.97-210.21-36.24-368.34 91.1-137.24 110.53-171.41 267.13-170.77 340.11 .55 62.63 1.09 125.26 1.64 187.89 65.19-.23 130.38-.45 195.57-.68 41.9-.14 72.97-7.17 98.72-19.65 10.94-5.3 30.97-16.49 50.61-36.08 59.34-59.19 41.27-122 87.1-142.23 18.68-8.25 44.18-7.74 63.29 4.71 20.07 13.07 26.2 34.84 27.91 42.06l.03 955.13c0 59.74 48.43 108.17 108.17 108.17l279.86 .14c-3.62-482.53-5.76-851.84-.81-1070.88 .55-24.35 2.23-93.09-28.97-172.37z';
const BASE='M1429.07 1642.06h-349.4c-8.15 .42-19.46 .4-32.69-1.61-10.41-1.58-57.77-8.78-92.17-46.09-32.36-35.1-36.66-79.01-41.26-123.26-1.91-18.35-1.68-32.1-1.61-38.05 .58-49.95 .8-115.84 .54-208.73-55.55-.09-111.11-.18-166.66-.27-24.45-.59-111.62 .24-170.95 63.23-21.49 22.82-37.2 47.22-46.53 74.54-9.31 27.24-9.8 49.86-10.01 63.09-1.48 92.96-1.15 171.94-.79 216.63-13.47-.76-45.94-4.5-75.57-28.44-51.66-41.73-49.06-107.97-48.65-115.45 0 0-.38-3.34-.66-6.74-2.41-29.59-4.97-191.26-3.21-864.57-40.05-.23-80.11-.46-120.17-.69-52.33-.3-126.41 16.31-186.54 71.51C5.65 767.95 .52 869.26 0 895.89c.07 196.92 .14 393.84 .22 590.76-1.3 59.3 5.56 151.91 51.95 251.18 14.97 32.02 98.47 202.56 293.49 279.35 62.91 24.77 119.01 32.53 156.58 35.12 206.41 .32 412.82 .65 619.22 .97 31.33 .12 128.18-3.66 207.06-74.62 82.89-74.57 101.62-177.48 101.28-227.22-.25-36.46-.49-72.91-.74-109.37z';
const BLOCK='M518.52 847.6v273.77c91.2 0 182.39 0 273.58 0 66.3 0 120.05-53.75 120.06-120.05 0-91.26 0-182.52 0-273.78h-273.6c-66.3 0-120.05 53.75-120.05 120.05z';
const LEAF='M0 30A30 30 0 0 1 30 0H100V70A30 30 0 0 1 70 100H0Z';
// Symbol with one color per piece: arch, base, block
const symbol=(a,b=a,c=a,css='')=>`<svg viewBox="0 0 1430 2053.3" style="display:block;${css}"><path d="${BASE}" fill="${b}"/><path d="${ARCH}" fill="${a}"/><path d="${BLOCK}" fill="${c}"/></svg>`;
const logo=(kind,color,css='')=>`<img src="../../${{h:'logo-versions/svg/logo-horizontal-',v:'primary-logo/svg/logo-vertical-',i:'isotype/svg/isotype-',e:'isotype/svg/element-'}[kind]}${color}.svg" alt="Yimall" style="display:block;${css}">`;
// Arch of the manual: a band with a semicircular end and a rounded slot
const arch=(w,h,fill,css='')=>{const r=w/2,s=w*.057,t=w*.47;return`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="position:absolute;display:block;${css}"><defs><linearGradient id="g${w}${h}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#402D63"/><stop offset="1" stop-color="#1C0832"/></linearGradient></defs><path fill="${fill==='grad'?`url(#g${w}${h})`:fill}" d="M0 ${h}V${r}A${r} ${r} 0 0 1 ${w} ${r}V${h}H${r+s}V${t+s}A${s} ${s} 0 0 0 ${r-s} ${t+s}V${h}Z"/></svg>`};
const CODE=`<b>pub struct</b> Product {
  name: Name,
  owner: Client,
}

<b>impl</b> Product {
  <b>pub fn</b> build() {
    let idea =
      listen();
    let plan =
      design(idea);

    test(&plan);
    ship(plan)
  }
}

<b>#[test]</b>
<b>fn</b> it_works() {
  assert!(build().is_ready());   <b>// software a la medida</b>
  assert!(launch().is_ok());
}`;
// The symbol as a window onto software, video and a campaign
const windowSymbol=(scale,css='')=>`<div class="window" style="transform:scale(${scale});${css}">
<div style="clip-path:path('${BASE}');background:#402D63"><div class="code" style="position:absolute;left:56px;top:800px">${CODE}</div></div>
<div style="clip-path:path('${ARCH}');background:#F5F1EB"><div style="position:absolute;left:1100px;top:1470px;transform-origin:0 0;transform:rotate(-90deg);font-weight:800;font-size:236px;line-height:1;letter-spacing:-.03em;color:#1C0832;white-space:nowrap">yimall.co</div></div>
<div style="clip-path:path('${BLOCK}');background:#6F56A0"><svg style="position:absolute;left:518px;top:727px" width="394" height="395"><path d="M155 110V250L275 180Z" fill="#F5F1EB" stroke="#F5F1EB" stroke-width="22" stroke-linejoin="round"/><rect x="50" y="318" width="294" height="14" rx="7" fill="#402D63"/><rect x="50" y="318" width="120" height="14" rx="7" fill="#F5F1EB"/></svg></div></div>`;
const LINES=['Construimos tu producto.','Contamos su historia.','Te ayudamos a venderlo.'];
const menu=c=>`<svg width="30" height="16" viewBox="0 0 30 16"><path d="M1.5 3h27M1.5 13h27" stroke="${c}" stroke-width="3" stroke-linecap="round"/></svg>`;
const screens={
hero:()=>`<div class="screen" style="background:#1C0832;color:#F5F1EB"><i class="island"></i>
${windowSymbol(.235,'left:30px;top:62px')}
<div style="position:absolute;inset:auto 0 0;height:520px;background:linear-gradient(transparent,#1C0832 24%)"></div>
<div style="position:absolute;left:24px;right:24px;top:66px;display:flex;justify-content:space-between">${logo('e','warm-white','height:36px')}</div>
<div style="position:absolute;left:24px;right:20px;bottom:44px"><h1 style="font-size:35px">${LINES.join('<br>')}</h1>
<p style="margin:16px 0 22px">Yimall reúne software, contenido y marketing en un solo equipo.</p><span class="btn accent">Cuéntanos tu proyecto</span></div></div>`,
services:()=>`<div class="screen"><i class="island"></i><div style="padding:66px 24px 0"><div style="display:flex;justify-content:space-between;align-items:center">${logo('e','purple','height:36px')}${menu('#1C0832')}</div>
<h1 style="font-size:33px;margin:36px 0 26px">Un solo lugar, muchos especialistas</h1>
${[['Software','Construimos aplicaciones y sistemas a tu medida.',1],['Contenido y video','Contamos tu historia con guion, grabación y edición.',2],['Marketing','Hacemos que te encuentren y te elijan.',0]].map(([t,d,i])=>`<div style="display:grid;grid-template-columns:84px 1fr;gap:20px;align-items:center;padding:18px 0;border-top:1px solid #DDD4EC">${symbol(...[0,1,2].map(k=>k===i?'#1C0832':'#DDD4EC'))}<div><b style="font-size:20px;line-height:1.2;font-weight:700">${t}</b><p style="font-size:15px;margin-top:5px">${d}</p></div></div>`).join('')}</div></div>`,
login:()=>`<div class="screen"><i class="island"></i><div style="padding:96px 24px 0">${logo('h','purple','width:180px;margin-bottom:28px')}
<div style="background:#fff;border-radius:12px;padding:26px 22px"><h2 style="font-size:28px;line-height:1.2;margin-bottom:14px">Iniciar sesión</h2>
<b style="font-weight:600">Correo electrónico</b><div style="height:46px;border:1px solid #6F56A0;border-radius:8px;margin:4px 0 16px;padding:10px 12px">hola@yimall.co</div>
<b style="font-weight:600">Contraseña</b><div style="height:46px;border:1px solid #6F56A0;border-radius:8px;margin:4px 0 16px;padding:8px 12px;letter-spacing:3px">••••••••••</div>
<div style="display:flex;gap:9px;align-items:center;margin-bottom:18px"><i style="width:22px;height:22px;border:1px solid #6F56A0;border-radius:5px"></i>Recordarme</div>
<span class="btn" style="display:block;text-align:center">Iniciar sesión</span></div></div></div>`};
// Desktop landing page, 1440 x 900
const landing=()=>`<div style="position:relative;width:1440px;height:900px;overflow:hidden;background:radial-gradient(60% 70% at 85% 15%,rgba(111,86,160,.95),transparent 72%),radial-gradient(55% 60% at 45% 100%,#402D63,transparent 74%),#1C0832;color:#F5F1EB">
${windowSymbol(.6,'left:556px;top:-130px')}
<div style="position:absolute;left:64px;right:64px;top:24px;height:64px;padding:0 8px 0 20px;display:flex;align-items:center;gap:32px;border-radius:999px;background:rgba(28,8,50,.72);backdrop-filter:blur(20px) saturate(170%);border:1px solid rgba(245,241,235,.16);box-shadow:inset 0 1px 0 rgba(245,241,235,.28)">${logo('e','warm-white','height:36px')}<nav style="display:flex;gap:30px;font-weight:600">${['Servicios','Trabajo','Productos'].map(t=>`<span>${t}</span>`).join('')}</nav><span class="btn" style="margin-left:auto;padding:14px 24px;background:#F5F1EB;color:#1C0832">Cuéntanos tu proyecto</span></div>
<div style="position:absolute;left:64px;top:262px;width:600px"><h1 style="font-weight:800;font-size:60px;line-height:1.02;letter-spacing:-.03em">${['Construimos<br>tu producto.','Contamos<br>su historia.','Te ayudamos<br>a venderlo.'].join('<br>')}</h1>
<p style="font-size:21px;margin:28px 0 30px;max-width:430px">Yimall reúne software, contenido y marketing en un solo equipo.</p>
<span class="btn accent" style="font-size:18px;padding:19px 32px">Cuéntanos tu proyecto</span></div></div>`;
