(function(){
var d=document,root=d.documentElement;
function q(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s));}
/* drawer */
var drawer=d.getElementById('mob-drawer'),ov=d.getElementById('mob-overlay'),burger=d.querySelector('.burger');
function openD(){drawer.classList.add('open');ov.classList.add('open');root.style.overflow='hidden';burger.setAttribute('aria-expanded','true');}
function closeD(){drawer.classList.remove('open');ov.classList.remove('open');root.style.overflow='';burger.setAttribute('aria-expanded','false');}
if(burger&&drawer){burger.addEventListener('click',openD);ov.addEventListener('click',closeD);var cl=d.querySelector('.mob-close');if(cl)cl.addEventListener('click',closeD);
d.addEventListener('keydown',function(e){if(e.key==='Escape')closeD();});
q('a',drawer).forEach(function(a){a.addEventListener('click',closeD);});
window.addEventListener('resize',function(){if(window.innerWidth>768)closeD();});}
/* faq */
q('.faq-q').forEach(function(b){b.addEventListener('click',function(){
var item=b.closest('.faq-item'),a=item.querySelector('.faq-a'),open=item.classList.toggle('open');
b.setAttribute('aria-expanded',open?'true':'false');a.style.maxHeight=open?a.scrollHeight+'px':'0';});});
q('.faq-a').forEach(function(a){a.style.maxHeight='0';});
/* tabs */
q('.tabs').forEach(function(t){
var btns=q('[role=tab]',t),panels=q('[role=tabpanel]',t);
function sel(i,focus){btns.forEach(function(b,j){b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1;});panels.forEach(function(p,j){if(j===i)p.removeAttribute('hidden');else p.setAttribute('hidden','');});if(focus)btns[i].focus();}
btns.forEach(function(b,i){b.tabIndex=i===0?0:-1;b.addEventListener('click',function(){sel(i);});
b.addEventListener('keydown',function(e){var n=btns.length;if(e.key==='ArrowRight'){e.preventDefault();sel((i+1)%n,true);}else if(e.key==='ArrowLeft'){e.preventDefault();sel((i-1+n)%n,true);}else if(e.key==='Home'){e.preventDefault();sel(0,true);}else if(e.key==='End'){e.preventDefault();sel(n-1,true);}});});
});
})();
