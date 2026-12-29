// Two-stage 19DV layout: condenser and evaporator side by side, compressor over the
// evaporator, drive cabinet over the condenser. Local origin: condenser axis at floor level.
function build19DV(THREE,g,{box,cyl,tube,rod,ring,sign,std,steel,dark,black,low}){
 const paint=std(0x99a6a1,.5,.16),insulation=weather(std(0x202325,.88,0),'foam',low),cast=std(0x3b4549,.5,.3),
  actuator=std(0xd8512b,.5,.1),cabinetGrey=std(0xaab3b3,.5,.15),screen=std(0x2c8d7d,.3,.1),label=std(0xf0c21c,.5,0)
 const C={x:0,y:2.65},E={x:-1.75,y:1.15},M={x:-1.72,y:3},front=2.42
 const bolts=(x,y,r,z,n)=>{for(let i=0;i<n;i++)cyl(g,.027,.07,x+r*Math.sin(i*2*Math.PI/n),y+r*Math.cos(i*2*Math.PI/n),z,steel,'z')}
 // Condenser shell, square tube sheets and support legs.
 cyl(g,.75,4.8,C.x,C.y,0,paint,'z')
 for(const z of [-front,front]){
  box(g,1.96,1.96,.1,C.x,C.y,z,paint)
  for(const s of [-1,1]){
   box(g,.24,1.72,.14,s*.72,.86,z,paint);box(g,.46,.05,.5,s*.72,.03,z,cast)
   for(const t of [-1,1])cyl(g,.055,.02,s*.86,C.y+t*.86,z+Math.sign(z)*.055,black,'z')
  }
  box(g,1.3,.16,.1,0,.62,z,paint)
 }
 // Insulated evaporator with bolted return cover.
 cyl(g,.93,4.7,E.x,E.y,0,insulation,'z')
 for(const z of [-2.33,2.33])box(g,1.98,1.98,.09,E.x,E.y,z,insulation)
 for(const z of [-2.33,2.33])for(const s of [-1,1])box(g,.42,.05,.5,E.x+s*.72,.03,z,cast)
 cyl(g,.9,.09,E.x,E.y,2.42,insulation,'z');bolts(E.x,E.y,.85,2.47,36)
 const cover=new THREE.Mesh(new THREE.SphereGeometry(.79,40,20,0,Math.PI),insulation)
 cover.position.set(E.x,E.y,2.45);cover.scale.z=.42;cover.castShadow=true;g.add(cover)
 // Rear water boxes and nozzles.
 for(const [p,r,mat] of [[C,.76,paint],[E,.8,insulation]]){
  cyl(g,r,.32,p.x,p.y,-2.6,mat,'z')
  for(const s of [-1,1])cyl(g,.27,.09,p.x,p.y+s*.3,-2.8,mat,'z')
 }
 // Back-to-back compressor: motor between two volutes.
 cyl(g,.44,1.35,M.x,M.y,0,cast,'z')
 for(let i=-4;i<=4;i++)cyl(g,.465,.035,M.x,M.y,i*.12,insulation,'z')
 for(const s of [-1,1]){
  const volute=new THREE.Mesh(new THREE.TorusGeometry(.47,.17,16,44),insulation)
  volute.position.set(M.x,M.y,s*.86);volute.castShadow=true;g.add(volute)
  cyl(g,.52,.26,M.x,M.y,s*.84,cast,'z');cyl(g,.35,.42,M.x,M.y,s*1.15,insulation,'z')
  cyl(g,.42,.08,M.x,M.y,s*1.36,cast,'z');bolts(M.x,M.y,.385,s*1.41,14)
  box(g,.17,.22,.2,M.x+.42,M.y+.22,s*1.18,actuator);box(g,.8,.55,.14,M.x,2.28,s*.62,cast)
 }
 // First-stage suction, interstage and discharge pipes.
 tube(g,[[M.x,M.y,1.38],[M.x,M.y,1.56],[M.x,M.y-.1,1.82],[M.x,M.y-.36,1.95],[M.x,2.02,1.95]],.31,insulation)
 cyl(g,.43,.09,M.x,2.1,1.95,cast)
 tube(g,[[M.x+.5,3.3,.86],[M.x+.72,3.52,.6],[M.x+.72,3.56,-1.3],[M.x+.62,3.4,-1.85],[M.x+.25,3.1,-2.05],[M.x,M.y,-1.9],[M.x,M.y,-1.38]],.2,insulation)
 tube(g,[[M.x+.45,2.72,-.86],[-.95,2.6,-.86],[-.62,2.62,-.86]],.21,insulation)
 tube(g,[[-.62,2.35,.9],[-.86,2.5,.8],[-.92,2.78,.35],[-1.1,3,.05]],.09,insulation)
 // Motor terminal box and drive cables.
 box(g,.5,.44,.74,M.x-.1,3.6,0,cabinetGrey)
 for(let i=0;i<4;i++)tube(g,[[M.x+.1,3.72,-.24+i*.16],[-1.25,4.04,-.24+i*.16],[-.85,4.08,-.24+i*.16],[-.52,3.98,-.24+i*.16]],.036,black)
 // Drive cabinet above the condenser.
 box(g,1.25,.82,3.9,.12,3.86,-.12,cabinetGrey)
 box(g,.75,.16,.9,.12,4.33,.6,cabinetGrey)
 for(let j=0;j<5;j++){
  const z=-1.68+j*.78
  box(g,.02,.74,.72,.755,3.86,z,paint);box(g,.03,.2,.035,.78,3.83,z+.27,black)
  for(let k=0;k<6;k++)for(const y of [3.58,4.04])box(g,.025,.017,.42,.77,y+k*.031,z-.04,dark)
 }
 for(const x of [-.4,.64])for(const z of [-1.9,1.7])ring(g,.055,.013,x,4.31,z,steel)
 sign(g,'Carrier 19DV',.12,3.82,1.845,.94)
 box(g,.16,.09,.01,.58,4.17,1.84,label)
 // Control cabinet, purge unit and angled operator screen.
 box(g,.45,1.15,1.9,1.25,1.08,1.35,cabinetGrey)
 for(const z of [.88,1.82])box(g,.018,1.05,.9,1.485,1.08,z,paint)
 box(g,.38,1.03,.018,1.25,1.08,2.31,paint);box(g,.03,.17,.035,1.38,1.1,2.335,black)
 for(const z of [.6,2.1])box(g,.1,.52,.1,1.25,.26,z,cast)
 box(g,.45,.85,1.1,1.25,.95,-.55,cabinetGrey)
 for(let k=0;k<9;k++)box(g,.02,.02,.7,1.485,.72+k*.055,-.55,dark)
 rod(g,[1.25,1.62,2.18],[1.25,1.75,2.24],.03,cast)
 const hmi=box(g,.46,.34,.07,1.25,1.83,2.27,dark);hmi.rotation.x=-.28
 const glass=box(g,.38,.26,.012,1.25,1.841,2.312,screen);glass.rotation.x=-.28
 // Refrigerant lubrication pipework below the condenser.
 tube(g,[[-.2,1.95,1.4],[-.2,1.5,1.4],[.35,1.3,1.35],[.35,1.3,-.6],[-.3,1.45,-.7],[-.3,1.95,-.7]],.06,insulation)
 cyl(g,.15,.5,.35,1.28,.35,cast,'z');box(g,.17,.2,.17,.35,1.55,.8,actuator)
}
