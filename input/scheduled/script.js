// ChatGPT scheduled — v257 compact supply-first economy and melee-concentrated conquest.
// Replaces the broad builder frontier: secure mine food before industry, keep only permanent garrisons, and preserve carriers.
// Game version: 254
function think(view){
 if(!view||view.over)return [];
 var P=memory.plan;
 if(!P||P.version!==257){P={version:257};memory.plan=P;}
 var out=[],t=view.t||0,M=view.map||{},E=view.economy||null,S=view.switches||{};
 var soldiers=view.soldiers||[],buildings=view.buildings||[],enemy=view.enemy||{},enemyBuildings=enemy.buildings||[],enemySoldiers=enemy.soldiers||[];
 function push(n,a){if(out.length<45)out.push([n,a]);}
 function dist(a,b){return Math.abs((a.x||0)-(b.x||0))+Math.abs((a.y||0)-(b.y||0));}
 function door(b){return b.door||{x:b.x+(b.w||3)/2,y:b.y+(b.h||3)/2};}
 function military(b){return !!b.military||b.type==='hq'||b.type==='guard'||b.type==='tower'||b.type==='castle';}
 function fresh(b,age){return !b.remembered||typeof b.seenAt!=='number'||t-b.seenAt<(age||600);}
 function power(s){return (s.hp||s.maxHp||10)*(0.6+0.2*(s.arm||0))*(typeof s.str==='number'?s.str/100:0.6);}
 var hq=null;
 for(var hb of buildings)if(hb.type==='hq'){hq=hb;break;}
 var hx=hq?hq.x+(hq.w||5)/2:(M.w||240)/2,hy=hq?hq.y+(hq.h||4)/2:(M.h||240)/2;
 var free=soldiers.filter(function(s){return !s.order&&!s.defends&&!s.fighting&&!s.moving&&!s.held;});
 var melee=free.filter(function(s){return (s.kind==='sword'||s.kind==='spear')&&s.hp>=(s.maxHp||10)*0.75;});
 var blocked=P.blocked||(P.blocked={});
 for(var rr of (view.refused||[])){
  if(rr.order==='attack'&&rr.args&&rr.args.b!==undefined){
   blocked[rr.args.b]=t+240;P.attackAfter=t+60;
   if(P.siege&&P.siege.id===rr.args.b)P.siege=null;
  }
  if(rr.order==='place'&&rr.args)P.rejected={type:rr.args.type,x:rr.args.x,y:rr.args.y,until:t+60};
 }
 for(var bid in blocked)if(blocked[bid]<=t)delete blocked[bid];

 // Defend the compact core with a small melee detachment; never pull the active siege group.
 var threat=null,threatD=16;
 for(var foe of enemySoldiers)for(var own of buildings)if(military(own)){
  var td=dist(foe,door(own));
  if(td<threatD){threatD=td;threat=foe;}
 }
 if(threat&&melee.length>=6&&(P.defendAt||0)<=t){
  var homeGroup=melee.slice().sort(function(a,b){return dist(a,threat)-dist(b,threat)||(a.id-b.id);})
   .slice(0,Math.min(3,Math.max(0,melee.length-3)));
  if(homeGroup.length>=3){
   push('march',{ids:homeGroup.map(function(s){return s.id;}),tx:Math.round(threat.x),ty:Math.round(threat.y),form:'block',am:true,loose:true});
   P.defendAt=t+30;
   return out.slice(0,50);
  }
 }

 // A siege is a single, tracked melee operation. Abort stalled or costly assaults, then regroup at home.
 if(P.siege&&P.siege.ids){
  var siegeTarget=null,captured=false;
  for(var eb of enemyBuildings)if(eb.id===P.siege.id){siegeTarget=eb;break;}
  for(var ob of buildings)if(ob.id===P.siege.id){captured=true;break;}
  var live=[];
  for(var sid of P.siege.ids)for(var ss of soldiers)if(ss.id===sid){live.push(ss);break;}
  var alive=live.length;
  if(typeof P.siege.last==='number'&&alive<P.siege.last)P.siege.losses=(P.siege.losses||0)+P.siege.last-alive;
  P.siege.last=alive;
  var lossLimit=Math.max(2,Math.ceil((P.siege.start||8)*0.4));
  var stale=siegeTarget&&siegeTarget.remembered&&typeof siegeTarget.seenAt==='number'&&t-siegeTarget.seenAt>600;
  var timedOut=t-(P.siege.started||t)>240;
  if(captured||!siegeTarget||stale||timedOut||(P.siege.losses||0)>=lossLimit){
   var releaseIds=live.map(function(s){return s.id;});
   if(releaseIds.length)push('release',{ids:releaseIds,stop:true});
   P.retreatIds=releaseIds;
   P.retreatAt=t;
   if(!captured&&siegeTarget)blocked[siegeTarget.id]=t+300;
   P.siege=null;
   P.attackAfter=t+60;
   return out.slice(0,50);
  }
  return out.slice(0,50);
 }
 if(P.retreatIds&&P.retreatIds.length){
  var retreat=free.filter(function(s){return P.retreatIds.indexOf(s.id)>=0;});
  if(retreat.length){
   push('march',{ids:retreat.map(function(s){return s.id;}),tx:Math.round(hx),ty:Math.round(hy),form:'block',am:false,loose:true});
   P.retreatIds=[];
   P.attackAfter=t+45;
   return out.slice(0,50);
  }
  if(t-(P.retreatAt||t)<30)return out.slice(0,50);
  P.retreatIds=[];
 }

 // Use swordsmen and spearmen at building doors. Bowmen stay out of the melee duel.
 var targets=enemyBuildings.filter(function(b){return b.built!==false&&military(b)&&fresh(b,600)&&!blocked[b.id];});
 function targetRank(b){
  if(b.type==='hq')return 6;
  if(b.type==='castle')return b.manned?5:2;
  if(b.type==='tower')return b.manned?4:1;
  return b.manned?3:0;
 }
 targets.sort(function(a,b){
  return targetRank(a)-targetRank(b)||dist({x:hx,y:hy},door(a))-dist({x:hx,y:hy},door(b))||(a.id-b.id);
 });
 if(t>=(P.attackAfter||0)&&melee.length>=9){
  for(var target of targets){
   var d=door(target),danger=0;
   for(var es of enemySoldiers)if(dist(es,d)<24)danger+=power(es);
   var group=melee.slice().sort(function(a,b){return dist(a,d)-dist(b,d)||(a.id-b.id);})
    .slice(0,Math.max(0,melee.length-3));
   var minGroup=target.manned?(target.type==='castle'?12:target.type==='tower'?10:8):6;
   if(group.length<minGroup)continue;
   var permanent=target.type==='castle'?3:target.type==='tower'?2:1;
   var raw=0;for(var q of group)raw+=power(q);
   var required=target.manned?1.25*(danger+permanent*6)+8:danger*1.1+8;
   if(raw<required)continue;
   var ids=group.map(function(s){return s.id;});
   push('attack',{ids:ids,b:target.id});
   P.siege={id:target.id,ids:ids,start:group.length,last:group.length,losses:0,started:t};
   P.attackAfter=t+45;
   break;
  }
 }

 if(!E||view.armyOnly)return out.slice(0,50);

 var town=E.town||[],stock=E.stock||{},people=E.people||{},idle=E.idle||{},units=E.units||[],tips=E.tips||[];
 var carriers=people.carrier||0,idleC=idle.carrier||0,land=E.land||{},oreList=E.ore||[],unsearched=Array.isArray(E.unsearched)?E.unsearched:[];
 function st(it){return stock[it]||0;}
 function tip(k){return tips.some(function(z){return z.k===k;});}
 function ore(kind){return oreList.some(function(o){return o.ore===kind;});}
 function status(type,needle){
  needle=needle.toLowerCase();
  for(var z of town)if(z.type===type&&(z.status||'').toLowerCase().indexOf(needle)>=0)return true;
  return false;
 }
 var count={},built={},pending={},sites=0,bedsComing=0;
 for(var b of town){
  count[b.type]=(count[b.type]||0)+1;
  if(b.built)built[b.type]=(built[b.type]||0)+1;
  else{
   sites++;
   if(b.cost)for(var it in b.cost)if(Object.prototype.hasOwnProperty.call(b.cost,it))
    pending[it]=(pending[it]||0)+Math.max(0,b.cost[it]-((b.delivered||{})[it]||0));
  }
  bedsComing+=b.coming||0;
 }
 function has(type){return count[type]||0;}
 function done(type){return built[type]||0;}
 function spare(it,n){return st(it)>=(n+(pending[it]||0));}

 // Remove only sites the kit explicitly says have no path.
 for(var site of town)if(!site.built&&/^No way/i.test(site.status||'')){
  push('demolish',{b:site.id});
  break;
 }

 // Keep the starting tool pool intact; no second geologist and no speculative scan of already-searched mountains.
 if(done('smith')>0&&Array.isArray(E.toolPlan))E.toolPlan.forEach(function(tp,k){
  var set=tp.tool==='pick'?2:1;
  if(tp.keep!==set)push('toolKeep',{k:k,set:set});
 });
 var geos=units.filter(function(u){return u.role==='geologist';});
 var unsearchedCount=typeof land.unsearched==='number'?land.unsearched:unsearched.length;
 var foodStarted=has('fisher')>0||has('waterhut')>0;
 if(done('house')>0&&has('guard')>0&&foodStarted&&unsearchedCount>0&&geos.length<1&&st('pick')>=1&&carriers>4&&idleC>0&&(P.geoRecruitAt||0)<=t&&(!ore('coal')||!ore('ironore'))){
  push('profession',{role:'geologist',d:1});
  P.geoRecruitAt=t+90;
 }
 var visited=Array.isArray(P.geoVisited)?P.geoVisited:[];
 P.geoLast=P.geoLast||{};
 function geoKey(p){return p.x+':'+p.y;}
 function mineable(p){
  var idx=p.y*(M.w||240)+p.x;
  if(M.grounds&&M.ter){var ground=M.grounds[M.ter[idx]];return !!(ground&&ground.mine);}
  return true;
 }
 if(!ore('coal')||!ore('ironore')){
  for(var g of geos){
   if(g.busy||g.moving)continue;
   var last=P.geoLast[g.id];
   if(last&&t-last.at<30)continue;
   var spot=null;
   for(var u of unsearched){
    var key=geoKey(u);
    if(visited.indexOf(key)>=0||!mineable(u))continue;
    var assigned=false;
    for(var other of geos)if(other.id!==g.id&&other.to&&dist(other.to,u)<=8)assigned=true;
    if(!assigned){spot=u;break;}
   }
   if(spot){
    push('sendUnit',{u:g.id,tx:spot.x,ty:spot.y});
    visited.push(geoKey(spot));
    if(visited.length>512)visited=visited.slice(-384);
    P.geoLast[g.id]={x:spot.x,y:spot.y,at:t};
   }
  }
 }
 P.geoVisited=visited;

 // One explorer, three deterministic waypoints, and no solo starting-soldier scouting.
 var explorers=units.filter(function(u){return u.role==='explorer';});
 var freshEnemy=enemyBuildings.some(function(b){return fresh(b,600);});
 if(!freshEnemy&&done('house')>0&&foodStarted&&t>180){
  if(!explorers.length&&carriers>=8&&idleC>=3&&st('plank')>2&&(P.exploreRecruitAt||0)<=t){
   push('profession',{role:'explorer',d:1});
   P.exploreRecruitAt=t+90;
  }else if(explorers.length){
   var scout=explorers[0];
   if(!scout.busy&&!scout.moving&&(P.exploreAt||0)<=t&&(P.exploreStage||0)<3){
    var stage=P.exploreStage||0,mw=M.w||240,mh=M.h||240;
    var tx=stage===0?Math.floor(mw/2):Math.round(mw-hx);
    var ty=stage===2?Math.round(hy+14):Math.round(hy);
    tx=Math.max(2,Math.min(mw-3,tx));
    var yReach=Math.max(0,mw/2-3-Math.abs(tx-mw/2));
    var minTy=Math.max(2,Math.ceil(mh/2-yReach)),maxTy=Math.min(mh-3,Math.floor(mh/2+yReach));
    ty=Math.max(minTy,Math.min(maxTy,ty));
    push('sendUnit',{u:scout.id,tx:tx,ty:ty});
    P.exploreStage=stage+1;
    P.exploreAt=t+150;
   }
  }
 }

 // Read current spot answers. Invalid cached locations do not keep the food strategy stuck.
 var incoming=E.spots||{},cached=P.spots||{};
 for(var sk in incoming)if(Object.prototype.hasOwnProperty.call(incoming,sk))cached[sk]=incoming[sk];
 function validSpots(type){
  var arr=Array.isArray(cached[type])?cached[type]:[];
  if(typeof canPlace!=='function')return arr;
  return arr.filter(function(p){return canPlace(type,p.x,p.y);});
 }
 var fisherOptions=validSpots('fisher');
 if(done('fisher')>0)P.foodMode='fish';
 else if(!has('fisher')&&Array.isArray(cached.fisher)&&(P.fisherCheckAt||0)<=t){
  P.fisherCheckAt=t+12;
  if(fisherOptions.length){P.foodMode='fish';P.fisherEmpty=0;}
  else P.fisherEmpty=(P.fisherEmpty||0)+1;
 }
 if(P.foodMode!=='bread'&&!has('fisher')&&(P.fisherEmpty||0)>=3)P.foodMode='bread';
 if(P.foodMode==='bread'&&!has('waterhut')&&fisherOptions.length)P.foodMode='fish';

 var hunterOptions=validSpots('hunter');
 if(P.foodMode==='bread'){
  if(done('hunter')>0)P.hunterMode='hunter';
  else if(done('butcher')>0)P.hunterMode='pig';
  else if(!P.hunterMode){
   if(!S.hunter)P.hunterMode='pig';
   else if(Array.isArray(cached.hunter)&&(P.hunterCheckAt||0)<=t){
    P.hunterCheckAt=t+12;
    if(hunterOptions.length)P.hunterMode='hunter';
    else{
     P.hunterEmpty=(P.hunterEmpty||0)+1;
     if(P.hunterEmpty>=3)P.hunterMode='pig';
    }
   }
  }else if(P.hunterMode==='hunter'&&!has('hunter')&&Array.isArray(cached.hunter)&&(P.hunterCheckAt||0)<=t&&!hunterOptions.length){
   P.hunterCheckAt=t+12;
   P.hunterEmpty=(P.hunterEmpty||0)+1;
   if(P.hunterEmpty>=3)P.hunterMode='pig';
  }
 }

 var peopleShort=carriers<8||idleC<3||(E.homeless||0)>0||tip('carriers')||tip('settlers')||tip('weapons');
 var population=E.population||0,beds=E.beds||0;
 var bedsTight=(E.homeless||0)>0||(beds>0&&population>=beds-8)||(carriers<=4&&beds>0&&population>=beds-15);
 var houseSite=town.some(function(b){return !b.built&&/^house/.test(b.type);});
 var homes=peopleShort&&bedsTight&&bedsComing<6&&!houseSite&&t>240;
 var workforceHealthy=carriers>=8&&idleC>=3&&!tip('carriers')&&!tip('settlers')&&!tip('weapons');

 var wants=[],want=wants;
 function add(type,max,plank,stone,ready){
  if(ready&&has(type)<max&&spare('plank',plank)&&spare('stone',stone)&&want.indexOf(type)<0)want.push(type);
 }

 // The first four workplaces are the only opening jobs: quarry, wood, saw, then a house before food or mining.
 add('quarry',1,2,3,true);
 add('wood',1,2,2,done('quarry')>0);
 add('saw',1,3,4,done('quarry')>0&&done('wood')>0);
 add('house',1,3,3,done('saw')>0);

 // Food comes before mines. Prefer one fisher; if no fisher spot exists, use bread plus meat.
 if(P.foodMode!=='bread')add('fisher',1,3,2,done('house')>0);
 if(P.foodMode==='bread'){
  add('waterhut',1,3,4,done('house')>0);
  add('farm',1,6,6,done('waterhut')>0);
  add('mill',1,3,3,done('farm')>0);
  add('bakery',1,4,5,done('mill')>0);
  if(P.hunterMode!=='pig')add('hunter',1,3,2,S.hunter&&done('house')>0);
  if(P.hunterMode==='pig')add('pigfarm',1,6,6,done('farm')>0&&done('waterhut')>0);
  if(P.hunterMode==='pig')add('butcher',1,4,4,done('pigfarm')>0);
 }

 var foodBuilding=has('fisher')>0||has('waterhut')>0;
 add('guard',1,2,3,done('house')>0&&foodBuilding);
 add('forest',1,3,1,done('house')>0&&status('wood','no grown trees')&&!status('forest','no free ground'));
 if(homes)add('house2',3,5,6,done('house')>0);
 var border=buildings.filter(function(b){return b.type!=='hq'&&military(b);});
 function requiredGarrison(b){return b.type==='castle'?3:b.type==='tower'?2:1;}
 var allStaffed=border.every(function(b){return b.built&&Array.isArray(b.troops)&&b.troops.length>=requiredGarrison(b);});
 add('guard',2,2,3,done('guard')>0&&allStaffed&&workforceHealthy&&(t>600||tip('land')||tip('ore')));
 if(P.foodMode==='fish'){
  var coalFoodReady=done('fisher')>0,ironFoodReady=done('fisher')>0;
 }else{
  var coalFoodReady=done('bakery')>0,ironFoodReady=P.hunterMode==='hunter'?done('hunter')>0:done('butcher')>0;
 }
 add('coalmine',1,4,1,ore('coal')&&coalFoodReady);
 add('ironmine',1,4,1,ore('ironore')&&ironFoodReady);
 add('coalmine',2,4,1,ore('coal')&&coalFoodReady&&workforceHealthy&&(status('coalmine','deposit worn out')||status('coalmine','deposit thinning'))&&st('coal')<8);
 add('ironmine',2,4,1,ore('ironore')&&ironFoodReady&&workforceHealthy&&(status('ironmine','deposit worn out')||status('ironmine','deposit thinning'))&&st('ironore')<8);
 add('quarry',2,2,3,workforceHealthy&&status('quarry','no stone in range')&&st('stone')<8);
 add('smelter',1,4,6,done('coalmine')>0&&done('ironmine')>0&&st('coal')>=2&&st('ironore')>=2);
 add('smith',1,3,5,done('smelter')>0&&st('iron')>=1&&st('coal')>=2);
 add('weaponsmith',1,5,7,done('smith')>0&&st('iron')>=2&&st('coal')>=2);
 add('barracks',1,4,5,done('weaponsmith')>0);

 // Only permanent swordsmen stay in posts. No extra fighter or archer settings.
 for(var gb of town)if(gb.built&&(gb.type==='guard'||gb.type==='tower'||gb.type==='castle')){
  if((gb.fighters||0)!==0)push('fighters',{b:gb.id,set:0});
  if((gb.archers||0)!==0)push('archers',{b:gb.id,set:0});
 }

 // One tower only after the field army is established; no castle chain.
 add('tower',1,5,5,done('barracks')>0&&view.soldiers.length>=24&&allStaffed&&workforceHealthy&&t>1200);

 // Set a sustainable army first, then expand only after it has actually formed.
 var A=E.army||{},armyTargets=A.target||{};
 if(done('barracks')>0){
  if(!P.matureArmy&&view.soldiers.length>=18&&done('smelter')>0&&carriers>=6&&idleC>=2)P.matureArmy=true;
  var desired=P.matureArmy?{sword:18,spear:10,bow:8}:{sword:12,spear:6,bow:4};
  for(var kind of ['sword','spear','bow'])if(armyTargets[kind]!==desired[kind])push('armyTarget',{kind:kind,set:desired[kind]});
 }

 // Ask for only the next six required site types; spot results are cached but every placement is rechecked.
 var askList=want.slice(0,6);
 if(askList.length&&(P.askAt||0)<=t){push('ask',{spots:askList});P.askAt=t+12;}
 var simple={house:1,house2:1,saw:1,smelter:1,smith:1,weaponsmith:1,barracks:1,farm:1,mill:1,bakery:1,pigfarm:1,butcher:1};
 function findSpot(type){
  var arr=validSpots(type);
  for(var p of arr){
   if(P.rejected&&P.rejected.until>t&&P.rejected.type===type&&p.x===P.rejected.x&&p.y===P.rejected.y)continue;
   return p;
  }
  if(simple[type]&&typeof canPlace==='function'){
   for(var radius=0;radius<=16;radius+=2)for(var dx=-radius;dx<=radius;dx+=2)for(var dy=-radius;dy<=radius;dy+=2){
    if(Math.abs(dx)+Math.abs(dy)!==radius)continue;
    var x=Math.floor(hx)+dx,y=Math.floor(hy)+dy;
    if(canPlace(type,x,y))return {x:x,y:y};
   }
  }
  return null;
 }
 var maxSites=t<360?2:3;
 if(homes)maxSites++;
 if(sites<maxSites){
  for(var type of wants){
   var spot=findSpot(type);
   if(!spot)continue;
   push('place',{type:type,x:spot.x,y:spot.y});
   cached[type]=[];
   break;
  }
 }
 for(var pr of (view.refused||[]))if(pr.order==='place'&&pr.args)P.rejected={type:pr.args.type,x:pr.args.x,y:pr.args.y,until:t+60};
 P.spots=cached;

 if(t-(P.noteAt||0)>=900){
  push('note',{text:'v257 supply-first: food '+(P.foodMode||'checking')+', posts '+border.length+', mines '+has('coalmine')+'/'+has('ironmine')+', barracks '+has('barracks')+', soldiers '+soldiers.length+', carriers '+carriers+', idle '+idleC+'.'});
  P.noteAt=t;
 }
 return out.slice(0,50);
}