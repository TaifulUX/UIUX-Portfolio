/*
 * App: panels, navigation, responsive menu, and the 3D city (Three.js r128, loaded from cdnjs in index.html).
 * Depends on js/content.js (LINKS, btn, Z) being loaded first.
 */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- panel & navigation ---------- */
const panel=$('#panel');let active=null;
function openPanel(id){
 const z=Z[id];$('#pbody').innerHTML=z.html();$('#crumb').textContent=z.crumb;
 $('#pback').hidden=!z.parent;$('#pwide').hidden=!z.wide;panel.classList.remove('wide');
 panel.classList.add('open');panel.setAttribute('aria-hidden','false');$('#pbody').scrollTop=0;
 document.body.classList.add('focus');
 $$('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.go===id||b.dataset.go===z.parent));
 $$('.tag').forEach(t=>t.classList.toggle('hot',t.dataset.go===id));
 setTimeout(()=>$('#pclose').focus({preventScroll:true}),50);
}
function go(id){if(!Z[id])return;active=id;document.body.classList.toggle('inwork',['work','medicare','nedu','prohr'].includes(id));openPanel(id);if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);if(window.flyTo)flyTo(id)}
function overview(){active=null;panel.classList.remove('open','wide');panel.setAttribute('aria-hidden','true');document.body.classList.remove('focus');$$('nav button').forEach(b=>b.setAttribute('aria-current',false));$$('.tag').forEach(t=>t.classList.remove('hot'));history.replaceState(null,'',location.pathname+location.search);if(window.flyTo)flyTo(null)}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){go(g.dataset.go)}});
$('#pclose').onclick=overview;$('#home').onclick=overview;
$('#pback').onclick=()=>go(Z[active].parent);
$('#pwide').onclick=()=>{panel.classList.toggle('wide');if(window.flyTo)flyTo(active)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&active)overview()});
document.addEventListener('click',async e=>{if(e.target.id!=='copy')return;try{await navigator.clipboard.writeText(LINKS.mail);e.target.textContent='Copied!'}catch(err){e.target.textContent='Select it above'}setTimeout(()=>e.target.textContent='Copy',1800)});
const tagsEl=$('#tags');
tagsEl.innerHTML=Object.entries(Z).map(([id,z])=>`<button class="tag${z.sm?' sm':''}" data-go="${id}" style="--c:${z.c}">${z.label}</button>`).join('');


/* ---------- menu & intro (responsive) ---------- */
{const mb=$('#menuBtn'),menu=$('#menu');const setMenu=o=>{menu.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
 mb.addEventListener('click',e=>{e.stopPropagation();setMenu(!menu.classList.contains('open'))});
 menu.addEventListener('click',e=>{if(e.target.closest('[data-go]'))setMenu(false)});
 document.addEventListener('click',e=>{if(!e.target.closest('#menu,#menuBtn'))setMenu(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
 const setIntro=show=>{document.body.classList.toggle('nointro',!show);$('#introPill').hidden=show;try{sessionStorage.setItem('introHidden',show?'':'1')}catch(err){}if(window.flyTo&&!active)flyTo(null)};
 $('#introX').addEventListener('click',()=>{setIntro(false);$('#introPill').focus()});
 $('#introPill').addEventListener('click',()=>{setIntro(true);$('#introX').focus()});
 try{if(sessionStorage.getItem('introHidden'))setIntro(false)}catch(err){}}
/* ---------- 3D city ---------- */
function build(){
 if(!window.THREE)throw new Error('no three');
 const T=THREE,stage=$('#stage');
 const renderer=new T.WebGLRenderer({antialias:true});
 const SMALL=Math.min(innerWidth,innerHeight)<700;renderer.setPixelRatio(Math.min(devicePixelRatio,SMALL?1.75:2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 stage.appendChild(renderer.domElement);
 const scene=new T.Scene();const SKY=0xe9e4dc;scene.background=new T.Color(SKY);scene.fog=new T.Fog(SKY,58,96);

 const C={road:0x9a9ea3,walk:0xd9d6cf,curb:0xeeebe5,grass:0x86a957,grass2:0x84aa4a,white:0xf5f3ee,cream:0xf2e6cf,peach:0xe9b98f,pink:0xefc4c0,mint:0xbfe0c4,sage:0x6f9e6d,teal:0x4f9e8a,red:0xe2553f,red2:0xc9432f,yellow:0xf3c33d,blue:0x5b8fd6,green:0x4f9a5c,lime:0x9cb950,lime2:0x7fae3a,dark:0x3a3d42,glass:0x5d6f82,trunk:0xb79a7a,court:0xc8703f,water:0x7fc0d6,wheel:0x2a2c30};
 const mats={};const M=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.82,metalness:0},o)))};
 function mesh(geo,m,x=0,y=0,z=0,p){const o=new T.Mesh(geo,typeof m==='number'?M(m):m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;if(p)p.add(o);return o}
 const B=(w,h,d,m,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const G=()=>new T.Group();
 function rrect(w,d,r,path){const s=path||new T.Shape(),x=-w/2,y=-d/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+d-r);s.absarc(x+w-r,y+d-r,r,0,Math.PI/2);s.lineTo(x+r,y+d);s.absarc(x+r,y+d-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s}
 const SL={};const slab=(w,d,r,h,m,x,y,z,p)=>{const k=[w,d,r,h].join();if(!SL[k]){const g=new T.ExtrudeGeometry(rrect(w,d,r),{depth:h,bevelEnabled:false,curveSegments:8});g.rotateX(-Math.PI/2);SL[k]=g}const o=mesh(SL[k],m,x,y,z,p);return o};

 /* canvas textures: facades, signs, court */
 const signs=[];
 function canv(w,h,draw,keep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;if(keep)signs.push({c,t,draw});return t}
 const FAC={},MASK={};
 function cell(g,x0,y0,w,h,hex,style){g.fillStyle=hex;g.fillRect(x0,y0,w,h);
  if(style==='glass'){const gr=g.createLinearGradient(x0,y0,x0+w,y0+h);gr.addColorStop(0,'#9fbfdc');gr.addColorStop(.55,'#5f86ad');gr.addColorStop(1,'#7fa6c9');g.fillStyle=gr;g.fillRect(x0,y0,w,h);g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(x0,y0+h*.65);g.lineTo(x0+w*.55,y0);g.lineTo(x0+w*.8,y0);g.lineTo(x0,y0+h*.95);g.fill();g.fillStyle=hex;g.fillRect(x0,y0,w,h*.06);g.fillRect(x0,y0,w*.04,h);return}
  if(style==='band'){g.fillStyle='#5d6f82';g.fillRect(x0,y0+h*.22,w,h*.52);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x0,y0+h*.22,w,h*.08);g.fillStyle=hex;g.fillRect(x0+w*.48,y0+h*.22,w*.04,h*.52)}
  else if(style==='balc'){g.fillStyle='#5d6f82';g.fillRect(x0+w*.18,y0+h*.12,w*.64,h*.55);g.fillStyle='#ffffff';g.fillRect(x0+w*.08,y0+h*.62,w*.84,h*.16);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(x0+w*.08,y0+h*.78,w*.84,h*.05)}
  else{g.fillStyle='rgba(255,255,255,.9)';g.fillRect(x0+w*.22,y0+h*.18,w*.56,h*.6);g.fillStyle='#5d6f82';g.fillRect(x0+w*.27,y0+h*.23,w*.46,h*.5);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x0+w*.27,y0+h*.23,w*.46,h*.12)}}
 function winRect(style,w,h){return style==='glass'?[w*.05,h*.08,w*.9,h*.88]:style==='band'?[0,h*.22,w,h*.52]:style==='balc'?[w*.18,h*.12,w*.64,h*.5]:[w*.27,h*.23,w*.46,h*.5]}
 function facade(wall,style){const k=wall+style;if(FAC[k])return FAC[k];const hex='#'+new T.Color(wall).getHexString();
  const t=canv(512,512,(g,w,h)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++)cell(g,i*128,j*128,128,128,hex,style)});t.wrapS=t.wrapT=T.RepeatWrapping;return FAC[k]=t}
 let mseed=5;const mr=()=>(mseed=(mseed*9301+49297)%233280)/233280;
 function mask(style){if(MASK[style])return MASK[style];const t=canv(512,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(mr()<.38)continue;const [x,y,ww,hh]=winRect(style,128,128);g.fillStyle=mr()>.25?'#ffcf7a':'#ffe9b8';g.fillRect(i*128+x,j*128+y,ww,hh)}});t.wrapS=t.wrapT=T.RepeatWrapping;return MASK[style]=t}
 const FM={},facMats=[];function facMat(wall,style,rx,ry){const k=[wall,style,rx.toFixed(1),ry.toFixed(1)].join();if(FM[k])return FM[k];const t=facade(wall,style).clone();t.needsUpdate=true;t.repeat.set(rx/4,ry/4);const e=mask(style).clone();e.needsUpdate=true;e.repeat.set(rx/4,ry/4);
  const m=new T.MeshStandardMaterial({map:t,emissiveMap:e,emissive:0xffffff,emissiveIntensity:0,roughness:.8});facMats.push(m);return FM[k]=m}
 const SANS='Outfit,"DM Sans",Arial,sans-serif';
 function sign(text,w,h,{bg='#ffffff',fg='#26292e',size=.62,weight=700,font=SANS,sub}={}){const px=200;
  const t=canv(Math.round(w*px),Math.round(h*px),(g,cw,ch)=>{g.fillStyle=bg;g.fillRect(0,0,cw,ch);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const fs=ch*size*(sub?.78:1);g.font=`${weight} ${fs}px ${font}`;g.fillText(text,cw/2,sub?ch*.4:ch/2);if(sub){g.font=`600 ${ch*.24}px ${SANS}`;g.globalAlpha=.75;g.fillText(sub,cw/2,ch*.78);g.globalAlpha=1}},true);
  return new T.MeshStandardMaterial({map:t,roughness:.7})}
 const plane=(m,w,h,x,y,z,ry,p)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=ry||0;p.add(o);return o};

 /* lights: warm late-afternoon sun */
 scene.add(new T.HemisphereLight(0xe6eef5,0xb7a58a,.62));
 const sun=new T.DirectionalLight(0xffe0bc,1.05);sun.position.set(-26,24,12);sun.castShadow=true;sun.shadow.mapSize.set(SMALL?2048:4096,SMALL?2048:4096);
 const sc=sun.shadow.camera;sc.left=-42;sc.right=42;sc.top=42;sc.bottom=-42;sc.near=1;sc.far=120;sun.shadow.bias=-.0005;sun.shadow.radius=3;scene.add(sun);
 const fill=new T.DirectionalLight(0xcfe0ff,.22);fill.position.set(20,14,-16);scene.add(fill);

 /* ground + grid */
 const P=11,BS=8.4,N=3,YB=.28; // block pitch, block size, grid radius, top of sidewalk
 {const g=new T.Mesh(new T.PlaneGeometry(400,400),M(C.road,{roughness:.95}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;scene.add(g)}
 const blocks=[];for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++)blocks.push([i,j]);
 blocks.forEach(([i,j])=>{const x=i*P,z=j*P;slab(BS,BS,1.1,YB,C.walk,x,0,z,scene);slab(BS+.2,BS+.2,1.2,.08,C.curb,x,0,z,scene)});
 // road markings (instanced)
 const dashG=new T.BoxGeometry(1,.02,.14),dashes=[],walks=[];
 for(let k=-N-1;k<=N;k++){const r=(k+.5)*P;for(let s=-N*P-6;s<=N*P+6;s+=2.2){let near=false;for(let q=-N-1;q<=N;q++)if(Math.abs(s-(q+.5)*P)<2.6)near=true;if(near)continue;dashes.push([s,r,0]);dashes.push([r,s,1])}}
 for(let a=-N-1;a<=N;a++)for(let b=-N-1;b<=N;b++){const cx=(a+.5)*P,cz=(b+.5)*P;for(let k=0;k<5;k++){const o=-1.1+k*.55;walks.push([cx+o,cz-2.2,0],[cx+o,cz+2.2,0],[cx-2.2,cz+o,1],[cx+2.2,cz+o,1])}}
 {const dm=new T.InstancedMesh(dashG,M(0xf4f1ea),dashes.length);const o=new T.Object3D();dashes.forEach(([x,z,r],n)=>{o.position.set(x,.01,z);o.rotation.y=r?Math.PI/2:0;o.updateMatrix();dm.setMatrixAt(n,o.matrix)});dm.receiveShadow=true;scene.add(dm);
  const wm=new T.InstancedMesh(new T.BoxGeometry(.32,.02,1.3),M(0xf4f1ea),walks.length);walks.forEach(([x,z,r],n)=>{o.position.set(x,.012,z);o.rotation.y=r?Math.PI/2:0;o.updateMatrix();wm.setMatrixAt(n,o.matrix)});wm.receiveShadow=true;scene.add(wm)}

 /* trees (instanced for the generic city, meshes inside zones) */
 const treeList=[];const tree=(x,z,s=1,type='ball',p=null)=>{if(!p){treeList.push([x,z,s,type]);return}const g=G();g.position.set(x,YB,z);p.add(g);mesh(new T.CylinderGeometry(.06*s,.08*s,.6*s,6),C.trunk,0,.3*s,0,g);
  if(type==='cone')mesh(new T.ConeGeometry(.42*s,1.5*s,8),C.lime2,0,1.2*s,0,g);else{const k=mesh(new T.SphereGeometry(.5*s,14,10),C.lime,0,1*s,0,g);k.scale.y=1.15}return g};
 function flushTrees(){const o=new T.Object3D();const tr=new T.InstancedMesh(new T.CylinderGeometry(.06,.08,.6,6),M(C.trunk),treeList.length);const balls=treeList.filter(t=>t[3]!=='cone'),cones=treeList.filter(t=>t[3]==='cone');
  const bm=new T.InstancedMesh(new T.SphereGeometry(.5,14,10),M(C.lime),balls.length),cm=new T.InstancedMesh(new T.ConeGeometry(.42,1.5,8),M(C.lime2),cones.length);
  treeList.forEach(([x,z,s],n)=>{o.position.set(x,YB+.3*s,z);o.scale.setScalar(s);o.updateMatrix();tr.setMatrixAt(n,o.matrix)});
  balls.forEach(([x,z,s],n)=>{o.position.set(x,YB+1*s,z);o.scale.set(s,s*1.15,s);o.updateMatrix();bm.setMatrixAt(n,o.matrix)});
  cones.forEach(([x,z,s],n)=>{o.position.set(x,YB+1.2*s,z);o.scale.setScalar(s);o.updateMatrix();cm.setMatrixAt(n,o.matrix)});
  [tr,bm,cm].forEach(m=>{m.castShadow=true;m.receiveShadow=true;scene.add(m)})}

 /* buildings */
 function bld(p,x,z,w,d,h,wall,{style='win',trim=C.white,roof=0xd8d4cc,solar=false,ac=true,cap=true}={}){const g=G();g.position.set(x,YB,z);p.add(g);
  const sx=facMat(wall,style,Math.max(1,Math.round(d/1.1)),Math.max(1,Math.round(h/1.05))),sz=facMat(wall,style,Math.max(1,Math.round(w/1.1)),Math.max(1,Math.round(h/1.05))),top=M(roof);
  const b=new T.Mesh(new T.BoxGeometry(w,h,d),[sx,sx,top,top,sz,sz]);b.position.y=h/2;b.castShadow=b.receiveShadow=true;g.add(b);
  if(cap){B(w+.14,.16,d+.14,trim,0,h+.02,0,g);B(w-.3,.04,d-.3,roof,0,h+.1,0,g)}
  B(.7,.9,.05,M(C.dark),0,.45,d/2+.03,g);
  if(solar){for(let a=0;a<2;a++)for(let c=0;c<2;c++){const s=B(.8,.05,.55,M(0x2f4f7a,{roughness:.3,metalness:.4}),-.5+a*1,h+.35,-.35+c*.7,g);s.rotation.x=-.35}}
  if(ac)B(.5,.35,.4,C.white,w*.25,h+.3,-d*.2,g);return g}
 function house(p,x,z,w,d,h,wall,roofC,ry=0){const g=G();g.position.set(x,YB,z);g.rotation.y=ry;p.add(g);const sm=facMat(wall,'win',Math.max(1,Math.round(d/1.1)),1),sw=facMat(wall,'win',Math.max(1,Math.round(w/1.1)),1);
  const b=new T.Mesh(new T.BoxGeometry(w,h,d),[sm,sm,M(wall),M(wall),sw,sw]);b.position.y=h/2;b.castShadow=b.receiveShadow=true;g.add(b);
  const sh=new T.Shape();sh.moveTo(-(w/2+.15),0);sh.lineTo(w/2+.15,0);sh.lineTo(0,w*.42);const rg=new T.ExtrudeGeometry(sh,{depth:d+.3,bevelEnabled:false});rg.translate(0,0,-(d+.3)/2);mesh(rg,roofC,0,h,0,g);B(.45,.75,.05,M(C.dark),w*.22,.37,d/2+.03,g);return g}
 function awning(p,x,y,z,w,c1,c2,ry=0){const g=G();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const n=Math.round(w/.3);for(let i=0;i<n;i++){const s=B(w/n,.05,.7,i%2?c1:c2,-w/2+(i+.5)*w/n,0,.35,g);s.rotation.x=.4}return g}
 const fence=(p,x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/.32);for(let i=0;i<=n;i++)B(.05,.28,.05,C.white,x0+(x1-x0)*i/n,YB+.14,z0+(z1-z0)*i/n,p);const r=B(L,.04,.04,C.white,(x0+x1)/2,YB+.24,(z0+z1)/2,p);r.rotation.y=-Math.atan2(z1-z0,x1-x0)};
 const lampHead=new T.MeshStandardMaterial({color:0xfff1cf,emissive:0xffcf7a,emissiveIntensity:0,roughness:.5}),lampLights=[];
 const lamp=(p,x,z,y0=YB)=>{mesh(new T.CylinderGeometry(.04,.05,1.4,6),C.dark,x,y0+.7,z,p);B(.26,.1,.14,lampHead,x+.08,y0+1.42,z,p);const l=new T.PointLight(0xffc878,0,7,2);l.position.set(x+.08,y0+1.3,z);p.add(l);lampLights.push(l)};
 const bench=(p,x,z,ry=0)=>{const g=G();g.position.set(x,YB,z);g.rotation.y=ry;p.add(g);B(.9,.06,.3,0x9a6a45,0,.3,0,g);B(.9,.22,.05,0x9a6a45,0,.48,-.13,g)};
 const grassPatch=(p,x,z,w,d,r=.9)=>slab(w,d,r,.06,C.grass,x,YB,z,p);
 const RB2=(w,h,d,c,x,y,z,p)=>{const o=slab(w,d,.15,h,c,x,y-h/2,z,p);return o};

 /* zones */
 const zones={},anchors={};
 const zone=(id,ax,ay,az,pick)=>{const g=G();g.userData={zone:id};scene.add(g);zones[id]=g;anchors[id]=new T.Vector3(ax,ay,az);if(pick){const [x0,x1,z0,z1,h]=pick;const pm=new T.Mesh(new T.BoxGeometry(x1-x0,h,z1-z0),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));pm.position.set((x0+x1)/2,YB+h/2,(z0+z1)/2);g.add(pm)}return g};
 const used=new Set();const at=(i,j)=>{used.add(i+','+j);return [i*P,j*P]};
 const anim=[];

 // HOME (0,0): central park with pond, fountain and wind turbine
 let [X,Z]=at(0,0);let g=zone('home',X,YB+4.6,Z,[X-4,X+4,Z-4,Z+4,3]);
 grassPatch(g,X,Z,7.6,7.6,1);
 {const pond=mesh(new T.CylinderGeometry(1.4,1.4,.08,32),M(C.water,{roughness:.2,metalness:.1}),X+.6,YB+.1,Z+.8,g);pond.castShadow=false;mesh(new T.TorusGeometry(1.42,.1,8,32),C.curb,X+.6,YB+.1,Z+.8,g).rotation.x=Math.PI/2;mesh(new T.CylinderGeometry(.12,.18,.5,10),C.curb,X+.6,YB+.3,Z+.8,g)}
 {const t=G();t.position.set(X-1.4,YB,Z-1.2);g.add(t);mesh(new T.CylinderGeometry(.08,.14,6,10),C.white,0,3,0,t);B(.5,.3,.3,C.white,0,6.05,.1,t);const hub=G();hub.position.set(0,6.05,.3);t.add(hub);for(let k=0;k<3;k++){const bl=B(.14,2.6,.05,C.white,0,1.3,0,G());const arm=G();arm.rotation.z=k*Math.PI*2/3;arm.add(bl);hub.add(arm)}anim.push({type:'spin',o:hub})}
 [[-3,-3,'cone'],[-2.2,-3.2,'ball'],[3,-3,'ball'],[3.1,-2.1,'cone'],[-3.1,2.6,'ball'],[-2.2,3.1,'cone'],[2.9,3,'ball'],[1.9,-3.2,'cone'],[-3.2,.4,'cone'],[3.2,.4,'ball'],[-.6,3.2,'ball'],[.4,-3.2,'ball']].forEach(([a,b,t],k)=>tree(X+a,Z+b,.8+(k%3)*.12,t,g));
 bench(g,X-.4,Z+2.6,Math.PI);bench(g,X+2.6,Z-.6,-Math.PI/2);lamp(g,X-2.6,Z+1.6);lamp(g,X+1.8,Z-2.4);
 // ABOUT (-1,-1): Maple Street homes
 [X,Z]=at(-1,-1);g=zone('about',X,YB+4.2,Z,[X-4,X+4,Z-4,Z+4,3.4]);
 grassPatch(g,X,Z,7.6,7.6,1);
 [[-2,-1.8,0xf4f1ea,C.red],[1.9,-1.8,0xf0dfc4,0x4c9a6a],[-2,1.9,0xdfe9f2,C.blue],[1.9,1.9,0xf4ecd0,C.yellow]].forEach(([a,b,w,r],k)=>{house(g,X+a,Z+b,2.2,1.9,1.4,w,r,k%2?0:0);fence(g,X+a-1.3,Z+b+1.25,X+a+1.3,Z+b+1.25)});
 tree(X,Z-3,.8,'cone',g);tree(X-.1,Z+.1,.9,'ball',g);tree(X+3.2,Z,.75,'cone',g);tree(X-3.2,Z,.75,'cone',g);
 // EXPERIENCE (1,-1): Career Avenue — three glass corporate towers, each taller
 [X,Z]=at(1,-1);g=zone('experience',X,YB+13.2,Z,[X-4,X+4,Z-4,Z+4,11]);
 slab(7.6,7.6,1,.08,0xe4e0d8,X,YB,Z,g);
 const glassTower=(p,x,z,w,d,h,mull,tint,nm,yr)=>{const t=G();t.position.set(x,YB,z);p.add(t);
  RB2(w+.5,.7,d+.5,0xf2f0eb,0,.35,0,t);B(w*.7,.55,.06,M(0x2c3e50),0,.3,d/2+.26,t);
  const sx=facMat(mull,'glass',Math.max(1,Math.round(d/.9)),Math.max(1,Math.round(h/.9))),sz=facMat(mull,'glass',Math.max(1,Math.round(w/.9)),Math.max(1,Math.round(h/.9)));
  [sx,sz].forEach(m=>{m.color.set(tint);m.roughness=.25;m.metalness=.2});
  const b=new T.Mesh(new T.BoxGeometry(w,h,d),[sx,sx,M(0x9aa7b3),M(0x9aa7b3),sz,sz]);b.position.y=.7+h/2;b.castShadow=b.receiveShadow=true;t.add(b);
  [[w/2,d/2],[-w/2,d/2],[w/2,-d/2],[-w/2,-d/2]].forEach(([a,c])=>B(.12,h,.12,mull,a,.7+h/2,c,t));
  const cw=w*.72,cd=d*.72;const crown=new T.Mesh(new T.BoxGeometry(cw,1.1,cd),[sx,sx,M(0x9aa7b3),M(0x9aa7b3),sz,sz]);crown.position.y=.7+h+.55;crown.castShadow=true;t.add(crown);
  B(cw+.1,.14,cd+.1,mull,0,.7+h+1.12,0,t);B(w+.08,.12,d+.08,mull,0,.7+h+.02,0,t);mesh(new T.CylinderGeometry(.03,.03,1.4,6),0x9aa7b3,cw*.3,.7+h+1.85,0,t);
  const sm=sign(nm,w*.92,.55,{bg:'#1f2a36',fg:'#ffffff',size:.6,sub:yr});plane(sm,w*.92,.55,0,1.3,d/2+.07,0,t);return t};
 glassTower(g,X+1.4,Z+2.2,2.2,2.2,4.2,0xe9edf1,0xcfe3f2,'REPLIQ','2023');
 glassTower(g,X+2.4,Z-1.6,2.2,2.4,6.6,0xd9dde2,0xc4ded6,'TUTORS','2024');
 glassTower(g,X-1.9,Z-1.8,2.6,2.6,9.4,0x2f3a46,0xd2dcef,'MEDICARE','2025');
 [[-3.3,2.2,'cone'],[-2.2,3.2,'ball'],[-1,2.4,'cone'],[3.4,3.2,'cone']].forEach(([a,b2,tp])=>tree(X+a,Z+b2,.75,tp,g));bench(g,X-1.6,Z+1.2,Math.PI/2);
 // EDUCATION (0,-1): university with columns, pediment and clock dome
 [X,Z]=at(0,-1);used.add('0,-1');g=zone('education',X,YB+7.6,Z-.6,[X-4,X+4,Z-4,Z+4,6]);
 grassPatch(g,X,Z,7.6,7.6,1);slab(1.4,4.4,.3,.07,0xe8e2d4,X,YB,Z+2,g);
 {const u=G();u.position.set(X,YB,Z-1.2);g.add(u);const STONE=0xf1e8d6,STONE2=0xe3d6bd;
  for(let k=0;k<3;k++)B(5.6-k*.3,.16,3.2-k*.2,STONE2,0,.08+k*.16,.15+k*.0,u);
  const body=bld(u,0,-.3,5.2,2.6,2.4,STONE,{trim:STONE2,roof:0xc9b99a,ac:false,cap:false});body.position.y=.48;
  [-2.1,2.1].forEach(x=>{const w=bld(u,x,-.2,1.2,2.8,2.9,STONE,{trim:STONE2,roof:0xc9b99a,ac:false,cap:true});w.position.y=.48});
  for(let k=0;k<6;k++)mesh(new T.CylinderGeometry(.13,.15,2.2,12),0xfbf7ef,-1.25+k*.5,.48+1.1,1.2,u);
  B(3.2,.22,.5,STONE2,0,.48+2.3,1.2,u);
  const sh=new T.Shape();sh.moveTo(-1.75,0);sh.lineTo(1.75,0);sh.lineTo(0,.75);const pg=new T.ExtrudeGeometry(sh,{depth:.55,bevelEnabled:false});pg.translate(0,0,-.27);mesh(pg,0xfbf7ef,0,.48+2.41,1.2,u);
  plane(sign('DIU · UNIVERSITY',2.2,.2,{bg:'#e3d6bd',fg:'#5a4632',size:.75,weight:600,font:'Georgia,serif'}),2.2,.2,0,.48+2.3,1.46,0,u);
  mesh(new T.CylinderGeometry(.75,.8,.9,20),STONE,0,.48+2.4+.45,-.3,u);mesh(new T.SphereGeometry(.72,24,12,0,Math.PI*2,0,Math.PI/2),M(0x6f9e8a,{roughness:.4,metalness:.3}),0,.48+3.3,-.3,u);
  mesh(new T.CylinderGeometry(.04,.04,.5,6),0xd9b46a,0,.48+4.2,-.3,u);
  const ck=sign('XII',.6,.6,{bg:'#fbf7ef',fg:'#5a4632',size:.4,font:'Georgia,serif'});const cl=new T.Mesh(new T.CircleGeometry(.3,24),ck);cl.position.set(0,.48+2.85,.47);u.add(cl)}
 tree(X-3.1,Z+2.6,.85,'ball',g);tree(X+3.1,Z+2.6,.85,'ball',g);tree(X-3.2,Z+.4,.75,'cone',g);tree(X+3.2,Z+.4,.75,'cone',g);bench(g,X-1.6,Z+3,Math.PI);bench(g,X+1.6,Z+3,Math.PI);lamp(g,X-.9,Z+3.2);lamp(g,X+.9,Z+3.2);
 // WORK (1,0): downtown block — plaza + three project buildings
 [X,Z]=at(1,0);g=zone('work',X-2,YB+2.6,Z+2.4,[X-4,X,Z+.8,Z+4,1.6]);
 slab(3.8,2.8,.5,.05,0xe8e4dc,X-2,YB,Z+2.4,g);plane(sign('Case studies',2.2,.6,{bg:'#e2553f',fg:'#fff',size:.5}),2.2,.6,X-2,YB+1.1,Z+2.42,0,g);B(.06,.8,.06,C.dark,X-3,YB+.4,Z+2.4,g);B(.06,.8,.06,C.dark,X-1,YB+.4,Z+2.4,g);bench(g,X-2,Z+3.3,Math.PI);tree(X-3.4,Z+1.2,.7,'cone',g);
 let s=zone('medicare',X+2,YB+6.4,Z+1.9,[X+.2,X+4,Z,Z+4,4.6]);
 {const b=bld(s,X+2,Z+1.9,3.4,3.6,4,0xf6f4ef,{trim:C.red,ac:false});const cr=G();cr.position.set(0,2.8,1.83);b.add(cr);B(.9,.26,.04,C.red,0,0,0,cr);B(.26,.9,.04,C.red,0,0,0,cr);
  const hp=new T.Mesh(new T.CylinderGeometry(1.2,1.2,.06,28),M(0x5b5f64));hp.position.set(0,4.15,0);b.add(hp);const hm=sign('H',1.4,1.4,{bg:'#5b5f64',fg:'#ffffff',size:.7});const hh=new T.Mesh(new T.CircleGeometry(.9,28),hm);hh.rotation.x=-Math.PI/2;hh.position.set(0,4.19,0);b.add(hh);
  plane(sign('Hospital',2,.42,{bg:'#ffffff',fg:'#c9432f',size:.62}),2,.42,0,3.55,1.84,0,b);awning(b,0,1.05,1.8,2.2,C.red,C.white);b.children.forEach(o=>{if(o.position.z===2.03)o.position.z=1.83})}
 s=zone('nedu',X+2.2,YB+5.6,Z-2.3,[X+.6,X+4,Z-4,Z-.6,3.6]);
 {const b=bld(s,X+2.2,Z-2.3,3,3.2,3.2,0xe8f0de,{trim:C.green,solar:true,ac:false});plane(sign('Nedu academy',2.6,.42,{bg:'#4f9a5c',fg:'#fff',size:.58}),2.6,.42,0,2.75,1.62,0,b);B(1.6,.1,.6,C.yellow,0,1.05,1.9,b)}
 s=zone('prohr',X-2.2,YB+9.6,Z-2.2,[X-3.8,X-.6,Z-3.8,Z-.6,7.6]);
 {const b=bld(s,X-2.2,Z-2.2,2.6,2.6,7.2,0xdfe6ec,{style:'band',trim:0x8a96a3,ac:true});plane(sign('ProHR',1.8,.48,{bg:'#26292e',fg:'#fff',size:.62}),1.8,.48,0,7.7,1.32,0,b)}
 // SKILLS (-1,0): turf football field
 [X,Z]=at(-1,0);g=zone('skills',X,YB+3.8,Z,[X-4,X+4,Z-4,Z+4,2.4]);
 {const ft=canv(640,400,(c,w,h)=>{for(let k=0;k<10;k++){c.fillStyle=k%2?'#4f9a3c':'#5aa845';c.fillRect(k*w/10,0,w/10,h)}c.strokeStyle='#f4f6ef';c.lineWidth=5;const m=16;
   c.strokeRect(m,m,w-2*m,h-2*m);c.beginPath();c.moveTo(w/2,m);c.lineTo(w/2,h-m);c.stroke();c.beginPath();c.arc(w/2,h/2,46,0,Math.PI*2);c.stroke();c.fillStyle='#f4f6ef';c.beginPath();c.arc(w/2,h/2,5,0,Math.PI*2);c.fill();
   [[m,1],[w-m,-1]].forEach(([x,d])=>{c.strokeRect(d>0?x:x-96,h/2-88,96,176);c.strokeRect(d>0?x:x-38,h/2-44,38,88);c.beginPath();c.arc(x+d*72,h/2,4,0,Math.PI*2);c.fill();c.beginPath();c.arc(x+d*72,h/2,46,d>0?-.93:Math.PI-.93,d>0?.93:Math.PI+.93);c.stroke()});
   [[m,m,0],[w-m,m,Math.PI/2],[w-m,h-m,Math.PI],[m,h-m,-Math.PI/2]].forEach(([x,y,a])=>{c.beginPath();c.arc(x,y,10,a,a+Math.PI/2);c.stroke()})});
  slab(7.4,5,.4,.05,0x3f7f33,X,YB,Z-.9,g);
  const fm=new T.Mesh(new T.PlaneGeometry(7,4.6),new T.MeshStandardMaterial({map:ft,roughness:.95}));fm.rotation.x=-Math.PI/2;fm.position.set(X,YB+.06,Z-.9);fm.receiveShadow=true;g.add(fm);
  const NET=new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.35,roughness:1,side:T.DoubleSide});
  [-3.42,3.42].forEach((dx,k)=>{const gl=G();gl.position.set(X+dx,YB+.06,Z-.9);gl.rotation.y=k?Math.PI:0;g.add(gl);
   B(.07,.62,.07,C.white,0,.31,-.6,gl);B(.07,.62,.07,C.white,0,.31,.6,gl);B(.07,.07,1.27,C.white,0,.62,0,gl);
   const back=new T.Mesh(new T.PlaneGeometry(1.2,.6),NET);back.position.set(-.38,.3,0);back.rotation.y=Math.PI/2;gl.add(back);
   const top=new T.Mesh(new T.PlaneGeometry(.38,1.2),NET);top.position.set(-.19,.6,0);top.rotation.x=-Math.PI/2;gl.add(top);
   [-.6,.6].forEach(z=>{const sd=new T.Mesh(new T.PlaneGeometry(.38,.6),NET);sd.position.set(-.19,.3,z);gl.add(sd)})});
  mesh(new T.SphereGeometry(.09,12,10),C.white,X+.6,YB+.15,Z-.6,g);
  const POST=M(0x2f3a33),FN=new T.MeshStandardMaterial({color:0x2f5a3a,transparent:true,opacity:.28,roughness:1,side:T.DoubleSide});
  const netFence=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/1.2));for(let k=0;k<=n;k++)mesh(new T.CylinderGeometry(.035,.035,1.6,6),POST,x0+(x1-x0)*k/n,YB+.8,z0+(z1-z0)*k/n,g);const pl=new T.Mesh(new T.PlaneGeometry(L,1.5),FN);pl.position.set((x0+x1)/2,YB+.8,(z0+z1)/2);pl.rotation.y=-Math.atan2(z1-z0,x1-x0);g.add(pl)};
  netFence(X-3.8,Z-3.5,X+3.8,Z-3.5);netFence(X-3.8,Z-3.5,X-3.8,Z+1.7);
  for(let k=0;k<3;k++)B(5,.2,.4,k%2?C.white:0xdedad2,X+.3,YB+.1+k*.2,Z+2.3+k*.4,g);[-1.6,0,1.6].forEach(dx=>B(.9,.06,.3,[C.red,C.blue,C.yellow][Math.abs(dx)>1?(dx<0?0:2):1],X+.3+dx,YB+.62,Z+3.1,g));
  plane(sign('Skills field',2.6,.5,{bg:'#3f7f33',fg:'#fff',size:.56}),2.6,.5,X+.3,YB+.95,Z+2.08,0,g);
  [[3.5,3.4],[-3.4,3.4]].forEach(([a,b])=>tree(X+a,Z+b,.75,'cone',g));lamp(g,X+3.7,Z-3.3);lamp(g,X+3.7,Z+1.6)}
 // CONTACT (0,1): corner café + market
 [X,Z]=at(0,1);g=zone('contact',X,YB+4.6,Z,[X-4,X+4,Z-4,Z+4,3]);
 {const cf=bld(g,X-1.7,Z-1.2,3.2,2.6,2.2,0xf6f2ec,{trim:0x8a5bb5,ac:true});plane(sign('Café',1.4,.5,{bg:'#f6f2ec',fg:'#8a5bb5',size:.8,weight:700,font:'Georgia,serif'}),1.4,.5,0,2.6,1.32,0,cf);awning(cf,0,1.25,1.3,2.8,0x8a5bb5,C.white);
  const mk=bld(g,X+2,Z-1.4,2.6,2.4,1.8,0xf6f2ec,{trim:C.red,ac:false});plane(sign('Market',1.4,.42,{bg:'#e2553f',fg:'#fff',size:.6}),1.4,.42,0,2.15,1.22,0,mk);awning(mk,0,1.1,1.2,2.4,C.red,C.white);
  [[-2.6,1.8],[-.9,2.1],[.8,1.7]].forEach(([a,b])=>{mesh(new T.CylinderGeometry(.35,.35,.05,14),C.white,X+a,YB+.6,Z+b,g);mesh(new T.CylinderGeometry(.04,.04,.6,6),C.dark,X+a,YB+.3,Z+b,g);mesh(new T.ConeGeometry(.55,.25,12),a<0?0x8a5bb5:C.red,X+a,YB+1.6,Z+b,g);mesh(new T.CylinderGeometry(.02,.02,1.1,5),C.dark,X+a,YB+1,Z+b,g)});
  plane(sign('contact@taifulanan.com',3,.34,{bg:'#26292e',fg:'#fff',size:.5}),3,.34,X+2,YB+.9,Z+3.2,0,g);B(3.1,.4,.06,C.dark,X+2,YB+.9,Z+3.16,g);
  tree(X+3.3,Z+2.2,.8,'ball',g);tree(X-3.3,Z+3.3,.75,'cone',g)}

 // TESTIMONIALS (-1,1): community square — gazebo, kind-words board, speech bubbles
 [X,Z]=at(-1,1);g=zone('testimonials',X+1.8,YB+3.2,Z-.6,[X-4,X+4,Z-4,Z+4,3]);
 slab(7.6,7.6,1,.07,0xece6da,X,YB,Z,g);grassPatch(g,X-2.2,Z+2.3,3,2.6,.6);grassPatch(g,X+2.3,Z-2.4,2.8,2.4,.6);
 {const gz=G();gz.position.set(X+1.6,YB+.07,Z+1.5);g.add(gz);mesh(new T.CylinderGeometry(1.35,1.45,.22,6),0xf3efe6,0,.11,0,gz);
  for(let k=0;k<6;k++){const a=k*Math.PI/3;mesh(new T.CylinderGeometry(.05,.05,1.5,8),C.white,Math.cos(a)*1.15,.97,Math.sin(a)*1.15,gz)}
  mesh(new T.CylinderGeometry(1.25,1.25,.12,6),C.white,0,1.75,0,gz);mesh(new T.ConeGeometry(1.55,.9,6),C.red,0,2.26,0,gz);mesh(new T.SphereGeometry(.09,10,8),0xd9b46a,0,2.75,0,gz);
  for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;if(k===1)continue;const r=B(1.1,.05,.05,C.white,Math.cos(a)*1.1,.55,Math.sin(a)*1.1,gz);r.rotation.y=-a+Math.PI/2}
  bench(gz,0,-.3,0);lampHead&&0}
 {const bd=G();bd.position.set(X-1.6,YB+.07,Z-1.4);bd.rotation.y=.0;g.add(bd);[-1.3,1.3].forEach(x=>B(.1,2.1,.1,0x7a5a42,x,1.05,0,bd));
  B(2.9,1.6,.12,0x9a6a45,0,1.45,0,bd);B(2.7,1.42,.02,0xe9dcc4,0,1.45,.07,bd);B(3.1,.12,.3,C.red,0,2.32,0,bd);
  plane(sign('Kind words',1.6,.26,{bg:'#e2553f',fg:'#fff',size:.62}),1.6,.26,0,2.3,.16,0,bd);
  const NC=['#ffe08a','#ffc0b5','#bfe3c5','#bcd6f2','#f2c6ec','#ffd3a1'];let k=0;
  for(let r=0;r<3;r++)for(let c=0;c<5;c++){const nm=sign('\u201C \u201D',.36,.36,{bg:NC[(k++)%NC.length],fg:'rgba(0,0,0,.35)',size:.5});const n=plane(nm,.36,.36,-1.05+c*.52+(r%2)*.08,1.0+r*.42,.085,0,bd);n.rotation.z=((r*5+c)%5-2)*.05}}
 const bubble=(x,z,y,col,ry)=>{const b=G();b.position.set(x,YB,z);b.rotation.y=ry;g.add(b);mesh(new T.CylinderGeometry(.04,.05,y,6),C.dark,0,y/2,0,b);
  const sh=new T.Shape();const w=1.3,h=.85,r=.3;sh.moveTo(-w/2+r,-h/2);sh.lineTo(-.15,-h/2);sh.lineTo(-.3,-h/2-.28);sh.lineTo(.05,-h/2);sh.lineTo(w/2-r,-h/2);sh.absarc(w/2-r,-h/2+r,r,-Math.PI/2,0);sh.lineTo(w/2,h/2-r);sh.absarc(w/2-r,h/2-r,r,0,Math.PI/2);sh.lineTo(-w/2+r,h/2);sh.absarc(-w/2+r,h/2-r,r,Math.PI/2,Math.PI);sh.lineTo(-w/2,-h/2+r);sh.absarc(-w/2+r,-h/2+r,r,Math.PI,Math.PI*1.5);
  const geo=new T.ExtrudeGeometry(sh,{depth:.18,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:3,curveSegments:10});geo.translate(0,0,-.09);mesh(geo,col,0,y+.55,0,b);
  plane(sign('\u201C\u201D',.9,.55,{bg:'#'+new T.Color(col).getHexString(),fg:'#ffffff',size:.95,font:'Georgia,serif'}),.9,.55,0,y+.58,.15,0,b);return b};
 bubble(X+2.6,Z-1.9,1.2,C.red,-.3);bubble(X-2.9,Z+1.6,.8,0x5b8fd6,.4);
 tree(X+3.3,Z-3.2,.75,'cone',g);tree(X-3.3,Z+3.3,.8,'ball',g);tree(X+.2,Z-3.3,.75,'ball',g);lamp(g,X-.2,Z+3.2);lamp(g,X+3.3,Z+.1);bench(g,X-.6,Z+.9,Math.PI/2);
 /* the rest of the city */
 let seed=21;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 const WALLS=[0xf4f1ea,0xf1dcc6,0xefc4c0,0xdfe9e0,0xe9b98f,0xf4ecd0,0xdfe6ec,0xbfe0c4,0x6fa86c];
 blocks.forEach(([i,j])=>{if(used.has(i+','+j))return;const x=i*P,z=j*P,r=rnd();
  if(r<.22){grassPatch(scene,x,z,7.6,7.6,1);for(let k=0;k<16;k++)tree(x+(rnd()-.5)*6.6,z+(rnd()-.5)*6.6,.7+rnd()*.4,rnd()>.45?'cone':'ball');if(rnd()>.5){const pd=mesh(new T.CylinderGeometry(1,1,.06,24),M(C.water,{roughness:.2}),x+(rnd()-.5)*2,YB+.08,z+(rnd()-.5)*2,scene);pd.castShadow=false}}
  else if(r<.4){grassPatch(scene,x,z,7.6,7.6,1);const rc=[C.red,0x4c9a6a,C.blue,C.yellow];[[-2,-1.8],[1.9,-1.8],[-2,1.9],[1.9,1.9]].forEach(([a,b],k)=>{if(rnd()<.2)return;house(scene,x+a,z+b,2+rnd()*.4,1.8,1.3+rnd()*.3,WALLS[Math.floor(rnd()*6)],rc[Math.floor(rnd()*4)])});tree(x,z,.8,'ball')}
  else{const cells=[[-2,-2],[2,-2],[-2,2],[2,2]];cells.forEach(([a,b])=>{const q=rnd();if(q<.18){grassPatch(scene,x+a,z+b,3.4,3.4,.6);tree(x+a-.6,z+b,.75,'ball');tree(x+a+.7,z+b+.4,.7,'cone');return}
   const w=2.4+rnd()*.8,d=2.4+rnd()*.8,h=[2.2,3.4,4.6,6.2,8][Math.floor(rnd()*5)];const wall=WALLS[Math.floor(rnd()*WALLS.length)];
   bld(scene,x+a,z+b,w,d,h,wall,{style:h>5&&rnd()>.5?'balc':rnd()>.8?'band':'win',trim:rnd()>.55?C.red:C.white,solar:rnd()>.6});
   if(rnd()>.5){const sh=rnd()>.5;if(h<3)awning(scene,x+a,YB+1,z+b+d/2,w*.8,sh?C.red:0x3d8fd6,C.white)}});
   if(rnd()>.4)tree(x+(rnd()>.5?3.4:-3.4),z+(rnd()-.5)*5,.7,'cone')}});
 [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5],[1.5,-.5],[1.5,.5],[-1.5,-.5],[-1.5,.5],[.5,1.5],[-.5,-1.5],[.5,-1.5]].forEach(([a,b])=>lamp(scene,a*P-2.6,b*P-2.6));
 flushTrees();

 /* traffic */
 const HEAD=new T.MeshStandardMaterial({color:0xfff6dc,emissive:0xfff0c0,emissiveIntensity:0});const cars=[];const CC=[C.red,C.yellow,C.blue,0xe88a3a,0x9fd0e6,0xf4f1ea,0x7a5bb5,0x5aa86a];
 function car(c,bus){const g=G();scene.add(g);const L=bus?3.2:1.3,Wd=bus?.95:.68;[Wd/2-.14,-Wd/2+.14].forEach(b=>B(.04,.1,.14,HEAD,L/2+.01,bus?.45:.36,b,g));B(L,bus?.9:.36,Wd,c,0,bus?.62:.34,0,g);if(!bus){B(.7,.3,Wd-.06,c,-.08,.66,0,g);B(.72,.2,Wd-.04,M(0x47596b,{roughness:.3}),-.08,.68,0,g)}else{B(L-.3,.35,Wd+.02,M(0x47596b,{roughness:.3}),-.05,.82,0,g);B(L+.02,.1,Wd+.02,C.white,0,1.12,0,g)}
  const wx=bus?[1.1,-1.1]:[.42,-.42];wx.forEach(a=>[Wd/2-.04,-Wd/2+.04].forEach(b=>{const w=mesh(new T.CylinderGeometry(.16,.16,.1,10),C.wheel,a,.16,b,g);w.rotation.x=Math.PI/2}));return g}
 const lanes=[];for(let k=-N-1;k<=N;k++){const r=(k+.5)*P;lanes.push(['x',r+.75,1],['x',r-.75,-1],['z',r+.75,-1],['z',r-.75,1])}
 const EXT=N*P+12;
 for(let n=0;n<34;n++){const ln=lanes[Math.floor(rnd()*lanes.length)];const bus=n===0||n===17;cars.push({g:car(bus?C.yellow:CC[Math.floor(rnd()*CC.length)],bus),ax:ln[0],c:ln[1],dir:ln[2],p:(rnd()*2-1)*EXT,v:bus?2:2.4+rnd()*1.4})}
 const placeCar=c=>{if(c.ax==='x'){c.g.position.set(c.p,0,c.c);c.g.rotation.y=c.dir>0?0:Math.PI}else{c.g.position.set(c.c,0,c.p);c.g.rotation.y=c.dir>0?-Math.PI/2:Math.PI/2}};
 cars.forEach(placeCar);

 /* camera */
 const cam=new T.OrthographicCamera(-1,1,1,-1,.1,300);
 const OFF=new T.Vector3(24,30,30);
 const center=new T.Vector3(1.5,0,1);
 const cur={t:center.clone(),z:1},goal={t:center.clone(),z:1};
 let W=1,H=1;
 const VH=30;let viewH=VH;
 function resize(){W=innerWidth;H=innerHeight;renderer.setSize(W,H,false);const a=W/H;viewH=VH;cam.left=-viewH*a/2;cam.right=viewH*a/2;cam.top=viewH/2;cam.bottom=-viewH/2;cam.updateProjectionMatrix();if(window.flyTo)flyTo(active,true)}
 const right=new T.Vector3(),up=new T.Vector3();
 const introEl=$('#intro');
 // the part of the screen not covered by the header, intro card or panel
 function freeRect(id){let x0=0,x1=W,y0=Math.min(76,H*.14),y1=H;
  if(id){const sheet=W<=700&&!(H<=520&&W>H);if(sheet){y1=H-panel.offsetHeight}else{x1=W-panel.offsetWidth-24}}
  else if(!document.body.classList.contains('nointro')&&introEl.offsetParent){const r=introEl.getBoundingClientRect();if(W<=700&&!(H<=520&&W>H)){y1=r.top-8;y0=Math.max(y0,H<700?96:110)}else{x0=r.right+8}}
  return [x0,x1,y0,Math.max(y0+80,y1)]}
 const FIT={home:9,about:9,experience:11,education:9,work:11,medicare:6,nedu:6,prohr:7,skills:9,testimonials:9,contact:9};
 window.flyTo=(id,quick)=>{
  cam.position.copy(cur.t).add(OFF);cam.lookAt(cur.t);cam.updateMatrixWorld();right.setFromMatrixColumn(cam.matrixWorld,0);up.setFromMatrixColumn(cam.matrixWorld,1);
  const [x0,x1,y0,y1]=freeRect(id&&anchors[id]?id:null),fw=x1-x0,fh=y1-y0,ppu0=H/viewH;
  if(!id||!anchors[id]){const cw=W<=700?32:36,ch=W<=700?26:26;goal.z=Math.max(.42,Math.min(1.35,fw/(cw*ppu0),fh/(ch*ppu0)));goal.t.copy(center)}
  else{const f=FIT[id]||9;goal.z=Math.max(.8,Math.min(2.6,fw/(f*1.35*ppu0),fh/(f*1.15*ppu0)));goal.t.copy(anchors[id]);goal.t.y=YB+1}
  const ppu=ppu0*goal.z,dx=(x0+x1)/2-W/2,dy=(y0+y1)/2-H/2;goal.t.addScaledVector(right,-dx/ppu);goal.t.addScaledVector(up,dy/ppu);
  if(RM||quick){cur.t.copy(goal.t);cur.z=goal.z}
 };
 // pan (drag), pinch and wheel zoom
 const ptrs=new Map();let dragged=false,pinch0=0,z0=1;
 const clampT=()=>{const d=new T.Vector3().subVectors(goal.t,center);d.y=0;if(d.length()>34){d.setLength(34);goal.t.set(center.x+d.x,goal.t.y,center.z+d.z)}};
 const panBy=(dx,dy)=>{const ppu=H/(viewH/cur.z);goal.t.addScaledVector(right,-dx/ppu);goal.t.addScaledVector(up,dy/ppu);clampT();cur.t.copy(goal.t)};
 const zoomTo=z=>{goal.z=Math.max(.38,Math.min(3.2,z));};
 renderer.domElement.addEventListener('wheel',e=>{e.preventDefault();zoomTo(goal.z*Math.exp(-e.deltaY*.0015))},{passive:false});
 Object.values(zones).forEach(z=>z.traverse(o=>o.userData.zone=z.userData.zone));
 const ray=new T.Raycaster(),mouse=new T.Vector2();let hover=null,downAt=null,last2=null;
 const pick=e=>{mouse.set(e.clientX/W*2-1,-(e.clientY/H)*2+1);ray.setFromCamera(mouse,cam);const hit=ray.intersectObjects(Object.values(zones),true)[0];return hit?hit.object.userData.zone:null};
 renderer.domElement.addEventListener('pointermove',e=>{if(ptrs.has(e.pointerId)){const pv=ptrs.get(e.pointerId);const dx=e.clientX-pv.x,dy=e.clientY-pv.y;pv.x=e.clientX;pv.y=e.clientY;
  if(ptrs.size===2){const [p1,p2]=[...ptrs.values()];const d=Math.hypot(p1.x-p2.x,p1.y-p2.y);if(pinch0)zoomTo(z0*d/pinch0);dragged=true;return}
  if(downAt&&Math.hypot(e.clientX-downAt[0],e.clientY-downAt[1])>8)dragged=true;if(dragged){panBy(dx,dy);renderer.domElement.style.cursor='grabbing';return}}
  if(e.pointerType!=='mouse')return;hover=pick(e);renderer.domElement.style.cursor=hover?'pointer':'';$$('.tag').forEach(t=>t.classList.toggle('hot',t.dataset.go===hover||t.dataset.go===active))});
 renderer.domElement.addEventListener('pointerdown',e=>{renderer.domElement.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptrs.size===1){downAt=[e.clientX,e.clientY];dragged=false}else if(ptrs.size===2){const [p1,p2]=[...ptrs.values()];pinch0=Math.hypot(p1.x-p2.x,p1.y-p2.y);z0=goal.z}});
 renderer.domElement.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch0=0});
 renderer.domElement.addEventListener('pointerup',e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch0=0;if(ptrs.size)return;renderer.domElement.style.cursor='';if(!downAt||dragged){downAt=null;return}downAt=null;const z=pick(e);if(z)go(z);else if(active)overview()});
 tagsEl.addEventListener('pointerover',e=>{const t=e.target.closest('.tag');hover=t?t.dataset.go:null});
 tagsEl.addEventListener('pointerout',()=>{hover=null});
 if(document.fonts&&document.fonts.load)Promise.all(['700 64px Outfit','600 32px Outfit'].map(f=>document.fonts.load(f))).then(()=>signs.forEach(s=>{s.draw(s.c.getContext('2d'),s.c.width,s.c.height);s.t.needsUpdate=true})).catch(()=>{});

 /* ---------- weather: clear / cloudy / rain / snow ---------- */
 const WX={clear:{cloud:0,rain:0,snow:0,dim:0},cloudy:{cloud:1,rain:0,snow:0,dim:.5},rain:{cloud:1,rain:1,snow:0,dim:.7},snow:{cloud:.75,rain:0,snow:1,dim:.3}};
 const WXNAME={clear:'Clear',cloudy:'Cloudy',rain:'Rainy',snow:'Snowy'};
 let wxKey='clear';try{const k=localStorage.getItem('cityWeather');if(WX[k])wxKey=k}catch(e){}
 const wv=Object.assign({},WX[wxKey]);
 // materials that react to weather, with their base colours
 const tint=[[M(C.grass),1],[M(C.grass2),1],[M(C.lime),.78],[M(C.lime2),.7],[M(0xd8d4cc),1],[M(C.walk),.75],[M(C.curb),.7]].map(([m,k])=>({m,k,base:m.color.clone()}));
 const roadM=M(C.road,{roughness:.95}),roadBase=roadM.color.clone();
 const SNOWC=new T.Color(0xffffff),WETC=new T.Color(0x666b72),SNOWROAD=new T.Color(0xc4c9cf);
 // clouds that drift over the city and cast soft shadows
 const cloudM=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});const cloudGs=[];
 for(let i=0;i<9;i++){const cg=G();const s0=1.4+((i*37)%10)/10;[[0,0,0,1.6],[1.6,-.3,.4,1.2],[-1.6,-.35,-.2,1.15],[.5,.6,0,1.1],[-.7,.4,.8,1]].forEach(([a,b,c,r])=>{const q=new T.Mesh(new T.SphereGeometry(r,14,10),cloudM);q.position.set(a,b,c);q.scale.y=.6;q.castShadow=true;cg.add(q)});cg.scale.setScalar(s0);cg.userData={x0:-40+i*10,z0:-28+((i*23)%56),sp:.6+(i%3)*.25};cg.position.y=15+(i%3)*1.5;cg.visible=false;scene.add(cg);cloudGs.push(cg)}
 // rain streaks and snow flakes follow the camera so they always fill the view
 const RN=2600,rPos=new Float32Array(RN*6),rv=[];const rnd2=()=>Math.random();
 for(let i=0;i<RN;i++){rv.push([(rnd2()-.5)*70,rnd2()*24,(rnd2()-.5)*70,14+rnd2()*6])}
 const rainGeo=new T.BufferGeometry();rainGeo.setAttribute('position',new T.BufferAttribute(rPos,3));
 const rainM=new T.LineBasicMaterial({color:0xd6e2ee,transparent:true,opacity:0,depthWrite:false});const rain=new T.LineSegments(rainGeo,rainM);rain.frustumCulled=false;scene.add(rain);
 const SN=2200,sPos=new Float32Array(SN*3),sv=[];for(let i=0;i<SN;i++)sv.push([(rnd2()-.5)*70,rnd2()*24,(rnd2()-.5)*70,.8+rnd2()*.8,rnd2()*6]);
 const snowGeo=new T.BufferGeometry();snowGeo.setAttribute('position',new T.BufferAttribute(sPos,3));
 const flake=canv(32,32,(g,w,h)=>{const gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,32,32)});
 const snowM=new T.PointsMaterial({size:5,sizeAttenuation:false,map:flake,transparent:true,opacity:0,depthWrite:false});const snow=new T.Points(snowGeo,snowM);snow.frustumCulled=false;scene.add(snow);
 /* ---------- city style: Classic / Noir (original dark, gloomy mood) ---------- */
 let styKey='classic';try{const k=localStorage.getItem('cityStyle');if(k==='noir'||k==='classic')styKey=k}catch(e){}
 let nv=styKey==='noir'?1:0,noirWas=-1;
 const NOIR_BG=new T.Color(0x12161b),NOIR_HEMI=new T.Color(0x56627a),NOIR_GROUND=new T.Color(0x0e1013),NOIR_MOON=new T.Color(0x9fb3d6);
 const allMats=[],seenM=new Set();
 const weatherMats=()=>new Set(tint.map(x=>x.m).concat([roadM]));
 // searchlights sweeping through the haze from the rooftops
 const beams=[];const beamM=new T.MeshBasicMaterial({color:0xfff1c8,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false});
 [[9.1,11.8,-12.8,.42,0],[-26,6,-22,.5,2.1],[30,6,8,.46,4.2]].forEach(([x,y,z,tilt,ph])=>{const g=G();g.position.set(x,y,z);const tiltG=G();tiltG.rotation.z=tilt;g.add(tiltG);const geo=new T.ConeGeometry(3.2,46,24,1,true);geo.rotateX(Math.PI);geo.translate(0,23,0);const m=new T.Mesh(geo,beamM);tiltG.add(m);mesh(new T.CylinderGeometry(.35,.45,.5,12),C.dark,0,.25,0,g);g.visible=false;scene.add(g);beams.push({g,ph})});
 function noirPass(now){
  if(!allMats.length){scene.traverse(o=>{if(!o.material)return;[].concat(o.material).forEach(m=>{if(!m.color||seenM.has(m)||m.isLineBasicMaterial||m.isPointsMaterial||m===beamM||m===lampHead||m===HEAD||(m.colorWrite===false))return;seenM.add(m);allMats.push({m,base:m.color.clone()})})})}
  if(nv<.001&&noirWas===0)return;noirWas=nv<.001?0:1;
  const wm=weatherMats(),tmpC=new T.Color();
  allMats.forEach(({m,base})=>{const src=wm.has(m)?m.color:base;const l=src.r*.3+src.g*.59+src.b*.11;tmpC.setRGB(l*.42,l*.46,l*.54);m.color.copy(src).lerp(tmpC,nv*.88)});
  beamM.opacity=.085*nv;beams.forEach((b,i)=>{b.g.visible=nv>.02;if(!RM)b.g.rotation.y=now/4200+b.ph})}
 function setStyle(k){styKey=k;try{localStorage.setItem('cityStyle',k)}catch(e){}$$('#sty [data-s]').forEach(b=>b.setAttribute('aria-checked',b.dataset.s===k));window._wxChanged=1}
 function stepWeather(dt,now){const tg=WX[wxKey],k=RM?1:Math.min(1,dt*1.1);for(const key in wv)wv[key]+=(tg[key]-wv[key])*k;
  const ct=cur.t;
  cloudGs.forEach(cg=>{cg.visible=wv.cloud>.3;const u=cg.userData;let x=u.x0+(now/1000)*u.sp;x=((x+45)%90+90)%90-45;cg.position.x=ct.x+x;cg.position.z=ct.z+u.z0});
  rainM.opacity=.55*wv.rain;rain.visible=wv.rain>.02;
  if(rain.visible){for(let i=0;i<RN;i++){const r=rv[i];if(!RM)r[1]-=r[3]*dt;if(r[1]<0){r[1]+=24;r[0]=(Math.random()-.5)*70;r[2]=(Math.random()-.5)*70}const x=ct.x+r[0],y=r[1],z=ct.z+r[2];const o=i*6;rPos[o]=x;rPos[o+1]=y;rPos[o+2]=z;rPos[o+3]=x+.12;rPos[o+4]=y-.75;rPos[o+5]=z+.05}rainGeo.attributes.position.needsUpdate=true}
  snowM.opacity=.95*wv.snow;snow.visible=wv.snow>.02;
  if(snow.visible){for(let i=0;i<SN;i++){const f=sv[i];if(!RM){f[1]-=f[3]*dt;f[4]+=dt}if(f[1]<0){f[1]+=24;f[0]=(Math.random()-.5)*70;f[2]=(Math.random()-.5)*70}const o=i*3;sPos[o]=ct.x+f[0]+Math.sin(f[4])*.35;sPos[o+1]=f[1];sPos[o+2]=ct.z+f[2]+Math.cos(f[4]*.8)*.25}snowGeo.attributes.position.needsUpdate=true}
  tint.forEach(({m,k:kk,base})=>m.color.copy(base).lerp(SNOWC,wv.snow*kk));
  roadM.color.copy(roadBase).lerp(WETC,wv.rain*.55).lerp(SNOWROAD,wv.snow*.45);roadM.roughness=.95-wv.rain*.45}
 function setWeather(k){if(!WX[k])return;wxKey=k;try{localStorage.setItem('cityWeather',k)}catch(e){}$$('#wx [data-wx]').forEach(b=>b.setAttribute('aria-checked',b.dataset.wx===k));window._wxChanged=1}
 $$('#wx [data-wx]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();setWeather(b.dataset.wx);setTheme(false)}));setWeather(wxKey);
 const themeBtn=$('#themeBtn'),themeMenu=$('#themeMenu');function setTheme(o){themeMenu.classList.toggle('open',o);themeBtn.setAttribute('aria-expanded',o)}
 themeBtn.addEventListener('click',e=>{e.stopPropagation();setTheme(!themeMenu.classList.contains('open'))});
 document.addEventListener('click',e=>{if(!e.target.closest('#theme'))setTheme(false)});addEventListener('keydown',e=>{if(e.key==='Escape')setTheme(false)});

 /* live lighting: follows the time of day in Dhaka */
 const hemi=scene.children.find(o=>o.isHemisphereLight);
 const KF=[
  [0,'#1c2333','#5d6f9e','#20212c',.32,'#9fb2ff',.22,1],
  [5,'#26304a','#6f7fb0','#262636',.34,'#aab8ff',.24,1],
  [6.2,'#e3bfb6','#ffd2c2','#9a7a86',.5,'#ffb48a',.5,.5],
  [7.2,'#e4dccf','#f6ebe0','#c4b19a',.52,'#ffe2c4',.74,.05],
  [12,'#e2e3df','#eef0f0','#bdb5a5',.5,'#fff6e8',.8,0],
  [15,'#e1dbd2','#ece7df','#baa98f',.49,'#ffe3c2',.8,0],
  [16.4,'#e3d6c6','#f2e6d4','#b89c80',.5,'#ffd6a6',.82,0],
  [17.4,'#efc6a2','#ffdcb4','#b98a74',.55,'#ff9a5c',.9,.25],
  [18.6,'#6c6894','#a78fc4','#3d3550',.4,'#d58fc9',.35,.8],
  [20,'#1f2840','#6f82bd','#232333',.33,'#a8b8ff',.2,1],
  [24,'#1c2333','#5d6f9e','#20212c',.32,'#9fb2ff',.22,1]].map(k=>k.map(x=>typeof x==='string'?new T.Color(x):x));
 const tmp=new T.Color();
 const dhakaHour=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dhaka',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date());const g=t=>+p.find(x=>x.type===t).value;return g('hour')+g('minute')/60};
 window.cityHour=null;
 // the city sleeps from about midnight to 4:30 AM: windows dark, streets empty
 const sleepAt=h=>h>=23&&h<24?h-23:h<4.5?1:h<5.5?1-(h-4.5):0;let sleep=0;
 const PH=h=>h>=23.5||h<4.5?'Midnight':h>=5&&h<7?'Dawn':h>=7&&h<11?'Morning':h>=11&&h<14?'Midday':h>=14&&h<17?'Afternoon':h>=17&&h<18.75?'Sunset':h>=18.75&&h<20?'Dusk':'Night';
 let lastGlow=-1;
 function light(h){let i=0;while(i<KF.length-2&&h>=KF[i+1][0])i++;const a=KF[i],b=KF[i+1],t=(h-a[0])/(b[0]-a[0]||1),L=(x,y)=>tmp.copy(x).lerp(y,t);
  scene.background.copy(L(a[1],b[1]));{const lum=scene.background.r*.3+scene.background.g*.59+scene.background.b*.11;const ws=new T.Color(0xc3c8cd).lerp(new T.Color(0x8c96a2),wv.rain).lerp(new T.Color(0xe4e9ee),wv.snow).multiplyScalar(Math.min(1,Math.max(.18,lum/.9)));scene.background.lerp(ws,Math.max(wv.dim,wv.snow*.8)*.85)}scene.fog.color.copy(scene.background);scene.fog.near=58-18*Math.max(wv.rain,wv.snow);scene.fog.far=96-24*Math.max(wv.rain,wv.snow);
  hemi.color.copy(L(a[2],b[2]));hemi.groundColor.copy(L(a[3],b[3]));hemi.intensity=a[4]+(b[4]-a[4])*t;
  hemi.color.lerp(new T.Color(0xc9d0d8),wv.dim*.6);hemi.intensity*=1-wv.dim*.12;
  hemi.color.lerp(NOIR_HEMI,nv);hemi.groundColor.lerp(NOIR_GROUND,nv);hemi.intensity+=(.34-hemi.intensity)*nv;
  sun.color.copy(L(a[5],b[5]));sun.intensity=(a[6]+(b[6]-a[6])*t)*(1-wv.dim*.78);
  const day=h>=5.5&&h<=19,th=day?(h-5.5)/13.5*Math.PI:Math.PI/2;sun.position.set(-Math.cos(th)*28,day?Math.max(6,Math.sin(th)*30):28,day?12:-8);
  sun.color.lerp(NOIR_MOON,nv);sun.intensity+=(.3-sun.intensity)*nv;if(nv>.5)sun.position.set(-18,26,-14);
  scene.background.lerp(NOIR_BG.clone().lerp(new T.Color(0x3a4048),wv.dim*.4),nv);scene.fog.color.copy(scene.background);scene.fog.near+=(26-scene.fog.near)*nv;scene.fog.far+=(68-scene.fog.far)*nv;
  sleep=sleepAt(h);const glow0=a[7]+(b[7]-a[7])*t,glow=Math.max(glow0,wv.dim*.32,nv*.9),gk=glow+sleep*7;if(Math.abs(gk-lastGlow)>.002){lastGlow=gk;facMats.forEach(m=>m.emissiveIntensity=glow*.95*(1-sleep*.97));lampHead.emissiveIntensity=glow*1.4;HEAD.emissiveIntensity=Math.max(glow,wv.rain*.7)*1.6;lampLights.forEach(l=>l.intensity=glow*1.5);document.body.classList.toggle('night',glow>.5)}}
 let lastLabel='';
 const fmt=h=>{const hh=Math.floor(h)%24,mm=Math.floor((h%1)*60),ap=hh<12?'AM':'PM';return `${(hh%12)||12}:${String(mm).padStart(2,'0')} ${ap}`};
 let previewName='';
 function clock(){const real=dhakaHour();const scene=window.cityHour==null?PH(real):`Previewing ${previewName}`;const txt=`Live in Dhaka · ${fmt(real)} · ${scene} · ${WXNAME[wxKey]}${styKey==='noir'?' · Noir':''}`;if(txt!==lastLabel||window._wxChanged){$('#clockTxt').textContent=txt;lastLabel=txt;window._wxChanged=0}}
 // time-of-day preview (Theme menu): pick a moment of the day, or go back to live
 $$('#sty [data-s]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();setStyle(b.dataset.s);if(window.innerWidth>1180)setTheme(false)}));setStyle(styKey);
 const markTod=k=>$$('#tod [data-h]').forEach(b=>b.setAttribute('aria-checked',b.dataset.h===k));
 $$('#tod [data-h]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const k=b.dataset.h;window.cityHour=k==='live'?null:+k;previewName=b.querySelector('b').textContent;markTod(k);window._wxChanged=1;if(window.innerWidth>1180)setTheme(false)}));
 const tagEls=$$('.tag'),v=new T.Vector3();let last=performance.now();
 function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const k=1-Math.exp(-dt*4.5);
  cur.t.lerp(goal.t,RM?1:k);cur.z+=(goal.z-cur.z)*(RM?1:k);
  const drift=RM?0:Math.sin(now/5000)*.3;
  cam.position.copy(cur.t).add(OFF);cam.position.x+=drift;cam.zoom=cur.z;cam.lookAt(cur.t.x+drift,cur.t.y,cur.t.z);cam.updateProjectionMatrix();
  Object.values(zones).forEach(g=>{const tgt=(g.userData.zone===hover||g.userData.zone===active)?.3:0;g.position.y+=(tgt-g.position.y)*(RM?1:Math.min(1,dt*10))});
  if(!RM){anim.forEach(a=>{if(a.type==='spin')a.o.rotation.z-=dt*1.6});cars.forEach((c,i)=>{const away=sleep>(i%10)/10*.6+.25;c.g.visible=!away;if(away)return;c.p+=c.dir*c.v*dt*(1-sleep*.8);if(c.p>EXT)c.p=-EXT;if(c.p<-EXT)c.p=EXT;placeCar(c)})}
  else cars.forEach((c,i)=>{c.g.visible=!(sleep>(i%10)/10*.6+.25)});
  stepWeather(dt,now);nv+=((styKey==='noir'?1:0)-nv)*(RM?1:Math.min(1,dt*1.1));noirPass(now);const hr=window.cityHour==null?dhakaHour():window.cityHour;light(hr);clock();
  renderer.render(scene,cam);
  tagEls.forEach(el=>{const a=anchors[el.dataset.go];if(!a)return;v.copy(a);v.y+=zones[el.dataset.go]?zones[el.dataset.go].position.y:0;v.project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H;el.classList.toggle('off',x<-40||x>W+40||y<20||y>H+20);el.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`});
  requestAnimationFrame(frame);
 }
 addEventListener('resize',resize);resize();requestAnimationFrame(frame);
 document.body.classList.add('ready');
}
try{build()}catch(err){document.body.classList.add('nogl','ready');console.warn(err)}
const h=location.hash.slice(1);if(Z[h])go(h);
}
