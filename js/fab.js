/* ===== أزرار التواصل العائمة: قائمة تفتح وتغلق بحركة متتابعة =====
   الأرقام وروابط واتساب وماسنجر تُقرأ من config.js (phones / whatsapp / messenger) */
(function(){
 var fab=document.getElementById("fab");if(!fab||typeof CONFIG==="undefined")return;
 var phones=(CONFIG.phones&&CONFIG.phones.length?CONFIG.phones:(CONFIG.phone?[CONFIG.phone]:[])).filter(Boolean).slice(0,6);
 var items=[];
 phones.forEach(function(p){items.push({cls:"fab-ph",href:"tel:"+String(p).replace(/[^\d+]/g,""),ic:I.ph,label:p,num:1})});
 if(CONFIG.facebook)items.push({cls:"fab-fb",href:CONFIG.facebook,ic:I.fb,label:"فيسبوك",ext:1});
 if(CONFIG.messenger&&CONFIG.messenger!==CONFIG.facebook)items.push({cls:"fab-ms",href:CONFIG.messenger,ic:I.ms,label:"ماسنجر",ext:1});
 if(CONFIG.whatsapp)items.push({cls:"fab-wa",href:"https://wa.me/"+CONFIG.whatsapp,ic:I.wa,label:"واتساب",ext:1});
 if(!items.length){fab.style.display="none";return}
 fab.innerHTML='<div class="fab-list" id="fabList" style="--n:'+items.length+'">'+items.map(function(it,i){
  return '<a class="fab-item '+it.cls+'" style="--i:'+i+'" href="'+it.href+'"'+(it.ext?' target="_blank" rel="noopener"':'')+' tabindex="-1" aria-label="'+(it.num?"اتصال بالرقم "+it.label:it.label)+'"><span class="fab-ic">'+it.ic+'</span><span class="fab-lb"'+(it.num?' dir="ltr"':'')+'>'+it.label+'</span></a>'}).join("")+
  '</div><button id="fm" class="fab-main" type="button" aria-label="التواصل" aria-expanded="false" aria-controls="fabList"><span class="mi mi-chat">'+I.chat+'</span><span class="mi mi-x">'+I.x+'</span></button>';
 var main=document.getElementById("fm"),links=fab.querySelectorAll(".fab-item");
 function set(o){fab.classList.toggle("open",o);main.setAttribute("aria-expanded",o);main.setAttribute("aria-label",o?"إغلاق قائمة التواصل":"التواصل");links.forEach(function(a){a.tabIndex=o?0:-1})}
 main.addEventListener("click",function(e){e.stopPropagation();set(!fab.classList.contains("open"))});
 document.addEventListener("click",function(e){if(!fab.contains(e.target))set(false)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")set(false)});
 /* الفوتر: كل الأرقام كروابط اتصال */
 var fc=document.getElementById("fc");
 if(fc){var l=phones.map(function(p){return '<a dir="ltr" href="tel:'+String(p).replace(/[^\d+]/g,"")+'">'+p+'</a>'});
  if(CONFIG.whatsapp)l.push('<a target="_blank" rel="noopener" href="https://wa.me/'+CONFIG.whatsapp+'">WhatsApp</a>');
  if(CONFIG.facebook)l.push('<a target="_blank" rel="noopener" href="'+CONFIG.facebook+'">Facebook</a>');
  if(CONFIG.messenger&&CONFIG.messenger!==CONFIG.facebook)l.push('<a target="_blank" rel="noopener" href="'+CONFIG.messenger+'">Messenger</a>');
  if(l.length)fc.innerHTML=l.join("<br>")}
})();
