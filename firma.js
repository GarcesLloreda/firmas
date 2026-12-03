/* ════════════════════════════════════════════════════════════════
   Motor de firmas Garcés Lloreda — lo usan index.html (empleados)
   y admin.html (diseño). El HTML generado usa solo tablas y estilos
   en línea para que funcione en Outlook, Gmail, Hotmail y celulares.
   ════════════════════════════════════════════════════════════════ */
const GLL = (() => {
  const BASE = 'https://garceslloreda.github.io/firmas/';

  /* Diseño de respaldo: se usa solo si no se puede leer diseno.json */
  const DESIGN = {
    layout:'clasica', cPri:'#0D2B5E', cSec:'#1A4A9F', cOro:'#C8A84B',
    width:'480', font:'Arial, Helvetica, sans-serif', serifName:true,
    yearsOn:true, anos:'+45',
    empresa:'Garcés Lloreda & Cía S.A.', web:'www.garceslloreda.com',
    pbx:'602 6650 390', linea24h:'318 548 0761',
    msgOn:true, msg:'En GARCÉS LLOREDA velamos por prestarle siempre un servicio de calidad.',
    logoSrc: BASE+'img/logo-gll.png', logoRatio:220/112,
    logoAnim:true, logoAnimSrc: BASE+'img/logo-gll-animado.gif', logoAnimRatio:230/112,
    bannerOn:true, bannerSrc: BASE+'img/banner-actual.jpg', bannerLink:'https://www.garceslloreda.com',
    bannerAlt:'Felices Fiestas · Garcés Lloreda, corredores de seguros'
  };
  const PERSON = { nombre:'', cargo:'', email:'', ext:'', whatsapp:'', pbx:'', linea24h:'' };
  /* Claves cortas de los enlaces personales (Excel) */
  const ALIAS = { n:'nombre', c:'cargo', e:'email', p:'pbx', x:'ext', w:'whatsapp', l:'linea24h' };

  const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const digits = s => String(s||'').replace(/\D/g,'');
  const intl = n => { const d = digits(n); if(!d) return ''; return d.startsWith('57') && d.length > 10 ? d : '57' + d; };
  const niceCell = n => { const d = digits(n).replace(/^57(?=\d{10}$)/,''); return d.length === 10 ? `${d.slice(0,3)} ${d.slice(3,6)} ${d.slice(6)}` : n; };
  const absUrl = src => (!src || src.startsWith('data:') || /^https?:\/\//i.test(src)) ? src : new URL(src, location.href).href;
  const webUrl = w => /^https?:\/\//i.test(w) ? w : 'https://' + w;
  const logoUrl = D => D.logoAnim && D.logoAnimSrc ? D.logoAnimSrc : D.logoSrc;
  const logoRatio = D => (D.logoAnim && D.logoAnimSrc ? D.logoAnimRatio : D.logoRatio) || 2;

  /* Lee el diseño oficial; si falla, usa el de respaldo */
  async function loadDesign(url){
    try {
      const r = await fetch(url, { cache:'no-store' });
      if(!r.ok) throw new Error(r.status);
      return { design: { ...DESIGN, ...(await r.json()) }, ok:true };
    } catch(e){
      return { design: { ...DESIGN }, ok:false };
    }
  }

  /* Botón compatible con Outlook escritorio: borde y padding en la celda */
  function pill(href, label, color, bg){
    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-table;border-collapse:separate;margin:0 6px 4px 0;vertical-align:middle;">
<tr><td bgcolor="${bg}" style="border:1px solid ${color};border-radius:12px;padding:3px 10px;mso-padding-alt:3px 10px;background-color:${bg};">
<a href="${href}" style="font-size:11px;line-height:16px;font-weight:bold;color:${color};text-decoration:none;white-space:nowrap;">${label}</a>
</td></tr></table>`;
  }

  /* D = diseño, P = datos de la persona */
  function build(D, P){
    const S = { ...D };
    Object.keys(PERSON).forEach(k => { if(P[k]) S[k] = P[k]; });
    const F = S.font, W = parseInt(S.width,10) || 480;
    const nameFont = S.serifName ? "Georgia, 'Times New Roman', serif" : F;
    const wa = intl(S.whatsapp), l24 = intl(S.linea24h);
    const logoW = 56, logoH = Math.round(logoW * logoRatio(S)), lsrc = logoUrl(S);
    const logo = lsrc ? `<img src="${esc(absUrl(lsrc))}" width="${logoW}" height="${logoH}" alt="Garcés Lloreda" border="0" style="display:block;width:${logoW}px;height:${logoH}px;border:0;outline:none;">` : '';

    const years = S.yearsOn && S.anos ? `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:8px auto 0;">
<tr><td width="36" height="2" bgcolor="${S.cOro}" style="width:36px;height:2px;font-size:0;line-height:0;background-color:${S.cOro};">&nbsp;</td></tr></table>
<p style="margin:8px 0 0;font-family:Georgia,serif;font-size:17px;line-height:18px;font-weight:bold;font-style:italic;color:${S.cOro};text-align:center;">${esc(S.anos)}</p>
<p style="margin:2px 0 0;font-family:${F};font-size:8px;line-height:11px;letter-spacing:1px;text-transform:uppercase;color:${S.layout==='clasica'?'#b9c4d8':'#7a879b'};text-align:center;">años de<br>experiencia</p>` : '';

    const row = html => `<tr><td style="padding:2px 0;font-family:${F};font-size:12px;line-height:17px;color:${S.cPri};">${html}</td></tr>`;
    const pbx = S.pbx ? row(`<b>PBX</b>&nbsp;<a href="tel:+57${digits(S.pbx)}${S.ext?','+digits(S.ext):''}" style="color:${S.cPri};text-decoration:none;">${esc(S.pbx)}</a>${S.ext?` &nbsp;Ext. ${esc(S.ext)}`:''}`) : '';
    const cel = wa ? row(`<b>Cel.</b>&nbsp;<a href="tel:+${wa}" style="color:${S.cPri};text-decoration:none;">${esc(niceCell(S.whatsapp))}</a>&nbsp; ${pill('https://wa.me/'+wa,'WhatsApp','#128C4B','#ffffff')}`) : '';
    const mail = S.email ? row(`<a href="mailto:${esc(S.email)}" style="color:${S.cSec};text-decoration:none;font-weight:bold;">${esc(S.email)}</a>`) : '';

    const reclamos = l24 ? `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;">
<tr><td style="font-family:${F};font-size:10px;line-height:14px;font-weight:bold;letter-spacing:.5px;text-transform:uppercase;color:#B42318;padding-bottom:3px;">Atención de reclamos 24 horas</td></tr>
<tr><td>${pill('tel:+'+l24,'&#9742;&nbsp;'+esc(niceCell(S.linea24h)),'#B42318','#FFF4F2')}</td></tr></table>` : '';

    const msg = S.msgOn && S.msg ? `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:8px;">
<tr><td width="3" bgcolor="${S.cSec}" style="width:3px;background-color:${S.cSec};font-size:0;line-height:0;">&nbsp;</td>
<td bgcolor="#F0F4FB" style="background-color:#F0F4FB;padding:6px 10px;font-family:${F};font-size:11px;line-height:15px;font-style:italic;color:#2C3E50;">${esc(S.msg)}</td></tr></table>` : '';

    const info = `
<p style="margin:0;font-family:${nameFont};font-size:16px;line-height:20px;font-weight:bold;color:${S.cPri};">${esc(S.nombre || 'Nombre Apellido')}</p>
<p style="margin:2px 0 0;font-family:${F};font-size:10px;line-height:14px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;color:${S.cSec};">${esc(S.cargo || 'Cargo')}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 6px;">
<tr><td width="110" height="2" bgcolor="${S.cPri}" style="width:110px;height:2px;font-size:0;line-height:0;background-color:${S.cPri};">&nbsp;</td>
<td width="30" height="2" bgcolor="${S.cOro}" style="width:30px;height:2px;font-size:0;line-height:0;background-color:${S.cOro};">&nbsp;</td></tr></table>
<table role="presentation" cellpadding="0" cellspacing="0" border="0">${pbx}${cel}${mail}</table>
${reclamos}${msg}`;

    const side = S.layout === 'clasica'
      ? `<td width="92" valign="top" bgcolor="${S.cPri}" style="width:92px;background-color:${S.cPri};padding:14px 8px;text-align:center;vertical-align:top;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;"><tr><td bgcolor="#ffffff" style="background-color:#ffffff;border-radius:6px;padding:6px;">${logo}</td></tr></table>${years}</td>`
      : `<td width="80" valign="top" style="width:80px;padding:14px 10px 14px 4px;text-align:center;vertical-align:top;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;"><tr><td>${logo}</td></tr></table>${years}</td>
<td width="2" bgcolor="${S.cOro}" style="width:2px;background-color:${S.cOro};font-size:0;line-height:0;">&nbsp;</td>`;

    const banner = S.bannerOn && S.bannerSrc ? `
<tr><td style="padding-top:8px;">
<a href="${esc(webUrl(S.bannerLink||S.web))}" style="text-decoration:none;"><img src="${esc(absUrl(S.bannerSrc))}" width="${W}" alt="${esc(S.bannerAlt)}" border="0" style="display:block;width:100%;max-width:${W}px;height:auto;border:0;outline:none;border-radius:6px;font-family:${F};font-size:12px;color:${S.cPri};"></a>
</td></tr>` : '';

    const border = S.layout === 'clasica' ? 'border:1px solid #D8E0EE;' : '';
    return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="${W}" style="width:100%;max-width:${W}px;border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
<tr><td style="${border}">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;border-collapse:collapse;background-color:#ffffff;" bgcolor="#ffffff">
<tr>${side}
<td valign="top" style="padding:14px 14px 12px 14px;vertical-align:top;">${info}</td></tr>
<tr><td colspan="${S.layout==='clasica'?2:3}" bgcolor="#F5F7FB" style="background-color:#F5F7FB;border-top:1px solid #DCE3EF;padding:5px 12px;font-family:${F};font-size:10px;line-height:14px;color:#7A879B;text-align:center;">
${esc(S.empresa)} &nbsp;·&nbsp; <a href="${esc(webUrl(S.web))}" style="color:#7A879B;text-decoration:none;">${esc(S.web)}</a></td></tr>
</table></td></tr>${banner}
</table>`;
  }

  function phoneWarnings(P){
    const w = [];
    if(P.whatsapp && digits(P.whatsapp).replace(/^57/,'').length !== 10) w.push('Revisa el celular: debe tener 10 dígitos.');
    if(P.linea24h && digits(P.linea24h).replace(/^57/,'').length !== 10) w.push('Revisa la línea 24 h: debe tener 10 dígitos.');
    return w;
  }

  /* Copia HTML enriquecido al portapapeles (para pegar en Outlook/Gmail) */
  async function copyRich(html, node){
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([html],{type:'text/html'}),
        'text/plain': new Blob([node.innerText],{type:'text/plain'})
      })]);
    } catch(e){
      const r = document.createRange(); r.selectNode(node);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand('copy'); sel.removeAllRanges();
    }
  }
  function download(name, content, type){
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content],{type})); a.download = name; a.click();
  }
  const slugName = n => (n||'firma').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');

  return { BASE, DESIGN, PERSON, ALIAS, esc, digits, absUrl, logoUrl, loadDesign, build, phoneWarnings, copyRich, download, slugName };
})();
