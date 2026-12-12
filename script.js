/* ===== EDIT THIS BLOCK ONLY ===== */
const CONFIG = {
  bride1: "Bride 1", bride2: "Bride 2",
  start: "2027-03-13T11:00:00+08:00",   // ISO date + timezone (+08:00 = Malaysia)
  end:   "2027-03-13T16:00:00+08:00",
  venue: "Dewan Seri Kinabalu",
  address: "Jalan Contoh 1\nKota Kinabalu, Sabah\n88000, Malaysia",
  note: {en:"Reception to follow", ms:"Majlis resepsi menyusul"},
  hashtag: "#Bride1AndBride2",
  music: "The Great Fairy Fountain.mp3",                             // e.g. "music.mp3" (empty hides the button)
  photos: ["wedding1.jpg" ,"wedding2.jpg"],                            // two photos, e.g. ["img/1.jpg","img/2.jpg"]
  parents: {en:"Bride 1's parents\nBride 2's parents", ms:"Ibu bapa Pengantin 1\nIbu bapa Pengantin 2"},
  verse: {
    en:"And of His signs is that He created for you mates from among yourselves.",
    ms:"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan pasangan untukmu daripada jenismu sendiri."
  },
  dress: {en:"Dress code: soft greens and neutrals", ms:"Tema pakaian: hijau lembut dan neutral"},
  program: [
    {time:"11:00", en:"Guests arrive", ms:"Ketibaan tetamu"},
    {time:"12:00", en:"The brides arrive", ms:"Ketibaan pengantin"},
    {time:"12:30", en:"Blessings & feast", ms:"Restu & jamuan"},
    {time:"15:30", en:"Photos & closing", ms:"Sesi bergambar & penutup"}
  ],
  contacts: [
    {name:"Contact Person 1", relation:{en:"Bride 1's family", ms:"Keluarga Pengantin 1"}, phone:"60123456789"},
    {name:"Contact Person 2", relation:{en:"Bride 2's family", ms:"Keluarga Pengantin 2"}, phone:"60129876543"}
  ]
};
/* ================================ */

const T = {
  en:{weddingOf:"The wedding of",together:"Together with their families",invite:"invite you to join their wedding celebration on",at:"At ",count:"Counting down",days:"days",hours:"hours",mins:"mins",secs:"secs",ics:"Add to calendar",program:"Programme",gallery:"Gallery",location:"Location",copy:"Copy address",contacts:"Contacts",hint:"Tap to call or message on WhatsApp.",rsvp:"Confirm attendance",thanks:"Thank you for your prayers and presence.",done:"Thank you for celebrating with us.",copied:"Address copied",call:"Call",wa:"WhatsApp",msg:"Hello, I would like to confirm my attendance at the wedding of "},
  ms:{weddingOf:"Majlis perkahwinan",together:"Bersama keluarga mereka",invite:"menjemput anda ke majlis perkahwinan",at:"Pada ",count:"Hitung detik",days:"hari",hours:"jam",mins:"minit",secs:"saat",ics:"Tambah ke kalendar",program:"Aturcara majlis",gallery:"Galeri",location:"Lokasi",copy:"Salin alamat",contacts:"Hubungi kami",hint:"Ketik untuk menelefon atau WhatsApp.",rsvp:"Sahkan kehadiran",thanks:"Terima kasih atas doa dan kehadiran anda.",done:"Terima kasih kerana meraikan bersama kami.",copied:"Alamat disalin",call:"Telefon",wa:"WhatsApp",msg:"Salam, saya ingin mengesahkan kehadiran ke majlis perkahwinan "}
};

/* ---- botanical line-art generator (seeded, so each corner is stable) ---- */
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const n1 = v => v.toFixed(1);
function leaf(x,y,a,l,fill){
  const r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r),w=l*.5,ex=x+c*l,ey=y+s*l,mx=x+c*l/2,my=y+s*l/2;
  return `<path pathLength="1" ${fill===0?'':'class="f"'} d="M${n1(x)} ${n1(y)}Q${n1(mx-s*w)} ${n1(my+c*w)} ${n1(ex)} ${n1(ey)}Q${n1(mx+s*w)} ${n1(my-c*w)} ${n1(x)} ${n1(y)}Z"/><path pathLength="1" d="M${n1(x)} ${n1(y)}L${n1(ex)} ${n1(ey)}"/>`;
}
function branch(R,x,y,a,len,bend){
  let d=`M${x} ${y}`,out='',n=Math.round(len/14);
  for(let i=1;i<=n;i++){
    a+=bend+(R()-.5)*6; const r=a*Math.PI/180; x+=Math.cos(r)*14; y+=Math.sin(r)*14; d+=`L${n1(x)} ${n1(y)}`;
    if(i>1&&i%2==0) out+=leaf(x,y,a+((i/2)%2?1:-1)*(42+R()*26),(20+R()*18)*(1-i/n*.45));
  }
  return {s:`<path pathLength="1" d="${d}"/>`+out+leaf(x,y,a,24),x,y};
}
function daisy(R,x,y,r,n){
  let s='',rot=R()*60;
  for(let i=0;i<n;i++) s+=leaf(x,y,rot+i*360/n,r).replace(/class="f"/,'class="p"');
  s+=`<circle class="p" cx="${x}" cy="${y}" r="${r*.13}"/>`;
  for(let i=0;i<8;i++){const a=i*Math.PI/4,px=x+Math.cos(a)*r*.4,py=y+Math.sin(a)*r*.4;s+=`<path pathLength="1" d="M${x} ${y}L${n1(px)} ${n1(py)}"/><circle cx="${n1(px)}" cy="${n1(py)}" r="1.3"/>`}
  return s;
}
function rose(R,x,y,r){
  let s='';
  for(let i=0;i<5;i++) s+=leaf(x,y,i*72+R()*20,r*1.25).replace(/class="f"/,'class="p"').replace(/Q([\d.\- ]+)/,(m)=>m);
  for(let i=0;i<5;i++){const k=r*(.92-i*.17);s+=`<path pathLength="1" transform="rotate(${i*72+R()*20} ${x} ${y})" d="M${n1(x-k)} ${y}A${n1(k)} ${n1(k)} 0 1 1 ${n1(x+k*.5)} ${n1(y+k*.87)}"/>`}
  return s;
}
function dots(R,pts){return pts.map(([x,y])=>`<circle class="d" cx="${x}" cy="${y}" r="${4+R()*4}"/>`).join('')}
function cluster(seed){
  const R=rng(seed);let s='',tips=[];
  [[8,320,2],[28,350,-1],[50,300,2.2],[72,330,-1.4],[88,260,-2]].forEach(([a,l,b])=>{const o=branch(R,0,0,a,l,b*.35);s+=o.s;tips.push([o.x,o.y])});
  s+=daisy(R,250,70,32,10)+daisy(R,66,250,34,9)+daisy(R,175,175,22,8)+daisy(R,335,34,15,7)+daisy(R,30,338,15,7);
  s+=rose(R,112,98,44);
  return s+dots(R,[[190,36],[40,190],[150,120],[300,120],[120,300]]);
}
function sprig(seed){
  const R=rng(seed),o=branch(R,0,0,62,150,-1.2);
  return o.s+daisy(R,o.x,o.y,15,8)+daisy(R,70,70,12,7)+dots(R,[[40,100],[100,50]]);
}
document.querySelectorAll("[data-k]").forEach(el=>{
  const [k,seed]=el.dataset.k.split(":"), big=k==="c";
  el.setAttribute("viewBox",big?"0 0 400 400":"0 0 200 200");
  el.innerHTML=big?cluster(+seed):sprig(+seed);
});

/* ---- page logic ---- */
const $ = id => document.getElementById(id);
const start = new Date(CONFIG.start), end = new Date(CONFIG.end);
const names = CONFIG.bride1 + " & " + CONFIG.bride2;
const addrOne = CONFIG.address.replace(/\n/g,", ");
let lang = (navigator.language||"").startsWith("ms") ? "ms" : "en";
try { lang = localStorage.getItem("lang") || lang; } catch(e) {}

const fmt = (d,o) => new Intl.DateTimeFormat(lang==="ms"?"ms-MY":"en-MY", Object.assign({timeZone:"Asia/Kuala_Lumpur"},o)).format(d);
const ics = d => d.toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),1800)}

function render(){
  const L=T[lang];
  document.documentElement.lang=lang;
  document.title=names+" — "+L.program;
  document.querySelectorAll("[data-t]").forEach(el=>el.textContent=L[el.dataset.t]);
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
  $("names").textContent=$("fNames").textContent=$("cNames").textContent=names;
  $("cDate").textContent=fmt(start,{day:"numeric",month:"long",year:"numeric"});
  $("dWeek").textContent=fmt(start,{weekday:"long"});
  $("dMonth").textContent=fmt(start,{month:"long"});
  $("dDay").textContent=fmt(start,{day:"numeric"});
  $("dYear").textContent=fmt(start,{year:"numeric"});
  $("dTime").textContent=L.at+fmt(start,{hour:"numeric",minute:"2-digit"});
  $("dVenue").textContent=$("lVenue").textContent=CONFIG.venue;
  $("dAddr").textContent=$("lAddr").textContent=CONFIG.address;
  $("note").textContent=CONFIG.note[lang];
  $("verse").textContent=CONFIG.verse[lang];
  $("parents").textContent=CONFIG.parents[lang];
  $("dress").textContent=CONFIG.dress[lang];
  $("tag").textContent=CONFIG.hashtag;
  $("timeline").innerHTML=CONFIG.program.map(p=>`<li><b>${p.time}</b><br><span>${p[lang]}</span></li>`).join("");
  $("contacts").innerHTML=CONFIG.contacts.map(c=>`<div class="card"><b>${c.name}</b><small>${c.relation[lang]} · +${c.phone}</small><div class="btns"><a class="btn" href="tel:+${c.phone}">${L.call}</a><a class="btn fill" target="_blank" rel="noopener" href="https://wa.me/${c.phone}">${L.wa}</a></div></div>`).join("");
  $("rsvp").href=`https://wa.me/${CONFIG.contacts[0].phone}?text=`+encodeURIComponent(L.msg+names);
  tick();
}
function tick(){
  const ms=start-Date.now();
  $("count").hidden=ms<=0;$("countDone").hidden=ms>0;$("countDone").textContent=T[lang].done;
  if(ms<=0)return;
  const s=Math.floor(ms/1000);
  $("cd").textContent=Math.floor(s/86400);$("ch").textContent=Math.floor(s%86400/3600);
  $("cm").textContent=Math.floor(s%3600/60);$("cs").textContent=s%60;
}
setInterval(tick,1000);

const where = CONFIG.venue+", "+addrOne;
$("maps").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(where);
$("waze").href="https://waze.com/ul?q="+encodeURIComponent(where)+"&navigate=yes";
$("gcal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("Wedding of "+names)+"&dates="+ics(start)+"/"+ics(end)+"&location="+encodeURIComponent(where);
$("ics").onclick=()=>{
  const body=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Wedding Invitation//EN","BEGIN:VEVENT","UID:"+ics(start)+"@wedding-invitation","DTSTAMP:"+ics(new Date()),"DTSTART:"+ics(start),"DTEND:"+ics(end),"SUMMARY:Wedding of "+names,"LOCATION:"+where.replace(/,/g,"\\,"),"END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([body],{type:"text/calendar"}));a.download="wedding.ics";a.click();URL.revokeObjectURL(a.href);
};
$("copy").onclick=async()=>{
  try{await navigator.clipboard.writeText(where)}
  catch(e){const x=document.createElement("textarea");x.value=where;document.body.appendChild(x);x.select();document.execCommand("copy");x.remove()}
  toast(T[lang].copied);
};
$("gallery").innerHTML=Array.from({length:2},(_,i)=>`<div>${CONFIG.photos[i]?`<img src="${CONFIG.photos[i]}" alt="" loading="lazy">`:""}</div>`).join("");
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{localStorage.setItem("lang",lang)}catch(e){}render()});
if(CONFIG.music){
  const a=$("audio"),m=$("music");a.src=CONFIG.music;m.hidden=false;
  m.onclick=()=>{if(a.paused){a.play().catch(()=>{});m.textContent="❚❚";m.setAttribute("aria-label","Pause music")}else{a.pause();m.textContent="♪";m.setAttribute("aria-label","Play music")}};
}

/* open-invitation cover */
const cover=$("cover");
document.body.classList.add("locked");
$("open").focus();
$("open").onclick=()=>{
  cover.classList.add("gone");
  document.body.classList.remove("locked");
  window.scrollTo(0,0);
  if(CONFIG.music){
    $("audio").play().then(()=>{$("music").textContent="\u275A\u275A";$("music").setAttribute("aria-label","Pause music")}).catch(()=>{});
  }
  setTimeout(()=>cover.remove(),1000);
};
render();
