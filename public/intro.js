(function(){
  'use strict';
  try{if(sessionStorage.getItem('sa_intro4'))return}catch(e){}
  var app=document.createElement('div');app.id='sa-intro';app.innerHTML='<div class="sa-aura"></div> <canvas class="sa-fx"></canvas> <main class="sa-stage"> <div class="sa-cam"> <img class="sa-layer sa-emblem" src="/intro/logo.png" alt="Sardor Art logotipi" draggable="false"> <img class="sa-layer sa-brand" src="/intro/logo.png" alt="" draggable="false"> <div class="sa-glow sa-gb"></div><div class="sa-glow sa-go"></div> <div class="sa-sheen"></div><div class="sa-lightbar"></div> <div class="sa-ring sa-r2"></div><div class="sa-ring"></div> <div class="sa-reflect"><img src="/intro/logo.png" alt="" draggable="false"></div> </div> </main> <nav class="sa-ctrl"><button class="sa-skip" type="button">O‘tkazib yuborish</button></nav>';document.documentElement.appendChild(app);document.documentElement.style.overflow='hidden';
  var cv=app.querySelector('.sa-fx'),cx=cv.getContext('2d'),
      W=0,H=0,dpr=1,t0=0,P=[],lastT=0,END=8;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var B=[60,130,255],O=[255,120,30],R=[255,50,40];
  function sprite(c){var s=document.createElement('canvas');s.width=s.height=64;var g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
    r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba('+c+',.85)');r.addColorStop(1,'rgba('+c+',0)');g.fillStyle=r;g.fillRect(0,0,64,64);return s}
  var SP={b:sprite(B),o:sprite(O),r:sprite(R)};
  function size(){dpr=Math.min(window.devicePixelRatio||1,innerWidth<700?1.5:2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  addEventListener('resize',size);size();
  function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
  function clamp(x){return x<0?0:x>1?1:x}
  function add(x,y,vx,vy,r,l,k,g){P.push({x:x,y:y,vx:vx,vy:vy,r:r,l:0,m:l,k:k,g:g||0})}
  function pt(u){var x=W*(.07+.86*u),y=H*.47+Math.sin(u*Math.PI*1.7+.4)*H*.085-(u-.5)*H*.13;return[x,y]}
  function brush(x,y,a,al,sc){
    cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(sc,sc);cx.globalAlpha=al;cx.globalCompositeOperation='source-over';
    cx.shadowColor='rgba(255,120,30,.9)';cx.shadowBlur=16;
    var g=cx.createLinearGradient(0,0,-40,0);g.addColorStop(0,'#fff2d0');g.addColorStop(.3,'#ff9a2a');g.addColorStop(1,'#e8321f');
    cx.fillStyle=g;cx.beginPath();cx.moveTo(0,0);cx.bezierCurveTo(-12,-12,-30,-13,-42,-10);cx.lineTo(-42,10);cx.bezierCurveTo(-30,13,-12,12,0,0);cx.fill();
    cx.shadowBlur=0;g=cx.createLinearGradient(0,-12,0,12);g.addColorStop(0,'#dfe6f2');g.addColorStop(.5,'#6d7b92');g.addColorStop(1,'#cfd8e6');
    cx.fillStyle=g;cx.fillRect(-64,-11,22,22);
    g=cx.createLinearGradient(0,-8,0,8);g.addColorStop(0,'#2a3f78');g.addColorStop(.5,'#13204a');g.addColorStop(1,'#0a1230');
    cx.fillStyle=g;cx.beginPath();cx.moveTo(-64,-8);cx.lineTo(-190,-5);cx.quadraticCurveTo(-200,0,-190,5);cx.lineTo(-64,8);cx.fill();
    cx.restore();cx.globalCompositeOperation='lighter';cx.globalAlpha=1}
  function draw(t){
    cx.setTransform(dpr,0,0,dpr,0,0);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
    var sc=Math.min(W,H)/820,dt=Math.min(t-lastT,.05);lastT=t;
    /* ambient zarralar */
    var rate=t<.3?0:Math.min(1,(t-.3)/1.2)*(t<3?.7:.4);
    if(Math.random()<rate)add(Math.random()*W,H+8,(Math.random()-.5)*.5,-(.5+Math.random()*1.4),(.6+Math.random()*1.5)*sc*1.6,150+Math.random()*120,Math.random()<.5?'b':'o');
    /* ko'k yorug'lik supurishi 1.5-2.9s */
    if(t>1.5&&t<2.9){var u=ease(clamp((t-1.5)/1.4)),x=-W*.3+W*1.6*u,w=W*.34,a=Math.sin(u*Math.PI);
      cx.save();cx.transform(1,0,-.35,1,H*.175,0);
      var g=cx.createLinearGradient(x-w/2,0,x+w/2,0);g.addColorStop(0,'rgba(40,120,255,0)');g.addColorStop(.5,'rgba(120,190,255,'+(.55*a)+')');g.addColorStop(1,'rgba(40,120,255,0)');
      cx.fillStyle=g;cx.fillRect(x-w/2,0,w,H);
      g=cx.createLinearGradient(x-w*.04,0,x+w*.04,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+(.9*a)+')');g.addColorStop(1,'rgba(255,255,255,0)');
      cx.fillStyle=g;cx.fillRect(x-w*.04,0,w*.08,H);cx.restore()}
    /* cho'tka chizgan yo'l 1.7-3.2s */
    if(t>1.7&&t<4.6){
      var s=ease(clamp((t-1.7)/1.5)),N=Math.floor(s*150),m=t<3?1:Math.max(0,1-(t-3)/1.5);
      if(N>1&&m>0){
        for(var pass=0;pass<3;pass++){
          var wd=[30,12,4][pass]*sc,al=[.1,.32,.95][pass]*m,col=[ '255,70,30','255,120,40','255,225,190'][pass];
          cx.lineCap='round';cx.strokeStyle='rgba('+col+','+al+')';
          for(var i=1;i<=N;i++){var p0=pt((i-1)/150),p1=pt(i/150),f=Math.pow(i/N,.7);
            cx.lineWidth=Math.max(.6,wd*(.25+.75*f));cx.beginPath();cx.moveTo(p0[0],p0[1]);cx.lineTo(p1[0],p1[1]);cx.stroke()}}
        var h=pt(s),h2=pt(Math.max(0,s-.01)),ang=Math.atan2(h[1]-h2[1],h[0]-h2[0]);
        if(s<1){for(var k=0;k<4;k++){var v=Math.random()*3+1,an=ang+(Math.random()-.5)*2.6+(Math.random()<.5?1.57:-1.57)*.4;
          add(h[0],h[1],Math.cos(an)*v,Math.sin(an)*v,(1+Math.random()*2.5)*sc*1.4,40+Math.random()*40,Math.random()<.5?'o':'r',.05)}}
        brush(h[0],h[1],ang,m*(s<1?1:Math.max(0,1-(t-3.2)*2)),sc*1.1);
      }}
    /* zarralar */
    for(var j=P.length-1;j>=0;j--){var q=P[j];q.l++;q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;
      var tt=q.l/q.m;if(tt>=1){P.splice(j,1);continue}
      cx.globalAlpha=Math.sin(tt*Math.PI)*.95;var d=q.r*5;cx.drawImage(SP[q.k],q.x-d,q.y-d,d*2,d*2)}
    cx.globalAlpha=1;
  }
  var raf=0,done=false,began=false;
  function finish(){
    if(done)return;done=true;
    try{sessionStorage.setItem('sa_intro4','1')}catch(e){}
    app.classList.add('sa-out');document.documentElement.style.overflow='';
    setTimeout(function(){cancelAnimationFrame(raf);removeEventListener('resize',size);app.remove()},1000)}
  function loop(now){var t=(now-t0)/1000;draw(t);if(t>END+1)finish();raf=requestAnimationFrame(loop)}
  function start(){if(began)return;began=true;P.length=0;lastT=0;app.classList.add('sa-play');t0=performance.now();raf=requestAnimationFrame(loop)}
  app.querySelector('.sa-skip').addEventListener('click',finish);
  if(reduce){finish();return}
  var im=new Image();im.onload=im.onerror=start;im.src='/intro/logo.png';setTimeout(start,2500);
})();
