(function(root){"use strict";
/** Clamp a value into [min,max]; non-numbers fall back to min. */
const num=(v,min,max)=>{const n=Number(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):min};
const clampQty=q=>Math.round(num(q,1,100000));
/** Net realization per quintal = price − transport − handling − commission (an ESTIMATE). */
const net=(x,c)=>x.p-c.tr*x.d/100-c.hd-x.p*c.cm/100;
const rank=(rows,c)=>rows.map(x=>({...x,n:net(x,c)})).sort((a,b)=>b.n-a.n);
/** Escape text before inserting into HTML (prevents XSS). */
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const api={num,clampQty,net,rank,esc};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.MSCalc=api;
})(typeof window!=="undefined"?window:globalThis);
