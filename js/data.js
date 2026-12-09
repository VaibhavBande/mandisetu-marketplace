
/* SAMPLE DATA – replace with Agmarknet / data.gov.in API */
const DATE="2026-12-08",SRC="Sample data (demo)";
const M=[["Wheat","Indore Mandi","MP","FAQ",2650,2500,2740,60],["Wheat","Bhopal Mandi","MP","FAQ",2610,2480,2700,190],["Wheat","Kota Mandi","RJ","Grade A",2720,2600,2800,330],["Wheat","Delhi Azadpur","DL","Grade A",2790,2650,2880,820],
["Soybean","Indore Mandi","MP","Yellow",4520,4300,4650,60],["Soybean","Ujjain Mandi","MP","Yellow",4480,4250,4600,55],["Soybean","Latur Mandi","MH","Yellow",4610,4400,4720,610],
["Onion","Lasalgaon","MH","Grade 1",1480,1250,1620,520],["Onion","Indore Mandi","MP","Grade 1",1390,1200,1500,60],["Onion","Delhi Azadpur","DL","Grade 1",1710,1500,1850,820],
["Maize","Indore Mandi","MP","Grade A",2150,2050,2250,60],["Maize","Nizamabad","TG","Grade A",2290,2180,2380,930],
["Tomato","Indore Mandi","MP","Local",1800,1400,2200,60],["Tomato","Pune Mandi","MH","Local",2100,1700,2500,590]].map(([c,m,s,g,p,lo,hi,d])=>({c,m,s,g,p,lo,hi,d,u:"Quintal",date:DATE}));
const E={Wheat:"🌾",Soybean:"🫘",Onion:"🧅",Maize:"🌽",Tomato:"🍅"},HN={Wheat:"गेहूं",Soybean:"सोयाबीन",Onion:"प्याज",Maize:"मकई",Tomato:"टमाटर"};
const BUYERS=[["Sharma Agro Traders","Indore, MP","Wheat, Maize, Soybean"],["Kisan Foods Pvt Ltd","Nashik, MH","Onion, Tomato"],["GreenBasket Retail","Delhi NCR","Onion, Tomato, Wheat"],["Malwa Oil Mills","Ujjain, MP","Soybean"]];
