import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9db7c4);scene.fog=new THREE.Fog(0x9db7c4,90,300);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,500);camera.position.set(0,2,10);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;document.querySelector("#stage").appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdcecff,0x4b503e,1.9));const sun=new THREE.DirectionalLight(0xffe0b1,2.5);sun.position.set(-35,65,25);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const mat=(c,r=.9)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(600,600),mat(0x667052));ground.rotation.x=-Math.PI/2;ground.position.y=-.25;ground.receiveShadow=true;scene.add(ground);
function add(g,m,x,y,z,sx=1,sy=1,sz=1){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
let worldGroup=new THREE.Group();scene.add(worldGroup);function w(g,m,x,y,z,sx=1,sy=1,sz=1){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;worldGroup.add(o);return o}
const missions=["ŞEHİR","KASABA","ÇÖL","DAĞ"];let mission=0;
function clearWorld(){while(worldGroup.children.length){const o=worldGroup.children.pop();o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose()}}
function buildWorld(){clearWorld();const palettes=[{sky:0x9db7c4,ground:0x555b51},{sky:0xa9b9b5,ground:0x77745e},{sky:0xe1b879,ground:0xc49a59},{sky:0x9eafb2,ground:0x59654c}];scene.background.setHex(palettes[mission].sky);scene.fog.color.setHex(palettes[mission].sky);ground.material.color.setHex(palettes[mission].ground);
if(mission===0){for(let i=0;i<20;i++){let x=(i%5-2)*18+(Math.floor(i/5)%2)*5,z=-28-Math.floor(i/5)*24,h=9+(i*7%15);w(new THREE.BoxGeometry(11,h,10),mat([0x777b7d,0x9a8878,0x777f86,0xb09c83][i%4]),x,h/2,z);for(let yy=2;yy<h-1;yy+=3)for(let xx=-3;xx<=3;xx+=3)w(new THREE.BoxGeometry(1.1,1.5,.12),mat(0x354b58),x+xx,yy,z+5.06)}for(let i=0;i<8;i++){w(new THREE.BoxGeometry(2,.3,70),mat(0x383d40),-65+i*18,.02,-65)}}
if(mission===1){for(let i=0;i<15;i++){let x=(i%5-2)*19,z=-30-Math.floor(i/5)*28;w(new THREE.BoxGeometry(12,5,10),mat([0xb4a18a,0x9a795f,0xc3b59a][i%3]),x,2.5,z);w(new THREE.ConeGeometry(9,5,4),mat(0x754c3a),x,7,z,1,1,.8);w(new THREE.BoxGeometry(1.5,2.7,.2),mat(0x3a3d40),x,1.35,z+5.1)}for(let i=0;i<18;i++){let x=-80+i*9;w(new THREE.CylinderGeometry(.18,.3,2.5,7),mat(0x60472e),x,1.2,-12-(i%3)*22);w(new THREE.SphereGeometry(2.2,9,7),mat(0x486344),x,3.6,-12-(i%3)*22,1,1.2,1)}}
if(mission===2){for(let i=0;i<18;i++){let x=-100+i*12,z=-40-(i%4)*25;w(new THREE.SphereGeometry(1,20,12),mat(i%2?0xc79b58:0xd9ad69),x,-1,z,9,2.8,14)}for(let i=0;i<5;i++){let x=-35+i*17;w(new THREE.BoxGeometry(12,5,9),mat(0xb99a70),x,2.5,-78);w(new THREE.BoxGeometry(13,.5,10),mat(0x66513b),x,5.2,-78)}}
if(mission===3){for(const h of [[-75,10,-90,65,24,42],[5,14,-120,85,31,45],[95,8,-90,55,21,38],[-115,6,-35,45,17,30],[125,8,-35,48,20,30]])w(new THREE.SphereGeometry(1,24,16),mat(0x607568),...h.slice(0,3),...h.slice(3));for(let i=0;i<42;i++){let x=-95+(i*37)%190,z=-18-(i%7)*14;w(new THREE.CylinderGeometry(.18,.28,2.3,7),mat(0x554633),x,1.15,z);w(new THREE.ConeGeometry(2,5.5,7),mat(i%2?0x354d3c:0x42583f),x,4.3,z)}}
if(mission===0||mission===1){
w(new THREE.BoxGeometry(15,.12,190),mat(mission===0?0x292e31:0x777367),0,.01,-90);
for(let i=0;i<12;i++){let x=-72+i*13;w(new THREE.BoxGeometry(.16,.18,185),mat(0xd2c6a4),x,.11,-90)}
for(let i=0;i<12;i++){let x=-65+i*12,z=-18-(i%4)*31;w(new THREE.CylinderGeometry(.13,.18,6,8),mat(0x363a3b),x,3,z);w(new THREE.SphereGeometry(.65,12,8),mat(0xf3d58b),x,6.2,z)}
}
if(mission===0){
for(let i=0;i<16;i++){let x=-42+(i%4)*28,z=-20-Math.floor(i/4)*30;w(new THREE.BoxGeometry(7,1,6),mat(0x46494a),x,10+(i%3)*4,z);w(new THREE.CylinderGeometry(.12,.12,3,8),mat(0x343a3c),x,12+(i%3)*4,z);for(let j=0;j<4;j++)w(new THREE.BoxGeometry(.9,1.2,.12),mat(0x9b8060),x-2.5+j*1.6,2+(j%2)*2,z+5.08)}
for(let i=0;i<9;i++){let x=-60+i*15;w(new THREE.BoxGeometry(5,.2,8),mat(0xb0b1a6),x,.2,-10);w(new THREE.BoxGeometry(5,.2,8),mat(0xb0b1a6),x,.2,-165)}
}
if(mission===1){
for(let i=0;i<12;i++){let x=-78+i*14,z=-15-(i%3)*42;w(new THREE.BoxGeometry(2.2,3.2,.25),mat(0x4b3328),x,1.6,z+5.15);w(new THREE.BoxGeometry(1.5,1.5,.2),mat(0x8ca9a5),x-3,3,z+5.15);w(new THREE.BoxGeometry(1.5,1.5,.2),mat(0x8ca9a5),x+3,3,z+5.15)}
for(let i=0;i<20;i++){let x=-90+i*9,z=-10-(i%5)*27;w(new THREE.CylinderGeometry(.18,.24,2.6,7),mat(0x61462b),x,1.3,z);w(new THREE.SphereGeometry(2.3,10,8),mat(0x527047),x,3.6,z,1.1,1,.9)}
}
if(mission===2){
for(let i=0;i<26;i++){let x=-115+i*9,z=-25-(i%6)*23;w(new THREE.DodecahedronGeometry(1.5),mat(i%2?0x9a7549:0xb18a58),x,.7,z,1.7,.7,1.2)}
for(let i=0;i<7;i++){let x=-55+i*18;w(new THREE.CylinderGeometry(.25,.4,5,8),mat(0x665039),x,2.5,-15-(i%2)*22);w(new THREE.SphereGeometry(2.8,8,6),mat(0x557047),x,5.2,-15-(i%2)*22,1.2,.5,1.2)}
w(new THREE.BoxGeometry(18,.3,65),mat(0x8e704b),0,.02,-100);for(let i=0;i<8;i++)w(new THREE.BoxGeometry(1,.2,2),mat(0xe7d3a2),-8+i*2.2,.22,-100)
}
}
buildWorld();
const targets=[];function makeTarget(x,z,p,s){const g=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,1.4,8),mat(0x33383a));pole.position.y=.7;g.add(pole);const plate=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.16,32),mat(0xd9d0b8));plate.rotation.x=Math.PI/2;plate.position.y=2;g.add(plate);const ring=new THREE.Mesh(new THREE.TorusGeometry(.57,.09,10,32),mat(0xb13d2d));ring.position.set(0,2,.1);g.add(ring);const bull=new THREE.Mesh(new THREE.CircleGeometry(.22,24),mat(0x25292a));bull.position.set(0,2,.19);g.add(bull);g.position.set(x,0,z);scene.add(g);targets.push({g,x,z,p,s,alive:true})}
function resetTargets(){targets.forEach(t=>scene.remove(t.g));targets.length=0;[[-8,-24,0,1],[-4,-33,1.3,1.2],[0,-42,2.1,.85],[6,-34,3.2,1.45],[10,-25,4.1,.7]].forEach(a=>makeTarget(...a))}
resetTargets();
const gun=new THREE.Group(),metal=mat(0x525b60,.35),black=mat(0x20272a,.4),wood=mat(0x57402c);function part(g,m,x,y,z){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);gun.add(o)}
part(new THREE.BoxGeometry(.28,.23,1.65),metal,.5,-.4,-1.2);part(new THREE.BoxGeometry(.24,.56,.4),wood,.5,-.68,-.5);part(new THREE.CylinderGeometry(.045,.05,.6,12),black,.5,-.4,-2.05);camera.add(gun);scene.add(camera);
const weapons=[{name:"TABANCA",mag:12,damage:100,freq:125,tail:.12,noise:.22},{name:"HAFİF TÜFEK",mag:24,damage:125,freq:85,tail:.2,noise:.35},{name:"KESKİN NİŞANCI TÜFEĞİ",mag:5,damage:250,freq:55,tail:.42,noise:.55}];let weapon=0,ammo=weapons[0].mag;
let audio=null;function soundShot(){if(!audio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio=new AC()}if(audio.state==="suspended")audio.resume();const now=audio.currentTime,w=weapons[weapon];
const osc=audio.createOscillator(),gain=audio.createGain(),filter=audio.createBiquadFilter();osc.type="sawtooth";osc.frequency.setValueAtTime(w.freq*2.1,now);osc.frequency.exponentialRampToValueAtTime(w.freq*.42,now+w.tail);filter.type="lowpass";filter.frequency.value=weapon===2?850:weapon===1?1450:2100;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(weapon===2?.75:weapon===1?.48:.3,now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+w.tail);osc.connect(filter);filter.connect(gain);gain.connect(audio.destination);osc.start(now);osc.stop(now+w.tail+.03);
const n=audio.createBuffer(1,Math.floor(audio.sampleRate*.12),audio.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)*w.noise;const src=audio.createBufferSource(),ng=audio.createGain();src.buffer=n;ng.gain.value=weapon===2?.48:.2;src.connect(ng);ng.connect(audio.destination);src.start(now)}
let active=false,score=0,level=1,shots=0,hits=0,yaw=0,pitch=0,zoom=1,cool=0,keys={};const el=id=>document.getElementById(id);
function hud(){el("score").textContent=score;el("level").textContent=level;el("ammo").textContent=ammo+" / "+weapons[weapon].mag;el("accuracy").textContent=(shots?Math.round(hits/shots*100):0)+"%";el("mission").textContent=missions[mission];el("weapon").textContent=weapons[weapon].name}
function say(t){el("status").textContent=t}
function reload(){ammo=weapons[weapon].mag;hud();say("Şarjör dolduruldu")}
function changeWeapon(){weapon=(weapon+1)%Math.min(weapons.length,1+Math.floor(level/3));ammo=weapons[weapon].mag;hud();say("Silah: "+weapons[weapon].name)}
function changeMission(){mission=(mission+1)%missions.length;buildWorld();resetTargets();camera.position.set(0,2,10);yaw=0;pitch=0;camera.rotation.set(0,0,0);hud();say("Yeni görev: "+missions[mission])}
function shoot(){if(!active||cool>0)return;if(!ammo){say("Şarjör boş · R ile doldur");return}ammo--;shots++;cool=weapon===2?.65:.25;soundShot();const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(0,0),camera);let best=null;for(const t of targets.filter(t=>t.alive)){const h=ray.intersectObjects(t.g.children,true);if(h.length&&(!best||h[0].distance<best.d))best={d:h[0].distance,t}}if(best){best.t.alive=false;best.t.g.visible=false;hits++;score+=weapons[weapon].damage;say("İSABET! +"+weapons[weapon].damage)}else say("ISKA! Nişanını düzelt.");if(targets.every(t=>!t.alive)){level++;score+=250;resetTargets();say("GÖREV ETABI TAMAMLANDI +250")}hud()}
el("play").onclick=()=>{active=true;el("modal").style.display="none";renderer.domElement.requestPointerLock?.();say("Görev başladı")};
addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=true;if(e.code==="Space"){e.preventDefault();shoot()}if(e.key.toLowerCase()==="r")reload();if(e.key.toLowerCase()==="q")changeWeapon();if(e.key.toLowerCase()==="m")changeMission()});addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
renderer.domElement.addEventListener("click",()=>{if(active){if(document.pointerLockElement!==renderer.domElement)renderer.domElement.requestPointerLock?.();else shoot()}});
addEventListener("mousemove",e=>{if(active&&document.pointerLockElement===renderer.domElement){yaw-=e.movementX*.0022;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0022,-.48,.38)}});
renderer.domElement.addEventListener("contextmenu",e=>{e.preventDefault();if(!active)return;zoom=zoom===1?2:zoom===2?3.5:1;camera.fov=65/zoom;camera.updateProjectionMatrix();el("scope").style.display=zoom>1?"block":"none"});
addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
const clock=new THREE.Clock();function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.04);if(cool>0)cool-=dt;if(active){yaw+=((keys.arrowleft?-1:0)+(keys.arrowright?1:0))*dt;pitch+=((keys.arrowup?1:0)-(keys.arrowdown?1:0))*dt*.8;pitch=THREE.MathUtils.clamp(pitch,-.48,.38);camera.rotation.order="YXZ";camera.rotation.y=yaw;camera.rotation.x=pitch;targets.forEach(t=>{if(t.alive)t.g.position.x=t.x+Math.sin(clock.elapsedTime*t.s+t.p)*1.7});gun.position.y=Math.sin(clock.elapsedTime*2)*.01}renderer.render(scene,camera)}loop();hud();