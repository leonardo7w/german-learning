/* Reads a source as plain text: a word at Duden, or any page.
     node tools/quelle.js Büro "zu Hause" gewinkt              spelling, stress ([ü] = long, [u.] = short), article, forms, meanings, examples
     node tools/quelle.js https://grammis.ids-mannheim.de/…    the text of a page without menus
     --suche=Komma    only the lines with this word (a regular expression), with their neighbours
     --zeichen=8000   how much of each source to print (4000)
   Pages are kept for a day in the temporary folder. Which hosts can be opened: docs/lessons.md. Uses curl, which knows the proxy of the cloud session. */
const fs=require('fs'), path=require('path'), os=require('os'), {spawnSync}=require('child_process');
const args=process.argv.slice(2), opt=(k,d)=>{ const a=args.find(a=>a.startsWith('--'+k+'=')); return a?a.slice(k.length+3):d; }, was=args.filter(a=>!a.startsWith('--'));
if(!was.length){ console.error('What? A word or an address, see the head of this file.'); process.exit(2); }
const LAGER=path.join(os.tmpdir(),'quelle'), ZEICHEN=+opt('zeichen',4000), SUCHE=opt('suche',''); fs.mkdirSync(LAGER,{recursive:true});

function hol(url){
  const f=path.join(LAGER,url.replace(/[^\w]+/g,'_').slice(-150)+'.html');
  if(fs.existsSync(f)&&Date.now()-fs.statSync(f).mtimeMs<864e5) return {code:200,s:fs.readFileSync(f,'utf8')};
  const r=spawnSync('curl',['-sSL','--max-time','40','-w','\n%{http_code}',url],{encoding:'utf8',maxBuffer:5e7}), i=r.stdout.lastIndexOf('\n'), code=+r.stdout.slice(i+1), s=r.stdout.slice(0,i);
  if(code===200) fs.writeFileSync(f,s); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,300);   // one page after the other, no hurry
  return {code,s,fehler:r.stderr.trim()};
}
const NAMEN={nbsp:' ',amp:'&',lt:'<',gt:'>',quot:'"',shy:'',auml:'ä',ouml:'ö',uuml:'ü',Auml:'Ä',Ouml:'Ö',Uuml:'Ü',szlig:'ß',ndash:'–',mdash:'—',bdquo:'„',ldquo:'“',rdquo:'”',hellip:'…',eacute:'é',egrave:'è',rarr:'→'};
const text=s=>s.replace(/<(script|style|noscript|svg|nav|footer|aside|form|button)\b[^]*?<\/\1>/gi,' ').replace(/<!--[^]*?-->/g,' ').replace(/\s+/g,' ')
  .replace(/<\/(dt|td|th)>/gi,' ').replace(/<(br|\/p|\/li|\/tr|\/h\d|\/div|\/dd|\/dl|\/section|\/figure|\/header)\b[^>]*>/gi,'\n').replace(/<[^>]+>/g,'')
  .replace(/&#x([\da-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&(\w+);/g,(m,n)=>n in NAMEN?NAMEN[n]:m)
  .replace(/\u00ad/g,'').split('\n').map(l=>l.replace(/\s+/g,' ').trim()).filter((l,i,a)=>l&&l!==a[i-1]);
function zeig(kopf,zeilen){
  if(SUCHE){ const r=new RegExp(SUCHE,'i'), da=new Set(zeilen.flatMap((l,i)=>r.test(l)?[i-1,i,i+1]:[])); zeilen=zeilen.filter((_,i)=>da.has(i)); if(!zeilen.length) zeilen=['„'+SUCHE+'“ is not on this page.']; }
  const t=zeilen.join('\n'); console.log('## '+kopf+'\n'+t.slice(0,ZEICHEN)+(t.length>ZEICHEN?'\n… '+(t.length-ZEICHEN)+' more characters, see --zeichen and --suche':'')+'\n');
}

// Duden: ä is written ae in the address, a word with several entries is found through the search page
const adresse=w=>w.replace(/[äöüÄÖÜß]/g,c=>({ä:'ae',ö:'oe',ü:'ue',Ä:'Ae',Ö:'Oe',Ü:'Ue',ß:'sz'}[c])).replace(/[ -]/g,'_'), DUDEN='https://www.duden.de';
function eintrag(url){
  const r=hol(url); if(r.code!==200) return r.code||r.fehler;
  let s=r.s; const a=s.indexOf('<h1'); s=s.slice(a); const e=s.search(/id="(block-numeroblock|kontext|blaettern)"|class="hookup/); if(e>0) s=s.slice(0,s.lastIndexOf('<',e));
  s=s.replace(/<em class="short-stress">(.*?)<\/em>/g,'[$1.]').replace(/<(\w+) class="long-stress">(.*?)<\/\1>/g,'[$2]').replace(/<a class="tuple__icon"[^]*?<\/a>/g,'');
  zeig(url,text(s).filter(l=>!/^(Anzeige|Als Quelle verwenden|Share links|Auf Facebook|Per E-Mail|In sozialen|Melden Sie sich an|Dieses Wort kopieren|Werbefreiheit|Alle Anzeigen|ⓘ|➤|Häufigkeit|▒)|Merkliste|Newsletter/.test(l)&&!/^\W*$/.test(l))); return 0;
}
function wort(w){
  const direkt=eintrag(DUDEN+'/rechtschreibung/'+encodeURIComponent(adresse(w))); if(!direkt) return true;
  const q=hol(DUDEN+'/suchen/dudenonline/'+encodeURIComponent(w)), alle=[...new Set([...q.s.matchAll(/href="\/rechtschreibung\/([^"#?]+)"/g)].map(m=>m[1]))], a=adresse(w), genau=alle.filter(x=>x===a||x.startsWith(a+'_'));
  if(genau.length) return genau.slice(0,3).map(x=>eintrag(DUDEN+'/rechtschreibung/'+x)).every(x=>!x);
  console.log('## '+w+': no entry at Duden ('+direkt+')'+(alle.length?'. The search finds: '+alle.slice(0,8).join(', '):'. The search finds nothing.')+'\n'); return false;
}
const gut=was.map(x=>{ if(!/^https?:/.test(x)) return wort(x); const r=hol(x); if(r.code!==200){ console.log('## '+x+': '+(r.code||r.fehler)+'\n'); return false; } zeig(x,text(r.s)); return true; });
process.exit(gut.every(Boolean)?0:1);
