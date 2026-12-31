/* "Share me" button for oliblack.xyz (Dec 31, 2026).
   Sits at the very top, right next to the English / Español switch, on every page.
   On a phone it opens the phone's own share sheet. Where that isn't there, it opens a
   small panel: WhatsApp, X, Facebook, copy link, and Oli Black's own Facebook page. */
(function(){
var FB_PAGE='https://www.facebook.com/810076238861168';
var TAGS=' #TeamBlu #OliBlack #BluDogCoin';
var SAY={
 '/':{en:'The Blu case by Oli Black. Join the pre-order list.',es:'El estuche Blu de Oli Black. Únete a la lista de preventa.'},
 '/assistant-one/':{en:'Assistant One by Oli Black: the alarm kit and home escape plan.',es:'Assistant One de Oli Black: el kit de alarma y el plan de escape de la casa.'},
 '/blu-dog-coin/':{en:'Blu Dog Coin: a barter coin named for Blu.',es:'Blu Dog Coin: una moneda de trueque con el nombre de Blu.'}
};
var L={
 en:{btn:'Share me',aria:'Share this page',head:'Share this page',copy:'Copy link',copied:'Link copied',copyme:'Copy this link: ',page:'My Facebook page',fb:'Facebook',close:'Close'},
 es:{btn:'Compárteme',aria:'Compartir esta página',head:'Comparte esta página',copy:'Copiar enlace',copied:'Enlace copiado',copyme:'Copia este enlace: ',page:'Mi página de Facebook',fb:'Facebook',close:'Cerrar'}
};
function lang(){var l=(document.documentElement.lang||'en').slice(0,2);return l==='es'?'es':'en'}
function url(){return location.origin+location.pathname}
function say(){var p=location.pathname;var s=SAY[p]||SAY[p.replace(/index\.html$/,'')]||SAY['/'];return s[lang()]+TAGS}

if(!document.getElementById('blushare-font')){var f=document.createElement('link');f.id='blushare-font';f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap';document.head.appendChild(f)}
var css='.blushare{position:relative;display:inline-block;vertical-align:middle;margin-left:10px;flex-shrink:0}'+
'.blushare>button.bs-main{appearance:none;cursor:pointer;font-family:"Permanent Marker","Comic Sans MS",cursive;font-size:22px;line-height:1;padding:10px 18px 9px;min-height:46px;border:3px solid #000;border-radius:999px;background:#b6ff3b;color:#000;transform:rotate(-3deg);box-shadow:3px 3px 0 #fff;white-space:nowrap}'+
'.blushare>button.bs-main:hover,.blushare>button.bs-main:focus-visible{transform:rotate(0deg) scale(1.05);outline:3px solid #fff;outline-offset:2px}'+
'.blushare .bs-panel{position:absolute;right:0;left:auto;top:calc(100% + 10px);z-index:9999;width:250px;background:#000;border:3px solid #b6ff3b;border-radius:10px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,.6);text-align:left}'+
'.blushare .bs-panel[hidden]{display:none}'+
'.blushare .bs-panel b{display:block;color:#fff;font:800 16px Archivo,Verdana,sans-serif;margin:0 0 8px}'+
'div.blushare div.bs-panel>a,div.blushare div.bs-panel>button{display:flex!important;float:none!important;position:static!important;align-items:center;width:100%!important;max-width:none!important;box-sizing:border-box;min-height:44px;margin:6px 0 0!important;padding:8px 14px!important;border:2px solid #b6ff3b!important;border-radius:6px!important;background:#000!important;color:#b6ff3b!important;font:800 16px Archivo,Verdana,sans-serif!important;text-decoration:none!important;cursor:pointer;text-align:left;box-shadow:none!important;transform:none!important}'+
'div.blushare div.bs-panel>a.bs-page{background:#b6ff3b!important;color:#000!important}'+
'.blushare .bs-out{display:block;color:#fff;font:600 14px Archivo,Verdana,sans-serif;margin-top:8px;word-break:break-all}'+
'@media (max-width:560px){.blushare{margin-left:8px}.blushare>button.bs-main{font-size:19px;padding:9px 14px 8px;min-height:44px}.blushare .bs-panel{width:min(250px,86vw)}}';
var st=document.createElement('style');st.id='blushare-css';st.textContent=css;document.head.appendChild(st);

function build(){
 var group=document.querySelector('[role="group"][aria-label="Language / Idioma"]');
 if(!group||document.querySelector('.blushare'))return;
 var w=document.createElement('div');w.className='blushare';
 w.innerHTML='<button type="button" class="bs-main" aria-haspopup="true" aria-expanded="false"></button>'+
  '<div class="bs-panel" hidden><b class="bs-head"></b>'+
  '<a class="bs-wa" target="_blank" rel="noopener">WhatsApp</a>'+
  '<a class="bs-x" target="_blank" rel="noopener">X</a>'+
  '<a class="bs-fb" target="_blank" rel="noopener">Facebook</a>'+
  '<button type="button" class="bs-copy"></button>'+
  '<a class="bs-page" target="_blank" rel="noopener" href="'+FB_PAGE+'"></a>'+
  '<span class="bs-out" role="status"></span></div>';
 group.parentNode.insertBefore(w,group.nextSibling);
 group.style.flexShrink='0';
 var par=group.parentNode,cs=getComputedStyle(par);if(cs.display.indexOf('flex')>-1){par.style.flexWrap='wrap';par.style.rowGap='8px'}
 var main=w.querySelector('.bs-main'),panel=w.querySelector('.bs-panel'),out=w.querySelector('.bs-out');
 function text(){var t=L[lang()],u=url(),s=say();
  main.textContent=t.btn;main.setAttribute('aria-label',t.aria);
  w.querySelector('.bs-head').textContent=t.head;
  w.querySelector('.bs-copy').textContent=t.copy;
  w.querySelector('.bs-page').textContent=t.page;
  w.querySelector('.bs-wa').href='https://wa.me/?text='+encodeURIComponent(s+' '+u);
  w.querySelector('.bs-x').href='https://x.com/intent/post?text='+encodeURIComponent(s)+'&url='+encodeURIComponent(u);
  w.querySelector('.bs-fb').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u);
 }
 function open(v){if(v){var r=main.getBoundingClientRect();if(r.right<260){panel.style.left='0';panel.style.right='auto'}else{panel.style.left='auto';panel.style.right='0'}}panel.hidden=!v;main.setAttribute('aria-expanded',v?'true':'false');if(!v)out.textContent=''}
 main.addEventListener('click',function(){
  var phone=navigator.share&&(('ontouchstart' in window)||navigator.maxTouchPoints>0);
  if(phone){navigator.share({title:document.title,text:say(),url:url()}).catch(function(e){if(e&&e.name!=='AbortError')open(true)});return}
  open(panel.hidden);
 });
 w.querySelector('.bs-copy').addEventListener('click',function(){var t=L[lang()],s=say()+' '+url();
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){out.textContent=t.copied},function(){out.textContent=t.copyme+url()})}else{out.textContent=t.copyme+url()}
 });
 document.addEventListener('click',function(e){if(!w.contains(e.target))open(false)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){open(false)}});
 text();
 new MutationObserver(text).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('blu-lang',function(){setTimeout(text,0)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
