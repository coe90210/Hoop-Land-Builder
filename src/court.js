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

// ---- team court. Field names are Hoop Land's own. Colors are a hex value or PRI, SEC, TER for the team's colors
const CWOOD=[["EEA160","Maple"],["F0D2AF","Light"],["E5AE78","Honey"],["C58158","Oak"]],CPAT=[["lines","Planks"],["tiled","Parquet"],["flat","Solid"]];
const CSEC=[["Floor",[["outerWoodC","Main floor","outerWood"],["innerWoodC","Inside the arc","innerWood"]]],
 ["Paint",[["innerKeyC","Paint","innerKey"],["outerKeyC","Paint edges","outerKey"],["innerFTC","Free throw circle, paint half","innerFT"],["outerFTC","Free throw circle, outer half","outerFT"]]],
 ["Around the court",[["innerBorder","Border by the floor"],["outerBorder","Outer border"],["outerFloor","Arena floor"]]],
 ["Lines",[["outerLine","Sidelines and baselines"],["halfCourtLine","Half court"],["threePointLineC","Three-point line"],["outerKeyLine","Paint outline"],["innerKeyLine","Lane lines"],["outerFTCircle","Free throw circle, outer half"],["innerFTCircle","Free throw circle, paint half"],["mediaLines","Photographer boxes"]]],
 ["Hoop",[["hoopBase","Base"],["hoopPole","Pole"],["polePadding","Pole padding"],["hoopPadding","Backboard padding"]]]];
const CTXT=[["baseline1","Left baseline"],["baseline2","Right baseline"],["sideline1","Left sideline"],["sideline2","Right sideline"]];
const team3=k=>["PRI","SEC","TER"].indexOf(k),cHex=(t,v,d="FFFFFF")=>{const i=team3(v);return hx(i>=0?t.teamColors[i]:v||d)};
function cColor(t,k,name,pat){const v=t.court[k],i=team3(v),wood=!!pat&&/Wood|FT|Key/.test(pat),h=cHex(t,v),sw=(c,bg,n)=>`<button class="sw" data-ck="${k}" data-cv="${c}" style="background:${bg}" aria-label="${name}: ${n}" title="${n}" aria-pressed="${v===c}"></button>`;
 return`<div class="cr"><span>${name}</span>${pat?`<select data-cs="${pat}" aria-label="${name} pattern">${CPAT.some(x=>x[0]===t.court[pat])?"":opt(t.court[pat],t.court[pat],t.court[pat])}${CPAT.map(x=>opt(x[0],x[1],t.court[pat])).join("")}</select>`:""}<span class="cs">${["PRI","SEC","TER"].map((c,j)=>sw(c,hx(t.teamColors[j]),"Team color "+(j+1))).join("")}${wood?CWOOD.map(([c,n])=>sw(c,"#"+c,n+" wood")).join(""):sw("FFFFFF","#fff","White")+sw("000000","#000","Black")}<input type="color" data-cc="${k}" value="${h.toLowerCase()}" aria-label="${name}: any color"></span></div>`}
function courtForm(t){const c=t.court,has=k=>k in c,sel2=(k,n,o)=>has(k)?`<label class="f">${n}<select data-cn="${k}">${o.some(x=>x[0]===c[k])?"":opt(c[k],"Game value "+c[k],c[k])}${o.map(x=>opt(x[0],x[1],c[k])).join("")}</select></label>`:"";
 const others=L.teams.filter(x=>x!==t&&x.court).sort((a,b)=>tname(a).localeCompare(tname(b)));
 return`<div class="card"><h3>Start from</h3><div class="row" style="margin-top:8px">${Object.keys(CPRE).map(k=>`<button class="sm" data-a="cpre" data-v="${k}">${k}</button>`).join("")}${others.length?`<select id="cfrom" aria-label="Copy the court of another team"><option value="">Copy another team's court</option>${others.map(x=>opt(x.id,tname(x),"")).join("")}</select>`:""}</div></div>
 <div class="cg">${CSEC.map(([n,r])=>`<div class="card"><h3>${n}</h3>${r.filter(x=>has(x[0])).map(x=>cColor(t,x[0],x[1],x[2]&&has(x[2])?x[2]:"")).join("")}${n==="Lines"?`<div class="fields">${sel2("threePointLine","Three-point distance",[[0,"Option 1"],[1,"Option 2"]])}</div>`:""}</div>`).join("")}
 <div class="card"><h3>Text</h3>${CTXT.filter(x=>has(x[0])).map(([k,n])=>`<label class="f ctx">${n}<input data-ct="${k}" value="${esc(c[k])}" maxlength="24"></label>${has(k+"C")?cColor(t,k+"C",n+" color"):""}`).join("")}</div>
 <div class="card"><h3>Center logo and overlay</h3><div class="fields">${sel2("logoSize","Logo size",[1,2,3,4,5].map(v=>[v,String(v)]))}${sel2("logoLayer","Logo layer",[[0,"Layer 0"],[1,"Layer 1"]])}</div>${has("overlayURL")?`<label class="f ctx">Overlay image link<input data-ct="overlayURL" type="url" value="${esc(c.overlayURL)}" placeholder="https://"></label><div class="fields">${sel2("overlayLayer","Overlay layer",[[0,"Layer 0"],[1,"Layer 1"]])}</div><p class="mute small">An overlay is a picture that covers the whole court. Hoop Land asks for 1024 × 512. The team icon is the center logo.</p>`:""}</div></div>`}
function courtTab(t){if(!isObj(t.court))return`<div class="card"><h3>Court</h3><p>This team has no court in the file.</p></div>`;return`<div class="cv"><canvas id="ct" width="1024" height="512" role="img" aria-label="Preview of ${esc(tname(t))}'s court"></canvas></div><div id="cform">${courtForm(t)}</div>`}
// Quick starts. Text, logo and overlay stay as they are
const cAll=(c,ks,v)=>ks.forEach(k=>{if(k in c)c[k]=v}),CLINE=["outerLine","halfCourtLine","threePointLineC","outerKeyLine","innerKeyLine","outerFTCircle","innerFTCircle"],CPAINT=["innerKey","outerKey","innerFT"];
const cBase=(c,pat,out,inn,line,paint,edge)=>{cAll(c,["outerWood","innerWood","outerFT"],pat);cAll(c,["outerWoodC"],out);cAll(c,["innerWoodC","outerFTC"],inn);cAll(c,CPAINT,"flat");cAll(c,CPAINT.map(k=>k+"C"),paint);cAll(c,CLINE,line);cAll(c,["innerBorder","outerBorder","outerFloor"],edge)};
const CPRE={Classic:c=>cBase(c,"lines","EEA160","EEA160","000000","PRI","SEC"),"Two-tone":c=>cBase(c,"lines","F0D2AF","E5AE78","FFFFFF","PRI","PRI"),Parquet:c=>cBase(c,"tiled","C58158","C58158","FFFFFF","PRI","PRI"),Blackout:c=>{cBase(c,"lines","3A3D46","2A2C34","PRI","PRI","141020");cAll(c,["outerFTC"],"PRI")}};
const CKEEP=["baseline1","baseline2","sideline1","sideline2","overlayURL","overlayLayer"];

// ---- the preview, drawn on a 512 x 256 grid and doubled to Hoop Land's 1024 x 512
const FX=52,FY=26,FW=408,FH=204,CY=128,KL=81,KH=30,LH=21,overlays=new Map();
const shade=(h,f)=>{const n=parseInt(h.slice(1),16),g=x=>clamp(Math.round(f<0?x*(1+f):x+(255-x)*f),0,255);return`rgb(${g(n>>16)},${g(n>>8&255)},${g(n&255)})`};
function cFill(x,pat,col,path){x.save();x.beginPath();path(x);x.clip();x.fillStyle=col;x.fillRect(0,0,512,256);
 if(pat==="lines")for(let r=0,y=FY;y<FY+FH;y+=4,r++){let p=FX-(r*37)%46;for(let i=0;p<FX+FW;i++){const w=26+((r*13+i*29)%5)*8,k=(r*7+i*11+(r*i)%3)%7;if(k<3){x.fillStyle=shade(col,k===0?-.1:k===1?-.05:.1);x.fillRect(p,y,w,4)}p+=w}x.fillStyle=shade(col,-.07);x.fillRect(FX,y+3,FW,1)}
 else if(pat!=="flat")for(let i=0;i<FW/16+1;i++)for(let j=0;j<FH/16+1;j++)for(let k=0;k<4;k++){x.fillStyle=shade(col,[-.11,.02,-.05,.05][(k+i*3+j)%4]);const a=FX+i*16,b=FY+j*16;(i+j)%2?x.fillRect(a+k*4,b,4,16):x.fillRect(a,b+k*4,16,4)}
 x.restore()}
const cBar=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},cBox=(x,c,a,b,w,h)=>{cBar(x,c,a,b,w,1);cBar(x,c,a,b+h-1,w,1);cBar(x,c,a,b,1,h);cBar(x,c,a+w-1,b,1,h)};
function cArc(x,c,cx,cy,r,a,b,dash){x.fillStyle=c;const n=Math.ceil(Math.abs(b-a)*r*1.6);for(let i=0;i<=n;i++){if(dash&&Math.floor(i/n*11)%2)continue;const q=a+(b-a)*i/n;x.fillRect(Math.round(cx+Math.cos(q)*r-.5),Math.round(cy+Math.sin(q)*r-.5),1,1)}}
// Small text, thresholded so it comes out in blocks like the game's
function cText(x,s,col,cx,cy,rot,max){s=(s||"").trim().toUpperCase();if(!s)return;const c=document.createElement("canvas"),g=c.getContext("2d",{willReadFrequently:true}),f='bold 10px "Courier New",monospace';g.font=f;const w=Math.ceil(g.measureText(s).width)+2;c.width=w;c.height=10;g.font=f;g.textBaseline="middle";g.fillStyle="#fff";g.fillText(s,1,5.5);const d=g.getImageData(0,0,w,10),n=parseInt(col.slice(1),16);for(let i=0;i<d.data.length;i+=4){const on=d.data[i+3]>95;d.data[i]=n>>16;d.data[i+1]=n>>8&255;d.data[i+2]=n&255;d.data[i+3]=on?255:0}g.putImageData(d,0,0);
 const k=Math.min(1.8,max/w);x.save();x.translate(cx,cy);x.rotate(rot);x.imageSmoothingEnabled=false;x.drawImage(c,-w*k/2,-5*k,w*k,10*k);x.restore()}
function cPic(url){const u=picUrl(url);if(!u)return null;let e=overlays.get(u);if(!e){overlays.set(u,e={im:new Image(),ok:false});e.im.referrerPolicy="no-referrer";e.im.onload=()=>{e.ok=true;courtDraw()};e.im.src=u}return e.ok?e.im:null}
function courtDraw(c){const v=$("#ct"),t=team();if(!v||!t||!t.court)return;c=c||t.court;const x=v.getContext("2d"),C=(k,d)=>cHex(t,c[k],d),far=c.threePointLine!==0,R=far?103:92,off=far?87:83,mid=FX+FW/2;x.setTransform(2,0,0,2,0,0);x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
 const dx=Math.sqrt(R*R-off*off),side=f=>{for(const s of[0,1]){x.save();if(s){x.translate(512,0);x.scale(-1,1)}f(s);x.restore()}},arcIn=q=>{q.moveTo(FX,CY-off);q.lineTo(FX+19+dx,CY-off);q.arc(FX+19,CY,R,-Math.asin(off/R),Math.asin(off/R));q.lineTo(FX,CY+off);q.closePath()};
 cBar(x,C("outerFloor"),0,0,512,256);cBar(x,C("outerBorder"),FX-38,FY-23,FW+76,FH+46);cBar(x,C("innerBorder"),FX-24,FY-18,FW+48,FH+36);
 cFill(x,c.outerWood,C("outerWoodC"),q=>q.rect(FX,FY,FW,FH));
 side(()=>{cFill(x,c.innerWood,C("innerWoodC"),arcIn);cFill(x,c.outerFT,C("outerFTC"),q=>q.arc(FX+KL,CY,LH,-Math.PI/2,Math.PI/2));cFill(x,c.outerKey,C("outerKeyC"),q=>q.rect(FX,CY-KH,KL,KH*2));cFill(x,c.innerKey,C("innerKeyC"),q=>q.rect(FX,CY-LH,KL,LH*2));cFill(x,c.innerFT,C("innerFTC"),q=>q.arc(FX+KL,CY,LH,Math.PI/2,Math.PI*1.5))});
 const over=()=>{const im=cPic(c.overlayURL);if(im)x.drawImage(im,0,0,512,256)},logo=()=>{const u=picUrl(t.logoURL),e=u&&picAsk(u,true),s=20*(+c.logoSize||0);if(e&&e.pic){const k=s/Math.max(e.pic.width,e.pic.height),w=e.pic.width*k,h=e.pic.height*k;x.drawImage(e.pic,mid-w/2,CY-h/2,w,h)}};
 if(c.overlayLayer===0)over();if(c.logoLayer===0)logo();
 side(()=>{const m=C("mediaLines");for(const[y,h]of[[26,31],[87,16],[158,22],[199,31]]){cBar(x,m,0,y,22,1);cBar(x,m,0,y+h-1,22,1);cBar(x,m,21,y,1,h)}
  const o=C("outerKeyLine"),i=C("innerKeyLine"),b=C("outerLine"),p=C("threePointLineC");cBar(x,i,FX,CY-LH,KL,1);cBar(x,i,FX,CY+LH-1,KL,1);cArc(x,i,FX+19,CY,15,-Math.PI/2,Math.PI/2);cBar(x,i,FX+13,CY-15,6,1);cBar(x,i,FX+13,CY+14,6,1);
  cBar(x,o,FX,CY-KH,KL,1);cBar(x,o,FX,CY+KH-1,KL,1);cBar(x,o,FX+KL-1,CY-KH,1,KH*2);for(const h of[22,34,46,58]){cBar(x,o,FX+h,CY-KH-2,1,2);cBar(x,o,FX+h,CY+KH,1,2)}
  cArc(x,C("outerFTCircle"),FX+KL,CY,LH,-Math.PI/2,Math.PI/2);cArc(x,C("innerFTCircle"),FX+KL-1,CY,LH,Math.PI/2,Math.PI*1.5,true);
  const a=Math.asin(off/R);cBar(x,p,FX,CY-off,19+dx,1);cBar(x,p,FX,CY+off-1,19+dx,1);cArc(x,p,FX+19,CY,R,-a,a);cBar(x,b,FX+122,FY,1,8);cBar(x,b,FX+122,FY+FH-8,1,8)});
 cBar(x,C("halfCourtLine"),mid-.5,FY,1,FH);cBox(x,C("outerLine"),FX-1,FY-1,FW+2,FH+2);
 if(c.overlayLayer!==0)over();if(c.logoLayer!==0)logo();
 cText(x,c.baseline1,C("baseline1C"),FX-12,CY,-Math.PI/2,196);cText(x,c.baseline2,C("baseline2C"),FX+FW+12,CY,Math.PI/2,196);cText(x,c.sideline1,C("sideline1C"),154,FY-10,0,170);cText(x,c.sideline2,C("sideline2C"),358,FY-10,0,170);
 side(()=>{x.fillStyle=C("hoopBase");x.beginPath();x.moveTo(8,CY-9);x.lineTo(28,CY-6);x.lineTo(28,CY+6);x.lineTo(8,CY+9);x.fill();cBar(x,C("polePadding"),25,CY-5,9,10);cBar(x,C("hoopPole"),34,CY-2,27,4);cBar(x,"#eef1f5",61,CY-12,2,24);cBar(x,C("hoopPadding"),59,CY-12,2,24);x.strokeStyle="#e5562b";x.lineWidth=1.5;x.beginPath();x.arc(FX+19-2,CY,4.5,0,7);x.stroke()});
 v.dataset.drawn=1}
// A change is saved once, then the controls catch up in place, so moving straight to the next one never loses a click or typing
function courtSync(t){const c=t.court,f=$("#cform");f.querySelectorAll("[data-ck]").forEach(b=>b.setAttribute("aria-pressed",c[b.dataset.ck]===b.dataset.cv));f.querySelectorAll("[data-cc]").forEach(b=>b.value=cHex(t,c[b.dataset.cc]).toLowerCase());f.querySelectorAll("[data-cs],[data-cn],[data-ct]").forEach(b=>{const v=String(c[b.dataset.cs||b.dataset.cn||b.dataset.ct]);if(b!==document.activeElement&&b.value!==v)b.value=v})}
function courtSet(f){const t=team();mark();f(t.court,t);courtSync(t);courtDraw();$('[data-a="undo"]').disabled=false;$('[data-a="redo"]').disabled=true}
act.cpre=b=>courtSet(c=>CPRE[b.dataset.v](c));
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ck]");if(b){const{ck,cv}=b.dataset;if(team().court[ck]!==cv)courtSet(c=>{c[ck]=cv})}});
document.addEventListener("input",e=>{const t=e.target,d=t.dataset,k=d.cc||(d.ct!=="overlayURL"&&d.ct);if(k&&$("#ct"))courtDraw({...team().court,[k]:d.cc?t.value.slice(1).toUpperCase():t.value})});
document.addEventListener("change",e=>{const t=e.target,d=t.dataset;if(!$("#ct"))return;
 if(d.cc)courtSet(c=>{c[d.cc]=t.value.slice(1).toUpperCase()});
 else if(d.cs)courtSet(c=>{c[d.cs]=t.value});
 else if(d.cn)courtSet(c=>{c[d.cn]=+t.value});
 else if(d.ct){const v=t.value.trim();if(v&&d.ct==="overlayURL"&&!picUrl(v)){courtDraw();return toast("That isn't a link. It should start with https://")}courtSet(c=>{c[d.ct]=v})}
 else if(t.id==="cfrom"&&t.value){const o=L.teams.find(x=>x.id===+t.value);courtSet(c=>{for(const k in c)if(!CKEEP.includes(k)&&k in o.court)c[k]=o.court[k]});t.value="";toast(`Copied ${tname(o)}'s court`)}});
/* watermark: coe90210 x claudeopus5.6 */
