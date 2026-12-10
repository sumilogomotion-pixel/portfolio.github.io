(() => {
"use strict";
const TTLS=24*60*60*1000;
const config=window.WINTER_DOORS;
const byId=id=>document.getElementById(id);
const art=byId("art"), title=byId("screen-title"), controls=byId("controls"),
copy=byId("screen-copy"), notice=byId("notice");
const pct=(n,max)=> (n/max*100).toFixed(5)+"%";
const en={42:"December 10. Open today’s drawing.",44:"December 10. Nue.",45:"Nue wallpaper.",46:"Nue. Download ended.",47:"Winter Doors. December 10.",48:"List of Works.",
  1:"Advent calendar. December 3. The wallpaper will be available for only 24 hours after it’s released.",
  2:"Past Works. Even after the wallpaper distribution ends, the images will remain here.",
  3:"December 1. Karakasa-kozo. The wallpaper distribution has ended.",
  4:"December 2. Neko-mata. The wallpaper distribution has ended.",
  5:"December 3. Onsen, hot springs. Today, Kutankutan and Tankutan are taking a hot spring bath together. Wallpaper available until 12:30 p.m. on December 4, Japan time.",
  6:"December 3. Onsen wallpaper preview. The clock is not part of the wallpaper. Available until 12:30 p.m. on December 4, Japan time.",
  7:"Advent calendar. December 3. The wallpaper distribution has ended.",
  8:"Past Works. Even after the wallpaper distribution ends, the images will remain here.",
  9:"December 3. Onsen, hot springs. Today, Kutankutan and Tankutan are taking a hot spring bath together. The wallpaper distribution has ended.",
  11:"December 4. Winter Doors. Open today’s drawing.",
  12:"Past works and today’s wallpaper.",
  13:"December 4. Keeping Warm. Wallpaper available until 12:30 p.m. JST on December 5.",
  14:"Keeping Warm wallpaper. Clock is a preview only.",
  15:"December 4. Keeping Warm. Download has ended.",
  16:"December 4. Keeping Warm. Download has ended.",
  17:"Past works. The December 4 wallpaper is no longer available.",
  18:"December 5. Open today’s drawing.",
  19:"List of Works.",
  20:"December 5. Ōmukade, a giant centipede from Japanese folklore.",
  21:"Ōmukade wallpaper. Clock is a preview only.",
  22:"December 5. Ōmukade. Download has ended.",
  23:"December 5. Winter Doors.",
  24:"List of Works. Download has ended.",
  25:"December 6. Open today’s drawing.",
  26:"List of Works. Kiritanpo and five past drawings.",
  27:"December 6. Kiritanpo. Rice skewers by the hearth.",
  28:"Kiritanpo wallpaper. Clock not included.",
  29:"December 6. Kiritanpo. Download ended.",
  30:"December 6. Winter Doors.",
  31:"List of Works. Download ended.",
  32:"December 7. Open today’s drawing.",
  33:"List of works. Protect and six past drawings.",
  34:"December 7. Protect.",
  35:"Protect wallpaper. Clock not included.",
  36:"December 7. Protect. Download ended.",
  37:"December 7. Winter Doors.",
  38:"List of Works. Download ended.",
  39:"December 8. Open today’s drawing.",40:"Yuki-onna and seven past drawings.",41:"December 8. Yuki-onna.",42:"Yuki-onna wallpaper. Clock not included.",43:"Yuki-onna. Download ended.",44:"December 8. Winter Doors.",45:"List of Works. Download ended.",
  46:"December 9. Open today’s drawing.",47:"Nine works.",48:"December 9. An Unexpected Meeting.",49:"An Unexpected Meeting. Wallpaper preview.",50:"December 9. Download ended.",51:"December 9. Winter Doors.",52:"Nine works. Download ended.",
  10:"This door isn’t open yet. You can view the currently available works in the list."
};
function now(){return config.previewTimestamp ? Date.parse(config.previewTimestamp):Date.now();}
function state(day,time){
  const item=config.artwork[day];
  if(!item) return "future";
  if(item.archived) return "ended";
  const start=Date.parse(item.startsAt);
  if(!Number.isFinite(start)||time<start) return "future";
  return time<start+TTLS?"active":"ended";
}
function entrance(time){
  const current=config.frontDay;
  if(state(current,time)!=="future") return current;
  return Object.keys(config.artwork).sort().reverse().find(day=>state(day,time)!=="future");
}
function locationRoute(raw){
  const hash=raw.replace(/^#/,"").toLowerCase();
  if(!hash||hash==="home"||hash==="tree"||hash==="door") return {page:"home"};
  if(hash==="list"||hash==="archive"||hash==="works") return {page:"list"};
  if(hash==="day") return {page:"day",day:"01"};
  if(/^wallpaper(?:0[1-9]|1[0-9]|2[0-4])?$/.test(hash)) return {page:"save",day:hash.slice(9)||"01"};
  const m=hash.match(/^(day|save)(0[1-9]|1[0-9]|2[0-4])$/);
  return m?{page:m[1],day:m[2]}:{page:"unknown"};
}
function makeView(route,time){
  const front=entrance(time), isFrontActive=state(front,time)==="active";
  if(route.page==="home"){
    const active=state(front,time)==="active";
    return {board:front==="10"?(active?42:47):front==="09"?(active?46:51):front==="08"?(active?39:44):front==="07"?(active?32:37):front==="06"?(active?25:30):front==="05"?(active?18:23):front==="04"?(active?11:16):(active?1:7),title:"冬のトビラ",page:"home",front};
  }
  if(route.page==="list") return {board:front==="10"?(config.artwork["10"].endpoint?(isFrontActive?43:48):49):front==="09"?(isFrontActive?47:52):front==="08"?(isFrontActive?40:45):front==="07"?(isFrontActive?33:38):front==="06"?(isFrontActive?26:31):front==="05"?(isFrontActive?19:24):front==="04"?(state("04",time)==="active"?12:17):(state(front,time)==="active"?2:8),title:"Past Works",page:"list"};
  const entry=config.artwork[route.day], status=state(route.day,time);
  if(!entry||status==="future") return {board:10,title:"This door isn’t open yet",page:"unknown"};
  if(route.page==="save"&&status==="active"&&entry.saveBoard) return {board:entry.saveBoard,title:entry.title+" wallpaper",page:"save",day:route.day,entry,status};
  return {board:status==="active"&&entry.activeBoard?entry.activeBoard:entry.endedBoard,title:entry.title,page:"day",day:route.day,entry,status};
}
function link(label,href,x,y,w,h,extra){
  const node=document.createElement(href?"a":"button");
  node.className="hot";
  if(href) node.setAttribute("href",href);
  else node.type="button";
  node.setAttribute("aria-label",label);
  Object.assign(node.style,{left:pct(x,390),top:pct(y,800),width:pct(w,390),height:pct(h,800)});
  if(extra) extra(node);
  controls.append(node);
  return node;
}
function flash(message){
  notice.textContent=message;
  notice.hidden=false;
  clearTimeout(flash.timer);
  flash.timer=setTimeout(()=>{notice.hidden=true;},5500);
}
function endpoint(raw) {
  if(!raw) return null;
  try {
    const u=new URL(raw,location.href);
    if(!["https:","http:"].includes(u.protocol)) return null;
    return u.href;
  }catch{return null;}
}
function download(view,x,y,w,h){
  const url=endpoint(view.entry.endpoint);
  const a=link("Download phone wallpaper",url,x,y,w,h);
  a.addEventListener("click",event=>{
    if(state(view.day,now())!=="active"){event.preventDefault();render();return;}
    if(!url){event.preventDefault();flash("Downloads are disabled in this preview.");}
  });
}
let prior="", tick;
function render(focus=false){
  const time=now(), view=makeView(locationRoute(location.hash),time);
  const key=view.board+"/"+view.day+"/"+location.hash;
  clearTimeout(tick);
  const bounds=Object.values(config.artwork).flatMap(item=>{
    const t=Date.parse(item.startsAt);return Number.isFinite(t)?[t,t+TTLS]:[];
  }).filter(t=>t>time).sort((a,b)=>a-b);
  if(bounds.length&&!config.previewTimestamp) tick=setTimeout(()=>render(),Math.min(Math.max(bounds[0]-time+25,25),2147483000));
  if(key===prior) return;
  prior=key;
  art.src=(view.day==="10"||view.front==="10"||[43,48,49].includes(view.board)&&view.page==="list"?"artboards/":"../09/artboards/")+"board-"+String(view.board).padStart(2,"0")+".jpg";
  title.textContent=view.title;
  document.title=view.title+" | 冬のトビラ・天々堂";
  copy.lang="en";
  copy.textContent=en[view.board];
  controls.replaceChildren();
  notice.hidden=true;
  if(view.entry && ([44,45].includes(view.board) ? !!view.entry.endpoint : [5,6,13,14,20,21,27,28,34,35,41,42,48,49].includes(view.board))){
    const endsAt=Date.parse(view.entry.startsAt)+TTLS;
    if(Number.isFinite(endsAt)){
      const expiration=document.createElement("p");
      expiration.className="event-deadline";
      expiration.lang="en";
      const date=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Tokyo",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",hour12:true}).format(endsAt);
      expiration.textContent="Until "+date+" JST";
      const y=(view.board===44||[5,13,20,27,34,41,48].includes(view.board))?557:335;
      Object.assign(expiration.style,{left:pct(15,390),top:pct(y,800),width:pct(185,390),height:pct(23,800)});
      controls.append(expiration);
    }
  }
  if(view.page!=="home") link("Home","#home",12,5,116,46,node=>node.classList.add("home-link"));
  if(view.board!==10) link("List of Works","#list",279,5,100,46);
  if(view.page==="home"){
    link([1,11,18,25,32,39,46,42].includes(view.board)?"Open Today's Drawing / Open today’s drawing":(view.front==="10"?"View the December 10 drawing":view.front==="09"?"View the December 9 drawing":view.front==="08"?"View the December 8 drawing":view.front==="07"?"View the December 7 drawing":view.front==="06"?"View the December 6 drawing":view.front==="05"?"View the December 5 drawing":view.front==="04"?"View the December 4 drawing":"View the December 3 drawing"),"#day"+view.front,30,555,281,45);
  }else if(view.page==="list"){
    ([43,48,49].includes(view.board)?Array.from({length:10},(_,i)=>[String(10-i).padStart(2,"0"),186+i*59]):view.board>=47?["09","08","07","06","05","04","03","02","01"].map((d,i)=>[d,186+67*i]):view.board>=40?["08","07","06","05","04","03","02","01"].map((d,i)=>[d,186+73.5*i]):view.board>=32?[["07",186],["06",270],["05",354],["04",438],["03",522],["02",606],["01",690]]:view.board>=25?[["06",186],["05",270],["04",354],["03",438],["02",522],["01",606]]:view.board>=18?[["05",186],["04",270],["03",354],["02",438],["01",522]]:view.board>=11?[["04",186],["03",270],["02",354],["01",438]]:[["03",186],["02",270],["01",354]]).forEach(([day,y])=>{
      const availability=state(day,time);
      if(availability!=="future") link(config.artwork[day].title+": "+(availability==="active"?"Wallpaper available":"Download ended"),"#day"+day,13,y,365,view.board>=47?67:view.board>=40?73:83);
      else if(day===config.frontDay){
        const cover=document.createElement("p");
        cover.className="unreleased-row";
        cover.lang="en";
        cover.textContent="December 3 · Not open yet";
        Object.assign(cover.style,{top:pct(y+2,800),left:pct(18,390),width:pct(355,390),height:pct(81,800)});
        controls.append(cover);
      }
    });
  }else if(view.page==="day"){
    link("Back to the Works","#list",13,62,137,43);
    if(view.day==="10"&&!view.entry.endpoint){const pending=document.createElement("p");pending.className="download-pending";pending.textContent="Wallpaper download will open soon.";controls.append(pending);} else if(view.status==="active"&&view.entry.activeBoard){
      download(view,18,503,354,48);
      if(view.entry.saveBoard) link("Preview wallpaper","#save"+view.day,18,625,180,34,node=>{
        node.classList.add("preview-link"); node.lang="en"; node.textContent="Preview wallpaper";
      });
    }
  }else if(view.page==="save"){
    link("Back to the Work","#day"+view.day,13,62,137,43);
    download(view,13,281,150,55);
  }else{
    link("List of Worksへ","#list",12,211,104,40);
  }
  if(focus){window.scrollTo({top:0,behavior:"instant"});title.focus({preventScroll:true});}
}
window.addEventListener("hashchange",()=>render(true));
document.addEventListener("visibilitychange",()=>{if(!document.hidden)render();});
render();
})();
