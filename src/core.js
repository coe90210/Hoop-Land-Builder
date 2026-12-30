/* Hoop Land Builder | watermark: coe90210 x claudeopus5.6 | (c) 2026 coe90210, all rights reserved */
"use strict";
const SK=["LAY","DNK","INS","MID","TPT","FTS","DRB","PAS","ORE","DRE","STL","BLK"],PH=["SPD","STR","STM"];
const SKN={LAY:"Layup",DNK:"Dunk",INS:"Inside",MID:"Mid-range",TPT:"Three-point",FTS:"Free throw",DRB:"Dribbling",PAS:"Passing",ORE:"Off. rebound",DRE:"Def. rebound",STL:"Stealing",BLK:"Blocking",SPD:"Speed",STR:"Strength",STM:"Stamina"};
const GR={Finishing:["LAY","DNK","INS"],Shooting:["MID","TPT","FTS"],Creating:["DRB","PAS"],Rebounding:["ORE","DRE"],Defense:["STL","BLK"]};
const POS=["PG","G","SG","GF","SF","F","PF","FC","C"];
const LOCK=["settings","difficulty","rules","sliders","simulationSliders","season","coachSettings","optimization","career","currentGame","records","awards"];
const SKIN=["F4CCA1","EEA160","BF7958","7A444A","5E3643","472D3C"],SKINN=["Lightest","Light","Tan","Medium","Dark","Darkest"];
const HAIRC=[["141020","Black"],["262539","Soft black"],["46211F","Dark brown"],["623530","Brown"],["97432A","Auburn"],["C58158","Light brown"],["E5AE78","Dirty blond"],["F0D2AF","Blond"],["C22E3A","Red dye"],["1C84CB","Blue dye"],["DBE0E7","Silver"]];
const EYES=["141020","262539","472D3C","154FA1","26B3EF","306943"];
const BADGE={HIG:"Highlight Reel",CRA:"Crafty",SOF:"Soft Touch",TEA:"Tear Dropper",BUL:"Bully",DUN:"Dunk Artist",SPA:"Spark Plug",CLU:"Clutch Gene",SPO:"Spot Up",VOL:"Volume Shooter",LIM:"Limitless",UNF:"Unfazed",DIM:"Dimer",CHE:"Chef",CLE:"Cleanup Crew",STE:"Step Dancer",FOO:"Foot Surgeon",HOT:"Hot Potato",LOC:"Locked In",MAG:"Magnet",TWO:"Two Way",BAL:"Ball Hawk",SNA:"Snatcher",CLA:"Clamps"};
const BADGEA={HIG:"DNK",CRA:"LAY",SOF:"INS",TEA:"LAY",BUL:"INS",DUN:"DNK",SPA:"FTS",SPO:"TPT",VOL:"MID",LIM:"TPT",UNF:"MID",DIM:"PAS",CHE:"PAS",CLE:"ORE",STE:"DRB",FOO:"DRB",HOT:"PAS",LOC:"STL",MAG:"DRE",TWO:"STL",BAL:"STL",SNA:"BLK",CLA:"STL",CLU:"FTS"};
const ARC={1:["All Around","TPT MID LAY DRB",[1,5]],2:["Athletic Finisher","LAY DNK ORE BLK",[4,8]],3:["Interior Defender","BLK DRE ORE INS",[6,8]],4:["Perimeter Defender","STL TPT FTS LAY",[0,4]],5:["Playmaker","DRB PAS STL",[0,2]],6:["Post Scorer","INS ORE MID",[5,8]],7:["Rebounder","ORE DRE PAS BLK",[5,8]],8:["Sharpshooter","TPT FTS MID",[0,5]],9:["Shot Creator","MID DRB TPT",[0,4]],10:["Slasher","LAY DNK DRB FTS",[0,5]]};
// Coaches. The export stores plain numbers. Named entries are read from how the values go together; numbered ones have no name in the file.
const CSTY={1:["Inside offense",{offFocus:1}],2:["Mid-range offense",{offFocus:2}],3:["Outside offense",{offFocus:3,defRebounding:2}],4:["Defensive minded",{offFocus:0,defFocus:2,offRebounding:2}]};
const CTEN={Offense:{offFocus:["Shot focus",["Balanced","Inside","Mid-range","Outside"]],offTempo:["Tempo",["Average","Fast"]],offRebounding:["Rebounding",["1","2","3"]]},Defense:{defFocus:["Defensive focus",["1","2","3"]],defAggression:["Aggression",["1","2","3"]],defRebounding:["Rebounding",["1","2","3"]]},Rotation:{benchDepth:["Bench depth",["1","2","3"]],benchUtilization:["Bench use",["1","2","3"]],closingLineup:["Closing lineup",["1","2"]]}};
const CATT={development:"Player development",motivation:"Motivation",leadership:"Leadership"};
const coachOf=t=>((t.frontOffice&&t.frontOffice.staff)||[]).find(x=>x.pos===1);
function setStyle(co,a){co.arc=a;if(CSTY[a])for(const k in CSTY[a][1])if(k in co.tendencies)co.tendencies[k]=CSTY[a][1][k]}
// How coaches are rated, read from the game's own coaches: files store skills out of 20, shown out of 10.
// Every 4 stored points is half a star. The star field in the file ("pot") is the most a coach can grow to.
// Skill limits are 7, plus 2 for the primary strength and 1 for the secondary.
const CKEY=["development","motivation","leadership"];
const cSum=c=>sum(CKEY.map(k=>c.attributes[k]?c.attributes[k][0]:0));
const cStars=c=>clamp(Math.round(cSum(c)/4),1,10);
const cPot=c=>Math.max(c.pot||1,cStars(c));
const cCap=(c,k)=>{const i=CKEY.indexOf(k);return 14+(c.pri===i?4:0)+(c.sec===i?2:0)};
const cMax=(c,k)=>Math.max(cCap(c,k),c.attributes[k][0]);
const cBudget=c=>Math.max(cPot(c)>=10?48:cPot(c)*4,cSum(c));
function cFixCaps(c){CKEY.forEach(k=>{const a=c.attributes[k];a[0]=Math.min(a[0],cCap(c,k));a[1]=cCap(c,k)})}
function cSetStars(c,n,w){n=clamp(n,1,10);w=w||CKEY.map(k=>Math.max(1,c.attributes[k][0]));const v=[1,1,1],cap=CKEY.map(k=>cCap(c,k));
 for(let left=n*4-3;left>0;left--){let b=-1,bv=-1;for(let i=0;i<3;i++)if(v[i]<cap[i]&&w[i]/(v[i]+.5)>bv){bv=w[i]/(v[i]+.5);b=i}if(b<0)break;v[b]++}
 CKEY.forEach((k,i)=>c.attributes[k]=[v[i],cap[i]]);c.pot=Math.max(c.pot||1,n)}
function cSetSkill(c,k,v){const a=c.attributes[k],room=cBudget(c)-cSum(c)+a[0],w=clamp(Math.round(v*2),1,20),got=Math.min(w,cMax(c,k),room);a[0]=Math.max(1,got);a[1]=Math.max(cCap(c,k),a[0]);c.pot=cPot(c);return got<w?(room<=cMax(c,k)&&got===room?"pot":"cap"):""}
function freshCoach(R,co){const d=L.teams.map(coachOf).filter(Boolean);if(d.length)co.tendencies=clone(R.pick(d).tendencies);setStyle(co,R.int(1,4));
 if("offTempo" in co.tendencies)co.tendencies.offTempo=R.r()<.25?1:0; // Fast raises scores for both teams, so new coaches are mostly Average
 co.ht=R.int(70,79);co.wt=R.int(165,235);Object.assign(co.appearance,rollLook(R,{...defaultGen(),beard:50}));co.pri=R.int(0,2);co.sec=(co.pri+R.int(1,2))%3;co.pot=R.int(5,9);cSetStars(co,Math.max(3,co.pot-R.int(0,2)),CKEY.map((k,i)=>(co.pri===i?4:co.sec===i?3:2)+R.r()*2))}
function addCoach(t){const R=RNG(newSeed()),x=clone(TPL.team.frontOffice.staff.find(x=>x.pos===1));Object.assign(x,{id:nextPid(),tid:t.id,league:CTX.league,fn:R.pick(FNM),ln:R.pick(LN),age:R.int(38,60)});freshCoach(R,x);t.frontOffice.staff.unshift(x);return x}
const TEND={dunk:"DNK",floater:"LAY",hook:"INS",post:"INS",twoPoint:"MID",threePoint:"TPT",pumpFake:"MID",fades:"MID",pass:"PAS",lob:"PAS",cross:"DRB",spin:"DRB",step:"DRB",offReb:"ORE",runPlay:"PAS",defReb:"DRE",takeCharge:"DRE",stealOnBall:"STL",stealOffBall:"STL",block:"BLK"};
const TENDN={dunk:"Dunk",floater:"Floater",hook:"Hook shot",post:"Post up",twoPoint:"Two-pointers",threePoint:"Threes",pumpFake:"Pump fake",fades:"Fadeaway",pass:"Pass",lob:"Lob",cross:"Crossover",spin:"Spin",step:"Step back",offReb:"Off. rebound",runPlay:"Run play",defReb:"Def. rebound",takeCharge:"Take charge",stealOnBall:"On-ball steal",stealOffBall:"Off-ball steal",block:"Block"};
const FNM="Aaron Adrian Alex Amari Andre Andrew Anthony Antonio Ashton Austin Ben Blake Brandon Brayden Bryce Caleb Calvin Cameron Carlos Carson Carter Cedric Chase Chris Christian Clay Cody Cole Colin Connor Corey Dalton Damian Damon Daniel Dante Darius Darnell David Davion Deandre Derrick Desmond Devin Diego Dominic Donovan Drew Dylan Eli Elijah Emmanuel Eric Ethan Evan Ezra Felix Finn Gabriel Garrett Gavin Grant Hassan Hunter Ian Isaac Isaiah Jace Jackson Jaden Jalen Jamal James Jared Jason Javier Jayden Jaylen Jeremiah Jermaine Jesse Joel Jonah Jordan Jose Josh Josiah Julian Justin Kaden Kareem Keegan Keith Kendrick Kenny Kevin Khalil Kobe Kyle Lamar Landon Leo Levi Liam Logan Lucas Luis Luke Malachi Malik Marco Marcus Mason Mateo Max Micah Miles Nasir Nate Nico Noah Omar Oscar Owen Parker Peyton Preston Quentin Rashad Reggie Ricky Roman Ronnie Ryan Samir Sean Sebastian Silas Simon Spencer Tariq Terrance Theo Tobias Travis Trevor Tristan Tyrell Tyson Victor Vince Warren Wesley Will Xavier Zach Zaire Zion".split(" ");
const FNF="Aaliyah Alana Alexis Alyssa Amara Amber Angel Ariana Asia Autumn Ava Bianca Brianna Brooke Caitlin Camille Carmen Chloe Ciara Daniela Deja Destiny Diana Ebony Elena Emma Erica Faith Gabby Grace Hailey Hannah Imani Isabel Jada Jasmine Jenna Jordan Kayla Keisha Kiara Lauren Layla Leah Lena Lucia Maya Megan Mia Monique Morgan Naomi Natalie Nia Olivia Paige Raven Reagan Riley Sabrina Sasha Sienna Simone Skylar Sofia Sydney Tamia Taylor Tessa Tiana Valeria Vanessa Zoe".split(" ");
const LN="Adams Alexander Allen Alvarez Anderson Archer Armstrong Bailey Baker Banks Barnes Beck Bell Bennett Bishop Black Blackwell Boone Bowman Boyd Bradley Brooks Brown Bryant Burke Burton Butler Byrd Campbell Carr Carter Castillo Chambers Chandler Chavez Clark Cole Coleman Collins Cooper Cross Cruz Curtis Daniels Davis Dawson Delgado Diaz Dixon Douglas Drake Duncan Dunn Edwards Ellis Evans Ferguson Fields Fisher Flores Foster Fox Franklin Frazier Garcia Gardner Gibson Gomez Gonzalez Gordon Graham Grant Graves Gray Green Griffin Hall Hamilton Hardy Harper Harris Harrison Hawkins Hayes Henderson Henry Hernandez Hicks Hill Holland Holmes Hopkins Howard Hudson Hughes Hunt Jackson Jefferson Jenkins Jennings Johnson Jones Jordan Keller Kelly Kennedy King Knight Lawson Lee Lewis Little Lopez Mack Marshall Martin Martinez Mason Matthews Mccoy Mcdaniel Mendoza Miles Miller Mills Mitchell Monroe Montgomery Moore Morales Morgan Morris Moss Murphy Murray Myers Nash Neal Nelson Newton Nguyen Norris Oliver Ortiz Owens Palmer Parker Patel Patterson Payne Perez Perkins Perry Peters Phillips Pierce Porter Powell Price Ramirez Ramos Reed Reeves Reyes Reynolds Rice Richardson Rios Rivera Roberts Robinson Rodriguez Rogers Romero Ross Russell Salazar Sanchez Sanders Santos Schultz Scott Shaw Shelton Silva Simmons Simpson Singh Smith Spencer Stephens Stewart Stone Sutton Taylor Terry Thomas Thompson Torres Townsend Tucker Turner Tyler Vargas Vasquez Vaughn Wade Walker Wallace Walters Ward Warren Washington Watkins Watson Weaver Webb Wells West Wheeler White Wilkins Williams Willis Wilson Wood Woods Wright Wyatt Young Zimmerman".split(" ");
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),clone=o=>JSON.parse(JSON.stringify(o)),sum=a=>a.reduce((x,y)=>x+y,0),isObj=o=>o&&typeof o==="object"&&!Array.isArray(o);
function RNG(seed){let a=seed>>>0;const r=()=>{a=a+0x6D2B79F5>>>0;let t=Math.imul(a^a>>>15,a|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
 return{r,int:(l,h)=>l+Math.floor(r()*(h-l+1)),pick:a=>a[Math.floor(r()*a.length)],wt(items,w){let x=r()*sum(w);for(let i=0;i<items.length;i++)if((x-=w[i])<0)return items[i];return items[items.length-1]},g:()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.283185*r())}}
const newSeed=()=>Math.floor(Math.random()*4294967296);

// ---------- ratings
const curSum=p=>sum(SK.map(s=>p.attributes[s][0])),capSum=p=>sum(SK.map(s=>p.attributes[s][1]));
const ovr=p=>Math.round(16+curSum(p)/2);
// How much each skill matters by role (guard, wing, big), blended for the positions in between.
// A player's rating is half his plain skill average and half this position-weighted value.
const ROLE={G:{LAY:1.1,DNK:.4,INS:.4,MID:1.2,TPT:1.5,FTS:.8,DRB:1.5,PAS:1.4,ORE:.4,DRE:.7,STL:1.4,BLK:.3},F:{LAY:1.2,DNK:.9,INS:1,MID:1.2,TPT:1.1,FTS:.8,DRB:.9,PAS:.8,ORE:.9,DRE:1.1,STL:1,BLK:.8},B:{LAY:1.1,DNK:1.1,INS:1.6,MID:.7,TPT:.4,FTS:.7,DRB:.3,PAS:.6,ORE:1.5,DRE:1.6,STL:.5,BLK:1.7}};
const RW=Array.from({length:9},(_,p)=>{const x=p/8,v=SK.map(s=>x<=.5?ROLE.G[s]*(1-2*x)+ROLE.F[s]*2*x:ROLE.F[s]*(2-2*x)+ROLE.B[s]*(2*x-1)),t=v.reduce((a,b)=>a+b,0);return v.map(z=>z/t)});
const roleV=(v,pos)=>{const w=RW[pos]||RW[4];let t=0,a=0;for(let i=0;i<12;i++){t+=w[i]*v[i]*v[i];a+=v[i]}return(Math.sqrt(t)+a/12)/2};
const roleR=(p,pos=p.pos)=>roleV(SK.map(s=>p.attributes[s][0]),pos);
const LV0=3.27,LV1=1.14,lvR=l=>LV0+(l-1)*LV1,lvOf=p=>clamp(Math.round((roleR(p)-LV0)/LV1)+1,1,10);
function sumFor(w,pos,target){let best=12,bd=99;for(let a=12,b=240;a<=b;){const m=a+b>>1,r=roleV(scaleTo(w,m),pos),d=Math.abs(r-target);if(d<bd){bd=d;best=m}if(r<target)a=m+1;else b=m-1}return best}
const potSum=pot=>28+pot*14;                             // 10 half-stars = 168 points
function scaleTo(w,total,lo=1,hi=20){                    // spread `total` points in proportion to w within lo..hi
 const n=w.length;lo=Array.isArray(lo)?lo:w.map(()=>lo);total=clamp(Math.round(total),sum(lo),hi*n);
 let a=0,b=1e4;const f=k=>w.map((x,i)=>clamp(x*k,lo[i],hi));
 for(let i=0;i<60;i++){const m=(a+b)/2;sum(f(m))<total?a=m:b=m}
 const v=f(b),o=v.map(Math.floor);let d=total-sum(o);
 const idx=v.map((x,i)=>i).sort((x,y)=>(v[y]-o[y])-(v[x]-o[x]));
 for(let k=0;d>0&&k<n*30;k++){const i=idx[k%n];if(o[i]<hi){o[i]++;d--}}return o}
function setSum(p,total){const v=scaleTo(SK.map(s=>Math.max(.5,p.attributes[s][0])),total);
 SK.forEach((s,i)=>{const a=p.attributes[s];a[0]=v[i];a[1]=Math.max(a[1],v[i])});bumpPot(p)}
const setLevel=(p,l)=>setSum(p,sumFor(SK.map(s=>Math.max(.5,p.attributes[s][0])),p.pos,lvR(l)));
function bumpPot(p){while(p.pot<10&&potSum(p.pot)<curSum(p))p.pot++}
function setPot(p,pot){p.pot=clamp(pot,1,10);const lo=SK.map(s=>p.attributes[s][0]);
 const v=scaleTo(SK.map(s=>Math.max(.5,p.attributes[s][1])),Math.max(sum(lo),potSum(p.pot)),lo);SK.forEach((s,i)=>p.attributes[s][1]=v[i])}

// ---------- league helpers
let L=null;
const poolOf=k=>k==="FA"?L.freeAgents:k==="DC"?L.draftClass:(L.teams.find(t=>t.id===k)||{roster:[]}).roster;
const allPlayers=()=>[...L.teams.flatMap(t=>t.roster),...(L.freeAgents||[]),...(L.draftClass||[])];
const tname=t=>[t.city,t.name].filter(Boolean).join(" ")||t.shortName||"Unnamed team";
const SLOTS=[0,2,4,6,8],PERM=(()=>{const o=[];const f=(a,r)=>r.length?r.forEach((x,i)=>f([...a,x],r.filter((_,j)=>j!==i))):o.push(a);f([],[0,1,2,3,4]);return o})();
const slotV=(p,q)=>roleR(p,q)-.25*Math.max(0,Math.abs(p.pos-q)-1);
// Best way to arrange five players into PG, SG, SF, PF, C
function arrange(five){const n=five.length,m=five.map(p=>SLOTS.map(q=>slotV(p,q)));if(n<5)return{v:n?five.reduce((a,p)=>a+roleR(p),0)*5/n:0,order:five};let b=-1,bp=PERM[0];for(const pm of PERM){let t=0;for(let k=0;k<5;k++)t+=m[pm[k]][k];if(t>b){b=t;bp=pm}}return{v:b,order:bp.map(i=>five[i])}}
function bestFive(r){const left=[...r],o=[];for(const q of [8,0,6,2,4]){let b=null,bv=-99;for(const p of left){const v=slotV(p,q)-.12*Math.max(0,Math.abs(p.pos-q)-1);if(v>bv){bv=v;b=p}}if(b){o.push(b);left.splice(left.indexOf(b),1)}}return arrange(o).order}
// Team strength: the five starters, plus three bench players at 40% weight
function strength(r,ids){if(!r.length)return 0;let f=ids?ids.map(i=>r.find(p=>p.id===i)).filter(Boolean):[];if(f.length<Math.min(5,r.length))f=bestFive(r);const b=r.filter(p=>!f.includes(p)).map(p=>roleR(p)).sort((x,y)=>y-x).slice(0,3);
 return 16+6*(sum(f.map(p=>roleR(p)))+.4*sum(b))/(f.length+.4*b.length)}
function groupAvg(r,g){if(!r.length)return 0;const v=[...r].sort((a,b)=>curSum(b)-curSum(a)).slice(0,10);return sum(v.map(p=>sum(GR[g].map(s=>p.attributes[s][0]))/GR[g].length))/v.length}
function leagueRef(ex){const s=L.teams.filter(t=>t.id!==ex&&t.roster.length).map(t=>strength(t.roster,t.startingLineup));
 if(!s.length)return{lo:38,mid:60,hi:90,all:[]};const lo=Math.min(...s),hi=Math.max(...s);return{lo:Math.max(20,lo-4),mid:sum(s)/s.length,hi:Math.min(134,hi+4),all:s}}
const domToStr=(d,R)=>d<50?R.lo+(R.mid-R.lo)*d/50:R.mid+(R.hi-R.mid)*(d-50)/50;
const strToDom=(s,R)=>Math.round(clamp(s<R.mid?50*(s-R.lo)/(R.mid-R.lo||1):50+50*(s-R.mid)/(R.hi-R.mid||1),0,100));
const rankOf=(s,R)=>1+R.all.filter(x=>x>s+.01).length;
function hash(a,b){let h=Math.imul(a+7,73856093)^Math.imul(b+3,19349663);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
// Shift a roster to a strength target; edges (points per group) decide where the strength comes from.
function fitTeam(r,edges,target,ids){if(!r.length)return;const E={};for(const g in GR)GR[g].forEach(s=>E[s]=(edges&&edges[g])||0);
 const base=r.map(p=>clone(p.attributes));
 // Scale skills in proportion. Adding or subtracting a flat amount left weak teams with stars that were far too good at one thing.
 const app=sh=>{const f=Math.exp(sh);r.forEach((p,i)=>SK.forEach((s,j)=>{const [c,m]=base[i][s],x=Math.max(.6,c+E[s]),v=clamp(Math.floor((f<1?x*f:x+(f-1)*2.9*Math.sqrt(x))+hash(i,j)*.999),1,20);p.attributes[s]=[v,clamp(Math.max(v,Math.round(f<1?m*f:m+v-c)),1,20)]}))};
 let a=-3.2,b=3.2;for(let k=0;k<30;k++){const m=(a+b)/2;app(m);strength(r,ids)<target?a=m:b=m}
 app(a);const da=Math.abs(strength(r,ids)-target);if(!Object.values(E).some(Boolean)&&Math.abs(a)<.004){r.forEach((p,i)=>p.attributes=clone(base[i]));return}app(b);if(da<Math.abs(strength(r,ids)-target))app(a);r.forEach(bumpPot)}
// Moves one group of skills, such as Rebounding, to a new team average and leaves the rest alone
function fitGroup(r,g,target){if(!r.length||Math.abs(groupAvg(r,g)-target)<.05)return;const S=GR[g],base=r.map(p=>clone(p.attributes));
 const app=sh=>{const f=Math.exp(sh);r.forEach((p,i)=>S.forEach((s,j)=>{const [c,m]=base[i][s],x=Math.max(.6,c),v=clamp(Math.floor((f<1?x*f:x+(f-1)*2.9*Math.sqrt(x))+hash(i,j)*.999),1,20);p.attributes[s]=[v,clamp(Math.max(v,Math.round(f<1?m*f:m+v-c)),1,20)]}))};
 let a=-3.6,b=3.6;for(let k=0;k<30;k++){const m=(a+b)/2;app(m);groupAvg(r,g)<target?a=m:b=m}
 app(a);const da=Math.abs(groupAvg(r,g)-target);app(b);if(da<Math.abs(groupAvg(r,g)-target))app(a);r.forEach(bumpPot)}
function fixLineup(t,auto){const ids=new Set(t.roster.map(p=>p.id));let s=auto?[]:(t.startingLineup||[]).filter(i=>ids.has(i));
 if(s.length<5||auto){const left=t.roster.filter(p=>!s.includes(p.id));
  if(auto)s=bestFive(t.roster).map(p=>p.id);
  else{left.sort((a,b)=>roleR(b)-roleR(a));while(s.length<5&&left.length)s.push(left.shift().id)}}
 t.startingLineup=s.slice(0,5);
 if(auto){const st=t.startingLineup;t.roster.sort((a,b)=>{const i=st.indexOf(a.id),j=st.indexOf(b.id);return i>=0||j>=0?(i<0?9:i)-(j<0?9:j):curSum(b)-curSum(a)})}}
function nextPid(){let m=L.meta.uPID||0;if(!nextPid.ok){for(const p of allPlayers())m=Math.max(m,p.id);for(const t of L.teams)for(const s of (t.frontOffice&&t.frontOffice.staff)||[])m=Math.max(m,s.id);nextPid.ok=true}return L.meta.uPID=m+1}
function nextTid(){return L.meta.uTID=Math.max(L.meta.uTID||0,...L.teams.map(t=>t.id),0)+1}
function zero(v){return Array.isArray(v)?[]:isObj(v)?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,zero(x)])):typeof v==="number"?0:typeof v==="string"?"":typeof v==="boolean"?false:null}
function conform(t,s){if(!isObj(s))return clone(t);const o={};for(const k in s)o[k]=k in t?(isObj(t[k])&&isObj(s[k])?conform(t[k],s[k]):clone(t[k])):zero(s[k]);return o}
let CTX=null;
function buildCtx(){const all=allPlayers();const cnt=f=>{const m={};all.forEach(p=>{const k=f(p);m[k]=(m[k]||0)+1});return m};
 const phys=all.filter(p=>PH.some(s=>p.attributes[s]&&p.attributes[s][0]>1)).length;const med=a=>a.length?[...a].sort((x,y)=>x-y)[a.length>>1]:0;
 const tend={};if(all.length)for(const k in TEND)tend[k]=clamp(sum(all.map(p=>(p.tendencies&&p.tendencies[k])||0))/all.length,-4,4);CTX={tend,n:all.length,skin:cnt(p=>p.appearance.skinC),hairC:cnt(p=>p.appearance.hairC),hair:[...new Set(all.map(p=>p.appearance.hair))].filter(h=>/^\d{4}$/.test(h)).sort(),
  physOn:!all.length||phys/all.length>.1,noYrs:all.every(p=>!p.yrs),contracts:all.some(p=>p.contract&&(p.contract.yrs||p.contract.sal)),
  ages:all.length?[Math.min(...all.map(p=>p.age)),Math.max(...all.map(p=>p.age))]:[18,22],size:med(L.teams.map(t=>t.roster.length).filter(Boolean))||12,
  donors:all.filter(p=>p.accessories&&p.accessories.length),locs:all.filter(p=>p.loc&&(p.loc.x||p.loc.y)).map(p=>[p.ctry,p.loc.x,p.loc.y]),
  sample:all[0]||L.commissioner||null,all,league:all.length?all[0].league:(L.leagueType||0)};
 if(!CTX.hair.length)CTX.hair=Array.from({length:30},(_,i)=>String(i).padStart(4,"0"))}

// ---------- generation
function defaultGen(){const w=(keys,m)=>{const t=sum(keys.map(k=>m[k]||0));return Object.fromEntries(keys.map(k=>[k,t?Math.round(100*(m[k]||0)/t):Math.round(100/keys.length)]))};
 return{size:CTX.size,mode:"add",ageMin:CTX.ages[0],ageMax:CTX.ages[1],src:"skill",lvMin:3,lvMax:7,dom:50,edges:{},skin:w(SKIN,CTX.skin),hairC:w(HAIRC.map(h=>h[0]),CTX.hairC),natural:true,hair:"",beard:10,ht:0,htMin:0,htMax:0,pot:"auto",gear:"league",phys:CTX.physOn,badges:true,gender:(L.meta&&L.meta.gender)===1?1:0,seed:newSeed(),names:"",tier:true}}
// Keeps a height inside the chosen range. Anyone outside is placed by position, so guards stay shorter than centers
function htIn(h,a,b,pos,z){if(!a&&!b)return h;let lo=a||b-4,hi=b||a+4;if(lo>hi)[lo,hi]=[hi,lo];if((!a||h>=lo)&&(!b||h<=hi))return h;return clamp(Math.round(lo+clamp(pos/8*.8+.1+z*.12,0,1)*(hi-lo)),60,95)}
function hairPool(txt){const o=[];(txt||"").split(/[,\s]+/).forEach(x=>{const m=x.match(/^(\d{1,4})(?:-(\d{1,4}))?$/);if(m)for(let i=+m[1];i<=Math.min(+(m[2]||m[1]),999);i++)o.push(String(i).padStart(4,"0"))});return o.length?o:CTX.hair}
function rollLook(R,g){const keys=Object.keys(g.skin),skin=sum(keys.map(k=>+g.skin[k]))?R.wt(keys,keys.map(k=>+g.skin[k])):R.pick(SKIN);
 let hk=Object.keys(g.hairC).filter(k=>+g.hairC[k]>0);const dark=["7A444A","5E3643","472D3C"].includes(skin);
 if(g.natural&&dark){const n=hk.filter(k=>k==="141020"||k==="262539");if(n.length)hk=n}
 const hc=hk.length?R.wt(hk,hk.map(k=>+g.hairC[k])):"141020";
 return{skinC:skin,eyeC:dark?R.pick(["141020","262539","472D3C"]):R.pick(EYES),unibrow:false,browC:hc,hair:R.pick(hairPool(g.hair)),hairC:hc,fHair:g.gender!==1&&R.r()*100<g.beard?String(R.pick([1,2,3,5,15,16,17,18])).padStart(4,"0"):"0000",fHairC:hc}}
function setSkin(p,c){const o=p.appearance.skinC;p.appearance.skinC=c;(p.accessories||[]).forEach(a=>{for(const k in a)if(/^[LR]_/.test(k)&&(a[k]===o||a[k]==="SKIN"))a[k]=c})}
function rollTend(R,p){const m=curSum(p)/12;for(const k in p.tendencies)if(TEND[k])p.tendencies[k]=clamp(Math.round((CTX.tend[k]||0)+(p.attributes[TEND[k]][0]-m)*.4+R.g()*1.5),-5,5)}
function rollBadges(R,p,n){const ks=Object.keys(BADGE),o=[];n=Math.min(n,ks.length);while(o.length<n){const b=R.wt(ks,ks.map(k=>o.includes(k)?0:Math.pow(p.attributes[BADGEA[k]][0],3)));o.push(b)}p.skills=o.map(id=>({id,xp:0,level:1,equipped:true}))}
function posList(n){const o=[0,2,4,6,8,1,3,5,7,8,0,2,4,6,5];return Array.from({length:n},(_,i)=>o[i%o.length])}
// Keeps generated players about as well-rounded as the league's own; 1 made them far too specialized
const FLAT=.9;
function makePlayer(R,g,o={}){const p=conform(TPL.player,CTX.sample);p.accessories=clone(TPL.player.accessories);p.suits=clone(TPL.player.suits);p.minutes=[0,0,0,0,0,0];
 const pos=o.pos??R.int(0,8);p.pos=pos;p.league=CTX.league;p.gender=g.gender;p.regressionAge=32;
 p.fn=o.fn??R.pick(g.gender===1?FNF:FNM);p.ln=o.ln??R.pick(LN);p.age=o.age??R.int(Math.min(g.ageMin,g.ageMax),Math.max(g.ageMin,g.ageMax));
 const hz=R.g();p.ht=o.ht??htIn(clamp(Math.round([73,75,76,77,78,79,81,82,83][pos]+hz*1.3+(+g.ht||0)-(g.gender===1?5:0)),60,95),+g.htMin,+g.htMax,pos,hz);p.wt=o.wt??Math.round((p.ht-60)*8.2+60+pos*3+R.g()*9);
 const loc=CTX.locs.length?R.pick(CTX.locs):["US",3508,-10665];p.ctry=loc[0];p.loc={x:loc[1],y:loc[2]};
 p.yrs=CTX.noYrs?0:L.leagueType===1?clamp(p.age-18,0,3):Math.max(0,p.age-20);
 const ar=Object.keys(ARC).filter(k=>pos>=ARC[k][2][0]&&pos<=ARC[k][2][1]);p.pri=+(o.arc??R.pick(ar));p.sec=+R.pick(ar.filter(k=>+k!==p.pri));
 const lv=o.level??R.int(Math.min(g.lvMin,g.lvMax),Math.max(g.lvMin,g.lvMax));
 const w=SK.map(s=>{let x=1;ARC[p.pri][1].split(" ").forEach((a,i)=>a===s&&(x+=1.1-i*.15));ARC[p.sec][1].split(" ").forEach((a,i)=>a===s&&(x+=.5-i*.08));if(pos<3&&(s==="BLK"||s==="ORE"||s==="INS"))x*=.6;if(pos>5&&(s==="DRB"||s==="TPT"))x*=.65;if(s==="DNK")x*=.8;return Math.pow(x*(.8+R.r()*.4),FLAT)});
 const v=scaleTo(w,sumFor(w,pos,lvR(lv)+(lv>1&&lv<10?(R.r()-.5)*.9:0)));SK.forEach((s,i)=>p.attributes[s]=[v[i],v[i]]);
 const f=pos<3?[15,8,15]:pos<6?[12,12,14]:[9,16,13];PH.forEach((s,i)=>{const x=g.phys?clamp(f[i]+Math.round(R.g()*2+(lv-5)*.5),1,20):1;p.attributes[s]=[x,x]});
 p.pot=1;bumpPot(p);const grow=p.age<=18?R.int(0,4):p.age<=21?R.int(0,3):p.age<=25?R.int(0,2):0;
 setPot(p,o.pot??(g.pot==="auto"?p.pot+grow:Math.max(p.pot,+g.pot)));if(o.pot)bumpPot(p);
 p.appearance=Object.assign({},p.appearance,rollLook(R,g));if(o.skin)p.appearance.skinC=o.skin;
 const d=g.gear==="league"&&CTX.donors.length?R.pick(CTX.donors):null;
 if(d){p.accessories=clone(d.accessories);p.accessories.forEach(a=>{for(const k in a)if(/^[LR]_/.test(k)&&a[k]===d.appearance.skinC)a[k]=p.appearance.skinC})}
 else p.accessories.forEach(a=>{for(const k in a)if(a[k]==="SKIN")a[k]=p.appearance.skinC});
 rollTend(R,p);p.skills=[];if(g.badges){let n=0;for(let i=0;i<3;i++)if(R.r()<lv*.075)n++;rollBadges(R,p,n)}
 p.num=o.num??-1;return p}
function parseLine(line){const parts=line.split(/[,\t]+/).map(x=>x.trim()).filter(Boolean);if(!parts.length)return null;const o={},nm=parts[0].replace(/^#?\d+\s+/,"").split(/\s+/);const j=parts[0].match(/^#?(\d{1,2})\s+/);if(j)o.num=+j[1];
 o.fn=nm.length>1?nm[0]:"";o.ln=nm.length>1?nm.slice(1).join(" "):nm[0];
 for(const t of parts.slice(1)){let m;const P=POS.indexOf(t.toUpperCase());if(P>=0)o.pos=P;else if(m=t.match(/^#(\d{1,2})$/))o.num=+m[1];else if(m=t.match(/^(\d)\s*['’-]\s*(\d{1,2})?/))o.ht=+m[1]*12+ +(m[2]||0);else if(m=t.match(/^(\d{2,3})\s*lbs?$/i))o.wt=+m[1];else if(m=t.match(/^([\d.]+)\s*\*$/))o.pot=clamp(Math.round(m[1]*2),1,10);else if(m=t.match(/^(?:age\s*)?(\d{1,2})$/i)){const n=+m[1];if(n>10||/age/i.test(t))o.age=n;else if(n>0)o.level=n}}
 return o}
function makeRoster(g,n){const R=RNG(g.seed),lines=(g.names||"").split("\n").map(parseLine).filter(Boolean);n=Math.max(n,lines.length);const ps=posList(n),out=[],used=new Set();
 const A=Math.min(g.lvMin,g.lvMax),B=Math.max(g.lvMin,g.lvMax);
 for(let i=0;i<n;i++){const l=lines[i]||{};let p,k=0;const sub=RNG(Math.floor(R.r()*4294967296)+((g.bump&&g.bump[i])||0)*7919);
  const o={...l,pos:l.pos??ps[i]};if(g.src==="dom"&&l.level==null)o.level=clamp(7-Math.floor(i/3)+sub.int(0,1),2,8);
  do p=makePlayer(sub,g,o);while(!l.ln&&used.has(p.fn+p.ln)&&k++<9);used.add(p.fn+p.ln);out.push(p)}
 return out}
function numberUp(r,players){const used=new Set(r.filter(p=>!players.includes(p)).map(p=>p.num));for(const p of players)if(p.num>=0&&!used.has(p.num))used.add(p.num);else p.num=-1;let n=0;for(const p of players)if(p.num<0){while(used.has(n))n++;p.num=n;used.add(n)}}
function place(p,k){const tid=typeof k==="number"?k:0;p.tid=tid;p.status=k==="FA"?5:0;if(p.contract){if(CTX.contracts&&!p.contract.yrs&&typeof k==="number"){const s=curSum(p),d=CTX.all.filter(q=>q.tid&&q.contract&&q.contract.yrs).sort((a,b)=>Math.abs(curSum(a)-s)-Math.abs(curSum(b)-s))[0];if(d)p.contract=clone(d.contract)}p.contract.tid=tid;if(p.contract.pid)p.contract.pid=p.id}}
function addPlayers(k,arr){const r=poolOf(k);for(const p of arr){p.id=nextPid();place(p,k);r.push(p)}
 if(typeof k==="number"){numberUp(r,arr);const t=L.teams.find(t=>t.id===k);fixLineup(t,t.roster.length===arr.length)}else arr.forEach(p=>p.num=Math.max(0,p.num))}
function removeFrom(k,ids){const r=poolOf(k),out=r.filter(p=>ids.has(p.id)),keep=r.filter(p=>!ids.has(p.id));r.splice(0,r.length,...keep);if(typeof k==="number")fixLineup(L.teams.find(t=>t.id===k));return out}
function movePlayers(from,ids,to){const m=removeFrom(from,ids);m.forEach(p=>place(p,to));poolOf(to).push(...m);if(typeof to==="number"){numberUp(poolOf(to),m);fixLineup(L.teams.find(t=>t.id===to))}}
function makeTeam(o){const R=RNG(newSeed()),t=conform(TPL.team,L.teams[0]),T=TPL.team;t.id=nextTid();
 for(const k of ["uniforms"])t[k]=clone(T[k]);t.frontOffice.facilities=clone(T.frontOffice.facilities);t.frontOffice.staff=clone(T.frontOffice.staff);t.frontOffice.announcers=clone(T.frontOffice.announcers);
 t.quickDefense=clone(T.quickDefense);if(L.teams[0])t.history=conform(T.history,L.teams[0].history);
 Object.assign(t,{city:o.city||"",name:o.name||"",shortName:o.shortName||(o.city||o.name||"TM").replace(/[^a-z0-9]/gi,"").slice(0,3),arenaName:o.arenaName||((o.city||o.name)+" Arena"),logoURL:o.logoURL||"",logoSize:o.logoURL?256:0,division:o.division??0,teamColors:o.colors.map(c=>c.replace("#","").toUpperCase())});
 t.shortName=t.shortName.toUpperCase();const near=L.teams.find(x=>x.id===+o.locFrom)||L.teams.find(x=>x.city&&x.city===t.city)||L.teams[0];t.location=near?clone(near.location):{x:3508,y:-10665};
 t.tier=o.tier??2;t.frontOffice.facilities.forEach(f=>f.tier=clamp(t.tier+R.int(0,1),1,4));
 [...t.frontOffice.staff,...t.frontOffice.announcers].forEach(s=>{s.tid=t.id;s.league=L.teams[0]?.frontOffice?.staff?.[0]?.league??CTX.league;if(s.id)s.id=nextPid();s.fn=R.pick(s.gender?FNF:FNM);s.ln=R.pick(LN);s.age=R.int(35,66)});
 const co=coachOf(t);if(co)freshCoach(R,co);
 L.teams.push(t);L.meta.teams=L.teams.length;return t}
function deleteTeam(id,release){const t=L.teams.find(t=>t.id===id);if(release){const m=t.roster.splice(0);m.forEach(p=>place(p,"FA"));L.freeAgents.push(...m)}L.teams=L.teams.filter(x=>x!==t);L.meta.teams=L.teams.length}
function mergeTeams(o){let n=0;for(const s of o.teams||[]){const t=clone(s);t.id=nextTid();if(!(t.division>=0&&t.division<(L.divisions||[]).length))t.division=0;const map={};t.roster.forEach(p=>{const old=p.id;p.id=map[old]=nextPid();p.tid=t.id;p.league=CTX.league;if(p.contract)p.contract.tid=t.id});
  t.startingLineup=(t.startingLineup||[]).map(i=>map[i]).filter(Boolean);(t.retiredNumbers||[]).length&&(t.retiredNumbers=[]);if(t.draftPicks)t.draftPicks=[];if(t.headToHeads)t.headToHeads=[];
  for(const x of [...(t.frontOffice?.staff||[]),...(t.frontOffice?.announcers||[])]){x.tid=t.id;if(x.id)x.id=nextPid()}fixLineup(t);L.teams.push(t);n++}
 L.meta.teams=L.teams.length;return n}
let LOCKED={},BOM=false;
function loadText(txt){BOM=txt.charCodeAt(0)===0xFEFF;const o=JSON.parse(BOM?txt.slice(1):txt);if(!o||!Array.isArray(o.teams)||!o.meta)throw Error("not a league");for(const k of ["freeAgents","draftClass"])if(!Array.isArray(o[k]))o[k]=[];
 L=o;LOCKED={};LOCK.forEach(k=>{if(k in o)LOCKED[k]=JSON.stringify(o[k])});nextPid.ok=false;buildCtx()}
// The League page is the only place that may change a protected setting
function allow(k){LOCKED[k]=JSON.stringify(L[k])}
function exportText(){for(const k in LOCKED)if(JSON.stringify(L[k])!==LOCKED[k])L[k]=JSON.parse(LOCKED[k]);
 L.teams.forEach(t=>{t.roster.forEach(p=>p.tid=t.id);fixLineup(t)});return(BOM?"\uFEFF":"")+JSON.stringify(L)}
function problems(){const o=[],seen=new Set();for(const p of allPlayers()){if(seen.has(p.id))o.push("Two players share ID "+p.id);seen.add(p.id)}
 for(const t of L.teams){const n=t.roster.length;if(n<5)o.push(`${tname(t)} has only ${n} player${n===1?"":"s"}; a team needs at least 5.`);const m={};t.roster.forEach(p=>m[p.num]=(m[p.num]||0)+1);const d=Object.keys(m).filter(k=>m[k]>1);if(d.length)o.push(`${tname(t)} has more than one #${d.join(", #")}.`)}return o}
/* watermark: coe90210 x claudeopus5.6 */
