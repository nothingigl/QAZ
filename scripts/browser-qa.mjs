import {spawn} from 'node:child_process';
import {mkdir,readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';

const base=process.env.QA_URL||'http://127.0.0.1:3000';
const edge=process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const sleep=(ms)=>new Promise((done)=>setTimeout(done,ms));
const profile=await mkdtemp(join(tmpdir(),'qazbek-qa-'));
const browser=spawn(edge,['--headless','--disable-gpu','--no-first-run','--remote-debugging-port=0',`--user-data-dir=${profile}`,'about:blank'],{stdio:'ignore',windowsHide:true});
let socket;
const failures=[],report=[];
try{
 let port;
 for(let i=0;i<100;i++){try{port=Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]);break;}catch{await sleep(100);}}
 if(!port)throw Error('Edge did not start');
 const targets=await(await fetch(`http://127.0.0.1:${port}/json/list`)).json();
 socket=new WebSocket(targets.find((target)=>target.type==='page').webSocketDebuggerUrl);
 await new Promise((done,reject)=>{socket.addEventListener('open',done,{once:true});socket.addEventListener('error',reject,{once:true});});
 let sequence=0;const pending=new Map();
 socket.addEventListener('message',(event)=>{const result=JSON.parse(event.data);if(result.id){const item=pending.get(result.id);if(item){clearTimeout(item.timer);pending.delete(result.id);result.error?item.reject(Error(JSON.stringify(result.error))):item.resolve(result.result);}}else if(result.method==='Runtime.exceptionThrown')failures.push(result.params.exceptionDetails.text);else if(result.method==='Runtime.consoleAPICalled'&&result.params.type==='error'){const message=result.params.args.map((arg)=>arg.value||arg.description||'').join(' ');if(/hydrat|react error|uncaught/i.test(message))failures.push(message);}});
 const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++sequence;pending.set(id,{resolve,reject,timer:setTimeout(()=>reject(Error(`Timeout: ${method}`)),15000)});socket.send(JSON.stringify({id,method,params}));});
 const evaluate=async(expression)=>{const result=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw Error(JSON.stringify(result.exceptionDetails));return result.result.value;};
 const wait=async(expression)=>{for(let i=0;i<100;i++){if(await evaluate(expression))return;await sleep(50);}throw Error(`Condition failed: ${expression}`);};
 const navigate=async(path)=>{await call('Page.navigate',{url:base+path});await wait(`document.readyState==='complete'&&(location.pathname===${JSON.stringify(path)}||(${JSON.stringify(path)}==="/admin"&&location.pathname==="/admin/login"))`);await evaluate('document.fonts.ready');await sleep(650);};
 await call('Runtime.enable');await call('Page.enable');await mkdir('.qa',{recursive:true});
 for(const locale of ['ru','kk','en','tr']){
  for(const width of [320,375,430,768,1024,1440,1920]){
   await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<768});await navigate('/'+locale);
   const result=await evaluate('({width:innerWidth,scroll:document.documentElement.scrollWidth,lang:document.documentElement.lang,h1:document.querySelectorAll("h1").length,sections:document.querySelectorAll("main section").length})');
   if(result.scroll>result.width||result.lang!==locale||result.h1!==1)throw Error(JSON.stringify(result));
   report.push({locale,width,...result});
   if(locale==='ru'&&[375,1440].includes(width)){const screenshot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile(resolve('.qa',`acceptance-${width}.png`),Buffer.from(screenshot.data,'base64'));}
  }
 }
 await call('Emulation.setDeviceMetricsOverride',{width:375,height:812,deviceScaleFactor:1,mobile:true});await navigate('/ru');
 await evaluate('document.querySelector(".menu-trigger").click()');await wait('!!document.querySelector(".menu-drawer")');
 if(!(await evaluate('document.activeElement.classList.contains("menu-close")')))throw Error('Menu initial focus failed');
 if(!(await evaluate('getComputedStyle(document.querySelector(".mobile-route")).display==="none"')))throw Error('Mobile route visible over menu');
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',modifiers:8});await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',modifiers:8});
 if(!(await evaluate('document.activeElement===document.querySelector(".menu-social a:last-child")')))throw Error('Focus trap failed');
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await wait('!document.querySelector(".menu-drawer")');
 if(!(await evaluate('document.activeElement.classList.contains("menu-trigger")')))throw Error('Focus restoration failed');
 await navigate('/ru/founder');await evaluate('const selector=document.querySelector(".language-select select");selector.value="tr";selector.dispatchEvent(new Event("change",{bubbles:true}))');await wait('location.pathname==="/tr/founder"');
 for(const path of ['/ru/training','/kk/founder','/en/menu','/tr/contact','/admin','/admin/login']){await navigate(path);if(!(await evaluate('document.body.innerText.length>30')))throw Error(`Empty route: ${path}`);}
 await navigate('/ru');await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});await evaluate('document.documentElement.style.zoom=2');if(!(await evaluate('document.documentElement.scrollWidth<=innerWidth')))throw Error('200% zoom overflow');await evaluate('document.documentElement.style.zoom=1');
 const response=await fetch(base+'/ru');if(response.headers.get('x-frame-options')!=='DENY')throw Error('Missing security header');
 const sitemap=await(await fetch(base+'/sitemap.xml')).text();if(!sitemap.includes('/tr/training'))throw Error('Missing sitemap route');
 if((await fetch(base+'/not-a-real-route')).status!==404)throw Error('404 route failed');
 await writeFile('.qa/acceptance.json',JSON.stringify({report,failures,checks:['28 locale/viewport combinations','menu Escape,focus trap and focus restore','mobile route hidden in menu','language preserves page','routes,404,headers,sitemap']},null,2));
 if(failures.length)throw Error(JSON.stringify(failures));
 console.log('Browser QA passed:',report.length,'locale/viewport combinations; menu keyboard,language context,routes,404,headers,sitemap.');
 await call('Browser.close').catch(()=>{});
}finally{socket?.close();browser.kill();await sleep(500);await rm(profile,{recursive:true,force:true}).catch(()=>{});}
