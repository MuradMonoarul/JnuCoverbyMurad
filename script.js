(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
/* ================= EDIT THESE THREE LINES FOR YOUR UNIVERSITY ================= */
var UNIVERSITY_NAME="Jagannath University";   // shown on the home page and every cover design
var UNIVERSITY_TAGLINE="";                    // optional: city, address or motto (shown on some covers)
var UNIVERSITY_LOGO="logo2.png";                       // e.g. "logo.png" (upload the file next to index.html). Empty = sample crest
/* ============================================================================ */
var CREST='<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><path d="M60 6L108 22V58C108 86 88 106 60 114C32 106 12 86 12 58V22Z" fill="#2b3a9e" stroke="#f0b429" stroke-width="4"/><path d="M30 44C42 40 52 42 60 48C68 42 78 40 90 44V80C78 76 68 78 60 84C52 78 42 76 30 80Z" fill="#fff"/><path d="M60 48V84" stroke="#2b3a9e" stroke-width="3"/><circle cx="60" cy="30" r="5" fill="#f0b429"/></svg>';
var UNI={name:UNIVERSITY_NAME,tag:UNIVERSITY_TAGLINE,logo:UNIVERSITY_LOGO||("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(CREST))};
var DESIGNS=[["d1","Classic"],["d2","Modern"],["d3","Minimal"],["d4","Bold"],["d5","Formal border"],["d6","Elegant"]];
var design="d1";
var members=[];
var FIELDS=["type","date","title","ctitle","ccode","term","faculty","dept","toName","toDesig","byName","byId","batch","section"];
var REQUIRED=["type","date","title","ctitle","ccode","dept","toName","byName","byId"];

function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function load(k){try{var s=localStorage.getItem(k);return s?JSON.parse(s):null}catch(e){return null}}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function val(id){return $("f-"+id).value.trim()}

function collect(){
  var d={group:$("f-group").checked,members:[]};
  FIELDS.forEach(function(f){d[f]=val(f)});
  if(d.group){d.members=members.filter(function(m){return m.name||m.id})}
  return d;
}
function fmtDate(s){
  if(!s)return"";
  var p=s.split("-");if(p.length!==3)return esc(s);
  var dt=new Date(+p[0],+p[1]-1,+p[2]);
  return dt.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
}
function lines(arr,cls){
  return arr.filter(Boolean).map(function(t){return'<p'+(cls?' class="'+cls+'"':'')+'>'+t+'</p>'}).join("");
}
function toHtml(d){
  return lines(["<b>"+esc(d.toName)+"</b>",esc(d.toDesig),esc(d.dept)]);
}
function byHtml(d){
  var meta=[d.batch,d.section?"Section "+d.section:""].filter(Boolean).map(esc).join(" · ");
  var first="<b>"+esc(d.byName)+"</b>"+(d.byId?" — "+esc(d.byId):"");
  var out=lines([first]);
  if(d.group&&d.members.length){
    out+=d.members.map(function(m){return'<p class="mem">'+esc(m.name)+(m.id?" — "+esc(m.id):"")+'</p>'}).join("");
  }
  return out+lines([meta]);
}
function courseHtml(d){
  return lines([
    "<b>"+esc(d.ctitle)+"</b> ("+esc(d.ccode)+")",
    d.term?esc(d.term):""
  ]);
}
function deptLine(d){return esc(d.dept)+(d.faculty?" · "+esc(d.faculty):"")}
function uniBits(){
  return{name:esc(UNI.name),tag:UNI.tag?esc(UNI.tag):"",logo:'<img class="logo" src="'+UNI.logo+'" alt="">'};
}

var TPL={
d1:function(d,u){return'<div class="cv d1">'+u.logo+'<div class="uni">'+u.name+'</div>'+(u.tag?'<div class="tag">'+u.tag+'</div>':'')+
 '<div class="rule"></div><div class="dept">'+deptLine(d)+'</div><div><span class="type">'+esc(d.type)+'</span></div>'+
 '<div class="title">'+esc(d.title)+'</div><div class="course">'+courseHtml(d)+'</div>'+
 '<div class="parties"><div><h4>Submitted to</h4>'+toHtml(d)+'</div><div><h4>Submitted by</h4>'+byHtml(d)+'</div></div>'+
 '<div class="foot">Date of submission: '+fmtDate(d.date)+'</div></div>'},
d2:function(d,u){return'<div class="cv d2"><div class="band">'+u.logo+'<div class="vt">'+esc(d.type)+'</div></div><div class="main">'+
 '<div class="uni">'+u.name+'</div><div class="dept">'+deptLine(d)+'</div>'+
 '<div class="type">'+esc(d.type)+'</div><div class="title">'+esc(d.title)+'</div><div class="course">'+courseHtml(d)+'</div>'+
 '<div class="parties"><div><h4>Submitted to</h4>'+toHtml(d)+'</div><div><h4>Submitted by</h4>'+byHtml(d)+'</div></div>'+
 '<div class="foot">Submitted on '+fmtDate(d.date)+'</div></div></div>'},
d3:function(d,u){return'<div class="cv d3"><div class="top">'+u.logo+'<div><div class="uni">'+u.name+'</div><div class="dept">'+deptLine(d)+'</div></div></div>'+
 '<div class="mid"><div class="type">'+esc(d.type)+'</div><div class="title">'+esc(d.title)+'</div><div class="course">'+courseHtml(d)+'</div></div>'+
 '<div class="parties"><div><h4>To</h4>'+toHtml(d)+'</div><div><h4>By</h4>'+byHtml(d)+'</div></div>'+
 '<div class="foot">'+fmtDate(d.date)+'</div></div>'},
d4:function(d,u){return'<div class="cv d4"><div class="head">'+u.logo+'<div><div class="uni">'+u.name+'</div><div class="dept">'+deptLine(d)+'</div></div></div>'+
 '<div class="body"><div class="type">'+esc(d.type)+'</div><div class="title">'+esc(d.title)+'</div><div class="course">'+courseHtml(d)+'</div>'+
 '<div class="parties"><div class="card"><h4>Submitted to</h4>'+toHtml(d)+'</div><div class="card"><h4>Submitted by</h4>'+byHtml(d)+'</div></div>'+
 '<div class="foot">Date of submission: '+fmtDate(d.date)+'</div></div></div>'},
d5:function(d,u){
 var rows=[["Submitted to",toHtml(d)],["Submitted by",byHtml(d)]].map(function(r){return'<tr><th>'+r[0]+'</th><td>'+r[1]+'</td></tr>'}).join("");
 return'<div class="cv d5"><div class="frame"><div class="inner">'+u.logo+'<div class="uni">'+u.name+'</div>'+(u.tag?'<div class="tag">'+u.tag+'</div>':'')+
 '<div class="dept">'+deptLine(d)+'</div><div class="type">'+esc(d.type)+'</div><div class="title">'+esc(d.title)+'</div><div class="course">'+courseHtml(d)+'</div>'+
 '<table>'+rows+'</table><div class="foot">Date of submission: '+fmtDate(d.date)+'</div></div></div></div>'},
d6:function(d,u){return'<div class="cv d6"><img class="wm" src="'+UNI.logo+'" alt="">'+u.logo+'<div class="uni">'+u.name+'</div><div class="gold"></div>'+
 '<div class="dept">'+deptLine(d)+'</div><div class="type">'+esc(d.type)+'</div><div class="title">'+esc(d.title)+'</div><div class="course">'+courseHtml(d)+'</div>'+
 '<div class="parties"><div><h4>Submitted to</h4>'+toHtml(d)+'</div><div><h4>Submitted by</h4>'+byHtml(d)+'</div></div>'+
 '<div class="foot">Date of submission: '+fmtDate(d.date)+'</div></div>'}
};
function renderCover(id,d){return TPL[id](d,uniBits())}

/* ---------- university identity ---------- */
function applyUni(){
  $("brandLogo").src=UNI.logo;
  $("brandName").textContent=UNI.name;
  document.title=UNI.name+" - Cover Page Generator";
}

/* ---------- group members ---------- */
function renderMembers(){
  $("members").innerHTML=members.map(function(m,i){
    return'<div class="mrow"><input type="text" id="m-name-'+i+'" data-i="'+i+'" data-k="name" placeholder="Member name" value="'+esc(m.name)+'" aria-label="Member '+(i+1)+' name">'+
      '<input type="text" id="m-id-'+i+'" data-i="'+i+'" data-k="id" placeholder="Student ID" value="'+esc(m.id)+'" aria-label="Member '+(i+1)+' ID">'+
      '<button class="btn sm" type="button" data-rm="'+i+'" aria-label="Remove member '+(i+1)+'">Remove</button></div>';
  }).join("");
}
function syncGroup(){
  var on=$("f-group").checked;
  $("groupBox").hidden=!on;
  if(on&&!members.length){members.push({name:"",id:""});renderMembers()}
}

/* ---------- form state ---------- */
function saveForm(){
  var v={};FIELDS.forEach(function(f){v[f]=val(f)});
  store("cps-form",{v:v,group:$("f-group").checked,members:members});
}
function todayISO(){
  var t=new Date(),p=function(n){return(n<10?"0":"")+n};
  return t.getFullYear()+"-"+p(t.getMonth()+1)+"-"+p(t.getDate());
}
function fill(v){FIELDS.forEach(function(f){if(v[f]!=null)$("f-"+f).value=v[f]})}
function validate(show){
  var bad=[];
  REQUIRED.forEach(function(f){
    var el=$("f-"+f),empty=!el.value.trim();
    el.classList.toggle("bad",show&&empty);
    if(empty)bad.push(f);
  });
  $("err").textContent=(show&&bad.length)?"Please complete the required fields marked *.":"";
  if(show&&bad.length)$("f-"+bad[0]).focus();
  return!bad.length;
}

/* ---------- cover rendering ---------- */
var ro=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(e){fit(e.target)})}):null;
function fit(box){
  var s=box.firstChild;if(!s)return;
  var w=box.clientWidth;if(w)s.style.transform="scale("+(w/794)+")";
}
function mount(box,html){
  box.innerHTML='<div class="scaler" style="width:794px;height:1123px">'+html+'</div>';
  fit(box);
}
var thumbs={};
function buildPicker(){
  var p=$("picker");
  DESIGNS.forEach(function(x){
    var b=document.createElement("button");
    b.type="button";b.className="pick";b.setAttribute("aria-pressed",x[0]===design?"true":"false");b.dataset.d=x[0];
    b.innerHTML='<div class="th"></div><span>'+x[1]+'</span>';
    p.appendChild(b);
    thumbs[x[0]]=b.firstChild;
    if(ro)ro.observe(b.firstChild);
  });
  if(ro)ro.observe($("stage"));
  p.addEventListener("click",function(e){
    var b=e.target.closest(".pick");if(!b)return;
    design=b.dataset.d;
    Array.prototype.forEach.call(p.children,function(c){c.setAttribute("aria-pressed",c.dataset.d===design?"true":"false")});
    mount($("stage"),renderCover(design,collect()));
    $("note").textContent="";
  });
}
function renderAll(){
  var d=collect();
  DESIGNS.forEach(function(x){mount(thumbs[x[0]],renderCover(x[0],d))});
  mount($("stage"),renderCover(design,d));
}

/* ---------- navigation ---------- */
function show(view){
  var c=view==="cover";
  $("home").hidden=c;$("cover").hidden=!c;$("navHome").hidden=!c;
  document.body.classList.toggle("wide",c);
  if(c)renderAll();
  var h=c?"#cover":"#home";
  if(location.hash!==h)location.hash=h;
  window.scrollTo(0,0);
}
function route(){
  if(location.hash==="#cover"&&validate(false)){
    $("home").hidden=true;$("cover").hidden=false;$("navHome").hidden=false;
    document.body.classList.add("wide");renderAll();
  }else{
    $("home").hidden=false;$("cover").hidden=true;$("navHome").hidden=true;
    document.body.classList.remove("wide");
  }
}

/* ---------- download ---------- */
var FONTS=["EB Garamond","Cormorant Garamond","Sora","IBM Plex Mono","Archivo Black","Playfair Display","Cinzel","Lora","Noto Sans Bengali"];
function fileBase(){
  var d=collect();
  return(d.ccode+"_"+d.byId+"_"+d.type).replace(/[^\wঀ-৿-]+/g,"-").replace(/^-+|-+$/g,"")||"cover-page";
}
async function capture(){
  var off=$("offscreen");
  off.innerHTML=renderCover(design,collect());
  await Promise.all(FONTS.map(function(f){return document.fonts.load('16px "'+f+'"').catch(function(){})}));
  await document.fonts.ready;
  var c=await window.html2canvas(off.firstChild,{scale:2,backgroundColor:"#ffffff",useCORS:true,width:794,height:1123,windowWidth:1200,logging:false});
  off.innerHTML="";
  return c;
}
function setBusy(b){$("dlPdf").disabled=b;$("dlPng").disabled=b}
function saveBlob(blob,name){
  var url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=name;document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(url);a.remove()},1500);
}
async function doDownload(kind){
  var note=$("note");
  if(!window.html2canvas||!window.jspdf){note.textContent="The export tools did not load. Check your internet connection and reload the page.";return}
  setBusy(true);note.textContent="Preparing your file…";
  try{
    var canvas=await capture(),blob;
    if(kind==="png"){
      blob=await new Promise(function(r){canvas.toBlob(r,"image/png")});
    }else{
      var pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4",compress:true});
      pdf.addImage(canvas.toDataURL("image/jpeg",0.95),"JPEG",0,0,595.28,841.89);
      blob=pdf.output("blob");
    }
    saveBlob(blob,fileBase()+"."+kind);
    note.textContent="Done. Check your downloads folder.";
  }catch(e){
    note.textContent="Could not create the file. Please try again.";
  }finally{setBusy(false)}
}

/* ---------- wiring ---------- */
var EXAMPLE={type:"Assignment",title:"Impact of Crime & Deviance",ctitle:"Introduction to Sociology",ccode:"SOC-1201",term:"Spring 2026",faculty:"Faculty of Social Science",dept:"Department of Sociology",toName:"Dr. Murad",toDesig:"Associate Professor",byName:"Monoarul Islam",byId:"B250404064",batch:"21st Batch",section:"A"};

function init(){
  applyUni();
  var s=load("cps-form");
  if(s){fill(s.v||{});$("f-group").checked=!!s.group;members=s.members||[]}
  if(!$("f-date").value)$("f-date").value=todayISO();
  renderMembers();syncGroup();
  buildPicker();

  $("form").addEventListener("input",function(e){
    if(e.target.classList)e.target.classList.remove("bad");
    var k=e.target.dataset&&e.target.dataset.k;
    if(k){members[+e.target.dataset.i][k]=e.target.value}
    saveForm();
    if(!$("cover").hidden)renderAll();
  });
  $("form").addEventListener("change",function(e){if(e.target.id==="f-group"){syncGroup();saveForm()}});
  $("form").addEventListener("click",function(e){
    var rm=e.target.getAttribute&&e.target.getAttribute("data-rm");
    if(rm!==null&&rm!==undefined&&rm!==""){members.splice(+rm,1);renderMembers();saveForm()}
  });
  $("addMember").addEventListener("click",function(){members.push({name:"",id:""});renderMembers();saveForm();$("m-name-"+(members.length-1)).focus()});
  $("form").addEventListener("submit",function(e){e.preventDefault();if(validate(true))show("cover")});
  $("example").addEventListener("click",function(){fill(EXAMPLE);$("f-date").value=todayISO();validate(false);saveForm()});
  $("clear").addEventListener("click",function(){
    FIELDS.forEach(function(f){if(f!=="type")$("f-"+f).value=""});
    $("f-date").value=todayISO();$("f-group").checked=false;members=[];renderMembers();syncGroup();validate(false);saveForm();
  });
  $("backBtn").addEventListener("click",function(){show("home")});
  $("navHome").addEventListener("click",function(){show("home")});
  $("dlPdf").addEventListener("click",function(){doDownload("pdf")});
  $("dlPng").addEventListener("click",function(){doDownload("png")});

  window.addEventListener("hashchange",route);
  route();
}
init();
})();