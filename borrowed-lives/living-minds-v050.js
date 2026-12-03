// Borrowed Lives v0.50: optional on-device inference. No API calls with user text.
const ROOT='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/';
const MODEL='HuggingFaceTB/SmolLM2-360M-Instruct';
let generator=null,backend='',busy=false;
function send(type,id,extra={}){self.postMessage({type,id,...extra})}
async function ensureModel(id,device){
 if(generator)return;
 send('progress',id,{label:'Loading local inference runtime…'});
 const {pipeline,env}=await import(ROOT+'transformers.min.js');
 env.allowLocalModels=false;env.useBrowserCache=true;
 env.backends.onnx.wasm.numThreads=1;env.backends.onnx.wasm.proxy=false;env.backends.onnx.wasm.wasmPaths=ROOT;
 backend=device==='wasm'?'wasm':(self.navigator.gpu?'webgpu':'wasm');
 if(backend==='webgpu'){send('progress',id,{label:'Checking WebGPU…'});const adapter=await self.navigator.gpu.requestAdapter();if(!adapter)backend='wasm';}
 send('progress',id,{label:'Preparing 360M model · '+backend});
 let last=0;
 generator=await pipeline('text-generation',MODEL,{device:backend,dtype:'q4',progress_callback:p=>{let now=Date.now();if(p.status==='progress'&&now-last<200)return;last=now;let file=String(p.file||p.name||'model').split('/').pop();let percent=Number.isFinite(p.progress)?' '+Math.round(p.progress)+'%':'';send('progress',id,{label:String(p.status||'Loading')+' · '+file+percent})}});
 send('ready',id,{backend});
}
self.onmessage=async e=>{
 let m=e.data;if(!m||!Number.isInteger(m.id)||busy||!['load','reply'].includes(m.type))return;busy=true;
 try{
 await ensureModel(m.id,m.device);
 if(m.type==='load'){send('result',m.id,{text:'',backend});return}
 if(!Array.isArray(m.messages)||m.messages.length>16)throw Error('Invalid conversation');
 send('generating',m.id,{label:'Thinking on this device…'});
 const result=await generator(m.messages,{max_new_tokens:64,do_sample:true,temperature:.72,top_p:.9,repetition_penalty:1.12,return_full_text:false});
 let output=result?.[0]?.generated_text;
 if(Array.isArray(output))output=[...output].reverse().find(x=>x.role==='assistant')?.content;
 if(typeof output!=='string'||!output.trim())throw Error('Empty local response');
 send('result',m.id,{text:output,backend});
 }catch(err){send('error',m.id,{message:String(err?.message||err).slice(0,300),backend})}finally{busy=false}
};