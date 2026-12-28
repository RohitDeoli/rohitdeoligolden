(function(){
var P=window.GH_PRODUCTS||[];
var CATS=[["Earrings","earrings"],["Necklaces","necklaces"],["Bracelets","bracelets"],["Rings","rings"],["Sets","sets"]];
function money(n){return '₹'+n.toLocaleString('en-IN',{minimumFractionDigits:0})}
function img(u,w){return u.split('?')[0]+'?width='+(w||600)}
function card(p){return '<li><a class="gh-card" href="product.html?h='+p.h+'"><div class="gh-card__media"><img class="gh-card__img" loading="lazy" src="'+img(p.i[0])+'" alt="'+p.t+'">'+(p.i[1]?'<img class="gh-card__img gh-card__img--alt" loading="lazy" src="'+img(p.i[1])+'" alt="">':'')+'</div><div class="gh-card__body"><h3 class="gh-card__title">'+p.t+'</h3><p class="gh-card__price"><span>'+money(p.p)+'</span></p></div></a></li>'}
function byType(y){return P.filter(function(p){return p.y.toLowerCase()===y})}
function slugType(h){for(var i=0;i<CATS.length;i++)if(CATS[i][1]===h)return CATS[i][0];return null}
function list(key){if(key==='new-arrivals')return P.slice(0);if(key==='gifts')return P.filter(function(p){return p.p<1200}).sort(function(a,b){return a.p-b.p});if(key==='all')return P.slice(0);return byType(key)}
function title(key){return key==='new-arrivals'?'New Arrivals':key==='gifts'?'Gifts Under ₹1,199':key==='all'?'Shop All':slugType(key)||'Shop'}
var $=function(s){return document.querySelector(s)};
var q=new URLSearchParams(location.search);
// shared nav
var nav=$('#gh-nav-list');if(nav){nav.innerHTML='<li><a href="collection.html?c=new-arrivals">New Arrivals</a></li>'+CATS.map(function(c){return '<li><a href="collection.html?c='+c[1]+'">'+c[0]+'</a></li>'}).join('')+'<li><a href="collection.html?c=gifts">Gifts Under ₹1,199</a></li>'}
var m=document.querySelector('[data-gh-menu]');if(m)m.addEventListener('click',function(){document.body.classList.toggle('gh-nav-open')});
// home
if($('#home-cats')){
  $('#home-cats').innerHTML=CATS.map(function(c){var f=byType(c[1])[0];return f?'<li><a class="gh-cat" href="collection.html?c='+c[1]+'"><div class="gh-cat__media"><img loading="lazy" src="'+img(f.i[0],500)+'" alt="'+c[0]+'"></div><h3>'+c[0]+'</h3></a></li>':''}).join('');
  $('#home-new').innerHTML=list('new-arrivals').slice(0,8).map(card).join('');
  $('#home-gifts').innerHTML=list('gifts').slice(0,8).map(card).join('');
  var e=byType('earrings');$('#home-insta').innerHTML=[0,3,6,9,12,15].map(function(i){var p=e[i];return p?'<li><a href="#"><img loading="lazy" src="'+img(p.i[0],500)+'" alt=""><span class="gh-insta__icon">◎</span></a></li>':''}).join('');
  var hn=byType('necklaces')[0];if(hn)$('#hero-img').src=img(hn.i[0],2000);
  var sb=byType('bracelets')[0];if(sb)$('#story-img').src=img(sb.i[0],1200);
}
// collection
if($('#col-grid')){
  var key=q.get('c')||'all',items=list(key);
  document.title=title(key)+' | GoldenHues';$('#col-title').textContent=title(key);$('#col-count').textContent=items.length+' products';
  $('#col-chips').innerHTML='<li><a class="gh-chip'+(key==='all'?' is-active':'')+'" href="collection.html?c=all">All</a></li>'+CATS.map(function(c){return '<li><a class="gh-chip'+(key===c[1]?' is-active':'')+'" href="collection.html?c='+c[1]+'">'+c[0]+'</a></li>'}).join('')+'<li><a class="gh-chip'+(key==='gifts'?' is-active':'')+'" href="collection.html?c=gifts">Gifts</a></li>';
  function draw(){var s=$('#col-sort').value,a=items.slice(0);if(s==='low')a.sort(function(x,y){return x.p-y.p});if(s==='high')a.sort(function(x,y){return y.p-x.p});if(s==='az')a.sort(function(x,y){return x.t.localeCompare(y.t)});$('#col-grid').innerHTML=a.map(card).join('')}
  $('#col-sort').addEventListener('change',draw);draw();
}
// product
if($('#pdp')){
  var p=P.filter(function(x){return x.h===q.get('h')})[0]||P[0];
  document.title=p.t+' | GoldenHues';
  $('#pdp-title').textContent=p.t;$('#pdp-price').textContent=money(p.p);
  $('#pdp-type').textContent=p.y;$('#pdp-type').href='collection.html?c='+p.y.toLowerCase();
  $('#pdp-img').src=img(p.i[0],1000);$('#pdp-img').alt=p.t;
  $('#pdp-thumbs').innerHTML=p.i.map(function(u,i){return '<button type="button" class="gh-pdp__thumb'+(i?'':' is-active')+'" data-src="'+img(u,1000)+'"><img src="'+img(u,160)+'" alt=""></button>'}).join('');
  [].forEach.call(document.querySelectorAll('.gh-pdp__thumb'),function(b){b.onclick=function(){$('#pdp-img').src=b.dataset.src;[].forEach.call(document.querySelectorAll('.gh-pdp__thumb'),function(x){x.classList.remove('is-active')});b.classList.add('is-active')}});
  var rel=byType(p.y.toLowerCase()).filter(function(x){return x.h!==p.h});
  $('#rel-title').textContent='More '+p.y;$('#rel-link').href='collection.html?c='+p.y.toLowerCase();
  $('#rel-grid').innerHTML=rel.slice(0,8).map(card).join('');
  $('#more-grid').innerHTML=P.filter(function(x){return x.h!==p.h}).slice(0,4).map(card).join('');
  $('#pdp-add').onclick=function(){var t=$('#gh-toast');t.classList.add('is-on');setTimeout(function(){t.classList.remove('is-on')},2200)};
}
})();
