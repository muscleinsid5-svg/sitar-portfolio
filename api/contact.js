const {createHash}=require('node:crypto');
const recent=new Map();
module.exports=async(req,res)=>{
 const key=process.env.RESEND_API_KEY,from=process.env.CONTACT_FROM;
 const ready=!!(key&&from);
 res.setHeader('Cache-Control','no-store');
 const done=(code,obj={ok:false})=>res.status(code).json(obj);
 if(req.method==='GET')return done(200,{ready});
 if(req.method!=='POST')return done(405);
 if(!ready)return done(503);
 if(req.headers.origin!=='https://'+req.headers.host)return done(403);
 if(!/^application\/json\b/i.test(req.headers['content-type']||''))return done(415);
 const {project,reply,name='',website}=req.body||{};
 if(website||![name,project,reply].every(x=>typeof x==='string')||!project.trim()||!reply.trim()||project.length>2600||reply.length>150||name.length>80||/[\r\n]/.test(reply+name))return done(400);
 const now=Date.now();
 for(const [id,obj] of recent)if(now-obj.time>60000)recent.delete(id);
 const ip=req.headers['x-real-ip']||req.socket?.remoteAddress||'unknown';
 const obj=recent.get(ip)||{time:now,n:0};recent.set(ip,obj);
 if(++obj.n>4)return done(429);
 const text=['Project enquiry',name,reply,'',project].join('\n');
 const id=createHash('sha256').update(text+Math.floor(now/600000)).digest('hex');
 try{
 const result=await fetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(9000),headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Idempotency-Key':id},body:JSON.stringify({from,to:['sitarsky.editing@gmail.com'],subject:'SITAR | New project enquiry',text,...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply)?{reply_to:reply}:{})})});
 if(result.ok&&(await result.json()).id)return done(200,{ok:true})
 }catch{}
 return done(502)
};
