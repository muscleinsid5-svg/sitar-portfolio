const src={"clips": [{"id": "LaPO4Qz5X3U", "title": "Roblox Rivals: Trolling My Best Friend", "img": "assets/cover-0.jpg", "kind": "Gaming / Roblox", "stats": [3336999, 31414]}, {"id": "lsHbGTRwHfs", "title": "LankyBox’s Mom Reacts to Every LankyBox Song", "img": "assets/cover-1.webp", "kind": "Reaction / music", "stats": [6787150, 68790]}, {"id": "tXkzv5gUBTY", "title": "Poppy Playtime: Chapter 5", "img": "assets/cover-2.webp", "kind": "Long-form gameplay", "stats": [9253937, 68849]}, {"id": "F2M3n4WXtFY", "title": "I Filled My Best Friend’s Room With Milk", "img": "assets/cover-3.jpg", "kind": "IRL prank", "stats": [5124736, 51308]}, {"id": "YSsN5hyyMII", "title": "We Tried Working as Criminal Sketch Artists", "img": "assets/cover-4.webp", "kind": "Comedy / gameplay", "stats": [10405040, 12038]}, {"id": "uModN3Wf81I", "title": "Manny’s: Creepy Fast-Food Place", "img": "assets/cover-5.webp", "kind": "Horror gameplay", "stats": [3535926, 24207]}, {"id": "MR4ZpSevhYw", "title": "My Singing Monsters: Epic Gold Wubbox", "img": "assets/cover-6.jpg", "kind": "Reaction / music", "stats": [4815014, 34138]}, {"id": "iAomMmnKxKQ", "title": "Poppy Playtime 4 Happy Meals", "img": "assets/cover-7.jpg", "kind": "Unboxing / entertainment", "stats": [6691686, 141989]}, {"id": "cgvlURhg2Yw", "title": "LankyBox Toy Review", "img": "assets/cover-8.jpg", "kind": "Unboxing", "stats": [3502599, 9479]}, {"id": "c_R_wl6HNyM", "title": "Escape Tsunami for Brainrots", "img": "assets/cover-9.webp", "kind": "Gaming / Roblox", "stats": [3317380, 28923]}, {"id": "MBDplPdRUuk", "title": "LankyBox Shorts Reel", "img": "assets/cover-10.webp"}, {"id": "baK4qZLDLYA", "title": "AI Animation Reel", "img": "assets/cover-11.webp"}, {"id": "pQeA-Ohxsxs", "title": "AI VFX Reel", "img": "assets/cover-12.webp"}, {"id": "o9_QGPX0FvI", "title": "2D Motion Design Reel", "img": "assets/cover-13.webp"}, {"id": "avPbv7YLdW0", "title": "Taskflow · App Ad", "img": "assets/cover-14.webp"}, {"id": "QDuIdS7rs7A", "title": "Could a Portal Gun Exist?", "img": "assets/cover-15.jpg", "kind": "Portal 2", "stats": [860005, 33572]}, {"id": "lwP2pKDMM7Y", "title": "Your Life Is Simulated", "img": "assets/cover-16.jpg", "kind": "The Matrix", "stats": [578924, 16289]}, {"id": "j1DA60Wu_iQ", "title": "How Do Headcrabs Control the Mind?", "img": "assets/cover-17.jpg", "kind": "Half-Life", "stats": [431580, 23339]}, {"id": "LmoNzV7TEzU", "title": "Auren Eau de Parfum", "kind": "Product film", "img": "assets/cover-18.webp"}, {"id": "9Tc9H5zYLko", "title": "Auren · UGC", "kind": "Vertical / UGC", "img": "assets/cover-19.webp"}, {"id": "wS-UurrLpgw", "title": "Flamingo · Cleetus", "img": "assets/cover-20.webp"}, {"id": "kue6E20Ec3g", "title": "VanossGaming · From Noob to Pro", "img": "assets/cover-21.webp"}, {"id": "jEfOCGfOsJs", "title": "Auren · Product Reel", "img": "assets/cover-22.webp"}, {"id": "t_kGgDo1ZsY", "title": "Cosmos Elementary · Episode Trailer", "img": "assets/cover-23.webp"}], "award": "assets/award.webp", "cv": "assets/Sitarskiy.pdf", "photo": "assets/photo.webp", "about": "assets/about.webp", "logos": ["assets/logo-0.webp", "assets/logo-1.webp", "assets/logo-2.webp", "assets/logo-3.webp", "assets/logo-4.webp", "assets/logo-5.webp", "assets/logo-6.webp"], "turn": "assets/turn.webp"};
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)),clamp=x=>Math.min(1,Math.max(0,x)),lerp=(a,b,t)=>a+(b-a)*t;
const base=document.createElement('canvas');base.width=640;base.height=360;
const g=base.getContext('2d'),ink='#0c162a',shade='#102348',peach='#ff9167',ice='#8db8ff';
let seed=677;const rand=n=>{seed=seed*16807%2147483647;return Math.floor(n*seed/2147483647)};
function r(x,y,w,h,c,k=g){k.fillStyle=c;k.fillRect(Math.round(x),Math.round(y),w,h)}
function grad(x,y,w,h,colors,dir=0){let a=g.createLinearGradient(x,y,x+w*dir,y+h*(1-dir));colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));r(x,y,w,h,a)}
function wire(a,b,c,d,h,col){for(let i=a;i<b;i++){let t=(i-a)/(b-a);r(i,lerp(c,d,t)+4*h*t*(1-t),1,1,col)}}
grad(0,0,640,230,['#10112d','#154da5','#468aea','#e8432f','#ffc48c']);
let halo=g.createRadialGradient(451,166,30,451,166,160);halo.addColorStop(0,'#ffb457c9');halo.addColorStop(1,'#ff603900');r(0,0,640,230,halo);
for(let i=0;i<215;i++){let x=rand(640),y=rand(122);r(x,y,1,1,'#fef4e2ad');if(i%21===0){r(x-1,y,3,1,'#fff8');r(x,y-2,1,5,'#fff9')}}
for(let y=-48;y<49;y++){let w=Math.round(Math.sqrt(2304-y*y));if(y<10||y%7!==1&&y%7!==2)r(451-w,158+y,w*2,1,y<0?'#fff4c7':'#ffdf95')}
for(let i=0;i<35;i++){let x=rand(650),y=55+rand(110);for(let j=0;j<6;j++){let w=rand(49)+6;r(x+rand(42),y+rand(7),w,rand(3)+1,y<110?'#a568995c':'#ffaf8e85')}}
for(let layer=0;layer<3;layer++){
 let col=['#805082','#513c76','#302957'][layer],jit=0
 for(let x=0;x<640;x++){jit=jit*.93+(rand(3)-1);let y=188+layer*12-12*Math.sin(x/26+layer)-9*Math.sin(x/14)+jit;r(x,y,1,240-y,col)}
}
const lights=[];
for(let j=0;j<2;j++)for(let x=0;x<640;){let w=6+rand(19),h=10+rand(37)+(x>510||x<370?rand(51):0),y=235+j*9-h,col=j?'#211e40':'#44315a'
 r(x,y,w,h,col);r(x+1,y-2,w-4,2,col);r(x,y,2,h,'#f0867640');if(rand(3)===1){r(x+4,y-11,1,12,col);lights.push([x+4,y-12])}
 for(let a=x+3;a<x+w-2;a+=4)for(let b=y+4;b<y+h-2;b+=5)if(rand(4)<2)r(a,b,2,rand(2)+1,[peach,'#ffd792','#9ca1ff','#64538f'][rand(4)])
 x+=w+rand(3)}
grad(0,241,640,83,['#494272','#15152d']);
for(let i=0;i<470;i++)r(rand(640),241+rand(56),2+rand(13),1,['#f37b7144','#6963ad66','#1d2041'][rand(3)]);
for(let x of [310,577,620]){r(x,0,5,287,ink);r(x+5,0,1,280,'#e6918b55')}
r(303,38,343,4,ink);r(580,0,60,320,'#0a092165');for(let i=0;i<3;i++)wire(315,580,36+5*i,15,50-i*14,'#271a40');
r(0,280,640,80,ink);r(0,278,640,2,'#d27970');grad(300,280,340,32,['#5b3050','#27182d','#0c162a'])
// Studio desk, speakers and display
function box(x,y,w,h){r(x,y,w,h,ink);r(x,y,w,1,'#da7f81');r(x,y,1,h,'#755078');r(x+2,y+2,w-4,h-5,shade)}
function disc(x,y,rad,c){for(let j=-rad;j<=rad;j++){const w=Math.round(Math.sqrt(rad*rad-j*j));r(x-w,y+j,2*w+1,1,c)}}
for(const x of [366,509]){box(x,237,22,48);disc(x+11,271,9,ink);disc(x+11,271,6,'#43385a');disc(x+11,271,4,ink);disc(x+11,248,5,ink);disc(x+11,248,2,'#634458');r(x+17,255,1,1,peach)}
box(440,256,16,27);r(423,282,50,3,ink);box(390,196,117,75);r(394,200,109,65,'#111326');r(395,201,107,2,'#514365')
grad(432,205,62,30,['#39356a','#c36685',peach]);disc(468,219,7,'#ffe5b7')
for(let x=432;x<494;x+=2)r(x,232-rand(4),2,4,'#352548')
for(let i=0;i<4;i++){r(398+i%2*16,206+Math.floor(i/2)*12,14,9,['#875482','#404878','#945573','#6467a6'][i])}
r(397,237,104,1,'#565274');
for(let j=0;j<4;j++){for(let x=402;x<496;){let w=Math.min(499-x,4+rand(24));r(x,241+j*5,w,4,[['#9668cc','#da81c7'],['#648bee','#93c6ff'],['#6ce4c1','#499fa1'],['#69b3b3','#4eb592']][j][rand(2)]);x+=w+1+rand(2)}}
for(let i=0;i<4;i++)r(397,241+i*5,3,3,'#545185');
for(let i=0;i<5;i++)r(414-i*2,290+i*2,68+i*3,2,ink)
for(let i=0;i<4;i++)for(let j=0;j<16;j++)r(416+j*4-i,291+2*i,3,1,i===0?'#97627d':'#64588f')
r(493,292,11,7,ink);r(495,291,7,1,'#b9676e')
box(539,268,16,20);r(554,272,6,10,ink);r(555,274,3,5,'#65425a');r(540,269,14,2,peach);r(541,273,2,11,'#79415b')
// Plants silhouetted against the window
for(let j=0;j<22;j++){let x=590+rand(12),y=266,dx=(rand(75)-48)/100,dy=37+rand(55);for(let a=0;a<dy;a++){let w=Math.floor(Math.sin(a/dy*Math.PI)*4);r(x+dx*a*1.65-w,y-a,w*2+1,1,['#151430','#231c40','#30234e'][j%3])}}
box(574,253,40,36);r(570,251,48,6,ink);r(570,251,48,2,'#bb6879')
for(let x of [302,566]){r(x,309,13,51,ink);r(x,310,2,50,'#352040')}
r(0,306,640,3,'#58304b');r(0,309,640,5,'#161123')

const clips=src.clips,dialog=$('dialog'),mq=matchMedia('(prefers-reduced-motion: reduce)');
const slugs=['lankybox','motion','shorts','ai','sitar','showreel'],local=location.protocol==='file:'||['127.0.0.1','localhost'].includes(location.hostname);
const isTall=i=>[10,11,12,13,14,19,22,23].includes(i);
let syncing=false;
function routeTo(i){
 if(syncing)return;
 const path=local?'#/'+slugs[i]:'/'+slugs[i];
 if((local?location.hash:location.pathname)!==path)history.pushState({casePage:true},'',path)
}
function unroute(){
 if(slugs.includes(currentRoute())){
 if(history.state?.casePage)history.back();else {history.replaceState(null,'',local?'#portfolio':'/#portfolio');land.scrollIntoView({behavior:'instant'})}
 }
}
function currentRoute(){return local?location.hash.slice(2):location.pathname.slice(1).replace(/\/$/,'')}

const projects=[["LankyBox", "YouTube / Long-form", "In four years at LankyBox, I became lead editor and pitched two new formats. During that time, the channel grew from 20M to 40M subscribers", "wide", [7, 0, 2, 4, 3, 1, 5, 6, 8, 9], ["How I edited the episodes", "With daily uploads, I usually had one day to edit a 20–25 minute episode. I checked the team’s notes for moments that had to stay and picked the strongest scenes when we needed a shorter cut", "I synced camera angles for unboxings and Guess the Price, and matched OBS recordings to the original videos for reactions. I handled graphics, sound design and the final checks"]], ["Motion Design", "Animation / Personal concepts", "Animated scenes for YouTube, from merch reveals to short story sequences featuring channel characters", "duo", [20, 21], ["How I built the scenes", "I storyboarded the key poses and worked out how long each needed to read. Every beat in the Cleetus scene builds to one punchline. In the heist, each prop appears just as it becomes relevant to the plan"]], ["Reels / TikToks", "Vertical / Social", "I edit Reels, TikToks and Shorts for creators who speak to camera or record voiceovers. I also turn moments from longer videos into standalone stories", "short", [10, 13, 14, 23], ["How I edit for vertical screens", "For talking-head clips, I build the cut around the speaker’s delivery. For voiceovers, I match visuals to each phrase. When I turn a longer episode into a short, I keep enough context for a new viewer to follow the idea from the first few seconds"]], ["AI Work", "AI / Ads & visual effects", "I use AI for product ads, UGC-style videos and visual effects, including shots that would be difficult or expensive to film", "ugc", [18, 19, 22, 11, 12], ["How I put a shot together", "For an ad, I start with how the product should look on screen. For VFX, I use the original footage as my reference. I match lighting, perspective and motion, then check how the shot plays alongside the surrounding footage"]], ["SITAR", "Personal / Science & games", "This is where I got my start on YouTube. I explored science through video games and earned a Silver Play Button. The channel peaked at 137K subs", "own", [15, 16, 17], ["How I structured an episode", "I’d open with a game mechanic that caught my attention, break down how it worked, then return to the same shot so viewers could spot where the science ended and the fiction began"]]];
const notes={"7": "There was no shot-by-shot VFX brief. I came up with ways to bring the props to life and added 3D characters to the scene so viewers could see exactly what the host was reacting to", "0": "There are two sides to every joke here. I used music and visual cues to play up the prankster’s delight, then cut to his friend slowly losing patience", "2": "Seven hours of footage, one day to edit. I cut and checked the full playthrough in time for it to go live on launch day. It went on to reach over 9 million views", "4": "My most-viewed LankyBox edit, with over 10 million views. The drawings and the hosts’ reactions carried the jokes. I gave viewers a beat to take in each sketch before cutting to the reaction", "3": "The brief was to introduce new merch through a prank. I cut footage from several locations into one story, from the setup to the friend’s reaction, and worked with the VFX artist who created the pool of milk", "1": "When Mom talks over a song, you need to hear both the joke and the lyric that prompted it. I balanced her voice against the music and timed each reaction to the track", "5": "For the intro, I recreated a location from the game and composited the hosts into it using green-screen footage. During gameplay, I left quiet stretches between scares so the tension could build again", "6": "With a whole orchestra of monsters on screen, it’s easy to lose track of who’s singing. I cut to the music and used quick punch-ins and graphics to pick out each soloist", "8": "One of the unboxings I pitched. Two cameras, one table. I picked the strongest reactions across takes, cut between faces and close-ups of the toys, and tracked graphics to the objects as they moved", "9": "Each stage of the prank got its own soundtrack. I switched music as the teasing turned into an outburst and gave selected shots a hidden-camera look", "15": "How much power would the portal gun from Portal 2 need? Could a black hole supply it?", "16": "I use familiar scenes from The Matrix to explore the idea that our world might be a simulation", "17": "I compare the headcrabs in Half-Life with real parasites that change their hosts’ behavior", "18": "What would a luxury fragrance campaign look like without a studio shoot? I used soft lighting and controlled camera moves to give the product the look of a live-action perfume commercial", "19": "", "22": "", "20": "A merch integration concept for Flamingo. I built the reveal around Cleetus’s personality and sense of humor so it would feel like part of a regular episode", "21": "The team keeps failing until one character shows up with a plan. I designed this insert to run under the host’s narration, showing what went wrong and how the team plans to pull it off as the host explains the rules", "10": "Highlights from six months of editing YouTube Shorts for LankyBox. I cut between the setup and the hosts’ reactions, using sound and graphics to make each joke land on a phone screen", "11": "Ten animations, ten different styles. We can develop a look for your channel and use it for cartoon sequences, custom B-roll or a visual explanation that moves the story forward", "12": "A missing camera angle, a new background or a character in a live-action shot. I use AI and compositing to build those elements into footage you already have", "13": "A number is easier to grasp when you see it grow. I animate text, charts and illustrations in time with your voice so viewers can follow the idea, even on a small screen", "14": "A silent ad for a productivity app. The animation walks viewers through the interface, showing how Taskflow helps organize tasks without relying on narration", "23": "A short trailer for the English-language science channel. I cut the opening to give viewers a glimpse of the episode before the full explanation begins"};
const intros=["During my four years at LankyBox, the channel grew from about 20M to 40M subscribers. I worked my way up to lead editor and averaged four long-form edits a week. At a time when nearly every upload was gameplay, I pitched two live-action formats, Guess the Price and Unboxing, and edited the first episodes of both</p><p class=\"context\">A typical gameplay upload got around 500,000 views at the time. Many episodes of the new formats drew 2–3 million views", "Personal concepts inspired by Flamingo and VanossGaming. I created both sequences from scratch in After Effects", "I shape the opening seconds, time captions and animation to the delivery, and give jokes room to land", "I developed both Auren videos as part of a commissioned concept, handling everything from the initial idea to the final edit. The animation and VFX studies that follow are personal experiments", "An archive of my Russian-language episodes from 2017 to 2022. I no longer publish on this channel"];
const num=v=>v.toLocaleString('en-US'),fmt=i=>i.stats?'<div class="stats"><span><b>'+num(i.stats[0])+'</b> views</span><span><i class="heart" aria-hidden="true">♥</i> '+num(i.stats[1])+' likes</span></div>' : '';
const watch=i=>'https://www.youtube.com/watch?v='+i.id,img=(s,alt='')=>'<img loading="lazy" decoding="async" src="'+s+'" alt="'+alt+'">';

function thumb(i){
 let shape=i===18?'cinema':isTall(i)?'vertical':'horizontal';
 return '<span class="cover '+shape+'">'+img(clips[i].img,clips[i].title)+'<span class="glint"></span><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17"><path fill="currentColor" d="M6 3.7Q6 2 7.7 3L21 11Q22.4 12 21 13L7.7 21Q6 22 6 20.3Z"/></svg><span>Play</span></span></span>'
}
projects.forEach(([name,tag,desc,kind,ids],n)=>{
 const el=document.createElement('article'),c=clips[ids[0]];
 el.className='project';el.style.setProperty('--n',n);
 const art=[[7],[20,21],[10,13],[18,19],[15]][n].map(id=>{
   const markup=thumb(id);
   return markup.slice(0,-7).replace('<span class="cover ','<button type="button" aria-haspopup="dialog" aria-label="View '+clips[id].title+'" data-clip="'+id+'" class="cover ')+'</button>';

 }).join('');
 el.innerHTML='<div class="copy"><div class="label">0'+(n+1)+' &nbsp;/&nbsp; '+tag+'</div><h3>'+name+'</h3><p>'+desc.replace('nearly four years','<strong>nearly four years</strong>').replace('Silver Creator Award','<strong>Silver Creator Award</strong>')+'</p>'+(n===0||n===4?'<div class="projectViews">'+(n===0?'400M+ views':'<span>6,761,667 views</span>')+' on videos I edited</div>':'')+'<div class="featured">' +(c.stats?'<div class="clipname">'+c.title+'</div>':'')+fmt(c)+'</div><button class="line" aria-label="Explore '+name+'">View collection ↗</button></div><div class="art '+kind+'">'+art+'</div>';
 el.onclick=e=>{
   const target=e.target.closest('[data-clip]');
   if(!dialog.open)(target||el.querySelector('.copy button')).focus({preventScroll:true});
   openCase(n,target?+target.dataset.clip:null);
 };$('#deck').append(el)
});
let playing=null;
function stopHere(){
 if(!playing)return;
 const {frame,button,box}=playing;playing=null;
 frame.remove();button.hidden=false;box.classList.remove('playing');
}
function playHere(button){
 if(!button||!dialog.open)return;
 const clip=clips[+button.dataset.index],box=button.parentElement;
 if(!clip||!/^[-_a-zA-Z0-9]{11}$/.test(clip.id))return;
 stopHere();resetTilt();
 const frame=document.createElement('iframe');
 frame.title=clip.title+' · YouTube player';
 frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture; web-share';
 frame.allowFullscreen=true;
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.src='https://www.youtube-nocookie.com/embed/'+clip.id+'?autoplay=1&playsinline=1&rel=0&controls=1';
 playing={frame,box,button};
 box.classList.add('playing');button.hidden=true;box.append(frame);
 const bounds=box.getBoundingClientRect(),limit=dialog.querySelector('.bar').getBoundingClientRect().bottom;
 if(bounds.top<limit||bounds.bottom>dialog.getBoundingClientRect().bottom){
   dialog.scrollTop+=bounds.top-limit-12;
 }
 frame.focus({preventScroll:true})
}
dialog.addEventListener('click',e=>{
 const trigger=e.target.closest('.watchHere');if(trigger)playHere(trigger)
});


let opener=null;
let releaseTimeline;
function observeTimeline(video){
 let visible=false;
 const sync=()=>{
  if(!visible||document.hidden||!dialog.open||document.documentElement.classList.contains('still')){
   video.pause();return
  }
  video.muted=true;
  video.play().catch(error=>{
   if(error.name==='NotAllowedError')video.controls=true
  })
 };
 const view=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;sync()
 },{root:dialog});
 view.observe(video);
 document.addEventListener('visibilitychange',sync);
 releaseTimeline=()=>{
  view.disconnect();document.removeEventListener('visibilitychange',sync);
  video.pause();releaseTimeline=null
 };
}
function display(html,title,mode){
 releaseTimeline?.();
 stopHere();if(!dialog.open)opener=document.activeElement;
 dialog.className=mode;$('.bar .label').textContent=title.replace(' / ',' · ');$('#content').innerHTML=html;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$('#close').focus({preventScroll:true});
}
function openCase(n,selected=null){
 const [name,tag,desc,kind,ids,process]=projects[n];
 const video=id=>{
 const i=clips[id];
 return '<article class="video '+(isTall(id)?'tall':'')+'"><div class="movie"><button type="button" class="watchHere" data-index="'+id+'" aria-label="Play '+i.title+'">'+thumb(id)+'</button></div><div class="caption"><div><strong>'+i.title+'</strong>'+(notes[id]?'<p>'+notes[id]+'</p>':'')+'</div><div>'+fmt(i)+'<a class="line" target="_blank" rel="noopener" href="'+watch(i)+'">Watch on YouTube ↗</a></div></div></article>'
 };
 const sequence=ids.map(id=>{
 if(id===19)return '<section class="twins">'+video(19)+video(22)+'<p>Two vertical ads for the same fragrance. One introduces Auren through a creator-style demo, the other puts the product front and center. Both were generated with AI</p></section>';
 if(id===22)return '';
 if(id===20)return video(id)+'<figure class="timelineDemo"><figcaption>After Effects timeline</figcaption><video loop muted playsinline disablepictureinpicture preload="none" poster="assets/timeline.jpg" src="assets/cleetus-timeline.mp4" aria-label="Cleetus animation alongside my After Effects timeline"></video></figure>';
 return video(id)
 }).join('');
 routeTo(n);display('<h2>'+name+'</h2><p class="context">'+intros[n]+'</p>'+sequence+'<section class="method"><h3>'+process[0]+'</h3>'+process.slice(1).map(t=>'<p>'+t+'</p>').join('')+'</section>',tag,'case');
 dialog.classList.toggle('verticalCase',ids.every(isTall));
 const demo=dialog.querySelector('.timelineDemo video');
 if(demo)observeTimeline(demo);
 if(selected!==null && ids.includes(selected)){
   const current=$$('.video')[ids.indexOf(selected)];
   current.classList.add('selected');
   const link=current.querySelector('.watchHere');
   link.focus({preventScroll:true});
   const bar=dialog.querySelector('.bar');
   const goal=dialog.scrollTop+current.getBoundingClientRect().top-bar.getBoundingClientRect().bottom;
   const extra=Math.ceil(goal+dialog.clientHeight-dialog.scrollHeight);
   if(extra>0)dialog.querySelector('.method').style.marginBottom=(extra+1)+'px';
   dialog.scrollTop=goal;
 }
}
$('#close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog){let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}};
dialog.onclose=()=>{if(dialog.open)return;releaseTimeline?.();unroute();stopHere();if(opener)opener.focus({preventScroll:true})}
const folders=[["LankyBox", "From 2022 to 2026, I was part of the team behind one of YouTube’s biggest entertainment channels. During that time, the main channel grew from about 20 million to 40 million subscribers</p><p>I edited over 500 videos across LankyBox and LankyBox World, with more than 400 million views combined. I helped develop new formats and averaged four long-form edits a week", 0], ["LankyBox World", "On the team’s second channel, we tried out different formats and experimented with pacing and how we set up jokes. I handled each of my episodes from rough cut to final delivery", "https://www.youtube.com/@LankyBoxWorld"], ["Cosmos Elementary", "My edits for the original Russian-language channel reached at least 53 million views. The English-language trailer is in Reels / TikToks</p><p>I filmed and edited episodes about space and astronomy. The host supplied the script and specified the visuals. I animated the illustrations to follow the narration, zooming in on each detail as the host explained it. An edit took a day and a half to two days", 2], ["SITAR", "I started a Russian-language YouTube channel about the science behind video games and grew it to 137,000 subscribers. I came up with the topics, wrote the scripts, produced the episodes and edited them myself</p><p>That’s where I learned to see a video through the eyes of a creator, an editor and a viewer", 4], ["Geek Picnic", "I wrote, hosted and edited videos about history and social issues. Being on camera taught me how much of a host’s personality lives in a pause or a change of tone. I listen for those moments when I edit", null]];
folders.forEach(([name,description,action],n)=>{
 const b=document.createElement('button');b.className='folder f'+(n===0?1:n===1?0:n);b.setAttribute('aria-haspopup','dialog');
 b.innerHTML='<span class="shell"><span class="front">'+img(src.logos[n])+'</span></span><span>'+name+'</span>';
 b.onclick=()=>{
 display('<div class="folderIntro">'+img(src.logos[n])+'<h2>'+name+'</h2></div><p>'+description+'</p>'+(typeof action==='number'?'<button class="primary" id="enter">View edits ↗</button>':action?'<a class="primary" target="_blank" rel="noopener" href="'+action+'">Visit channel ↗</a>':''),'SITAR · '+(n===4?'Events':'Channels'),'folderView');
 if($('#enter'))$('#enter').onclick=()=>n===2?openCase(2,23):openCase(action)
 };$('.folders').append(b)
});
$('#notepad').src=src.photo;
let tilted=null;
function resetTilt(){if(tilted){for(let key of ['--px','--py','--angleX','--angleY'])tilted.style.removeProperty(key);tilted.classList.remove('tracking');tilted=null}}
document.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||still)return;
 const t=e.target.closest('.cover,#picture');
 if(t!==tilted)resetTilt();
 if(!t)return;
 tilted=t;let b=t.getBoundingClientRect(),x=clamp((e.clientX-b.left)/b.width),y=clamp((e.clientY-b.top)/b.height),amp=t.id?15:5;
 for(let [prop,val] of Object.entries({'--px':x*100+'%','--py':y*100+'%','--angleX':(0.5-y)*amp+'deg','--angleY':(x-.5)*amp+'deg'}))t.style.setProperty(prop,val);t.classList.add('tracking')
});
document.addEventListener('pointerleave',resetTilt);
window.addEventListener('scroll',resetTilt,true);


const dock=document.createElement('div');dock.className='dock';dock.innerHTML='<span class="label">More</span>';$('.finder').append(dock);
const channelStats=[['Flamingo','14.7M'],['VanossGaming','26M'],['Dagon','711K'],['The Secrets','898K'],['Chikipau','404K']];
channelStats.forEach(([name,count],n)=>{
 const item=document.createElement('span');
 item.className='channel';item.tabIndex=0;item.role='img';
 item.setAttribute('aria-label',name+' · '+count+' subscribers');
 item.innerHTML=img('assets/logo-'+(n+5)+'.webp')+'<span class="counter" aria-hidden="true">'+name+' · '+count+' subs</span>';
 // A tap shows the subscriber count briefly without leaving a focus latch.
 let timer;
 item.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse')return;
  clearTimeout(timer);item.classList.add('peek');
  timer=setTimeout(()=>item.classList.remove('peek'),1800)
 });
 dock.append(item)
});


$('#cv').href=src.cv;for(const id of ['#portrait','#silver'])$(id).loading='lazy';$('#portrait').src=src.about;$('#silver').src=src.award;
$('.skills').innerHTML=[["What you can hand off", "If you have a detailed script, I’ll check the cut against it before delivery. If you recorded a session with friends, I’ll find the story in the footage. Either way, you’ll get a complete cut to review."], ["A regular upload schedule", "A 20-minute episode with light graphics usually takes me one to two working days. For extensive animation or a large volume of footage, I’ll estimate the turnaround after reviewing the material."], ["A paid one-minute test", "Send me the footage for your opening minute. We’ll agree on a fee and deadline so you can try working with me before committing to a series."]].map(([h,p])=>'<div class="skill"><div><h3>'+h+'</h3><p>'+p+'</p></div></div>').join('');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.querySelector('.reveal').classList.add('in');observer.unobserve(e.target)}}),{threshold:.07});$$('.reveal').forEach(e=>observer.observe(e.parentElement));
const glyphs=['011111/110000/110000/011110/000011/000011/111110','111111/001100/001100/001100/001100/001100/111111','111111/111111/001100/001100/001100/001100/001100','011110/110011/110011/111111/110011/110011/110011','111110/110011/110011/111110/111100/110110/110011'];
for(let el of $$('.pixels'))el.innerHTML=glyphs.map((s,i)=>'<svg preserveAspectRatio="none" viewBox="0 0 6 7" style="aspect-ratio:1.52" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">'+s.split('/').map((row,y)=>[...row].map((v,x)=>v==='1'?'<rect x="'+x+'" y="'+y+'" width="1.015" height="1.015"/>':'').join('')).join('')+'</svg>').join('');

const sign=$('#sign');let cursor=null;
sign.onpointermove=e=>{cursor=[e.clientX,e.clientY]};sign.onpointerleave=sign.onpointercancel=()=>cursor=null;
const cells=$$('#sign rect');let coords=[];
function metrics(){coords=[];for(let svg of $$('#sign svg')){let b=svg.getBoundingClientRect(),s=sign.getBoundingClientRect();for(let c of svg.children)coords.push([b.x-s.x+(+c.getAttribute('x')+.5)*b.width/6,b.y-s.y+(+c.getAttribute('y')+.5)*b.height/7])}}
metrics();window.addEventListener('resize',metrics);
let hot=false;function magnet(){if(!cursor&&!hot)return;let b=sign.getBoundingClientRect();hot=!!cursor;cells.forEach((c,i)=>{let [x,y]=coords[i],dx=cursor?cursor[0]-b.left-x:999,dy=cursor?cursor[1]-b.top-y:999,p=clamp(1-Math.hypot(dx,dy)/Math.max(65,b.width*.16));c.style.transform='translate('+-dx*p*.013+'px,'+-dy*p*.024+'px)';c.style.fill=p>.53?'#ff9869':p>.25?'#ffe5b6':''})}
const hero=$('#home'),desk=$('.workstation'),arrival=$('#arrival'),glass=$('#home .glass'),work=$('#work'),nav=$('header'),land=$('#portfolio');
const smooth=v=>{const k=clamp(v);return k*k*(3-2*k)};
let lens=null,zoomLast=-1;
function measureLens(){
 const span=arrival.offsetHeight-hero.offsetHeight,h=still?innerHeight:span/1.48;
 const center=desk.offsetTop+glass.offsetTop+glass.offsetHeight/2;
 const lead=Math.max(0,hero.offsetHeight-h),bar=nav.offsetHeight;
 const cover=Math.max(document.documentElement.clientWidth/glass.offsetWidth,(Math.max(h,innerHeight)-bar)/glass.offsetHeight);
 lens={lead,h,span,cover,shift:(h+bar)/2-center+lead,bar,cy:center-lead,gh:glass.offsetHeight,gw:glass.offsetWidth/innerWidth};
 hero.style.setProperty('--pin',-lead+'px');
 work.style.setProperty('--bar',bar+'px');
 desk.style.setProperty('--origin',center-desk.offsetTop+'px');
 zoomLast=-1
}
function transition(){
 if(!lens)measureLens();
 const {lead,h,span,cover,shift,bar,cy,gh,gw}=lens;
 const goal=still?1:clamp((scrollY-lead)/span);
 let t=goal;
 const now=performance.now(),dt=Math.min(40,now-(lens.time||now))||16;
 lens.time=now;
 if(!still&&zoomLast>=0&&Math.abs(goal-zoomLast)<.32&&Math.abs(goal-zoomLast)>.0003&&goal<.92){
  t=lerp(zoomLast,goal,1-Math.exp(-dt/64));needs=true
 }
 if(zoomLast===t&&lens.paused===still)return;
 lens.paused=still;zoomLast=t;
 const dive=still?0:smooth(Math.pow(t,1.62)/.78);
 const size=1+(cover*1.1-1)*dive;
 desk.style.transform=dive?'translate3d(0,'+shift*dive+'px,0) scale('+size+')':'none';
 const open=still?0:smooth((t-.105)/.325);
 glass.style.setProperty('--rise',((1-open)*101)+'%');
 hero.style.visibility=!still&&t>=.89?'hidden':'';
 glass.classList.toggle('covered',open===1);
 hero.style.pointerEvents=open>.6?'none':'';
 work.style.visibility=still||open>0?'visible':'hidden';
 if(still||t>=.89||open===0){
  work.style.transform='none';work.style.clipPath='none';
  return
 }
 const height=gh*size,top=cy+shift*dive-height/2;
 const scale=lerp(Math.min(1,gw*size,height/h),1,smooth((t-.56)/.32));
 const y=Math.max(bar,top)+height*(1-open);
 const bottom=Math.max(0,(top+height-y)/scale);
 work.style.transform='translate3d(0,'+(y-bar)+'px,0) scale('+scale+')';
 work.style.clipPath='inset(0 0 calc(100% - '+bottom+'px) 0)';
}
const updateLens=()=>{lens=null;needs=true};
const resizeLens=new ResizeObserver(updateLens);[hero,glass,nav].forEach(e=>resizeLens.observe(e));
let clientWidth=innerWidth;
addEventListener('resize',()=>{if(clientWidth!==innerWidth){clientWidth=innerWidth;updateLens()}});


const enterCards=new IntersectionObserver(entries=>{
 for(const e of entries){
   if(!e.isIntersecting){if(e.boundingClientRect.top>=innerHeight*.93 && !e.target.getAnimations().some(a=>a.animationName==='popIn' && a.playState==='running'))e.target.classList.remove('popped');continue}
   if(e.intersectionRatio>=.045)e.target.classList.add('popped')
 }
},{threshold:[0,.045]});
$$('#deck .project:not(:first-child):not(:nth-of-type(4)),.inter .stage,.inter .award,#about .identity,#contact form').forEach(el=>enterCards.observe(el));




const board=$('#rider'),px=board.getContext('2d'),field=$('.spriteLayer');
const paintRider=(t)=>{
const f=(t%13)/13,dx=-152+1904*f;
 let dy,slope;
 if(dx<565){
   const u=1-(565-dx)/575;
   let a=u;
   for(let i=0;i<5;i++)a-=(a*(1125+a*(-1008+458*a))-10-dx)/(1125-2016*a+1374*a*a);
   dy=881+a*(a*(-723+482*a));
   slope=(-1446*a+1446*a*a)/(1125-2016*a+1374*a*a);
 }else if(dx<1339){
   const a=(dx-565)/774;
   dy=640+218*a*a*(3-2*a);slope=1308*a*(1-a)/774
 }else{
   const a=(dx-1339)/271;
   dy=858-19*a*a;slope=-38*a/271
 }
 const air=clamp((dx-1204)/133),hop=4*air*(1-air);
 const fw=field.clientWidth,fh=field.clientHeight;
 const angle=Math.atan(slope*fh/fw*1600/900);
 board.style.transform='translate3d('+(fw*dx/1600)+'px,'+(fh*dy/900)+'px,0) translate(-62%,'+(-98-hop*42)+'%) rotate('+(angle-.41*hop)+'rad)';


 px.clearRect(0,0,42,36);
 const colors={k:'#11162f',b:'#633222',h:'#a7512e',s:'#ffab73',p:'#ffcf8b',w:'#fff9de',r:'#ff373f',d:'#92163c',t:'#0cbab0',l:'#72ffce',g:'#006476',y:'#ffba45',a:'#294378'};
 const rect=(x,y,w,h,c)=>{px.fillStyle=colors[c];px.fillRect(x,y,w,h)};
 const draw=(x,y,rows)=>rows.forEach((row,v)=>[...row].forEach((c,u)=>{if(colors[c])rect(x+u,y+v,1,1,c)}));
 const bounce=Math.round(Math.sin(t*6)-hop*2);
 for(let i=0;i<5;i++){const a=(i*.2+t*1.2)%1;px.globalAlpha=1-a;rect(12-Math.floor(12*a),32-Math.floor(a*(3+i)),2,1,'w')}
 px.globalAlpha=1;
 draw(7,30,['kk............................kk','.kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk','..krrrrrrrrrrrrrrrrrrrrrrrrrrk','...kyyyyyyyyyyyyyyyyyyyyyyyyk','....kkkkkkkkkkkkkkkkkkkkkkkk']);
 draw(14,24,['..kaaaaakaaaaak','..kaaakkkaaaakk','.kaakk...kkaak.','kkkkk.....kkkkk','kwwwwkk...kwwwwkk','kkkkkkk...kkkkkkk']);
 draw(10,16+bounce,['........kkkkkkkkk......kk','......kkgtttttttgkk...kppk','....kktttlttwtlttttkkkpsk','..kktttgtkttwwttltgttgsk','kkpskggktltwtwttktkkk','kpppk.ktttwwwttlgk','kkkk..kglttwtlttgk','......kttltwtttgk','......kkgggggggk','.......kkkkkkkkk']);
 draw(14,2+bounce,[
 '......kkkkkkkkkk...',
 '...kkkhhhbbbbbhhkk.',
 '..khhhbbbbbbbbbbbhk',
 '.khhbbbbbkkkkkkkkk.',
 '.kbbbbkkkpppppppsk.',
 'kbbbbbpppppppppppk.',
 'kbbbkppkkkpppkkksk.',
 'kbbkkkkkkkkkkkkkkkk',
 'kbbkkwrrrdkkkwrrrdk',
 'kkskkrrrdkpskrrrdkk',
 'kpbbskkkkpppskkkksk',
 '.ksbbsspppssspppsk.',
 '..kbbbskwwwwwwkbbk.',
 '...kbbbskwwwwkbbbk.',
 '....kbbbbbbbbbbbk..',
 '.....kkbbbbbbbkk...',
 '.......kkkkkkk.....']);

};
let rideTime=6.5,previous=0;
function sky(t){rideTime+=Math.min(.06,t-previous);previous=t;paintRider(rideTime)}
paintRider(rideTime);




function pixelPortrait(){
 const pic=$('#picture'),im=$('#sunset'),layer=$('#blocks'),c=layer.getContext('2d'),mosaic=document.createElement('canvas'),low=mosaic.getContext('2d');
 layer.width=420;layer.height=477;mosaic.width=43;mosaic.height=49;c.imageSmoothingEnabled=false;
 let pos=[210,245],target=pos,animated=0,alpha=0,goal=0,rt=null;
 const paint=()=>{
  animated=0;if(!im.naturalWidth)return;
  low.drawImage(im,490,0,1112,1080,0,8,43,41);alpha+=(goal-alpha)*.145;
  pos=[pos[0]+(target[0]-pos[0])*.21,pos[1]+(target[1]-pos[1])*.21];
  c.clearRect(0,0,420,477);c.save();c.beginPath();
  for(let i=0;i<42;i++)for(let j=8;j<47;j++){
   const dx=i*10+5-pos[0],dy=j*10+5-pos[1],d=Math.sqrt(dx*dx+dy*dy);
   if(d<(98+Math.sin(i*87+j*31)*20)*alpha)c.rect(i*10,j*10,10,10)
  }
  c.clip();c.globalAlpha=.89;c.drawImage(mosaic,0,0,420,477);c.restore();
  if(Math.abs(alpha-goal)>.005||Math.abs(pos[0]-target[0])+Math.abs(pos[1]-target[1])>.55)request()
 };
 function request(){if(!animated)animated=requestAnimationFrame(paint)}
 function enter(e){if(still)return;let b=pic.getBoundingClientRect();target=[420*(e.clientX-b.x)/b.width,477*(e.clientY-b.y)/b.height];goal=1;request()}
 function exit(){if(goal===0)return;goal=0;request()}
 pic.onpointermove=enter;pic.onpointerenter=enter;pic.onpointerleave=exit;pic.onblur=exit;
 pic.onclick=e=>{if(e.detail===0||e.pointerType==='touch'){if(still)return;target=[210,248];goal=1;request();clearTimeout(rt);rt=setTimeout(exit,1100)}};
 window.addEventListener('scroll',exit,{passive:true});$('#mute').addEventListener('click',exit)
}

function results(f){reportProgress=f;
 const report=$('#report');report.hidden=f<.79;if(report.hidden)return;
 const gain=clamp((f-.79)/.185),cash=clamp((f-.91)/.08),amount=$('#amount');

 const trace=[1,6,9,18,34,39,41,42,44,52,58,67,70,71,75,79,85,85,87,91,96,97,101,104,105,106,108,111,113];
 const pt=Math.min(27,Math.floor(28*gain)),val=(lerp(trace[pt],trace[pt+1],gain*28-pt)-1)/112;
 const abbr=n=>n>=1e6?(n/1e6).toFixed(2)+'M':n>=1000?(n/1000).toFixed(1)+'K':Math.floor(n).toString();
 $('#watchers').textContent=abbr(val*sample[0]);$('#hours').textContent=abbr(val*sample[1]);$('#subs').textContent='+'+abbr(val*sample[2]);
 $('#hearts').textContent=num(Math.round(val*sample[3]));$('#replies').textContent=num(Math.round(val*sample[4]));
 $('.curves svg').style.clipPath='inset(0 '+(100-100*gain)+'% 0 0)';
 $('#monet').style.opacity=clamp(cash*7);amount.textContent=cash?'$'+num(Math.round(sample[5]*cash)):'—';amount.style.color=cash?'#69da99':'inherit';$('#revtab').style.color=cash?'#69da99':'';
}

const stages=[
["Brief","Send the footage, your upload date and anything that has to make the cut. If all you have is an idea, we can start there.",'Footage received'],
["Cut","I build the first cut around a question. What will viewers want to know in the opening seconds, and when do they get the answer?",'Story cut'],
["Polish","Can you hear the line over the music? Is there enough time to catch that detail? Would the joke land better with an extra beat?",'Picture & sound'],
["Review","I share the cut where your team already leaves notes. We agree up front on who signs off and how many rounds of feedback to plan for.",'Review copy'],
["Deliver","I check the exported video and send you the download link by the agreed deadline.",'Ready to upload'],
["Publish","You pick the upload date. If you need short versions for other platforms, we’ll plan them before the edit starts.",'Published'],
['Earn','An eligible channel can earn from monetized views. This example shows one possible outcome.','Illustrative earnings']
],zone=$('#process'),editor=$('.editor'),cc=$('#cut').getContext('2d'),short=matchMedia('(max-height:640px)');
let still=mq.matches,manual=0,prevP=-1,st=-1;
const simple=()=>still||short.matches;
$('#steps').innerHTML=stages.map((s,i)=>'<button data-num="0'+(i+1)+'">'+s[0]+'</button>').join('');
function move(i){manual=[0,.208,.415,.51,.675,.877,1][i];if(simple())timeline(manual);else scrollTo({top:scrollY+zone.getBoundingClientRect().top+manual*(zone.offsetHeight-innerHeight),behavior:'smooth'})}
const buttons=$$('#steps button');buttons.forEach((el,i)=>el.onclick=()=>move(i));
let tracks=$('.tracks');tracks.innerHTML=['V2','V1','A1','A2'].map(l=>'<div class="track" data-l="'+l+'"></div>').join('');
const rows=$$('.track'),parts=[];
function block(row,start,duration,left,width,color,content){
 let el=document.createElement('div');el.className='clip';if(row>=2){content='<svg preserveAspectRatio="none" viewBox="0 0 200 30">'+Array.from({length:100},(_,n)=>{let h=rand(22)+2;return '<rect x="'+n*2+'" y="'+(30-h)/2+'" width="1.3" height="'+h+'" fill="#23305299"/>'}).join('')+'</svg>'}
 el.innerHTML=content;el.style.cssText='left:'+left+'%;width:'+width+'%;background:'+color;rows[row].append(el);parts.push([el,start,duration])
}
block(1,.18,.09,0,94,'#83aff7','Raw_01.mp4');
[[0,19],[20,10],[31,26],[58,15],[74,20]].forEach(([x,w],i)=>block(1,.27+i*.018,.046,x,w,i%2?'#7289dc':'#9fc0fe',i===2?'Scene 02':''));
block(3,.375,.10,0,94,'#76d6b5','');for(let i=0;i<4;i++)block(2,.44+i*.02,.035,[3,23,52,78][i],[14,19,9,15][i],'#58c4de','');
block(0,.5,.07,4,34,'#dea2ef','Title');block(0,.55,.05,53,12,'#e7a0ab','FX');block(0,.585,.045,70,24,'#dda1ed','Grade');
let ghost=document.createElement('div');ghost.className='ghost';ghost.textContent='▶ Raw_01.mp4';editor.append(ghost);
const finish=new Image();
finish.onload=()=>{prevP=-1;needs=true};
finish.src='assets/win.png';
const burst=document.createElement('div');
burst.className='confetti';burst.setAttribute('aria-hidden','true');
$('#screen').append(burst);
for(let n=0;n<94;n++){
 const bit=document.createElement('i');
 const side=n%2?-1:1;
 bit.style.cssText='left:'+(50+side*28)+'%;--x:'+(side*(Math.random()*64-43))+'cqw;--y:'+(-27-Math.random()*32)+'cqw;--spin:'+(360+Math.random()*720)+'deg;--duration:'+(1.3+Math.random()*.9)+'s;--delay:'+Math.random()*.36+'s;background:'+['#fc4881','#14ffff','#fff','#62ff82','#cc70ff','#ff7343'][n%6];
 burst.append(bit)
}
const gameShot=new Image();
gameShot.onload=()=>{prevP=-1;needs=true};
gameShot.src='assets/jump.png';
function timeline(full){
 let p=clamp(full/.65);results(full);
 const idx=full>=.91?6:full>=.79?5:p<.16?0:p<.37?1:p<.64?2:p<.82?3:4;
 if(idx!==st){st=idx;buttons.forEach((b,i)=>{b.classList.toggle('on',i===idx);b.setAttribute('aria-pressed',i===idx)});$('#explain').textContent=stages[idx][1];$('#status').textContent='0'+(idx+1)+' / 07'}
 const step=(a,b)=>clamp((p-a)/(b-a));
 let m=step(.07,.22),go=m*m*(3-2*m);
 ghost.style.opacity=m>0&&m<1?1:0;
 if(m>0&&m<1){let a=$('.footage').getBoundingClientRect(),b=rows[1].getBoundingClientRect(),o=editor.getBoundingClientRect();ghost.style.left=lerp(a.left,b.left,go)-o.left+'px';ghost.style.top=lerp(a.top,b.top,go)-o.top+'px';ghost.style.width=lerp(a.width,b.width*.94,go)+'px'}
 $('.footage').style.opacity=.35+.65*(1-go);
 for(let [el,a,b] of parts)el.style.clipPath='inset(0 '+100*(1-step(a,a+b))+'% 0 0)';
 parts[0][0].style.opacity=1-step(.26,.35);
 $('.head').style.left=9+step(.2,.9)*81+'%';
 let progress=step(.82,.955);$('.load').style.width=progress*100+'%';$('#final').style.opacity=step(.92,.96);$('#sent').style.opacity=step(.95,.99);
 $('#progress').textContent=p>.82&&progress<1?'Exporting '+Math.round(progress*100)+'%':stages[idx][2];
 burst.classList.toggle('go',idx===3);
 if(idx>=3&&finish.naturalWidth){
 cc.drawImage(finish,0,0,800,450);
 }else if(gameShot.naturalWidth){
 const frame=p<.21?[9,707,500,222]:p<.43?[541,707,503,222]:[797,75,746,328];
 const [x,y,w,h]=frame,sw=h*16/9;
 cc.imageSmoothingEnabled=true;
 cc.drawImage(gameShot,x+(w-sw)/2,y,sw,h,0,0,800,450);
 }
}
let reportProgress=0;let sample=[1248000,81500,11400,78624,2183,1872];pixelPortrait();const slides=$$('.project');
function motion(){document.documentElement.classList.toggle('still',still);$('#mute').textContent=still?'▷  Resume':'Ⅱ  Pause';$('#mute').title=still?'Resume motion':'Pause motion';$('#mute').setAttribute('aria-label',$('#mute').title);prevP=-1;if(still){cursor=null;magnet();slides.forEach(el=>{el.style.filter=''})}}
motion();$('#mute').onclick=()=>{const before=land.getBoundingClientRect().top, y=scrollY;
 still=!still;lens=null;motion();resetTilt();
 const after=land.getBoundingClientRect().top;
 if(before<innerHeight*.63)scrollTo({top:Math.max(0,scrollY+after-before),behavior:'instant'});
 needs=true};
let last=-1,needs=true;
addEventListener('scroll',()=>needs=true,{passive:true});addEventListener('resize',()=>{prevP=-1;needs=true});
function frame(now){
 if(!dialog.open){
 if(!still&&scrollY<innerHeight*.69&&now-last>22){last=now;sky(now/1000)}
 if(needs||prevP<0){
 needs=false;
 transition();setActive();const rect=zone.getBoundingClientRect(),p=simple()?manual:clamp(-rect.top/Math.max(1,rect.height-innerHeight));
 if(p!==prevP){
 const ease=!simple()&&prevP>=0&&Math.abs(p-prevP)>.0004&&rect.top<innerHeight&&rect.bottom>0;
 prevP=ease?prevP+(p-prevP)*.26:p;
 if(ease)needs=true;
 timeline(prevP)
}
 if(!short.matches&&!still&&scrollY>innerHeight*1.2&&rect.top>0){
 const pinTop=parseFloat(getComputedStyle(slides[0]).top);
 const tops=slides.map(s=>Math.max(pinTop,s.getBoundingClientRect().top));
 slides.slice(0,-1).forEach((el,i)=>{let d=clamp(1-(tops[i+1]-tops[i])/el.offsetHeight);el.style.filter=d?'brightness('+(1-d*.55)+') opacity('+(1-smooth((d-.8)/.2))+')':''})
 }else slides.forEach(el=>{el.style.filter=''})
 }
 if(!still)magnet()
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
const brief=$('#brief'),speech=$('#speak'),msg=$('#msg'),briefInput=brief.elements.project;
const Recognizer=window.SpeechRecognition||window.webkitSpeechRecognition;
let recognizer=null;
function micEnd(){speech.setAttribute('aria-pressed','false');$('#speak span').textContent='Voice';briefInput.readOnly=false;recognizer=null}
function stopMic(){if(recognizer){let old=recognizer;micEnd();try{old.abort()}catch{}}}
function manualMic(){briefInput.focus();msg.textContent='Speech input unavailable. Use keyboard dictation (Windows + H on Windows) or type here.'}
speech.onclick=()=>{
 if(recognizer){recognizer.stop();return}
 if(!Recognizer){manualMic();return}
 try{
 const engine=new Recognizer();recognizer=engine;engine.lang='en-US';engine.interimResults=true;engine.continuous=true;
 let baseText=briefInput.value.trimEnd(),hadError=false;engine.onresult=e=>{
 if(recognizer!==engine)return;
 const spoken=Array.from(e.results).map(a=>a[0].transcript.trim()).join(' ');
 briefInput.value=[baseText,spoken].filter(Boolean).join(' ').slice(0,1500);briefInput.scrollTop=briefInput.scrollHeight;
 if(briefInput.value.length===1500)engine.stop()
 };
 engine.onerror=e=>{if(recognizer!==engine)return;hadError=true;msg.textContent=['not-allowed','service-not-allowed'].includes(e.error)?'Microphone access was denied. Allow it in your browser, or type your message.':e.error==='no-speech'?'No speech detected. Try again or type here.':'Voice service unavailable. Try Chrome, keyboard dictation or typing.';micEnd()};
 engine.onend=()=>{if(recognizer!==engine)return;micEnd();if(!hadError)msg.textContent='Voice input stopped. Check your text before opening the email.'};
 engine.onstart=()=>{if(recognizer===engine)msg.textContent='Listening… Click Stop when you’re done.'};
 engine.start();msg.textContent='Waiting for microphone permission…';speech.setAttribute('aria-pressed','true');$('#speak span').textContent='Stop';briefInput.readOnly=true
 }catch{micEnd();manualMic()}
};
window.addEventListener('pagehide',stopMic);document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMic()});
const briefText=()=>['Hi Sitar!',projectSummary(),brief.elements.name.value.trim(),replyAddress()].filter(Boolean).join('\n\n');
$('#copyBrief').onclick=async()=>{stopMic();if(!briefInput.value.trim()){briefInput.focus();msg.textContent='Write a short brief first.';return}
 try{await navigator.clipboard.writeText(briefText());msg.textContent='Brief copied. Paste it into email or chat.'}
 catch{briefInput.focus();briefInput.select();msg.textContent='Text selected. Use your keyboard to copy.'}};
function makeSitar(canvas,w,h){
 const T=THREE,pi=Math.PI,sc=new T.Scene(),cam=new T.OrthographicCamera(-2,2,3.2,-3.2,.1,100);
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
 renderer.setSize(w,h,false);renderer.setClearColor(0,0);
 cam.left=-3.42*w/h;cam.right=-cam.left;cam.top=3.42;cam.bottom=-3.42;cam.updateProjectionMatrix();cam.position.set(0,1.4,13);cam.lookAt(0,0,0);
 const lamp=(color,power,x,y,z)=>{let l=new T.DirectionalLight(color,power);l.position.set(x,y,z);sc.add(l)};
 sc.add(new T.HemisphereLight(0xfff8ec,0x9db6ed,1.48));lamp(0xffe8d3,2.16,4,7,6);lamp(0xb3dcff,1.1,-5,3,3);lamp(0x97d7ff,3.7,-3,4,-4);lamp(0xffb789,2.4,4,1,-5);
 const mat=(color,roughness=.65,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const skin=mat(0xe5a078,.68),blush=mat(0xd7805c),hair=mat(0x281918,.51),brown=mat(0x402520,.56),hair2=mat(0x351e17,.54),dark=mat(0x0c1021),sole=mat(0xd3deea),white=mat(0xf7f7f2),blue=mat(0x163f61),deep=mat(0x0d263e),ink=mat(0x101f31),pants=mat(0x223249),aqua=mat(0x7ec3da),silver=mat(0xd2e1ed,.27,.45),pupil=mat(0x080a10,.22),iris=mat(0x40798a,.32),lip=mat(0x8b4433),red=mat(0xe94b39);
 function place(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
 const group=(p,x=0,y=0,z=0)=>place(p,new T.Group(),x,y,z);
 function obj(p,geo,m,x=0,y=0,z=0){return place(p,new T.Mesh(geo,m),x,y,z)}
 const ballGeo=new T.SphereGeometry(1,28,20);
 function orb(p,m,x,y,z,a,b,c){const o=obj(p,ballGeo,m,x,y,z);o.scale.set(a,b,c);return o}
 function form(p,m,profiles,n=40){
 const xyz=[],tri=[];
 profiles.forEach(([y,rx,rz,dz=0,dx=0],k)=>{
 for(let i=0;i<n;i++){const a=2*pi*i/n;xyz.push(rx*Math.sin(a)+dx,y,rz*Math.cos(a)+dz);if(k){let a=(k-1)*n+i,b=(k-1)*n+(i+1)%n;tri.push(a,b,b+n,a,b+n,a+n)}}});
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(tri);geo.computeVertexNormals();return obj(p,geo,m)}
 function line(p,m,r,pts){const path=new T.CatmullRomCurve3(pts.map(x=>new T.Vector3(...x)));return obj(p,new T.TubeGeometry(path,Math.max(10,pts.length*3),r,8,false),m)}
 function ring(p,m,y,rx,rz,t){let o=obj(p,new T.TorusGeometry(rx,t,10,48),m,0,y,0);o.rotation.x=pi/2;o.scale.y=rz/rx;return o}
 const root=group(sc,0,0,0),body=group(root,0,-.46),head=group(body,0,1.776,0),arms=[],legs=[];
 // Sculpted head and swept hair
 orb(body,skin,0,1.68,0,.29,.342,.30);
 form(head,skin,[[.01,.01,.01,.09],[.07,.41,.37,.11],[.23,.67,.58,.07],[.47,.81,.73,.02],[.85,.89,.785],[1.13,.87,.77],[1.39,.78,.71],[1.58,.59,.56],[1.69,.3,.32],[1.73,.01,.01]]);
 orb(head,hair,0,1.02,-.21,.937,.884,.799);
 for(let k of [-1,1]){
 orb(head,skin,.876*k,.71,-.006,.159,.205,.154);orb(head,blush,.925*k,.72,.109,.07,.115,.038);
 orb(head,hair,.805*k,1.04,-.055,.11,.395,.39);
 orb(head,hair2,.805*k,1.255,.075,.111,.285,.368).rotation.x=-.5;
 orb(head,hair2,.76*k,.365,.21,.087,.249,.179).rotation.z=-k*.38;orb(head,hair2,.80*k,.668,.259,.095,.248,.105).rotation.z=-k*.18;
 }
 // Layered quiff
 for(let i=0;i<11;i++){
 let x=-.76+i*.151,y=1.64+.18*Math.cos(x*2.05)-x*.066;
 let o=orb(head,i%3===0?brown:hair2,x,y,.25,.216,.214+.045*Math.cos(i*.72),.53-.22*Math.abs(x));
 o.rotation.set(-.39,.19,-.46);
 }
 orb(head,hair2,-.245,1.784,.19,.619,.285,.54).rotation.z=.19;
 for(let i=0;i<4;i++)line(head,i%2?hair2:brown,.023,[[.43-i*.14,1.62,.70-i*.02],[.06-i*.11,1.89,.64-i*.011],[-.44-i*.034,1.945,.465-i*.04],[-.72,1.78,.22]]);
 // Custom beard shell follows cheeks
 const verts=[],faces=[];let N=64;
 for(let j=0;j<=10;j++)for(let i=0;i<=N;i++){
 let a=(i/N-.5)*Math.PI*1.014,side=Math.abs(Math.sin(a)),u=j/10,top=.52+.18*side**4-.108*Math.sin(a*2)**2;
 let y=(1-u)*(-.055+.15*side*side)+u*top;
 let width=.52+.371*Math.sqrt(u),dep=.457+.303*Math.sqrt(u);
 verts.push(Math.sin(a)*width,y,Math.cos(a)*dep+.045);
 if(j&&i){let d=j*(N+1)+i;faces.push(d-N-2,d-N-1,d,d-N-2,d,d-1)}}
 let beardG=new T.BufferGeometry();beardG.setAttribute('position',new T.Float32BufferAttribute(verts,3));beardG.setIndex(faces);beardG.computeVertexNormals();hair2.side=T.DoubleSide;obj(head,beardG,hair2);
 orb(head,hair2,0,.095,.197,.612,.184,.423);
 for(let k of [-1,1]){
 const eye=group(head,k*.335,.842,.724);eye.rotation.y=k*.34;
 orb(eye,white,0,0,0,.169,.168,.077);orb(eye,iris,-k*.016,0,.051,.119,.142,.05);orb(eye,pupil,-k*.018,.008,.079,.085,.11,.042);orb(eye,white,-.052,.066,.115,.028,.029,.012);
 line(eye,hair,.019,[[-.16,-.008,.016],[-.107,.118,.04],[.006,.163,.045],[.119,.112,.04],[.16,.018,.015]]);
 line(eye,brown,.041,[[-.182*k,.265,.005],[-.018*k,.3,.018],[.089*k,.297,.012],[.187*k,.24,-.01]]);
 orb(head,hair2,.159*k,.48,.755,.213,.075,.083).rotation.z=-k*.24
 }
 orb(head,skin,0,.667,.761,.117,.125,.128);
 orb(head,blush,0,.372,.741,.176,.07,.032);
 line(head,lip,.024,[[-.188,.392,.759],[0,.346,.779],[.18,.397,.759]]);
 line(head,white,.012,[[-.124,.383,.778],[0,.368,.784],[.119,.389,.78]]);
 // Jacket, shirt, necklace and back seam
 form(body,blue,[[.01,.42,.31],[.11,.551,.386],[.33,.601,.413],[1.01,.633,.427],[1.29,.717,.407],[1.44,.657,.39],[1.54,.39,.282],[1.55,.03,.03]]);
 form(body,deep,[[-.016,.48,.34],[.016,.546,.38],[.155,.563,.399]]);
 orb(body,white,0,.8,.351,.295,.79,.113);
 ring(body,deep,1.53,.39,.307,.092);
 for(let k of [-1,1]){
 line(body,deep,.032,[[k*.365,1.56,.15],[k*.231,1.37,.382],[k*.228,.97,.446],[k*.20,.24,.406],[k*.186,.055,.372]]);
 line(body,silver,.012,[[k*.26,1.54,.257],[k*.20,1.425,.382],[k*.093,1.302,.449],[0,1.243,.466]]);
 line(body,white,.029,[[k*.63,1.34,.189],[k*.51,1.42,.265],[k*.326,1.47,.33]]);
 line(body,deep,.019,[[k*.511,.595,.25],[k*.37,.34,.338]]);
 }
 orb(body,silver,0,1.212,.475,.052,.058,.016);
 const patch=group(body,.418,1.052,.324);patch.rotation.y=.51;orb(patch,deep,0,0,0,.133,.144,.034);
 line(patch,white,.019,[[.066,.068,.037],[-.053,.065,.04],[-.055,.02,.04],[.052,-.016,.04],[.045,-.075,.04],[-.062,-.082,.04]]);
 line(body,aqua,.013,[[-.65,1.318,-.183],[0,1.215,-.426],[.65,1.318,-.183]]);
 orb(root,pants,0,-.51,0,.51,.282,.328);
 for(let k of [-1,1]){
  const shoulder=group(body,k*.625,1.276,0),elbow=group(shoulder,0,-.695,0),hand=group(elbow,0,-.63,0);
  arms.push({k,shoulder,elbow,hand});
  orb(shoulder,blue,0,-.286,0,.211,.499,.225);
  form(shoulder,white,[[-.327,.215,.228],[-.236,.216,.227]]);
  orb(elbow,blue,0,-.232,0,.191,.45,.204);
  form(elbow,deep,[[-.65,.137,.15],[-.513,.171,.172]]);
  line(elbow,white,.019,[[k*.167,-.056,.081],[k*.185,-.267,.064],[k*.149,-.511,.048]]);
  orb(hand,skin,0,-.114,.006,.139,.195,.153);orb(hand,skin,-.068*k,-.094,.116,.083,.108,.081);
  for(let q=0;q<3;q++)orb(hand,skin,0,-.219,.075-q*.08,.103,.092,.069);
  let hip=group(root,k*.271,-.507,0),knee=group(hip,0,-.915,0),foot=group(knee,0,-.789,.03);
  legs.push({k,hip,knee,foot});orb(hip,pants,0,-.37,0,.255,.72,.28);
  form(knee,pants,[[-.79,.162,.18],[-.54,.194,.203],[-.12,.222,.224],[.103,.231,.232],[.21,.162,.164],[.22,0,0]]);
  form(knee,ink,[[-.805,.17,.187],[-.677,.178,.194]]);
  form(foot,sole,[[-.411,.021,.03,.125],[-.399,.175,.3,.125],[-.37,.246,.427,.134],[-.272,.252,.442,.135]]);
  form(foot,white,[[-.282,.254,.444,.135],[-.18,.238,.413,.12],[-.13,.229,.385,.111],[-.04,.194,.215,-.033],[.046,.181,.195,-.035],[.06,.01,.01]]);
  orb(foot,blue,0,-.115,-.17,.208,.156,.127);
  for(let q=0;q<3;q++)line(foot,deep,.013,[[-.12,-.024-q*.029,.161+q*.062],[0,.003-q*.026,.18+q*.062],[.12,-.024-q*.029,.161+q*.062]]);
  line(foot,blue,.03,[[k*.235,-.211,.269],[k*.25,-.194,.117],[k*.211,-.083,-.079]]);
 }
 function draw(yaw,t,x=0,y=0,bob=1){
  let wave=Math.sin(t),sway=Math.cos(t*2);
  root.position.y=-.38+.084*wave*bob;root.rotation.set(.036*y,.0+yaw,-.23*x,'ZXY');
  body.rotation.set(-.028+.078*y+.013*sway, .04*wave,.077*x);
  head.rotation.set(-.04+.041*wave+.19*y,.112*Math.sin(t+.8)+x*.48,-.038*sway+.16*x);
  for(let {k,shoulder,elbow,hand} of arms){
    shoulder.rotation.set(.07+k*.117*Math.cos(t+.45)+.49*y,0,k*(.227+.073*Math.sin(t+.34*k)+.32*Math.abs(y))+.70*x);
    elbow.rotation.set(-.318-.11*Math.cos(t+.27*k)-.33*Math.abs(y),0,.24*x-.058*k);
    hand.rotation.z=.13*Math.sin(t*2+.13)+.25*x;
  }
  for(let {k,hip,knee,foot} of legs){
   hip.rotation.set(-.149+k*.108*Math.cos(t+.2)-.18*y,0,k*.073+.45*x);
   knee.rotation.x=.17-.086*k*Math.sin(t)+Math.abs(y)*.56;knee.rotation.z=.23*x;
   foot.rotation.set(.10+.064*k*wave,k*.122,.043*k+.1*x)
  }
  renderer.render(sc,cam)
 }
 draw(0,0);return draw;
}


(()=>{
 const stage=$('.stage'),handle=$('#figure'),canvas=$('#avatar'),shadow=$('.ground'),fallback=$('#rotor');
 let active=false,inView=false,draw,hover=false,drag=null,lock=false,phase=0,yaw=0,tx=0,ty=0,x=0,y=0,vx=0,vy=0,ax=0,ay=0,last=0,raf=0,dirty=true;
 const limit=(x,a,b)=>Math.max(a,Math.min(b,x));
 function wake(){dirty=true;if(!raf&&inView)raf=requestAnimationFrame(loop)}
 function init(){
  if(active)return;active=true;
  try{
   if(!canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'}))throw Error('Software fallback');
   draw=makeSitar(canvas,...(innerWidth<741?[320,450]:[480,674]));handle.dataset.renderer='webgl'
  }catch(error){
   canvas.hidden=true;fallback.hidden=false;fallback.src=src.turn;handle.dataset.renderer='gif';
   if('ImageDecoder' in window){
    (async()=>{
     const bytes=new Uint8Array(await (await fetch(src.turn)).arrayBuffer());
     const decoder=new ImageDecoder({data:bytes,type:'image/webp'});await decoder.tracks.ready;
     const view=document.createElement('canvas');view.width=376;view.height=528;const cx=view.getContext('2d');
     let lastFrame=-1,pending=false;
     draw=(angle)=>{const i=Math.floor((angle%(2*Math.PI))*160/(2*Math.PI));if(i===lastFrame||pending)return;pending=true;
      decoder.decode({frameIndex:i}).then(({image})=>{cx.clearRect(0,0,376,528);cx.drawImage(image,0,0);image.close();lastFrame=i;pending=false;if(!view.isConnected){handle.append(view);fallback.hidden=true}}).catch(()=>{pending=false})
     };wake()
    })().catch(()=>{})
   }
  }
 }
 function focus(e){if(drag||lock||e.pointerType==='touch'||still)return;
  const rect=stage.getBoundingClientRect();
  hover=true;tx=limit((e.clientX-rect.x-rect.width/2)*.23,-29,29);ty=limit((e.clientY-rect.y-rect.height/2)*.075,-20,20);wake()
 }
 handle.onpointerenter=focus;
 handle.onpointerleave=()=>{if(!drag){hover=false;lock=false;tx=ty=0;wake()}};
 handle.onpointerdown=e=>{
  if(e.button!==0||drag||!e.isPrimary)return;
  e.preventDefault();handle.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX-x,y:e.clientY-y};hover=false;handle.classList.add('held');wake()
 };
 handle.onpointermove=e=>{
  if(!drag){focus(e);return}if(drag.id!==e.pointerId)return;
  const b=stage.getBoundingClientRect(),mid=b.left+b.width/2,midY=b.top+b.height/2;
  tx=limit(e.clientX-drag.x,55-mid,innerWidth-55-mid);ty=limit(e.clientY-drag.y,Math.max(-b.height*.7,54-midY),Math.min(b.height*.7,innerHeight-55-midY));wake()
 };
 function release(e){
  if(!drag||e.pointerId!==undefined&&e.pointerId!==drag.id)return;
  const id=drag.id;drag=null;hover=false;tx=ty=0;lock=true;handle.classList.remove('held');if(handle.hasPointerCapture(id))handle.releasePointerCapture(id);wake()
 }
 handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=release;
 window.addEventListener('blur',release);
 handle.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;
 e.preventDefault();yaw=e.key==='Home'?0:(yaw+Math.PI*(e.key==='ArrowRight'?1:-1)/8+2*Math.PI)%(2*Math.PI);wake()};
 function loop(t){
  raf=0;if(!inView)return;
  if(!drag&&!hover&&!dirty&&t-last<29){raf=requestAnimationFrame(loop);return}const dt=Math.min(.06,(t-last)/1000||.016);last=t;
  const spin=!hover&&!drag&&!still&&!dialog.open;
  if(spin){yaw=(yaw+dt*Math.PI/4)%(2*Math.PI);phase+=dt*Math.PI/2}
  const z=drag?36:13,errX=tx-x,errY=ty-y;
  vx+=dt*(z*z*errX-1.82*z*vx)/(1+dt*1.1*z);vy+=dt*(z*z*errY-1.82*z*vy)/(1+dt*1.1*z);x+=vx*dt;y+=vy*dt;
  const ease=1-Math.exp(-dt*8);
  ax+=ease*(limit(-vx/1060+tx/475,-.9,.9)-ax);ay+=ease*(limit(-vy/1170+ty/640,-.9,.9)-ay);
  const moving=Math.abs(vx)+Math.abs(vy)+Math.abs(errX)+Math.abs(errY)+Math.abs(ax)*40+Math.abs(ay)*40>.08;
  if(!moving&&!drag&&!hover){lock=false;x=y=0}
  handle.style.transform='translate3d('+x+'px,'+y+'px,0)';
  shadow.style.transform='translateX('+(x*.57)+'px) scale('+(.93+Math.cos(phase)*.05)+')';
  shadow.style.opacity=limit(.65-Math.abs(y)/230,.1,.75);
  if(draw&&(spin||moving||dirty))draw(yaw,phase,ax,ay);
  dirty=false;if(spin||moving||drag)raf=requestAnimationFrame(loop)
 }
 const io=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(inView){init();wake()}},{rootMargin:'80px'});
 io.observe(stage);
 new MutationObserver(wake).observe(document.documentElement,{attributeFilter:['class']});new MutationObserver(wake).observe(dialog,{attributeFilter:['open']});
})();


;const clipReel=clips.push({id:'te0WeUtDCM4',title:'SITAR showreel',img:src.photo})-1;
function showReel(){
 routeTo(5);
 display('<article class="video"><div class="movie"><button class="watchHere" data-index="'+clipReel+'">'+thumb(clipReel)+'</button></div><a target="_blank" rel="noopener" class="line" href="'+watch(clips[clipReel])+'">Watch on YouTube ↗</a></article>','SITAR · Showreel','case reel');
 playHere($('.watchHere'))
}
$('#reelAlert').onclick=$('#reel').onclick=showReel;
function syncURL(){
 syncing=true;let n=slugs.indexOf(currentRoute());
 if(n===5)showReel();else if(n>=0)openCase(n);else if(dialog.open)dialog.close();
 syncing=false;needs=true
}
addEventListener('popstate',syncURL);syncURL();

const switcher=$('#switcher'),cats=['LankyBox','Motion','Reels','AI','SITAR'];
switcher.innerHTML=cats.map((name,i)=>'<button aria-label="Jump to '+projects[i][0]+'">'+name+'</button>').join('');
const jumpers=[...switcher.children];
const markers=slides.map((s,i)=>{
 let m=document.createElement('div');m.className='marker';s.before(m);
 jumpers[i].onclick=()=>{
 let y=scrollY+m.getBoundingClientRect().top-nav.offsetHeight-switcher.offsetHeight-12;
 scrollTo({top:y,behavior:still?'instant':'smooth'})
 };return m
});
let activeSlide=-1;
function setActive(){
 if(!markers.length)return;
 let i=0;markers.forEach((m,k)=>{if(m.getBoundingClientRect().top<Math.max(innerHeight*.44,160))i=k});
 if(i!==activeSlide){jumpers.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));activeSlide=i}
}
function menuToggle(open){$('#mainNav').classList.toggle('show',open);$('#menu').setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>menuToggle(e.target.id==='menu'&&!$('#mainNav').classList.contains('show')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuToggle(false)});
const platforms=$$('.platforms span'),samples=[[1248000,81500,11400,78624,2183,1872],[624000,3200,3200,46500,1220,249],[1040000,6100,8140,91000,4100,462],[832000,4800,6500,57280,1920,82]];

platforms.forEach((span,i)=>{
 let btn=document.createElement('button');span.replaceWith(btn);btn.append(span);btn.setAttribute('aria-pressed',i===0);
 btn.onclick=()=>{
 $$('.platforms button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 sample=samples[i];$('#overview').textContent=btn.textContent.trim()+' overview';
 $('#subs').parentElement.firstChild.textContent=i===1||i===2?'Followers':'Subscribers';
 $$('.axis span').forEach((tick,j)=>{const x=(3-j)*480000*sample[0]/1248000;tick.textContent=x>=1e6?(x/1e6).toFixed(2)+'M':x>0?Math.round(x/1000)+'K':'0'});
 results(reportProgress)
 }
});
const send=$('#send'),how=$('#how'),reply=brief.elements.reply;
let enabled=false;
function links(){
 const text=briefText()||'Hi Sitar! I’m looking for an editor. Can we discuss a project here?';
 const query=encodeURIComponent(text);
 $('#tg').href='https://t.me/sitar?text='+query;
 $('#wa').href='https://wa.me/79956872543?text='+query;
 $('#mail').href='mailto:sitarsky.editing@gmail.com?subject=Editing%20project&body='+query;
 for(const a of $$('.delivery a')){a.target='_blank';a.rel='noopener'}
}
const serviceButtons=$$('#services button'),contacts=$$('#channels button');
const scope=$('#scope'),qty=$('#quantity'),budget=$('#budget'),footage=$('#footage');
const ranges={
 short:[100,250,500],edit:[250,500,1000],motion:[300,750,1500],monthly:[500,1500,3000],review:[100,250,500],test:[50,100,200]
};
const topics=[
 ['Finished length','30–60 seconds','What’s the hook? Who’s watching?'],
 ['Episode length','10–20 minutes','Tell me about your channel, style and deadline'],
 ['Animation length','15 seconds','What should the animation explain or show?'],
 ['Shots or duration','3 shots, 10 seconds','Describe the shot or effect you have in mind'],
 ['Content to review','One video or a channel','What would you like to improve?'],
 ['Scope','One campaign','Describe the project and what you need']
];
const defaults=['One project','Ongoing edits','Paid 1-minute test'];
const consultationTypes=['Video review','Channel audit','Creative direction','Ongoing feedback'];
let service=-1,channel=0;
const replyValues=['','','',''],savedScopes={},savedFields={};
function pressed(buttons,n){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))}
function chooseChannel(n){
 replyValues[channel]=reply.value;channel=n;pressed(contacts,n);
 const [label,hint,type,auto]=[
 ['Email address','you@example.com','email','email'],
 ['Instagram username','@yourname','text','off'],
 ['WhatsApp number','+1 555 123 4567','tel','tel'],
 ['Telegram username','@yourname','text','off']
 ][n];
 $('#replyLabel').textContent=label;reply.type=type;reply.placeholder=hint;reply.autocomplete=auto;reply.value=replyValues[n];links()
}
function replyAddress(){
 const value=reply.value.trim();
 return value&&channel?contacts[channel].textContent+': '+value:value
}
function projectSummary(){
 const parts=[];
 if(service>=0){
  parts.push('Service: '+serviceButtons[service].textContent,scope.value);
  if(qty.value.trim())parts.push($('#quantityLabel').textContent+': '+qty.value.trim());
  if(budget.value)parts.push($('#budgetLabel').textContent.replace(' (USD, optional)',' (USD)')+': '+budget.value);
  if(footage.value.trim())parts.push('Link: '+footage.value.trim())
 }
 return [...parts,'',briefInput.value.trim()].join('\n').trim()
}
function updateScope(){
 const regular=['Ongoing edits','Ongoing feedback'].includes(scope.value),test=scope.value==='Paid 1-minute test';
 const [label,example,prompt]=topics[service];
 $('#quantityLabel').textContent=regular?(service===4?'Drafts per month':'Videos per month'):service===4&&scope.selectedIndex===2?'Planned format':label;
 qty.placeholder=regular?'4 per month':service===4&&scope.selectedIndex===2?'A weekly series':example;
 briefInput.placeholder=prompt;
 const mode=regular?'monthly':test?'test':['short','edit','motion','motion','review','edit'][service];
 const [a,b,c]=ranges[mode];
 $('#budgetLabel').textContent='Budget per '+(regular?'month':test?'test':service===4?'consultation':'project')+ ' (USD, optional)';
 budget.replaceChildren(new Option('Not sure yet — let’s discuss',''),...[('Under $'+a),'$'+a+' – $'+b,'$'+b+' – $'+c,'$'+c+'+'].map(x=>new Option(x,x)));
 const restored=savedFields[service+'/'+scope.value]||{};
 qty.value=restored.qty||'';budget.value=restored.budget||'';
 savedScopes[service]=scope.selectedIndex;links()
}
function chooseService(i,option){
 if(service===i && option===undefined)return;
 service=i;pressed(serviceButtons,i);
 $('#details30').hidden=false;
 scope.replaceChildren(...(i===4?consultationTypes:i<2?defaults:defaults.slice(0,2)).map(x=>new Option(x,x)));
 scope.selectedIndex=option??savedScopes[i]??0;
 $('#scopeLabel').textContent=i===4?'Consulting service':'Project type';
 updateScope()
}
serviceButtons.forEach((b,i)=>b.onclick=()=>chooseService(i));
contacts.forEach((b,i)=>b.onclick=()=>chooseChannel(i));
scope.onchange=updateScope;
budget.addEventListener('change',links);
brief.addEventListener('input',e=>{
 if([qty,budget].includes(e.target))savedFields[service+'/'+scope.value]={qty:qty.value,budget:budget.value};
 links()
});
brief.addEventListener('click',e=>{if(e.target.closest('.delivery')){stopMic();links()}},true);
function resetChoices(){
 service=-1;pressed(serviceButtons,-1);$('#details30').hidden=true;
 replyValues.fill('');reply.value='';chooseChannel(0);
 for(const store of [savedFields,savedScopes])Object.keys(store).forEach(k=>delete store[k]);
 briefInput.placeholder='What are you making? Type or use Voice…'
}
$$('#consulting [data-brief]').forEach(link=>{
 link.onclick=()=>{
  chooseService(4,['reviewVideo','auditContent','consultation','ongoing'].indexOf(link.dataset.brief));
  scope.focus({preventScroll:true});
  brief.scrollIntoView({block:'start',behavior:still?'instant':'smooth'})
 }
});
links();

if(!local)fetch('/api/contact',{cache:'no-store'}).then(r=>r.json()).then(r=>{
 if(r.ready===true){enabled=true;reply.required=true;send.textContent='Send brief →';how.textContent='I’ll reply by email or message with scope, timing and a quote.'}
}).catch(()=>{});
brief.onsubmit=async e=>{
 e.preventDefault();stopMic();links();
 if(!briefInput.value.trim()){briefInput.focus();msg.textContent='Write a short brief first.';return}
 if(!enabled){
 window.open('https://mail.google.com/mail/?view=cm&fs=1&to=sitarsky.editing@gmail.com&su=Editing%20project&body='+encodeURIComponent(briefText()),'_blank','noopener');
 msg.textContent='No Gmail? Send your brief via Telegram or WhatsApp below.';return
 }
 send.disabled=true;msg.textContent='Sending…';
 try{
 const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:brief.elements.name.value,reply:replyAddress(),website:brief.elements.website.value,project:projectSummary()}),signal:AbortSignal.timeout(15000)});
 if(!r.ok||!(await r.json()).ok)throw Error();
 msg.textContent='Thanks! Your brief was sent.';brief.reset();resetChoices();links()
 }catch{msg.textContent='Delivery could not be confirmed. Your text is still here. Try Telegram or WhatsApp below.'}
 finally{send.disabled=false}
};

if(location.hash==='#work')requestAnimationFrame(()=>land.scrollIntoView({behavior:'instant'}));
document.querySelectorAll('.social a').forEach(a=>{if(a.href.includes('t.me/')||a.href.includes('wa.me/'))a.addEventListener('click',()=>{links();a.href=a.href.includes('t.me/')?$('#tg').href:$('#wa').href})})
