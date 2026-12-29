const arena=document.querySelector("#arena");
const hitsEl=document.querySelector("#hits"),missesEl=document.querySelector("#misses"),accEl=document.querySelector("#accuracy");
const timerEl=document.querySelector("#timer"),overlay=document.querySelector("#overlay");
let hits=0,misses=0,seconds=30,active=false,clock=null,spawn=null;
function update(){hitsEl.textContent=hits;missesEl.textContent=misses;const total=hits+misses;accEl.textContent=(total?Math.round(hits/total*100):0)+"%";}
function clearTarget(){arena.querySelectorAll(".target").forEach(t=>t.remove());}
function spawnTarget(){clearTarget();const t=document.createElement("button");t.className="target";t.setAttribute("aria-label","Tap target");const maxX=Math.max(0,arena.clientWidth-48),maxY=Math.max(0,arena.clientHeight-48);t.style.left=Math.floor(Math.random()*maxX)+"px";t.style.top=Math.floor(Math.random()*maxY)+"px";t.addEventListener("click",e=>{e.stopPropagation();if(!active)return;hits++;update();spawnTarget();});arena.appendChild(t);}
function stop(){active=false;clearInterval(clock);clearInterval(spawn);clearTarget();overlay.style.display="grid";overlay.textContent=`Session complete — ${hits} hits, ${misses} misses. Press START to play again.`;}
function start(){if(active)return;hits=0;misses=0;seconds=30;update();active=true;overlay.style.display="none";timerEl.textContent="Time: 30s";spawnTarget();clock=setInterval(()=>{seconds--;timerEl.textContent=`Time: ${seconds}s`;if(seconds<=0)stop();},1000);spawn=setInterval(spawnTarget,1200);}
arena.addEventListener("click",e=>{if(active && !e.target.classList.contains("target")){misses++;update();}});
document.querySelector("#start").addEventListener("click",start);
document.querySelector("#reset").addEventListener("click",()=>{if(active)stop();hits=0;misses=0;seconds=30;update();timerEl.textContent="Time: 30s";overlay.textContent="Press START to practice";overlay.style.display="grid";});
const sliders=[["general","generalVal"],["red","redVal"],["scope","scopeVal"]];
sliders.forEach(([id,out])=>document.getElementById(id).addEventListener("input",e=>document.getElementById(out).textContent=e.target.value));
document.querySelector("#save").addEventListener("click",()=>{const settings={};sliders.forEach(([id])=>settings[id]=document.getElementById(id).value);localStorage.setItem("ffAimTrainerNotes",JSON.stringify(settings));document.querySelector("#message").textContent="Sensitivity notes saved on this device.";});
try{const saved=JSON.parse(localStorage.getItem("ffAimTrainerNotes")||"null");if(saved)sliders.forEach(([id,out])=>{if(saved[id]!=null){document.getElementById(id).value=saved[id];document.getElementById(out).textContent=saved[id];}});}catch{}
update();