(function(){
'use strict';
var LANGS={"fr":"Français","en":"English","it":"Italiano","es":"Español","de":"Deutsch","ru":"Русский","tr":"Türkçe","id":"Bahasa Indonesia","zh-CN":"简体中文","hi":"हिन्दी"};
var root=document.documentElement,menu=document.getElementById('zad-language-menu'),trigger=document.getElementById('zad-language-trigger');
if(!menu||!trigger)return;
var storageKey='zad_home_language_v1',originals=new WeakMap(),currentMap={},observer=null;
var codes={'fr':'fr','en':'en','it':'it','es':'es','de':'de','ru':'ru','tr':'tr','id':'id','zh-CN':'zh-CN','hi':'hi'};
function isSacredNode(n){var p=n.parentElement;return !!(p&&p.closest('#at,#ht,#as,#hs'))}
function translateTextNode(n){
 if(!n||!n.parentNode||isSacredNode(n))return;
 if(!originals.has(n))originals.set(n,n.nodeValue);
 var original=originals.get(n),trim=original.trim();
 if(!trim)return;
 if(currentMap[trim]!==undefined)n.nodeValue=original.replace(trim,currentMap[trim]);
 else if(!root.lang||root.lang==='ar')n.nodeValue=original;
}
function applyMap(map,code){
 currentMap=map||{};
 root.lang=code==='zh-CN'?'zh-CN':code;
 root.dir='ltr';
 document.body.dir='ltr';
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(translateTextNode);
 document.querySelectorAll('[data-home-placeholder]').forEach(function(el){var key=el.getAttribute('data-home-placeholder');if(!el.dataset.homePlaceholderOriginal)el.dataset.homePlaceholderOriginal=el.getAttribute('placeholder')||'';el.setAttribute('placeholder',currentMap[key]||el.dataset.homePlaceholderOriginal)});
 document.querySelectorAll('[data-home-aria]').forEach(function(el){var key=el.getAttribute('data-home-aria');if(!el.dataset.homeAriaOriginal)el.dataset.homeAriaOriginal=el.getAttribute('aria-label')||'';el.setAttribute('aria-label',currentMap[key]||el.dataset.homeAriaOriginal)});
}
function setArabic(){
 currentMap={};root.lang='ar';root.dir='rtl';document.body.dir='rtl';
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){if(originals.has(n))n.nodeValue=originals.get(n)});
 document.querySelectorAll('[data-home-placeholder]').forEach(function(el){el.setAttribute('placeholder',el.dataset.homePlaceholderOriginal||'')});
 document.querySelectorAll('[data-home-aria]').forEach(function(el){el.setAttribute('aria-label',el.dataset.homeAriaOriginal||'')});
}
function closeMenu(){menu.hidden=true;trigger.setAttribute('aria-expanded','false')}
function setButtonLabel(code){trigger.querySelector('.zad-language-current').textContent=code==='ar'?'العربية':LANGS[code]||'العربية'}
function choose(code){
 if(code==='ar'){setArabic();try{localStorage.setItem(storageKey,'ar')}catch(e){}setButtonLabel('ar');closeMenu();return}
 fetch('./translations/home/'+code+'.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('translation unavailable');return r.json()}).then(function(map){
 applyMap(map,code);try{localStorage.setItem(storageKey,code)}catch(e){}setButtonLabel(code);closeMenu();
 }).catch(function(){closeMenu();if(typeof window.zadToast==='function')window.zadToast('تعذّر تحميل ملف اللغة. تحقق من اتصالك.');else alert('تعذّر تحميل ملف اللغة. تحقق من اتصالك.')});
}
Object.keys(LANGS).forEach(function(code){
 var b=document.createElement('button');b.type='button';b.className='zad-language-option';b.setAttribute('role','menuitem');b.dataset.lang=code;
 var flag={'fr':'🇫🇷','en':'🇬🇧','it':'🇮🇹','es':'🇪🇸','de':'🇩🇪','ru':'🇷🇺','tr':'🇹🇷','id':'🇮🇩','zh-CN':'🇨🇳','hi':'🇮🇳'}[code];
 b.innerHTML='<span aria-hidden="true">'+flag+'</span><span>'+LANGS[code]+'</span>';b.addEventListener('click',function(){choose(code)});menu.appendChild(b);
});
var ar=document.createElement('button');ar.type='button';ar.className='zad-language-option';ar.setAttribute('role','menuitem');ar.innerHTML='<span aria-hidden="true">🇩🇿</span><span>العربية</span>';ar.addEventListener('click',function(){choose('ar')});menu.appendChild(ar);
trigger.addEventListener('click',function(e){e.stopPropagation();var open=menu.hidden;menu.hidden=!open;trigger.setAttribute('aria-expanded',String(open))});
document.addEventListener('click',function(e){if(!menu.contains(e.target)&&!trigger.contains(e.target))closeMenu()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
observer=new MutationObserver(function(records){records.forEach(function(rec){rec.addedNodes.forEach(function(n){if(n.nodeType===3)translateTextNode(n);else if(n.nodeType===1){var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),arr=[];while(w.nextNode())arr.push(w.currentNode);arr.forEach(translateTextNode)}})})});
observer.observe(document.body,{childList:true,subtree:true});
var saved='ar';try{saved=localStorage.getItem(storageKey)||'ar'}catch(e){}
if(saved!=='ar'&&LANGS[saved])choose(saved);else setArabic();
})();