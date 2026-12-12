import * as T from './three.module.min.js';

// The curves follow the same parameterisation as the static Cycles renders.
function sculpture(id, lite) {
  const {cos, sin, PI} = Math;
  function curve(t) {
    const r = 2 + .47*cos(5*t);
    if(id===0) return new T.Vector3(sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -1.21*sin(3*t));
    if(id===1) return new T.Vector3(2.48*cos(t),1.45*sin(2*t),1.26*sin(t));
    return new T.Vector3(r*cos(t),r*sin(t),.86*sin(5*t));
  }
  const geo=new T.BufferGeometry(), pos=[],uv=[],index=[];
  const n=lite?150:280,m=lite?40:80;
  const z=new T.Vector3(0,0,1);
  for(let i=0;i<=n;i++){
    const t=i/n*2*PI, p=curve(t);
    const tangent=curve(t+.001).sub(curve(t-.001)).normalize();
    const a=tangent.clone().cross(z).normalize(),b=tangent.clone().cross(a);
    for(let j=0;j<=m;j++){
      const u=j/m*2*PI+(id===2?t:.5*t);
      const radius=[.712,.795,.663][id]*(1+.025*sin(3*t));
      const point=p.clone().addScaledVector(a,radius*cos(u)).addScaledVector(b,radius*sin(u));
      pos.push(...point.toArray());uv.push(i/n,j/m);
      const k=i*(m+1)+j;
      if(i<n&&j<m)index.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1);
    }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index);
  geo.computeVertexNormals();geo.computeBoundingSphere();
  const scale=3.35/geo.boundingSphere.radius;
  return geo.scale(scale,scale,scale);
}

export function mount(field,carousel,label,initial,t) {
  const lite=window.innerWidth<700 || navigator.hardwareConcurrency<=4;
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  const canvas=renderer.domElement;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-3.9,3.9,3.9,-3.9,.1,32);
  camera.position.z=12;
  const material=new T.ShaderMaterial({
    uniforms:{spot:{value:new T.Vector2(-.4,.75)}},
    vertexShader:`varying vec3 N;
      varying vec2 st;
      void main(){ N=normalize(normalMatrix*normal);st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader:`varying vec3 N;
      varying vec2 st;
      uniform vec2 spot;
      void main(){
        vec3 n=normalize(N);
        float a=st.y*414.69;
        float aa=1.-smoothstep(1.3,3.,fwidth(a));
        vec3 dir=normalize(dFdx(n)*dFdx(st.y)+dFdy(n)*dFdy(st.y)+vec3(.00000001));
        n=normalize(n+.18*aa*sin(a)*dir);
        vec3 r=reflect(vec3(0.,0.,-1.),n);
        vec3 l=normalize(vec3(spot,1.));
        float diffuse=clamp(dot(n,l),0.,1.);
        float strip=exp(-90.*pow(abs(r.y-.58-.16*r.x),2.));
        float rim=pow(1.-abs(n.z),3.);
        float highlight=pow(max(0.,dot(r,l)),15.);
        vec3 color=mix(vec3(.015,.04,.23),vec3(.055,.25,.96),diffuse);
        color+=vec3(.44,.56,.84)*(highlight+.65*strip+.44*rim);
        color+=vec3(.15,.28,.57)*exp(-45.*pow(abs(r.x+.69),2.));
        color*=1.-.13*aa*(1.+cos(a));
        gl_FragColor=vec4(color,1.);
      }`
  });
  const shapes=[],mesh=new T.Mesh(new T.BufferGeometry(),material);
  scene.add(mesh);
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let rotX=0,rotY=0,active=false,drag=null,current=initial;
  function paint(){if(active)renderer.render(scene,camera)}
  function resize(){
    const n=Math.min(1250,Math.round(field.clientWidth*Math.min(devicePixelRatio,lite?1.35:2)));
    renderer.setSize(n,n,false);paint();
  }
  function select(i){
    current=i;shapes[i] ||= sculpture(i,lite);mesh.geometry=shapes[i];
    const [a,b,c]=[[.14,-.14,.81],[.45,.28,.68],[.36,.1,-.4]][i];
    rotX=a;rotY=b;mesh.rotation.set(a,b,c,'ZYX');paint();
    if(active&&!reduced.matches)canvas.animate([{opacity:.3,transform:'scale(.9)'},{opacity:1,transform:'scale(1)'}],{duration:320});
  }
  function rotate(dx,dy){rotX+=dy;rotY+=dx;mesh.rotation.x=rotX;mesh.rotation.y=rotY;paint()}
  canvas.className='realtime';canvas.tabIndex=0;
  canvas.setAttribute('aria-label',t('Drag or use arrow keys to rotate. Home resets.','اسحب أو استخدم الأسهم للتدوير. زر Home يعيد الوضع الأصلي.'));
  canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;
  canvas.onpointermove=e=>{
    const r=canvas.getBoundingClientRect();
    material.uniforms.spot.value.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
    if(drag){rotate((e.clientX-drag[0])*.014,(e.clientY-drag[1])*.014);drag=[e.clientX,e.clientY]}
    else if(!reduced.matches)paint();
  };
  canvas.onkeydown=e=>{
    if(e.key==='Home'){e.preventDefault();select(current);return}
    const step={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];
    if(step){e.preventDefault();rotate(...step)}
  };
  const toggle=on=>{
    active=on;field.classList.toggle('interactive',on);
    label.setAttribute('aria-pressed',String(on));
    label.textContent=on?t('Still image','صورة ثابتة'):t('Rotate 3D','تدوير 3D');
    if(on){resize();select(current)}
  };
  field.append(canvas);select(initial);toggle(true);
  canvas.addEventListener('webglcontextlost',()=>toggle(false));
  label.onclick=()=>toggle(!active);
  new ResizeObserver(()=>{if(active)resize()}).observe(field);
  carousel.addEventListener('shape',e=>select(e.detail));
}
