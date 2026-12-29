// Drawing coordinates in metres. Each storey is a single vertex-coloured mesh.
function buildCampus(THREE,scene,group,low){
 const root=group(scene,-53.4,-47,-64.6)
 const A=[[0,20],[10,10],[105,10],[115.4,20],[115.4,106],[98,123.4],[17,123.4],[0,106]]
 const wing=[[85.4,103.4],[115.4,103.4],[125.4,113.4],[125.4,143.4],[93.4,143.4],[85.4,135]]
 const B=[[-44.3,61.1],[0,61.1],[0,103],[-10.4,103],[-10.4,112.6],[-26.2,112.6],[-29,110],[-34,110],[-40.4,107],[-46.7,107],[-46.7,79.2],[-44.3,79.2]]
 const rect=(x,z,r,b)=>[[x,z],[r,z],[r,b],[x,b]]
 const C=rect(-49.3,-1.2,-10.2,23), outlines=[A,B,C]
 const levels=[[6,12.7,19,25.3,33.1,47,52.35],[11.85,15.8,18.8,21.8,26.4,30.4,34.4,38.4,42.4],[14.52,18.02,22.22]]
 const stone=0xf2f4f6,edge=0xaab4bb,glass=0x2f5478,fin=0x283947,metal=0x889ba5
 const floors=[], parts=[]
 function add(geo,color,x=0,y=0,z=0,angle=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv')
  geo.rotateY(angle).translate(x,y,z)
  const c=new THREE.Color(color),rgb=new Float32Array(geo.attributes.position.count*3)
  for(let i=0;i<rgb.length;i+=3)c.toArray(rgb,i)
  geo.setAttribute('color',new THREE.BufferAttribute(rgb,3))
  parts.push(geo)
 }
 function box(x,y,z,w,h,d,col,angle){add(new THREE.BoxGeometry(w,h,d),col,x,y,z,angle)}
 function merge(b,l){
  const m=new THREE.Mesh(THREE.BufferGeometryUtils.mergeGeometries(parts),weather(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78}),'campus',low))
  parts.length=0;root.add(m);m.castShadow=m.receiveShadow=true
  if(b!==undefined)floors.push({m,b,l})
  return m
 }
 function plate(poly,y,holes=[],color=0xc6c7c2){
  const path=points=>new THREE.Shape(points.map(([x,z])=>new THREE.Vector2(x,-z)))
  const shape=path(poly);shape.holes=holes.map(path)
  add(new THREE.ExtrudeGeometry(shape,{depth:.38,bevelEnabled:false}).rotateX(-Math.PI/2),color,0,y-.38)
 }
 function sides(poly,fn){
  poly.forEach(([x,z],i)=>{
   const [r,b]=poly[(i+1)%poly.length],a=Math.atan2(b-z,r-x),w=Math.hypot(r-x,b-z)
   const at=(t,y,out)=>[x+t*Math.cos(a)+out*Math.sin(a),y,z+t*Math.sin(a)-out*Math.cos(a),-a]
   fn(w,(y,h,d,col,t=w/2,width=w,out=0)=>{
    const [X,Y,Z,angle]=at(t,y,out)
    box(X,Y,Z,width,h,d,col,angle)
   },at)
  })
 }
 const wood=0xc99a5b,blue=0x3a72a6
 function walls(poly,y,h,open,tall,balcony=false){
  sides(poly,(w,bar,at)=>{
   const n=Math.ceil(w/2.6),step=w/n
   if(open||balcony){
    bar(y+.43,.86,.29,edge)
    bar(y+h-.54,.32,.49,balcony?wood:stone)
    for(let j=0;j<n;j+=2)bar(y+h/2,h,.56,stone,j*step,.52)
    if(balcony){
     for(let j=0;j<4;j++)bar(y+.4+j*.24,.09,.15,wood,w/2,w,.32)
     bar(y+1.32,.46,.42,0x537448,w/2,w*.88)
    }
    return
   }
   const head=h*(tall?.8:.6)
   bar(y+h/2,h,.17,glass)
   for(let j=0;j<n;j++){
    bar(y+h/2,h,.23,0x718798,j*step,.095)
    for(let k=0;k<5;k++){
     const end=Math.min(j,n-1-j)
     if(k>0&&k<(tall?4:3)&&end>=1)continue
     const shade=(Math.floor((j+k)/3)*7+k*3+Math.floor(y))%13
     const colour=end<3&&shade<2?0x6e757c:shade<1?0x9aa1a8:shade<5?0xc9ced3:stone
     bar(y+(k+.5)*h/5,h/5-.027,.36,colour,(j+.5)*step,step-.027,.29)
    }
   }
   if(w>7){
    bar(y+head-.22,.44,1.12,0x3a3f45,w/2,w-2*step,.25)
    const wedge=new THREE.Shape()
    wedge.moveTo(0,0);wedge.lineTo(w*.19,.94);wedge.lineTo(0,.94);wedge.closePath()
    const geo=new THREE.ExtrudeGeometry(wedge,{depth:.52,bevelEnabled:false})
    add(geo,stone,...at(step,y+head-.95,1.04))
   }
  })
 }
 function court(poly,y,tennis){
  const [[x,z],,[r,b]]=poly,w=r-x,d=b-z,X=(x+r)/2,Z=(z+b)/2
  box(X,y+.04,Z,w,.08,d,tennis?0x468a79:0x497e90)
  const lines=rect(x+2,z+2,r-2,b-2)
  sides(lines,(_,bar)=>bar(y+.1,.03,.12,stone))
  if(tennis){
   box(X,y+.54,Z,.1,1,d-3,fin)
   for(const i of [-1,1])box(X+i*7,y+.1,Z,.11,.02,d-4,stone)
   box(X,y+.1,Z,14,.02,.1,stone)
  }else{
   box(X,y+.1,Z,w-4,.02,.12,stone)
   for(const i of [-1,1]){
    box(X,y+.11,Z+i*10,5,.04,5,0xc78661)
    box(X,y+1.7,Z+i*13,.14,3.4,.14,fin)
    box(X,y+3.4,Z+i*13,2,1,.09,stone)
   }
  }
  sides(poly,(len,bar)=>{
   for(let j=0;j<len;j+=.38)bar(y+3,6,.04,fin,j,j%3<.38?.12:.035)
   for(let j=0;j<=16;j++)bar(y+j*.37,.04,.04,fin)
  })
 }
 // Small overlapping leaf sprays, lit as one rounded crown.
 function canopy(count,seed,s=1,far=false){
  const pos=[],nor=[],col=[],rnd=k=>{const v=Math.sin(k*12.9898+seed*78.233)*43758.5453;return v-Math.floor(v)}
  const lobes=Array.from({length:7},(_,k)=>[Math.cos(k*2.4+seed)*1.7*(k?1:0),6.3+rnd(k)*2.3,Math.sin(k*2.4+seed)*1.7*(k?1:0),1.55+rnd(k+9)*.7])
  const deep=new THREE.Color(0x33502b),mid=new THREE.Color(0x5b7a3c),tip=new THREE.Color(0x8ba353),c=new THREE.Color()
  const size=.52*Math.sqrt(300/count)
  for(let i=0;i<count;i++){
   const [lx,ly,lz,r]=lobes[i%7],u=rnd(i+20)*2-1,a=rnd(i+500)*6.2832,h=Math.sqrt(1-u*u),R=r*(.72+.34*rnd(i+900))
   const n=new THREE.Vector3(h*Math.cos(a),u,h*Math.sin(a)),p=new THREE.Vector3(lx,ly,lz).addScaledVector(n,R)
   const q=new THREE.Vector3(rnd(i+1)-.5,rnd(i+2)-.5,rnd(i+3)-.5).normalize(),e=new THREE.Vector3().crossVectors(n,q).normalize(),f=new THREE.Vector3().crossVectors(e,n).addScaledVector(n,rnd(i+4)-.5)
   const w=size*(.7+.7*rnd(i+5)),at=[[-1,-.2],[-.1,-.9],[.95,-.35],[.7,.75],[-.45,.8]].map(([x,y])=>p.clone().addScaledVector(e,x*w).addScaledVector(f,y*w))
   const light=Math.max(0,Math.min(1,(p.y-4.6)/5))*.75+rnd(i+6)*.3
   c.copy(deep).lerp(mid,Math.min(1,light*1.8)).lerp(tip,Math.max(0,light-.62)*1.3)
   n.y+=.45;n.normalize()
   for(const [x,y,z] of [[2,1,0],[3,2,0],[4,3,0],[0,1,2],[0,2,3],[0,3,4]].slice(0,far?3:6))for(const v of [at[x],at[y],at[z]]){pos.push(v.x*s,v.y*s,v.z*s);nor.push(n.x,n.y,n.z);col.push(c.r,c.g,c.b)}
  }
  const geo=new THREE.BufferGeometry()
  for(const [k,v] of [['position',pos],['normal',nor],['color',col]])geo.setAttribute(k,new THREE.Float32BufferAttribute(v,3))
  return geo
 }
 // Retaining terraces, road and planted perimeter.
 box(30,5.2,68,240,1,204,0x7c9460)
 box(20,4.99,65,220,1.9,182,0xbdbcb3)
 box(-29,8.7,57,60,5.6,131,0xc9c7be)
 box(-30,13,11,56,2.98,35,0xc9c7be)
 box(-29,11.55,44,59,.08,9,0x5d6266)
 box(61,5.96,1,181,.07,10,0x5d6266)
 box(135,5.96,73,10,.07,153,0x5d6266)
 box(30,5.69,163,1500,.08,10,0x55595c)
 box(30,5.72,156.9,1500,.14,2.2,0xb7b5ac)
 for(let j=-60;j<60;j++)box(30+j*9,5.74,163,3.6,.02,.16,stone)
 for(let j=0;j<22;j++)box(-24+j*8,6.03,1,3.4,.03,.22,stone)
 for(let j=0;j<18;j++)box(135,6.03,2+j*8.4,.22,.03,3.4,stone)
 function tree(x,y,z,s,j){
  add(new THREE.CylinderGeometry(.13*s,.24*s,4.6*s,8),0x6f6252,x,y+2.3*s,z)
  for(let k=0;k<4;k++){
   const t=k*1.57+j
   add(new THREE.CylinderGeometry(.05*s,.11*s,2.9*s,6).translate(0,1.4*s,0).rotateZ(.62),0x6f6252,x,y+3.3*s,z,t)
  }
  const crown=canopy(low?90:300,j,s);crown.translate(x,y,z);parts.push(crown)
 }
 for(let i=0;i<18;i++){
  const x=i<9?-66:145,z=-3+i%9*18
  tree(x,5.9,z,1.05+i%3*.16,i)
 }
 box(30,6.6,152,155,1.4,2,0x4c4a46)
 box(30,7.64,152,155,.94,1.8,0x4f6b3a)
 box(30,6.07,155,155,.28,.48,stone)
 for(let j=0;j<10;j++){
  tree(-48+j*16,6,151,1,j)
 }
 const landscape=merge();landscape.userData.wide=true
 levels.forEach((ys,b)=>ys.forEach((y,l)=>{
  const h=ys[l+1]-y,poly=outlines[b],atrium=b===1&&l>=4
  if(b===0&&l===6){
   // Sloping roof panels meet the open plant well.
   const inner=rect(40,49,75.4,84.4)
   for(let i=0;i<4;i++){
    const a=A[2*i+1],c=A[(2*i+2)%8],d=A[(2*i+3)%8],u=inner[i],v=inner[(i+1)%4]
    const pt=([x,z],high)=>new THREE.Vector3(x,high?52.35:48.5,z)
    const p=pt(a),q=pt(c),s=pt(u,true),t=pt(v,true)
    const geo=new THREE.BufferGeometry().setFromPoints([p,s,q,q,s,t,q,t,pt(d)])
    geo.computeVertexNormals();add(geo,0xbac7cd)
    for(let j=0;j<42;j++){
     const from=p.clone().lerp(q,j/42),to=s.clone().lerp(t,j/42)
     const beam=new THREE.BoxGeometry(.09,.13,from.distanceTo(to))
     beam.lookAt(to.clone().sub(from));add(beam,metal,...from.lerp(to,.5).toArray())
    }
   }
   box(85.4,50.9,66.7,20,7.8,35.4,edge)
   for(let i=0;i<4;i++)add(new THREE.BoxGeometry(5.14,.3,35.6).rotateZ(i%2?.21:-.21),metal,77.9+i*5,55.35,66.7)
  }else plate(poly,y,atrium?[rect(-26.1,72.8,-15,99.7)]:[])
  if(h&&b<2){
   // Floor joints and cut columns give each open level a sense of scale.
   const [x0,x1,z0,z1,step]=b===0?[11.4,104,22,112,11.4]:[-38,-5,67,100,8.2]
   const clear=(x,z)=>b===0?!(l===5&&x>38&&x<78&&z>46&&z<88):!(x>-29&&x<-12&&z>70&&z<102)
   for(let x=x0;x<=x1;x+=step)for(let z=z0;z<=z1;z+=step)if(clear(x,z)){
    box(x,y+1.1,z,.9,2.2,.9,0xb4bcc1)
    if(clear(x+step,z)&&x+step<=x1)box(x+step/2,y+.03,z,step,.04,.1,0xc3cace)
    if(clear(x,z+step)&&z+step<=z1)box(x,y+.03,z+step/2,.1,.04,step,0xc3cace)
   }
  }
  if(!(b===0&&l===6)){
   merge(b,l).userData.slab=true
  }
  if(atrium&&h){
   box(-20.55,y-.16,86.25,11.1,.32,3.5,edge)
   sides(rect(-26.1,72.8,-15,99.7),(_,bar)=>bar(y+.55,1.1,.13,glass))
  }
  if(h)walls(poly,y,b===0&&l===5?1.5:h,b===1&&!l||b===2&&!l||b===0&&l===5,b===0&&l===4)
  else if(b!==0)sides(poly,(_,bar)=>bar(y+.49,.98,.25,stone))
  if(b===0&&l<5){plate(wing,y,[],edge);walls(wing,y,Math.min(h,41-y),false,false,true);
   // Glazed deck set back behind the planted balconies.
   sides(wing.map(([x,z])=>[x+(106-x)*.14,z+(124-z)*.14]),(w,bar)=>{
    const H=Math.min(h,41-y);bar(y+H/2,H,.2,glass)
    for(let t=1.3;t<w;t+=2.6)bar(y+H/2,H,.3,edge,t,.12)
   })
   if(l===4)plate(wing,41)}
  if(b===0&&h)for(const [x,z] of [[25,10],[90,10],[0,35],[0,98],[115.4,35],[115.4,98],[35,123.4],[80,123.4]]){
   const side=x===0||x===115.4,H=l===5?7.2:h
   box(x,y+H/2,z,side?4:6,H,side?6:4,stone)
   box(x,y+H/2,z,side?4.13:5,H-.04,side?5:4.13,blue)
   for(let j=-2;j<=2;j++)box(x+(side?0:j),y+H/2,z+(side?j:0),side?4.25:.09,H,side?.09:4.25,fin)
   box(x+(side?0:2.6),y+H/2,z+(side?2.6:0),side?4.4:.57,H,side?.57:4.4,wood)
   box(x-(side?0:3),y+H/2,z-(side?3:0),side?4.6:.42,H+(l===5?2:0),side?.42:4.6,stone)
  }
  if(b===0&&l===5)sides(A,(w,bar)=>{
   for(let j=0;j<6;j++)bar(47.23+j*.19,.105,.25,wood,w/2,w*.72,.36)
   bar(48.73,.65,.5,stone)
  })
  if(b===0&&l===4){
   for(const x of [34,79])for(const z of [53,79]){
    box(x,y+1.7,z-3.1,10,3.4,.25,edge)
    box(x-5,y+1.7,z,.25,3.4,6.4,edge)
   }
  }
  if(b===0&&l===1){
   for(const [x,z,w,d] of [[52,125,71,7],[8.5,115,25,7],[-10,106,20,7]]){
    const a=x===8.5?-.785:0
    box(x,17,z,w,.72,d,0xc08a4a,a);box(x,17.51,z,w+.1,.32,d+.1,stone,a)
   }
   for(const x of [21,32])box(x,11.5,126,.75,11,4,wood)
   box(26.5,16.54,126,11,.64,4,wood)
   for(let x=36;x<79;x+=.5)box(x,11.5,124,.16,11,.45,fin)
  }
  if(b===1){
   for(const x of [-39,-31]){
    box(x,y+(h||1)/2,108.4,5,h||1,8,blue)
    box(x-2.6,y+(h||1)/2,108.4,.62,h||1,8.4,wood)
    for(let j=-2;j<=2;j++)box(x+j,y+(h||1)/2,112.46,.09,h||1,.12,fin)
   }
   if(h){
    box(-5,y+h/2,103,10,h,1,glass)
    for(let j=0;j<3;j++)box(-5,y+.2+j*.27,103.7,10,.14,.65,wood);
    for(let j=0;j<3;j++)box(-9,y+.2+j*.27,108,8.7,.14,.65,wood,-1.35)
    box(-5,y+1.16,103.7,8,.52,.65,0x487243)
   }
   if(l===4)box(-20.5,y-.44,86,11,.7,26,0x608b54)
   if(atrium)sides(rect(-26.1,72.8,-15,99.7),(_,bar)=>bar(y+1.14,.12,.19,wood))
   if(!h)for(let j=0;j<=14;j++)box(-20.55,y+.2,72.8+j*1.92,11.1,.12,.1,fin)
   box(-26,y+(h||4)/2,60,6,h||4,5,edge)
   if(!h){court(rect(-44,68,-28,98),y,false);box(-19,45.075,105,14,5.35,13,stone);box(-19,49.525,105,8,3.55,8,edge)}
  }
  if(b===2&&!h){court(C,y,true);merge(b,l).userData.court=true;box(-50.15,y+2,20,3.7,4,6,stone);box(-14.5,y+2,21,9,4,8,stone)}
  merge(b,l)
 }))
 const pane=new THREE.Mesh(new THREE.BoxGeometry(11,.09,26.9),new THREE.MeshStandardMaterial({color:0x5589ab,transparent:true,opacity:.32}))
 pane.position.set(-20.55,42.43,86.25);root.add(pane)
 // Green surroundings and street, so the site does not float in the sky.
 const disc=new THREE.RingGeometry(1,1150,64,14).rotateX(-Math.PI/2),tint=[]
 for(let i=0;i<disc.attributes.position.count;i++)tint.push(...new THREE.Color(0x7c9460).toArray())
 disc.setAttribute('color',new THREE.Float32BufferAttribute(tint,3))
 const ground=new THREE.Mesh(disc,weather(new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}),'campus',low))
 ground.position.set(30,5.55,68);ground.receiveShadow=true;root.add(ground)
 const wood2=new THREE.InstancedMesh(canopy(low?46:110,3,1.5,true),weather(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95}),'campus',low),low?150:460)
 const place=new THREE.Object3D(),shadeOf=new THREE.Color()
 // Trees gather in groves around the site instead of an even scatter.
 for(let i=0,n=0;n<wood2.count;i++){
  const grove=i%23,t=grove*2.39996,R=165+Math.sqrt(grove)*62,k=Math.floor(i/23),a=k*2.39996+grove,r=7.4*Math.sqrt(k)
  const x=30+Math.cos(t)*R+Math.cos(a)*r*1.5,z=68+Math.sin(t)*R+Math.sin(a)*r
  if(z>146&&z<182||x>-105&&x<165&&z<182&&z>-45)continue
  place.position.set(x,-1.2+(i*5%7)*.25,z);place.rotation.y=i;place.scale.setScalar(.95+(i*7%10)*.06);place.updateMatrix()
  wood2.setMatrixAt(n,place.matrix);wood2.setColorAt(n,shadeOf.setHSL(.24,.08,.66+(i*3%7)*.05));n++
 }
 wood2.computeBoundingSphere();root.add(wood2)
 return {ground,woods:wood2,landscape,pane,root,levels,floors,outlines,wing,add,box,merge}
}
