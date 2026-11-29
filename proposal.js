(function(){
var w=document.getElementById('w'),p='';[['pa',0],['pb',2*Math.PI/3],['pc',4*Math.PI/3]].forEach(function(a){var d='';for(var x=0;x<=3600;x+=15){d+=(x?'L':'M')+x+' '+(300-215*Math.sin(2*Math.PI*x/600+a[1])).toFixed(1)}p+='<path class="'+a[0]+'" d="'+d+'"/>'});w.innerHTML=p;
var S=[["Standby",[0,0,0,0],"All PLC outputs are OFF after initialisation. The system waits for the Start button."],
["Star start",[1,1,0,0],"Start pressed: KM1 (main) and KM2 (star) close. Windings are in star connection, so each winding sees 1/√3 of line voltage and starting current is much lower. Timer T1 runs."],
["Delta run",[1,0,1,0],"When T1 expires the PLC drops KM2 and closes KM3. The motor runs in delta at full voltage and rated power and torque."],
["Safety delay",[0,0,0,0],"Stop pressed: KM3 and KM1 open and the motor is disconnected from the AC supply. A short safety delay guarantees the AC contactors are fully open before braking."],
["DC braking",[0,1,0,1],"KM4 (braking) and KM2 (star) close. The rectifier injects DC into the stator, creating a static field that brakes the rotor. Timer T2 sets how long this lasts."],
["Stopped",[0,0,0,0],"T2 expires and KM4 opens. DC injection ends so the winding is not overheated, and the motor is at standstill."]];
var st=document.getElementById('steps'),k=document.getElementById('kms'),ds=document.getElementById('desc'),N=['KM1','KM2','KM3','KM4'],L=['Main','Star','Delta','Braking'];
k.innerHTML=N.map(function(n,i){return '<div class="km"><small>'+L[i]+'</small>'+n+'</div>'}).join('');
function go(i){[].forEach.call(st.children,function(b,j){b.classList.toggle('on',i===j);b.setAttribute('aria-selected',i===j)});[].forEach.call(k.children,function(e,j){e.classList.toggle('on',!!S[i][1][j])});ds.textContent=S[i][2]}
S.forEach(function(s,i){var b=document.createElement('button');b.textContent=(i+1)+'. '+s[0];b.setAttribute('role','tab');b.onclick=function(){go(i);clearInterval(t)};st.appendChild(b)});
var cur=0,t=setInterval(function(){cur=(cur+1)%S.length;go(cur)},3600);go(0);
var M=['Nov','Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'],T=[['Guidance',[0,1,2]],['Proposal writing',[0,1,2]],['Proposal defence',[2]],['Build',[]],['Testing &amp; analysis',[]],['Report writing',[]],['Final defence',[]]],g='<span></span>';
M.forEach(function(m,i){g+='<span class="h">'+m+(i<2?" 25":" 26")+'</span>'});
T.forEach(function(r){g+='<span class="t">'+r[0]+'</span>';for(var i=0;i<13;i++)g+='<span class="c'+(r[1].indexOf(i)>-1?' f':'')+'"></span>'});
document.getElementById('gantt').innerHTML=g;
var B=[["Schneider PLC TM221C16R Modicon M221 16 I/O relay output",1,4300000],["Power supply 24 VDC",1,110000],["MCB 1 phase 4A",1,40000],["MCB 3 phase 10A",1,125000],["MCCB 16A",1,400000],["Magnetic contactor Mitsubishi SN-11, 220 V",4,87000],["Rectifier / stud diode",2,40000],["Push button start",1,8000],["Push button stop",1,8000],["Emergency push button",1,25000],["Terminal block",1,16000],["Panel box",1,250000],["DIN rail",1,19000],["Busbar / grounding",1,40000],["Indicator lamp",5,4000],["Cable (10 m)",10,4000],["AC current meter",1,60000],["Thermal overload relay",1,196000]],f=function(n){return 'Rp '+n.toLocaleString('en-US')};
document.getElementById('bud').innerHTML=B.map(function(r,i){return '<tr><td>'+(i+1)+'</td><td>'+r[0]+'</td><td class="r">'+r[1]+'</td><td class="r">'+f(r[2])+'</td><td class="r">'+f(r[1]*r[2])+'</td></tr>'}).join('');
var lb=document.createElement('div');lb.id='lb';lb.innerHTML='<img alt="">';var lx=document.createElement('button');lx.id='lbx';lx.textContent='Close ✕';document.body.append(lb,lx);
function cl(){lb.classList.remove('on');document.body.style.overflow=''}
document.addEventListener('click',function(e){var b=e.target.closest('[data-z]');if(b){var i=b.querySelector('img');lb.firstChild.src=i.src;lb.firstChild.style.background=b.classList.contains('cut')?'transparent':'#fff';lb.firstChild.alt=i.alt;lb.classList.add('on');lb.scrollTop=0;document.body.style.overflow='hidden'}else if(e.target===lb||e.target===lx)cl()});
addEventListener('keydown',function(e){if(e.key==='Escape')cl()});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
[].forEach.call(document.querySelectorAll('.rv'),function(e){io.observe(e)});
[].forEach.call(document.querySelectorAll('.glass'),function(e){e.addEventListener('pointermove',function(ev){var r=e.getBoundingClientRect();e.style.setProperty('--mx',ev.clientX-r.left+'px');e.style.setProperty('--my',ev.clientY-r.top+'px');e.style.setProperty('--g',1)});e.addEventListener('pointerleave',function(){e.style.setProperty('--g',0)})});
var secs=[].map.call(document.querySelectorAll('nav a'),function(a){return[a,document.querySelector(a.getAttribute('href'))]});
addEventListener('scroll',function(){var y=scrollY+160,c=null;secs.forEach(function(s){if(s[1].offsetTop<=y)c=s[0]});secs.forEach(function(s){s[0].classList.toggle('on',s[0]===c)});placeInd(c)},{passive:true});
var nv=document.getElementById('nav'),mb=document.querySelector('.menu-btn'),mq=matchMedia('(min-width:901px)');
function sm(o){nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',String(o));mb.setAttribute('aria-label',o?'Close menu':'Open menu')}
mb.addEventListener('click',function(){sm(!nv.classList.contains('open'))});
nv.addEventListener('click',function(e){if(e.target.closest('a'))sm(false)});
addEventListener('keydown',function(e){if(e.key==='Escape')sm(false)});
document.addEventListener('pointerdown',function(e){if(nv.classList.contains('open')&&!e.target.closest('.bar'))sm(false)});
mq.addEventListener('change',function(e){if(e.matches)sm(false)});
var ind=document.querySelector('.nav-ind'),curL=null;
function placeInd(a){curL=a;if(!ind)return;if(!a||!matchMedia('(min-width:901px)').matches){ind.classList.remove('on');return}
ind.style.width=a.offsetWidth+'px';ind.style.height=a.offsetHeight+'px';ind.style.transform='translate3d('+a.offsetLeft+'px,'+a.offsetTop+'px,0)';ind.classList.add('on')}
addEventListener('resize',function(){placeInd(curL)});
if(document.fonts)document.fonts.ready.then(function(){placeInd(curL)});

(function(){var ua=navigator.userAgent;if(!/(Chrome|Chromium)\//.test(ua)||/(CriOS|FxiOS)/.test(ua))return;
if(matchMedia('(prefers-reduced-transparency: reduce)').matches)return;
var lenses=[].slice.call(document.querySelectorAll('.lens'));if(!lenses.length)return;
var NS='http://www.w3.org/2000/svg',clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};
var svg=document.createElementNS(NS,'svg');svg.setAttribute('aria-hidden','true');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.cssText='position:absolute;width:0;height:0;pointer-events:none';
var defs=document.createElementNS(NS,'defs');svg.appendChild(defs);document.body.prepend(svg);
var NG=1.5,GAP=.25,SM=128;function surface(t){return Math.pow(1-Math.pow(1-t,4),.25)}
var lut=new Float32Array(SM);(function(){var max=0;for(var i=0;i<SM;i++){var t=clamp(i/(SM-1),.002,1),d=.001;
var slope=(surface(clamp(t+d,0,1))-surface(clamp(t-d,0,1)))/(2*d),th1=Math.atan(Math.abs(slope)),th2=Math.asin(Math.sin(th1)/NG);
lut[i]=(surface(t)+GAP)*Math.tan(th1-th2);if(lut[i]>max)max=lut[i]}for(var j=0;j<SM;j++)lut[j]/=max;lut[SM-1]=0})();
function renderMap(w,h,radius,bezel,res){var sw=Math.max(2,Math.round(w*res)),sh=Math.max(2,Math.round(h*res)),c=document.createElement('canvas');c.width=sw;c.height=sh;
var ctx=c.getContext('2d'),img=ctx.createImageData(sw,sh),px=img.data,hx=sw/2,hy=sh/2,rr=radius*res,bz=Math.max(1,bezel*res);
for(var y=0;y<sh;y++)for(var x=0;x<sw;x++){var i=(y*sw+x)*4,dx=x+.5-hx,dy=y+.5-hy,qx=Math.abs(dx)-(hx-rr),qy=Math.abs(dy)-(hy-rr),ox=Math.max(qx,0),oy=Math.max(qy,0),
out=Math.hypot(ox,oy),dist=-(out+Math.min(Math.max(qx,qy),0)-rr),r=128,g=128;
if(dist<bz){var m=lut[Math.min(SM-1,Math.max(0,Math.floor(dist/bz*(SM-1))))],nx,ny;
if(out>0){nx=Math.sign(dx)*ox/out;ny=Math.sign(dy)*oy/out}else if(qx>qy){nx=Math.sign(dx);ny=0}else{nx=0;ny=Math.sign(dy)}
r=128+(-nx)*m*127;g=128+(-ny)*m*127}
px[i]=r;px[i+1]=g;px[i+2]=128;px[i+3]=255}
ctx.putImageData(img,0,0);return c.toDataURL('image/png')}
var uid=0;function build(el){var w=el.offsetWidth,h=el.offsetHeight;if(w<8||h<8)return;var prev=el._lens;if(prev&&prev.w===w&&prev.h===h)return;
var minDim=Math.min(w,h),radius=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,w/2,h/2),bezel=clamp(+el.dataset.bezel||minDim*.42,10,46),
strength=+el.dataset.strength||clamp(bezel*1.05,10,40),res=Math.min(1,Math.sqrt(520000/(w*h))),url=renderMap(w,h,radius,bezel,res),id=prev?prev.id:'lens-'+(++uid),f=document.getElementById(id);
if(!f){f=document.createElementNS(NS,'filter');f.setAttribute('id',id);f.setAttribute('color-interpolation-filters','sRGB');f.setAttribute('filterUnits','userSpaceOnUse');f.setAttribute('primitiveUnits','userSpaceOnUse');
var a=document.createElementNS(NS,'feImage');a.setAttribute('result','map');a.setAttribute('preserveAspectRatio','none');
var b=document.createElementNS(NS,'feDisplacementMap');b.setAttribute('in','SourceGraphic');b.setAttribute('in2','map');b.setAttribute('xChannelSelector','R');b.setAttribute('yChannelSelector','G');f.append(a,b);defs.appendChild(f)}
f.setAttribute('x','0');f.setAttribute('y','0');f.setAttribute('width',w);f.setAttribute('height',h);
var fi=f.querySelector('feImage'),fd=f.querySelector('feDisplacementMap');fi.setAttribute('x','0');fi.setAttribute('y','0');fi.setAttribute('width',w);fi.setAttribute('height',h);
fi.setAttribute('href',url);fi.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',url);fd.setAttribute('scale',(strength*255/127).toFixed(2));
el._lens={id:id,w:w,h:h};el.style.setProperty('--lens','url(#'+id+')');el.classList.add('lens-on')}
var pend=[],tick=0;function flush(){tick=0;pend.forEach(build);pend=[]}
var ro=new ResizeObserver(function(es){es.forEach(function(e){pend.push(e.target)});if(!tick)tick=requestAnimationFrame(flush)});
lenses.forEach(function(el){build(el);ro.observe(el)});if(document.fonts)document.fonts.ready.then(function(){lenses.forEach(build)})})();
// pointer glow on the (pointer-events:none) top bar
(function(){var g=document.querySelector('.bar-glass');if(!g||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
addEventListener('pointermove',function(e){var r=g.getBoundingClientRect(),near=e.clientX>=r.left-40&&e.clientX<=r.right+40&&e.clientY>=r.top-40&&e.clientY<=r.bottom+40;
if(near){g.style.setProperty('--mx',(e.clientX-r.left)+'px');g.style.setProperty('--my',(e.clientY-r.top)+'px')}g.style.setProperty('--glow',near?1:0)},{passive:true})})();
})();
