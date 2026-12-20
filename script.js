const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Lightweight Three.js ambient 3D particle field. The CSS orb composition remains as a graceful fallback.
const canvas=document.querySelector('#scene');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(canvas && !reduceMotion){
  import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js').then(THREE=>{
    const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6));
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(45,canvas.clientWidth/canvas.clientHeight,.1,100);
    camera.position.z=13;
    const group=new THREE.Group();scene.add(group);
    const geometry=new THREE.BufferGeometry();
    const count=900;const positions=new Float32Array(count*3);
    for(let i=0;i<count;i++){const r=3.2+Math.random()*4.8;const a=Math.random()*Math.PI*2;const y=(Math.random()-.5)*8;positions[i*3]=Math.cos(a)*r;positions[i*3+1]=y;positions[i*3+2]=Math.sin(a)*r*.45;}
    geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
    const material=new THREE.PointsMaterial({color:0x8d83ff,size:.025,transparent:true,opacity:.8});
    group.add(new THREE.Points(geometry,material));
    const ring=new THREE.Mesh(new THREE.TorusGeometry(3.2,.006,8,180),new THREE.MeshBasicMaterial({color:0x8d83ff,transparent:true,opacity:.35}));
    ring.rotation.x=1.12;group.add(ring);
    let frame=0;
    function animate(){if(!document.hidden){frame+=.003;group.rotation.y=frame;group.rotation.z=Math.sin(frame*.4)*.05;renderer.render(scene,camera);}requestAnimationFrame(animate);}
    animate();
    const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    window.addEventListener('resize',resize);
  }).catch(()=>{ /* CSS-only animated scene remains available if WebGL/CDN is unavailable. */ });
}