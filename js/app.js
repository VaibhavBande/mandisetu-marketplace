const ix=x=>M.findIndex(y=>y.m==x.m&&y.c==x.c);
const esc=MSCalc.esc,K=()=>{try{return sessionStorage.getItem("gk")||""}catch(e){return ""}};
let L="en",crop="Wheat",st="All",qty=20,tab=document.body.dataset.page,costs={tr:120,hd:25,cm:2},say="";
const S=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let pools=S("pools",[{id:1,crop:"Wheat",fpo:"Malwa Kisan FPO",target:200,have:120,min:2700},{id:2,crop:"Soybean",fpo:"Ujjain Producers FPO",target:150,have:60,min:4550}]),orders=S("orders",[]);
const t=k=>T[L][k],$=i=>document.getElementById(i),cn=c=>L=="hi"&&HN[c]?HN[c]:c,inr=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const tag=(c,k)=>`<span class="tag ${c}">${t(k)}</span>`;

const rows=()=>MSCalc.rank(M.filter(x=>x.c==crop&&(st=="All"||x.s==st)),costs);
function home(){const r=rows(),mx=Math.max(...r.map(x=>x.p)),b=r[0];
say=`${cn(crop)}. ${b.m}: ${Math.round(b.n)} rupees per quintal after costs. ${qty} quintal, about ${Math.round(b.n*qty)} rupees. ${L=="hi"?"यह अनुमान है, गारंटी नहीं।":"This is an estimate, not a guarantee."}`;
const cost=(k,l)=>`<label>${t(l)}<input type="number" value="${costs[k]}" data-do="cost" data-a="${k}"></label>`;
return `<div class="card"><h2>${t("s1")}</h2><div class="crops">${Object.keys(E).map(c=>`<button class="${c==crop?"on":""}" aria-pressed="${c==crop}" data-do="crop" data-a="${c}"><span aria-hidden="true">${E[c]}</span>${cn(c)}</button>`).join("")}</div></div>
<div class="card"><h2>${t("s2")}</h2><div class="qty"><button data-do="qtyDown" aria-label="−5">−</button><b>${qty}</b><button data-do="qtyUp" aria-label="+5">+</button></div>
<label>${t("loc")} <select data-do="state">${["All",...new Set(M.filter(x=>x.c==crop).map(x=>x.s))].map(s=>`<option ${s==st?"selected":""}>${s}</option>`).join("")}</select></label><details style="margin-top:10px"><summary>${t("cost")}</summary><div class="row" style="margin-top:8px">${cost("tr","tr")}${cost("hd","hd")}${cost("cm","cm")}</div></details></div>
<h2>${t("res")}</h2>`+r.map((x,i)=>`<div class="card rise ${i?"":"best"}" style="--i:${i}"><div style="display:flex;justify-content:space-between;align-items:center"><b><span class="rk">${i+1}</span>${x.m} (${x.s})</b>${i?"":`<span class="tag e">${t("best")}</span>`}</div>
<div class="track">🏡<i aria-hidden="true"><b>🚚</b></i>🏪<small>${x.d} ${t("km")}</small></div>
<div class="g3"><div><small>${t("mp")}</small><b>${inr(x.p)}</b></div><div><small>${t("cs")}</small><b>−${inr(x.p-x.n)}</b></div><div><small>${t("get")}</small><b class="big" data-n="${Math.round(x.n)}">₹0</b></div></div>
<div class="meter" style="--w:${x.n/mx*100}%"><i></i></div>
<small>${t("tot")} ${qty} q ≈ <b data-n="${Math.round(x.n*qty)}">₹0</b> ${tag("e","est")}${tag("v","ver")}<br>${x.g} · ${x.u} · ${x.date}</small>
<div style="margin-top:8px"><button class="${i?"":"go"}" data-do="sell" data-a="${esc(x.m)}">🤝 ${t("sell")}</button> <button class="alt" data-do="brk" data-a="${ix(x)}">🔎 ${L=="hi"?"हिसाब देखें":"See breakdown"}</button></div></div>`).join("")+
`<div class="card rise" style="--i:5"><h2>🤖 ${t("aiS")}</h2><details><summary>🔑 Gemini</summary><label style="font-size:.8rem">${t("key")}<br><input id="gk" type="password" value="${esc(K())}" autocomplete="off" data-do="key" style="width:100%"></label></details>
<button class="go" style="margin-top:8px" data-do="ai">${t("ask")}</button><pre id="ai" role="status" aria-live="polite">${tag("a","aiS")} ${local()}</pre></div>`}
function local(){const r=rows();return `Verified (sample): top price ${inr(Math.max(...r.map(x=>x.p)))}/q. Estimate: after costs ${r[0].m} ≈ ${inr(r[0].n)}/q. Suggestion: a nearer mandi can beat a higher price. Not a guarantee.`}
function typeIt(el,s){el.textContent="";el.classList.add("cur");let i=0;const iv=setInterval(()=>{el.textContent=s.slice(0,i+=3);if(i>=s.length){clearInterval(iv);el.classList.remove("cur")}},18)}
async function askAI(){const k=($("gk").value||"").trim(),o=$("ai");if(!k){typeIt(o,"[No Gemini key – rule-based tip] "+local());return}
const d=rows().map(x=>({market:x.m,grade:x.g,unit:x.u,date:x.date,price:x.p,min:x.lo,max:x.hi,km:x.d,net_estimate:Math.round(x.n)}));
const p=`You advise small Indian farmers. Reply in ${L=="hi"?"Hindi":"English"} with very short, simple sentences.
Crop ${crop}, ${qty} quintal. Costs: transport ₹${costs.tr}/q/100km, handling ₹${costs.hd}/q, commission ${costs.cm}%.
VERIFIED DATA (${SRC}): ${JSON.stringify(d)}
Write exactly 3 headed parts: "VERIFIED DATA" (only facts above with market, grade, unit, date), "ESTIMATE" (approx net after costs), "SUGGESTION" (best market, one risk like price change or spoilage, and mention FPO pooling if quantity is small). Never promise profit or guarantee prices. Do not invent numbers.`;
o.textContent="⏳";try{const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",{method:"POST",signal:AbortSignal.timeout(15000),headers:{"Content-Type":"application/json","x-goog-api-key":k},body:JSON.stringify({contents:[{parts:[{text:p}]}]})}),j=await r.json();typeIt(o,j.candidates?.[0]?.content?.parts?.[0]?.text||"Error: "+(j.error?.message||"no reply"))}catch(e){typeIt(o,"Network error. "+local())}}
function prices(){return `<h2>${tag("v","ver")} ${SRC} · ${DATE}</h2>`+Object.keys(E).map((c,j)=>`<div class="card tbl rise" style="--i:${j}"><h2>${E[c]} ${cn(c)}</h2><table><tr><th scope="col">${t("market")}</th><th scope="col">${t("grade")}</th><th scope="col">${t("unit")}</th><th scope="col">${t("date")}</th><th scope="col">${t("mp")}</th><th scope="col">${t("range")}</th></tr>${M.filter(x=>x.c==c).map(x=>`<tr class="clk" tabindex="0" data-do="mkt" data-a="${ix(x)}"><td>${x.m}</td><td>${x.g}</td><td>${x.u}</td><td>${x.date}</td><td><b>${inr(x.p)}</b></td><td>${x.lo}–${x.hi}</td></tr>`).join("")}</table></div>`).join("")}
function pool(){return `<div class="warn">${tag("e","est")} FPO lots reach bulk buyers. Pool prices are asks, not guaranteed.</div>`+pools.map((p,i)=>`<div class="card rise" style="--i:${i}"><b>${E[p.crop]||"🌱"} ${esc(cn(p.crop))}</b> · ${esc(p.fpo)}<div class="meter" style="--w:${Math.min(100,p.have/p.target*100)}%"><i></i></div>${p.have}/${p.target} q · ask ≥ ${inr(p.min)}/q<div class="row" style="margin-top:8px"><input type="number" id="pq${p.id}" value="10" min="1" max="100000" aria-label="Quintal"><button class="go" data-do="join" data-a="${p.id}">➕ ${L=="hi"?"मेरी उपज जोड़ें":"Add my produce"}</button></div></div>`).join("")+`<div class="card rise" style="--i:3"><b>➕ New pool</b><div class="row" style="margin-top:6px"><input id="np" aria-label="Crop" placeholder="Crop" maxlength="30"><input id="nf" aria-label="FPO name" placeholder="FPO" maxlength="40"><input id="nt" aria-label="Target quintal" type="number" min="1" max="100000" placeholder="Target q"><button data-do="newPool">Create</button></div></div>`}
function join(id){const p=pools.find(x=>x.id==id),q=MSCalc.num($("pq"+id).value,1,100000);p.have+=q;W("pools",pools);addOrder(`Pool ${p.crop} – ${p.fpo}`,q);coins();go()}
function newPool(){const c=$("np").value.trim(),f=$("nf").value.trim(),g=MSCalc.num($("nt").value,0,100000);if(c&&f&&g){pools.push({id:Date.now(),crop:c,fpo:f,target:g,have:0,min:0});W("pools",pools);go()}}
function buyers(){return `<div class="warn">${tag("v","ver")} Demo list. Real app: check GST / licence / FPO references.</div>`+BUYERS.map((b,i)=>`<div class="card rise" style="--i:${i}"><b>🏢 ${b[0]}</b> ✅<br><small>📍 ${b[1]} · ${b[2]}</small><div style="margin-top:8px"><button class="go" data-do="sell" data-a="${esc(b[0])}">🤝 ${t("sell")}</button></div></div>`).join("")}
const ST=["Requested","Accepted","Quality","Dispatched","Paid"];
function addOrder(d,q){orders.unshift({id:"MS"+Date.now().toString().slice(-6),d,q,s:0,t:new Date().toLocaleString()});W("orders",orders)}
function sell(w){addOrder(`${cn(crop)} → ${w}`,qty);coins();setTimeout(()=>{location.href="orders.html"},900)}
function adv(id){const o=orders.find(x=>x.id==id);if(o.s<4)o.s++;W("orders",orders);if(o.s==4)coins();go(true)}
function ordersV(){return `<div class="warn">Demo: steps are advanced by the button; a real system updates from buyer/FPO actions.</div>`+(orders.length?orders.map((o,i)=>`<div class="card rise" style="--i:${i}"><b>📦 ${o.id}</b> · ${esc(o.d)} · ${o.q} q<br><small>${o.t}</small><div class="road"><i style="width:${o.s*25}%"></i><b style="left:${o.s*25}%">${o.s==4?"💰":"🚚"}</b></div><div class="steps">${ST.map((s,j)=>`<span class="${j<=o.s?"d":""}">${s}</span>`).join("")}</div>${o.s<4?`<button style="margin-top:8px" data-do="adv" data-a="${o.id}">▶ Next step</button>`:"✅"}</div>`).join(""):`<div class="card">📭 No orders yet – tap “Sell here”.</div>`)}
function coins(){toast(L=="hi"?"✅ हो गया!":"✅ Done!");for(let i=0;i<16;i++){const c=document.createElement("div");c.className="coin";c.textContent=i%3?"🪙":"🌾";c.style.left=Math.random()*95+"vw";c.style.animationDelay=Math.random()*.5+"s";document.body.appendChild(c);setTimeout(()=>c.remove(),2300)}}
function countUp(){document.querySelectorAll("[data-n]").forEach(e=>{const n=+e.dataset.n,s=performance.now();(function f(now){const k=Math.min(1,(now-s)/900);e.textContent=inr(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(s)})}
const V={landing:()=>solver(),home,prices,pool,buyers,orders:ordersV},IC={landing:"🏠",home:"💰",prices:"📊",pool:"🤝",buyers:"🏢",orders:"📦"},PG={landing:"index",home:"sell",prices:"prices",pool:"together",buyers:"buyers",orders:"orders"};
function go(keep){const pg=$("pg");pg.innerHTML=V[tab]();if(!keep){pg.classList.remove("page");void pg.offsetWidth;pg.classList.add("page")}
$("nav").innerHTML=Object.keys(V).map(k=>`<a class="${k==tab?"on":""}" href="${PG[k]}.html" aria-current="${k==tab?"page":"false"}"><span aria-hidden="true">${IC[k]}</span>${t(k)}</a>`).join("");
$("tg").textContent=t("tg");if($("hp"))$("hp").textContent=t("hp");$("wn").textContent=t("wn");document.documentElement.lang=L;countUp();hi()}
if($("fld"))$("fld").innerHTML=Array.from({length:14},(_,i)=>`<span style="animation-delay:${-i*.37}s">🌾</span>`).join("");
$("lang").onchange=e=>{L=e.target.value;W("lang",L);go()};
$("say").onclick=()=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(say||t("hp"));u.lang=L=="hi"?"hi-IN":"en-IN";speechSynthesis.speak(u)}catch(e){}};
L=S("lang","en");crop=S("crop","Wheat");qty=S("qty",20);$("lang").value=L;go();

const A={crop:a=>{crop=a;st="All";W("crop",a);go()},qtyDown:()=>{qty=MSCalc.clampQty(qty-5);W("qty",qty);go()},qtyUp:()=>{qty=MSCalc.clampQty(qty+5);W("qty",qty);go()},tab:a=>{tab=a;go();$("pg").focus({preventScroll:true})},sell:a=>sell(a),ai:()=>askAI(),join:a=>join(+a),newPool:()=>newPool(),adv:a=>adv(a),mkt:a=>mkt(+a),brk:a=>brk(+a),prob:a=>prob(+a),sellm:a=>{crop=M[+a].c;W("crop",crop);closeM(true);sell(M[+a].m)},close:()=>closeM()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-do]");if(b&&b.tagName!="INPUT"&&b.tagName!="SELECT"&&A[b.dataset.do])A[b.dataset.do](b.dataset.a)});
document.addEventListener("change",e=>{const el=e.target,d=el.dataset.do;if(d=="cost"){costs[el.dataset.a]=MSCalc.num(el.value,0,100000);go()}else if(d=="state"){st=el.value;go()}else if(d=="key"){try{sessionStorage.setItem("gk",el.value.trim())}catch(x){}}});
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});

function hi(){document.querySelectorAll("[data-hi]").forEach(e=>{e.dataset.en=e.dataset.en||e.textContent;e.textContent=L=="hi"?e.dataset.hi:e.dataset.en})}
document.documentElement.classList.add("js");const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".rv").forEach(e=>io.observe(e));hi();
