// Every page on a phone (360 px) and a computer, light and dark: fits, is readable, every link leads somewhere, cheat sheets print on two pages.
const fs=require('fs'), {ROOT,PAGES}=require('./lib');
const look=()=>{ // runs on the page: too wide? text too small? too little contrast?
  const root=parseFloat(getComputedStyle(document.documentElement).fontSize), out=new Set(), rgb=s=>{ const m=(s.match(/[\d.]+/g)||[0,0,0,0]).map(Number); return m.length<4?[...m,1]:m; };
  const lum=c=>{ const f=c.slice(0,3).map(v=>{ v/=255; return v<=.03928?v/12.92:((v+.055)/1.055)**2.4; }); return .2126*f[0]+.7152*f[1]+.0722*f[2]; };
  if(document.documentElement.scrollWidth>innerWidth) out.add('is '+(document.documentElement.scrollWidth-innerWidth)+' px too wide');
  for(const e of document.querySelectorAll('body *')){
    if(e.matches('script,style,option,svg *')||!e.offsetParent||![...e.childNodes].some(n=>n.nodeType===3&&/[\p{L}\d✓✗]/u.test(n.data))) continue;
    const s=getComputedStyle(e), size=parseFloat(s.fontSize), text='„'+e.textContent.trim().replace(/\s+/g,' ').slice(0,40)+'“'; if(s.visibility==='hidden') continue;
    if(size<.799*root&&!e.matches('.lv,.lv *,sup,sub')) out.add('text too small ('+(size/root).toFixed(2)+' rem): '+text);
    let bg=null, x=e, image=false; while(x&&!bg){ const b=getComputedStyle(x), c=rgb(b.backgroundColor); if(b.backgroundImage!=='none') image=true; if(c[3]>.99) bg=c; x=x.parentElement; }
    if(!bg||image||e.closest(':disabled')) continue;
    const a=lum(rgb(s.color)), b=lum(bg), k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05); if(k<4.5) out.add('contrast only '+k.toFixed(1)+': '+text);
  }
  return [...out].slice(0,6);
};
module.exports=async(t,T)=>{
  const ids={}, has=(f,id)=>(ids[f]=ids[f]||new Set([...fs.readFileSync(ROOT+f,'utf8').matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))).has(id);
  await t.each([...PAGES,'games/training.html?t=wohin','games/training.html?z=2','games/training.html?t=heute'],T,async(p,f)=>{
    const see=async w=>{ const l=await p.evaluate(look); T(!l.length,f+' '+w+': '+l.join(' · ')); };
    await p.goto(t.url+f); await p.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation:none!important}'}); await p.waitForTimeout(150); await see('(phone, light)');
    if(f==='404.html') return; // its links are made for the address that was asked for
    const lang=await p.evaluate(()=>document.documentElement.lang); T(/^(mission|glossary|resources)/.test(f)?lang==='en':/^de/.test(lang),f+': lang is „'+lang+'“');
    T(!await p.evaluate(()=>/undefined|\bNaN\b|\[object /.test(document.body.innerText)),f+': shows „undefined“ or „NaN“');
    const links=await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>[a.href,a.textContent.replace(/\s+/g,' ').trim()]));
    for(const [href,text] of links){ if(!href.startsWith(t.url)) continue;
      const [,to,,id]=href.slice(t.url.length).match(/^([^?#]*)(\?[^#]*)?(?:#(.*))?$/), g=!to||to.endsWith('/')?to+'index.html':to;
      if(!T(fs.existsSync(ROOT+g),f+': dead link „'+text+'“ → '+g)) continue;
      if(id&&!g.startsWith('games/')) T(has(g,decodeURIComponent(id)),f+': „'+text+'“ jumps to #'+id+', which is not on '+g);
      const n=g.match(/^(?:lessons|reference)\/00(\d\d)-/), says=text.match(/(?:Lektion|Spickzettel) (\d\d)\b/); if(n&&says) T(n[1]===says[1],f+': the link says „'+says[0]+'“ and leads to '+g); }
    await p.emulateMedia({colorScheme:'dark'}); await see('(phone, dark)');
    await p.setViewportSize({width:1280,height:800}); await see('(computer, dark)'); await p.emulateMedia({colorScheme:'light'});
    if(f.startsWith('reference/')){ const m='10mm', pdf=await p.pdf({format:'A4',margin:{top:m,bottom:m,left:m,right:m}}), n=(pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length; T(n<=2,f+': prints on '+n+' pages, at most two'); }
  });
};
