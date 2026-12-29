// Keep the same cache across releases; version individual asset URLs when they change.
const VERSION='borrowed-lives-offline-v5';
const BASE=new URL('./',self.location.href);
const local=p=>new URL(p,BASE).href;
const cdn='https://cdn.jsdelivr.net/npm/three@0.160.1/';
const vrm='https://cdn.jsdelivr.net/npm/@pixiv/three-vrm@2.1.2/lib/three-vrm.module.js';
const materialFiles=['road','stone','grass','sand','wood','tile','carpet','plaster','brick','concrete','roof','marble'].flatMap(kind=>['color','normal','rough'].map(type=>local('assets/materials-v061/'+kind+'-'+type+'.webp')));
const core=[...materialFiles,local('index.html'),local('manifest.webmanifest'),local('icon.svg'),local('living-minds-v0503.js'),cdn+'build/three.module.js',cdn+'examples/jsm/loaders/GLTFLoader.js',cdn+'examples/jsm/utils/SkeletonUtils.js',cdn+'examples/jsm/utils/BufferGeometryUtils.js',vrm];
const humans=['casual-man','casual-woman','business-man','business-woman','runner-woman','doctor'];
const anime={shino:'beta/Sendagaya_Shino.vrm',shibu:'beta/Sendagaya_Shibu.vrm',vita:'beta/Vita.vrm',fumiriya:'beta/Sakurada_Fumiriya.vrm',vivi:null,victoria:null,darkness:null,hairfemale:'beta/HairSample_Female.vrm',hairmale:'beta/HairSample_Male.vrm',samplea:'stable/AvatarSample_A.vrm',sampleb:'stable/AvatarSample_B.vrm',samplec:'stable/AvatarSample_C.vrm'};
const remoteBase='https://raw.githubusercontent.com/madjin/vrm-samples/master/vroid/';
self.addEventListener('install',e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
function allowed(u){return u.origin===BASE.origin&&u.pathname.startsWith(BASE.pathname)||u.origin==='https://cdn.jsdelivr.net'&&(u.pathname.startsWith('/npm/three@0.160.1/')||u.pathname.startsWith('/npm/@pixiv/three-vrm@2.1.2/')||(u.pathname.startsWith('/npm/@huggingface/transformers@3.8.1/dist/')||u.pathname.startsWith('/npm/@huggingface/transformers@4.3.2/dist/')))||u.origin==='https://raw.githubusercontent.com'&&u.pathname.startsWith('/madjin/vrm-samples/master/vroid/')||u.origin==='https://models.vinish.dev'&&u.pathname.startsWith('/people/')}
self.addEventListener('fetch',e=>{let r=e.request,u=new URL(r.url);if(r.method!=='GET'||!allowed(u))return;if(u.origin===BASE.origin&&u.searchParams.has('blUpdateCheck')){e.respondWith(fetch(r,{cache:'no-store'}));return}e.respondWith((async()=>{let c=await caches.open(VERSION);if(r.mode==='navigate'){if(u.searchParams.has('applyUpdate')){let staged=await c.match(local('index.html'));if(staged)return staged}try{let res=await fetch(r,{cache:'no-cache'});if(res.ok)await c.put(local('index.html'),res.clone());return res}catch(err){return await c.match(local('index.html'))||new Response('Open Borrowed Lives online and download offline files first.',{status:503,headers:{'Content-Type':'text/plain'}})}}let hit=await c.match(r,{ignoreVary:true});if(hit)return hit;let res=await fetch(r);if(res.ok&&res.type!=='opaque'){try{await c.put(r,res.clone())}catch(e){console.warn('Offline cache write failed',e)}}return res})())});
async function cacheFile(c,url,force=false){let hit=!force&&await c.match(url,{ignoreVary:true});if(hit)return true;let r=await fetch(url,{mode:'cors',cache:force?'reload':'default'});if(!r.ok||r.type==='opaque')throw Error('HTTP '+r.status);if(/\.(glb|vrm)(\?|$)/.test(url)){let b=await r.clone().arrayBuffer();if(b.byteLength<20||new DataView(b).getUint32(0,true)!==0x46546c67)throw Error('Invalid model file')}await c.put(url,r);return true}
self.addEventListener('message',e=>{if(e.data?.type!=='DOWNLOAD_OFFLINE')return;let port=e.ports[0];e.waitUntil((async()=>{let c=await caches.open(VERSION),failed=[],done=0,animeOK=[],total=core.length+humans.length+Object.keys(anime).length;const tick=(label)=>port.postMessage({type:'progress',done:++done,total,label});for(const url of core){try{await cacheFile(c,url,url===local('index.html'))}catch(err){failed.push(url.split('/').pop()+': '+err.message)}tick(url.split('/').pop())}for(let n of humans){try{await cacheFile(c,local('assets/'+n+'.glb?v=3'))}catch(err){failed.push(n+': '+err.message)}tick(n)}for(let [n,remote] of Object.entries(anime)){let urls=[local('assets/anime/'+n+'.vrm?v=4')];if(remote)urls.push(remoteBase+remote);for(let u of urls){try{await cacheFile(c,u);animeOK.push(n);break}catch(err){}}tick(n)}if(failed.length===0&&animeOK.length>0){await c.put(local('offline-status.json'),new Response(JSON.stringify({ready:true,anime:animeOK,version:VERSION,materialPack:'v061'}),{headers:{'Content-Type':'application/json'}}));for(let k of await caches.keys())if(k.startsWith('borrowed-lives-offline-')&&k!==VERSION)await caches.delete(k)}port.postMessage({type:'complete',failed,anime:animeOK})})().catch(err=>port.postMessage({type:'error',message:err.message})))});

// Check for releases without re-downloading existing 3D assets; new textures load on demand.
self.addEventListener('message',e=>{
  if(!['CHECK_UPDATE','APPLY_UPDATE'].includes(e.data?.type))return;
  const port=e.ports[0];if(!port)return;
  e.waitUntil((async()=>{
    const c=await caches.open(VERSION);
    const res=await fetch(local('index.html'),{cache:'no-store'});
    if(!res.ok)throw Error('HTTP '+res.status);
    const html=await res.clone().text();
    const match=html.match(/SANDBOX · ([^<]+)/);
    if(!match||!html.includes('Borrowed Lives'))throw Error('Invalid game release');
    const version=match[1].trim(),current=String(e.data.current||'').trim();
    if(e.data.type==='APPLY_UPDATE'){
      await c.put(local('index.html'),res);
      port.postMessage({type:'update',version,available:version!==current,applied:true});
    }else port.postMessage({type:'update',version,available:version!==current,applied:false});
  })().catch(err=>port.postMessage({type:'update-error',message:err.message})));
});

