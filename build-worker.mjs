import {build} from 'esbuild';
import {readFileSync,readdirSync,mkdirSync,writeFileSync,copyFileSync} from 'node:fs';
const files={};for(const name of readdirSync('dist/assets'))files['/assets/'+name]={body:readFileSync('dist/assets/'+name).toString('base64'),type:name.endsWith('.css')?'text/css':'text/javascript'};
files['/']={body:readFileSync('dist/index.html').toString('base64'),type:'text/html'};
const result=await build({entryPoints:['worker.js'],bundle:true,write:false,format:'esm',platform:'browser',minify:true});
let code=result.outputFiles[0].text.replace(/export\{[^}]+\};?\s*$/,'');
// Bundle API separately, exposing a stable fetch handler for the asset dispatcher.
const apiBundle=await build({stdin:{contents:"import api from './worker.js'; export const handle=api.fetch;",resolveDir:process.cwd()},bundle:true,write:false,format:'iife',globalName:'FolioAPI',platform:'browser',minify:true});
code=apiBundle.outputFiles[0].text;
code+='\nconst assets='+JSON.stringify(files)+'; export default {async fetch(request,env){if(new URL(request.url).pathname.startsWith("/api/"))return FolioAPI.handle(request,env);const p=new URL(request.url).pathname;const asset=assets[p]||assets["/"];return new Response(Uint8Array.from(atob(asset.body),c=>c.charCodeAt(0)),{headers:{"Content-Type":asset.type+"; charset=utf-8","Cache-Control":p.startsWith("/assets/")?"public,max-age=31536000,immutable":"no-cache"}})}};';
mkdirSync('dist/server',{recursive:true});writeFileSync('dist/server/index.js',code);mkdirSync('dist/.openai',{recursive:true});copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
