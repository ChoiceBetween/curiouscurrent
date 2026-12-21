(function(){
var card=p=>{var a=document.createElement('a');a.className='card';a.href='/posts/'+p.slug+'.html';var i=new Image();i.src=p.image||'/uploads/cover.svg';i.alt='';var h=document.createElement('h3');h.textContent=p.title;a.append(i,h);return a};
var list=document.querySelector('[data-list]'),rel=document.querySelector('[data-related]');
if(list||rel)fetch('/data/posts.json',{cache:'no-store'}).then(r=>r.json()).then(all=>{
if(list)list.append(...all.slice(0,+list.dataset.list||all.length).map(card));
if(rel){var o=all.filter(p=>p.slug!=rel.dataset.related).slice(0,3);if(o.length){rel.innerHTML='<h2>Related articles</h2><div class="grid"></div>';rel.lastChild.append(...o.map(card))}}});
var f=document.querySelector('form[data-mail]');if(f)f.onsubmit=e=>{e.preventDefault();location.href='mailto:'+f.dataset.mail+'?subject=Message from '+encodeURIComponent(f.n.value)+'&body='+encodeURIComponent(f.m.value)};
if(window.IntersectionObserver){var io=new IntersectionObserver(l=>l.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('wait');io.observe(el)})}
})();
(function(){var b=document.createElement('div');b.className='bar';document.body.append(b);
addEventListener('scroll',function(){var m=document.documentElement.scrollHeight-innerHeight;b.style.transform='scaleX('+(m>0?scrollY/m:0)+')'},{passive:true})})();
