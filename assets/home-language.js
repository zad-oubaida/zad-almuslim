(function(){
'use strict';
var LANGS={"fr":"Français","en":"English","it":"Italiano","es":"Español","de":"Deutsch","ru":"Русский","tr":"Türkçe","id":"Bahasa Indonesia","zh-CN":"简体中文","hi":"हिन्दी"};
var root=document.documentElement,menu=document.getElementById('zad-language-menu'),trigger=document.getElementById('zad-language-trigger');
if(!menu||!trigger)return;
var storageKey='zad_home_language_v1',originals=new WeakMap(),currentMap={};
function protectedText(n){var p=n.parentElement;return !!(p&&p.closest('#at,#ht,#as,#hs'))}
function translateNode(n){if(!n||!n.parentNode||protectedText(n))return;if(!originals.has(n))originals.set(n,n.nodeValue);var original=originals.get(n),trim=original.trim();if(!trim)return;n.nodeValue=currentMap[trim]!==undefined?original.replace(trim,currentMap[trim]):original}
function translateAttrs(){document.querySelectorAll('[data-home-placeholder]').forEach(function(el){var k=el.getAttribute('data-home-placeholder');if(!el.dataset.homePlaceholderOriginal)el.dataset.homePlaceholderOriginal=el.getAttribute('placeholder')||'';el.setAttribute('placeholder',currentMap[k]||el.dataset.homePlaceholderOriginal)});document.querySelectorAll('[data-home-aria]').forEach(function(el){var k=el.getAttribute('data-home-aria');if(!el.dataset.homeAriaOriginal)el.dataset.homeAriaOriginal=el.getAttribute('aria-label')||'';el.setAttribute('aria-label',currentMap[k]||el.dataset.homeAriaOriginal)})}
function walkAll(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(translateNode);translateAttrs()}
function setDirection(code){root.lang=code==='ar'?'ar':code;root.dir=code==='ar'?'rtl':'ltr';document.body.dir=root.dir}
function close(){menu.hidden=true;trigger.setAttribute('aria-expanded','false')}
function label(code){trigger.querySelector('.zad-language-current').textContent=code==='ar'?'العربية':LANGS[code]||'العربية'}
function choose(code){if(code==='ar'){currentMap={};setDirection('ar');walkAll();try{localStorage.setItem(storageKey,'ar')}catch(e){}label('ar');close();return}fetch('./translations/home/'+code+'.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('missing');return r.json()}).then(function(map){currentMap=map||{};setDirection(code);walkAll();try{localStorage.setItem(storageKey,code)}catch(e){}label(code);close()}).catch(function(){close();alert('تعذّر تحميل ملف اللغة. تحقق من اتصالك ثم حاول مجددًا.')})}
var flags={'fr':'🇫🇷','en':'🇬🇧','it':'🇮🇹','es':'🇪🇸','de':'🇩🇪','ru':'🇷🇺','tr':'🇹🇷','id':'🇮🇩','zh-CN':'🇨🇳','hi':'🇮🇳'};
Object.keys(LANGS).forEach(function(code){var b=document.createElement('button');b.type='button';b.className='zad-language-option';b.setAttribute('role','menuitem');b.innerHTML='<span aria-hidden="true">'+flags[code]+'</span><span>'+LANGS[code]+'</span>';b.addEventListener('click',function(){choose(code)});menu.appendChild(b)});
var ar=document.createElement('button');ar.type='button';ar.className='zad-language-option';ar.setAttribute('role','menuitem');ar.innerHTML='<span aria-hidden="true">🇩🇿</span><span>العربية</span>';ar.addEventListener('click',function(){choose('ar')});menu.appendChild(ar);
trigger.addEventListener('click',function(e){e.stopPropagation();var open=menu.hidden;menu.hidden=!open;trigger.setAttribute('aria-expanded',String(open))});
document.addEventListener('click',function(e){if(!menu.contains(e.target)&&!trigger.contains(e.target))close()});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
var observer=new MutationObserver(function(records){records.forEach(function(rec){rec.addedNodes.forEach(function(n){if(n.nodeType===3)translateNode(n);else if(n.nodeType===1){var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(translateNode)}})})});observer.observe(document.body,{childList:true,subtree:true,characterData:true});
var saved='ar';try{saved=localStorage.getItem(storageKey)||'ar'}catch(e){}if(saved!=='ar'&&LANGS[saved])choose(saved);else{setDirection('ar');walkAll()}
})();