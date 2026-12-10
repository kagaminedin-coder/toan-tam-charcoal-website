/* V5.2 — offline procedural concept mesh, not a scan or measured product. */
(() => {
  'use strict';
  const canvas = document.getElementById('charcoalCanvas');
  const model = document.getElementById('productModel');
  if (!canvas || !model) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let state = {x:-10,y:-28,zoom:1}, frame = 0, type = model.dataset.product;
  let mesh = [];
  const rad = d => d * Math.PI / 180;
  const add = (a,b) => a.map((n,i) => n+b[i]);
  const sub = (a,b) => a.map((n,i) => n-b[i]);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit = v => {const m=Math.hypot(...v)||1;return v.map(n=>n/m);};
  const dot = (a,b) => a.reduce((s,n,i)=>s+n*b[i],0);
  const rx = (v,a) => [v[0],v[1]*Math.cos(a)-v[2]*Math.sin(a),v[1]*Math.sin(a)+v[2]*Math.cos(a)];
  const ry = (v,a) => [v[0]*Math.cos(a)+v[2]*Math.sin(a),v[1],-v[0]*Math.sin(a)+v[2]*Math.cos(a)];
  const rz = (v,a) => [v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a),v[2]];
  const seeded = seed => () => {seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
  function build(kind){
    const rng=seeded(kind==='coffee'?829:413), faces=[];
    const shapes=kind==='coffee'?
      [[3.6,.29,[-.15,-.48,.43],.17,.18],[2.8,.33,[.30,-.47,-.48],-.20,-.28],[3.1,.27,[-.2,.13,-.1],-.08,.51],[2.25,.22,[.08,.44,.1],.12,-.44]]:
      [[3.65,.43,[-.15,-.41,.49],.13,.15],[3.2,.42,[.15,-.42,-.53],-.13,-.19],[3.15,.38,[-.08,.31,-.05],-.10,.43]];
    for (const [len,r,center,tilt,angle] of shapes){
      const S=48,N=64, rings=[], grain=Array.from({length:N},()=>.91+rng()*.18);
      const transform=v=>add(ry(rz(v,tilt),angle),center);
      for(let i=0;i<=S;i++){
        const f=i/S, taper=.87+.12*Math.sin(f*Math.PI)+.045*rng();
        let ring=[];
        for(let j=0;j<N;j++){
          const a=j/N*Math.PI*2;
          const rr=r*taper*grain[j]*(.96+rng()*.08);
          const end=(i===0||i===S)?(rng()-.5)*.13:(rng()-.5)*.025;
          ring.push(transform([(f-.5)*len+end, Math.cos(a)*rr+Math.sin(f*3)*.065,Math.sin(a)*rr]));
        }
        rings.push(ring);
      }
      const dir=v=>ry(rz(v,tilt),angle);
      const face=(v,cap=false,shade=null,normal=null,crack=false)=>{
        const gray=shade??(cap?23+rng()*35:108+rng()*28);
        faces.push({v,gray,tint:kind==='coffee'?3:0,crack,cap,normal});
      };
      const crackRows=new Set([2,9,16,21,31]);
      for(let i=0;i<S;i++)for(let j=0;j<N;j++){
        const k=(j+1)%N, a=j/N*Math.PI*2;
        const ashWave=Math.sin(i*.31+j*.83)+Math.sin(j*.47-i*.17)+Math.cos(i*.79+j*.15);
        let gray=125+ashWave*7+(rng()-.5)*9;
        if(crackRows.has(j)&&rng()>.23)gray-=27;
        if(rng()<.045)gray-=18;
        const normal=dir([0,Math.cos(a+Math.PI/N),Math.sin(a+Math.PI/N)]);
        const points=[rings[i][j],rings[i+1][j],rings[i+1][k],rings[i][k]];
        face(points,false,gray,normal,crackRows.has(j)&&rng()>.25);
      }
      for(const i of [0,S]) {
        const c=transform([(i/S-.5)*len,0,0]);
        for(let j=0;j<N;j++){
          const k=(j+1)%N, a=rings[i][j], b=rings[i][k];
          const innerA=add(c,sub(a,c).map(x=>x*.48)),innerB=add(c,sub(b,c).map(x=>x*.48));
          face(i===0?[a,b,innerB,innerA]:[b,a,innerA,innerB],false,73+rng()*43,dir([i===0?-1:1,0,0]));
          face(i===0?[c,innerA,innerB]:[c,innerB,innerA],true,28+rng()*22,dir([i===0?-1:1,0,0]));
        }
      }
    }
    return faces;
  }
  function render(){
    frame=0;
    const cw=canvas.clientWidth,ch=canvas.clientHeight;
    if(cw<5||ch<5)return;
    const dpr=Math.min(window.devicePixelRatio||1,1.75);
    if(canvas.width!==Math.round(cw*dpr)||canvas.height!==Math.round(ch*dpr)){canvas.width=Math.round(cw*dpr);canvas.height=Math.round(ch*dpr);}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,cw,ch);
    const scale=Math.min(cw/5.4,ch/3.8)*state.zoom, cy=ch*.48,cx=cw*.5;
    const rotation=v=>rx(ry(v,rad(state.y)),rad(state.x));
    const project=v=>{let q=1/(1-v[2]*.072);return [cx+v[0]*scale*q,cy-v[1]*scale*q];};
    // Layered soft shadow; model is the only interactive object.
    ctx.save();ctx.translate(cx,ch*.76);ctx.scale(1,.26);const g=ctx.createRadialGradient(0,0,0,0,0,Math.min(cw*.40,scale*1.9));g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-cw,-cw,cw*2,cw*2);ctx.restore();
    const light=unit([-0.48,.75,1]), transformed=[];
    for(const f of mesh){
      const v=f.v.map(rotation);
      let n=f.normal?rotation(f.normal):unit(cross(sub(v[1],v[0]),sub(v[2],v[0])));
      // Orient normals toward the view for double-sided rough geometry.
      if(n[2]<-.15)continue;
      const z=v.reduce((a,p)=>a+p[2],0)/v.length;
      const l=.42+.82*Math.max(0,dot(n,light));
      const gray=Math.max(13,Math.min(244,f.gray*l));
      transformed.push({f,v,z,gray});
    }
    transformed.sort((a,b)=>a.z-b.z);
    for(const {f,v,gray} of transformed){
      const p=v.map(project);
      ctx.beginPath();ctx.moveTo(...p[0]);p.slice(1).forEach(q=>ctx.lineTo(...q));ctx.closePath();
      const rr=Math.round(gray+f.tint+3),gg=Math.round(gray+f.tint*.5+1),bb=Math.round(gray*.94);
      ctx.fillStyle=`rgb(${rr},${gg},${bb})`;ctx.fill();
      ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.9;ctx.stroke();
      if(f.crack&&p.length===4){ctx.beginPath();ctx.moveTo(...p[0]);ctx.lineTo(...p[1]);ctx.strokeStyle='rgba(8,9,8,.56)';ctx.lineWidth=.75;ctx.stroke();}
    }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(render);}
  mesh=build(type);
  model.addEventListener('viewerchange',e=>{state=e.detail;schedule();});
  new MutationObserver(()=>{if(type!==model.dataset.product){type=model.dataset.product;mesh=build(type);schedule();}}).observe(model,{attributes:true,attributeFilter:['data-product']});
  if('ResizeObserver' in window)new ResizeObserver(schedule).observe(canvas);else window.addEventListener('resize',schedule,{passive:true});
  schedule();
})();
