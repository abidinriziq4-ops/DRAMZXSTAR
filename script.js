const ADMIN_PASSWORD="rizqxadmin";
let dramas=[];
async function loadData(){
  const res=await fetch("dramas.json");
  dramas=await res.json();
  render();
}
function isNew(dateStr){
  const release=new Date(dateStr);
  const now=new Date();
  return ((now-release)/(1000*60*60*24))<=7;
}
function render(){
  const list=document.getElementById("dramaList");
  const latest=document.getElementById("latestList");
  if(!list) return;
  list.innerHTML="";
  latest.innerHTML="";
  dramas.forEach(d=>{
    const card=`<div class="card"><img src="${d.thumb}" width="100%"><h4>${d.title}</h4>${isNew(d.date)?'<span class="badge-new">NEW</span>':''}<p>${d.date}</p><a href="detail.html?id=${d.id}">Tonton</a></div>`;
    list.innerHTML+=card;
    if(isNew(d.date)) latest.innerHTML+=card;
  });
}
function searchDrama(keyword){
  const filtered=dramas.filter(d=>d.title.toLowerCase().includes(keyword.toLowerCase()));
  const list=document.getElementById("dramaList");
  list.innerHTML="";
  filtered.forEach(d=>{
    const card=`<div class="card"><img src="${d.thumb}" width="100%"><h4>${d.title}</h4>${isNew(d.date)?'<span class="badge-new">NEW</span>':''}<p>${d.date}</p><a href="detail.html?id=${d.id}">Tonton</a></div>`;
    list.innerHTML+=card;
  });
}
function uploadVideo(){
  const pass=document.getElementById("adminPass").value;
  const msg=document.getElementById("uploadMsg");
  if(pass!==ADMIN_PASSWORD){
    msg.innerText="Password salah!";
    return;
  }
  msg.innerText="Upload berhasil (demo). Edit dramas.json manual di GitHub agar permanen.";
}
function sendComment(){
  const text=document.getElementById("commentInput").value;
  if(!text) return alert("Isi komentar dulu");
  let comments=JSON.parse(localStorage.getItem("comments")||"[]");
  comments.push({text,time:new Date().toISOString()});
  localStorage.setItem("comments",JSON.stringify(comments));
  alert("Komentar terkirim ke admin");
}
loadData();
