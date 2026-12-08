import { createRequire } from 'module'; import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const briefs = fs.readFileSync('briefs.txt','utf8').trim().split('\n').map(l=>l.split('|'));
const only = process.argv[2];
const b = await chromium.launch(); const out = {};
for (const [n, vp] of briefs) for (const v of ['without','with']) {
  if (only && n!==only) continue;
  const f = `${process.cwd()}/${n}/${v}.html`; if (!fs.existsSync(f)) continue;
  const [w,h] = vp.split('x').map(Number);
  const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:1, colorScheme:'light' });
  await p.goto('file://'+f); await p.waitForTimeout(1500);
  await p.screenshot({ path:`${n}/${v}.png` });
  const m = await p.evaluate(() => {
    const els=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'});
    const sizes=new Set(),fams=new Set(),radii=new Set(),off=new Set(),hues=new Set();
    const px=x=>parseFloat(x);
    const sat=c=>{const m=c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);if(!m)return;const a=m[4]===undefined?1:+m[4];if(a<.5)return;let [r,g,b]=[m[1],m[2],m[3]].map(x=>x/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(d<.001)return;const s=d/(1-Math.abs(2*l-1));if(s<.4||l<.18||l>.82)return;let hh=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;hh=(hh*60+360)%360;hues.add(Math.round(hh/30)%12)};
    for(const e of els){const s=getComputedStyle(e);
      const hasText=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
      if(hasText){sizes.add(Math.round(px(s.fontSize)));fams.add(s.fontFamily.split(',')[0].replace(/["']/g,'').trim());sat(s.color)}
      sat(s.backgroundColor); if(px(s.borderTopWidth)>0)sat(s.borderTopColor);
      const r=px(s.borderTopLeftRadius); if(r>0&&r<500&&(s.backgroundColor!=='rgba(0, 0, 0, 0)'||px(s.borderTopWidth)>0))radii.add(Math.round(r));
      for(const k of ['paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginBottom','rowGap','columnGap']){const val=px(s[k]);if(val>0&&Math.abs(val-Math.round(val))<.01&&Math.round(val)%4!==0)off.add(Math.round(val))}}
    const txt=document.body.innerText; const emoji=(txt.match(/\p{Extended_Pictographic}/gu)||[]).length;
    return {fontSizes:[...sizes].sort((a,b)=>a-b),families:[...fams],radii:[...radii].sort((a,b)=>a-b),offScale:[...off].sort((a,b)=>a-b),accentHues:hues.size,emoji,
      hOverflow:document.documentElement.scrollWidth>innerWidth, pageHeight:document.documentElement.scrollHeight};
  });
  const src=fs.readFileSync(f,'utf8'); m.rawHex=new Set((src.match(/#[0-9a-fA-F]{3,8}\b/g)||[]).map(x=>x.toLowerCase())).size; m.cssVars=new Set(src.match(/--[a-z0-9-]+(?=\s*:)/g)||[]).size;
  out[`${n}/${v}`]=m; await p.close();
}
await b.close(); console.log(JSON.stringify(out,null,0).replace(/\},"/g,'},\n"'));
