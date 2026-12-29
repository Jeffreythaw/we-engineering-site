// Surface detail and contact shading that keep simple geometry from looking like plastic.
const NOISE_GLSL=`
varying vec3 vSurf;
float hash3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fade(float f){vec3 w=fwidth(vSurf*f);return 1.-smoothstep(.25,.9,max(w.x,max(w.y,w.z)));}
`
// kind: paint | metal | cloth | foam | campus
function weather(mat,kind,low){
 const S={paint:[1.6,.11,60,.0011],metal:[2.6,.17,46,.0008],cloth:[5,.06,15,.009],foam:[2.2,.2,70,.0045],campus:[.11,.14,0,0]}[kind]
 mat.onBeforeCompile=sh=>{
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSurf;')
   .replace('#include <project_vertex>','#include <project_vertex>\nvSurf=transformed*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));')
  const f=n=>n.toFixed(5)
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+NOISE_GLSL)
   .replace('#include <color_fragment>',`#include <color_fragment>
    float blotch=noise3(vSurf*${f(S[0])})${low?"":`*.62+noise3(vSurf*${f(S[0]*4.3)}+7.)*.38`};
    float streak=${low?"0.":`noise3(vSurf*vec3(${f(S[0]*5)},${f(S[0]*.5)},${f(S[0]*5)})+3.)`};
    diffuseColor.rgb*=1.+(blotch-.5)*${f(S[1]*2)};
    diffuseColor.rgb*=1.-smoothstep(.62,.95,streak)*${f(S[1]*.8)};
    ${kind==='campus'?`
    float pane=smoothstep(.07,.1,vColor.b-vColor.g);
    float lawn=smoothstep(.05,.1,vColor.g-vColor.r)*smoothstep(.05,.12,vColor.g-vColor.b);
    float cell=hash3(floor(vSurf*vec3(.385,.25,.385)));
    diffuseColor.rgb*=mix(1.,.75+.6*cell,pane);
    float fine=noise3(vSurf*2.7)*fade(2.7)+.5*(1.-fade(2.7));
    diffuseColor.rgb*=1.+(fine-.5)*mix(.09,.5,lawn);`:''}`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+(blotch-.5)*.3,.05,1.);
    ${kind==='campus'?'roughnessFactor=mix(roughnessFactor,.1,pane);':''}`)
   .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
    ${kind==='campus'?'metalnessFactor=mix(metalnessFactor,.55,pane);':''}`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    ${S[3]&&!low?`{
     float hgt=noise3(vSurf*${f(S[2])})*fade(${f(S[2])})*${f(S[3])}+blotch*${f(S[3]*2.2)};
     vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);
     float dd=dot(sx,r1)*faceDirection;
     normal=normalize(abs(dd)*normal-sign(dd)*(dFdx(hgt)*r1+dFdy(hgt)*r2));}`:''}`)
 }
 mat.customProgramCacheKey=()=>kind+low
 return mat
}
// Renders with depth, then adds ambient occlusion and a restrained photographic grade.
function contactShading(THREE,renderer,camera){
 const size=new THREE.Vector2(),scale=.5
 const target=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,samples:4,depthTexture:new THREE.DepthTexture(1,1,THREE.UnsignedIntType)})
 const aoTarget=new THREE.WebGLRenderTarget(1,1,{depthBuffer:false})
 const quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quadScene=new THREE.Scene()
 const vert='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}'
 const depthGLSL=`uniform sampler2D tDepth;uniform mat4 pInv;uniform vec2 texel;varying vec2 vUv;
  vec3 at(vec2 uv){vec4 p=pInv*vec4(vec3(uv,texture2D(tDepth,uv).r)*2.-1.,1.);return p.xyz/p.w;}`
 const uniforms={tDepth:{value:target.depthTexture},pInv:{value:camera.projectionMatrixInverse},texel:{value:new THREE.Vector2()},focal:{value:1},tColor:{value:target.texture},tAO:{value:aoTarget.texture},strength:{value:1}}
 const ao=new THREE.ShaderMaterial({uniforms,vertexShader:vert,depthTest:false,depthWrite:false,toneMapped:false,fragmentShader:depthGLSL+`
  uniform float focal;
  void main(){
   vec3 p=at(vUv);
   if(-p.z>700.){gl_FragColor=vec4(1.);return;}
   vec3 l=p-at(vUv-vec2(texel.x,0.)),r=at(vUv+vec2(texel.x,0.))-p,d=p-at(vUv-vec2(0.,texel.y)),u=at(vUv+vec2(0.,texel.y))-p;
   vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(d.z)<abs(u.z)?d:u));
   float radius=clamp(-p.z*.05,.18,7.),px=radius*focal/-p.z*.5;
   float spin=6.2832*fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584)))),sum=0.;
   for(int i=0;i<16;i++){
    float k=(float(i)+.5)/16.,a=spin+float(i)*2.4;
    vec2 q=vUv+vec2(cos(a)*texel.x/texel.y,sin(a))*k*px;
    vec3 v=at(q)-p;float vv=dot(v,v),vn=dot(v,n)-radius*.022;
    float fall=max(0.,1.-vv/(radius*radius));
    sum+=fall*fall*max(0.,vn/sqrt(vv+1e-5));
   }
   gl_FragColor=vec4(vec3(clamp(1.-sum/16.*2.6,0.,1.)),1.);
  }`})
 const grade=new THREE.ShaderMaterial({uniforms,vertexShader:vert,depthTest:false,depthWrite:false,fragmentShader:depthGLSL+`
  uniform sampler2D tColor,tAO;uniform float strength;
  void main(){
   float z=at(vUv).z,sum=0.,w=0.;
   for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
    vec2 q=vUv+vec2(float(i),float(j))*texel*2.;
    float k=exp(-abs(at(q).z-z)/(.02*-z+.02)*2.);sum+=texture2D(tAO,q).r*k;w+=k;
   }
   vec3 c=texture2D(tColor,vUv).rgb;
   float a=mix(1.,sum/max(w,1e-4),strength);
   c*=mix(vec3(a),vec3(1.),.12*c);
   float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,.9);
   vec2 e=vUv-.5;c*=1.-dot(e,e)*.28;
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})
 const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),ao);quad.frustumCulled=false;quadScene.add(quad)
 return (scene,strength)=>{
  renderer.getDrawingBufferSize(size)
  if(target.width!==size.x||target.height!==size.y){
   target.setSize(size.x,size.y);aoTarget.setSize(Math.ceil(size.x*scale),Math.ceil(size.y*scale))
   uniforms.texel.value.set(1/size.x,1/size.y)
  }
  uniforms.focal.value=camera.projectionMatrix.elements[5];uniforms.strength.value=strength
  const mask=camera.layers.mask,sky=scene.background
  camera.layers.set(0);renderer.setRenderTarget(target);renderer.render(scene,camera)
  const shadows=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false
  quad.material=ao;renderer.setRenderTarget(aoTarget);renderer.render(quadScene,quadCam)
  quad.material=grade;renderer.setRenderTarget(null);renderer.render(quadScene,quadCam)
  scene.background=null;renderer.autoClear=false;renderer.clearDepth()
  camera.layers.set(1);renderer.render(scene,camera)
  renderer.autoClear=true;scene.background=sky;camera.layers.mask=mask
  renderer.shadowMap.autoUpdate=shadows
 }
}
