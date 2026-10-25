import {createServer} from 'node:http';
import {gzipSync} from 'node:zlib';
import {readFile,stat} from 'node:fs/promises';
import {resolve,join,extname,sep} from 'node:path';

const root=resolve('out'),index=process.argv.indexOf('--port');
const port=Number(index<0?process.env.PORT||3000:process.argv[index+1]);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.txt':'text/plain; charset=utf-8','.json':'application/json','.xml':'application/xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.ico':'image/x-icon','.woff2':'font/woff2'};
const exists=async(path)=>{try{return (await stat(path)).isFile();}catch{return false;}};
createServer(async(request,response)=>{
  try{
    const pathname=decodeURIComponent(new URL(request.url,'http://localhost').pathname);
    const target=resolve(root,'.'+pathname);
    if(target!==root&&!target.startsWith(root+sep)){response.writeHead(403).end();return;}
    let file;for(const candidate of [target,target.replace(/[\\/]$/,'')+'.html',join(target,'index.html')])if(await exists(candidate)){file=candidate;break;}
    const status=file?200:404;file??=join(root,'404.html');
    const body=await readFile(file),compressed=/\b(?:gzip)\b/.test(request.headers['accept-encoding']||'')&&/\.(html|css|js|txt|json|xml)$/.test(file);
    const payload=compressed?gzipSync(body):body;
    response.writeHead(status,{...(compressed?{'Content-Encoding':'gzip'}:{}),'Vary':'Accept-Encoding','Content-Length':payload.length,'Content-Type':mime[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'",'Cache-Control':pathname.startsWith('/_next/')?'public,max-age=31536000,immutable':'no-cache'});
    response.end(request.method==='HEAD'?undefined:payload);
  }catch{response.writeHead(400).end('Bad request');}
}).listen(port,()=>{console.log(`Local: http://localhost:${port}`);});
