// Orthographic Earth. The binary 720 × 360 land mask is sampled from
// Natural Earth 1:110m admin-0, with no internal borders. Alternating
// water / land run lengths use unsigned variable-length integers.
(() => {
  const mask = new Uint8Array(720*360);
  let count=0, shift=0, start=0, land=0;
  for (const byte of atob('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')) {
    const v=byte.charCodeAt(0);
    count |= (v&127)<<shift;
    if(v&128){shift+=7;continue}
    mask.fill(land,start,start+count);
    start+=count;land^=1;count=shift=0;
  }

  const canvas=document.getElementById('signal');
  const control=document.getElementById('signal-control');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const tau=2*Math.PI;
  // Equal spacing along each parallel keeps the continents legible at small sizes.
  const radius=49;
  const coast=[];
  for(let y=4;y<360;y+=4){
    const lat=(180-y)*tau/720;
    const c=Math.cos(lat);
    const stride=720/Math.max(1,Math.round(720*c/4.3));
    for(let x=stride*.5;x<720;x+=stride){
      if(!mask[y*720+Math.floor(x)])continue;
      const lon=(x-360)*tau/720;
      coast.push([c*Math.sin(lon),c*Math.cos(lon),Math.sin(lat)]);
    }
  }
  const line=(pen,points,color,w=1,fill)=>{
    pen.beginPath();
    for(const [x,y] of points)pen.lineTo(x,y);
    if(fill){pen.fillStyle=fill;pen.fill()}
    if(color){pen.strokeStyle=color;pen.lineWidth=w;pen.stroke()}
  };
  function dot(pen,x,y,r,color){
    pen.beginPath();pen.arc(x,y,r,0,tau);pen.fillStyle=color;pen.fill();
  }
  function satellite(pen){
    pen.save();
    pen.lineJoin='round';
    const navy=dark?'#badaff':'#234b94';
    const panel=dark?'#497dcb':'#3874db';
    pen.fillStyle=navy;pen.fillRect(-14,-1,28,2);
    for(const x of [-27,10]){
      pen.fillStyle=panel;
      pen.beginPath();pen.roundRect(x,-6,17,12,1.3);pen.fill();
      pen.strokeStyle=navy;pen.lineWidth=.8;pen.stroke();
      pen.beginPath();pen.moveTo(x,0);pen.lineTo(x+17,0);
      for(let i=1;i<4;i++){pen.moveTo(x+i*4.25,-6);pen.lineTo(x+i*4.25,6)}
      pen.strokeStyle='#d7ebff';pen.lineWidth=.65;pen.stroke();
    }
    pen.fillStyle=dark?'#203d72':'#f8fbff';pen.strokeStyle=navy;pen.lineWidth=1.25;
    pen.beginPath();pen.roundRect(-6,-8,12,15,2);pen.fill();pen.stroke();
    pen.fillStyle=navy;pen.fillRect(-4,7,8,3);
    pen.fillStyle='#6bcbff';pen.fillRect(-3,10,6,1.6);
    line(pen,[[-4,-4],[4,-4], [4,1],[-4,1],[-4,-4]],navy,.65,panel);
    pen.restore();
  }
  ctx.scale(3,3);
  let dark=false;
  function earth(t){
    ctx.save();ctx.rotate(-.13);
    const sea=ctx.createLinearGradient(-26,-35,28,44);
    sea.addColorStop(0,dark?'#1a3459':'#fcfeff');sea.addColorStop(1,dark?'#11203c':'#e1eeff');
    dot(ctx,0,0,radius,sea);
    ctx.strokeStyle=dark?'#6699e5':'#8cb8fa';ctx.lineWidth=.8;ctx.stroke();
    ctx.clip();
    const lon=-1.73+t*.061;
    const cs=Math.cos(lon),sn=Math.sin(lon);
    const grid=dark?'#6daaff59':'#a2c3f790';
    // Tilt the North Pole toward the viewer.
    for(let j=-2;j<=2;j++){
      const lat=j*tau/12;
      ctx.beginPath();
      ctx.ellipse(0,-46.6*Math.sin(lat),radius*Math.cos(lat),15.2*Math.cos(lat),0,0,tau);
      ctx.strokeStyle=grid;ctx.lineWidth=.54;ctx.stroke();
    }
    for(let j=0;j<6;j++){
      const a=lon+j*tau/12;
      const meridian=[];
      for(let k=0;k<=80;k++){
        const b=k*tau/80;
        meridian.push([49*Math.sin(a)*Math.cos(b),15.2*Math.cos(a)*Math.cos(b)-46.6*Math.sin(b)]);
      }
      line(ctx,meridian,grid,.46);
    }
    ctx.fillStyle=dark?'#8dc5ff':'#2266d1';
    for(const [x,z,y] of coast){
      const depth=z*cs-x*sn;
      const front=.95*depth+.31*y;
      if(front<=0)continue;
      const d=.64+1.03*front;
      ctx.globalAlpha=.53+.43*front;
      ctx.fillRect(49*(x*cs+z*sn)-d/2,15.2*depth-46.6*y-d/2,d,d);
    }
    ctx.restore();
  }
  function draw(t){
    const a=-.04+t*tau/29;
    const x=103*Math.cos(a),y=32*Math.sin(a);
    const front=Math.sin(a)>0;
    const ink=dark?'#9bc6ff':'#2a6ada';
    ctx.clearRect(0,0,320,124);
    ctx.save();ctx.translate(160,62);ctx.rotate(-.24);
    function craft(){
      ctx.save();ctx.translate(x,y);
      ctx.rotate(.48*Math.cos(a)+.28);
      const scale=.97+.12*Math.sin(a);
      ctx.scale(scale,scale);satellite(ctx);ctx.restore();
    }
    ctx.setLineDash([2,3.5]);
    ctx.beginPath();ctx.ellipse(0,0,103,32,0,Math.PI,tau);
    ctx.strokeStyle=dark?'#779fde':'#86aee8';ctx.lineWidth=.9;ctx.stroke();ctx.setLineDash([]);
    if(!front)craft();
    earth(t);
    ctx.beginPath();ctx.ellipse(0,0,103,32,0,0,Math.PI);
    ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.stroke();
    // A narrow imaging swath follows the satellite on either side of the disc.
    if(Math.abs(x)>55){
      const tx=x*.31,ty=y*.4+8;
      ctx.save();
      ctx.globalAlpha=Math.min(1,(Math.abs(x)-55)/24);
      line(ctx,[[x,y],[tx-4,ty-9],[tx+4,ty+9]],null,0,'#338aff32');
      line(ctx,[[tx-4,ty-9],[tx+4,ty+9]],'#2dabff',1.7);
      dot(ctx,tx,ty,3.5,'#fff');dot(ctx,tx,ty,2.2,ink);
      ctx.restore();
    }
    if(front)craft();
    ctx.restore();
  }
  const edges=['left','right'].map(side=>{
    const el=document.createElement('canvas');
    el.className='particle-field '+side;
    el.setAttribute('aria-hidden','true');
    document.body.prepend(el);
    return el.getContext('2d');
  });
  let width,height;
  function resize(){
    width=Math.max(0,Math.min(340,(innerWidth-document.body.clientWidth)/2-14));
    height=innerHeight;
    const dpr=Math.min(devicePixelRatio,2);
    for(const pen of edges){
      pen.canvas.hidden=width<80;
      pen.canvas.width=width*dpr;
      pen.canvas.height=height*dpr;
      pen.canvas.style.width=width+'px';
      pen.canvas.style.height=height+'px';
      pen.setTransform(dpr,0,0,dpr,0,0);
    }
    refresh();
  }
  // Ground returns form a height field below a moving sensor.
  function survey(p,t,ink){
    const scan=.5+.4*Math.sin(t*.77);
    const sx=100+29*Math.sin(t*.77),sy=47+5*Math.cos(t*.77);
    function ground(u,v){
      const ridge=(x,y,k)=>Math.exp(-k*((u-x)**2+(v-y)**2));
      const z=48*ridge(.34,.43,24)+32*ridge(.61,.53,32)+20*ridge(.2,.77,39);
      return [100+91*(u-v),153+52*(u+v)-z*(.93+.08*Math.cos(u*29+v*13))];
    }
    const strip=Array.from({length:41},(_,i)=>ground(scan,i/40));
    const fan=p.createLinearGradient(0,sy,0,240);
    fan.addColorStop(0,'#2876ff08');fan.addColorStop(1,'#3f94ff38');
    line(p,[[sx,sy],...strip,[sx,sy]],'#64a3fa70',.85,fan);
    p.save();p.translate(sx,sy);
    p.rotate(-.4+.22*Math.sin(t*.77));p.scale(1.26,1.26);
    p.globalAlpha=.64;satellite(p);p.restore();
    for(let row=0;row<=32;row++){
      const u=row/32;
      const intensity=Math.exp(-((scan-u)**2)*240);
      const points=[];
      for(let col=0;col<=32;col++){
        const v=col/32;
        const [x,y]=ground(u,v);
        const z=(153+52*(u+v)-y)/48;
        points.push([x,y]);
        p.globalAlpha=.19+.25*z+.46*intensity;
        const d=1.65+.62*z+intensity*.72;
        p.fillStyle=ink;p.fillRect(x-d/2,y-d/2,d,d);
      }
      if(!(row%4)){p.globalAlpha=.15;line(p,points,ink,.75)}
    }
    p.globalAlpha=.8;line(p,strip,ink,1.5);
    for(let i=1;i<=2;i++){
      p.globalAlpha=.24/i;
      line(p,[[9,205+7*i],[100,257+7*i],[191,205+7*i]],ink,.95);
    }
  }
  // Every 2 × 2 neighbourhood moves to a single shared embedding.
  function merge(p,t,ink){
    function token(x,y,r,alpha){
      p.globalAlpha=alpha;
      line(p,[[x-r,y],[x,y-r*.53],[x+r,y],[x,y+r*.53],[x-r,y]],null,0,ink);
    }
    const pos=(k,i,j)=>{
      const n=8>>k;
      return [100+82*(i-j)/n,52+k*102+44*((i+j+1)/n-1)];
    };
    for(let k=0;k<3;k++){
      const n=8>>k;
      for(let i=0;i<n;i++)for(let j=0;j<n;j++){
        const [x,y]=pos(k,i,j);
        const highlighted=i< n/2 && j>=n/2;
        const r=59/n;
        if(k<2){
          const [toX,toY]=pos(k+1,i>>1,j>>1);
          const path=[];
          for(let m=0;m<=20;m++){
            const u=m/20;
            path.push([x+(toX-x)*u*u*(3-2*u),y+(toY-y)*u]);
          }
          p.globalAlpha=highlighted ? .21:.095;line(p,path,ink,.7);
          // Use the final destination as the phase key so incoming and
          // outgoing particles meet on the middle plane without a jump.
          const group=2*Math.floor(i*2/n)+Math.floor(j*2/n);
          const phase=((t*.23+group*.15+.12)%1)*2-k;
          if(phase>=0 && phase<1){
            const u=phase*phase*(3-2*phase);
            const px=x+(toX-x)*u,py=y+(toY-y)*phase;
            token(px,py,2.4+k*1.3,highlighted ? .78:.43);
          }
        }
        token(x,y,r,(highlighted ? .58:.23)+.05*Math.sin(t*1.6+i+j));
      }
    }
  }
  function particles(t){
    if(width<80)return;
    for(const [i,p] of edges.entries()){
      p.clearRect(0,0,width,height);
      const s=Math.min(width/212,height/535,1.22);
      p.save();
      p.translate(width/2-100*s,height*(i ? .61:.4)-146*s);
      p.scale(s,s);
      const ink=dark?'#8abdff':'#3c7bdf';
      if(i)merge(p,t,ink);else survey(p,t,ink);
      p.restore();
    }
  }
  let elapsed=0,visible=false,paused=false,last=0,lastEdges=0,animation;
  function tick(now){
    if(now-last>=40){
      elapsed+=Math.min(.1,(now-last)/1000);
      last=now;
      if(visible)draw(elapsed);
      if(now-lastEdges>75){particles(elapsed);lastEdges=now}
    }
    animation=requestAnimationFrame(tick);
  }
  function refresh(){
    cancelAnimationFrame(animation);
    dark=document.documentElement.dataset.theme==='dark';
    control.disabled=reduced.matches;
    draw(elapsed);particles(elapsed);
    if(paused||reduced.matches||document.hidden||document.querySelector('dialog[open]')||(!visible&&width<80))return;
    last=performance.now();
    animation=requestAnimationFrame(tick);
  }
  control.onclick=()=>{
    paused=!paused;
    control.dataset.paused=String(paused);
    control.title=paused?'Play animation':'Pause animation';
    control.setAttribute('aria-label',control.title);
    refresh();
  };
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(canvas);
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.querySelectorAll('dialog').forEach(el=>new MutationObserver(refresh).observe(el,{attributes:true,attributeFilter:['open']}));
  reduced.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('resize',resize);
  resize();
})();
