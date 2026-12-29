// Service technician at true proportions. Faces -z, origin between the feet.
function buildWorker(THREE,detail,{group,cyl,box,tube,sign,std,black,steel,orange,batchRigid,low}){
 const V=THREE.Vector3,crew=group(detail),body=group(crew),head=group(crew,0,1.52,0),harness=group(crew)
 const cloth=(c)=>weather(std(c,.94,0),'cloth',low)
 const jeans=cloth(0x2a3a52),polo=cloth(0x5b646c),skin=std(0x96603f,.68,0),boot=std(0xc9962a,.6,0),
  shell=std(0xd9a92c,.38,0),glove=cloth(0xb9bab4),hair=std(0x17130f,.95,0)
 function loft(g,rings,mat){
  const n=low?16:24,steps=low?3:5,curve=[0,1,2,3,4].map(k=>new THREE.CatmullRomCurve3(rings.map(r=>new V(r[k],0,0))))
  const m=(rings.length-1)*steps,pos=[],idx=[]
  for(let i=0;i<=m;i++){
   const [y,x,z,a,b]=curve.map(c=>c.getPoint(i/m).x)
   for(let j=0;j<n;j++){const t=j/n*Math.PI*2;pos.push(x+a*Math.cos(t),y,z+b*Math.sin(t))}
   if(i)for(let j=0;j<n;j++){const p=(i-1)*n+j,q=(i-1)*n+(j+1)%n;idx.push(p,p+n,q,q,p+n,q+n)}
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(pos.length/3*2),2))
  geo.setIndex(idx);geo.computeVertexNormals()
  const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=mesh.receiveShadow=true;g.add(mesh);return mesh
 }
 function oval(g,x,y,z,w,h,d,mat){
  const m=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),mat);g.add(m)
  m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m
 }
 for(const s of [-1,1]){
  const f=s*.03
  loft(body,[[.3,s*.112,f,.058,.062],[.42,s*.112,f,.062,.066],[.5,s*.108,f-.012,.064,.068],[.6,s*.104,f*.7,.071,.077],[.74,s*.1,f*.4,.083,.093],[.9,s*.088,.004,.093,.112]],jeans)
  loft(body,[[.04,s*.112,f,.05,.062],[.12,s*.112,f+.004,.052,.06],[.22,s*.112,f+.008,.062,.066],[.34,s*.112,f+.006,.072,.075],[.385,s*.112,f+.004,.075,.078]],boot)
  oval(body,s*.114,.058,f-.055,.051,.05,.118,boot)
  box(body,.1,.026,.27,s*.114,.014,f-.04,black)
 }
 loft(body,[[.8,0,.005,.12,.095],[.88,0,.008,.166,.122],[.97,0,.004,.165,.115],[1.02,0,0,.158,.108]],jeans)
 loft(body,[[1.005,0,0,.161,.111],[1.035,0,0,.161,.111]],black)
 loft(body,[[.985,0,0,.169,.12],[1.05,0,0,.164,.115],[1.16,0,-.002,.163,.114],[1.28,0,.004,.182,.121],[1.37,0,.006,.196,.114],[1.425,0,.006,.165,.095],[1.462,0,.004,.09,.075],[1.485,0,0,.066,.066]],polo)
 loft(body,[[1.45,0,.006,.076,.076],[1.5,0,0,.067,.068],[1.502,0,0,.06,.061]],polo)
 loft(body,[[1.43,0,.004,.052,.054],[1.55,0,-.004,.05,.055]],skin)
 const badge=box(body,.055,.08,.006,-.08,1.24,-.122,std(0xe5e6e2,.5,0));badge.rotation.x=-.05
 // Head turns towards the work.
 loft(head,[[.005,0,-.045,.022,.028],[.025,0,-.035,.047,.062],[.065,0,-.016,.063,.083],[.115,0,-.006,.071,.094],[.17,0,0,.073,.096],[.22,0,.004,.062,.082],[.245,0,.004,.02,.03]],skin)
 oval(head,0,.115,.022,.0765,.1,.083,hair)
 oval(head,0,.092,-.104,.011,.02,.015,skin)
 for(const s of [-1,1]){oval(head,s*.073,.098,.006,.011,.028,.018,skin);oval(head,s*.027,.118,-.093,.011,.006,.007,hair)}
 const dome=new THREE.Mesh(new THREE.SphereGeometry(1,32,14,0,Math.PI*2,0,Math.PI/2),shell)
 dome.scale.set(.106,.108,.134);dome.position.set(0,.15,.002);dome.castShadow=true;head.add(dome)
 cyl(head,.112,.009,0,.152,.002,shell).scale.z=1.24
 const peak=oval(head,0,.147,-.118,.082,.006,.058,shell);peak.rotation.x=.14
 for(const x of [-.02,.02])oval(head,x,.152,.004,.006,.111,.135,shell)
 loft(head,[[.105,0,.004,.0775,.1],[.15,0,.004,.0785,.102]],black).scale.set(1,1,1)
 // Full-body harness follows the shirt, with a dorsal ring.
 for(const s of [-1,1]){
  for(const z of [-1,1])tube(harness,[[s*.125,1.432,z*.05],[s*.12,1.37,z*.105],[s*.07,1.27,z*.129],[-s*(z>0?.02:-.075),1.15,z*.124],[-s*(z>0?.1:-.08),1.03,z*.115]],.0125,orange)
  loft(harness,[[.75,s*.1,s*.012,.089,.099],[.778,s*.1,s*.012,.091,.101]],orange).rotation.z=s*.05
 }
 loft(harness,[[1.0,0,0,.174,.126],[1.045,0,0,.174,.126]],orange)
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.026,.005,8,20),steel);ring.position.set(0,1.265,.143);harness.add(ring)
 sign(body,'WE',0,1.335,.1285,.085)
 batchRigid(body);batchRigid(head);batchRigid(harness)
 const UPPER=.285,LOWER=.255
 const arms=[-1,1].map(s=>{
  const upper=group(crew),lower=group(crew),hand=group(crew)
  // Segments are unit length and stretched along y; the start is at -0.5.
  loft(upper,[[-.56,0,0,.045,.046],[-.42,0,0,.063,.066],[-.1,0,0,.063,.065],[.24,0,0,.061,.062],[.26,0,0,.05,.05]],polo)
  loft(upper,[[.1,0,0,.045,.046],[.35,0,0,.042,.044],[.52,0,0,.039,.04]],skin)
  loft(lower,[[-.52,0,0,.039,.04],[-.25,0,0,.042,.043],[.1,0,0,.034,.036],[.5,0,0,.026,.028]],skin)
  oval(hand,0,.035,0,.036,.05,.02,glove);oval(hand,0,.092,-.012,.034,.036,.017,glove).rotation.x=-.5
  oval(hand,-s*.036,.045,-.012,.012,.032,.012,glove);loft(hand,[[-.03,0,0,.031,.031],[.012,0,0,.033,.029]],glove)
  batchRigid(upper);batchRigid(lower);batchRigid(hand)
  return {s,upper,lower,hand,elbow:oval(crew,0,0,0,.0405,.0405,.0405,skin)}
 })
 const up=new V(0,1,0),axis=new V(),pole=new V()
 function segment(m,a,b){axis.copy(b).sub(a);m.position.copy(a).addScaledVector(axis,.5);m.scale.y=axis.length();m.quaternion.setFromUnitVectors(up,axis.normalize())}
 function pose(x,y,z,grip,time){
  // Turn, then step in until the grip is within a natural arm's reach.
  const dx=grip.x-x,dz=grip.z-z,yaw=Math.max(-1.05,Math.min(1.05,Math.atan2(-dx,-dz)))*.7
  crew.rotation.y=yaw
  const c=Math.cos(yaw),n=Math.sin(yaw)
  const shoulder=new V(x+.18*c,y+1.375,z-.18*n),reach=grip.clone().sub(shoulder),flat=Math.hypot(reach.x,reach.z)
  const allowed=Math.sqrt(Math.max(.05,.57*.57-reach.y*reach.y)),step=Math.max(0,flat-allowed)/(flat||1)
  crew.position.set(x+reach.x*step,y,z+reach.z*step)
  const breath=Math.sin(time*1.7)*.004
  body.scale.y=head.scale.y=1;head.position.y=1.52+breath
  const local=grip.clone().sub(crew.position);local.applyAxisAngle(up,-yaw)
  head.rotation.y=Math.max(-.8,Math.min(.8,Math.atan2(-local.x,-local.z)*.7))
  head.rotation.x=Math.max(-.5,Math.min(.45,Math.atan2(local.y-1.62,.6)*.7))
  for(const {s,upper,lower,hand,elbow} of arms){
   const from=new V(s*.178,1.378+breath,.004),to=local.clone()
   if(s<0)to.lerp(new V(-.2,1.06,-.25),.72)
   const full=to.clone().sub(from),dir=full.clone().normalize();to.addScaledVector(dir,-.075)
   const d=Math.max(.12,to.distanceTo(from)),k=Math.max(1,d/(UPPER+LOWER-.004)),a=UPPER*k,b=LOWER*k
   const along=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-along*along))
   pole.set(s*.5,-.9,.35);pole.addScaledVector(dir,-pole.dot(dir)).normalize()
   const joint=from.clone().addScaledVector(dir,along).addScaledVector(pole,h)
   segment(upper,from,joint);segment(lower,joint,to);elbow.position.copy(joint)
   hand.position.copy(to);hand.quaternion.copy(lower.quaternion)
  }
 }
 return {crew,harness,pose}
}
