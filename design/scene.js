
const root=document.querySelector('#scene-root');
const status=document.querySelector('#scene-status');
const rotate=document.querySelector('#rotate-scene');
const reset=document.querySelector('#reset-scene');
const hero=document.querySelector('.hero');
const journey=document.querySelector('.journey');
const chapters=[...document.querySelectorAll('.journey-chapter')];
const media=matchMedia('(prefers-reduced-motion: reduce)');
const paused=()=>media.matches||document.documentElement.classList.contains('motion-paused');
// The hero and scroll journey use WebGL; content sections use native CSS 3D.
let renderer;
function fallback(){renderer?.setAnimationLoop(null);document.documentElement.classList.remove('webgl-ready');document.documentElement.classList.add('scene-fallback');root.style.display='none';status.textContent='Static view · 3D unavailable on this device';rotate.disabled=true;reset.disabled=true;}
try{
 const THREE=await import('./vendor/three.module.js');
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight);
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 root.append(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color('#090f0d');scene.fog=new THREE.FogExp2('#090f0d',.034);
 const camera=new THREE.PerspectiveCamera(38,innerWidth/innerHeight,.1,90);camera.position.set(0,.2,12);
 // A local studio environment supplies real specular reflections and refraction.
 const studio=new THREE.Scene();studio.background=new THREE.Color('#172b24');
 const box=new THREE.Mesh(new THREE.BoxGeometry(30,20,30),new THREE.MeshBasicMaterial({color:0x20352c,side:THREE.BackSide}));studio.add(box);
 for(const [x,y,z,w,h,color,intensity] of [[-5,4,0,3,10,0xd6fff0,5],[6,2,-3,2,12,0x15eeb1,7],[0,8,-2,12,2,0xffffff,6],[0,-4,4,10,1,0x75bda1,2]]){const panel=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(color).multiplyScalar(intensity),side:THREE.DoubleSide}));panel.position.set(x,y,z);panel.lookAt(0,0,0);studio.add(panel);}
 const pmrem=new THREE.PMREMGenerator(renderer);const environment=pmrem.fromScene(studio,.08);scene.environment=environment.texture;pmrem.dispose();studio.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
 scene.add(new THREE.HemisphereLight(0xc8ffe7,0x0b1a13,2));
 const key=new THREE.DirectionalLight(0xe7fff7,4);key.position.set(-4,6,5);scene.add(key);
 const light=new THREE.PointLight(0x15eeb1,60,22,2);light.position.set(4,0,3);scene.add(light);
 const rim=new THREE.PointLight(0x9cecff,40,20,2);rim.position.set(-4,3,-1);scene.add(rim);
 const world=new THREE.Group();scene.add(world);
 const artifact=new THREE.Group();world.add(artifact);
 // Two open angular forms, extruded and beveled. This is a dimensional
 // interpretation of the reference, not an approved replacement logo asset.
 const path=new THREE.Shape();const points=[[-.28,1.2],[-1.4,.55],[-1.4,-.95],[.05,-1.8],[.05,-1.25],[-.95,-.67],[-.95,.28],[-.28,.68]];
 points.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));path.closePath();
 const geometry=new THREE.ExtrudeGeometry(path,{depth:.48,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.075,bevelThickness:.075,curveSegments:12});geometry.translate(0,0,-.24);
 const glass=new THREE.MeshPhysicalMaterial({color:0xc0ffe8,metalness:0,roughness:.08,transmission:.96,thickness:.65,ior:1.46,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2.8,attenuationColor:new THREE.Color('#21ba8d'),attenuationDistance:4});
 const edgeMaterial=new THREE.LineBasicMaterial({color:0x7bffce,transparent:true,opacity:.38});
 const halves=[];
 for(let i=0;i<2;i++){const group=new THREE.Group();const mesh=new THREE.Mesh(geometry,glass);group.add(mesh);group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry,24),edgeMaterial));group.rotation.z=i*Math.PI;artifact.add(group);halves.push(group);}
 const orbitGroup=new THREE.Group();world.add(orbitGroup);
 const orbitMaterial=new THREE.MeshStandardMaterial({color:0x165c42,emissive:0x0a8c58,emissiveIntensity:.65,metalness:.85,roughness:.3});
 for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.7+i*.45,.012,8,100),orbitMaterial);ring.rotation.set(.6+i*.4,.3+i*.5,.5);orbitGroup.add(ring);}
 const satellites=new THREE.Group();world.add(satellites);const satelliteGeometry=new THREE.IcosahedronGeometry(.1,0);const satelliteMaterial=new THREE.MeshStandardMaterial({color:0xb4ffe3,emissive:0x15eeb1,emissiveIntensity:1.6,metalness:.6,roughness:.2});
 for(let i=0;i<6;i++){const satellite=new THREE.Mesh(satelliteGeometry,satelliteMaterial);satellite.userData.angle=i/6*Math.PI*2;satellites.add(satellite);}
 const floor=new THREE.GridHelper(60,60,0x245e45,0x122b20);floor.position.y=-3.1;floor.material.transparent=true;floor.material.opacity=.35;scene.add(floor);
 const positionArray=new Float32Array(270);for(let i=0;i<positionArray.length;i+=3){positionArray[i]=(Math.random()-.5)*32;positionArray[i+1]=(Math.random()-.5)*18;positionArray[i+2]=(Math.random()-.5)*25;}
 const starsGeometry=new THREE.BufferGeometry();starsGeometry.setAttribute('position',new THREE.BufferAttribute(positionArray,3));const stars=new THREE.Points(starsGeometry,new THREE.PointsMaterial({color:0x65dbaa,size:.025,transparent:true,opacity:.55}));scene.add(stars);
 let pointerX=0,pointerY=0,turn=0,clock=0,last=0,lastDraw=0,dirty=true,currentProgress=0;
 let layout={heroTop:0,heroHeight:0,journeyTop:0,journeyHeight:0};
 const limit=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 function measure(){layout={heroTop:hero.offsetTop,heroHeight:hero.offsetHeight,journeyTop:journey.getBoundingClientRect().top+scrollY,journeyHeight:journey.offsetHeight};camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);dirty=true;}
 new ResizeObserver(measure).observe(document.querySelector('main'));addEventListener('resize',measure,{passive:true});
 function updateChapters(p){const index=Math.min(2,Math.floor(p*3));chapters.forEach((chapter,i)=>{chapter.classList.toggle('active',i===index);chapter.setAttribute('aria-hidden',String(i!==index));});document.querySelector('.journey-counter').textContent=`0${index+1} / 03`;journey.style.setProperty('--journey-progress',String(p));}
 function render(time){
   if(time-lastDraw<33&&!dirty)return;lastDraw=time;
   const dt=last?Math.min((time-last)/1000,.05):.016;last=time;const stopped=paused();if(!stopped)clock+=dt;
   const mobile=innerWidth<701;const start=layout.journeyTop-(mobile?78:100);const length=Math.max(1,layout.journeyHeight-innerHeight+(mobile?78:100));const p=limit((scrollY-start)/length);
   const inJourney=scrollY>start-innerHeight*.65;const visible=scrollY<layout.journeyTop+layout.journeyHeight;
   if(!visible){root.style.visibility='hidden';root.dataset.chapter='content';renderer.setAnimationLoop(null);last=0;return;}
   root.style.visibility='visible';
   if(stopped&&!dirty)return;dirty=false;
   renderer.setScissorTest(false);renderer.setViewport(0,0,innerWidth,innerHeight);renderer.setClearColor(0x000000,0);renderer.clear();
   root.style.zIndex='0';root.style.background='';
   world.visible=true;floor.visible=true;stars.visible=true;
   camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
   updateChapters(p);currentProgress=THREE.MathUtils.damp(currentProgress,p,5,dt);
   const entrance=limit((scrollY-start+innerHeight*.65)/(innerHeight*.65));
   const depth=Math.sin(currentProgress*Math.PI);const spread=depth*.62;
   halves[0].position.set(-spread,.12*depth,depth*.45);halves[1].position.set(spread,-.12*depth,-depth*.45);
   const viewportWidth=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*camera.position.z*camera.aspect;
   const targetX=mobile?0:viewportWidth*.225;
   world.position.x=THREE.MathUtils.damp(world.position.x,targetX,5,dt);
   // On phones align the real canvas object with the reserved hero artwork area.
   if(mobile&&!inJourney){const box=document.querySelector('.hero-art').getBoundingClientRect();const frustumHeight=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*camera.position.z;world.position.y=(.5-(box.top+box.height/2)/innerHeight)*frustumHeight;world.scale.setScalar(.7);}
   else{world.position.y=THREE.MathUtils.damp(world.position.y,mobile?1.2:.05,6,dt);world.scale.setScalar(mobile?.67:1);}
   const phase=stopped?0:clock;
   artifact.rotation.x=THREE.MathUtils.damp(artifact.rotation.x,.12+Math.sin(phase*.4)*.07+(stopped?0:pointerY*.12),5,dt);
   const targetRotation=-.55+turn+entrance*currentProgress*Math.PI*1.7+(stopped?0:pointerX*.4+Math.sin(phase*.25)*.14);
   artifact.rotation.y=stopped?targetRotation:THREE.MathUtils.damp(artifact.rotation.y,targetRotation,5,dt);
   artifact.rotation.z=Math.sin(phase*.35)*.04;
   orbitGroup.rotation.set(.1+phase*.025,currentProgress*1.8+phase*.06,.15);
   orbitGroup.scale.setScalar(1+depth*.16);
   satellites.children.forEach((mesh,i)=>{const angle=mesh.userData.angle+phase*.1;const radius=2.65+depth*.65;mesh.position.set(Math.cos(angle)*radius,Math.sin(angle)*radius,Math.sin(angle*2+currentProgress*3)*.85);mesh.rotation.set(phase*.2,i+phase*.3,0);});
   light.position.x=4+Math.sin(phase*.5)*2;
   camera.position.z=THREE.MathUtils.damp(camera.position.z,11.5-depth*1.4,4,dt);camera.position.y=THREE.MathUtils.damp(camera.position.y,.25+depth*.65,4,dt);camera.lookAt(0,0,0);
   renderer.render(scene,camera);root.dataset.chapter=String(Math.min(2,Math.floor(p*3))+1);root.dataset.view=artifact.rotation.y.toFixed(3);
 }
 function sync(){dirty=true;if(document.hidden||scrollY>=layout.journeyTop+layout.journeyHeight){renderer.setAnimationLoop(null);root.style.visibility='hidden';last=0;}else{root.style.visibility='visible';renderer.setAnimationLoop(render);}}
 addEventListener('pointermove',e=>{if(e.pointerType==='touch'||paused())return;pointerX=e.clientX/innerWidth-.5;pointerY=e.clientY/innerHeight-.5;dirty=true;},{passive:true});
 addEventListener('scroll',sync,{passive:true});
 rotate.addEventListener('click',()=>{turn+=Math.PI/3;dirty=true;});reset.addEventListener('click',()=>{turn=0;pointerX=0;pointerY=0;dirty=true;});
 document.querySelector('#motion').addEventListener('click',sync);media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
 renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();fallback();});
 measure();renderer.render(scene,camera);document.documentElement.classList.add('webgl-ready');status.textContent='Explore the object · Move your pointer';sync();
 addEventListener('pagehide',()=>{renderer.setAnimationLoop(null);environment.dispose();scene.traverse(object=>{object.geometry?.dispose();if(object.material){for(const material of [].concat(object.material))material.dispose();}});renderer.dispose();},{once:true});
}catch(error){console.warn('3D scene unavailable; using the static presentation.',error);fallback();}
