
(function(){
var IMG="assets/b5856f8a.webp",R=matchMedia('(prefers-reduced-motion:reduce)').matches,G=window.gsap;
document.querySelectorAll('.si').forEach(function(i){i.src=IMG});
var $=function(s,e){return (e||document).querySelector(s)},$$=function(s,e){return [].slice.call((e||document).querySelectorAll(s))};
// rate chart data
var D=[["Cuts",[["Hair Cut","150"],["Stylist Cutting","200"],["Children Hair Cut","150"]]],
["Shave &amp; Brows",[["Special Shaving","100"],["Simple Shaving","50"],["Shaving Trimming","100"],["Eye Brow Set","100"]]],
["Hair",[["Hair Wash","50"],["Head Massage","50"],["Oil Massage","200"],["Hair Colour","300 / 500","Garnier / L’Oréal"],["Hair Spa","700 / 800","L’Oréal / Matrix"],["Hair Straightening","1500 / 1200","L’Oréal / Stick"]]],
["Skin &amp; Body",[["Face Wash","200 / 100","Shahnaz / Garnier"],["Face Massage","500 / 400 / 500","Shahnaz / Lotus / Oxi"],["Facial","600 / 500 / 1000 / 600","Shahnaz / Lotus / Oxi / Fame Gold"],["Oxi Facial","1000"],["Oxi Bleach","400"],["Raga De-Tan","500"],["O3 De-Tan","700"],["Body Massage","150"]]],
["Hands &amp; Feet",[["Pedicure","500"],["Pedicure &amp; Manicure","800"]]]];
var TI=$$('.tc .im').map(function(i){return i.src});
var RP=["assets/f850377b.webp", "assets/df00dd78.webp", "assets/a88b487a.webp", "assets/754fe1b2.webp", "assets/0424b9f4.webp", "assets/e089c917.webp", "assets/c380c809.webp", "assets/c9c29f1e.webp", "assets/aafedeac.webp", "assets/489b37ba.webp", "assets/a22ac0b5.webp", "assets/3749ece1.webp", "assets/9485b0b7.webp"];
var RG=[[2,1],[3,1],[1,2,1,1,1],[4,3,1],[2]],pi=0;
($('#rates')||{}).innerHTML=D.map(function(g,x){var at=0;return '<div class="grp rv"><h3 class="d">'+g[0]+'</h3>'+RG[x].map(function(n){var rows=g[1].slice(at,at+=n);return '<div class="sv"><img loading="lazy" decoding="async" alt="'+rows.map(function(r){return r[0]}).join(', ')+'" src="'+RP[pi++]+'"><ul class="rate">'+rows.map(function(r){return '<li><span class="nm">'+r[0]+(r[2]?'<small>'+r[2]+'</small>':'')+'</span><span class="pr">₹'+r[1]+'</span></li>'}).join('')+'</ul></div>'}).join('')+'</div>'}).join('')+'<p class="note">Rates as displayed in the shop. Prices may change. Please confirm on call.</p>';
// word split
var man=$('#man')||document.createElement('p');[].slice.call(man.childNodes).forEach(function(c){var h=c.nodeType===1;var t=c.textContent;if(!t)return;var f=document.createDocumentFragment();t.split(/(\s+)/).forEach(function(x){if(!x.trim()){f.appendChild(document.createTextNode(x));return}var s=document.createElement('span');s.className='w'+(h?' h':'');s.textContent=x;f.appendChild(s)});c.replaceWith(f)});
var words=$$('.w',man);
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
function arm(p){$$('.rv',p).forEach(function(e){e.classList.remove('in');io.observe(e)});
  $$('[data-n]',p).forEach(function(b){var t=+b.dataset.n,d=+b.dataset.d||0,o={v:0};if(!G||R){b.textContent=t.toFixed(d);return}b.textContent='0';var once=new IntersectionObserver(function(x){if(x[0].isIntersecting){once.disconnect();G.to(o,{v:t,duration:2,ease:'power3.out',onUpdate:function(){b.textContent=o.v.toFixed(d)}})}});once.observe(b)})}
function heroIn(){if(G&&!R)G.fromTo('h1 .ln>span',{yPercent:110},{yPercent:0,duration:1.3,ease:'expo.out',stagger:.14,delay:(firstIn?1.55:.1),onStart:function(){firstIn=false}});}
// reviews carousel
var GI='<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
var ST='<svg viewBox="0 0 24 24"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.6 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>';
function stars(){var s='';for(var i=0;i<5;i++)s+='<span class="sx" style="--i:'+i+'">'+ST+'</span>';return '<span class="stars" role="img" aria-label="5 out of 5 stars">'+s+'</span>'}
$$('[data-stars]').forEach(function(e){e.innerHTML=stars()});
$$('[data-pst]').forEach(function(e){var sc=+e.dataset.pst,h='';for(var i=0;i<5;i++){var f=Math.max(0,Math.min(1,sc-i))*100;h+='<span class="ps" style="--i:'+i+'">'+ST+'<span class="pf" style="width:'+f+'%">'+ST+'</span></span>'}e.innerHTML=h});
var RV=[['Amit Raj',1,'11 reviews · 1 photo','2 weeks ago',['New'],''],['Debanjan Das (Tintin)',0,'10 reviews · 5 photos','a month ago',[],'Nice saloon nice guys'],['Huzail',1,'22 reviews','a month ago',[],''],['Anupam Chanda',1,'36 reviews · 6 photos','2 months ago',['₹100–200'],''],['Krishnam Mehra',1,'20 reviews · 7 photos','3 months ago',['₹100–200'],'Awsome service']];
function card(r,i){return '<article class="rcd"><div class="rh"><span class="av a'+(i%2)+'">'+r[0].charAt(0)+'</span><div class="rn"><b>'+r[0]+'</b>'+(r[1]?'<em>Local Guide</em>':'')+'<small>'+r[2]+' · '+r[3]+'</small></div><span class="gi">'+GI+'</span></div><div class="rs">'+stars()+r[4].map(function(c){return '<span class="chip">'+c+'</span>'}).join('')+'</div>'+(r[5]?'<p class="rq">“'+r[5]+'”</p>':'<p class="rq nq">Left a 5-star rating</p>')+'<div class="rf"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>Verified on Google</div></article>'}
var cars=[],lastT=0,canHover=matchMedia('(hover:hover)').matches;
function carInit(el){var c=el._c;
  if(!c){c=el._c={el:el,pos:0,set:0,rs:0,hold:false,press:false,hov:false,wu:0,vis:true};
    var S=RV.map(card).join('');S+=S;el.innerHTML='<div class="trk">'+S+S+S+'</div>';c.cards=[].slice.call(el.querySelectorAll('.rcd'));
    new IntersectionObserver(function(e){c.vis=e[0].isIntersecting}).observe(el);
    el.addEventListener('touchstart',function(){c.press=true},{passive:true});
    ['touchend','touchcancel'].forEach(function(n){el.addEventListener(n,function(){c.press=false},{passive:true})});
    el.addEventListener('wheel',function(){c.wu=performance.now()+900},{passive:true});
    if(canHover){el.addEventListener('mouseenter',function(){c.hov=true});el.addEventListener('mouseleave',function(){c.hov=false})}
    var dx=0,sl=0,dr=false;
    el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dr=true;dx=e.clientX;sl=el.scrollLeft;c.press=true;try{el.setPointerCapture(e.pointerId)}catch(x){}el.classList.add('gr')});
    el.addEventListener('pointermove',function(e){if(dr)el.scrollLeft=sl-(e.clientX-dx)});
    var up=function(){if(!dr)return;dr=false;c.press=false;el.classList.remove('gr')};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    cars.push(c)}
  c.w=el.firstChild.scrollWidth/3;
  if(!c.init){c.init=1;el.scrollLeft=c.w;c.pos=c.set=el.scrollLeft}}
function tick(t){var dt=Math.min(40,t-(lastT||t));lastT=t;
  cars.forEach(function(c){var el=c.el;if(!c.w||!el.offsetParent)return;
    var hold=c.press||c.hov||t<c.wu;if(c.hold&&!hold)c.rs=t+900;c.hold=hold;
    var sl=el.scrollLeft;if(Math.abs(sl-c.set)>1.5)c.pos=sl;
    var moved=false,w=c.w;
    if(!hold&&!R&&c.vis){var k=Math.min(1,Math.max(0,(t-c.rs)/1800)),add=.04*dt*k*k*(3-2*k);if(add>.001){c.pos+=add;moved=true}else c.pos=sl}else c.pos=sl;
    if(c.pos>=2*w){c.pos-=w;moved=true}else if(c.pos<.4*w){c.pos+=w;moved=true}
    if(moved)el.scrollLeft=c.pos;
    c.set=el.scrollLeft;
    if(c.vis){var cx=innerWidth/2,q=c.cards.map(function(d){var r=d.getBoundingClientRect();return Math.min(1,Math.abs(r.left+r.width/2-cx)/innerWidth)});
      c.cards.forEach(function(d,i){d.style.transform='scale('+(1-q[i]*.1).toFixed(3)+')';d.style.opacity=(1-q[i]*.55).toFixed(2)})}
  })}
(function L(t){tick(t||0);requestAnimationFrame(L)})(0);
addEventListener('resize',function(){cars.forEach(function(c){if(c.el.offsetParent&&c.w){var f=c.pos/c.w;c.w=c.el.firstChild.scrollWidth/3;c.pos=f*c.w;c.el.scrollLeft=c.pos;c.set=c.el.scrollLeft}})});
// open / closed (Kolkata time, 8:00 AM to 10:00 PM daily)
var stE=$('#st');
function stat(){var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),h=0,m=0;f.forEach(function(x){if(x.type==='hour')h=+x.value%24;if(x.type==='minute')m=+x.value});
  var mn=h*60+m,op=mn>=480&&mn<1320,left=1320-mn;
  stE.className='st '+(op?'o':'c');
  stE.innerHTML='<i></i><b>'+(op?'Open':'Closed')+'</b><small>'+(op?(left<=60?'closes in '+left+' min':'till 10 PM'):'opens 8 AM')+'</small>'}
stat();setInterval(stat,30000);
// extreme layer
var firstIn=true,pre=$('#pre'),pn=$('#pn');
if(!pre){firstIn=false}else if(G&&!R){var po={v:0};G.to(po,{v:100,duration:1.5,ease:'power2.inOut',onUpdate:function(){var n=Math.round(po.v);pn.textContent=('00'+n).slice(-3);pre.querySelector('i').style.width=n+'%'},onComplete:function(){G.to(pre,{yPercent:-100,duration:.9,ease:'expo.inOut',onComplete:function(){pre.remove()}})}})}else{pre.remove();firstIn=false}
$$('.hi').forEach(function(i,k){i.src=[IMG,RP[0],RP[3],RP[2]][k];if(k)i.style.objectPosition=['','65% 50%','50% 50%','50% 50%'][k]});
var hz=$('#hz'),rail=$('.rail',hz),pns=$$('.pn',hz),prg=$('.prg i',hz);
function hzf(){if(!hz||!hz.offsetParent)return;var r=hz.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))),dx=rail.scrollWidth-innerWidth;rail.style.transform='translate3d('+(-p*dx)+'px,0,0)';prg.style.width=(p*100)+'%';pns.forEach(function(n){var b=n.getBoundingClientRect(),c=b.left+b.width/2-innerWidth/2;n.querySelector('img').style.transform='translateX('+(-c*.12).toFixed(1)+'px)';n.classList.toggle('on',Math.abs(c)<innerWidth*.28)})}
addEventListener('scroll',hzf,{passive:true});addEventListener('resize',hzf);
var hx=.5,hy=.5,tx=.5,ty=.5,pv=0,vel=0,home=$('.pg[data-p="home"]'),lns=$$('h1 .ln'),oo=$('h1 .out'),shp=$('.shop'),mqe=$('.mq'),cv=$('#pc'),cx=cv&&cv.getContext('2d'),P=[],W=0,H=0;
addEventListener('pointermove',function(e){tx=e.clientX/innerWidth;ty=e.clientY/innerHeight},{passive:true});
function rs(){if(!cv)return;W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}
if(!R){rs();addEventListener('resize',rs);for(var q=0;q<70;q++)P.push({x:Math.random()*1600,y:Math.random()*1000,v:.2+Math.random()*.6,r:.6+Math.random()*1.8})}
function pf(){if(!W){rs()}cx.clearRect(0,0,W,H);var mx=hx*innerWidth,my=hy*innerHeight+scrollY;P.forEach(function(p){p.y-=p.v;p.x+=Math.sin(p.y*.01)*.3;var dx=p.x-mx,dy=p.y-my,d=Math.sqrt(dx*dx+dy*dy)||1;if(d<150){p.x+=dx/d*(150-d)*.06;p.y+=dy/d*(150-d)*.06}if(p.y<-10){p.y=H+10;p.x=Math.random()*W}if(p.x>W)p.x=0;if(p.x<0)p.x=W;cx.fillStyle='rgba(255,214,10,'+(.25+p.r*.2).toFixed(2)+')';cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()})}
(function fx(){hx+=(tx-hx)*.08;hy+=(ty-hy)*.08;var y=scrollY;vel+=((y-pv)-vel)*.12;pv=y;
  if(mqe)mqe.style.setProperty('--v',Math.max(-14,Math.min(14,vel*.3)).toFixed(2));
  if(!R&&home&&home.classList.contains('on')&&y<innerHeight*1.2){lns.forEach(function(s,i){s.style.translate=((hx-.5)*(i-1)*24).toFixed(1)+'px 0'});var r=oo.getBoundingClientRect();oo.style.setProperty('--mx',(hx*innerWidth-r.left).toFixed(0)+'px');oo.style.setProperty('--my',(hy*innerHeight-r.top).toFixed(0)+'px');shp.style.translate=((.5-hx)*40).toFixed(1)+'px '+((.5-hy)*40).toFixed(1)+'px';pf()}
  requestAnimationFrame(fx)})();
$$('.tc').forEach(function(c){c.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transition='transform .1s';c.style.transform='perspective(800px) rotateY('+(x*12)+'deg) rotateX('+(-y*12)+'deg)'});c.addEventListener('pointerleave',function(){c.style.transition='';c.style.transform=''})});
var menu=$('#menu'),mb=$('#mb');
function setMenu(o){menu.classList.toggle('on',o);document.documentElement.classList.toggle('lock',o);mb.textContent=o?'Close ×':'Menu +';mb.setAttribute('aria-expanded',o)}
mb.onclick=function(){setMenu(!menu.classList.contains('on'))};
addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
addEventListener('pageshow',function(){setMenu(false)});
var pg=$('.pg.on');arm(pg);$$('.rcar',pg).forEach(carInit);if(pg.dataset.p==='home')heroIn();
var bk=$('#bk');if(bk)bk.addEventListener('submit',function(e){e.preventDefault();var f=bk.elements;
  location.href='https://wa.me/919007915500?text='+encodeURIComponent('Hello, I am '+f.n.value.trim()+'. I would like '+f.s.value+' on '+f.d.value+'. Please confirm availability.')});
// scroll fx
var bar=$('.bar');
addEventListener('scroll',function(){var h=document.documentElement,y=scrollY,m=h.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?y/m:0)+')';
  var hp=$('.pg.on');if(hp.dataset.p==='home'){var im=$('.shop img');if(im)im.style.transform='translateY('+(-y*.06)+'px)';var gl=$('.glow');gl.style.transform='translateY('+(y*.25)+'px) scale('+(1+y/2000)+')';
    var r=man.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.8-r.top)/(r.height+innerHeight*.3))),k=Math.round(p*words.length);words.forEach(function(w,i){w.classList.toggle('on',i<k)})}},{passive:true});
if($('#reel')){// reel (always looping, no controls)
var rl=$('#reel'),rv=$('#rv');
function pl(){var q=rv.play();if(q&&q.catch)q.catch(function(){})}
pl();document.addEventListener('visibilitychange',function(){if(!document.hidden)pl()});
new IntersectionObserver(function(e){if(e[0].isIntersecting)pl()},{threshold:.1}).observe(rl);
addEventListener('scroll',function(){if(!rl.offsetParent)return;var r=rl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.9)));rl.firstElementChild.nextElementSibling.style.clipPath='inset('+((1-p)*8)+'vw round '+((1-p)*28)+'px)'},{passive:true});
}
// cursor
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&G){var c=$('.cur2'),qx=G.quickTo(c,'x',{duration:.25}),qy=G.quickTo(c,'y',{duration:.25});addEventListener('mousemove',function(e){qx(e.clientX-7);qy(e.clientY-7)});
  document.addEventListener('mouseover',function(e){G.to(c,{scale:e.target.closest('a,button,.rate li,.tc')?3.2:1,duration:.3})})}
})();

addEventListener('pointermove',function(e){if(e.pointerType==='mouse')document.documentElement.classList.add('moved')});
