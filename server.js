const http=require('http'),fs=require('fs'),path=require('path');
const pub=path.join(__dirname,'public');
const types={'.html':'text/html;charset=utf-8','.json':'application/json','.js':'text/javascript','.png':'image/png'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html';
  const f=path.join(pub,p);
  if(!f.startsWith(pub)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end('404');}
  res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'});
  fs.createReadStream(f).pipe(res);
}).listen(process.env.PORT||3000,()=>console.log('Entregaí no ar'));
