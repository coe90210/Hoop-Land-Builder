/* Hoop Land Builder | watermark: coe90210 x claudeopus5.6 | (c) 2026 coe90210, all rights reserved */
// ---- copy a player, paste into any roster
let copied=null;
async function clip(txt){try{await navigator.clipboard.writeText(txt);return true}catch(e){const t=document.createElement("textarea");let ok=false;t.value=txt;t.readOnly=true;t.style.cssText="position:fixed;top:0;left:-9999px";document.body.append(t);t.select();t.setSelectionRange(0,txt.length);try{ok=document.execCommand("copy")}catch(x){}t.remove();return ok}}
function flashCopy(b,ok,tip){if(!b)return;b.focus();if(!ok)return;b.innerHTML=luc("check",20);b.dataset.tip="Copied";setTimeout(()=>{if(b.isConnected){b.innerHTML=luc("copy",20);b.dataset.tip=tip}},2500)}
// Text from a clipboard can come from anywhere, so only known fields of the right kind are kept
function plain(v,d=0){if(typeof v==="string")return v.slice(0,300).replace(/[<>"`]/g,"");if(typeof v==="number")return Number.isFinite(v)?v:0;if(typeof v==="boolean"||v===null)return v;if(d>8)return null;if(Array.isArray(v))return v.slice(0,500).map(x=>plain(x,d+1));if(isObj(v)){const o={};for(const k of Object.keys(v).slice(0,200))if(/^\w{1,40}$/.test(k)&&k!=="__proto__")o[k]=plain(v[k],d+1);return o}return null}
function fitShape(t,v){if(Array.isArray(t))return Array.isArray(v)?plain(v):t;if(isObj(t)){if(!isObj(v))return t;if(!Object.keys(t).length)return plain(v);const o={};for(const k in t)o[k]=k in v?fitShape(t[k],v[k]):t[k];return o}return typeof v===typeof t?plain(v):t}
function readPlayers(txt){let o;try{o=JSON.parse((txt||"").trim())}catch(e){return[]}
 const list=Array.isArray(o)?o:o&&Array.isArray(o.players)?o.players:[o&&o.player||o],out=[];
 for(const s of list.slice(0,100)){if(!isObj(s)||!isObj(s.attributes)||!SK.every(k=>Array.isArray(s.attributes[k]))||typeof s.fn!=="string"||typeof s.ln!=="string")continue;
  const p=fitShape(makePlayer(RNG(newSeed()),defaultGen()),s),n=(k,a,b)=>p[k]=clamp(Math.round(p[k])||a,a,b);n("pos",0,8);n("pot",1,10);n("age",10,60);n("ht",48,100);n("wt",80,450);n("num",0,100);n("pri",0,20);n("sec",0,20);
  for(const k in p.attributes){const a=p.attributes[k],c=clamp(Math.round(+(a||[])[0])||1,1,20);p.attributes[k]=[c,clamp(Math.round(+(a||[])[1])||c,c,20)]}out.push(p)}
 return out}
function importPlayers(k,r){mark();addPlayers(k,r);M=null;D=null;modal();render();toast(r.length===1?`${r[0].fn} ${r[0].ln} added`:r.length+" players added")}
function openPlayerPaste(){M={title:"Paste a copied player",body:()=>`<p>Open a player, press the copy icon next to Close, then paste here.</p><textarea id="pp" rows="8" aria-label="Copied player" placeholder="Paste here"></textarea><p class="note" id="ppm" hidden></p>`,btns:`<button class="pri" data-a="ppok">Add player</button>`,small:true};modal();$("#pp").focus()}
Object.assign(act,{
 async copyp(b){const p=curP();if(!p)return;const x=clone(p);const ok=await clip(JSON.stringify({type:"hoopland-builder-player",v:1,player:x}));copied=x;flashCopy(b,ok,"Copy player");toast(ok?`${p.fn} ${p.ln} copied. Open a roster and press Paste player`:`${p.fn} ${p.ln} is ready to paste in this tab`)},
 async pastep(){const k=sel;let txt="",read=true;try{txt=await navigator.clipboard.readText()}catch(e){read=false}if(sel!==k||M)return;let r=readPlayers(txt);if(!r.length&&!read&&copied)r=readPlayers(JSON.stringify(copied));r.length?importPlayers(k,r):openPlayerPaste()},
 ppok(){const r=readPlayers($("#pp").value);if(r.length)return importPlayers(sel,r);const m=$("#ppm");m.hidden=false;m.textContent="That isn't a copied player. Copy one with the icon next to Close, then try again.";$("#pp").focus()}});
/* watermark: coe90210 x claudeopus5.6 */
