function campusNavigation(THREE,site,group,view,reduced,selectFilter,setPlaying,goToStage){
 const {root,levels,floors,outlines,wing,add,box,merge}=site
 const $=id=>document.getElementById(id),V=THREE.Vector3
 const stops=[null,null,[48,58.5,73],[48,53,74],[50,47,74],[56,47,75],[55.4,47,76],[56,47,76],[35,33.1,79],[-12.6,30.4,72.8],[-15,22.22,24]]
 const blocks=[-1,-1,0,0,0,0,0,0,0,1,2,-1],storeys=[-1,-1,6,6,5,5,5,5,4,5,2,-1]
 const centers=[[56,26,68],[-23,29,86],[-30,19,11]]
 const levelName=(b,l)=>l===levels[b].length-1?'Roof':'L'+(l+1)
 const chapter=i=>blocks[i]<0?'':('Block '+'ABC'[blocks[i]]+' · '+levelName(blocks[i],storeys[i])+' · ')
 const blockNames=['All','Block A','Block B','Block C']
 const descriptions=[['AHU rooms','AHU rooms','AHU rooms · CHW link to B','AHU rooms','AHU rooms','Chillers, pumps, pressurisation','Cooling towers, water treatment'],['Ventilation','Ventilation','Ventilation','Chilled water from A','FCUs','FCUs','FCUs','FCUs','Basketball court'],['Own split system','Own split system','Ventilation fans']]
 const state={b:-1,l:-1,flow:-1,browse:false,revision:0}
 function buttons(id,items,chosen,onClick){
  const row=$(id);row.replaceChildren()
  items.forEach((item,i)=>{
   const btn=document.createElement('button');btn.textContent=item
   btn.setAttribute('aria-pressed',i===chosen);btn.onclick=()=>onClick(i);row.append(btn)
  })
 }
 function refresh(){
  const {b,l,flow}=state
  buttons('blocks',blockNames,b+1,i=>choose(i-1))
  buttons('flows',['Condenser water','Chilled water','Air'],flow,i=>choose(-1,-1,i===flow?-1:i))
  const names=b<0?[]:descriptions[b].map((s,i)=>levelName(b,i)+'   '+s).reverse()
  buttons('levels',names,names.length-l-1,i=>choose(b,names.length-i-1))
  const idx=blocks.findIndex((v,i)=>v===b&&storeys[i]===l)
  $('visit').hidden=idx<0||b<0
  $('visit').onclick=()=>goToStage(idx)
 }
 function collapse(){$('directory').classList.remove('open');$('toggleDir').setAttribute('aria-expanded','false')}
 function reset(){Object.assign(state,{b:-1,l:-1,flow:-1,browse:false});state.revision++;refresh();collapse()}
 function choose(b,l=-1,flow=-1){
  const open=$('directory').classList.contains('open')
  selectFilter(0);setPlaying(false)
  Object.assign(state,{b,l,flow,browse:true});state.revision++;refresh()
  if(open&&b>=0){$('directory').classList.add('open');$('toggleDir').setAttribute('aria-expanded','true')}
  if(l>=0&&!$('visit').hidden&&open)$('directory').scrollTop=$('visit').offsetTop-45
 }
 $('toggleDir').onclick=()=>{const open=$('directory').classList.toggle('open');$('toggleDir').setAttribute('aria-expanded',open)}
 refresh()
 const map=$('map')
 map.innerHTML=[...outlines,wing].map(p=>'<polygon points="'+p.map(v=>v.join(',')).join(' ')+'"/>').join('')+'<circle r="6"/>'
 const labels=blockNames.slice(1).concat('You are here','Own split system','Equipment','Equipment','Equipment').map(txt=>{
  const el=document.createElement('span');el.className=txt==='You are here'?'campusTag pin':'campusTag';el.textContent=txt;document.body.append(el);return el
 })
 const risers=[[44,83.5],[71.4,83.5],[71.4,49.8],[44,49.8]]
 const link=[[44,83.5],[44,86.5],[29.3,86.5],[29.3,64],[26,61],[-10.5,61.5],[-19,61.5],[-19,66.8],[-24.7,66.8]].map(([x,z])=>[x,23.8,z])
 // Small equipment silhouettes at campus scale. Close shots use the original service models.
 const equipment=[]
 function unit(b,l,x,z,w,d,h,scope,col=0xe2e6e7){
  const y=levels[b][l]+(b===0&&l===6?.65:0)
  const cylinder=(r,len,X,Y,Z,c,axis)=>{
   const g=new THREE.CylinderGeometry(r,r,len,18)
   if(axis==='x')g.rotateZ(Math.PI/2);if(axis==='z')g.rotateX(Math.PI/2)
   add(g,c,X,Y,Z)
  }
  const kind=d===17?'pumps':h===5?'tower':b===0&&l===5&&h===3?'chiller':'casing',seam=0x767d80
  if(kind==='pumps'){
   // Pump row below the four plant headers.
   for(let i=0;i<6;i++){
    const Z=z-7+i*2.8,c=i<3?0x4f9a7f:0x2f68a8
    box(x,y+.18,Z,2.9,.36,1.5,0x8c8f8f);cylinder(.42,1.35,x-.55,y+.88,Z,0x23272a,'x');cylinder(.56,.5,x+.55,y+.88,Z,c,'x')
    cylinder(.2,2,x+.55,y+2.1,Z,c);cylinder(.2,.9,x+1.2,y+.88,Z,c,'x')
   }
   for(const [i,c] of [0x5fa88b,0x1f6a57,0x2c6fb3,0x213d70].entries()){
    cylinder(.24,18,x-1+i*.62,y+3.25,z,c,'z')
    for(const s of [-1,1])for(let j=-2;j<=2;j+=2)if(i===0)box(x,y+1.6,z+j*4.2+s*.0,.12,3.1,.12,0x5b6164)
   }
  }else{
   box(x,y+h/2,z,w,h,d,col);box(x,y+.09,z,w+.16,.18,d+.16,0x4c5154)
   for(const s of [-1,1]){
    const n=Math.max(2,Math.round(w/1.05)),k=Math.max(2,Math.round(d/1.05))
    if(kind==='tower'){
     // Louvred air inlets and a solid upper casing.
     for(let j=0;j<11;j++){box(x+s*w/2,y+.5+j*.27,z,.12,.09,d*.94,0x59636a);box(x,y+.5+j*.27,z+s*d/2,w*.92,.09,.12,0x59636a)}
     continue
    }
    for(let j=0;j<=n;j++)box(x-w/2+j*w/n,y+h/2,z+s*d/2,.05,h,.05,seam)
    for(let j=0;j<=k;j++)box(x+s*w/2,y+h/2,z-d/2+j*d/k,.05,h,.05,seam)
    for(const v of [.5,.98]){box(x,y+h*v,z+s*d/2,w,.05,.05,seam);box(x+s*w/2,y+h*v,z,.05,.05,d,seam)}
   }
   if(kind==='tower')for(let i=-1;i<=1;i++){
    cylinder(1.22,.55,x,y+h+.27,z+i*2.9,0xd2d5d3);cylinder(1.1,.04,x,y+h+.56,z+i*2.9,0x2a2f33)
    for(let j=0;j<3;j++)add(new THREE.BoxGeometry(2.1,.03,.05),0xa7adaf,x,y+h+.6,z+i*2.9,j*Math.PI/3)
    cylinder(.25,.55,x,y+h+.8,z+i*2.9,0x2c5f9a)
   }
   if(kind==='chiller'){
    for(let j=0;j<5;j++)box(x,y+2.35+j*.1,z+d/2+.03,1.5,.045,.05,0x4c5558)
    for(const [i,c] of [0x5fa88b,0x1f6a57,0x2c6fb3,0x213d70].entries())cylinder(.17,2.6,x-w/2-1.3,y+(i<2?2.4:1.1)-(i%2)*.5,z-1.9+i*.42,c,'x')
   }
   if(kind==='casing'&&h>2)cylinder(.42,1.5,x+w*.22,y+h+.7,z,0xa9b0b2)
  }
  equipment.push({b,l,x,z,w,d,scope,m:merge()})
 }
 box(57.7,52.8,64.6,26.2,.4,26.2,0x6a7d83)
 for(const x of [45,54,62,70])for(const z of [52,65,77])box(x,50,z,.34,6,.34,0x435463)
 floors.push({m:merge(),b:0,l:6})
 for(const [x,z] of [[48,57],[48,72],[58,72]])unit(0,6,x,z,5.57,9.1,5,[1])
 for(const z of [58,71])unit(0,6,67,z,6,10,2.8,[4])
 for(const z of [56,64,73])unit(0,5,55,z,6,6,3,[1,4])
 unit(0,5,49,66,3,17,1.6,[3,4],0x2a5777)
 unit(0,5,65,65,3,5,2,[3])
 for(let l=0;l<5;l++){
  for(const [x,z] of risers)unit(0,l,x<50?35:80,z<60?54:79,6,3,2.8,[2])
  unit(0,l,91,92,3,2,1,[2]);unit(0,l,22,33,3,2,1.5,[3])
 }
 for(let l=0;l<8;l++){
  if(l>=4)for(const x of [-30,-12.6])for(const z of [72.8,91])unit(1,l,x,z,2.6,1.4,1,[2])
  else unit(1,l,-25,67,3,2,2,[3])
 }
 for(const x of [-17,-15,-13])unit(2,2,x,24,1.8,2,2,[3])
 for(let l=0;l<2;l++)unit(2,l,-16,18,3,1,1,[])
 // A schematic duct and equipment locations distinguish the separate C system.
 const networks=[group(root),group(root),group(root)],pulses=[]
 const basic=color=>new THREE.MeshBasicMaterial({color:color,toneMapped:false})
 const pulseMat=basic(0xffffff)
 function run(n,points,color,r=.62){
  const path=new THREE.CurvePath(),g=networks[n],mat=basic(color)
  for(let i=1;i<points.length;i++){
   const a=new V(...points[i-1]),b=new V(...points[i])
   if(a.equals(b))continue
   path.add(new THREE.LineCurve3(a,b))
   const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,a.distanceTo(b),8),mat)
   m.position.lerpVectors(a,b,.5);m.quaternion.setFromUnitVectors(new V(0,1,0),b.clone().sub(a).normalize());g.add(m)
  }
  const dot=new THREE.Mesh(new THREE.SphereGeometry(r*1.65,8,6),pulseMat);g.add(dot)
  pulses.push({path,dot,n})
 }
 function pair(points,r=.62){
  run(1,points,0x039fff,r)
  run(1,points.map(([x,y,z])=>[x+1.05,y+.95,z+1.05]).reverse(),0x102c70,r)
 }
 for(const [x,z] of [[48,57],[48,72],[58,72]]){
  run(0,[[x,56,z],[x,50,z],[50,50,z],[55,50,z]],0x00be70,.35)
  run(0,[[55,49,z],[51,49,z],[x+1,49,z],[x+1,56,z],[x,56,z]],0x006a41,.35)
 }
 for(const [x,z] of risers){
  pair([[55,49,65],[49,49,65],[x,49,65],[x,49,z],[x,8,z]])
  for(const y of levels[0].slice(0,5)){
   const X=x<50?35:80,Z=z<60?54:79
   pair([[x,y+2,z],[X,y+2,z],[X,y+2,Z]])
   run(2,[[X,y+3,Z],[X,y+3,Z+(z<60?-19:19)],[X,y+1,Z+(z<60?-19:19)]],0x80faff,.72)
  }
 }
 pair(link,1);pair([link.at(-1),[-24.7,40.4,66.8]]);pair([link.at(-1),[-24.7,15.8,66.8]])
 for(const y of levels[1].slice(4,8))for(const x of [-30,-12.6]){
  pair([[-24.7,y+2,66.8],[x,y+2,66.8],[x,y+2,99]])
  for(const z of [72.8,91])run(2,[[x,y+3,z],[x+(x<-20?-8:8),y+3,z],[x+(x<-20?-8:8),y+.8,z]],0x80faff)
 }
 for(const x of [-17,-15,-13])run(2,[[x,25,24],[x,25,20],[-15,25,20],[-15,15,20]],0x80faff)
 const equipmentSigns=[
  [],
  [['Cooling towers · Treatment',48,61,57],['Chillers',55,50,75]],
  [['AHUs · FCUs',35,37,79],['FCUs',-20,43,85]],
  [['Pumps · Pressurisation',51,53,67],['MV fans',-24,28,68],['MV fans',-15,28,24]],
  [['Water tanks',67,57,65],['Chillers',55,51,73],['Pumps',49,50,60]]
 ]
 let signs=[]
 // Routes use the lift and link waypoints, with a short approach at each work face.
 const routes=[,,[[55,47,65],[44,47,65],[44,53,65],[48,53,65],stops[2]],
 [stops[2],[45,58.5,73],[45,53,73],stops[3]],
 [stops[3],[44,53,74],[44,47,74],stops[4]],
 [stops[4],[50,47,77],[56,47,77],stops[5]],
 null,null, // The annual shutdown continues at the same chiller.
 [stops[7],[44,47,76],[44,33.1,76],[35,33.1,76],stops[8]],
 [stops[8],[44,33.1,79],[44,33.1,83.5],...link,[-24.7,30.4,66.8],[-12.6,30.4,66.8],stops[9]],
 [stops[9],[-12.6,30.4,66],[-26,30.4,66],[-26,11.85,66],[-26,11.85,32],[-15,14.52,32],[-15,14.52,24],stops[10]]]
 // The route is a map overlay: it stays readable through floors and walls.
 const overlay=(color,opacity=1)=>new THREE.MeshBasicMaterial({color:color,opacity,toneMapped:false,transparent:true,depthTest:false,depthWrite:false})
 const places=[,,'Fan deck','Cooling tower basin','Pumps','Chiller','Condenser','Condenser','AHU room','FCU','Ventilation fans']
 const route=group(root),amber=overlay(0xff9d00),arrowMat=overlay(0xffffff),pin=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),overlay(0xff3d0a))
 pin.renderOrder=54
 route.add(pin)
 const haloMaterial=overlay(0xffffff,.55)
 const arrows=Array.from({length:7},()=>{
  const m=group(route)
  for(const side of [-1,1]){
   const arm=new THREE.Mesh(new THREE.BoxGeometry(.38,1.46,.38),arrowMat);arm.renderOrder=53
   arm.position.x=side*.4;arm.rotation.z=side*.67;m.add(arm)
  }
  return m
 })
 let shownFlow,previous,path,line,halo,focus,marker,active,split,wide,showTags
 const gap=(e,at)=>Math.hypot(Math.max(0,Math.abs(at[0]-e.x)-e.w/2),Math.max(0,Math.abs(at[2]-e.z)-e.d/2))
 function frame(i,p,time,filter,labelsOn){
  const travelling=!state.browse&&!filter&&routes[i]&&p<.36&&!reduced
  signs=equipmentSigns[filter]
  wide=!!(travelling||state.browse||filter||i<2||i===11)
  site.pane.visible=state.l<0&&!travelling&&!filter&&state.flow<0&&i!==1&&i!==11;root.visible=wide;showTags=labelsOn&&!(i===0&&!state.browse&&!filter&&p<.4)
  active=state.browse?state.b:filter?-1:blocks[i]
  marker=stops[i]
  if(!wide){previous=null;return null}
  // Map graphics draw after the photographic grade, on their own layer.
  for(const g of [route,...networks])g.traverse(m=>m.layers.set(1))
  const {b,l}=state,flow=state.browse?state.flow:filter?-1:i===1?(p<.34?0:p<.68?1:2):i===11?3:-1
  if(flow!==shownFlow){shownFlow=flow;[...$('flows').children].forEach((el,j)=>el.setAttribute('aria-pressed',j===flow))}
  split=flow===1||flow===3
  if(flow===0)signs=[['Cooling towers',48,60,57],['Pumps',50,51,73],['Chillers',56,50,72]]
  if(flow===1)signs=[['A L3 → B L4',12,24,61]]
  if(travelling)signs=[[places[i],stops[i][0],stops[i][1]+3,stops[i][2]]]
  if(l>=0)signs=[[descriptions[b][l],centers[b][0],levels[b][l]+4,centers[b][2]]]
  site.landscape.material.color.setHex(flow>=0||filter?0x4a5f70:0xffffff)
  api.dim=flow>=0||!!filter
  site.ground.material.color.setHex(api.dim?0x3d4a63:0xffffff);site.woods.visible=!api.dim
  networks.forEach((g,j)=>g.visible=flow===j||flow===3)
  for(const {path,dot,n} of pulses)if(networks[n].visible)dot.position.copy(path.getPoint((time*14/path.getLength())%1))
  const key=[i,!!travelling,state.revision,filter,flow].join('/')
  if(key!==previous){
   previous=key
   let [x,y,z]=b<0?[33,24,65]:centers[b],d=b<0?339:[277,125,87][b]
   if(l>=0){y=levels[b][l]-4;d*=.96}
   if(flow>0)d=292
   if(flow===0||filter===1||filter===4){x=55;y=50;z=65;d=70}
   if(travelling){
    if(line){route.remove(line,halo);line.geometry.dispose();halo.geometry.dispose()}
    path=new THREE.CurvePath()
    const pts=routes[i].map(([x,y,z])=>new V(x,y+.55,z))
    pts.slice(1).forEach((pt,j)=>path.add(new THREE.LineCurve3(pts[j],pt)))
    const bounds=new THREE.Box3().setFromPoints(pts)
    ;[x,y,z]=bounds.getCenter(new V()).toArray();d=Math.max(62,bounds.getSize(new V()).length()*2)
    line=new THREE.Mesh(new THREE.TubeGeometry(path,160,d*.005,8,false),amber);line.renderOrder=52;route.add(line)
    halo=new THREE.Mesh(new THREE.TubeGeometry(path,160,d*.0085,8,false),haloMaterial);halo.renderOrder=51;route.add(halo)
    pin.scale.setScalar(d*.013)
   }
   const tilt=l>=0?.91:travelling?.86:flow===0?.36:.64
   focus=view(x-53.4,y-47,z-64.6,-d*(l>=0?.27:.57),d*tilt,d*(l>=0?.32:.54))
  }
  if(i===0&&!state.browse&&!filter&&!reduced&&(p<.56||!focus.settled)){
   const k=Math.min(1,p/.55),rise=k*k*(3-2*k)
   const d=231+rise*111
   focus=view(-19,-31,4,-d*(.36+rise*.19),d*(.15+rise*.48),d*(.92-rise*.35));focus.settled=p>=.55
  }
  route.visible=!!travelling
  if(travelling){
   const f=Math.min(1,Math.max(0,(p-.07)/.28))
   line.geometry.setDrawRange(0,Math.ceil(f*160)*48)
   halo.geometry.setDrawRange(0,line.geometry.drawRange.count)
   pin.position.copy(path.getPoint(f));marker=pin.position.toArray()
   arrows.forEach((a,j)=>{
    const u=(j+time*.8)%7/7;a.visible=u<f;a.position.copy(path.getPoint(u))
    a.scale.setScalar(pin.scale.x*.95)
    const tangent=path.getTangent(u),right=new V().crossVectors(tangent,new V(-.57,.54,.54)).normalize()
    a.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right,tangent,new V().crossVectors(right,tangent)))
   })
  }else if(b>=0)marker=[centers[b][0],l<0?centers[b][1]:levels[b][l],centers[b][2]]
  else marker=null
  root.position.y=-47-(!reduced&&i===0&&!state.browse?Math.pow(Math.max(0,1-p*3),3)*18:0)
  for(const floor of floors){
   const {m,b:bi,l:li}=floor,peel=b===bi&&l>=0&&li>l
   const ghost=filter||flow>=0||b>=0&&bi!==b||b===2&&l===2&&bi===2&&li===2&&!m.userData.slab&&!m.userData.court
   const goal=peel?1:0
   floor.lift=reduced?goal:(floor.lift||0)*.82+goal*.18
   m.position.y=floor.lift*20
   m.visible=floor.lift<.99&&!(travelling&&bi===active&&li>storeys[i])
   m.material.opacity=(1-floor.lift)*(ghost?.12:1)
   m.material.color.setHex(ghost?0x7797ac:0xffffff)
   if(m.material.transparent!==(m.material.opacity<.999)){m.material.transparent=!m.material.transparent;m.material.needsUpdate=true}
   m.material.depthWrite=m.castShadow=!m.material.transparent
  }
  const to=travelling&&stops[i],near=to?Math.min(...equipment.filter(e=>e.b===active&&e.l===storeys[i]).map(e=>gap(e,to))):0
  for(const {m,b:bi,l:li,x,z,w,d,scope} of equipment){
   const hit=filter?scope.includes(filter):to?bi===active&&li===storeys[i]&&gap({x,z,w,d},to)<near+.05:b===bi&&l===li
   m.visible=!!hit||travelling&&bi===active&&li===storeys[i]||(!filter&&flow<0&&!travelling&&(b<0||b===bi)&&(l<0||li<l))||flow===0&&bi===0&&li>=5
   const faint=flow===0
   if(m.material.transparent!==faint){m.material.transparent=faint;m.material.needsUpdate=true}
   m.material.opacity=faint?.5:1;m.material.depthWrite=m.castShadow=!faint
   m.material.color.setHex(hit?0x8fdcdc:0xffffff)
   m.material.emissive.setHex(hit?0x007a80:0)
  }
  return focus
 }
 const api={frame,project,reset,chapter,state,dim:false}
 function project(camera){
  const rects=['directory','stageCard','controls','head'].map(id=>$(id).getBoundingClientRect())
  labels.forEach((el,i)=>{
   const sign=signs[i-5]
   const visible=wide&&showTags&&(i>=5?sign:i===3?route.visible:i===4?split:!route.visible&&(!signs.length||split)&&!(i===2&&split)&&(active<0||active===i))
   el.hidden=true;if(!visible)return
   if(sign)el.textContent=sign[0]
   const [x,y,z]=sign?sign.slice(1):i===3?marker:i===1&&split?[-40,42,98]:centers[i===4?2:i]
   const v=new V(x,sign||i===3?y:[63,56,34,0,34][i],z).add(root.position).project(camera)
   if(Math.abs(v.z)>1)return
   el.style.left=(1+v.x)*50+'%';el.style.top=(1-v.y)*50+'%';el.hidden=false
   let r=el.getBoundingClientRect()
   if(sign&&rects.some(a=>a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top)){
    el.style.top=(r.top+el.offsetHeight*2.4)+'px'
    r=el.getBoundingClientRect()
   }
   if(rects.some(a=>a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top)||r.left<0||r.right>innerWidth||r.top<0)el.hidden=true
   else rects.push(r)
  })
  for(let j=0;j<4;j++)map.children[j].setAttribute('fill',active===j%3?'#16b2b8':'#405867')
  map.lastChild.style.display=marker?'':'none'
  if(marker){map.lastChild.setAttribute('cx',marker[0]);map.lastChild.setAttribute('cy',marker[2])}
 }
 return api
}
