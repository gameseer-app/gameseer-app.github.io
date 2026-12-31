import{s as xe,n as pf,a as Rt,c as Ce,r as fe,g as Ni,b as we,x as fn,e as B,d as _e,f as Sn,h as ve,$ as Ye,i as He,j as Uo,k as Fe,l as bt,p as Da,m as mf,o as on,q as Se,t as rt,u as Dt,v as Ze,w as fs,y as Me,z as ne,A as Oe,B as At,C as We,D as ln,E as dt,F as Rs,G as rn,H as ji,I as hf,J as lt,K as gf,L as sr,M as ds,N as Ds,O as Vc,P as yf,Q as bf,R as vf,S as wf,T as $o}from"./figures-BtUWs031.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function oi(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function Ua(e,n="|"){return e.map(t=>Xc(t)).join(n)}function si(e,n){return typeof n=="bigint"?n.toString():n}class kf{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function ps(e){return new kf(e)}function xf(e){return e==null}function Ti(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function _f(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function Bt(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function Ai(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function Mt(e){return Ai(e._zod.def)??e._zod.def.shape}function Kc(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return Bt(this,n,r),r},enumerable:!0,configurable:!0})}function Wc(e,n,t){n in e?Bt(e,n,t):e[n]=t}function ur(e,n,t,r){const o=Mt(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?Kc(e,s,()=>{const a=n._zod.def.shape[s];return r?r(a,s):a}):Wc(e,s,r?r(i.value,s):i.value))}}function zf(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?Kc(e,t,()=>n[t]):Wc(e,t,r.value))}}function Rn(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function Mf(e){return JSON.stringify(e)}function Sf(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Hc="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function ao(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const Pf=ps(()=>{if(ct.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function co(e){if(ao(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(ao(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Yc(e){return co(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const Of=new Set(["string","number","symbol"]);function Er(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Jt(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function X(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function Xc(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function Ef(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const Qc={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},If={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function $f(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return ur(s,e,ms(e,n)),Jt(e,Rn(t,{shape:s,checks:[]}))}function ms(e,n){const t=Mt(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function Nf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(ms(e,n)),i={};return ur(i,e,Reflect.ownKeys(Mt(e)).filter(a=>!s.has(a))),Jt(e,Rn(t,{shape:i,checks:[]}))}function jf(e,n){if(!co(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=Mt(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Jt(e,Rn(e._zod.def,{shape:eu(e,n)}))}function eu(e,n){const t={};return ur(t,e,Reflect.ownKeys(Mt(e))),zf(t,n),t}function Tf(e,n){if(!co(n))throw new Error("Invalid input to safeExtend: expected a plain object");return Jt(e,Rn(e._zod.def,{shape:eu(e,n)}))}function Af(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};ur(t,e,Reflect.ownKeys(Mt(e))),ur(t,n,Reflect.ownKeys(Mt(n)));const r=Rn(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return Jt(e,r)}function qa(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const a=t?new Set(ms(n,t)):void 0,c={};return ur(c,n,Reflect.ownKeys(Mt(n)),e&&((u,l)=>a&&!a.has(l)?u:new e({type:"optional",innerType:u}))),Jt(n,Rn(n._zod.def,{shape:c,checks:[]}))}function Ff(e,n,t){const r=t?new Set(ms(n,t)):void 0,o={};return ur(o,n,Reflect.ownKeys(Mt(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),Jt(n,Rn(n._zod.def,{shape:o}))}function ot(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function Zf(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function hs(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function Jr(e){return typeof e=="string"?e:e?.message}function Ga(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function ii(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function Zr(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:Jr(e.inst?._zod.def?.error?.(e))??Jr(s?.(e))??Jr(n?.error?.(e))??Jr(t.customError?.(e))??Jr(t.localeError?.(e))??"Invalid input",a={};for(const c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(a[c]=e[c]);return a.path??(a.path=[]),a.message=i,n?.reportInput&&(a.input=e.input),a}const Cf=/[\uD800-\uDBFF]/;function Fi(e){const n=e.length;if(!Cf.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function Zi(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function Lf(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function uo(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function Rf(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):Df(e,t,r.value)}}function Ut(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function nu(e,n,t){return Ut(e,n,t,!1)}function tu(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return Ut(this,t,r(this))},set(o){Ut(this,t,o)}})}return n}function Df(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:Ut(this,n,t.bind(this))},set(r){Ut(this,n,r)}})}function Uf(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let Us,Nt=!1;const qf={configurable:!0,get(){Nt=!0}};function $e(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&Us!==e._zod){Us=void 0;return}Us=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,qf);const o=Nt;Nt=!1;try{const s=t(this);return Nt?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),Nt=Nt||o,s}catch(s){throw delete this[n],Nt=Nt||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function Gf(e,n,t,r){const o=Uf(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const Bf="~constantCatch";function Jf(e){const n=()=>e;return n[Bf]=!0,n}var Ba;const qs={value:void 0,enumerable:!1};let Ja="captureStackTrace"in Error?Error:null;function Vf(e){const n=Ja;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return Ja=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function $(e,n,t,r){const o={};function s(p){this.def=p,this.constr=d,this.traits=new Set}s.prototype=o;const i=t,a=i&&new WeakSet;function c(p,f){if(p._zod){if(p._zod.traits.has(e))return}else{qs.value=new s(f);try{Object.defineProperty(p,"_zod",qs)}finally{qs.value=void 0}}if(p._zod.traits.add(e),n(p,f),a){const h=Object.getPrototypeOf(p),y=p._zod.constr.prototype;let g=h;for(;g&&g!==y;)g=Object.getPrototypeOf(g);const b=g??h;a.has(b)||(a.add(b),Rf(b,i))}const m=d.prototype;for(const h in m)Object.prototype.hasOwnProperty.call(m,h)&&(h in p||(p[h]=m[h].bind(p)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function d(p){const f=r?.Parent?Vf(l):this;c(f,p);const m=f._zod.deferred;if(m){for(const y of m)y();f._zod.deferred=void 0}const h=globalThis.__zod_globalConfig?.postProcessor;return h&&h(f),f}return Object.defineProperty(d,"init",{value:c}),Object.defineProperty(d,Symbol.hasInstance,{value:p=>r?.Parent&&p instanceof r.Parent?!0:p?._zod?.traits?.has(e)}),Object.defineProperty(d,"name",{value:e}),d}class ir extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class ru extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(Ba=globalThis).__zod_globalConfig??(Ba.__zod_globalConfig={});const ct=globalThis.__zod_globalConfig;function Vt(e){return e&&Object.assign(ct,e),ct}function Kf(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,si,2)),e.message}function Wf(e){this._zod.message=e}const Hf={get:Kf,set:Wf,enumerable:!0,configurable:!0},Gs={value:void 0,enumerable:!1},Va=new WeakSet([Object.prototype,Error.prototype]),Yf=(e,n)=>{e.name="$ZodError",Gs.value=n,Object.defineProperty(e,"issues",Gs),Gs.value=void 0,Object.defineProperty(e,"message",Hf);const t=Object.getPrototypeOf(e);Va.has(t)||(Va.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},Xf=$("$ZodError",Yf);function Qf(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function ed(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?Qf(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function nd(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(a=>r({issues:a},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const a=[...s,...i.path];if(a.length===0)t._errors.push(n(i));else{let c=t,u=0;for(;u<a.length;){const l=a[u],d=u===a.length-1;if(l==="_errors"){d&&c._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(c,l)||Object.defineProperty(c,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const p=c[l];d&&p._errors.push(n(i)),c=p,u++}}}};return r(e),t}function gs(e,n){return{callee:n?.callee??e,Err:n?.Err}}const Ci=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise)throw new ir;if(a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Zr(u,i,Vt())));throw Hc(c,s?.callee??n),c}return a.value};return n},Li=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise&&(a=await a),a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Zr(u,i,Vt())));throw Hc(c,s?.callee??n),c}return a.value};return n},Ri=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new ir;return s.issues.length?ou(e,s.issues,o):{success:!0,data:s.value}};function ou(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>Zr(o,t,Vt()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const Di=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?ou(e,s.issues,o):{success:!0,data:s.value}},td=Symbol.for("zod.compile.invalid"),rd=Symbol.for("zod.compile.fallback"),od=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==td)return!0;if(r.definite===!0&&t===void 0)return!1}return sd(e,n,t)});function sd(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[rd]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new ir;return s.issues.length===0}const id=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},ad=e=>{const n=Ci(e),t=(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,a,gs(t,i))};return t},cd=e=>{const n=Ci(e),t=(r,o,s,i)=>n(r,o,s,gs(t,i));return t},ud=e=>{const n=Li(e),t=async(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,a,gs(t,i))};return t},ld=e=>{const n=Li(e),t=async(r,o,s,i)=>await n(r,o,s,gs(t,i));return t},fd=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Ri(e)(n,t,o)},dd=e=>(n,t,r)=>Ri(e)(n,t,r),pd=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Di(e)(n,t,o)},md=e=>async(n,t,r)=>Di(e)(n,t,r),hd=/^[cC][0-9a-z]{6,}$/,gd=/^[0-9a-z]+$/,yd=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,bd=/^[0-9a-vA-V]{20}$/,vd=/^[A-Za-z0-9]{27}$/,wd=/^[a-zA-Z0-9_-]{21}$/;function kd(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const xd=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,_d=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Ka=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,zd=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,Md="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function Sd(){return new RegExp(Md,"u")}const Pd=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Od=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,Ed=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Id=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,$d=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Nd=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,jd=/^https?$/,Td=/^\+[1-9]\d{6,14}$/,su="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function Ad(e){return new RegExp(`^${e}$`)}const Fd=Ad(su);function ai(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Zd(e){return new RegExp(`^${ai(e)}$`)}function Cd(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${ai({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${ai({precision:e.precision})}`:t;return new RegExp(`^${su}T(?:${r})$`)}const Ld=/^[\s\S]{0,}$/,Rd=/^-?\d+(?:\.\d+)?$/,Dd=/^(?:true|false)$/i,Ud=/^[^A-Z]*$/,qd=/^[^a-z]*$/,Tn=$("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),Ui=e=>{const n=e.value;return!xf(n)&&n.length!==void 0},Yo={number:"number",bigint:"bigint",object:"date"},iu=$("$ZodCheckLessThan",(e,n)=>{Tn.init(e,n);const t=Yo[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:Yo[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),au=$("$ZodCheckGreaterThan",(e,n)=>{Tn.init(e,n);const t=Yo[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:Yo[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Gd=$("$ZodCheckMultipleOf",(e,n)=>{Tn.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):_f(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),Bd=$("$ZodCheckNumberFormat",(e,n)=>{Tn.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=Qc[n.format];e._zod.check=i=>{const a=i.value;if(t){if(!Number.isInteger(a)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:a,inst:e});return}if(!Number.isSafeInteger(a)){a>0?i.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}a<o&&i.issues.push({origin:"number",input:a,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),a>s&&i.issues.push({origin:"number",input:a,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),Jd=$("$ZodCheckMaxLength",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=Ui),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?Fi(o):s)<=n.maximum)return;const a=Zi(o);r.issues.push({origin:a,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Vd=$("$ZodCheckMinLength",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=Ui),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?Fi(o):s)>=n.minimum)return;const a=Zi(o);r.issues.push({origin:a,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Kd=$("$ZodCheckLengthEquals",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=Ui),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?Fi(o):s;if(i===n.length)return;const a=Zi(o),c=i>n.length;r.issues.push({origin:a,...c?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),ys=$("$ZodCheckStringFormat",(e,n)=>{var t,r;Tn.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),Wd=$("$ZodCheckRegex",(e,n)=>{ys.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),Hd=$("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=Ud),ys.init(e,n)}),Yd=$("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=qd),ys.init(e,n)}),Xd=$("$ZodCheckIncludes",(e,n)=>{Tn.init(e,n);const t=Er(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),Qd=$("$ZodCheckStartsWith",(e,n)=>{Tn.init(e,n);const t=new RegExp(`^${Er(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),ep=$("$ZodCheckEndsWith",(e,n)=>{Tn.init(e,n);const t=new RegExp(`.*${Er(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),np=$("$ZodCheckOverwrite",(e,n)=>{Tn.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class tp{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const rp={major:4,minor:6,patch:7},De=$("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=rp;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(a,c,u)=>{if(a.memo)return a;let l=ot(a),d;for(const p of c){if(p._zod.def.when){if(Zf(a)||!p._zod.def.when(a))continue}else if(l)continue;const f=a.issues.length,m=p._zod.check(a);if(m instanceof Promise&&u?.async===!1)throw new ir;if(d||m instanceof Promise)d=(d??Promise.resolve()).then(async()=>{await m,a.issues.length!==f&&(ii(a.issues,f,e),l||(l=ot(a,f)))});else{if(a.issues.length===f)continue;ii(a.issues,f,e),l||(l=ot(a,f))}}return d?d.then(()=>a):a},i=(a,c,u)=>{if(ot(a))return a.aborted=!0,a;const l=s(c,o,u);if(l instanceof Promise){if(u.async===!1)throw new ir;return l.then(d=>e._zod.parse(d,u))}return e._zod.parse(l,u)};e._zod.run=(a,c)=>{if(c.skipChecks)return e._zod.parse(a,c);if(c.direction==="backward"){const l=e._zod.parse({value:a.value,issues:[]},{...c,skipChecks:!0});return l instanceof Promise?l.then(d=>i(d,a,c)):i(l,a,c)}const u=e._zod.parse(a,c);if(u instanceof Promise){if(c.async===!1)throw new ir;return u.then(l=>s(l,o,c))}return s(u,o,c)}}},{get"~standard"(){return nu(this,"~standard",uu(this))},set"~standard"(e){Ut(this,"~standard",e)}}),cu=(e,n)=>e.issues.length?{issues:e.issues.map(t=>Zr(t,n,Vt()))}:{value:e.value};async function op(e,n){const t={async:!0};return cu(await e._zod.run({value:n,issues:[]},t),t)}function uu(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return cu(r,t)}catch{}return op(e,n)},vendor:"zod",version:1}}const qi=$("$ZodString",(e,n)=>{De.init(e,n),e._zod.pattern=n.pattern??Ld,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),Ue=$("$ZodStringFormat",(e,n)=>{ys.init(e,n),qi.init(e,n)}),sp=$("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=_d),Ue.init(e,n)}),ip=$("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=Ka(r))}else n.pattern??(n.pattern=Ka());Ue.init(e,n)}),ap=$("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=zd),Ue.init(e,n)}),lu=1,Xo=2;function fu(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function cp(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?fu(e)||Xo:up(e,n)}function up(e,n){if(!n.normalize&&n.protocol?.source===jd.source&&!/^https?:\/\//i.test(e))return lu;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??Xo}return new URL(e)}catch{return Xo}}const lp=/[\t\n\r]/g;function Wa(e){return e.replace(lp,"")}function fp(e,n){return n.lastIndex=0,n.test(e.hostname)}function dp(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const pp=$("$ZodURL",(e,n)=>{Ue.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=cp(r,n);if(o===lu){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===Xo){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=Wa(r);return}n.hostname&&!fp(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!dp(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:Wa(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),mp=$("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=Sd()),Ue.init(e,n)}),hp=$("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?wd:kd(n.length)),Ue.init(e,n)}),gp=$("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=hd),Ue.init(e,n)}),yp=$("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=gd),Ue.init(e,n)}),bp=$("$ZodULID",(e,n)=>{n.pattern??(n.pattern=yd),Ue.init(e,n)}),vp=$("$ZodXID",(e,n)=>{n.pattern??(n.pattern=bd),Ue.init(e,n)}),wp=$("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=vd),Ue.init(e,n)}),kp=$("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=Cd(n)),Ue.init(e,n)}),xp=$("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=Fd),Ue.init(e,n)}),_p=$("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=Zd(n)),Ue.init(e,n)}),zp=$("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=xd),Ue.init(e,n)}),Mp=$("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=Pd),Ue.init(e,n)}),Sp=/^[0-9a-fA-F:.]+$/;function du(e){return Sp.test(e)?fu(`http://[${e}]`):!1}const Pp=$("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=Od),Ue.init(e,n),e._zod.check=t=>{du(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),Op=$("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=Ed),Ue.init(e,n)});function Ep(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:du(t)}const Ip=$("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=Id),Ue.init(e,n),e._zod.check=t=>{Ep(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function pu(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const mu=/^[0-9a-zA-Z+/]*={0,2}$/,$p=$("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=mu),Ue.init(e,n),e._zod.check=t=>{pu(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),Gi=/^[A-Za-z0-9_-]*$/;function Np(e){if(!Gi.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return pu(t)}const jp=$("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=Gi),Ue.init(e,n),e._zod.check=t=>{Np(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),Tp=$("$ZodE164",(e,n)=>{n.pattern??(n.pattern=Td),Ue.init(e,n)});function Ap(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const Fp=$("$ZodJWT",(e,n)=>{Ue.init(e,n),e._zod.check=t=>{Ap(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),hu=$("$ZodNumber",(e,n)=>{De.init(e,n),e._zod.pattern=Rd,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),Zp=$("$ZodNumberFormat",(e,n)=>{Bd.init(e,n),hu.init(e,n)}),Cp=$("$ZodBoolean",(e,n)=>{De.init(e,n),e._zod.pattern=Dd,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),Lp=$("$ZodUnknown",(e,n)=>{De.init(e,n),e._zod.parse=t=>t}),Rp=$("$ZodNever",(e,n)=>{De.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function Dp(e,n){const t=Ga(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const a=n(s.value);if(a>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[c,u]of Ga(e._zod.def.checks))if(a>c&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,ii(s.issues,l,e),s}}return o(s,i)}}const Up=e=>Array.isArray(e)?e.length:-1;function Ha(e,n,t){e.issues.length&&n.issues.push(...hs(t,e.issues)),n.value[t]=e.value}const qp=$("$ZodArray",(e,n)=>{De.init(e,n);const t=ct.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],a=o?.abortEarly;for(let c=0;c<s.length;c++){const u=s[c],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(d=>Ha(d,r,c)));else if(Ha(l,r,c),a&&l.issues.length!==0&&ot(l))break}return i.length?Promise.all(i).then(()=>r):r},Dp(e,Up)});function Qo(e,n,t,r,o,s){const i=t in r,a=s==="optional";if(!(!i&&a&&o==="optional")){if(e.issues.length){if(o!==void 0&&a&&!i)return;n.issues.push(...hs(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!a)&&(n.value[t]=void 0):n.value[t]=e.value}}const Gp=[];function gu(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:Gp,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=Ef(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function yu(e,n,t,r,o,s,i){const a=[],c=o.keySet,u=o.catchall._zod,l=u.def.type,d=u.optin,p=u.optout;let f=0;for(const m in n){if(i&&t.issues.length!==f){if(ot(t,f))break;f=t.issues.length}if(c.has(m))continue;if(m==="__proto__"){l==="never"&&a.push(m);continue}if(l==="never"){a.push(m);continue}const h=u.run({value:n[m],issues:[]},r);h instanceof Promise?e.push(h.then(y=>Qo(y,t,m,n,d,p))):Qo(h,t,m,n,d,p)}return a.length&&t.issues.push({code:"unrecognized_keys",keys:a,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const Bp=$("$ZodObject",(e,n)=>{De.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=ps(()=>gu(n));$e(e,"propValues",u=>{const l=u.def.shape,d={};for(const p in l){const f=l[p]._zod;if(f.values){Object.prototype.hasOwnProperty.call(d,p)||Bt(d,p,new Set);for(const m of f.values)d[p].add(m);f.optin!==void 0&&d[p].add(void 0)}}return d});const s=ao,i=n.catchall;let a;const c=ct.memoizer;c?.attach(e),e._zod.parse=(u,l)=>{a??(a=o.value);const d=u.value;if(!s(d))return u.issues.push({expected:"object",code:"invalid_type",input:d,inst:e}),u;u.value=c?c.alloc(e,u,{},l):{};const p=[],f=a.shape,m=l?.abortEarly;let h=u.issues.length;for(const y of a.allKeys){if(m&&u.issues.length!==h){if(ot(u,h))break;h=u.issues.length}if(y==="__proto__")continue;const g=f[y],b=g._zod.optin,k=g._zod.optout,w=g._zod.run({value:d[y],issues:[]},l);w instanceof Promise?p.push(w.then(z=>Qo(z,u,y,d,b,k))):Qo(w,u,y,d,b,k)}return i?yu(p,d,u,l,o.value,e,m===!0):p.length?Promise.all(p).then(()=>u):u}}),Jp=$("$ZodObjectJIT",(e,n)=>{Bp.init(e,n);const t=e._zod.parse,r=ps(()=>gu(n)),o=ct.memoizer,s=f=>{const m=r.value,h=m.symbolKeys,y=new tp(["payload","ctx"],{shape:f,inst:e,memo:o,syms:h}),g=z=>`shape[${z}]._zod.run({ value: input[${z}], issues: [] }, ctx)`,b=(z,_)=>`
          let ${z}_ab = false;
          for (let i = 0; i < ${z}.issues.length; i++) {
            const iss = ${z}.issues[i];
            iss.path = iss.path ? [${_}, ...iss.path] : [${_}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${z}_ab = true;
          }
          if (${z}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;y.write("const input = payload.value;");const k=Object.create(null);let w=0;for(const z of m.allKeys)k[z]=`key_${w++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const z of m.allKeys){if(z==="__proto__")continue;const _=k[z],x=typeof z=="symbol"?`syms[${h.indexOf(z)}]`:Mf(z),P=`${x} in input`,S=f[z],E=S?._zod?.optin,I=E!==void 0,N=S?._zod?.optout==="optional";if(y.write(`const ${_} = ${g(x)};`),I&&N){const F=E==="optional"?`${_}_present`:`${_}.value !== undefined || ${_}_present`;y.write(`
        const ${_}_present = ${P};
        if (!${_}.issues.length || ${_}_present) {
          if (${_}.issues.length) {${b(_,x)}
          }

          if (${F}) {
            newResult[${x}] = ${_}.value;
          }
        }

      `)}else I?(y.write(`
        if (${_}.issues.length) {${b(_,x)}
        }
      `),E==="defaulted"?y.write(`newResult[${x}] = ${_}.value;`):y.write(`
        if (${_}.value !== undefined || ${P}) {
          newResult[${x}] = ${_}.value;
        }
      `)):y.write(`
        const ${_}_present = ${P};
        if (${_}.issues.length) {${b(_,x)}
        }
        if (!${_}_present && !${_}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${x}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${_}_present) {
          newResult[${x}] = ${_}.value;
        }

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const a=ao,c=!ct.jitless,l=c&&Pf.value,d=n.catchall;let p;e._zod.parse=(f,m)=>{p??(p=r.value);const h=f.value;return a(h)?c&&l&&m?.async===!1&&m.jitless!==!0?(i||(i=s(n.shape)),f=i(f,m),d?yu([],h,f,m,p,e,m?.abortEarly===!0):f):t(f,m):(f.issues.push({expected:"object",code:"invalid_type",input:h,inst:e}),f)}});function Ya(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!ot(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>Zr(i,r,Vt())))}),n)}const bu=$("$ZodUnion",(e,n)=>{De.init(e,n),$e(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),$e(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),$e(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),$e(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>Ti(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const a of n.options){const c=a._zod.run({value:r.value,issues:[]},o);if(c instanceof Promise)i.push(c),s=!0;else{if(c.issues.length===0)return c;i.push(c)}}return s?Promise.all(i).then(a=>Ya(a,r,e,o)):Ya(i,r,e,o)}});function Vp(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const Kp=$("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,bu.init(e,n);const t=e._zod.parse;$e(e,"propValues",o=>{const s={};let i=0;for(const a of o.def.options){const c=a._zod.propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);c[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(c)){Object.prototype.hasOwnProperty.call(s,u)||Bt(s,u,new Set);for(const d of l)s[u].add(d)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=Ai(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=ps(()=>Vp(n));e._zod.parse=(o,s)=>{const i=o.value;if(!ao(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const a=i?.[n.discriminator],c=r.value.get(a);return c&&(a!==void 0||s.direction!=="backward")?c._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),Wp=$("$ZodIntersection",(e,n)=>{De.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([c,u])=>Xa(t,c,u)):Xa(t,s,i)}});function ci(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(co(e)&&co(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=ci(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=ci(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function Xa(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let d;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),d=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const p=String(u.path[0]);s.has(p)||s.set(p,u),d=[p]}else return!1;for(const p of d)r.has(p)||r.set(p,{}),r.get(p)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const a=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(a.length){const u=o?a.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of a)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const c=ci(n.value,t.value);if(!c.valid){if(ot(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}const Hp=$("$ZodTuple",(e,n)=>{De.init(e,n);const t=n.items,r=ct.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const a=[],c=Qa(t,"optin"),u=Qa(t,"optout");if(!n.rest){if(i.length<c)return o.issues.push({code:"too_small",minimum:c,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),d=n.rest?s?.abortEarly:void 0;let p=!1;for(let f=0;f<t.length;f++){const m=t[f]._zod.run({value:i[f],issues:[]},s);m instanceof Promise?a.push(m.then(h=>{l[f]=h})):(l[f]=m,d&&!p&&m.issues.length&&(p=ot(m)))}if(n.rest&&!p){let f=t.length-1;const m=i.slice(t.length);let h=o.issues.length;for(const y of m){if(d&&o.issues.length!==h){if(ot(o,h))break;h=o.issues.length}f++;const g=n.rest._zod.run({value:y,issues:[]},s);g instanceof Promise?a.push(g.then(b=>ec(b,o,f))):ec(g,o,f)}}return a.length?Promise.all(a).then(()=>nc(l,o,t,i,u)):nc(l,o,t,i,u)}});function Qa(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function ec(e,n,t){e.issues.length&&n.issues.push(...hs(t,e.issues)),n.value[t]=e.value}function nc(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],a=s<r.length;if(!a&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!a&&s>=o){n.value.length=s;break}n.issues.push(...hs(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const Yp=$("$ZodEnum",(e,n)=>{De.init(e,n);const t=oi(n.entries),r=new Set(t);e._zod.values=r,$e(e,"pattern",o=>{const s=oi(o.def.entries).filter(i=>Of.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>Er(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),Xp=$("$ZodLiteral",(e,n)=>{De.init(e,n);const t=new Set(n.values);e._zod.values=t,$e(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?Er(s):s?Er(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),Qp=$("$ZodTransform",(e,n)=>{De.init(e,n),e._zod.optin="optional",ct.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new ru(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new ir;return t.value=o,t}});function tc(e,n){return e.value=n.issues.length?void 0:n.value,e}const vu=$("$ZodOptional",(e,n)=>{De.init(e,n),$e(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",$e(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),$e(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Ti(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>tc(t,s)):tc(t,o)}return n.innerType._zod.run(t,r)}}),em=$("$ZodExactOptional",(e,n)=>{vu.init(e,n),$e(e,"values",t=>t.def.innerType._zod.values),$e(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),nm=$("$ZodNullable",(e,n)=>{De.init(e,n),$e(e,"optin",t=>t.def.innerType._zod.optin),$e(e,"optout",t=>t.def.innerType._zod.optout),$e(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Ti(r.source)}|null)$`):void 0}),$e(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),tm=$("$ZodDefault",(e,n)=>{De.init(e,n),e._zod.optin="defaulted",$e(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>rc(s,n)):rc(o,n)}});function rc(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const rm=$("$ZodPrefault",(e,n)=>{De.init(e,n),e._zod.optin="defaulted",$e(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),om=$("$ZodNonOptional",(e,n)=>{De.init(e,n),$e(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>oc(s,e)):oc(o,e)}});function oc(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function sc(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>Zr(o,r,Vt()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const sm=$("$ZodCatch",(e,n)=>{De.init(e,n),$e(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),$e(e,"optout",t=>t.def.innerType._zod.optout),$e(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>sc(t,s,n,r)):sc(t,o,n,r)}}),im=$("$ZodPipe",(e,n)=>{De.init(e,n),$e(e,"values",t=>t.def.in._zod.values),$e(e,"optin",t=>t.def.in._zod.optin),$e(e,"optout",t=>t.def.out._zod.optout),$e(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>No(i,n.in,r)):No(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>No(s,n.out,r)):No(o,n.out,r)}});function No(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const am=$("$ZodReadonly",(e,n)=>{De.init(e,n),$e(e,"propValues",t=>t.def.innerType._zod.propValues),$e(e,"values",t=>t.def.innerType._zod.values),$e(e,"optin",t=>t.def.innerType?._zod?.optin),$e(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(ic):ic(o)}});function ic(e){return e.memo||(e.value=Object.freeze(e.value)),e}const cm=$("$ZodCustom",(e,n)=>{Tn.init(e,n),De.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>ac(s,t,r,e));ac(o,t,r,e)}});function ac(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(uo(o))}}class um extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const ui="~memo",cc=[];function wu(e){return e!==null&&typeof e=="object"}function Bs(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const ku=new WeakMap,Hr=0,qo=1,to=2;function Go(e,n,t){const r=ku.get(e);if(r!==void 0)return r?to:Hr;if(n.has(e))return to;n.add(e);let o=Hr;const s=l=>{if(o!==to&&l?._zod){const d=Go(l,n);d>o&&(o=d)}},i=(l,d)=>{let p=Hr;for(const f of Reflect.ownKeys(l)){const m=Object.getOwnPropertyDescriptor(l,f);if(!m.enumerable)continue;const h=m.get?qo:m.value?._zod?Go(m.value,n):Hr;h>p&&(p=h)}return p},a=l=>{l>o&&(o=l)},c=e._zod.def;switch(c.type){case"object":{const l=Ai(c);a(l?i(l):qo),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const l of c.items)s(l);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const l of c.options)s(l);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const l=c._cachedInner??void 0;a(l?Go(l,n):qo);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in c){const d=Object.getOwnPropertyDescriptor(c,l);if(!d||d.get)continue;const p=d.value;if(!(!p||typeof p!="object")){if(p._zod)s(p);else if(Array.isArray(p))for(const f of p)s(f)}}}return n.delete(e),lm(e,o)}function lm(e,n){return n!==qo&&ku.set(e,n===to),n}function fm(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let jo;const To=[],dm={alloc(e,n,t){const r=jo;if(!r)return t;jo=void 0;const o={value:t,issues:null};return r.set(n.value,o),To.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&mm(s,o.value))throw new um;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,a=(c,u)=>{if(t===void 0){const g=Go(e,new Set);if(g===Hr)return e._zod.parse=i,e._zod.run===a&&(e._zod.run=i),i(c,u);g===to||r?t=!0:r=!0}const l=c.value;if(!wu(l))return i(c,u);let d=u[ui];d||(d={buckets:new WeakMap,backEdges:void 0},u[ui]=d);let p;o===u?p=s:(p=fm(d,e),o=u,s=p);const f=p.get(l);if(f)return c.value=f.value,f.issues?f.issues.length&&c.issues.push(...Bs(f.issues)):(c.memo=!0,d.backEdges??(d.backEdges=new WeakSet),d.backEdges.add(f.value)),c;jo=p;const m=To.length,h=i(c,u);jo=void 0;const y=To.length>m?To.pop():void 0;return h instanceof Promise?h.then(g=>(y&&(y.issues=g.issues.length?Bs(g.issues):cc),g)):(y&&(y.issues=h.issues.length?Bs(h.issues):cc),h)};e._zod.parse=a,e._zod.run===i&&(e._zod.run=a)})}};function pm(){return dm}function mm(e,n){const t=e[ui]?.backEdges;return t!==void 0&&wu(n)&&t.has(n)}const hm=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),a=Lf(s.input),c=o(a,s.input);return`Invalid input: expected ${i}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Xc(s.values[0])}`:`Invalid option: expected one of ${Ua(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",a=n(s.origin);return a?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${a.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",a=n(s.origin);return a?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${a.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${Ua(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(a=>`'${a}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function gm(){return{localeError:hm()}}var uc;class ym{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function bm(){return new ym}(uc=globalThis).__zod_globalRegistry??(uc.__zod_globalRegistry=bm());const Yr=globalThis.__zod_globalRegistry;function xu(e){return e.checks&&(e.checks=[...e.checks]),e}function vm(e,n){return new e(xu({type:"string",...X(n)}))}function wm(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...X(n)})}function km(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...X(n)})}function xm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...X(n)})}function _m(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...X(n)})}function zm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...X(n)})}function Mm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...X(n)})}function Sm(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...X(n)})}function Pm(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...X(n)})}function Om(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...X(n)})}function Em(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...X(n)})}function Im(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...X(n)})}function $m(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...X(n)})}function Nm(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...X(n)})}function jm(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...X(n)})}function Tm(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...X(n)})}function Am(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...X(n)})}function Fm(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...X(n)})}function Zm(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...X(n)})}function Cm(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...X(n)})}function Lm(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...X(n)})}function Rm(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...X(n)})}function Dm(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...X(n)})}function Um(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...X(n)})}function qm(e,n){return new e({type:"string",format:"date",check:"string_format",...X(n)})}function Gm(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...X(n)})}function Bm(e,n){return new e({type:"string",format:"duration",check:"string_format",...X(n)})}function Jm(e,n){return new e(xu({type:"number",checks:[],...X(n)}))}function Vm(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...X(n)})}function Km(e,n){return new e({type:"boolean",...X(n)})}function Wm(e){return new e({type:"unknown"})}function Hm(e,n){return new e({type:"never",...X(n)})}function lc(e,n){return new iu({check:"less_than",...X(n),value:e,inclusive:!1})}function Js(e,n){return new iu({check:"less_than",...X(n),value:e,inclusive:!0})}function fc(e,n){return new au({check:"greater_than",...X(n),value:e,inclusive:!1})}function Vs(e,n){return new au({check:"greater_than",...X(n),value:e,inclusive:!0})}function dc(e,n){return new Gd({check:"multiple_of",...X(n),value:e})}function _u(e,n){return new Jd({check:"max_length",...X(n),maximum:e})}function es(e,n){return new Vd({check:"min_length",...X(n),minimum:e})}function zu(e,n){return new Kd({check:"length_equals",...X(n),length:e})}function Ym(e,n){return new Wd({check:"string_format",format:"regex",...X(n),pattern:e})}function Xm(e){return new Hd({check:"string_format",format:"lowercase",...X(e)})}function Qm(e){return new Yd({check:"string_format",format:"uppercase",...X(e)})}function eh(e,n){return new Xd({check:"string_format",format:"includes",...X(n),includes:e})}function nh(e,n){return new Qd({check:"string_format",format:"starts_with",...X(n),prefix:e})}function th(e,n){return new ep({check:"string_format",format:"ends_with",...X(n),suffix:e})}function Cr(e){return new np({check:"overwrite",tx:e})}function rh(e){return Cr(n=>n.normalize(e))}function oh(){return Cr(e=>e.trim())}function sh(){return Cr(e=>e.toLowerCase())}function ih(){return Cr(e=>e.toUpperCase())}function ah(){return Cr(e=>Sf(e))}function ch(e,n,t){return new e({type:"array",element:n,...X(t)})}function uh(e,n,t){return new e({type:"custom",check:"custom",fn:n,...X(t)})}function lh(e,n){const t=fh(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(uo(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(uo(s))}},e(r.value,r)),n);return t}function fh(e,n){const t=new Tn({check:"custom",...X(n)});return t._zod.check=e,t}function ro(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&Bt(e,r,t[r]);return e}function Mu(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??Yr,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function qt(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function an(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const a=e._zod.toJSONSchema?.();if(a)i.schema=a;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const p=i.schema,f=n.processors[o.type];if(!f)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);f(e,n,p,l)}const d=e._zod.parent;d&&(i.ref||(i.ref=d),an(d,n,l),n.seen.get(d).isParent=!0)}const c=n.metadataRegistry.get(e);return c&&ro(i.schema,c),n.io==="input"&&Mn(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function pc(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function Su(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const a=e.metadataRegistry.get(i[0])?.id;if(a){const c=r.get(a);if(c&&c!==i[0])throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(a,i[0])}}const o=i=>{const a=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const d=e.external.registry.get(i[0])?.id,p=e.external.uri??(m=>m);if(d)return{ref:p(d)};const f=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=f,{defId:f,ref:`${p("__shared")}#/${a}/${pc(f)}`}}const c="#",u=`${c}/${a}/`;if(i[1]===t&&!i[1].schema.id)return{ref:c};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+pc(l)}},s=i=>{if(i[1].schema.$ref)return;const a=i[1],{ref:c,defId:u}=o(i);a.def={...a.schema},u&&(a.defId=u);const l=a.schema;for(const d in l)delete l[d];l.$ref=c};if(e.cycles==="throw")for(const i of e.seen.entries()){const a=i[1];if(a.cycle)throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const a=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(a.cycle){s(i);continue}a.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function Pu(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;Pu(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const Ou=new Set(["type","properties","required","additionalProperties"]),mc=["oneOf","anyOf"];function hc(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function li(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!Ou.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const a=[];for(const u of n){const l=u.properties?.[i]??hc(u);l!=null&&(a.some(d=>JSON.stringify(d)===JSON.stringify(l))||a.push(l))}const c=a.length===1?a[0]:li(a)??{allOf:a};Bt(t,i,c)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const a=hc(i);a&&!s.some(c=>JSON.stringify(c)===JSON.stringify(a))&&s.push(a)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function dh(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of Ou)if(o in e)return;const t=n.filter(o=>mc.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=li(n);else{const o=t[0],s=mc.find(c=>Array.isArray(o[c]));if(Object.keys(o).length!==1)return;const i=n.filter(c=>c!==o),a=o[s].map(c=>li([...i,c]));if(a.some(c=>!c))return;r={[s]:a}}r&&(delete e.allOf,ro(e,r))}function Eu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=a=>{const c=e.seen.get(a);if(c.ref===null)return;const u=c.def??c.schema,l={...u},d=c.ref;if(c.ref=null,d){r(d);const f=e.seen.get(d),m=f.schema;if(m.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(m)):ro(u,m),ro(u,l),a._zod.parent===d)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(m.$ref&&f.def)for(const y in u)y==="$ref"||y==="allOf"||y in f.def&&JSON.stringify(u[y])===JSON.stringify(f.def[y])&&delete u[y]}const p=a._zod.parent;if(p&&p!==d){r(p);const f=e.seen.get(p);if(f?.schema.$ref&&(u.$ref=f.schema.$ref,f.def))for(const m in u)m==="$ref"||m==="allOf"||m in f.def&&JSON.stringify(u[m])===JSON.stringify(f.def[m])&&delete u[m]}e.override({zodSchema:a,jsonSchema:u,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const a of[...e.seen.entries()].reverse())r(a[0]);if(e.target!=="openapi-3.0")for(const a of e.seen.entries())Pu(a[1].def??a[1].schema);for(const a of e.deferred)a();if(e.intersections.length){const a=new Map;for(const c of e.seen.values())for(const u of[c.schema,c.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const d=a.get(l);d?d.push(u):a.set(l,[u])}for(const c of e.intersections)for(const u of a.get(c)??[])dh(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const a=e.external.registry.get(n)?.id;if(!a)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(a)}ro(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const a of e.seen.entries()){const c=a[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,Bt(i,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const a=JSON.parse(JSON.stringify(o));return Object.defineProperty(a,"~standard",{value:{...n["~standard"],jsonSchema:{input:ns(n,"input",e.processors),output:ns(n,"output",e.processors)}},enumerable:!1,writable:!1}),a}catch{throw new Error("Error converting schema to JSON.")}}function Mn(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return Mn(r.element,t);if(r.type==="set")return Mn(r.valueType,t);if(r.type==="lazy")return Mn(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return Mn(r.innerType,t);if(r.type==="intersection")return Mn(r.left,t)||Mn(r.right,t);if(r.type==="record"||r.type==="map")return Mn(r.keyType,t)||Mn(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:Mn(r.in,t)||Mn(r.out,t);if(r.type==="object"){for(const o in r.shape)if(Mn(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(Mn(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(Mn(o,t))return!0;return!!(r.rest&&Mn(r.rest,t))}return!1}const ph=(e,n={})=>t=>{const r=Mu({...t,processors:n});return an(e,r),Su(r,e),Eu(r,e)},ns=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=Mu({...o??{},target:s,io:n,processors:t});return an(e,i),Su(i,e),Eu(i,e)},Ir=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},$r=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},gc=(e,n)=>{Ir(e,"minimum",n),$r(e,"maximum",n)},Iu=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},$u=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},Nu=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},ju=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},yc=(e,n)=>Ir(e,"minimum",n.minimum),bc=(e,n)=>$r(e,"maximum",n.maximum),vc=e=>(n,t)=>{ju(n,t.format);const[r,o]=e[t.format];Ir(n,"minimum",r),$r(n,"maximum",o)},mh={greater_than:(e,n)=>Ir(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>$r(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>Iu(e,n.value),number_format:vc(Qc),bigint_format:vc(If),min_length:yc,max_length:bc,length_equals:(e,n)=>gc(e,n.length),min_size:yc,max_size:bc,size_equals:(e,n)=>gc(e,n.size),string_format:(e,n)=>{ju(e,n.format),n.pattern&&$u(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>Nu(e,n.mime)};function st(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)mh[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&Ir(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&Ir(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&$r(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&$r(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&Iu(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&Nu(n,o.mime);for(const s of o.patterns??[])$u(n,s);return n}const hh={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},gh=new Map([[mu,$d],[Gi,Nd]]),yh=e=>gh.get(e)??e,bh=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:a,patterns:c,contentEncoding:u,laxFormat:l}=st(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),a&&(o.format=hh[a]??a,o.format===""&&delete o.format,(a==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),c&&c.size>0){const d=[...c].map(yh);d.length===1?o.pattern=d[0].source:d.length>1&&(o.allOf=[...d.map(p=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:p.source}))])}},vh=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:a,exclusiveMaximum:c,exclusiveMinimum:u,isInt:l}=st(e);o.type=l?"integer":"number";const d=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),p=typeof c=="number"&&c<=(i??Number.POSITIVE_INFINITY),f=n.target==="draft-04"||n.target==="openapi-3.0";if(d?f?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),p?f?(o.maximum=c,o.exclusiveMaximum=!0):o.exclusiveMaximum=c:typeof i=="number"&&(o.maximum=i),a){const m=new Set;for(const g of a)Number.isFinite(g)&&g!==0?m.add(Math.abs(g)):qt(e,n,o,r,`A multipleOf divisor of ${g} cannot be represented in JSON Schema`);const[h,...y]=m;h!==void 0&&(o.multipleOf=h),y.length&&(o.allOf=[...o.allOf??[],...y.map(g=>({multipleOf:g}))])}},wh=(e,n,t,r)=>{t.type="boolean"},kh=(e,n,t,r)=>{t.not={}},xh=(e,n,t,r)=>{},_h=(e,n,t,r)=>{const o=e._zod.def,s=oi(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},zh=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(qt(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(qt(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},Mh=(e,n,t,r)=>{qt(e,n,t,r,"Custom types cannot be represented in JSON Schema")},Sh=(e,n,t,r)=>{qt(e,n,t,r,"Transforms cannot be represented in JSON Schema")},Ph=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:a}=st(e);typeof i=="number"&&(o.minItems=i),typeof a=="number"&&(o.maxItems=a),o.type="array",o.items=an(s.element,n,{...r,path:[...r.path,"items"]})};function ts(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?ts(n.out):n.type==="catch"?ts(n.innerType):e._zod.optin}const Oh=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&qt(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)Bt(o.properties,u,an(i[u],n,{...r,path:[...r.path,"properties",u]}));const c=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?ts(l)===void 0:l._zod.optout===void 0)&&c.push(u)}c.length>0&&(o.required=c),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=an(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},Eh=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((a,c)=>an(a,n,{...r,path:[...r.path,s?"oneOf":"anyOf",c]}));s?t.oneOf=i:t.anyOf=i},Ih=(e,n,t,r)=>{const o=e._zod.def,s=an(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=an(o.right,n,{...r,path:[...r.path,"allOf",1]}),a=u=>"allOf"in u&&Object.keys(u).length===1,c=[...a(s)?s.allOf:[s],...a(i)?i.allOf:[i]];t.allOf=c,n.intersections.push(c)},$h=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",a=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",c=s.items.map((h,y)=>an(h,n,{...r,path:[...r.path,i,y]})),u=s.rest?an(s.rest,n,{...r,path:[...r.path,a,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const h=s.items[l-1];if(!(n.io==="input"?ts(h)!==void 0:h._zod.optout==="optional"))break;l--}const d=s.items.length,p=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=c,p?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),p&&(o.maxItems=d)):n.target==="openapi-3.0"?(o.items={anyOf:c},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),p&&(o.maxItems=d)):(o.items=c,p?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),p&&(o.maxItems=d));const{minimum:f,maximum:m}=st(e);typeof f=="number"&&(o.minItems=f),typeof m=="number"&&(o.maxItems=m)},Nh=(e,n,t,r)=>{const o=e._zod.def,s=an(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},jh=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},Bi=Symbol();function Tu(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(a,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(qt(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),Bi):JSON.parse(i)}const Th=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=Tu(o.defaultValue,e,n,t,r);i!==Bi&&(t.default=i)},Ah=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=Tu(o.defaultValue,e,n,t,r);i!==Bi&&(t._prefault=i)},Fh=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{qt(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},Zh=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;an(i,n,r);const a=n.seen.get(e);a.ref=i},Ch=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},Au=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},wc=new WeakSet([Object.prototype,Error.prototype]);function Ao(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const Lh=(e,n)=>{Xf.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);wc.has(t)||(wc.add(t),Ao(t,"format",r=>o=>nd(r,o)),Ao(t,"flatten",r=>o=>ed(r,o)),Ao(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,si,2)}),Ao(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,si,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Jn=$("ZodError",Lh,void 0,{Parent:Error}),Rh=Ci(Jn),Dh=Li(Jn),Uh=Ri(Jn),qh=Di(Jn),Gh=ad(Jn),Bh=cd(Jn),Jh=ud(Jn),Vh=ld(Jn),Kh=fd(Jn),Wh=dd(Jn),Hh=pd(Jn),Yh=md(Jn);function Xh(){ct.localeError||Vt(gm())}function bs(){ct.memoizer||Vt({memoizer:pm()})}const Ge=$("ZodType",(e,n)=>(Xh(),De.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(Rn(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return Jt(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(X0(e,n))},superRefine(e,n){return this.check(Q0(e,n))},overwrite(e){return this.check(Cr(e))},optional(){return xc(this)},exactOptional(){return L0(this)},nullable(){return _c(this)},nullish(){return xc(_c(this))},nonoptional(e){return B0(this,e)},array(){return zr(this)},or(e){return I0([this,e])},and(e){return T0(this,e)},transform(e){return zc(this,C0(e))},default(e){return U0(this,e)},prefault(e){return G0(this,e)},catch(e){return V0(this,e)},pipe(e){return zc(this,e)},readonly(){return H0(this)},describe(e){const n=this.clone();return Yr.add(n,{description:e}),n},meta(...e){if(e.length===0)return Yr.get(this);const n=this.clone();return Yr.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return nu(this,"~standard",{...uu(this),jsonSchema:{input:ns(this,"input"),output:ns(this,"output")}})},set"~standard"(e){Ut(this,"~standard",e)},parse:function e(n,t){return Rh(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await Dh(this,n,t,{callee:e})},safeParse(e,n){return Uh(this,e,n)},async safeParseAsync(e,n){return qh(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){Ut(this,"spa",e)},validate(e,n){return od(this,e,n)},validateAsync(e,n){return id(this,e,n)},encode:function e(n,t){return Gh(this,n,t,{callee:e})},decode:function e(n,t){return Bh(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await Jh(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await Vh(this,n,t,{callee:e})},safeEncode(e,n){return Kh(this,e,n)},safeDecode(e,n){return Wh(this,e,n)},async safeEncodeAsync(e,n){return Hh(this,e,n)},async safeDecodeAsync(e,n){return Yh(this,e,n)},toJSONSchema(e){return ph(this,{})(e)},get description(){return Yr.get(this)?.description},get _def(){return this._zod.def}}),Fu=$("_ZodString",(e,n)=>{qi.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>bh(e,t,r)},tu({format:e=>st(e).format??null,minLength:e=>st(e).minimum??null,maxLength:e=>st(e).maximum??null},{regex(...e){return this.check(Ym(...e))},includes(...e){return this.check(eh(...e))},startsWith(...e){return this.check(nh(...e))},endsWith(...e){return this.check(th(...e))},min(...e){return this.check(es(...e))},max(...e){return this.check(_u(...e))},length(...e){return this.check(zu(...e))},nonempty(...e){return this.check(es(1,...e))},lowercase(e){return this.check(Xm(e))},uppercase(e){return this.check(Qm(e))},trim(){return this.check(oh())},normalize(...e){return this.check(rh(...e))},toLowerCase(){return this.check(sh())},toUpperCase(){return this.check(ih())},slugify(){return this.check(ah())}})),Qh=$("ZodString",(e,n)=>{qi.init(e,n),Fu.init(e,n)},{email(e){return this.check(wm(o0,e))},url(e){return this.check(Sm(i0,e))},jwt(e){return this.check(Dm(k0,e))},emoji(e){return this.check(Pm(a0,e))},guid(e){return this.check(km(s0,e))},uuid(e){return this.check(xm(Fo,e))},uuidv4(e){return this.check(_m(Fo,e))},uuidv6(e){return this.check(zm(Fo,e))},uuidv7(e){return this.check(Mm(Fo,e))},nanoid(e){return this.check(Om(c0,e))},cuid(e){return this.check(Em(u0,e))},cuid2(e){return this.check(Im(l0,e))},ulid(e){return this.check($m(f0,e))},base64(e){return this.check(Cm(b0,e))},base64url(e){return this.check(Lm(v0,e))},xid(e){return this.check(Nm(d0,e))},ksuid(e){return this.check(jm(p0,e))},ipv4(e){return this.check(Tm(m0,e))},ipv6(e){return this.check(Am(h0,e))},cidrv4(e){return this.check(Fm(g0,e))},cidrv6(e){return this.check(Zm(y0,e))},e164(e){return this.check(Rm(w0,e))},datetime(e){return this.check(Um(e0,e))},date(e){return this.check(qm(n0,e))},time(e){return this.check(Gm(t0,e))},duration(e){return this.check(Bm(r0,e))}});function Zu(e){return vm(Qh,e)}const Be=$("ZodStringFormat",(e,n)=>{Ue.init(e,n),Fu.init(e,n)}),e0=$("ZodISODateTime",(e,n)=>{kp.init(e,n),Be.init(e,n)}),n0=$("ZodISODate",(e,n)=>{xp.init(e,n),Be.init(e,n)}),t0=$("ZodISOTime",(e,n)=>{_p.init(e,n),Be.init(e,n)}),r0=$("ZodISODuration",(e,n)=>{zp.init(e,n),Be.init(e,n)}),o0=$("ZodEmail",(e,n)=>{ap.init(e,n),Be.init(e,n)}),s0=$("ZodGUID",(e,n)=>{sp.init(e,n),Be.init(e,n)}),Fo=$("ZodUUID",(e,n)=>{ip.init(e,n),Be.init(e,n)}),i0=$("ZodURL",(e,n)=>{pp.init(e,n),Be.init(e,n)}),a0=$("ZodEmoji",(e,n)=>{mp.init(e,n),Be.init(e,n)}),c0=$("ZodNanoID",(e,n)=>{hp.init(e,n),Be.init(e,n)}),u0=$("ZodCUID",(e,n)=>{gp.init(e,n),Be.init(e,n)}),l0=$("ZodCUID2",(e,n)=>{yp.init(e,n),Be.init(e,n)}),f0=$("ZodULID",(e,n)=>{bp.init(e,n),Be.init(e,n)}),d0=$("ZodXID",(e,n)=>{vp.init(e,n),Be.init(e,n)}),p0=$("ZodKSUID",(e,n)=>{wp.init(e,n),Be.init(e,n)}),m0=$("ZodIPv4",(e,n)=>{Mp.init(e,n),Be.init(e,n)}),h0=$("ZodIPv6",(e,n)=>{Pp.init(e,n),Be.init(e,n)}),g0=$("ZodCIDRv4",(e,n)=>{Op.init(e,n),Be.init(e,n)}),y0=$("ZodCIDRv6",(e,n)=>{Ip.init(e,n),Be.init(e,n)}),b0=$("ZodBase64",(e,n)=>{$p.init(e,n),Be.init(e,n)}),v0=$("ZodBase64URL",(e,n)=>{jp.init(e,n),Be.init(e,n)}),w0=$("ZodE164",(e,n)=>{Tp.init(e,n),Be.init(e,n)}),k0=$("ZodJWT",(e,n)=>{Fp.init(e,n),Be.init(e,n)}),Cu=$("ZodNumber",(e,n)=>{hu.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>vh(e,t,r,o),e.isFinite=!0},tu({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=st(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=st(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=st(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>st(e).format??null},{gt(e,n){return this.check(fc(e,n))},gte(e,n){return this.check(Vs(e,n))},min(e,n){return this.check(Vs(e,n))},lt(e,n){return this.check(lc(e,n))},lte(e,n){return this.check(Js(e,n))},max(e,n){return this.check(Js(e,n))},int(e){return this.check(fi(e))},safe(e){return this.check(fi(e))},positive(e){return this.check(fc(0,e))},nonnegative(e){return this.check(Vs(0,e))},negative(e){return this.check(lc(0,e))},nonpositive(e){return this.check(Js(0,e))},multipleOf(e,n){return this.check(dc(e,n))},step(e,n){return this.check(dc(e,n))},finite(){return this}}));function x0(e){return Jm(Cu,e)}const _0=$("ZodNumberFormat",(e,n)=>{Zp.init(e,n),Cu.init(e,n)});function fi(e){return Vm(_0,e)}const z0=$("ZodBoolean",(e,n)=>{Cp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>wh(e,t,r)});function M0(e){return Km(z0,e)}const S0=$("ZodUnknown",(e,n)=>{Lp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>xh()});function kc(){return Wm(S0)}const P0=$("ZodNever",(e,n)=>{Rp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>kh(e,t,r)});function Lu(e){return Hm(P0,e)}const O0=$("ZodArray",(e,n)=>{bs(),qp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ph(e,t,r,o),e.element=n.element},{min(e,n){return this.check(es(e,n))},nonempty(e){return this.check(es(1,e))},max(e,n){return this.check(_u(e,n))},length(e,n){return this.check(zu(e,n))},unwrap(){return this.element}});function zr(e,n){return ch(O0,e,n)}const Ru=$("ZodObject",(e,n)=>{bs(),Jp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Oh(e,t,r,o),Gf(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return nn(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Rn(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Rn(this._zod.def,{catchall:kc()}))},loose(){return this.clone(Rn(this._zod.def,{catchall:kc()}))},strict(){return this.clone(Rn(this._zod.def,{catchall:Lu()}))},strip(){return this.clone(Rn(this._zod.def,{catchall:void 0}))},extend(e){return jf(this,e)},safeExtend(e){return Tf(this,e)},merge(e){return Af(this,e)},pick(e){return $f(this,e)},omit(e){return Nf(this,e)},partial(...e){return qa(Ji,this,e[0])},exactPartial(...e){return qa(Uu,this,e[0],"exactPartial")},required(...e){return Ff(qu,this,e[0])}});function E0(e,n){const t={type:"object",shape:e??{},...X(n)};return new Ru(t)}function xn(e,n){return new Ru({type:"object",shape:e,catchall:Lu(),...X(n)})}const Du=$("ZodUnion",(e,n)=>{bu.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Eh(e,t,r,o),e.options=n.options});function I0(e,n){return new Du({type:"union",options:e,...X(n)})}const $0=$("ZodDiscriminatedUnion",(e,n)=>{Du.init(e,n),Kp.init(e,n)});function N0(e,n,t){return new $0({type:"union",options:n,discriminator:e,...X(t)})}const j0=$("ZodIntersection",(e,n)=>{Wp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ih(e,t,r,o)});function T0(e,n){return new j0({type:"intersection",left:e,right:n})}const A0=$("ZodTuple",(e,n)=>{bs(),Hp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>$h(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new Ji({type:"optional",innerType:n}))})}});function It(e,n,t){const r=n instanceof De,o=r?t:n,s=r?n:null;return new A0({type:"tuple",items:e,rest:s,...X(o)})}const di=$("ZodEnum",(e,n)=>{Yp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(r,o,s)=>_h(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new di({...n,checks:[],...X(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new di({...n,checks:[],...X(o),entries:s})}});function nn(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new di({type:"enum",entries:t,...X(n)})}const F0=$("ZodLiteral",(e,n)=>{Xp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>zh(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function _n(e,n){return new F0({type:"literal",values:Array.isArray(e)?e:[e],...X(n)})}const Z0=$("ZodTransform",(e,n)=>{bs(),Qp.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Sh(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new ru(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(uo(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(uo(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function C0(e){return new Z0({type:"transform",transform:e})}const Ji=$("ZodOptional",(e,n)=>{vu.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Au(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function xc(e){return new Ji({type:"optional",innerType:e})}const Uu=$("ZodExactOptional",(e,n)=>{em.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Au(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function L0(e){return new Uu({type:"optional",innerType:e})}const R0=$("ZodNullable",(e,n)=>{nm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Nh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function _c(e){return new R0({type:"nullable",innerType:e})}const D0=$("ZodDefault",(e,n)=>{tm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Th(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function U0(e,n){return new D0({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():Yc(n)}})}const q0=$("ZodPrefault",(e,n)=>{rm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ah(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function G0(e,n){return new q0({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():Yc(n)}})}const qu=$("ZodNonOptional",(e,n)=>{om.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>jh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function B0(e,n){return new qu({type:"nonoptional",innerType:e,...X(n)})}const J0=$("ZodCatch",(e,n)=>{sm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Fh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function V0(e,n){return new J0({type:"catch",innerType:e,catchValue:typeof n=="function"?n:Jf(n)})}const K0=$("ZodPipe",(e,n)=>{im.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Zh(e,t,r,o),e.in=n.in,e.out=n.out});function zc(e,n){return new K0({type:"pipe",in:e,out:n})}const W0=$("ZodReadonly",(e,n)=>{am.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ch(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function H0(e){return new W0({type:"readonly",innerType:e})}const Y0=$("ZodCustom",(e,n)=>{cm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Mh(e,t,r,o)});function X0(e,n={}){return uh(Y0,e,n)}function Q0(e,n){return lh(e,n)}const xt={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},tt={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.36,.75,.65],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:xe(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:Ks("Rock–Paper–Scissors",1),good:Ks("Good RPS",.5),bad:Ks("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},pi=e=>e==="costlySignaling"?60:20;function Ks(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const Gu={rep:"Replicator",entropy:"Regularized Replicator",logit:"Logit",imit:"Imitative Logit",bnn:"BNN",smith:"Smith",projection:"Projection",custom:"Custom"},Vi={...Gu,may:"Maynard Smith"},rs={ftrl:"FTRL",prox:"Mirror-Prox",pg:"Projected Gradient"};function pt(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>xt[e][2],i=()=>r()?1:e==="cube"?3:2,a=()=>r()?3:t()?6:2**i();function c(g){return g.length===s().length&&g.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||g[0]+g[1]<=1+1e-12)&&(!r()||Math.abs(Rt(g)-1)<=1e-12)}function u(g){return g.every(b=>b>0&&b<1)&&(!t()||g[0]+g[1]<.9999999)}function l(g){return r()?[g]:t()?[g>>1,g%2]:xe(i()).map(b=>g>>i()-1-b&1)}function d(g){const b=l(g);return r()?xe(3).map(k=>+(g===k)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const p=g=>[1-g,g],f=g=>r()?[g]:t()?[[g[0],g[1],Math.max(0,1-g[0]-g[1])],p(g[2])]:g.map(p),m=g=>r()?g[0]:t()?[g[0][0],g[0][1],g[1][1]]:g.map(b=>b[1]);function h(g){if(r()){const k=pf(g);return Rt(k)>0?k:[1/3,1/3,1/3]}const b=g.map(k=>Ce(k));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(g,b,k=0){const w=g*(r()?3:2)+b;return i()===3?2*w+k:w}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:a,actions:l,vertex:d,probs:f,flatten:m,validPoint:c,interior:u,safe:h,payoffIndex:y}}const Bu="#155ed0",eg={field:"#aaaaaa",rest:Bu},mi={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},wo={trace:["Highlighted orbit","orbit","purple",1.25,100],orbits:["Other orbits","wave","nbBlue",.75,100],field:["Vector field","vector","custom",1,100],start:["Initial points","target","nbBlue",3,95],tracker:["Playback marker","play","purple",5.5,100],ne:["Nash equilibria","marker","nbRed",3.5,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",13,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",12,100]},Ju=()=>Object.fromEntries(Object.entries(wo).map(([e,n])=>[e,{show:!["start","field"].includes(e),ink:n[2],custom:eg[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),lo={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},Vu={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},Ki=e=>({...e==="cube"?{theta:75.736,phi:58.522}:{theta:75,phi:30},roll:0,scale:1}),os=1,fo="hybrid-preview-1",Wi="matching-pennies-rk4-1",Ku="square-replicator-rk4-1",Hi="outside-option-rk4-1",Wu="prism-replicator-rk4-1",Hu="cube-replicator-rk4-1",Yu="simplex-replicator-rk4-1",Yi="regularized-replicator-rk4-1",Xi="imitative-logit-rk4-1",Qi="logit-rk4-1",vs="smith-rk4-1",ws="bnn-rk4-1",ks="projection-rk4-1",ss="maynard-smith-rk4-1",ea="ftrl-entropy-1",na="mirror-prox-entropy-1",xs="projected-gradient-1",Xu=[fo,Wi,Ku,Hi,Wu,Hu,Yu,Yi,Xi,Qi,vs,ws,ks,ss,ea,na,xs],Ee=(e,n)=>x0().min(e).max(n),et=(e,n)=>fi().min(e).max(n),gn=M0(),Qt=Zu().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),_r=e=>nn(Object.keys(e)),ng=Ee(-999,999),$t=e=>zr(ng).length(e),Qu=Qt.refine(e=>e.trim().length>0,"Missing game name"),Zo={preset:_r(tt).optional(),name:Qu},kr=_n(2),Ws=_n(3),Xr=N0("kind",[xn({...Zo,kind:_n("square"),dimensions:It([kr,kr]),coordinates:_n("bottom,right"),payoffs:It([$t(4),$t(4)])}),xn({...Zo,kind:_n("prism"),dimensions:It([Ws,kr]),coordinates:_n("top,middle,right"),payoffs:It([$t(6),$t(6)])}),xn({...Zo,kind:_n("cube"),dimensions:It([kr,kr,kr]),coordinates:_n("bottom,right,back"),payoffs:It([$t(8),$t(8),$t(8)]),adjT:Ee(-100,100).optional()}),xn({...Zo,kind:_n("simplex"),dimensions:It([Ws,Ws]),coordinates:_n("top,middle,bottom"),payoffs:It([$t(9)])})]).superRefine((e,n)=>{e.preset&&tt[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function hi(e){const{name:n,shape:t,a:r}=tt[e];return el(t,{preset:e,name:n,payoffs:r})}function tg(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return el(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function el(e,n){switch(e){case"square":return Xr.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return Xr.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return Xr.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return Xr.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function Nr(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(tt[e.preset].a)}function rg(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0)}function ta(e,n){return n.method==="steps"&&n.rule==="ftrl"?ea:n.method==="steps"&&n.rule==="prox"?na:n.method==="steps"&&n.rule==="pg"?xs:n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?ss:fo:n.method==="flow"&&n.flow==="bnn"?ws:n.method==="flow"&&n.flow==="smith"?vs:n.method==="flow"&&n.flow==="projection"?ks:n.method==="flow"&&n.flow==="logit"?Qi:n.method==="flow"&&n.flow==="imit"?Xi:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?Yi:rg(n)?e.kind==="simplex"?Yu:e.kind==="cube"?Hu:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(tt.outside.a)?Hi:Wu:e.preset==="pennies"&&!Nr(e)?Wi:Ku:fo}const Mc=et(1,9999),Sc=zr(Ee(0,1)).min(2).max(3),jt=xn({show:gn,ink:_r(mi),custom:Zu().regex(/^#[0-9a-f]{6}$/i),alpha:et(0,100),size:Ee(.25,5),dash:nn(["solid","dashed","dotted"]),marker:nn(["ring","disc","diamond","square"]),scheme:nn(["Flat","Ocean","Solar"])}),Co=jt.extend({size:Ee(1,13)}),Pc=jt.extend({size:Ee(9,20)}),og=xn({trace:jt.extend({initial:gn}),orbits:jt,field:jt,start:Co,tracker:Co,ne:Co,rest:Co,response:jt.extend({size:Ee(5,26)}),weight:Pc,border:jt,grid:jt,payoffLabels:Pc}),nl=1e3,tl={dynamics:xn({method:nn(["flow","steps"]),flow:_r(Vi),expr:zr(Qt).min(2).max(3),lambda:Ee(0,100),temp:Ee(.01,100),horizon:Ee(.1,100),resolution:et(50,nl),rule:_r(rs),step:Ee(1e-4,2),iterations:et(1,1e3),noise:Ee(0,10),randomSeed:Mc}),initial:xn({p:Sc,group:nn(["single","sample","grid","interior","random","custom"]),dx:Ee(.025,1),dy:Ee(.025,1),dz:Ee(.025,1),ix:Ee(.025,.49),iy:Ee(.025,.49),number:et(1,40),seed:Mc,starts:zr(Sc).max(48)}),analysis:xn({orbits:gn,rest:gn,eqIndex:et(0,100),precision:et(2,6)}),view:xn({view:nn(["phase","history"]),theta:Ee(0,360),phi:Ee(0,360),roll:Ee(0,360).optional(),scale:Ee(.6,1.4),signpost:gn,depthCue:_r(Vu)}),playback:xn({time:Ee(0,1e3),speed:_n([.25,.5,1,2,4,8]),loop:gn,live:gn}),layout:xn({preview:gn,format:_r(lo),width:Ee(30,500),height:Ee(30,500),locked:gn,padding:et(0,18),background:nn(["Paper","Ivory","Transparent"]),mono:gn,caption:gn}),text:xn({points:Ee(8,20),labels:gn,axisLabels:gn.optional(),ticks:gn,heading:Qt,axes:zr(Qt).min(2).max(3),xtick:Ee(.05,1),ytick:Ee(.05,1),timeAxis:Qt,probAxis:Qt}),arrows:xn({heads:et(0,6),tip:Ee(3,18),position:Ee(.05,.95),stagger:gn,density:et(5,23),length:Ee(4,32),normalize:gn,vectorTip:Ee(2,18),origin:nn(["grid","seeds"])}),output:xn({outputLayout:nn(["view","paper"]),imageType:nn(["PNG","SVG"]),multiplier:_n([1,2,4]),file:Qt,filetype:nn(["PDF","SVG","PNG"]),dpi:_n([150,300,600,1200]),embed:gn,fps:_n([24,30,60]),seconds:et(1,120),movie:nn(["H.264","ProRes 422"]),trail:nn(["Full orbit","Reveal over time"])})},sg=xn({format:_n("GameSeer"),version:_n(os),engine:nn(Xu),game:Xr,...tl,layers:og}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:a,coords:c}=pt(n.kind),u=(p,f)=>i.addIssue({code:"custom",path:p,message:f}),l=c().length;t.expr.length!==l&&u(["dynamics","expr"],"Expected "+l+" field components"),o.axes.length!==l&&u(["text","axes"],"Expected "+l+" axis labels");const d="Expected "+l+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");a(r.p)||u(["initial","p"],d),r.starts.forEach((p,f)=>{a(p)||u(["initial","starts",f],d)}),(r.group==="single"&&r.starts.length||r.group==="custom"&&r.starts.length>40||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&u(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&u(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&u(["playback","time"],"Position outside the trajectory or invalid iteration"),e!==fo&&e!==ta(n,t)&&u(["engine"],"The selected solver is incompatible with this game and dynamics.")}),Oc=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:fe(1-t,14));function is(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:a}=pt(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!Nr(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(d=>[.5-d,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(d=>Oc(n(),d));if(e.group==="sample"&&o()){const d=e.game.preset==="rps"&&!Nr(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return d.flatMap(p=>{const f=[p,(1-p)/2,(1-p)/2];return d.length===3?[f,[f[1],f[0],f[2]],[f[2],f[1],f[0]]]:[f]})}if(["sample","random"].includes(e.group)){const d=Ni(e.seed);return xe(e.group==="sample"?8:e.number).map(()=>{const p=s().map(()=>fe(.03+.94*d(),4));return(r()||o())&&p[0]+p[1]>1&&(p[0]=fe(1-p[0],4),p[1]=fe(1-p[1],4)),o()&&(p[2]=fe(1-p[0]-p[1],4)||0),Oc(n(),p)})}const c=e.group==="interior",u=[],l=d=>{if(o()&&d.length===2&&(d=[...d,fe(1-d[0]-d[1],6)||0]),d.length===s().length){i(d)&&(!c||a(d))&&u.push(d);return}const p=d.length,f=c?[e.ix,e.iy,e.dz][p]:[e.dx,e.dy,e.dz][p];for(let m=c?f:0;m<=1-(c?f:0)+1e-7&&u.length<48;m+=c?f*2:f)l([...d,fe(m,5)])};return l([]),u}function rl(e){return{...Ki(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:lo.column[1],height:lo.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:Ju(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"SVG",dpi:150}}function Mr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function ol(){return{...ig("jordan"),time:0}}function ig(e="pennies"){const n=hi(e),t=xt[n.kind][2],r={game:n,view:"phase",p:tt[e].p.slice(),method:"flow",flow:"rep",lambda:.15,temp:1,horizon:pi(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",expr:t.map(()=>""),orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...rl(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:Mr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=is(r),r}const sl=256*1024;function il(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==os)throw new Error("Unsupported experiment version. Expected version "+os+".");if(!("engine"in e)||!Xu.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=sg.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function ag(e){const n=Object.fromEntries(Object.entries(tl).map(([t,r])=>[t,Object.fromEntries(Object.keys(r.shape).map(o=>[o,e[o]]))]));return e.axisLabels===e.labels&&delete n.text.axisLabels,e.roll===0&&delete n.view.roll,il({format:"GameSeer",version:os,engine:ta(e.game,e),game:e.game,...n,layers:e.styles})}function ra(e){return JSON.stringify(ag(e),null,2)+`
`}function gi(e){if(new TextEncoder().encode(e).length>sl)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:a,layout:c,text:u,arrows:l,output:d,layers:p}=il(n);return{game:t,...r,...o,...s,...i,roll:i.roll??0,...a,...c,...u,axisLabels:u.axisLabels??u.labels,...l,...d,styles:p}}const yi=e=>fe(e*100,1)+"%",Te=e=>"var(--"+e+")",al=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function ko(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history",s=()=>t()?rs[e.rule]:Vi[e.flow];function i(u){if(e.mono)return Te(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const d=e.styles.trace.scheme;return d==="Flat"?i("trace"):Te(d==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:Te(l.ink)}function a(){const u=t()?Math.round(e.time):e.time;return Ce(u/r())}function c(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,d=l*a(),p=Math.floor(d),f=u.track[p],m=u.track[Math.min(p+1,l)];return t()?u.track[Math.round(d)]:f.map((h,y)=>h+(d-p)*(m[y]-h))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:a,atTime:c}}function Bo(e,n){if(e.data==="Experiment")return ra(e);const{discrete:t,end:r}=ko(e),{coords:o}=pt(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const c=n.track,u=[[t()?"iteration":"t",...o()]];return c.forEach((l,d)=>u.push([fe(r()*d/(c.length-1),6),...l.map(p=>fe(p,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(c,u=!1)=>c.map(l=>({name:al(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,a={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((c,u)=>[o()[u],c])),nash:n.ne,nashComponents:s(n.sets),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds.slice(0,48)};return e.data==="Points"?JSON.stringify(a,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const cg=`{
  "format": "GameSeer",
  "version": 1,
  "engine": "matching-pennies-rk4-1",
  "game": {
    "preset": "pennies",
    "name": "Matching Pennies",
    "kind": "square",
    "dimensions": [
      2,
      2
    ],
    "coordinates": "bottom,right",
    "payoffs": [
      [
        1,
        -1,
        -1,
        1
      ],
      [
        -1,
        1,
        1,
        -1
      ]
    ]
  },
  "dynamics": {
    "method": "flow",
    "flow": "rep",
    "expr": [
      "",
      ""
    ],
    "lambda": 0.15,
    "temp": 1,
    "horizon": 20,
    "resolution": 360,
    "rule": "ftrl",
    "step": 0.15,
    "iterations": 160,
    "noise": 0,
    "randomSeed": 25
  },
  "initial": {
    "p": [
      0.64,
      0.86
    ],
    "group": "sample",
    "dx": 0.2,
    "dy": 0.2,
    "dz": 0.4,
    "ix": 0.1,
    "iy": 0.1,
    "number": 8,
    "seed": 21,
    "starts": [
      [
        0.417,
        0.5
      ],
      [
        0.32999999999999996,
        0.5
      ],
      [
        0.248,
        0.5
      ],
      [
        0.177,
        0.5
      ],
      [
        0.07900000000000001,
        0.5
      ],
      [
        0.04299999999999998,
        0.5
      ],
      [
        0.018000000000000016,
        0.5
      ]
    ]
  },
  "analysis": {
    "orbits": true,
    "rest": true,
    "eqIndex": 60,
    "precision": 3
  },
  "view": {
    "view": "phase",
    "theta": 75,
    "phi": 30,
    "scale": 1,
    "signpost": true,
    "depthCue": "shade"
  },
  "playback": {
    "time": 0.67,
    "speed": 4,
    "loop": true,
    "live": false
  },
  "layout": {
    "preview": true,
    "format": "custom",
    "width": 100,
    "height": 100,
    "locked": false,
    "padding": 0,
    "background": "Paper",
    "mono": false,
    "caption": false
  },
  "text": {
    "points": 12,
    "labels": false,
    "ticks": true,
    "heading": "",
    "axes": [
      "x",
      "y"
    ],
    "xtick": 0.2,
    "ytick": 0.25,
    "timeAxis": "",
    "probAxis": "Probability"
  },
  "arrows": {
    "heads": 2,
    "tip": 11,
    "position": 0.39,
    "stagger": true,
    "density": 15,
    "length": 13,
    "normalize": true,
    "vectorTip": 8,
    "origin": "grid"
  },
  "output": {
    "outputLayout": "paper",
    "imageType": "PNG",
    "multiplier": 2,
    "file": "pennies",
    "filetype": "PNG",
    "dpi": 150,
    "embed": true,
    "fps": 30,
    "seconds": 10,
    "movie": "H.264",
    "trail": "Full orbit"
  },
  "layers": {
    "trace": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 2.3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat",
      "initial": true
    },
    "orbits": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.25,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "field": {
      "show": false,
      "ink": "field",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "start": {
      "show": false,
      "ink": "curves",
      "custom": "#cf5180",
      "alpha": 95,
      "size": 3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "tracker": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 5.5,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "ne": {
      "show": true,
      "ink": "nbRed",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 4.2,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "rest": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 3,
      "dash": "solid",
      "marker": "ring",
      "scheme": "Flat"
    },
    "response": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 14,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "weight": {
      "show": false,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 13,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "border": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.65,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "grid": {
      "show": true,
      "ink": "mesh",
      "custom": "#cf5180",
      "alpha": 62,
      "size": 0.75,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "payoffLabels": {
      "show": false,
      "ink": "graphite",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 12,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    }
  }
}
`,ug=`{
  "format": "GameSeer",
  "version": 1,
  "engine": "prism-replicator-rk4-1",
  "game": {
    "preset": "costlySignaling",
    "name": "Costly Signaling",
    "kind": "prism",
    "dimensions": [
      3,
      2
    ],
    "coordinates": "top,middle,right",
    "payoffs": [
      [
        0.5,
        -0.5,
        0.2,
        -0.05,
        0,
        0
      ],
      [
        0.25,
        0.75,
        1,
        0.75,
        0.75,
        0.75
      ]
    ]
  },
  "dynamics": {
    "method": "flow",
    "flow": "rep",
    "expr": [
      "",
      "",
      ""
    ],
    "lambda": 0.15,
    "temp": 1,
    "horizon": 60,
    "resolution": 400,
    "rule": "ftrl",
    "step": 0.15,
    "iterations": 160,
    "noise": 0,
    "randomSeed": 25
  },
  "initial": {
    "p": [
      0.31,
      0.4,
      0.34
    ],
    "group": "sample",
    "dx": 0.2,
    "dy": 0.2,
    "dz": 0.4,
    "ix": 0.1,
    "iy": 0.1,
    "number": 12,
    "seed": 21,
    "starts": [
      [
        0.2596,
        0.2023,
        0.7835
      ],
      [
        0.4485,
        0.3871,
        0.6657
      ],
      [
        0.5982,
        0.1435,
        0.7907
      ],
      [
        0.2291,
        0.6645,
        0.8585
      ],
      [
        0.8498,
        0.1491,
        0.2165
      ],
      [
        0.6854,
        0.1015,
        0.377
      ],
      [
        0.645,
        0.281,
        0.9346
      ],
      [
        0.3694,
        0.4767,
        0.2621
      ]
    ]
  },
  "analysis": {
    "orbits": true,
    "rest": true,
    "eqIndex": 60,
    "precision": 3
  },
  "view": {
    "view": "phase",
    "theta": 75,
    "phi": 30,
    "scale": 1,
    "signpost": true,
    "depthCue": "shade"
  },
  "playback": {
    "time": 4,
    "speed": 4,
    "loop": true,
    "live": false
  },
  "layout": {
    "preview": true,
    "format": "custom",
    "width": 100,
    "height": 100,
    "locked": false,
    "padding": 0,
    "background": "Paper",
    "mono": false,
    "caption": false
  },
  "text": {
    "points": 12,
    "labels": false,
    "ticks": true,
    "heading": "",
    "axes": [
      "p",
      "q",
      "y"
    ],
    "xtick": 0.2,
    "ytick": 0.25,
    "timeAxis": "",
    "probAxis": "Probability"
  },
  "arrows": {
    "heads": 2,
    "tip": 11,
    "position": 0.39,
    "stagger": true,
    "density": 9,
    "length": 13,
    "normalize": true,
    "vectorTip": 8,
    "origin": "grid"
  },
  "output": {
    "outputLayout": "paper",
    "imageType": "PNG",
    "multiplier": 2,
    "file": "CostlySignaling",
    "filetype": "PNG",
    "dpi": 300,
    "embed": true,
    "fps": 30,
    "seconds": 10,
    "movie": "H.264",
    "trail": "Full orbit"
  },
  "layers": {
    "trace": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 2.3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat",
      "initial": true
    },
    "orbits": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.25,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "field": {
      "show": false,
      "ink": "field",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "start": {
      "show": false,
      "ink": "curves",
      "custom": "#cf5180",
      "alpha": 95,
      "size": 3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "tracker": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 5.5,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "ne": {
      "show": true,
      "ink": "nbRed",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 4.2,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "rest": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 3,
      "dash": "solid",
      "marker": "ring",
      "scheme": "Flat"
    },
    "response": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 14,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "weight": {
      "show": false,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 13,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "border": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.65,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "grid": {
      "show": true,
      "ink": "mesh",
      "custom": "#cf5180",
      "alpha": 62,
      "size": 0.75,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "payoffLabels": {
      "show": false,
      "ink": "graphite",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 12,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    }
  }
}
`,lg=`{
  "format": "GameSeer",
  "version": 1,
  "engine": "cube-replicator-rk4-1",
  "game": {
    "preset": "jordan",
    "name": "Jordan’s Matching Pennies",
    "kind": "cube",
    "dimensions": [
      2,
      2,
      2
    ],
    "coordinates": "bottom,right,back",
    "payoffs": [
      [
        1,
        1,
        -1,
        -1,
        -1,
        -1,
        1,
        1
      ],
      [
        1,
        -1,
        -1,
        1,
        1,
        -1,
        -1,
        1
      ],
      [
        -1,
        1,
        -1,
        1,
        1,
        -1,
        1,
        -1
      ]
    ]
  },
  "dynamics": {
    "method": "flow",
    "flow": "rep",
    "expr": [
      "",
      "",
      ""
    ],
    "lambda": 0.15,
    "temp": 1,
    "horizon": 20,
    "resolution": 400,
    "rule": "ftrl",
    "step": 0.15,
    "iterations": 160,
    "noise": 0,
    "randomSeed": 25
  },
  "initial": {
    "p": [
      0.36,
      0.75,
      0.65
    ],
    "group": "sample",
    "dx": 0.2,
    "dy": 0.2,
    "dz": 0.4,
    "ix": 0.1,
    "iy": 0.1,
    "number": 12,
    "seed": 21,
    "starts": [
      [
        0.7404,
        0.7977,
        0.7835
      ],
      [
        0.5515,
        0.6129,
        0.6657
      ],
      [
        0.5982,
        0.1435,
        0.7907
      ],
      [
        0.2291,
        0.6645,
        0.8585
      ],
      [
        0.8498,
        0.1491,
        0.2165
      ],
      [
        0.6854,
        0.1015,
        0.377
      ],
      [
        0.355,
        0.719,
        0.9346
      ],
      [
        0.6306,
        0.5233,
        0.2621
      ]
    ]
  },
  "analysis": {
    "orbits": true,
    "rest": true,
    "eqIndex": 60,
    "precision": 3
  },
  "view": {
    "view": "phase",
    "theta": 64,
    "phi": 306,
    "scale": 1,
    "signpost": true,
    "depthCue": "shade"
  },
  "playback": {
    "time": 2.47,
    "speed": 4,
    "loop": true,
    "live": false
  },
  "layout": {
    "preview": true,
    "format": "custom",
    "width": 100,
    "height": 100,
    "locked": false,
    "padding": 0,
    "background": "Paper",
    "mono": false,
    "caption": false
  },
  "text": {
    "points": 12,
    "labels": false,
    "ticks": true,
    "heading": "",
    "axes": [
      "x",
      "y",
      "z"
    ],
    "xtick": 0.2,
    "ytick": 0.25,
    "timeAxis": "",
    "probAxis": "Probability"
  },
  "arrows": {
    "heads": 2,
    "tip": 11,
    "position": 0.39,
    "stagger": true,
    "density": 9,
    "length": 13,
    "normalize": true,
    "vectorTip": 8,
    "origin": "grid"
  },
  "output": {
    "outputLayout": "paper",
    "imageType": "PNG",
    "multiplier": 2,
    "file": "JordansMatchingPennies",
    "filetype": "PNG",
    "dpi": 300,
    "embed": true,
    "fps": 30,
    "seconds": 10,
    "movie": "H.264",
    "trail": "Full orbit"
  },
  "layers": {
    "trace": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 2.3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat",
      "initial": true
    },
    "orbits": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.25,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "field": {
      "show": false,
      "ink": "field",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "start": {
      "show": false,
      "ink": "curves",
      "custom": "#cf5180",
      "alpha": 95,
      "size": 3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "tracker": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 5.5,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "ne": {
      "show": true,
      "ink": "nbRed",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 4.2,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "rest": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 3,
      "dash": "solid",
      "marker": "ring",
      "scheme": "Flat"
    },
    "response": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 14,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "weight": {
      "show": false,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 13,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "border": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.65,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "grid": {
      "show": true,
      "ink": "mesh",
      "custom": "#cf5180",
      "alpha": 62,
      "size": 0.75,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "payoffLabels": {
      "show": false,
      "ink": "graphite",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 12,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    }
  }
}
`,fg=`{
  "format": "GameSeer",
  "version": 1,
  "engine": "simplex-replicator-rk4-1",
  "game": {
    "preset": "good",
    "name": "Good RPS",
    "kind": "simplex",
    "dimensions": [
      3,
      3
    ],
    "coordinates": "top,middle,bottom",
    "payoffs": [
      [
        0,
        -0.5,
        1,
        1,
        0,
        -0.5,
        -0.5,
        1,
        0
      ]
    ]
  },
  "dynamics": {
    "method": "flow",
    "flow": "rep",
    "expr": [
      "",
      "",
      ""
    ],
    "lambda": 0.15,
    "temp": 1,
    "horizon": 20,
    "resolution": 400,
    "rule": "ftrl",
    "step": 0.15,
    "iterations": 160,
    "noise": 0,
    "randomSeed": 25
  },
  "initial": {
    "p": [
      0.58,
      0.29,
      0.13
    ],
    "group": "sample",
    "dx": 0.2,
    "dy": 0.2,
    "dz": 0.4,
    "ix": 0.1,
    "iy": 0.1,
    "number": 12,
    "seed": 21,
    "starts": [
      [
        0.5,
        0.25,
        0.25
      ],
      [
        0.25,
        0.5,
        0.25
      ],
      [
        0.25,
        0.25,
        0.5
      ],
      [
        0.73,
        0.135,
        0.135
      ],
      [
        0.135,
        0.73,
        0.135
      ],
      [
        0.135,
        0.135,
        0.73
      ],
      [
        0.92,
        0.03999999999999998,
        0.03999999999999998
      ],
      [
        0.03999999999999998,
        0.92,
        0.03999999999999998
      ],
      [
        0.03999999999999998,
        0.03999999999999998,
        0.92
      ]
    ]
  },
  "analysis": {
    "orbits": true,
    "rest": true,
    "eqIndex": 60,
    "precision": 3
  },
  "view": {
    "view": "phase",
    "theta": 75,
    "phi": 30,
    "scale": 1,
    "signpost": true,
    "depthCue": "shade"
  },
  "playback": {
    "time": 0.67,
    "speed": 4,
    "loop": true,
    "live": false
  },
  "layout": {
    "preview": true,
    "format": "custom",
    "width": 100,
    "height": 100,
    "locked": false,
    "padding": 0,
    "background": "Paper",
    "mono": false,
    "caption": false
  },
  "text": {
    "points": 12,
    "labels": false,
    "ticks": true,
    "heading": "",
    "axes": [
      "p",
      "q",
      "r"
    ],
    "xtick": 0.2,
    "ytick": 0.25,
    "timeAxis": "",
    "probAxis": "Probability"
  },
  "arrows": {
    "heads": 2,
    "tip": 11,
    "position": 0.39,
    "stagger": true,
    "density": 9,
    "length": 13,
    "normalize": true,
    "vectorTip": 8,
    "origin": "grid"
  },
  "output": {
    "outputLayout": "paper",
    "imageType": "PNG",
    "multiplier": 2,
    "file": "GoodRPS",
    "filetype": "PNG",
    "dpi": 300,
    "embed": true,
    "fps": 30,
    "seconds": 10,
    "movie": "H.264",
    "trail": "Full orbit"
  },
  "layers": {
    "trace": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 2.3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat",
      "initial": true
    },
    "orbits": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.25,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "field": {
      "show": false,
      "ink": "field",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "start": {
      "show": false,
      "ink": "curves",
      "custom": "#cf5180",
      "alpha": 95,
      "size": 3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "tracker": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 5.5,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "ne": {
      "show": true,
      "ink": "nbRed",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 4.2,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "rest": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 3,
      "dash": "solid",
      "marker": "ring",
      "scheme": "Flat"
    },
    "response": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 14,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "weight": {
      "show": false,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 13,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "border": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.65,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "grid": {
      "show": true,
      "ink": "mesh",
      "custom": "#cf5180",
      "alpha": 62,
      "size": 0.75,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "payoffLabels": {
      "show": false,
      "ink": "graphite",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 12,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    }
  }
}
`,dg=`{
  "format": "GameSeer",
  "version": 1,
  "engine": "outside-option-rk4-1",
  "game": {
    "preset": "outside",
    "name": "Outside Option",
    "kind": "prism",
    "dimensions": [
      3,
      2
    ],
    "coordinates": "top,middle,right",
    "payoffs": [
      [
        2,
        0,
        0,
        2,
        -1,
        1
      ],
      [
        2,
        0,
        0,
        0,
        0,
        3
      ]
    ]
  },
  "dynamics": {
    "method": "flow",
    "flow": "rep",
    "expr": [
      "",
      "",
      ""
    ],
    "lambda": 0.15,
    "temp": 1,
    "horizon": 20,
    "resolution": 360,
    "rule": "ftrl",
    "step": 0.15,
    "iterations": 160,
    "noise": 0,
    "randomSeed": 25
  },
  "initial": {
    "p": [
      0.28,
      0.22,
      0.48
    ],
    "group": "sample",
    "dx": 0.2,
    "dy": 0.2,
    "dz": 0.4,
    "ix": 0.1,
    "iy": 0.1,
    "number": 12,
    "seed": 21,
    "starts": [
      [
        0.2596,
        0.2023,
        0.7835
      ],
      [
        0.4485,
        0.3871,
        0.6657
      ],
      [
        0.5982,
        0.1435,
        0.7907
      ],
      [
        0.2291,
        0.6645,
        0.8585
      ],
      [
        0.8498,
        0.1491,
        0.2165
      ],
      [
        0.6854,
        0.1015,
        0.377
      ],
      [
        0.645,
        0.281,
        0.9346
      ],
      [
        0.3694,
        0.4767,
        0.2621
      ]
    ]
  },
  "analysis": {
    "orbits": true,
    "rest": true,
    "eqIndex": 60,
    "precision": 3
  },
  "view": {
    "view": "phase",
    "theta": 75,
    "phi": 30,
    "scale": 1,
    "signpost": true,
    "depthCue": "shade"
  },
  "playback": {
    "time": 0.67,
    "speed": 4,
    "loop": true,
    "live": false
  },
  "layout": {
    "preview": true,
    "format": "custom",
    "width": 100,
    "height": 100,
    "locked": false,
    "padding": 0,
    "background": "Paper",
    "mono": false,
    "caption": false
  },
  "text": {
    "points": 12,
    "labels": false,
    "ticks": true,
    "heading": "",
    "axes": [
      "p",
      "q",
      "y"
    ],
    "xtick": 0.2,
    "ytick": 0.25,
    "timeAxis": "",
    "probAxis": "Probability"
  },
  "arrows": {
    "heads": 2,
    "tip": 11,
    "position": 0.39,
    "stagger": true,
    "density": 15,
    "length": 13,
    "normalize": true,
    "vectorTip": 8,
    "origin": "grid"
  },
  "output": {
    "outputLayout": "paper",
    "imageType": "PNG",
    "multiplier": 2,
    "file": "outside",
    "filetype": "PNG",
    "dpi": 150,
    "embed": true,
    "fps": 30,
    "seconds": 10,
    "movie": "H.264",
    "trail": "Full orbit"
  },
  "layers": {
    "trace": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 2.3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat",
      "initial": true
    },
    "orbits": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.25,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "field": {
      "show": false,
      "ink": "field",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "start": {
      "show": false,
      "ink": "curves",
      "custom": "#cf5180",
      "alpha": 95,
      "size": 3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "tracker": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 5.5,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "ne": {
      "show": true,
      "ink": "nbRed",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 4.2,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "rest": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 3,
      "dash": "solid",
      "marker": "ring",
      "scheme": "Flat"
    },
    "response": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 14,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "weight": {
      "show": false,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 13,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "border": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.65,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "grid": {
      "show": true,
      "ink": "mesh",
      "custom": "#cf5180",
      "alpha": 62,
      "size": 0.75,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "payoffLabels": {
      "show": false,
      "ink": "graphite",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 12,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    }
  }
}
`,pg=`{
  "format": "GameSeer",
  "version": 1,
  "engine": "cube-replicator-rk4-1",
  "game": {
    "preset": "harmonic3",
    "name": "Harmonic Game",
    "kind": "cube",
    "dimensions": [
      2,
      2,
      2
    ],
    "coordinates": "bottom,right,back",
    "payoffs": [
      [
        4,
        5,
        -6,
        3,
        3,
        3,
        -1,
        1
      ],
      [
        -6,
        -3,
        -3,
        -3,
        3,
        -1,
        1,
        -2
      ],
      [
        -1,
        -3,
        0,
        -2,
        -2,
        -1,
        -3,
        0
      ]
    ]
  },
  "dynamics": {
    "method": "flow",
    "flow": "rep",
    "expr": [
      "",
      "",
      ""
    ],
    "lambda": 0.15,
    "temp": 1,
    "horizon": 20,
    "resolution": 360,
    "rule": "ftrl",
    "step": 0.15,
    "iterations": 160,
    "noise": 0,
    "randomSeed": 25
  },
  "initial": {
    "p": [
      0.054,
      0.804,
      0.174
    ],
    "group": "sample",
    "dx": 0.2,
    "dy": 0.2,
    "dz": 0.4,
    "ix": 0.1,
    "iy": 0.1,
    "number": 10,
    "seed": 21,
    "starts": [
      [
        0.7404,
        0.7977,
        0.7835
      ],
      [
        0.5515,
        0.6129,
        0.6657
      ],
      [
        0.5982,
        0.1435,
        0.7907
      ],
      [
        0.2291,
        0.6645,
        0.8585
      ],
      [
        0.8498,
        0.1491,
        0.2165
      ],
      [
        0.6854,
        0.1015,
        0.377
      ],
      [
        0.355,
        0.719,
        0.9346
      ],
      [
        0.6306,
        0.5233,
        0.2621
      ]
    ]
  },
  "analysis": {
    "orbits": true,
    "rest": true,
    "eqIndex": 60,
    "precision": 3
  },
  "view": {
    "view": "phase",
    "theta": 69,
    "phi": 58,
    "scale": 1,
    "signpost": true,
    "depthCue": "shade"
  },
  "playback": {
    "time": 2.47,
    "speed": 4,
    "loop": true,
    "live": false
  },
  "layout": {
    "preview": true,
    "format": "custom",
    "width": 100,
    "height": 100,
    "locked": false,
    "padding": 0,
    "background": "Paper",
    "mono": false,
    "caption": false
  },
  "text": {
    "points": 12,
    "labels": false,
    "ticks": true,
    "heading": "",
    "axes": [
      "x",
      "y",
      "z"
    ],
    "xtick": 0.2,
    "ytick": 0.25,
    "timeAxis": "",
    "probAxis": "Probability"
  },
  "arrows": {
    "heads": 2,
    "tip": 11,
    "position": 0.39,
    "stagger": true,
    "density": 15,
    "length": 13,
    "normalize": true,
    "vectorTip": 8,
    "origin": "grid"
  },
  "output": {
    "outputLayout": "paper",
    "imageType": "PNG",
    "multiplier": 2,
    "file": "harmonic",
    "filetype": "PNG",
    "dpi": 150,
    "embed": true,
    "fps": 30,
    "seconds": 10,
    "movie": "H.264",
    "trail": "Full orbit"
  },
  "layers": {
    "trace": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 2.3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat",
      "initial": true
    },
    "orbits": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.25,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "field": {
      "show": false,
      "ink": "field",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "start": {
      "show": false,
      "ink": "curves",
      "custom": "#cf5180",
      "alpha": 95,
      "size": 3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "tracker": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 5.5,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "ne": {
      "show": true,
      "ink": "nbRed",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 4.2,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "rest": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 3,
      "dash": "solid",
      "marker": "ring",
      "scheme": "Flat"
    },
    "response": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 14,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "weight": {
      "show": false,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 13,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "border": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.65,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "grid": {
      "show": true,
      "ink": "mesh",
      "custom": "#cf5180",
      "alpha": 62,
      "size": 0.75,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "payoffLabels": {
      "show": false,
      "ink": "graphite",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 12,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    }
  }
}
`,mg=`{
  "format": "GameSeer",
  "version": 1,
  "engine": "simplex-replicator-rk4-1",
  "game": {
    "preset": "rps",
    "name": "Rock–Paper–Scissors",
    "kind": "simplex",
    "dimensions": [
      3,
      3
    ],
    "coordinates": "top,middle,bottom",
    "payoffs": [
      [
        0,
        -1,
        1,
        1,
        0,
        -1,
        -1,
        1,
        0
      ]
    ]
  },
  "dynamics": {
    "method": "flow",
    "flow": "rep",
    "expr": [
      "",
      "",
      ""
    ],
    "lambda": 0.15,
    "temp": 1,
    "horizon": 20,
    "resolution": 360,
    "rule": "ftrl",
    "step": 0.15,
    "iterations": 160,
    "noise": 0,
    "randomSeed": 25
  },
  "initial": {
    "p": [
      0.58,
      0.29,
      0.13
    ],
    "group": "sample",
    "dx": 0.2,
    "dy": 0.2,
    "dz": 0.4,
    "ix": 0.1,
    "iy": 0.1,
    "number": 8,
    "seed": 21,
    "starts": [
      [
        0.41,
        0.29500000000000004,
        0.29500000000000004
      ],
      [
        0.5,
        0.25,
        0.25
      ],
      [
        0.68,
        0.15999999999999998,
        0.15999999999999998
      ],
      [
        0.77,
        0.11499999999999999,
        0.11499999999999999
      ],
      [
        0.85,
        0.07500000000000001,
        0.07500000000000001
      ],
      [
        0.91,
        0.044999999999999984,
        0.044999999999999984
      ],
      [
        0.96,
        0.020000000000000018,
        0.020000000000000018
      ]
    ]
  },
  "analysis": {
    "orbits": true,
    "rest": true,
    "eqIndex": 60,
    "precision": 3
  },
  "view": {
    "view": "phase",
    "theta": 75,
    "phi": 30,
    "scale": 1,
    "signpost": true,
    "depthCue": "shade"
  },
  "playback": {
    "time": 0.67,
    "speed": 4,
    "loop": true,
    "live": false
  },
  "layout": {
    "preview": true,
    "format": "custom",
    "width": 100,
    "height": 100,
    "locked": false,
    "padding": 0,
    "background": "Paper",
    "mono": false,
    "caption": false
  },
  "text": {
    "points": 12,
    "labels": false,
    "ticks": true,
    "heading": "",
    "axes": [
      "p",
      "q",
      "r"
    ],
    "xtick": 0.2,
    "ytick": 0.25,
    "timeAxis": "",
    "probAxis": "Probability"
  },
  "arrows": {
    "heads": 2,
    "tip": 11,
    "position": 0.39,
    "stagger": true,
    "density": 15,
    "length": 13,
    "normalize": true,
    "vectorTip": 8,
    "origin": "grid"
  },
  "output": {
    "outputLayout": "paper",
    "imageType": "PNG",
    "multiplier": 2,
    "file": "rps",
    "filetype": "PNG",
    "dpi": 150,
    "embed": true,
    "fps": 30,
    "seconds": 10,
    "movie": "H.264",
    "trail": "Full orbit"
  },
  "layers": {
    "trace": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 2.3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat",
      "initial": true
    },
    "orbits": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.25,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "field": {
      "show": false,
      "ink": "field",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "start": {
      "show": false,
      "ink": "curves",
      "custom": "#cf5180",
      "alpha": 95,
      "size": 3,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "tracker": {
      "show": true,
      "ink": "purple",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 5.5,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "ne": {
      "show": true,
      "ink": "nbRed",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 4.2,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "rest": {
      "show": true,
      "ink": "nbBlue",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 3,
      "dash": "solid",
      "marker": "ring",
      "scheme": "Flat"
    },
    "response": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 14,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "weight": {
      "show": false,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 13,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "border": {
      "show": true,
      "ink": "black",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 1.65,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "grid": {
      "show": true,
      "ink": "mesh",
      "custom": "#cf5180",
      "alpha": 62,
      "size": 0.75,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    },
    "payoffLabels": {
      "show": false,
      "ink": "graphite",
      "custom": "#cf5180",
      "alpha": 100,
      "size": 12,
      "dash": "solid",
      "marker": "disc",
      "scheme": "Flat"
    }
  }
}
`,cl=E0({mode:nn(["explore","experiment","figure"]),explore:nn(["Game","Dynamics","Points","Analysis"]),figure:nn(["Layout","Labels","Style","Arrows"]),layer:nn(Object.keys(wo))}),Jo={mode:"explore",explore:"Game",figure:"Layout",layer:"trace"},ul=new URLSearchParams(location.search).get("portrait")??"",po=new Map([["matching-pennies",cg],["costly-signaling",ug],["jordans-matching-pennies",lg],["good-rps",fg],["outside-option",dg],["harmonic-game",pg],["rock-paper-scissors",mg]]).get(ul),hg=new URL(".",location.href).pathname,as="gameseer:"+hg+(po?"portrait:"+ul+":":""),gg=performance.getEntriesByType("navigation")[0],ll=gg?.type==="reload";function fl(e){return po?ll?sessionStorage.getItem(as+e):null:localStorage.getItem(as+e)}function yg(){try{const e=fl("experiment");if(e)return gi(e)}catch{}if(po)return gi(po)}function bg(){try{const e=cl.parse(JSON.parse(fl("preferences")??"null"));return ll?e:{...e,mode:Jo.mode,explore:Jo.explore}}catch{return Jo}}function dl(e){try{const n=po?sessionStorage:localStorage;n.setItem(as+"experiment",ra(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(as+"preferences",JSON.stringify(cl.parse(e)))}catch{}}function pl(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function vg(e){if(e.size>sl)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return gi(t)}const ar=Math.PI/180;function wg(e,n,t=0){const r=e*ar,o=n*ar,s=t*ar,i=Math.sin(r),a=Math.cos(r),c=Math.sin(o),u=Math.cos(o),l=Math.sin(s),d=Math.cos(s),p=[[-c,a*u,i*u],[u,a*c,i*c],[0,-i,a]].map(([b,k,w])=>[d*b-l*k,l*b+d*k,w]),[f,m,h]=p,y=([b,k,w])=>(b-=.5,k-=.5,w-=.5,[f[0]*b+m[0]*k+h[0]*w,f[1]*b+m[1]*k+h[1]*w,f[2]*b+m[2]*k+h[2]*w]),g=p.reduce((b,k,w)=>k[2]>1e-10?b|4>>w:b,0);return{theta:e,phi:n,roll:t,axes:p,project:y,nearest:g}}function kg(e,n,t,r,o){const s=n.length===6,[i,a]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),c=s?2/Math.sqrt(3):Math.SQRT2,u=g=>Math.abs(g)+c*Math.sqrt(Math.max(0,1-g*g)),l=Math.cos(Math.PI/8)+c*Math.sin(Math.PI/8),d=Math.max(c,u(e.axes[2][0])),p=Math.max(l,u(e.axes[2][1])),f=Math.max(1,Math.min(r/d,o/p)),m=t[0]-i*f,h=t[1]-a*f;return{map:g=>{const[b,k,w]=e.project(g);return[m+f*b,h+f*k,w]},size:f,ox:m,oy:h,cam:e,vertices:n,center:t,width:r,height:o}}const ml=e=>(e%360+360)%360;function xg([e,n,t],r){const o=l=>fe(ml(l/ar),12)%360,s=Math.hypot(t[0],t[1]),i=t[0]*Math.sin(r)-t[1]*Math.cos(r)<0?-1:1,a=s<1e-12?r:Math.atan2(i*t[0],-i*t[1]),c=([l,d])=>Math.cos(a)*l+Math.sin(a)*d,u=Math.atan2(-c(e),c(n));return[o(Math.atan2(i*s,t[2])),o(u),o(a)]}function _g({cam:e,size:n},t=1){return oa(e,1/(.78*n*t*ar))}function oa(e,n){let t=e.axes,r=[e.theta,e.phi,e.roll],o=0,s=0;return(i,a)=>{const c=i-o,u=a-s,l=Math.hypot(c,u);if(!l)return r;o=i,s=a;const d=c/l,p=u/l,f=l*n*ar,m=Math.cos(f),h=Math.sin(f);return t=t.map(([y,g,b])=>{const k=d*y+p*g,w=(m-1)*k+h*b;return[y+d*w,g+p*w,m*b-h*k]}),r=xg(t,r[2]*ar),r}}function zg(e,n){const[t,r,o]=e.axes.map(s=>s[2]);return n?[[[0,2,4],-o,.12],[[1,3,5],o,.12],[[2,3,5,4],(Math.sqrt(3)*t+r)/2,.095],[[0,1,5,4],-r,.07],[[0,1,3,2],(-Math.sqrt(3)*t+r)/2,.055]]:[[[0,1,3,2],-t,.095],[[4,5,7,6],t,.095],[[0,1,5,4],-r,.055],[[2,3,7,6],r,.055],[[0,2,6,4],-o,.125],[[1,3,7,5],o,.125]]}function Hs(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Zn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function Mg(e,n,t=1){const r=[],o=e.length-1;let s=0,i,a=e[0],c=0;for(let u=1;u<=o;u++){const l=e[u-1],d=e[u],p=Math.floor((u-1)*t/o),f=n?Math.max(1,Math.ceil(Math.abs(d[2]-l[2])*n)):1;for(let m=1;m<=f;m++){const h=m===f?d:fn(l,d,m/f),y=(u-1+m/f)/o,g=n?Math.round((a[2]+h[2])*n/2):0;(!i||g!==i.z||p!==i.tone)&&(i={z:g,tone:p,offset:s,points:[a],times:[c]},r.push(i)),i.points.push(h),i.times.push(y),s+=Zn(a,h),a=h,c=y}}return r}const tn=e=>fe(e[0],3)+" "+fe(e[1],3);function bi({points:e,times:n}){let t="M"+tn(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+tn(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const a=i+s>>1;n[a]<=o?s=a:i=a}return t.slice(0,r[s])+"L"+tn(fn(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function Sg(e){const n=[],t=[],r=1.25*e;function o(a,c,u=!1,l="solid"){const d={width:c,reveal:u,dash:l,cuts:[],runs:[],heads:[],length:0};n.push(d);for(let p=1;p<a.length;p++){const f=a[p-1],m=a[p],h=Zn(f,m),y=d.length;d.length+=h,!(h<.002)&&t.push({p:f,q:m,len:h,path:d,start:y,i:p,count:a.length-1,dx:m[0]-f[0],dy:m[1]-f[1],left:Math.min(f[0],m[0]),right:Math.max(f[0],m[0]),top:Math.min(f[1],m[1]),bottom:Math.max(f[1],m[1])})}return d}function s(a,c){return a.dash==="solid"||(a.dash==="dashed"?c%10<=6:c%5<=1)}function i(){t.sort((a,c)=>a.left-c.left);for(let a=0;a<t.length;a++){const c=t[a];for(let u=a+1;u<t.length;u++){const l=t[u];if(l.left>c.right)break;if(l.top>c.bottom||l.bottom<c.top||c.path===l.path&&Math.abs(c.i-l.i)<2)continue;const d=c.dx*l.dy-l.dx*c.dy;if(Math.abs(d)<1e-6)continue;const p=l.p[0]-c.p[0],f=l.p[1]-c.p[1],m=(p*l.dy-f*l.dx)/d,h=(p*c.dy-f*c.dx)/d;if(m<0||m>1||h<0||h>1)continue;const y=c.start+c.len*m,g=l.start+l.len*h;if(c.path===l.path&&Math.abs(y-g)<16*e)continue;const b=c.p[2]+m*(c.q[2]-c.p[2])-l.p[2]-h*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const k=b>0?c:l,w=b>0?l:c,z=b>0?g:y;if(!s(k.path,b>0?y:g))continue;const _=Math.abs(d)/(c.len*l.len),x=Math.min(4*e+r,(r+k.path.width*.5)/Math.max(_,.44))+w.path.width*.45,P=k.path.reveal?(k.i-1+(b>0?m:h))/k.count:0;w.path.cuts.push({lo:z-x,hi:z+x,time:P})}}for(const a of n){a.cuts.sort((u,l)=>u.lo-l.lo);const c=[];for(const u of a.cuts){const l=c.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):c.push(u)}a.cuts=c}return n}return{add:o,compute:i}}function Pg(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,a=0;for(let c=1;c<t.length;c++){const u=t[c-1],l=t[c],d=Zn(u,l),p=i+d;if(!d)continue;let f=i;for(;f<p;){for(;a<n.length&&n[a].hi<=f;)a++;const m=n[a];if(m&&m.lo<=f){s=null,f=Math.min(p,m.hi);continue}const h=Math.min(p,m?m.lo:1/0);if(!s){const g=(f-i)/d;s={offset:f,points:[f===i?u:fn(u,l,g)],times:[r[c-1]+g*(r[c]-r[c-1])]},o.push(s)}const y=(h-i)/d;s.points.push(h===p?l:fn(u,l,y)),s.times.push(r[c-1]+y*(r[c]-r[c-1])),f=h}i=p}return o}function Og(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let a=0;for(let c=0;c<r.length;c++){let u=function(w){const z=y?f.filter(x=>x.time<=w):f,_=i?Ce(w,l.times[0],l.times.at(-1)):1;if(!(g===z.length&&k===_)){if(k=_,g!==z.length){g=z.length;const x=Pg(l,z);if(b=x.map(bi),m){for(;h.length<b.length;){const P=d.cloneNode(!1);h.at(-1).after(P),h.push(P)}x.forEach((P,S)=>we(h[S],"stroke-dashoffset",-P.offset))}}m?h.forEach((x,P)=>we(x,"d",b[P]?.(_)||"")):we(d,"d",b.map(x=>x(_)).join(""))}};const{run:l,node:d}=r[c],p=r[c+1]?.run.offset??t.length;for(;a<o.length&&o[a].hi<=l.offset;)a++;const f=[];for(let w=a;w<o.length&&o[w].lo<p;w++)o[w].hi>l.offset&&f.push(o[w]);if(!f.length&&!i){we(d,"d",bi(l)(1));continue}const m=t.dash!=="solid",h=[d],y=f.some(w=>w.time>0);let g=-1,b=[],k;y||i?n.push(u):u(1)}for(const{node:c,pos:u,time:l}of s){const d=o.filter(f=>f.lo-2<u&&u<f.hi+2),p=f=>we(c,"visibility",f>=l&&!d.some(m=>m.time<=f)?"visible":"hidden");i||d.some(f=>f.time>0)?n.push(p):d.length&&p(1)}}}function sa(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function a(c){c&&((o.sub!=null||o.sup!=null)&&i(),o.base+=c)}for(const c of t.matchAll(r)){if(a(t.slice(s,c.index)),c[1])a(c[1]);else{const u=c[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=c[3]??c[4]}s=c.index+c[0].length}return a(t.slice(s)),n}function vi(e,n){for(const{base:t,sub:r,sup:o}of sa(n))e.append(t),(r||o)&&e.append(B("span","ga-scripts",r?B("sub","",r):null,o?B("sup","",o):null));return e}function Eg(e,n,t){const r=sa(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,a,c)=>i?_e(e,"tspan",{x:o,y:a*t,"font-size":t*c},i).getComputedTextLength():0;for(const{base:i,sub:a,sup:c}of r)o+=s(i,0,1),o+=Math.max(s(a,.28,.72),s(c,-.42,.72));return o}function Ec(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(fe(t,4));return[...n,1]}const Ic=new WeakMap;function Ig({corners:e,edges:n,kind:t},r,o,s){const i=Ic.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const a=Ec(s?.25:r),c=Ec(o),u=a.slice(1,-1),l=[];if(s||t==="square"){for(const p of u)l.push([[p,0],[p,1]]);for(const p of c.slice(1,-1))l.push([[0,p],[1,p]])}else if(t==="simplex")for(let p=0;p<3;p++){const f=e[p],m=e[(p+1)%3],h=e[(p+2)%3];for(const y of u)l.push([fn(m,f,y),fn(h,f,y)])}else for(const[p,f,,m]of n){const h=e[p],y=e[f];if(t==="prism"){if(m!==0||h[2]!==0)continue;for(const g of u){const b=fn(h,y,g);l.push([[h[0],h[1],g],[y[0],y[1],g]],[b,[b[0],b[1],1]])}}else for(let g=0;g<h.length;g++)if(!(g===m||h[g]!==0))for(const b of u){const k=h.slice(),w=y.slice();k[g]=b,w[g]=b,l.push([k,w])}}const d={tx:a,ty:c,lines:l};return Ic.set(e,{dx:r,dy:o,history:s,grid:d}),d}function hl(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function $g(e,n,{panel:t,focus:r,movieMode:o,activeEdit:s,editCaption:i}){const{sq:a,prism:c,sym:u,flat:l,coords:d,validPoint:p}=pt(e.game.kind),{show:f,discrete:m,end:h,history:y,currentRule:g,ink:b,progressAtTime:k,atTime:w}=ko(e);function z(M){return c()?[1-M[0]-.5*M[1],Math.sqrt(3)/2*M[1],M[2]]:M}function _(M){const{project:O}=M;return j=>O(z(j))}function x(M,O,j,q){const G=e.origin==="grid",V=O?Ce(Math.floor(j/13),1,e.density):Ce(Math.round(e.density/4),2,6),se=xe(V).map(te=>(te+.5)/V);let ae;G?u()?ae=xe(V).flatMap(te=>xe(V-te).map(ue=>[(te+1/3)/V,(ue+1/3)/V,(V-te-ue-2/3)/V])):O?ae=se.flatMap(te=>se.map(ue=>[te,ue])):ae=se.flatMap(te=>se.flatMap(ue=>se.map(Ke=>[te,ue,Ke]))).filter(p):ae=[e.p,...n.seeds.slice(0,48).filter(te=>te.join(",")!==n.at)];const W=ae.map(te=>{const ue=n.field(te),Ke=M(te),le=M(te.map((oe,Pe)=>oe+.01*ue[Pe]));return[Ke,le,Zn(Ke,le)]}),U=Math.max(1e-8,...W.map(te=>te[2])),Q=q*Math.min(e.length,O&&G?j/V*.81:45);let ce="",me="";for(const[[te,ue],[Ke,le],oe]of W){if(oe<U*1e-5)continue;const Pe=Q*(e.normalize?1:oe/U),je=(Ke-te)/oe,Ae=(le-ue)/oe,Re=Math.min(Pe*.87,e.vectorTip*q),kn=G?.48:0,vr=te+(1-kn)*Pe*je,he=ue+(1-kn)*Pe*Ae,ge=vr-Re*je,ke=he-Re*Ae,qe=[ge+.2*Re*je,ke+.2*Re*Ae];ce+="M"+tn([te-kn*Pe*je,ue-kn*Pe*Ae])+"L"+tn(qe),me+="M"+tn(qe)+"L"+tn([ge+Ae*Re*.2,ke-je*Re*.2])+"L"+tn([vr,he])+"L"+tn([ge-Ae*Re*.2,ke+je*Re*.2])+"Z"}return{shafts:ce,heads:me}}const P=Sn.querySelector("svg");function S(M,O,j){const q=!!M&&e.signpost&&t!=="export";if(Sn.hidden=!q,!q)return;const G=Sn.parentElement.getBoundingClientRect(),V=G.width<450?4:10,se=O.left+(O.width-N*ee)/2-G.left-V,ae=G.bottom-3-O.top-(O.height-F*ee)/2,W=he=>[se+he[0]*ee,ae-he[1]*ee];let U=G.width<415?82:G.width<530?98:112;for(const[he,ge]of j){const ke=W(he),qe=W(ge),Fn=(ke[1]-ke[0])/(qe[0]-ke[0]-qe[1]+ke[1]),Qn=Math.min(Math.max(...ke),Math.max(...qe),Fn>0&&Fn<1?Math.max(...fn(ke,qe,Fn)):1/0);U=Math.min(U,Qn+2)}for(const he of ve.querySelectorAll("[data-pay-label]")){const ge=he.getBoundingClientRect();U=Math.min(U,Math.max(ge.left-G.left-V,G.bottom-ge.bottom-3))}const Q=Math.max(62,Math.floor(U)),ce=Q/2,me=ce-(Q<80?15:19),te=[e.game.kind,e.theta,e.phi,e.roll,Q,V].join(",");if(Sn.dataset.view===te)return;Sn.dataset.view=te,Object.assign(Sn.style,{width:Q+"px",height:Q+"px",left:V+"px"}),we(P,"viewBox","0 0 "+Q+" "+Q),P.replaceChildren();const ue=M.cam.axes,Ke=z([0,0,0]),le=d().map((he,ge)=>{const qe=z(xe(3).map(Qn=>+(ge===Qn))).map((Qn,wr)=>Qn-Ke[wr]),Fn=xe(3).map(Qn=>Rt(qe.map((wr,Cs)=>wr*ue[Cs][Qn])));return{name:he,v:Fn,color:Te(["x","y","gold"][ge])}}).sort((he,ge)=>he.v[2]-ge.v[2]);He(Sn,"Rotate "+d().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const oe=(he,ge)=>[ce+ge*he[0],ce+ge*he[1]],Pe=(he,ge,ke,qe,Fn=1,Qn="none")=>_e(P,"line",{x1:he[0],y1:he[1],x2:ge[0],y2:ge[1],stroke:ke,"stroke-linecap":"round","stroke-width":qe,opacity:Fn,"stroke-dasharray":Qn}),je=(he,ge,ke,qe="none")=>_e(P,"circle",{cx:he[0],cy:he[1],r:ge,fill:ke,stroke:qe,"stroke-width":1.2}),Ae=[ce,ce],Re=xe(49).map(he=>{const ge=2*Math.PI*he/48;return ue[0].map((ke,qe)=>ke*Math.cos(ge)+ue[1][qe]*Math.sin(ge))}),kn=Re.map(he=>oe(he,me*.92));_e(P,"polygon",{points:kn.map(tn).join(" "),fill:Te("accent"),"fill-opacity":.06});for(const he of[!1,!0]){let ge="";for(let ke=1;ke<kn.length;ke++)Re[ke][2]+Re[ke-1][2]>0===he&&(ge+="M"+tn(kn[ke-1])+"L"+tn(kn[ke]));_e(P,"path",{d:ge,fill:"none",stroke:Te("axis"),"stroke-width":he?1.1:.85,opacity:he?.48:.23})}for(const{v:he,color:ge}of le){const ke=oe(he,-me*.91);Pe(Ae,ke,ge,1.25,.52,"2 3.5"),Zn(ke,Ae)>8&&je(ke,2.1,Te("paper"),ge)}const vr=[];for(const{name:he,v:ge,color:ke}of le){const qe=Math.hypot(ge[0],ge[1]),Fn=qe>.001?[ge[0]/qe,ge[1]/qe]:[.74,.68],Qn=oe(ge,me),wr=Math.min(8,me*qe*.62);me*qe>=7?(Pe(Ae,oe(Fn,me*qe-wr*.65),ke,Q<80?1.65:2),_e(P,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:ke,transform:"translate("+tn(Qn)+") rotate("+Math.atan2(Fn[1],Fn[0])*180/Math.PI+") scale("+wr/8+")"})):je(Ae,5.6,Te("paper"),ke);const Cs=Math.max(14,me*qe+(Q<80?8:10));let Fa=[],Za=1/0;for(const Ca of[0,.45,-.45,.85,-.85,1.3,-1.3]){const La=Math.atan2(Fn[1],Fn[0])+Ca,Ls=oe([Math.cos(La),Math.sin(La)],Cs),Ra=Math.abs(Ca)+10*vr.filter(Io=>Zn(Ls,Io.p)<14).length+4*le.filter(Io=>Io.name!==he&&Zn(Ls,oe(Io.v,me))<10).length;Ra<Za&&(Fa=Ls,Za=Ra)}vr.push({name:he,color:ke,p:Fa})}je(Ae,3.3,Te("ink"),Te("paper"));for(const{p:he,name:ge,color:ke}of vr)_e(P,"text",{x:he[0],y:he[1]+.5,fill:ke,"font-size":Q<80?13:16,"font-weight":600,"font-style":"italic","font-family":Te("serif"),"text-anchor":"middle","dominant-baseline":"central"},ge)}const E=ve.getBoundingClientRect(),I=Ye(".gs-main").classList.contains("ga-paper-grid")?hl(e):null,N=I?.W??E.width,F=I?.H??E.height;if(N<40||F<40||!E.width||!E.height)return null;ve.replaceChildren(),we(ve,"viewBox","0 0 "+N+" "+F),I?we(ve,"text-rendering","geometricPrecision"):ve.removeAttribute("text-rendering"),He(ve,e.game.name+" · "+g()+" · "+(y()?"Strategy history":xt[e.game.kind][1]+" phase portrait"));const C=y()||l();C&&(Sn.hidden=!0);const L=I?Math.min(F,N)*e.padding/100:8,K=!I&&(N<398||F<338),T=K?.92:1,Z=I?.font??Ce(e.points*1.1*T,11,K?14:20),re=Te("serif"),ee=Math.min(E.width/N,E.height/F),be=e.labels,Le=be?e.heading.trim():"",Ve=e.caption?e.game.name+" · "+g():"",pn=t!=="export"&&!r;s?Uo.querySelectorAll("button").forEach(M=>M.remove()):Uo.replaceChildren();const wn=be?Math.max(25,Z*2.15):Math.max(0,Z+4-L),On=I&&be?Math.max(L,Z*.7):L,mn=On+wn+3,Un=L+6;function En(M,O,j,q,G,V,se,ae=!1,W={}){if(s?.dataset.plotKey===j)return;const U=String(j.startsWith("axes.")?e.axes[Number(j.slice(5))]:e[j]).trim(),Q=!U&&j==="heading";if(Q&&!pn)return;const ce=U||G;let me=0;if(!Q){const ue=W.italic??(!y()&&j.startsWith("axes.")),Ke=Ot(0,0,"",V,W.fill||Te("ink"),"start",{"data-label":j,opacity:W.opacity??1,"font-weight":j==="heading"?600:W.weight||400,"font-style":ue?"italic":"normal","xml:space":"preserve"}),le=Eg(Ke,ce,V),oe=Math.min(1,Math.max(12,se)/Math.max(1,le));me=le*oe,W.anchor==="end"&&(M-=me/2),W.anchor==="start"&&(M+=me/2),ae||(M=Ce(M,me/2+3,N-me/2-3)),we(Ke,"transform","translate("+M+" "+O+")"+(ae?" rotate(-90)":"")+" scale("+oe+" "+Math.max(.82,oe)+") translate("+-le/2+" 0)")}if(t==="export")return;M=M*ee+(E.width-N*ee)/2,O=O*ee+(E.height-F*ee)/2;const te=Fe(Q?ce:"",()=>i(j,q,te,M,O),"ga-editable"+(Q?" ga-placeholder":""),Q?"edit":"");He(te,"Edit "+q.toLowerCase()),te.dataset.plotKey=j,te.onpointerdown=ue=>{s&&ue.preventDefault()},te.style.left=M+"px",te.style.top=O+"px",Q||(te.style.width=me*ee+10+"px",te.style.height=V*1.3*ee+3+"px"),te.style.transform="translate(-50%,-50%)"+(ae?" rotate(-90deg)":""),Uo.append(te)}function Ot(M,O,j,q=Z,G=Te("ink"),V="middle",se={}){return _e(ve,"text",{x:M,y:O,fill:G,"font-family":re,"font-size":q,"text-anchor":V,"dominant-baseline":"central",...se},j)}function dr(M,O,j,q){const G=Ot(M,O,Ve,q,Te(Le?"quiet":"ink")),V=G.getComputedTextLength();V>j&&(we(G,"font-size",Math.max(10,q*j/V)),G.getComputedTextLength()>j&&(we(G,"textLength",j),we(G,"lengthAdjust","spacingAndGlyphs")));const se=Math.min(V,j),ae=Ce(M,(N-j+se)/2,(N+j-se)/2);return we(G,"x",ae),ae+se/2}const gt=u()&&!y(),pr=(e.axisLabels??be)&&C&&!gt,Kn=!y()&&f("payoffLabels"),Kt=pr&&e.ticks,Wn=Ce(e.styles.payoffLabels.size*T,9,K?15:20),mr=K?Math.min(Z,11.5):Z,hr=.7*Wn+Math.max(8,Kt?.7*mr:0)+2,gr=Kn&&a()?hr+.4*Wn:0,A=Z*1.29,D=(Kt?Z*1.56:0)+(pr?Z*1.76:0),Y=Kt?Z*(e.ytick.toString().length>4?3.25:2.6)+12:0;let R=L+Y+(pr?A*1.33:12),J=N-L-12,ie=F-Un-D-gr,de=mn+7+gr;if(y()&&(de+=Z*2.2,J-=8),a()&&!y()){const M=Math.max(24,Math.min(J-R,ie-de));R+=(J-R-M)/2,J=R+M,de+=(ie-de-M)/2,ie=de+M}if(gt){const M=Kn?Wn*1.75:8,O=Math.min(N-2*L-2*(Kn?Math.max(30,Wn*2.2):11),(F-mn-Un-2*M-14)*2/Math.sqrt(3));R=(N-O)/2,J=R+O,de=mn+(F-mn-Un-O*Math.sqrt(3)/2)/2,ie=de+O*Math.sqrt(3)/2}const Ne=J-R,Qe=ie-de,cn=C&&!I?(R+J)/2:N/2,Et=2*Math.min(cn,N-cn)-2*L-12,zn=On+wn/2;if(Ve&&!Le){const M=be?zn:(L+wn)/2,O=dr(cn,M,Math.max(30,N-2*L-(be?64:12)),Z);be&&En(O+16,M,"heading","Plot title","",Z,30)}else be&&En(cn,zn-(Ve?Z*.46:0),"heading","Plot title","Add title",Z*1.3,Et),Ve&&dr(cn,On+wn*.86,Math.max(30,Et),Math.max(11,Z*.91));const In=M=>[R+M[0]*Ne,ie-M[1]*Qe];let pe=gt?M=>In([M[1]+M[0]/2,M[0]]):In,Hn=()=>0,qn=null;if(!C){const M=Kn?Math.max(108,Wn*9.1):38,O=Kn?Math.max(78,Wn*4.8):45,j=wg(e.theta,e.phi,e.roll),q=[N/2,mn+(F-mn-Un)/2];qn=kg(j,n.corners.map(z),q,e.scale*(N-2*L-M),e.scale*(F-mn-Un-O)),pe=V=>qn.map(z(V)).slice(0,2);const G=_(j);Hn=V=>G(V)[2]}const $n=(M,O)=>{const j=(ie-O)/Qe,q=(M-R)/Ne-j/2;return[j,q,1-j-q]},Wt={W:E.width,H:E.height,zoom:ee,left:R,yt:de,span:Ne,rise:Qe,planar:C,project:pe,triangle:gt,fromTriangle:$n,cameraFrame:qn},Yn=[],Xn=new Set,An=[],hn=!C&&e.depthCue==="gaps"?Sg(T):null,un=!C&&e.depthCue==="shade",yr=C?[]:zg(qn.cam,c()),Rr=M=>n.corners[M],Dr=C?[]:n.corners.map(M=>qn.map(z(M))),Ht=Dr.map(M=>M[2]),za=C?1:Math.max(...Ht),Ma=C?-1:Math.min(...Ht),Po=M=>Ce(.65+.92*(2*M-za-Ma)/(za-Ma)),Sa=(M,O,j)=>un?.25+.75*Po((Ht[M]+Ht[O])/2):hn&&j<0?.31:1;function Pa(M,O){e.background==="Transparent"?M["stroke-opacity"]*=O:M.stroke="color-mix(in srgb,"+M.stroke+" "+yi(O)+","+Te("paper")+")"}const Yt=(M,O=e.styles[M].size,j=b(M))=>({fill:"none",stroke:j,"stroke-width":Math.max(.35,O*T),"stroke-opacity":e.styles[M].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[M].dash]||"none"});function Oa(M,O,j,q,G){return _e(ve,"line",{x1:M[0],y1:M[1],x2:O[0],y2:O[1],...Yt(j,q,G)})}function Ea(M,O,j,q,G=b(j),V=ve){const se=q*T/5,ae=Math.atan2(O[1]-M[1],O[0]-M[0])*180/Math.PI;return _e(V,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+tn(O)+") rotate("+ae+") scale("+se+")",fill:G,opacity:e.styles[j].alpha/100})}function Xt(M,O,j={},q=ve,G=1){const V=e.styles[O==="lead"?"start":O],se=V.size*T*G,ae=b(O),W=_e(q,"g",{transform:"translate("+tn(M)+")",opacity:V.alpha/100,...j});Xn.size&&["rest","ne","border"].includes(O)&&[...Xn].some(Q=>Zn(M,pe(n.corners[Q]))<.01)&&An.push(W);const U={fill:V.marker==="ring"?Te("paper"):ae,stroke:V.marker==="ring"?ae:Te("paper"),"stroke-width":Math.max(1.25,1.55*T)};return["diamond","square"].includes(V.marker)?_e(W,"rect",{x:-se*.74,y:-se*.74,width:se*1.48,height:se*1.48,rx:.7,transform:V.marker==="diamond"?"rotate(45)":"",...U}):_e(W,"circle",{r:se,...U}),W}const{tx:af,ty:cf,lines:uf}=Ig(n,e.xtick,e.ytick,y());function Es(){if(f("grid"))for(const[M,O]of uf)Oa(pe(M),pe(O),"grid")}if(gt){const M=n.corners.map(pe);_e(ve,"polygon",{points:M.map(O=>O.join(",")).join(" "),fill:"transparent","data-plane":"true"}),Es(),f("border")&&_e(ve,"polygon",{points:M.map(O=>O.join(",")).join(" "),...Yt("border")})}else if(C){if(_e(ve,"rect",{x:R,y:de,width:Ne,height:Qe,fill:"transparent","data-plane":"true"}),Es(),Kt){let M=-1/0;for(const O of af){if(Kn&&(O===0||O===1))continue;const j=R+O*Ne;O>0&&O<1&&(j-M<Z*2.65||J-j<Z*2.45)||(M=j,Ot(j,ie+gr+Z*1.19,""+fe(O*(y()?h():1),3),mr,Te("quiet")))}M=1/0;for(const O of cf){if(Kn&&(O===0||O===1))continue;const j=ie-O*Qe;O<1&&(M-j<Z*1.38||j-de<Z*1.28)||(M=j,Ot(R-10,j,""+O,mr,Te("quiet"),"end"))}}if(pr){const M=Kt?Z*2.64:Z*1.1,O=R-Y-A*.48,j=(ie+de)/2,q=y()?e.probAxis:e.axes[1];En((R+J)/2,ie+gr+M,y()?"timeAxis":"axes.0","X-axis label",y()?m()?"Iteration":"Time":"x",A,Ne);const G=y()||sa(q||"").map(V=>V.base).join("").length>1;En(O,j,y()?"probAxis":"axes.1","Y-axis label",y()?"Probability":"y",A,G?Qe:A*1.7,G)}f("border")&&_e(ve,"rect",{x:R,y:de,width:Ne,height:Qe,...Yt("border")})}else{if(un)for(const[M,O,j]of yr)O>=-1e-7||_e(ve,"polygon",{points:M.map(q=>tn(Dr[q])).join(" "),fill:Te(e.mono?"black":"axis"),"fill-opacity":j,"data-depth-face":M.join("-")});if(Es(),f("border"))for(const[M,O,j]of n.edges){const q=Hs(yr,M,O),G=[Dr[M],Dr[O]],V=Yt("border");V["stroke-opacity"]*=Sa(M,O,q);const se=_e(ve,"path",{...V,"data-edge":q});hn&&V["stroke-opacity"]?hn.add(G,V["stroke-width"],!1,e.styles.border.dash).runs.push({node:se,run:{points:G,times:[0,1],offset:0}}):we(se,"d","M"+tn(G[0])+"L"+tn(G[1])),q>0&&(j!==0||!e.rest||!f("rest")||!n.restSets.length)&&(Yn.push(se),Xn.add(M),Xn.add(O))}}const Is=!C&&(un||f("ne")&&n.sets.length||e.rest&&f("rest")&&n.restSets.length),Oo=Is?hn?12:un?32:96:0,Ur=new Map,qr=[],br=Is?_e(ve,"g",{"data-scene":"depth"}):null,$s=M=>Is?(Ur.has(M)||Ur.set(M,_e(null,"g",{"data-depth":M})),Ur.get(M)):ve,Ns=M=>[...pe(M),Hn(M)],Gr=M=>$s(Math.round(Hn(M)*Oo));function lf(M,O){let j;qr.push(q=>{const G=q>=O;G!==j&&(we(M,"visibility",G?"visible":"hidden"),j=G)})}function js(M,O,{color:j=b(O),width:q,arrows:G=!1,index:V=-1,dash:se,rear:ae=!1}={}){if(M.length<2)return;const W=O==="orbits"&&o()&&e.trail==="Reveal over time",U=G&&!e.mono&&e.styles[O].scheme!=="Flat",Q=e.styles[O].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ce=U?Math.min(20,M.length-1):1,me=le=>{if(!U)return j;const oe=le/(ce-1||1)*2,Pe=Math.min(1,Math.floor(oe));return"color-mix(in srgb,"+Te(Q[Pe])+" "+yi(1-(oe-Pe))+","+Te(Q[Pe+1])+")"},te=hn&&e.styles[O].alpha>0?hn.add(M,Yt(O,q)["stroke-width"],W,e.styles[O].dash):null;for(const le of Mg(M,Oo,ce)){const oe=Yt(O,q,me(le.tone));if(un&&G){const Re=Po(le.z/Oo);oe["stroke-width"]*=.76+.41*Re,Pa(oe,.25+.75*Re)}else ae&&Pa(oe,.58);se&&(oe["stroke-dasharray"]=se),oe["stroke-dasharray"]!=="none"&&Object.assign(oe,{"stroke-dashoffset":-le.offset});const Pe=_e($s(le.z),"path",{...oe,"data-curve":O});if(te){te.runs.push({run:le,node:Pe});continue}const je=bi(le);if(!W){we(Pe,"d",je(1));continue}let Ae;qr.push(Re=>{const kn=Ce(Re,le.times[0],le.times.at(-1));kn!==Ae&&(we(Pe,"d",je(kn)),Ae=kn)})}if(!G||!e.heads)return;const ue=[0];for(let le=1;le<M.length;le++)ue.push(ue[le-1]+Zn(M[le],M[le-1]));const Ke=ue.at(-1);if(!(Ke<15))for(let le=0;le<e.heads;le++){const oe=e.stagger&&V>=0?V*.381966%1:0,Pe=Ke*(le+(e.position+oe)%1)/e.heads,je=ue.findIndex(Re=>Re>=Pe);if(je<=0)continue;const Ae=Ea(M[je-1],M[je],O,e.tip*(O==="trace"?1.3:1),me(Math.floor((je-1)*ce/(M.length-1))),$s(Math.round(M[je][2]*Oo)));un&&we(Ae,"opacity",e.styles[O].alpha/100*(.25+.75*Po(M[je][2]))),te?te.heads.push({node:Ae,pos:ue[je],time:W?je/(M.length-1):0}):W&&lf(Ae,je/(M.length-1))}}if(y()){const M=n.line(n.track),O=d().map((W,U)=>e.axes[U]||W),j=c()?[1,3,2]:[1,2,3],q=W=>Te(e.mono?"ink":"player"+j[W]),G=Math.min(77,(N-2*L)/O.length);O.forEach((W,U)=>{const Q=N/2+G*(U-(O.length-1)/2),ce=Oa([Q-21,mn+9],[Q-8,mn+9],"trace",2,q(U)),me=e.mono?["none","5 3","1 4"][U]:null;if(me&&we(ce,"stroke-dasharray",me),En(Q-2,mn+9,"axes."+U,d()[U]+" variable label",W,Z*1.15,G-26,!1,{italic:!0,anchor:"start",fill:q(U)}),n.active&&f("trace")){const te=M.map((ue,Ke)=>In([Ke/(M.length-1),ue[U]]));js(te,"trace",{color:q(U),dash:me})}});const V=_e(ve,"g",{visibility:n.active&&f("tracker")?"visible":"hidden"});_e(V,"line",{x1:0,x2:0,y1:de,y2:ie,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const se=O.map((W,U)=>_e(V,"circle",{cx:0,r:e.styles.tracker.size*T,fill:q(U),stroke:Te("paper"),"stroke-width":1.5}));return{...Wt,playMarker:()=>{const W=k();qr.forEach(U=>U(W)),we(V,"transform","translate("+(R+Ne*W)+" 0)"),w(n).forEach((U,Q)=>we(se[Q],"cy",ie-U*Qe))}}}if(f("field")&&!n.diagnostic){const{shafts:M,heads:O}=x(pe,C,Ne,T);_e(ve,"path",{"data-field":"shafts",d:M,...Yt("field")}),_e(ve,"path",{"data-field":"heads",d:O,fill:b("field"),opacity:e.styles.field.alpha/100}),br&&ve.append(br)}function Ia(M,O,j=-1){if(M.length<2)return;const q=(o()?n.line(M):n.portrait(M)).map(Ns);js(q,O,{arrows:!0,index:j})}f("orbits")&&n.paths.forEach((M,O)=>{(n.at!==M[0].join(",")||!f("trace"))&&Ia(M,"orbits",O)}),f("trace")&&Ia(n.track,"trace");const Ts=[];function ff(M,O,j,q){const G=M-N/2,V=O-mn-(F-mn-Un)/2,se=G<0?-1:1,ae=V<0?-1:1,W=Math.abs(G)>Math.abs(V)*1.3,U=se*(j/2+7),Q=ae*(q/2+7),ce=ae*(q+1),me=W?[[U,0],[U,ce],[U,-ce],[0,Q]]:[[0,Q],[0,Q+ce],[U,0],[U,ce]];me.push([0,-Q],[-U,0],[-U,ce],[U,-ce],[-U,-ce]);let te=[],ue=1/0;for(const[Ke,le]of me){const oe=Ce(M+Ke,j/2+3,N-j/2-3),Pe=Ce(O+le,mn+q/2,F-q/2-3);let je=Math.hypot(oe-M-Ke,Pe-O-le);for(const Ae of Ts){const Re=(j+Ae.w)/2-Math.abs(oe-Ae.x),kn=(q+Ae.h)/2-Math.abs(Pe-Ae.y);Re>.01&&kn>.01&&(je+=100+Re*kn)}if(Dr.some(([Ae,Re])=>Math.abs(oe-Ae)<j/2+6&&Math.abs(Pe-Re)<q/2+6)&&(je+=80),je<ue&&(te=[oe,Pe],ue=je),ue===0)break}return te}function $a(M,O,j,q,G,V,se,ae=.88){const W=Ot(M,O,j,q,V,"middle",{"font-family":mf+", Gentium, serif","font-weight":Da[G].weight,"font-kerning":"none",[Da[G].attribute]:"",opacity:e.styles[G].alpha/100});let U=W.getBBox();if(U.width>N*.37&&(we(W,"font-size",Math.max(9,q*(N*.37)/U.width)),U=W.getBBox()),G==="payoffLabels"&&!C){const[ce,me]=ff(M,O,U.width+7,U.height+4);we(W,"x",ce),we(W,"y",me),U=W.getBBox()}else(U.x<5||U.x+U.width>N-5)&&(we(W,"x",Ce(M,U.width/2+5,N-U.width/2-5)),U=W.getBBox());const Q=_e(null,"rect",{x:U.x-3.5,y:U.y-1,width:U.width+7,height:U.height+2,rx:3,fill:se,opacity:ae*e.styles[G].alpha/100});ve.insertBefore(Q,W),Ts.push({x:U.x+U.width/2,y:U.y+U.height/2,w:U.width+7,h:U.height+4})}const df=M=>n.at===M.join(",");f("start")&&n.seeds.slice(0,48).forEach(M=>{(!df(M)||!f("trace"))&&Xt(pe(M),"start",{},Gr(M))}),f("border")&&n.corners.forEach((M,O)=>{const q=hn&&yr.every(([G,V])=>!G.includes(O)||V<-1e-7)?.31:un?.24+.76*Po(Ht[O]):1;Xt(pe(M),"border",{"data-corner":O,opacity:q*e.styles.border.alpha/100},Gr(M),2.2)});const As=.9,Eo=new Map;if(f("ne")){for(const M of n.sets)if(!M.area)for(const O of[M.points[0],M.points.at(-1)])Eo.set(O.join(","),O)}function Na(M,O){for(const j of M){if(O==="rest"&&f("ne")&&n.sets.includes(j))continue;if(j.area){if(j.region==="ruled"){const W=j.points.map(pe),U=xe(W.length/2-1).map(Q=>{const ce=W[Q],me=W[Q+1],te=W.at(-Q-2),ue=W.at(-Q-1);return"M"+((me[0]-ce[0])*(ue[1]-ce[1])<(me[1]-ce[1])*(ue[0]-ce[0])?[ce,ue,te,me]:[ce,me,te,ue]).join("L")+"Z"});_e(ve,"path",{d:U.join(""),fill:b(O),opacity:.154*e.styles[O].alpha/100,"pointer-events":"none","data-region":O}),_e(ve,"polygon",{points:W.join(" "),fill:"none",stroke:b(O),"stroke-width":1.5,opacity:.7*e.styles[O].alpha/100,"pointer-events":"none"});continue}const ae=j.region==="prism"||j.region==="cube"?yr.map(([W])=>W.map(Rr)):[j.points];for(const W of ae)_e(ve,"polygon",{points:W.map(U=>pe(U).join(",")).join(" "),fill:b(O),...j.region==="polygon"?{stroke:b(O),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:(j.region==="polygon"?.7:.08)*e.styles[O].alpha/100,"pointer-events":"none","data-region":O});continue}const q=Math.max(2,e.styles[O].size*.69),G=(!C&&j.points.length===2?xe(97).map(ae=>j.at(ae/96)):j.points).map(Ns),V=(e.styles.ne.size*As*1.05+q/2)*T+1;for(const ae of Eo.values()){if(ae!==j.points[0]&&ae!==j.points.at(-1)&&!j.contains?.(ae))continue;const W=Ns(ae);for(let U=1;U<G.length;U++){const Q=G[U-1],ce=G[U];Ta(W,Q,ce)>V||(Q[2]=Math.min(Q[2],W[2]),ce[2]=Math.min(ce[2],W[2]))}}const se=hn&&j.edge&&Hs(yr,...j.edge)<0;js(G,O,{width:q,rear:se})}}if(e.rest&&f("rest")&&(Na(n.restSets,"rest"),n.rest.forEach(M=>Xt(pe(M),"rest",{},Gr(M)))),f("ne")){Na(n.sets,"ne");for(const M of Eo.values())Xt(pe(M),"ne",{"data-equilibrium":"endpoint"},Gr(M),As);n.ne.forEach(M=>Xt(pe(M),"ne",{},Gr(M)))}if(hn&&Og(hn,qr),br)for(const M of[...Ur.keys()].sort((O,j)=>O-j))br.append(Ur.get(M));Yn.length&&ve.append(...Yn,...An);const Fs=n.corners.map(M=>pe(M));function Zs(M,O){const j=pe(M);Fs.push(j);const q=2*(O*T+2);Ts.push({x:j[0],y:j[1],w:q,h:q})}if(f("weight")||Kn){if(f("ne")){for(const M of n.ne)Zs(M,e.styles.ne.size);for(const M of Eo.values())Zs(M,e.styles.ne.size*As)}f("trace")&&e.styles.trace.initial&&Zs(e.p,e.styles.start.size)}const ja=n.edges.map(([M,O])=>[pe(Rr(M)),pe(Rr(O))]);function Ta(M,O,j){const q=[j[0]-O[0],j[1]-O[1]],G=[M[0]-O[0],M[1]-O[1]];return Zn(M,fn(O,j,Ce(bt(q,G)/Math.max(1e-8,bt(q,q)))))}if(f("response")||f("weight"))for(const[M,{from:O,to:j,strict:q,weight:G}]of n.preferences.entries()){const V=pe(Rr(O)),se=pe(Rr(j)),ae=Zn(V,se);if(ae<5)continue;const W=Math.min(e.styles.response.size,ae*.34/T);if(f("response")&&q){const U=fn(V,se,(f("weight")?.36:.5)+W*T*.43/ae),Q=Ea(V,U,"response",W);if(we(Q,"data-preference",O+"-"+j),!C){const ce=Hs(yr,O,j);we(Q,"opacity",e.styles.response.alpha/100*Sa(O,j,ce)),br&&ce<0&&ve.insertBefore(Q,br)}}if(f("weight")){const U=G,Q=Ce(e.styles.weight.size*T,11,20),me=[f("response")&&q?.65:.5,.57,.73,.81,.21,.45,.28].map(oe=>fn(V,se,oe)),te=oe=>Math.min(...Fs.map(Pe=>Zn(oe,Pe))),ue=me.filter(oe=>te(oe)>Q*(1.15+.46*U.length)),le=ue.find(oe=>ja.every(([Pe,je],Ae)=>M===Ae||Ta(oe,Pe,je)>Q*.87)&&(!f("response")||!q||Zn(oe,fn(V,se,.36))>W*T*.58+Q*.55))??ue[0]??me.reduce((oe,Pe)=>te(oe)>=te(Pe)?oe:Pe);Fs.push(le),$a(le[0],le[1],U,Q,"weight",b("weight"),Te("paper"),.86)}}if(Kn){const M=xe(n.corners.length);C||M.sort((O,j)=>Ht[j]-Ht[O]);for(const O of M){const j=n.corners[O],[q,G]=pe(j),V=n.payoffLabels[O],se=a()?hr*(j[1]?-1:1):gt?hr*(O?1:-1):0;$a(q,C?Ce(G+se,Wn,F-Wn):G,V,Wn,"payoffLabels",b("payoffLabels"),Te("paper"),.84)}}const Aa=pe(e.p);C||S(qn,E,ja),f("trace")&&e.styles.trace.initial&&n.active&&Xt(Aa,"lead",{"data-dot":!0,"data-start":"highlight"});let Br=null;if(f("tracker")&&n.active&&f("trace")){Br=Xt(Aa,"tracker",{"data-dot":!0});const M=_e(null,"circle",{r:e.styles.tracker.size*T*2.1,fill:b("tracker"),opacity:.15});Br.prepend(M)}return{...Wt,playMarker:()=>{const M=k();qr.forEach(O=>O(M)),Br&&(we(Br,"visibility",M===0?"hidden":"visible"),we(Br,"transform","translate("+tn(pe(w(n)))+")"))}}}function mo(e){const n=e.map(s=>{const[i,a="0"]=String(s).split("e"),[c,u=""]=i.split(".");return{mantissa:BigInt(c+u),power:Number(a)-u.length}}),t=Math.min(...n.map(s=>s.power));return{scaled:n.map(({mantissa:s,power:i})=>s*10n**BigInt(i-t)),exponent:t,value:s=>t?+(s+"e"+t):Number(s)}}function xo(e){return mo(e).scaled}function gl(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function jn(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function wi(e,n,t){if(e===0)return jn(n,t[2],t[1]);if(n===0)return jn(e,t[2],t[0]);if(e+n===1)return jn(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const a=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*a?0:i}const Ys=[0,1,2];function Ng([e,n]){const t=mo(e),r=mo(n),o=t.exponent>=-15&&t.scaled.every(l=>Math.abs(Number(l))<=Number.MAX_SAFE_INTEGER/4)?10**-t.exponent:1,s=l=>Ys.map(d=>Ys.map(p=>{const f=t.scaled[2*d+l]-t.scaled[2*p+l];return o===1?t.value(f):Number(f)})),i=s(0),a=s(1),c=Ys.map(l=>r.value(r.scaled[2*l+1]-r.scaled[2*l]));return{left:i,right:a,scale:o,g:c,difference:(l,d,p)=>jn(p,i[l][d],a[l][d])/o}}function _s(e,n,t,r){const o=[];function s(u){const l=[],d=[],p=[];for(const f of e(u))p.some(m=>n(m,f))||p.push(f);for(const f of p){if(p.some(g=>g!==f&&n(g,f)))continue;const m=t(f);if(m){l.push(m);continue}const y=o.find(g=>n(g.region,f)&&n(f,g.region))?.group??r(f,u);u&&o.push({region:f,group:y}),d.push(y)}return{points:l,sets:d}}const{points:i,sets:a}=s(!0);let c;return{ne:i,sets:a,supportTies:()=>c??=s(!1)}}const $c=[0,1,"both"];function Nc(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),a=s(r);if(i&&a)return[0,1];if(t===r)return;const c=t===0?0:r===0?1:t/(t-r);if(i)return[0,c];if(a)return[c,1];if(n==="both"&&t<0!=r<0)return[c,c]}function jg(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function Tg(e,n,t){const r=[];for(const o of $c)for(const s of $c){const i=Nc(o,s,e[1],n[1],t),a=Nc(s,o,e[0],n[0],t);!i||!a||r.push([i,a])}return r}const Xs=e=>String(Number(e.toPrecision(8)));function Ag(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,a=e.map(([u,l],d)=>{const p=d?"y":"x";return u===l?p+" = "+Xs(u):Xs(u)+" ≤ "+p+" ≤ "+Xs(l)}).join(", "),c=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:a,at:c,points:i?[c(0,0),c(1,0),c(1,1),c(0,1)]:[c(0),c(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function Fg(e,n){return _s(t=>Tg(e,n,t),jg,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,Ag)}const Zg=[0,1,"both"],ki=[0,1,2],Cg=[[1,0],[0,1],[0,0]];function Lg(e,n,t,r){const o=[];for(let s=1;s<8;s++){const i=ki.filter(l=>s&1<<l),a=i[0];let c=0,u=1;for(const l of ki){if(l===a)continue;const d=i.includes(l);if(!d&&!r)continue;const p=e[a][l],f=n[a][l];if(p===0&&f===0)continue;if(p<0&&f<0||d&&p>0&&f>0){c=2;break}if(!d&&p>=0&&f>=0)continue;const m=p===0?0:f===0?1:p/(p-f);(d||p<0)&&(c=Math.max(c,m)),(d||f<0)&&(u=Math.min(u,m))}if(!(c>u))for(const l of Zg){const d=l==="both"?c:Math.max(c,l),p=l==="both"?u:Math.min(u,l);if(d>p)continue;const f=h=>l==="both"?h===0:!r||(l===1?h>=0:h<=0),m=[];for(const h of i)if(f(t[h])&&m.push({xy:Cg[h],support:1<<h,gain:t[h]}),!(!r&&l!=="both"))for(const y of i){if(y<=h||!(t[h]<0&&t[y]>0||t[y]<0&&t[h]>0))continue;const g=t[y]/(t[y]-t[h]);m.push({xy:[h===0?g:0,h===1?g:y===1?1-g:0],support:1<<h|1<<y,gain:0})}m.length&&o.push({vertices:m,lo:d,hi:p,mask:s,accepts:f})}}return o}function Rg(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function Dg(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:a}=e,c=r.map(_=>_.xy),u=c.length,l=u===3&&o<s,d=u>=3||u===2&&o<s;if(u>=3&&!l){const _=[0,1].map(P=>c.reduce((S,E)=>S+E[P],0)/u),x=([P,S])=>Math.atan2(S-_[1],P-_[0]);c.sort((P,S)=>x(P)-x(S))}const p=(_,x=_,P=x)=>{let S=c[0];u>1&&(S=fn(S,c[1],_)),u>2&&(S=fn(S,u===3?c[2]:fn(c[3],c[2],_),x));const[E,I]=S,N=u===1?_:l?P:x;return[E,i&4?Math.min(1-E,I):1-E,o+(s-o)*N]},f=c.map(_=>[..._,o]),m=c.map(_=>[..._,s]),h=o===s?f:[...f,...l?m:m.reverse()],y=_=>String(Number(_.toPrecision(8))),g=_=>"("+_.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let k;l?k="All strategy profiles":u===1?k="(p, q) = "+g(c[0])+", "+b:u===2&&d?k="(p, q) on "+g(c[0])+" – "+g(c[1])+", "+b:u===2?k=g(h[0])+" – "+g(h[1]):(k="y = "+y(o),t&&n.some(_=>_!==0)&&(k+=o?", Right is optimal":", Left is optimal"));const w=ki.filter(_=>r.some(x=>x.support&1<<_));let z;return w.length===1?z=[2*w[0],2*w[0]+1]:w.length===2&&o===s&&(o===0||o===1)&&(z=[2*w[0]+o,2*w[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(d?" surface":" segment"),formula:k,at:p,points:h,area:d,region:l?"prism":d?"polygon":void 0,edge:z,contains:([_,x,P])=>o<=P&&P<=s&&_>=0&&x>=0&&_+x<=1&&(_===0||!!(i&1))&&(x===0||!!(i&2))&&(_+x===1||!!(i&4))&&a(wi(_,x,n))}}function Ug(e,n,t){return _s(r=>Lg(e,n,t,r),Rg,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>Dg(r,t,o))}const it={n:0n,d:1n},zs={n:1n,d:1n},Ln=[it,zs],ia={num:[0n,1n],den:[1n,0n]},vt=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),Tt=e=>gl(e.n,e.d),Bn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),_o=(e,[n,t]=Ln)=>Bn(n,e)<=0&&Bn(e,t)<=0;function yl(e,n){const t=Bn(e[0],n[0])>0?e[0]:n[0],r=Bn(e[1],n[1])<0?e[1]:n[1];if(Bn(t,r)<=0)return[t,r]}const aa=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function bl(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function _t(e,n){const t=bl(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function xi(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=xo([t,1]);return _t((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const vl=([e,n,t,r])=>[e,t,n,r],St=([e,n],t)=>e*t.d+n*t.n,Cn=([e,n,t,r],o)=>[St([e,n],o),St([t,r],o)],qg=([e,n])=>n?_t(-e,n):void 0;function yt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Ln:void 0;const r=_t(-e,n);if(!t&&e>=0n&&e+n>=0n)return Ln;if(_o(r))return t?[r,r]:n>0n?[r,zs]:[it,r]}function ca(e){const n=Ln.slice();for(const t of e){const r=qg(t);r&&_o(r)&&!n.some(o=>!Bn(r,o))&&n.push(r)}return n.sort(Bn)}function _i([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return vt(t?_t(-e,t):_t(-n,r));const o=[e,n,t,r].reduce(bl)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function Pn(e,n){return _t(St(e.num,n),St(e.den,n))}function jc(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=xo([r?t+o:t-o,1]),a=St(n.den,e[0])>0n===r?1n:-1n,c=yt([a*(s*n.den[0]-i*n.num[0]),a*(s*n.den[1]-i*n.num[1])],!1);return c&&yl(e,c)}const zi=(e,n)=>!!St(e.den,n)&&_o(Pn(e,n));function wl({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function Gg(e,n,t){const r=[0n,0n,0n];function o(s,[i,a],[c,u]){r[0]+=s*i*c,r[1]+=s*(i*u+a*c),r[2]+=s*a*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function Tc(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function Bg([e,n,t],r){if(!t)return n?[_t(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[_t(-n,2n*t)];let s=Tc(o),i=1n;if(s*s!==o){const a=u=>u.toString(2).length,c=64+2*Math.max(...r.flat().map(a))+Math.max(a(t),a(n));i<<=BigInt(c),s=Tc(o*i*i)}return[-s,s].map(a=>_t(-n*i+a,2n*t*i))}const Vo="xyz",Mi=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(Tt(e));function Ac(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+Vo[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?Mi({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function Jg(e,n,t){const o=xe(97).map(s=>xi(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,a],den:[c,u]}=s,l={num:[-i,c],den:[a,-u]},d=Pn(s,n),p=Pn(s,t);for(let f=1;f<96;f++)o.push(Pn(l,xi(d,p,f/96)))}return o.sort(Bn).filter((s,i)=>!i||Bn(s,o[i-1]))}function Vg({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],a=i.some(b=>b.some(k=>k.den[1])),c=!!o,u=(b,k)=>b.map(w=>Tt(Pn(w,k))),l=(b,k=b)=>{const w=xi(n,t,b),z=u(r,w);return o?z.map((_,x)=>r[x]===o[x]?_:_*(1-k)+Tt(Pn(o[x],w))*k):z},d=[Mi(n)+" ≤ "+Vo[e]+" ≤ "+Mi(t)],p=[];for(const[b,k]of r.entries()){if(b===e)continue;const w=o?.[b]??k,z=Ac(k,e),_=w===k?Vo[b]+" = "+z:z+" ≤ "+Vo[b]+" ≤ "+Ac(w,e);k.num[1]||k.den[1]||w.num[1]||w.den[1]?p.push(_):d.push(_)}const f=a?Jg(i.flat(),n,t):[n,t],m=f.map(b=>u(r,b));o&&m.push(...f.reverse().map(b=>u(o,b)));const h=([b,k,w])=>4*b+2*k+w,y=!c&&m[0].every((b,k)=>k===e||(b===0||b===1)&&m.at(-1)[k]===b),g=o&&r.some((b,k)=>b===o[k]&&b.den[1]);return{name:(s?"Nash":"Rest")+(c?" surface":a?" curve":" segment"),formula:d.join(", "),equations:p,area:c,region:c?g?"ruled":"polygon":void 0,at:l,points:m,edge:y?[h(m[0].map((b,k)=>k===e?0:b)),h(m[0].map((b,k)=>k===e?1:b))]:void 0,contains:b=>{if(b[e]<Tt(n)||b[e]>Tt(t))return!1;let k=[n,t];for(let w=0;w<3;w++){if(!(b[w]>=0&&b[w]<=1))return!1;const z=r[w],_=o?.[w]??z;if(!z.num[1]&&!z.den[1]&&!_.num[1]&&!_.den[1]){if(b[w]<Tt(Pn(z,n))||b[w]>Tt(Pn(_,n)))return!1;continue}if(k=jc(k,z,b[w],!0),k&&(k=jc(k,_,b[w],!1)),!k)return!1}return!0}}}function Kg(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:xe(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const cr=[0,1,2],cs=e=>cr.filter(n=>n!==e),jr=(e,n,t)=>n<t?e:vl(e),us=e=>!e.some(Boolean),Wg=[0n,0n,0n,0n],nt=([e,n])=>!Bn(e,n);function Ms(e){return{axis:0,range:[e[0],e[0]],lower:e.map(vt)}}function er(e,n,t){const r=t.map(vt);return r[e]=ia,{axis:e,range:n,lower:r}}function Si(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function Hg(e,n){const t=n[e.axis];return _o(t,e.range)?e.lower.every((r,o)=>{const s=Bn(Pn(r,t),n[o]);return e.upper?s<=0&&Bn(n[o],Pn(e.upper[o],t))<=0:!s}):!1}function Yg(e,n){const[t,r]=n.range,o=nt(n.range)?[t]:[t,r,aa(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(a=>Hg(e,i.map(c=>Pn(c,a)))))}function Xg(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):Wg;for(const o of Ln)for(const s of Ln)for(const i of Ln){const a=[o,s,i];cr.every(c=>{const[u,l]=cs(c);return St(Cn(r(c,a[c]),a[u]),a[l])>=0n})&&t.push(Ms(a))}for(const o of cr){const[s,i]=cs(o);for(const a of Ln)for(const c of Ln){if(St(Cn(e[o],a),c))continue;const u=Cn(jr(r(s,a),i,o),c),l=Cn(jr(r(i,c),s,o),a);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const d=yt(u,!1),p=yt(l,!1);if(!d||!p)continue;const f=yl(d,p);if(f){const m=[it,it,it];m[s]=a,m[i]=c,t.push(er(o,f,m))}}}for(const o of cr)for(const s of Ln)t.push(...Pi(e,o,s,r(o,s),!1));for(const o of Qg(e))o.lower.some((i,a)=>(!o.upper||i===o.upper[a])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*kl(e,n){const t=ca(n.flatMap(wl)),r=o=>n.every(s=>zi(s,o));for(const[o,s]of t.entries())r(s)&&(yield Ms(n.map(i=>Pn(i,s)))),o&&r(aa(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*Pi(e,n,t,r,o){const[s,i]=cs(n),a=yt(Cn(jr(e[i],n,s),t),!0),c=yt(Cn(jr(e[s],n,i),t),!0);if(!a||!c)return;const u=[it,it,it];if(u[n]=t,u[s]=a[0],u[i]=c[0],nt(a)&&nt(c)){const g=St(Cn(r,u[s]),u[i]);(o?!g:g>=0n)&&(yield Ms(u));return}if(nt(a)||nt(c)){const g=yt(nt(a)?Cn(r,u[s]):Cn(vl(r),u[i]),o);g&&(yield er(nt(a)?i:s,g,u));return}const[l,d,p,f]=r,m=g=>Si(er(s,g,u),i,vt(it),vt(zs));if(us(r)||!o&&[l,l+d,l+p,l+d+p+f].every(g=>g>=0n)){yield m(Ln);return}const h=_i(r);if(!h){const g=yt([l,d],o);if(!g)return;u[s]=g[0],yield nt(g)?er(i,Ln,u):m(g);return}const y=ca([[l,d],[l+p,d+f]]);if(o){const g=u.map(vt);g[s]=ia,g[i]=h,yield*kl(s,g)}for(const[g,b]of y.entries()){const k=Cn(r,b);if(o?!k.some(Boolean):g===0||g===y.length-1){const P=yt(k,o);u[s]=b,P&&(yield er(i,P,u))}if(!g||o)continue;const w=[y[g-1],b],z=yt(Cn(r,aa(...w)),!1);if(!z)continue;const _=P=>!P.n||P.n===P.d?vt(P):h,x=er(s,w,u);nt(z)?(x.lower[i]=_(z[0]),yield x):yield Si(x,i,_(z[0]),_(z[1]))}}function*Qg(e){const n=cr.filter(p=>!us(e[p]));if(n.length===1){const p=n[0];for(const f of Pi(e,p,it,e[p],!0))yield nt(f.range)?er(p,Ln,f.lower.map(m=>Pn(m,f.range[0]))):Si(f,p,vt(it),vt(zs));return}const t=cr.find(p=>us(e[p]))??1,[r,o]=cs(t),s=jr(e[o],t,r),i=jr(e[r],t,o),a=([p,f,m,h])=>[[p,f],[m,h]];for(const p of ca([...a(s),...a(i)]))(!Cn(s,p).some(Boolean)||!Cn(i,p).some(Boolean))&&(yield*Pi(e,t,p,e[t],!0));const c=_i(s),u=_i(i);if(!c||!u)return;const l=cr.map(p=>p===t?ia:p===r?c:u),d=Gg(e[t],c,u);if(!d.some(Boolean))yield*kl(t,l);else for(const p of Bg(d,l.flatMap(wl)))_o(p)&&zi(c,p)&&zi(u,p)&&(yield Ms(l.map(f=>Pn(f,p))))}function e1(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every(us)?Kg():_s(t=>Xg(n,t),Yg,t=>nt(t.range)?t.lower.map(r=>Tt(Pn(r,t.range[0]))):void 0,Vg)}const Zt=[0,1,2],n1=Zt.map(e=>Zt.map(n=>BigInt(e===n))),Qr=([e,n,t])=>e+n+t,xl=e=>e.map(n=>gl(n,Qr(e)));function t1(e,n){const t=[];for(let r=1;r<8;r++){const o=l=>!!(r&1<<l),s=Zt.find(o),i=Zt.map(l=>({row:Zt.map(d=>e[3*s+d]-e[3*l+d]),tie:o(l)})).filter(({row:l,tie:d})=>(n||d)&&l.some(Boolean)),a=l=>l.every((d,p)=>d===0n||d>0n&&o(p))&&i.every(({row:d,tie:p})=>{const f=d[0]*l[0]+d[1]*l[1]+d[2]*l[2];return p?f===0n:f>=0n}),c=[...n1,...i.map(l=>l.row)],u=[];for(const[l,[d,p,f]]of c.entries())for(const[m,h,y]of c.slice(0,l)){let g=[p*y-f*h,f*m-d*y,d*h-p*m];Qr(g)!==0n&&(Qr(g)<0n&&(g=g.map(b=>-b)),a(g)&&(u.some(b=>g.every((k,w)=>k*Qr(b)===b[w]*Qr(g)))||u.push(g)))}u.length&&t.push({vertices:u,accepts:a})}return t}function r1({vertices:e},n){const t=e.map(xl),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,d=l)=>fn(fn(r,o,l),s,d),contains:l=>l.every(d=>d>=0&&d<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(d=>Number(d.toPrecision(8))).join(", ")+")"),a=l=>fn(r,o,l),c=r.map((l,d)=>Math.abs(l-o[d])),u=c.indexOf(Math.max(...c));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:a,contains:l=>{const d=(l[u]-r[u])/(o[u]-r[u]);return d>=0&&d<=1&&a(d).every((p,f)=>Math.abs(p-l[f])<=1e-14)}}}function o1(e){const{scaled:n,exponent:t}=mo(e),r=(s,i,a)=>n[3*s+a]-n[3*i+a],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,differences:Zt.map(s=>Zt.map(i=>Zt.map(a=>o(r(s,i,a))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,..._s(s=>t1(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?xl(s[0]):void 0,r1)}}function s1({kind:e,payoffs:n}){const t=n.map(S=>S.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:a,slots:c}=pt(e),u=xe(c()).map(i),l=(S,E,I)=>S[2*E]*(1-I)+S[2*E+1]*I;function d(S){const[E,I,N]=S,[F,C]=t;if(s())return[[F[0]*E+F[1]*I+F[2]*N,F[3]*E+F[4]*I+F[5]*N,F[6]*E+F[7]*I+F[8]*N]];if(r())return[[l(F,0,I),l(F,1,I)],[C[0]*(1-E)+C[2]*E,C[1]*(1-E)+C[3]*E]];if(o()){const T=Math.max(0,1-(E+I));return[[l(F,0,N),l(F,1,N),l(F,2,N)],[C[0]*E+C[2]*I+C[4]*T,C[1]*E+C[3]*I+C[5]*T]]}const L=S.map(()=>[0,0]),K=S.length;for(let T=0;T<2**K;T++){const Z=u[T];for(let re=0;re<K;re++){let ee=t[re][T];for(let be=0;be<K;be++)re!==be&&(ee*=Z[be]?S[be]:1-S[be]);L[re][Z[re]]+=ee}}return L}const p=r()||e==="cube"?mo(t.flat()):void 0,f=e==="prism"?Ng(t):void 0,m=[[],[],[]];function h(S,E,I){if(f)return S?f.g[E>>1]:f.difference(I>>1,E>>1,E%2);const{scaled:N,value:F}=p,C=c()*S,L=N[C+I]-N[C+E];return m[S].push(L),F(L)}const y=e==="simplex"?o1(t[0]):void 0;function g(){const S=[];for(let E=0;E<c();E++)for(let I=E+1;I<c();I++){if(y){S.push([E,I,y.midpoint(E,I),0]);continue}const N=u[E],F=u[I],C=xe(N.length).filter(L=>N[L]!==F[L]);if(C.length===1){const L=C[0];S.push([E,I,h(L,E,I),L])}}return S}const b=xe(c()).map(a),k=g(),w=S=>String(fe(S,3)||Number(S.toPrecision(3))),z=b.map((S,E)=>s()?w(t[0][4*E]):"("+t.map(I=>w(I[E])).join(", ")+")"),_=k.map(([S,E,I])=>({from:I<0?E:S,to:I<0?S:E,strict:I!==0,weight:w(Math.abs(I))})),x=e==="square"||e==="cube"?t.map((S,E)=>k.filter(([,,,I])=>I===E).map(([,,I])=>I)):[],P={matrices:t,payoffs:d,corners:b,edges:k,payoffLabels:z,preferences:_,binaryGains:x};if(e==="square"){const S=x.map(I=>I[0]),E=x.map(I=>I[1]);return{...P,kind:e,low:S,high:E,...Fg(S,E)}}if(e==="prism"){const S=f;return{...P,kind:e,gains:S,...Ug(S.left,S.right,S.g)}}return e==="cube"?{...P,kind:e,exactGains:()=>m,...e1(m)}:{...P,kind:e,...y}}const Sr=e=>Math.log(e)-Math.log1p(-e),Lo=7200,_l=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function Ie(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function zl(e,n){return(t,r,o,s=0)=>{const i=e(r,s),a=n(t,s),c=e(r+o*a/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),d=n(t+o*c/2,s+o/2),p=e(r+o*d,s+o),f=n(t+o*l,s+o);return[t+o*(i+2*c+2*l+p)/6,r+o*(a+2*u+2*d+f)/6]}}function ua(e,n,t,r,o=1/64,s){const[i,a]=s?.mass??[e[0],1-e[0]],c=e.at(-1),u=s?Math.log(i)-Math.log(a):Sr(i),l=(w,z)=>s?s.lift(Ie(w),Ie(-w),z):[Ie(w),z],d=jn(c,t[0],r[0]),p=s&&i===1?jn(a,r[1],t[1]):jn(i,t[1],r[1]),f=i===0||a===0||t[0]===0&&r[0]===0,m=c===0||c===1||t[1]===0&&r[1]===0;if((f||d===0)&&(m||p===0))return()=>e;if(f||m||t[0]===r[0]&&t[1]===r[1]){const w=Sr(c);return z=>{if(z<=0)return e;const _=Math.min(z,n),x=m?c:Ie(w+_*p);return f?s?s.lift(i,a,x):[i,x]:l(u+_*d,x)}}const h=(c===a||i<1&&i===1-c)&&t[0]===-r[1]&&r[0]===-t[1],y=w=>jn(Ie(w),t[0],r[0]),g=w=>h?-y(-w):jn(Ie(w),t[1],r[1]),b=_l(t,r),k=b>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return Ml(e,n,o,b,[u,h?-u:Sr(c)],y,g,(w,z)=>l(w,Ie(z)),k)}function Ml(e,n,t,r,o,s,i,a,c=!1){const u=zl(s,i),l=s(o[1],0),d=i(o[0],0),p=Math.abs(l)>=Math.abs(d)?f=>(f[0]-o[0])*Math.sign(l):f=>(f[1]-o[1])*Math.sign(d);return go(e,n,t,r,o,(f,m,h)=>u(f[0],f[1],m,h),(f,m)=>a(f[0],f[1],m),c?p:void 0)}function ho(e){return(n,t)=>{const r=(c,u)=>n.map((l,d)=>l+u*c[d]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),a=e(r(i,t));return n.map((c,u)=>c+t*(o[u]+2*s[u]+2*i[u]+a[u])/6)}}function go(e,n,t,r,o,s,i,a){a&&(t=Math.min(t,1/r));const c=a?1e-13:1e-10;function u(l,d,p){const f=s(l,d,p);if(d*r<=(a?1/256:1/32))return f;const m=d/2,h=s(l,m,p),y=s(h,m,p+m);if(f.every((b,k)=>Math.abs(b-y[k])<=c))return y;const g=u(l,m,p);return u(g,m,p+m)}return la(e,n,t,o,u,i,a)}function Sl(e,n,t){for(;e>t&&n/e<=6400;)e/=2;return e}const Pl=Symbol("orbit deadline");let Pr;function i1(e,n){const t=Pr;try{return Pr=e===1/0?void 0:{deadline:performance.now()+e,checks:0},n()}catch(r){if(r!==Pl)throw r}finally{Pr=t}}function Fc(){if(Pr&&Pr.checks++%8===0&&performance.now()>=Pr.deadline)throw Pl}function la(e,n,t,r,o,s,i){const a=Math.floor(n/t),c=[r];let u;for(let d=0;d<a;d++){if(Fc(),c.push(o(c[d],t,d*t)),!i||i(c[d])>=0||i(c[d+1])<0)continue;let p=0,f=t;for(let m=0;m<48;m++){const h=(p+f)/2;i(o(c[d],h,d*t))<0?p=h:f=h}u=d*t+f;break}const l=d=>{if(d<=0)return e;Fc();let p=Math.min(d,n);u&&p>u&&(p%=u);const f=Math.floor(p/t),m=p-f*t;return s(m?o(c[f],m,f*t):c[f],p)};return l.period=u,l}function a1([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function c1(e,n,t,r,o){return ut(e,n,s=>ua(s,e,t,r),Math.max(18,9*_l(t,r)),o)}function ut(e,n,t,r=18,o=!1){const s=r*e>Lo,i=Math.ceil(Math.min(Lo,r*e)/n),a=n*i,c=new WeakMap;function u(p){const f=t(p),m=Array.from({length:n+1},(h,y)=>f(e*(y/n)));return c.set(m,{at:f}),m}function l(p){const f=c.get(p);return!f||i===1?p:f.line??=Array.from({length:a+1},(m,h)=>h%i===0?p[h/i]:f.at(e*(h/a)))}function d(p){const f=c.get(p);if(!f)return p;if(f.lap)return f.lap;if(s&&f.at.period){const m=f.at.period,h=Math.min(Lo,Math.ceil(r*m));f.lap=Array.from({length:h+1},(y,g)=>f.at(m*(g/h)))}else{const m=o?a1(p[0]):1/0,h=l(p);f.lap=m<e?[...h.slice(0,Math.ceil(m*a/e)),f.at(m)]:h}return f.lap}return{drawingLimited:s,drawingLimitedFor(p,f){if(!s||p.every(h=>h===p[0]))return!1;const m=!f&&c.get(p)?.at.period;return m?r*m>Lo:r*e>a},sample:u,line:l,portrait:d,position:(p,f)=>c.get(p)?.at(f)??p[0]}}function Qs(e,n,t){return jn(n,jn(t,e[0],e[1]),jn(t,e[2],e[3]))}const Ol=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function Ss(e){const n=e.exactGains();return Ol.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(a=>a?a>0?r:2n-r:o),i=n.map(([a,c,u,l],d)=>{const[p,f]=s.filter((m,h)=>h!==d);return BigInt(t[d])*((2n-p)*((2n-f)*a+f*c)+p*((2n-f)*u+f*l))});if(i.some((a,c)=>t[c]&&a!==i[t.indexOf(1)]))return!1}return!0})}function yo(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function El(e,n){const t=yo(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function u1(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(m,h,y)=>[Qs(t,h,y),Qs(r,m,y),Qs(o,m,h)],a=([m,h,y])=>i(m,h,y);function c(m,h){if(m.every((g,b)=>g===0||g===1||h[b]===0))return!0;if(m.some((g,b)=>g!==0&&g!==1&&Math.abs(h[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(g=>g.every((b,k)=>b===m[k]))||y.sets.some(g=>g.contains?.(m))}function u(m){const h=a(m);return c(m,h)?[0,0,0]:m.map((y,g)=>y===0||y===1?0:y*(1-y)*h[g])}function l(m,h,y,g){const[b,k]=[0,1,2].filter(x=>x!==h);function w(x){const P=[x,x,x];P[h]=m[h];const S=a(P);return[S[b],S[k]]}const z=ua([m[b],m[k]],y,w(0),w(1),g),_=x=>{if(x<=0)return m;const P=m.slice();return[P[b],P[k]]=z(x),P};return _.period=z.period,_}const d=m=>m.map(Ie);let p;function f(m,h,y=1/128){const g=a(m);if(c(m,g))return()=>m;const b=m.findIndex((x,P)=>x===0||x===1||n[P].every(S=>S===0));if(b>=0)return l(m,b,h,y);const k=m.map(Sr);if(n.every(x=>x.every(P=>P===x[0])))return x=>x<=0?m:k.map((P,S)=>Ie(P+Math.min(x,h)*g[S]));const w=El(p??=Ss(e),m),z=(x,P,S)=>w(i(Ie(x),Ie(P),Ie(S)));function _(x,P){const S=x[0],E=x[1],I=x[2],N=P/2,F=z(S,E,I),C=z(S+N*F[0],E+N*F[1],I+N*F[2]),L=z(S+N*C[0],E+N*C[1],I+N*C[2]),K=z(S+P*L[0],E+P*L[1],I+P*L[2]),T=[0,0,0];for(let Z=0;Z<3;Z++)T[Z]=x[Z]+P*(F[Z]+2*C[Z]+2*L[Z]+K[Z])/6;return T}return go(m,h,y,s,w(k),_,d)}return{differences:a,field:u,solve:f,speed:s}}function l1(e,n,t){const{field:r,solve:o,speed:s}=u1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}const fa=[0,1,2],Vr=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function Il({delta:e},n){const t=xo(n);for(const r of fa){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function ei([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function f1({delta:e}){const n=fa.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function d1(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&f1(e);function o(u){const l=u.indexOf(Math.max(...u));let d=!1;for(const f of fa){if(!u[f]||f===l)continue;const m=n[f][l],h=Vr(m,u);if(h!==0){if(Math.abs(h)>8*Number.EPSILON*Vr(m.map(Math.abs),u))return!1;d=!0}}if(!d)return!0;const p=e.supportTies();return p.points.some(f=>f.every((m,h)=>m===u[h]))||p.sets.some(f=>f.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(m,h)=>u[m]*u[h]*Vr(n[m][h],u),d=l(0,1),p=l(0,2),f=l(1,2);return[u[0]?d+p:0,u[1]?f-d:0,u[2]?-p-f:0]}const i=u=>{const l=ei(u);return[Vr(n[0][2],l),Vr(n[1][2],l)]},a=ho(i);function c(u,l,d=1/128){if(o(u))return()=>u;const p=Il(e,u);if(p){let h=function([I]){const N=[0,0,0],F=Ie(I);return N[y]=w*F,N[g]=z*F,N[b]=Ie(-I),N};const{i:y,j:g,k:b,mass:k,a:w,b:z}=p,_=n[u[y]?y:g][b],x=w*_[y]+z*_[g],P=_[b],S=Math.log(k)-Math.log(u[b]);if(P===x)return I=>I<=0?u:h([S+Math.min(I,l)*P]);const E=ho(([I])=>[x*Ie(I)+P*Ie(-I)]);return go(u,l,d,Math.max(Math.abs(x),Math.abs(P)),[S],E,h)}const f=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(h=>h.every(y=>y===h[0])))return h=>h<=0?u:ei(f.map((y,g)=>y+Math.min(h,l)*n[g][2][0]));let m;if(r){const h=i(f),y=Math.abs(h[0])>Math.abs(h[1])?0:1;m=g=>(g[y]-f[y])*Math.sign(h[y])}return go(u,l,d,t,f,a,ei,m)}return{field:s,solve:c,speed:t}}function p1(e,n,t){const{field:r,solve:o,speed:s}=d1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}const Zc=e=>[1-e,e];function Xe(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],Zc(n[2])]:n.map(Zc)}const fr=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]);function bo(e,n,t,r){return(!t||e+n>1)&&(e<n?n=1-e:e=1-n),[e,n,r]}function Oi(e,n){return e.kind==="prism"?bo(n[0][0],n[0][1],n[0][2],n[1][1]):fr(e,n)}const Kr=(e,n,t)=>e[0]*n+e[1]*t,Cc=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function $l(e,{player:n,action:t,base:r},o=1){const s=p=>o===1?p:p.map(f=>f*o);if(e.kind==="simplex"){const p=s(e.differences[t][r]);return f=>Cc(f[0],p)}if(e.kind==="prism"){const{difference:p,g:f}=e.gains;if(n===1){const y=s(f);return g=>Cc(g[0],y)}const m=o*p(t,r,0),h=o*p(t,r,1);return y=>Kr(y[1],m,h)}const[i,a,c,u]=s(e.binaryGains[n]);if(e.kind==="square")return p=>Kr(p[1-n],i,a);const[l,d]=[0,1,2].filter(p=>p!==n);return p=>Kr(p[l],Kr(p[d],i,a),Kr(p[d],c,u))}function m1([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function h1(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(m1(e).every(h=>h===0))return()=>e;const a=h=>o+i*Math.exp(-h),c=h=>i*Math.exp(-h)/a(h),u=h=>Math.min(n,h),l=Sr(s);if(!o&&!i)return h=>h<=0?e:[1,0,Ie(l-2*u(h))];if(r===0)return h=>{if(h<=0)return e;const y=a(u(h));return[0,o/y,Ie(l-3*Math.log(y))]};if(s===0||s===1)return h=>{if(h<=0)return e;const y=u(h),g=r*Math.exp((2-4*s)*y),b=g+a(y),k=g/b;return bo(k,o/b,i,s)};const d=zl((h,y)=>2-4*Ie(h)+c(y),(h,y)=>3*c(y)*Ie(-h)-2*Ie(h)),p=Math.floor(n/t),f=new Float64Array(p+1),m=new Float64Array(p+1);f[0]=Math.log(r)-Math.log(o+i),m[0]=l;for(let h=0;h<p;h++)[f[h+1],m[h+1]]=d(f[h],m[h],t,h*t);return h=>{if(h<=0)return e;const y=u(h),g=Math.floor(y/t),b=y-g*t,[k,w]=b?d(f[g],m[g],b,g*t):[f[g],m[g]],z=Ie(k);return bo(z,Ie(-k)*(o/a(y)),i,Ie(w))}}const g1=[0,1,2];function y1({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>Math.max(...u.flat())/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function a([u,l,d]){const p=Math.max(0,1-(u+l)),f=u*l*o(0,1,d);return[f+u*p*o(0,2,d),-f+l*p*o(1,2,d),d*(1-d)*wi(u,l,r)]}function c(u,l,d=1/128){if(a(u).every(T=>T===0))return()=>u;const[p,f,m]=u,h=[p,f,Math.max(0,1-(p+f))],y=g1.filter(T=>h[T]>0),g=Sr(m),b=[];for(const T of y){const Z=b.find(([re])=>e[T][re]===0&&n[T][re]===0);Z?Z.push(T):b.push([T])}if(b.length===1){const T=wi(p,f,r);return Z=>Z<=0?u:[p,f,Ie(g+Math.min(Z,l)*T)]}if(b.length===2){let T=function(Le,Ve,pn){const wn=[0,0,0];for(const[On,mn]of b.entries())for(const Un of mn)wn[Un]=(On?Ve:Le)*(h[Un]/ee[On]);return bo(wn[0],wn[1],wn[2],pn)};const[[Z],[re]]=b,ee=b.map(Le=>Le.reduce((Ve,pn)=>Ve+h[pn],0)),be=b.map((Le,Ve)=>Le.reduce((pn,wn)=>pn+r[wn]*(h[wn]/ee[Ve]),0));return ua(u,l,[o(Z,re,0),be[1]],[o(Z,re,1),be[0]],d,{mass:ee,lift:T})}const k=(T,Z)=>n[T][Z]-e[T][Z],[w,z,_]=y.sort(k),x=e[_][w],P=n[_][w],S=P===x?0:k(z,w)/(P-x),E=(e[z][w]-S*x)/t,I=h.map(Math.log);function N(T,Z){const re=I[w],ee=I[z]+S*T+E*Z,be=I[_]+T,Le=Math.max(re,ee,be),Ve=Math.exp(re-Le),pn=Math.exp(ee-Le),wn=Math.exp(be-Le),On=[0,0,0];return On[w]=Ve,On[z]=pn,On[_]=wn,On}const F=(T,Z,re)=>{const[ee,be,Le]=N(T,re),Ve=ee+be+Le,pn=ee/Ve;return bo(pn,be/Ve,Le,Ie(Z))};if(m===0||m===1||r.every(T=>T===0)){const T=o(_,w,m);return Z=>{if(Z<=0)return u;const re=Math.min(Z,l),[ee,be]=F(T*re,g,re);return[ee,be,m]}}const C=T=>o(_,w,Ie(T)),L=(T,Z)=>{const[re,ee,be]=N(T,Z);return(re*r[0]+ee*r[1]+be*r[2])/(re+ee+be)},K=i>8&&E===0&&x<0&&P>0&&r[w]>0&&r[_]<0&&r[w]>=r[z]&&r[z]>=r[_];return Ml(u,l,d,i,[0,g],C,L,F,K)}return{field:a,solve:c,speed:i}}function b1(e,n,t,r){const{field:o,solve:s,speed:i}=y1(e);return{field:o,...ut(n,t,a=>r?h1(a,n):s(a,n),r?18:Math.max(18,9*i))}}const Gn=e=>Math.max(0,...e.map(Math.abs)),ni=-Math.log(Number.EPSILON);function da(e){const n=e.length,t=e.map((r,o)=>[...r,...xe(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const a=t[i][r];t[i]=t[i].map((c,u)=>c-a*t[r][u])}}return t.map(r=>r.slice(n))}function Ps(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:a,action:c})=>t[a][c]),s=e.axes.map(({player:a,action:c})=>{const u=t.slice();return u[a]=t[a].map((l,d)=>+(d===c)),e.gains(u)}),i=r.map((a,c)=>o.map((u,l)=>u*(s[l][c]-a)-(c===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function Nl(e,{lo:n,hi:t}){const r=xe(1<<n.length).map(c=>Ps(e,n.map((u,l)=>c&1<<l?t[l]:u))),o=c=>{const u=r.map(c);return[Math.min(...u),Math.max(...u)]},s=n.map((c,u)=>o(l=>l.weights[u])),i=n.map((c,u)=>o(l=>l.gain[u])),a=i.map(([c,u],l)=>s.map(([d,p],f)=>{const[m,h]=o(g=>g.conditional[f][l]),y=l===f?e.lambda:0;return[Math.min(d*(m-u),p*(m-u))-y,Math.max(d*(h-c),p*(h-c))-y]}));return{gains:i,jac:a}}function jl(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function v1(e,n,t){const r=Ps(e,n).jac,o=da(r)?.map(d=>d.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(Gn(e.low),Gn(e.high),e.lambda),i=e.rate(n).map(d=>Math.abs(d)+s),a=2*Gn(o.map(d=>bt(d,i)));if(!n.some((d,p)=>Math.abs(d-t[p])>a))return!1;const c={lo:n.map(d=>d-a),hi:n.map(d=>d+a)},l=jl(Nl(e,c).jac,r).map(d=>d.reduce((p,f)=>p+f,0));return o.every(d=>bt(d,l)<.5)}function Lc(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(c=>c===0))return r;const i=da(Ps(e,r).jac);if(!i)return;const a=i.map(c=>bt(c,s));if(r=r.map((c,u)=>c-a[u]),Gn(a)<2e-13*(1+Gn(r))&&Gn(e.rate(r))<=t)return r}}function Tl(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(Gn(n),Gn(t),r);function a(p){if(!p.every(Number.isFinite)||Gn(p)>746||Gn(e.rate(p))>i){s=!0;return}const f=e.decode(p);o.some(m=>m.every((h,y)=>Math.abs(h-f[y])<1e-12))||o.push(f)}if(e.constant)return a(n.map(p=>p/r)),{points:o,incomplete:s};const c=n.map(()=>0);if(e.centered){if(a(c),e.axes.length===2&&e.axes[0].player===e.axes[1].player){const f=e.vertices.map(h=>[0,...h]),m=[0,1,2].flatMap(h=>{const y=(h+1)%3;return[f[h][y]-f[h][h],f[y][y]-f[y][h]]});if(m.every(h=>h>0)||m.every(h=>h<0))return{points:o,incomplete:s}}const p=c.length===2&&e.axes[0].player!==e.axes[1].player;if(c.length===1||p){const[f,m]=e.vertices[e.vertices.length-1];if(p?f/r*(m/r)>4:f>2*r){const h=k=>p?m*Math.tanh(k/2)/r:k;let y=0,g=Math.min(746,Math.abs(f)/r);for(let k=0;k<80;k++){const w=(y+g)/2;f*Math.tanh(h(w)/2)>r*w?y=w:g=w}const b=p?[g,h(g)]:[g];a(b),a(b.map(k=>-k))}return{points:o,incomplete:s}}}const u=p=>{const f=p/r;return r>i||Math.abs(f)<=746?f:(s=!0,Math.sign(f)*746)},l=[{lo:n.map(u),hi:t.map(u)}];let d=0;for(;d<l.length&&d<1800;){const{lo:p,hi:f}=l[d++],m=p.map((I,N)=>(I+f[N])/2),h=p.map((I,N)=>(f[N]-I)/2),y=Nl(e,{lo:p,hi:f}),g=i/r;for(const[I,[N,F]]of y.gains.entries())p[I]=Math.max(p[I],N/r-g),f[I]=Math.min(f[I],F/r+g);if(p.some((I,N)=>I>f[N]))continue;const b=Ps(e,m),k=da(b.jac);if(k){const I=e.rate(m),N=m.map((T,Z)=>T-bt(k[Z],I)),F=jl(y.jac,b.jac),C=F.map(T=>bt(T,h)+i),L=F.map(T=>T.reduce((Z,re)=>Z+re,0));let K=!0;for(const[T,Z]of k.entries()){const re=Z.map(Math.abs),ee=bt(re,C);bt(re,L)>=.95&&(K=!1),p[T]=Math.max(p[T],N[T]-ee),f[T]=Math.min(f[T],N[T]+ee)}if(p.some((T,Z)=>T>f[Z]))continue;if(K){const T=Lc(e,N,i);if(T&&T.every((Z,re)=>Z>=p[re]-1e-11&&Z<=f[re]+1e-11)){a(T);continue}}}const w=p.map((I,N)=>f[N]-I),z=Math.max(...w);if(z<1e-9&&Gn(h)<1e-9){const I=Lc(e,m,i);I&&I.every((N,F)=>N>=p[F]-1e-9&&N<=f[F]+1e-9)&&a(I),s=!0;continue}if(z<Gn(h)){l.push({lo:p,hi:f});continue}const _=w.indexOf(z),P=(z>ni?[0,-ni,ni].find(I=>p[_]<I&&I<f[_]):void 0)??(p[_]+f[_])/2,S=f.slice(),E=p.slice();S[_]=E[_]=P,l.push({lo:p,hi:S},{lo:E,hi:f})}return{points:o,incomplete:s||d<l.length}}function pa(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function w1(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=xo(e.matrices[r]),a=c=>pa(n.map((u,l)=>l===r?[c]:u)).reduce((u,l)=>u+i[l.reduce((d,p)=>2*d+p,0)],0n);return a(o)===a(s)})}function k1(e,n,t,r){const o=t.flatMap(([g,...b],k)=>b.map(w=>({player:k,action:w,base:g}))),s=o.map(g=>$l(e,g)),i=g=>s.map(b=>b(g)),a=t.map((g,b)=>g.map(k=>xe(n[b]).map(w=>+(k===w)))),c=pa(a).map(i),u=o.map((g,b)=>Math.min(...c.map(k=>k[b]))),l=o.map((g,b)=>Math.max(...c.map(k=>k[b]))),d=u.every((g,b)=>g===l[b]),p=g=>o.map(({player:b,action:k,base:w})=>Math.log(g[b][k])-Math.log(g[b][w]));function f(g){let b=0;return t.map((k,w)=>{const[z,_]=k;if(k.length===1)return a[w][0];const x=g[b++];if(k.length===2){const C=n[w]===2?[0,0]:[0,0,0];return C[z]=Ie(-x),C[_]=Ie(x),C}const P=g[b++],S=Math.max(0,x,P),E=Math.exp(-S),I=Math.exp(x-S),N=Math.exp(P-S),F=E+I+N;return[E/F,I/F,N/F]})}function m(g){return Oi(e,f(g))}function h(g){const b=f(g);return s.map((k,w)=>k(b)-r*g[w])}const y=!d&&w1(e,t,o);return{axes:o,vertices:c,low:u,high:l,constant:d,centered:y,lambda:r,gains:i,encode:p,shares:f,decode:m,rate:h}}function ma(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),d=r.get(l);if(d)return d;const p=k1(e,t,u,n);return r.set(l,p),p}const s=o(t.map(xe)),i=u=>u.map(l=>xe(l.length).filter(d=>l[d]>0)),a=new Map;function c(u){const l=a.get(u);if(l)return l;const d=Tl(u);return d.points=d.points.filter(p=>o(i(Xe(e,p)))===u?!0:(d.incomplete=!0,!1)),d.points.length||(d.incomplete=!0),a.set(u,d),d}return{sizes:t,full:s,on:o,support:i,restOn:c}}function x1(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=ma(e,n),a=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function c(){const m=t.map(y=>xe(2**y-1).map(g=>xe(y).filter(b=>g+1&1<<b))),h=pa(m).map(y=>i(o(y)));return{rest:h.flatMap(y=>y.points),restIncomplete:h.some(y=>y.incomplete)}}function u(m){const h=Xe(e,m),y=o(s(h)),g=y.encode(h),b=y.gains(h).map((x,P)=>x-n*g[P]),k=t.map(x=>Array(x).fill(0));y.axes.forEach(({player:x,action:P},S)=>{k[x][P]=b[S]});const w=k.map((x,P)=>{const S=x.map(()=>0);for(let E=0;E<x.length;E++)for(let I=0;I<E;I++){const N=h[P][E]*h[P][I]*(x[E]-x[I]);S[E]+=N,S[I]-=N}return S}),z=fr(e,w),_=b.every(x=>x===0)||z.every(x=>Math.abs(x)<=1e-12*a)&&i(y).points.some(x=>x.every((P,S)=>P===m[S]));return{model:y,u:g,fixed:_,velocity:z}}function l(m){const{velocity:h,fixed:y}=u(m);return y?m.map(()=>0):h}let d;function p(m,h){if(e.kind==="cube"&&m.axes.length===3)return El(d??=Ss(e),h);if(m.axes.length===2&&m.axes[0].player!==m.axes[1].player){const y=Xe(e,h),[g,b]=m.axes.map(({player:z,action:_})=>y[z][_]),[,k,w]=m.vertices;if((g===1-b||b===1-g)&&k[0]===-k[1]&&w[0]===-w[1])return z=>[z[0],-z[0]]}if(e.kind==="simplex"&&m.axes.length===2){const{delta:y}=e;for(const[g,b,k]of[[0,1,2],[0,2,1],[1,2,0]])if(h[g]===h[b]&&y(g,b,k)===0n&&y(g,b,g)===-y(g,b,b))return w=>(w[b-1]=g===0?0:w[g-1],w)}return y=>y}function f(m,h,y=1/128){const{model:g,u:b,fixed:k}=u(m);if(k)return()=>m;if(g.constant)return z=>{if(z<=0)return m;const _=Math.min(h,z),x=Math.exp(-n*_),P=n*_<Number.EPSILON?_:-Math.expm1(-n*_)/n;return g.decode(b.map((S,E)=>x*S+P*g.low[E]))};const w=p(g,m);return go(m,h,y,Math.max(a,4*n),w(b),ho(z=>w(g.rate(z))),g.decode)}return{field:l,solve:f,speed:a,stationary:c}}function _1(e,n,t,r,o){const s=x1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ut(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Al(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function Fl(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=Ss(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=yo(n,t);return r&&Al(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([a])=>{const c=a.slice();return c[o]=c[s]=(a[o]+a[s])/2,c}}}}function Zl(e,n){const t=Il(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([a])=>{const c=a[r]+a[o],u=a.slice();return u[r]=s*c,u[o]=i*c,u}}function ha(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function zo(e,n=1,t=1){const r=e.corners.map(f=>Xe(e,f));let o=0,s=0;const i=r[0].map((f,m)=>{const h=o;o+=f.length;const y=xe(f.length).flatMap(g=>xe(g).map(b=>{const k=$l(e,{player:m,base:b,action:g},t),w=Math.max(...r.map(z=>Math.abs(k(z))));return s=Math.max(s,w/n),{base:b,action:g,gain:k,scale:w}}));return{start:h,end:o,pairs:y}}),a=f=>i.map(({start:m,end:h})=>f.slice(m,h));function c(f,m){let h=!1;for(const[g,{pairs:b}]of i.entries())for(const{base:k,action:w,gain:z,scale:_}of b){if(!m[g][k]||!m[g][w])continue;const x=z(m);if(x!==0){if(Math.abs(x)>32*Number.EPSILON*_)return!1;h=!0}}if(!h)return!0;const y=e.supportTies();return y.points.some(g=>g.every((b,k)=>b===f[k]))||y.sets.some(g=>g.contains?.(f))}function u(f,m){const h=i.flatMap(({pairs:z},_)=>z.filter(({base:x,action:P})=>m(_,x)&&m(_,P)).map(x=>({...x,player:_})));if(h.length!==2)return;const[y,g]=h,b=r.filter(z=>z.every((_,x)=>m(x,_.indexOf(1)))),k=[[1,1],[1,-1]].filter(([,z])=>b.every(_=>_[y.player][y.action]===_[g.player][g.action]!==(z===1)||y.gain(_)===z*g.gain(_))),w=yo(k,h.map(({player:z,action:_})=>f[z][_]));if(w)return z=>{const _=z[y.player],x=z[g.player];return x[g.base]=_[w[1]>0?y.base:y.action],x[g.action]=_[w[1]>0?y.action:y.base],z.flat()}}let l;function d(f,m){if(e.kind==="simplex")return Zl(e,f);if(e.kind==="cube"&&f.every(h=>h>0&&h<1)){const h=yo(l??=Ss(e),f);return h&&Al(h)}return u(m,(h,y)=>m[h][y]>0)}function p(f,m,h,y,g,b,{maxStep:k=1/0,tolerance:w=2e-10,minScale:z=1e-300}={}){const _=b??(E=>E.flat()),x=ho(E=>_(g(a(E))));function P(E,I){const N=I/2;if(I>k)return P(P(E,N),N);const F=x(E,I),C=x(x(E,N),N);if(I>1e-13&&C.some((L,K)=>Math.abs(L-F[K])>w*Math.max(L,E[K],z))){const L=P(E,N);return P(L,N)}for(let L=0;L<C.length;L++){const K=C[L]+(C[L]-F[L])/15;K>0&&(C[L]=K)}for(const{start:L,end:K}of i){let T=0;for(let Z=L;Z<K;Z++)T+=C[Z];if(T!==1)for(let Z=L;Z<K;Z++)C[Z]/=T}return b?b(a(C)):C}const S=Sl(h,m,k);return la(f,m,S,_(y),P,E=>Oi(e,a(E)))}return{pure:r,groups:i,speed:s,coordinates:f=>Oi(e,f),integrate:p,faceAlignment:u,supportStationary:c,supportAlignment:d,split:a}}function Ko(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function z1([e,n,t],r,o,s){if(!t){const g=Ko(e,n,r);return[-g,g,0]}if(!n){const g=Ko(e,t,o);return[-g,0,g]}if(!e){const g=Ko(n,t,s);return[0,-g,g]}const[i,a,c]=ha(r,o,s),u=e*i,l=n*a,d=t*c,p=u+l+d,f=(g,b,k,w,z)=>g>0?b*(z/p)*-Math.expm1(-g):k*(w/p)*Math.expm1(g),m=f(r,e,n,u,l),h=f(o,e,t,u,d),y=f(s,n,t,l,d);return[-m-h,m-y,h+y]}function M1(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=zo(e,n);function a(l){return t.map(({pairs:d},p)=>{const[f,m,h]=d,y=f.gain(l)/n;if(m)return z1(l[p],y,m.gain(l)/n,h.gain(l)/n);const g=Ko(l[p][0],l[p][1],y);return[-g,g]})}function c(l){const d=Xe(e,l);return i(l,d)?l.map(()=>0):fr(e,a(d)).map(p=>p===0?0:p)}function u(l,d,p=1/64){const f=Xe(e,l);return i(l,f)?()=>l:o(l,d,p,f,a,s(l,f))}return{field:c,solve:u,speed:r}}function S1(e,n,t,r){const{field:o,solve:s,speed:i}=M1(e,n);return{field:o,...ut(t,r,a=>s(a,t),Math.max(18,9*i))}}function Ro(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function P1(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=zo(e,n),{full:i,restOn:a}=ma(e,n);function c(){const{points:m,incomplete:h}=a(i),y=m.filter(g=>!g.includes(1));return{rest:y,restIncomplete:h||y.length!==m.length}}function u(m){return t.map(({pairs:h},y)=>{const[g,b,k]=m[y],[w,z,_]=h,x=w.gain(m)/n;if(!z){const T=Math.exp(Math.min(0,-x)),Z=Math.exp(Math.min(0,x)),re=Ro(g,b,T,Z,x)/(T+Z);return[-re,re]}const P=z.gain(m)/n,S=_.gain(m)/n,[E,I,N]=ha(x,P,S),F=E+I+N,C=Ro(g,b,E,I,x)/F,L=Ro(g,k,E,N,P)/F,K=Ro(b,k,I,N,S)/F;return[-C-L,C-K,L+K]})}function l(m){const h=fr(e,u(Xe(e,m))).map(y=>y===0?0:y);return h.every(y=>y===0)?h:h.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&c().rest.some(y=>y.every((g,b)=>g===m[b]))?m.map(()=>0):h}const d=Fl(e),p=i.constant?i.shares(i.low.map(m=>m/n)):void 0;function f(m,h,y=1/64){if(l(m).every(b=>b===0))return()=>m;const g=Xe(e,m);return p?b=>{if(b<=0)return m;const k=Math.min(h,b),w=Math.exp(-k),z=-Math.expm1(-k);return o(g.map((_,x)=>_.map((P,S)=>w*P+z*p[x][S])))}:r(m,h,y,g,u,d(m))}return{field:l,solve:f,speed:p?0:s,stationary:c}}function O1(e,n,t,r,o){const s=P1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ut(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Cl(e,n){const t=zo(e),{pure:r,groups:o,speed:s,faceAlignment:i}=t,a=Fl(e),c=f=>o.map(({pairs:m},h)=>n(f[h],m,f));function u(f){const m=Xe(e,f),h=fr(e,c(m));if(h.every(y=>y===0))return h;if(h.every(y=>Math.abs(y)<=32*Number.EPSILON*s)&&(e.ne.some(y=>y.every((g,b)=>g===f[b]))||e.sets.some(y=>y.contains?.(f)))){for(const[y,{pairs:g}]of o.entries())for(const{base:b,action:k,gain:w,scale:z}of g){const _=w(m);if(m[y][_>0?b:k]>0&&Math.abs(_)>32*Number.EPSILON*z)return h}return f.map(()=>0)}return h}function l(f){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[m,{pairs:h}]of o.entries())for(const[y,g]of f[m].entries()){if(g)continue;if(h.every(({base:k,action:w,gain:z})=>y===w?r.every(_=>z(_)<=0):y===k?r.every(_=>z(_)>=0):!0)){const k=i(f,(w,z)=>w!==m||z!==y);if(k)return k}}}const d=o.every(({pairs:f})=>f.every(({gain:m})=>r.every(h=>m(h)===m(r[0]))));return{...t,field:u,rates:c,constant:d,alignFor:(f,m)=>a(f)??l(m)}}function Ll(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,coordinates:a,field:c,rates:u,constant:l,alignFor:d}=Cl(e,n),p=l&&o.map(({pairs:m,start:h,end:y})=>{const g=y-h,b=xe(g).map(()=>Array(g).fill(0));for(const{base:w,action:z,gain:_}of m)b[w][z]=_(r[0]),b[z][w]=-b[w][z];const k=xe(g).sort((w,z)=>b[z][w]);return(w,z)=>{const _=t(w,z,k,b),x=Rt(_);return x===1?_:_.map(P=>P/x)}});function f(m,h,y=1/64){if(c(m).every(b=>b===0))return()=>m;const g=Xe(e,m);return p?b=>b<=0?m:a(p.map((k,w)=>k(g[w],Math.min(b,h)))):s(m,h,y,g,u,d(m,g),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:c,solve:f,speed:i}}const E1=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const a=i(t),c=(a>0?e[o]:e[s])*a;r[o]-=c,r[s]+=c}return r},I1=(e,n,[t,r,o],s)=>{const i=s[t][r],a=e.slice();if(e.length===2)a[t]=e[t]*Math.exp(-i*n),a[r]-=e[t]*Math.expm1(-i*n);else{const c=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);a[t]=e[t]*Math.exp(-(2*i+c)*n),a[r]=(e[r]+u)*Math.exp(-c*n),a[o]+=u-(e[t]+e[r]-u)*Math.expm1(-c*n)}return a};function $1(e){return Ll(e,E1,I1)}function N1(e,n,t){const{field:r,solve:o,speed:s}=$1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}const j1=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],a=s*i*i;return a?[-a,a]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:a}of n){const c=a(t);r[s]-=e[i]*c,r[i]+=e[s]*c}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const a=e[s]*r[i]-e[i]*r[s];o[s]-=a,o[i]+=a}return o},T1=(e,n,[t,r,o],s)=>{const i=e.slice(),a=s[t][r];if(e.length===2)return i[r]+=n*a*e[t],i;const c=s[r][o],u=a*e[t]-c*e[o],l=s[t][o]*e[t]+c*e[r];if(u<=0)return i[o]+=n*l,i;const d=c?Math.atan2(u,l)/c:1/0,p=Math.min(n,d),f=c?Math.sin(c*p)/c:p,m=c?2*Math.sin(c*p/2)**2/c:0;return i[r]+=u*f-l*m,i[o]+=l*f+u*m,n>d&&(i[o]+=(n-d)*c*Rt(i)),i};function A1(e){return Ll(e,j1,T1)}function F1(e,n,t){const{field:r,solve:o,speed:s}=A1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}function Z1(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const a of t){let c=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];c+=u*l}s+=a*c}return s}function C1(e,n){const t=n.map(i=>xe(i.length).filter(a=>i[a]>0)),r=xe(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?Ol:[[1,1],[1,-1]];for(const i of s){if(!yo([i],o))continue;const a=t.map(d=>d.slice());for(const[d,p]of r.entries())i[d]<0&&a[p].reverse();const c=r.filter((d,p)=>i[p]);if(!L1(e,a,c))continue;const[u,...l]=c;return d=>{for(const p of l){const[f,m]=a[p];d[p][f]=d[u][a[u][0]],d[p][m]=d[u][a[u][1]]}return d.flat()}}}function L1(e,n,t){const r=e.matrices.map(xo),o=xe(e.corners.length).map(pt(e.kind).actions),s=n.some((i,a)=>i.length===2&&!t.includes(a));for(const i of[0n,1n,2n,3n,4n])for(const a of s?[0n,2n,4n]:[0n]){const c=t.map(d=>{const p=[0n,0n];for(const[f,m]of o.entries()){const h=n[d].indexOf(m[d]);if(h<0)continue;let y=r[d][f];for(let g=0;g<m.length;g++){if(g===d)continue;const b=t.includes(g)?i:a;m[g]===n[g][0]?y*=n[g].length===1?4n:4n-b:m[g]===n[g][1]?y*=b:y=0n}p[h]+=y}return p}),[u,l]=c[0];if(c.some(([d,p])=>u*p!==l*d))return!1}return!0}function R1(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(d=>d.map(p=>p*t)),{groups:o,integrate:s,supportStationary:i}=zo(e,1,t),a=Math.max(...e.matrices.map(d=>Math.max(...d)/Math.min(...d)-1));function c(d){return o.map(({pairs:p},f)=>{const m=d[f],h=m.map(()=>0),y=Z1(r[f],d);for(const{base:g,action:b,gain:k}of p){if(!m[g]||!m[b])continue;const w=k(d),z=w>0?m[g]*(m[b]*w/y):m[b]*(m[g]*w/y);h[g]-=z,h[b]+=z}return h})}function u(d){const p=Xe(e,d);return i(d,p)?d.map(()=>0):fr(e,c(p))}function l(d,p,f=1/64){const m=Xe(e,d);if(i(d,m))return()=>d;const h=e.kind==="simplex"?Zl(e,d):C1(e,m);return s(d,p,f,m,c,h,{tolerance:2e-11})}return{field:u,solve:l,speed:a}}function D1(e,n,t){const{field:r,solve:o,speed:s}=R1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}function U1(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,a)=>{const c=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-c+i:i-c+o);return a&&(o=c,s=u),r+t*(c+u)}}function q1(e,n){return Rl(e,n,"ftrl")}function Rl(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:a,coordinates:c,supportStationary:u,supportAlignment:l,split:d}=zo(e);function p(h){const y=Xe(e,h);if(u(h,y))return h.map(()=>0);const g=a.map(({pairs:b},k)=>{const w=y[k],z=w.map(()=>0);for(const{base:_,action:x,gain:P}of b){const S=w[_]*w[x]*P(y);z[_]-=S,z[x]+=S}return z});return fr(e,g)}function f(h){const y=Xe(e,h);if(!r&&u(h,y))return Array(t+1).fill(h);const g=r?void 0:l(h,y),b=Ni(o),k=a.map(({pairs:x},P)=>{const S=y[P],E=x.filter(({base:N,action:F})=>S[N]>0&&S[F]>0),I=E.map(({base:N,action:F})=>U1(S[N],S[F],n));return(N,F,C)=>{const L=C&&r?S.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!E.length)return S;let K=!1;const T=E.map(({base:ee,action:be,gain:Le},Ve)=>{const pn=Le(F)+(L?L[be]-L[ee]:0);return pn!==0&&(K=!0),I[Ve](pn,C)});if(!K)return g?N.slice():N;if(E.length===1){const{base:ee,action:be}=E[0],Le=S.map(()=>0);return Le[ee]=Ie(-T[0]),Le[be]=Ie(T[0]),Le}const Z=ha(T[0],T[1],T[2]),re=Rt(Z);return Z.map(ee=>ee/re)}}),w=[h];let z=g?d(g(y)):y;function _(x,P){const S=k.map((E,I)=>E(z[I],x,P));return g?d(g(S)):S}for(let x=0;x<t;x++){const P=s==="prox"?_(z,!1):z;z=_(P,!0);const S=c(z);if(x===0&&!r&&i&&S.every((E,I)=>Math.abs(E-h[I])<1e-9)&&i(h))return Array(t+1).fill(h);w.push(S)}return w}const m=h=>h;return{field:p,sample:f,line:m,portrait:m}}function G1(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(a=>t||a.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function B1(e,n,t){const r=i=>i.map((a,c)=>n[c]-t*a),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((a,c)=>a-i[c]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function Dl(e,n,t){const r=Xe(e,t).flat();return Xe(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function J1(e,n){const t=e.supportTies(),{on:r,support:o}=ma(e,1),s=l=>r(o(Xe(e,l))),i=l=>G1(l,n,e.kind==="simplex"),a=[];let c=!1;function u(l){const d=s(l);if(i(d))return;const p=d.encode(Xe(e,l)),f=B1(d,p,n),{points:m,incomplete:h}=Tl(f);(h||!m.length)&&(c=!0);for(const y of m){if(s(y)!==d){c=!0;continue}const g=Xe(e,y),b=d.encode(g);if(b.every((w,z)=>Math.abs(w-p[z])<1e-11))continue;const k=d.gains(g).map((w,z)=>b[z]+n*w);if(!v1(f,b,p)||!k.every((w,z)=>Math.abs(w-p[z])<=1e-10)||!d.gains(d.shares(k)).every(w=>Math.abs(n*w)<=1e-10)){c=!0;continue}a.some(w=>Dl(e,y,w))||a.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const d=s(l.at(.5,.5));i(d)||(c=!0);for(const p of l.points)s(p)!==d&&u(p)}return{extra:a,rest:[...t.points,...a],restSets:t.sets,restIncomplete:c}}function V1(e,n){let t;const r=()=>t??=J1(e,n.step),o=c=>r().extra.some(u=>Dl(e,c,u)),{rest:s,restSets:i,restIncomplete:a}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:a,...Rl(e,n,"prox",o)}}function Rc(e,n,t,r,o){function s(p){const{gain:f,action:m,base:h}=n[p];return f(t)+(o?o[m]-o[h]:0)}const i=s(0);let a=0,c=1,u=i,l=0;if(e.length===3){const p=s(1),f=s(2),m=[(0-i-p)/3,(i-f)/3,(p+f)/3],h=r===void 0?m:e.map((g,b)=>g+r*m[b]),y=h.findIndex((g,b)=>g<0&&(r!==void 0||e[b]<=0));if(y<0)return h;a=y===0?1:0,c=y===2?1:2,u=y===0?f:y===1?p:i,l=e[y]/2}const d=e.map(()=>0);if(r===void 0)(u>0&&e[a]>0||u<0&&e[c]>0)&&(d[a]=-u/2,d[c]=u/2);else{const p=r*u/2;d[a]=Math.max(0,e[a]+l-p),d[c]=Math.max(0,e[c]+l+p),d[a]||(d[c]=1),d[c]||(d[a]=1)}return d}function Ul(e){const n=Rt(e);return n===1?e:e.map(t=>t/n)}function ql(e){const n=Cl(e,Rc);function t(r,o,s){return n.groups.map(({pairs:i},a)=>Ul(Rc(r[a],i,r,o,s&&r[a].map(s))))}return{...n,update:t}}function K1(e){if(e.kind==="square"){const[n,t]=e.low;if(n===-t&&e.high[0]===t&&e.high[1]===n)return 2*Math.PI/Math.abs(n)}if(e.kind==="simplex"){const{delta:n,differences:t}=e,r=n(1,0,0);if([0,1,2].every(o=>n((o+1)%3,o,o)===r&&n((o+2)%3,o,o)===-r))return 2*Math.PI/(Math.sqrt(3)*Math.abs(t[1][0][0]))}return 1/0}function W1(e){const{field:n,speed:t,rates:r,constant:o,update:s,alignFor:i,split:a,coordinates:c}=ql(e),u=K1(e);function l(d,p,f=1/64){if(n(d).every(S=>S===0))return()=>d;const m=Xe(e,d);if(o)return S=>S<=0?d:c(s(m,Math.min(S,p)));const h=i(d,m)??(S=>S.flat());let y=!1,g;const b=ho(S=>(S.some(E=>E<0)&&(y=!0),h(r(a(S)))));function k(S,E){if(S===g)return S;const I=E/2;if(E*t<=.25){y=!1;const N=b(S,E);if(N.every((F,C)=>F===S[C])&&r(a(S)).every(F=>F.every(C=>C===0)))return g=S;if(!y&&N.every(F=>F>=0)){const F=b(b(S,I),I);if(!y&&F.every((C,L)=>C>=0&&Math.abs(C-N[L])<=2e-12*Math.max(.001,C,S[L]))){const C=F.map((L,K)=>Math.max(0,L+(L-N[K])/15));return h(a(C).map(Ul))}}if(E*t<=1e-8)return h(s(a(S),E))}return k(k(S,I),I)}const w=Math.min(p,2*u),z=la(d,w,Sl(Math.min(f,u/256),w,.25/t),h(m),k,S=>c(a(S)));if(p<=2*u)return z;const _=S=>{const E=Math.min(S,p);return z(E<=2*u?E:u+E%u)},x=e.kind==="square";return Rt(d.map(S=>(S-(x?.5:1/3))**2))<=(x?.25:1/6)&&(_.period=u),_}return{field:n,solve:l,speed:t}}function H1(e,n,t){const{field:r,solve:o,speed:s}=W1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}function Y1(e,{step:n,iterations:t,noise:r,randomSeed:o}){const{field:s,update:i,alignFor:a,split:c,coordinates:u}=ql(e);function l(p){if(!r&&s(p).every(b=>b===0))return Array(t+1).fill(p);const f=Ni(o),m=r?()=>r*(f()-.5)*Math.sqrt(12):void 0;let h=Xe(e,p);const y=!r&&a(p,h);y&&(h=c(y(h)));const g=[p];for(let b=0;b<t;b++)h=i(h,n,m),y&&(h=c(y(h))),g.push(u(h));return g}const d=p=>p;return{field:s,sample:l,line:d,portrait:d}}function X1(e,n){if(!e.rest)return{rest:[],restSets:[]};if([vs,ws,ks,xs].includes(e.engine))return{rest:n.ne,restSets:n.sets};const{points:t,sets:r}=n.supportTies();return{rest:t,restSets:r}}const Q1=(e,n)=>{if(e.engine===Qi)return O1(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===Yi)return _1(n,e.lambda,e.horizon,e.resolution,e.rest);const t=e.method==="flow"&&e.flow==="custom"?"Custom expressions are saved as text only. Dynamics are unavailable.":e.method==="flow"&&e.flow==="may"&&e.engine!==ss?"Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.":e.engine===fo?"Dynamics are unavailable.":"",r=a=>a;if(t)return{diagnostic:t,field:()=>[],sample:()=>[],line:r,portrait:r,rest:[],restSets:[]};if(e.engine===na)return V1(n,e);const o=X1(e,n);if(e.engine===ea)return{diagnostic:t,...o,...q1(n,e)};if(e.engine===xs)return{diagnostic:t,...o,...Y1(n,e)};if(e.engine===ks)return{diagnostic:t,...o,...H1(n,e.horizon,e.resolution)};if(e.engine===ss)return{diagnostic:t,...o,...D1(n,e.horizon,e.resolution)};if(e.engine===ws)return{diagnostic:t,...o,...F1(n,e.horizon,e.resolution)};if(e.engine===vs)return{diagnostic:t,...o,...N1(n,e.horizon,e.resolution)};if(e.engine===Xi)return{diagnostic:t,...o,...S1(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...o,...p1(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...o,...l1(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...o,...b1(n.gains,e.horizon,e.resolution,e.engine===Hi)};const{low:s,high:i}=n;return{diagnostic:t,...o,field:([a,c])=>[a*(1-a)*jn(c,s[0],i[0]),c*(1-c)*jn(a,s[1],i[1])],...c1(e.horizon,e.resolution,s,i,e.engine===Wi)}};function ey(e=1/0){let n="",t="",r,o;return(s,i=!1)=>{const{game:a,method:c,flow:u,expr:l,lambda:d,temp:p,horizon:f,resolution:m,rule:h,step:y,iterations:g,noise:b,randomSeed:k,rest:w}=s,z=JSON.stringify([a.kind,a.payoffs]);n!==z&&(r=s1(a),n=z,t="");const _={engine:ta(a,s),method:c,flow:u,expr:l,lambda:d,temp:p,horizon:f,resolution:m,rule:h,step:y,iterations:g,noise:b,randomSeed:k,rest:w},x=JSON.stringify([_,s.orbits,s.starts]),P=s.p.join(","),S=t!==x||o.timedOut&&(i||o.at!==P);if(S){const E=Q1(_,r),I=s.orbits&&!E.diagnostic;o={...E,...r,active:I,seeds:s.starts,paths:[],track:[],at:""},t=x}if(o.at!==P){const E=N=>{const F=o.sample(N);return e!==1/0&&o.drawingLimited&&o.portrait(F),F},I=i1(i?1/0:e,()=>({paths:S&&o.active?s.starts.map(E):o.paths,track:o.active?E(s.p):[s.p]}));o=I?{...o,at:P,...I}:{...o,at:P,active:!1,timedOut:!0,paths:[],track:[s.p]}}return o}}const ny=yg()??ol(),v={...ny,...bg(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:wt,discrete:Je,end:kt,history:zt,currentRule:ty,ink:ga,atTime:ry}=ko(v),Gl=ey(4e3);let H=Gl(v);function Ei(e=!1){H=Gl(v,e)}const en=()=>v.game.kind,Bl=()=>en()==="square",tr=()=>en()==="prism",yn=()=>en()==="simplex",ya=()=>Bl()||yn(),bn=()=>xt[en()][2],Jl=()=>v.game.payoffs,oy=()=>Jl().length,Wr=e=>"("+e.map(n=>fe(n,v.precision)).join(", ")+")",sy=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[v.mode],ba=()=>v.mode==="experiment"?"Animation":v[v.mode];let Dc=0;function dn(){clearTimeout(Dc),Dc=window.setTimeout(()=>dl(v),120)}window.addEventListener("pagehide",()=>dl(v));function Vl(e){const[n,t]=e.split(".");if(t===void 0)return[v,n];if(n==="style")return[v.styles[v.layer],t];if(n==="p"||n==="axes"||n==="expr")return[v[n],t];throw new Error("Unknown control "+e)}function Nn(e){const[n,t]=Vl(e);return Reflect.get(n,t)}function Or(e,n){const[t,r]=Vl(e);e==="group"&&v.group==="custom"&&(v.customList=v.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&v.group==="custom"&&(v.starts=v.customList??[v.p.slice()]),v.group==="interior"&&(v.dz=Math.min(v.dz,.49)),v.starts=is(v),v.highlight=0)}function Gt(e){e.style.setProperty("--amount",yi(Ce((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function iy({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,k,w=e){return Ze("gs-segs",Object.entries(k).map(([z,_])=>on(Fe(_,()=>w(b,typeof Nn(b)=="number"?+z:z),""),String(Nn(b))===z)))}function a(b,k,w){const z=on(Fe(b,w,"gs-switch"),k);return z.append(B("i")),z}function c(b,k,w=e){return a(k,!!Nn(b),()=>w(b,!Nn(b)))}function u(b,k=Tr(b)){return a(k,wt(b),()=>n(b))}const l=(b,k)=>b?B("label","ga-field",B("span","ga-label",b),k):k;function d(b,k,w,z=e,_=""){const x=B("select","cursor-interaction");x.dataset.key=b,He(x,k||_);for(const[P,S]of Object.entries(w)){const E=B("option","",S);E.value=P,x.append(E)}return x.value=String(Nn(b)),x.onchange=()=>z(b,typeof Nn(b)=="number"?+x.value:x.value),l(k,B("span","ga-select",x,Dt("chevron")))}function p(b,k,w,z,_,x,P="any"){const S=B("input");return S.type=w,S.value=String(k),He(S,b),w==="number"?(S.min=String(_),S.max=String(x),S.step=String(P),S.required=!0):S.maxLength=80,S.onchange=()=>{if(w==="number"&&!S.checkValidity()){S.reportValidity(),S.value=String(k);return}w==="number"&&z(S.valueAsNumber)},S}function f(b,k,w,z,_="any",x=e){const P=p(k,Nn(b),"number",S=>x(b,S),w,z,_);return P.dataset.key=b,P.onchange=()=>{if(!P.checkValidity()){rt(k+" must be between "+w+" and "+z+(_===1?" in whole numbers.":".")),P.value=String(Nn(b));return}const S=P.valueAsNumber,E=()=>fs.contains(document.activeElement)?document.activeElement:null;S!==Nn(b)&&(x===e&&!["height","width"].includes(b)?(Or(b,S),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),dn(),rt(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const I=E(),N=I?.dataset.key;I?.tagName!=="BUTTON"&&P.isConnected&&(s(),N&&Ye('[data-key="'+N+'"]')?.focus({preventScroll:!0}))})):x(b,S))},l(k,P)}function m(b,k,w="",z){const _=p(k,Nn(b),"text",()=>{});return _.placeholder=w,_.dataset.key=b,_.oninput=()=>{Or(b,_.value),z?z():t(),dn()},l(k,_)}function h(b,k,w,z,_,x){const P=He(B("input"),k);return P.type="range",P.min=String(w),P.max=String(z),P.step=String(_),P.value=String(Nn(b)),Gt(P),P.dataset.key=b,P.oninput=()=>{Gt(P),x(P.valueAsNumber)},P}function y(b,k,w,z,_=1,x="",P){const S=B("output","",Nn(b)+x);S.dataset.read=b;const E=h(b,k,w,z,_,I=>{Or(b,I),S.textContent=I+x,P?P():t(),dn()});return B("label","ga-setting",Se(B("span","ga-label",k),S),E)}function g(b,k=Tr(b)){return on(Fe("",()=>n(b),"gs-action gs-plain",wt(b)?"eye":"off",(wt(b)?"Hide ":"Show ")+k.toLowerCase()),wt(b))}return{segments:i,toggle:c,layerToggle:u,label:l,dropdown:d,input:p,num:f,textField:m,range:h,slide:y,eye:g}}const eo=e=>Object.fromEntries(e.map(n=>[n,n]));function Kl(e){const n=B("i","ga-marker");return n.dataset.marker=v.styles[e].marker,n.style.color=ga(e),n}function Tr(e){return Je()&&e==="field"?v.rule==="pg"?"Projection drift":"Replicator drift":Je()&&e==="rest"?"Fixed points":wo[e][0]}function Wl(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function ay(e,n,t=!1){if(n.diagnostic)return n.diagnostic;if(n.timedOut)return"Orbit calculation stopped. Try a shorter horizon or fewer starting points.";const{history:r,discrete:o,show:s}=ko(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.active&&n.drawingLimited){const a=c=>n.drawingLimitedFor?.(c,r()||t)??!0;(s("trace")&&a(n.track)||!r()&&s("orbits")&&n.paths.some(a))&&i.push("Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function cy(e,n){const{discrete:t}=ko(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.timedOut?"Calculation stopped. Run again to export the complete trajectory.":n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash equilibria are included. "+n.diagnostic:n.restIncomplete?Wl(t()):t()?"Includes Nash equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria and rest points of the selected dynamics.":"Nash equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function Wo(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function uy(){return H.binaryGains.map((e,n)=>{const t=bn().filter((a,c)=>n!==c),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return Wo([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function ly(){const e=Ze("ga-eq"),n=Je()?v.rule:v.flow;function t(a,c=!1){const u=Ze("ga-block"+(c?" ga-subblock":""));for(const[l,d]of a)u.append(vi(B("i"),l+" ="),vi(B("span","ga-math"),d));e.append(u)}const r=a=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[a];function o(a,c,u){const l=a+"(1 − "+a+")",d="ℓ("+a+")";switch(n){case"rep":return l+" "+c;case"may":return l+" "+c+" / "+u;case"entropy":return l+" ["+c+" − λ "+d+"]";case"imit":return"σ("+d+" + "+c+"/T) − "+a;case"logit":return"σ("+c+"/T) − "+a;case"smith":return"(1 − "+a+") ["+c+"]₊ − "+a+" [−"+c+"]₊";case"bnn":return"(1 − "+a+")² ["+c+"]₊ − "+a+"² [−"+c+"]₊";case"projection":return"Π_{T("+a+")}("+c+" / 2)";case"pg":return"Π_{[0,1]}("+a+" + η "+c+" / 2)";case"ftrl":return d+" + η "+c;case"prox":return d+" + η "+c+"^+";default:return""}}function s(a,c,u){return[n==="pg"?a+"⁺":Je()?"ℓ("+a+"⁺)":r(a),o(a,c,"ū"+["₁","₂","₃"][u])]}if(!tr()&&!yn()){const a=uy(),c=bn().map(u=>"Δv_"+u);t(bn().map((u,l)=>s(u,c[l],l))),t(a.map((u,l)=>[c[l],u]),!0)}else{const[a]=H.matrices,c=yn()?xe(3).map(m=>Wo(bn().map((h,y)=>[a[3*m+y],h]))):xe(3).map(m=>Wo([[a[2*m+1]-a[2*m],"y"],[a[2*m],""]])),u=yn()?bn():["p","q","(1 − p − q)"],l=["₁","₂","₃"],d=u.map((m,h)=>m+"u"+l[h]).join(" + "),p=bn().slice(0,yn()?3:2).map((m,h)=>{const y=l[h],g=Je()?m+"⁺":r(m);switch(n){case"rep":case"may":return[g,m+" (u"+y+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[g,m+" (v"+y+" − v̄)"];case"bnn":return[g,"g"+y+" − "+m+" Σⱼ gⱼ"];case"smith":return[g,"Σⱼ (mⱼ g"+y+"ⱼ − "+m+" gⱼ"+y+")"];case"projection":return[g,"[Π_{T(m)}(u)]"+y];case"pg":return[g,"[Π_Δ(m + η u)]"+y];default:return[g,"w"+y+" / Σⱼ wⱼ"+(Je()?"":" − "+m)]}});tr()&&p.push(s("y","Δv_y",1)),t(p);const f=l.map((m,h)=>["u"+m,c[h]]);if(["rep","may","bnn"].includes(n)&&f.push(["ū",d]),n==="entropy"&&f.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",d.replaceAll("u","v")]),(n==="imit"||n==="logit")&&f.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&f.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&f.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),(n==="ftrl"||n==="prox")&&f.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),H.kind==="prism"){const[m,h,y]=H.gains.g;f.push(["Δv_y",Wo([[m-y,"p"],[h-y,"q"],[y,""]])])}t(f,!0),(["entropy","imit","smith","projection"].includes(n)||Je())&&e.append(Me(yn()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const i=v.game.coordinates.split(",");return e.append(Me(bn().map((a,c)=>a+" = Pr("+i[c][0].toUpperCase()+i[c].slice(1)+")").join("  ·  "))),!yn()&&["entropy","imit","ftrl","prox"].includes(n)&&e.append(Me("ℓ(t) = log(t / (1 − t))")),n==="projection"&&e.append(Me("Π projects onto the tangent cone T. A share at zero can grow but cannot decrease.")),n==="pg"&&e.append(Me(tr()||yn()?"Π is Euclidean projection. Δ is the probability simplex.":"Π clips each share to [0, 1].")),n==="entropy"&&e.append(Me("Setting λ to 0 recovers the replicator dynamics.")),!yn()&&["logit","imit"].includes(n)&&e.append(Me("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(Me("[a]₊ = max(a, 0)")),e}function fy(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:a,num:c,textField:u,toggle:l,layerToggle:d}=e,{open:p,toTab:f,toggleFly:m,change:h,update:y,inspector:g,resetTime:b,repaint:k}=n;let w=en(),z=[],_="",x=null,P={adjT:6};const S=()=>x?.kind??en();let E=0,I=0;const N=()=>v.game.preset??v.game,F=new Map;function C(A=!1){A?F.clear():F.set(N(),{game:v.game,heading:v.heading,axes:v.axes,expr:v.expr,p:v.p,file:v.file}),x=null,E=0,z=[],v.customList=void 0}function L(A){if(x=null,A==="games")w=en();else{if(A==="new"){const D="Untitled "+xt[w][0],Y=new Set([v.game.name,...Array.from(F.values(),J=>J.game.name)]);let R=D;for(let J=2;Y.has(R);J++)R=D+" ("+J+")";x=tg(w,R)}_=(x??v.game).name,z=structuredClone((x??v.game).payoffs),I=x?0:E,P={adjT:v.game.kind==="cube"?v.game.adjT??6:6}}}const K=(A=en())=>({R:A==="square"||A==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:A==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function T(A){const D=v.mode;Z(A),f(D==="explore"?"Game":ba())}function Z(A){if(A===N())return;b(),C();const D=F.get(A);v.horizon===pi(v.game.preset)&&(v.horizon=pi(typeof A=="string"?A:A.preset)),v.game=D?.game??(typeof A=="string"?hi(A):A),v.file=D?.file??Mr(v.game.name),v.axes=D?.axes??[...bn()],v.heading=D?.heading??"",v.expr=D?.expr??bn().map(()=>""),v.p=D?.p??(typeof A=="string"?tt[A].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[A.kind]),Object.assign(v,{group:"sample",highlight:0,...Ki(en()),eqIndex:60,view:"phase"}),v.starts=is(v)}function re(){const A=Ze("ga-games");for(const[R,[J,ie,,de]]of Object.entries(xt)){const Ne=_e(null,"svg",{viewBox:R==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});_e(Ne,"path",{d:de,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const Qe=Fe("",()=>{w=R,g()},"");Qe.append(Ne,B("span","",J)),we(Qe,"data-tooltip",ie),A.append(on(Qe,w===R))}ne(Oe("Game type"),A,dt("New game",()=>p("new"),"edit"));const D=new Set;for(const{game:R}of F.values())!R.preset&&R.kind===w&&D.add(R);if(!v.game.preset&&en()===w&&D.add(v.game),D.size){const R=Ze("ga-list");for(const J of D){const ie=Fe(J.name,()=>T(J),"");ie.append(Dt(J===v.game?"check":"caret")),R.append(on(ie,J===v.game))}ne(Oe("Your games"),R,Me("Save each game to reopen it in another session."))}const Y=Ze("ga-list");for(const R of Object.keys(tt))if(tt[R].shape===w){const J=tt[R],ie=R===v.game.preset?v.game:F.get(R)?.game,de=Fe((ie?.name??J.name)+(ie&&Nr(ie)?" · edited":""),()=>T(R),"");de.append(Dt(R===v.game.preset?"check":"caret")),Y.append(on(de,R===v.game.preset))}ne(Se(Oe("Examples"),Me(xt[w][1])),Y),w===en()&&ne(Fe("Edit current game",()=>p("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function ee(A){return(A<0?"−":A>0?"+":"")+Math.abs(A)}function be(A,D){D?I=A:E=A,Rs(".ga-faces button").forEach((Y,R)=>on(Y,R===A));for(const Y of Rs(".ga-matrices table"))Y.inert=Number(Y.dataset.face)!==A}function Le(A=!1){if((A?S():en())!=="cube")return null;const D=He(Ze("gs-segs ga-faces"),"Player 3 action");return we(D,"role","group"),K("cube").T.forEach((Y,R)=>{D.append(on(Fe(Y,()=>be(R,A),""),R===(A?I:E)))}),D}function Ve(A=-1,D=0){const Y=A>=0,R=Y?S():en(),J=R==="cube",ie=Y?z:Jl(),{payoffIndex:de}=pt(R),{R:Ne,C:Qe,T:cn}=K(R),Et=J?cn[D]:"",zn=Y?"Player "+(A+1)+" payoffs":"Payoffs",In=He(B("table","gs-pay"+(Y?" ga-editgrid":"")),zn+(J?" · "+Et:""));J&&(In.dataset.face=String(D),In.inert=D!==(Y?I:E));const pe=B("th");we(pe,"aria-hidden",!0);const Hn=($n,Wt)=>{const Yn=B("th","",$n);return Yn.scope=Wt,Yn},qn=B("tbody");In.append(B("thead","",B("tr","",pe,Qe.map($n=>Hn($n,"col")))),qn);for(let $n=0;$n<Ne.length;$n++){const Wt=B("tr","",Hn(Ne[$n],"row"));for(let Yn=0;Yn<Qe.length;Yn++){const Xn=de($n,Yn,D),An=B("td");if(Y){const hn="Player "+(A+1)+", "+Ne[$n]+", "+Qe[Yn]+(J?", "+Et:""),un=t(hn,ie[A][Xn],"number",()=>{},-999,999);un.onchange=null,un.oninput=()=>{z[A][Xn]=un.checkValidity()?un.valueAsNumber:NaN},An.append(un)}else if(yn())An.append(ee(ie[0][Xn]));else if(J)An.className="ga-triple",An.append("("),ie.forEach((hn,un)=>{un&&An.append(", "),An.append(B("span","",String(hn[Xn]).replace("-","−")))}),An.append(")");else{const hn=ee(ie[0][Xn]),un=ee(ie[1][Xn]);An.append(B("b","",hn),", ",B("em","",un)),hn.length+un.length>8&&(An.style.fontSize=".86em")}Wt.append(An)}qn.append(Wt)}return In}function pn(A=-1){return(A>=0?S():en())!=="cube"?Ve(A):Ze("ga-matrices",Ve(A,0),Ve(A,1))}function wn(){if(x||v.game.preset!=="adjacent")return;const A=s("t",t("Parameter t",P.adjT,"number",Y=>{P.adjT=Y},-100,100)),D=Fe("Fill from parameter",()=>{z=structuredClone(tt.adjacent.a),z[2][6]=P.adjT,g()},"ga-soft","matrix");ne(Oe("Game parameter"),ln(A,D))}function On(A){const D=B("i","ga-player");return D.dataset.player=String(A+1),we(D,"aria-hidden",!0),D}function mn(){const A=t("Game name",_,"text",()=>{});A.required=!0,A.oninput=()=>{_=A.value},ne(s("Game name",A),Le(!0)),wn();for(let D=0;D<z.length;D++){const Y=Oe(z.length===1?"Payoff matrix":"Player "+(D+1)+" payoffs");z.length!==1&&Y.prepend(On(D)),ne(Y,pn(D))}ne(ln(Fe(x?"Zero payoffs":v.game.preset?"Preset":"Revert",()=>{const D=x??(v.game.preset?hi(v.game.preset):v.game);z=structuredClone(D.payoffs),x||(_=D.name),P={adjT:6},g()}),Fe("Randomize",()=>{z=z.map(D=>D.map(()=>Math.floor(Math.random()*9)-4)),g()},"ga-soft","dice")),ln(Fe("Cancel",()=>p(x?"new":"edit")),dt(x?"Create game":"Apply",Un)),Me("Save applies these edits and downloads the experiment as JSON."))}function Un(){const A=_.trim()||x?.name||"";if(!Qu.safeParse(A).success)return rt("Enter a game name of 1–80 characters."),!1;if(z.flat().some(J=>!Number.isFinite(J))){rt("Complete every payoff field with a number between −999 and 999.");const J=Ye(".ga-editgrid input:invalid"),ie=J?.closest("table");return ie?.inert&&be(Number(ie.dataset.face),!0),J?.focus(),!1}const D=!!x,Y=structuredClone(z),R=D||JSON.stringify(v.game.payoffs)!==JSON.stringify(Y);return x&&Z(x),E=I,(D||A!==v.game.name&&[Mr(v.game.name),"gameseer",v.game.name,""].includes(v.file))&&(v.file=Mr(A)),v.game.name=A,v.game.payoffs=Y,v.game.kind==="cube"&&v.game.preset==="adjacent"&&(v.game.adjT=P.adjT),R&&(v.group==="sample"&&(v.starts=is(v)),b()),f("Game"),!0}function En(A){b(),v.p=A.slice(),Ot(),k(),dn()}function Ot(){for(const Y of Rs("[data-coordinate]")){const R=Number(Y.dataset.coordinate),J=v.p[R];Y!==document.activeElement&&Y.valueAsNumber!==J&&(Y.value=Y.type==="number"?fe(J,5).toFixed(Math.max(2,String(fe(J,5)).split(".")[1]?.length||0)):String(J)),Y.type==="range"&&Gt(Y)}const A=Ye("[data-third]");A&&(A.textContent=String(fe(1-v.p[0]-v.p[1],4)));const D=Ye("[data-live-result]");D&&(D.textContent=Wr(v.p))}function dr(A=!1){const D=Ze("gs-sliders"),Y=Oe("Initial point");Y.prepend(B("i","gs-point")),bn().forEach((de,Ne)=>{const Qe=B("span","",de,B("sub","","0")),cn=In=>{const pe=v.p.slice();if(pe[Ne]=In,tr()&&Ne<2&&pe[0]+pe[1]>1&&(pe[1-Ne]=1-In),yn()){const Hn=(Ne+1)%3,qn=(Ne+2)%3,$n=pe[Hn]+pe[qn];pe[Hn]=Ce(fe((1-In)*($n>0?pe[Hn]/$n:.5),6),0,1-In),pe[qn]=Math.max(0,1-In-pe[Hn])}En(pe)},Et=a("p."+Ne,"Initial "+de,0,1,.001,cn),zn=t("Initial "+de+" value",v.p[Ne].toFixed(2),"number",cn,0,1);zn.oninput=()=>{zn.checkValidity()&&cn(zn.valueAsNumber)},zn.onblur=()=>{zn.value=String(fe(v.p[Ne],5))},zn.onchange=()=>{zn.checkValidity()||(zn.value=String(v.p[Ne]))},Et.dataset.coordinate=String(Ne),zn.dataset.coordinate=String(Ne),D.append(Ze("gs-start",Qe,Et,zn))});const R=B("output");R.dataset.third="";const J=tr()?Me(["Pr("+K().R[2]+") = 1 − p",B("sub","","0")," − q",B("sub","","0")," = ",R]):null,ie=Se(Y,A?He(We("Settings",()=>f("Points"),"settings"),"Settings for initial points"):We("Random",()=>{const de=bn().map(()=>fe(Math.random(),2));tr()&&de[0]+de[1]>1&&(de[0]=fe(1-de[0],2),de[1]=fe(1-de[1],2)),En(yn()?pt(en()).safe(de):de)},"dice"));ne(ie,D,J),Ot()}const gt=()=>v.flow==="may"?Vi:Gu;function pr(){const A=yn()?null:Ze("ga-players",xe(oy()).map(J=>B("span","",On(J),"Player "+(J+1))));ne(Se(Oe("Payoff matrix"),We("Edit",()=>p("edit"),"edit")),Ze("ga-paywrap",Le(),pn(),A)),ne(Se(Oe("Dynamics"),He(We("Settings",()=>f("Dynamics"),"settings"),"Settings for dynamics")),Je()?r("rule","",rs,h,"Learning rule"):r("flow","",gt(),h,"Dynamics")),dr(!0);const D=Fe(H.ne.length===1&&!H.sets.length?"Nash equilibrium":"Nash equilibria",()=>f("Analysis"),"");D.prepend(Kl("ne"));const Y=H.sets.find(J=>J.region===H.kind),R=Y?Y.name:H.sets.length?H.ne.length?H.ne.length===1&&H.sets.length===1&&!H.sets[0].area?H.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":H.ne.length+" isolated + continuum":"Continuum":H.ne.length===1&&ya()?yn()&&H.ne[0].every(J=>J===1/3)?"(⅓, ⅓, ⅓)":Wr(H.ne[0]):H.ne.length?H.ne.length+" shown":"None found";ne(Ze("ga-nash",D,B("span",H.sets.length?"ga-count":"",R),o("ne"))).classList.add("ga-bottom")}function Kn(){const A=Je(),D=!A&&v.flow==="custom";ne(Ze("ga-mode",B("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),A?r("rule","Learning rule",rs):r("flow","Dynamics",gt())),A?ne(ln(c("step","Step size η",1e-4,2),c("iterations","Iterations",1,1e3,1)),ln(c("noise","Noise amplitude",0,10),c("randomSeed","Seed",1,9999,1))):(D&&ne(Oe("Vector field"),...bn().map((Y,R)=>u("expr."+R,"V"+Y,v.game.preset==="pennies"&&!Nr(v.game)?R===0?"x (1−x) (4y−2)":"y (1−y) (2−4x)":"Component "+Y)),At("Expression editor only. Inputs stay unevaluated.")),ne(v.flow==="entropy"?c("lambda","Regularization weight λ",0,100):["logit","imit"].includes(v.flow)?c("temp","Temperature T",.01,100):null,ln(c("horizon","Time horizon",.1,100),c("resolution","Samples",50,nl,1)))),D||ne(Oe(A?"Update rule":"Equations of motion"),ly()),ne(Se(We("Calculation options",()=>f("Analysis"),"settings"),dt("Update graph",()=>{b(),y(),rt(D?"Custom field stored for this experiment.":"Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function Kt(A){return A.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(Y=>Y.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(Y=>Y.split(/[,\s]+/).map(Number))}function Wn(){dr();const A={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},D=ne(Se(Oe("Additional initial points"),o("start")),r("group","",A,h,"Initial point generator"));if(v.group==="random"&&D.append(ln(c("number","Count",1,40,1),c("seed","Seed",1,9999,1)),We("Resample",()=>h("seed",v.seed%9999+1),"dice")),["grid","interior"].includes(v.group)){const R=v.group==="interior",J=bn().slice(0,yn()?2:3).map((ie,de)=>c((R?["ix","iy","dz"]:["dx","dy","dz"])[de],"d"+ie,.025,R?.49:1));D.append(ln(...J.slice(0,2))),J.length>2&&D.append(ln(...J.slice(2))),R&&D.append(Me("Half-step offsets · spacing 2d"))}if(v.group==="custom"){const R=He(B("textarea"),"Custom initial points");R.rows=3,R.maxLength=4e3,R.value=v.starts.map(J=>J.join(", ")).join(`
`),D.append(Me("One point per line · "+bn().join(", ")),R,ln(Fe("Add current",()=>{R.value+=(R.value.trim()?`
`:"")+v.p.join(", ")}),dt("Apply list",()=>{const J=Kt(R.value);if(J.length>40||!J.every(pt(en()).validPoint))return rt("Use up to 40 valid points in "+bn().length+" coordinates"+(tr()?" with p + q ≤ 1.":yn()?" with p + q + r = 1.":"."));v.starts=J,v.highlight=0,y()})))}const Y=Math.min(H.seeds.length,48);if(Y){v.highlight=Ce(v.highlight,0,Y-1);const R=Object.fromEntries(H.seeds.slice(0,Y).map((J,ie)=>[ie,ie+1+"   "+Wr(J)]));ne(Se(Oe("Highlight a point"),Me(Y+(H.seeds.length>48?" sampled":" points"))),ln(r("highlight","",R,(J,ie)=>{v.highlight=Number(ie),En(H.seeds[v.highlight]),g()},"Point index"),Fe("Use point",()=>{En(H.seeds[v.highlight]),g()})),v.group!=="custom"?We("Edit as a list",()=>{v.group="custom",v.starts=H.seeds.slice(0,40),v.highlight=0,y()},"edit"):null,H.seeds.length>40?Me("Up to 48 comparison orbits and 40 editable points."):null)}ne(Se(We("Orbit settings",()=>f("Dynamics"),"settings"),We("Show layers",()=>m("layers"),"layers"))).classList.add("ga-bottom")}function mr(A){if(!A.length)return Me("No points found.");const D=Ze("ga-coords"),Y=R=>Fe(Wr(R),()=>En(R),"ga-soft","target","Use as initial point");if(D.append(...A.slice(0,12).map(Y)),A.length>12){const R=Fe("Show "+(A.length-12)+" more",()=>{const J=A.slice(12).map(Y);R.replaceWith(...J),J[0].focus()});D.append(R)}return D}function hr(A,D=!1){const Y=D&&Je(),R=al(A.name,Y);if(A.region===H.kind)return Ze("ga-point-set",Se(B("h3","",R),Me(A.formula)));let J=v.eqIndex,ie=J;const de=()=>A.at(J/100,A.area?ie/100:void 0),Ne=a("eqIndex",A.area?R+" first coordinate":Y?"Point on fixed set":D?"Point on rest segment":"Point on equilibrium curve",0,100,1,cn=>{J=cn,v.eqIndex=cn,En(de())}),Qe=A.area?a("eqIndex",R+" second coordinate",0,100,1,cn=>{ie=cn,En(de())}):null;return Ze("ga-point-set",Se(B("h3","",R),Me(A.formula)),...(A.equations??[]).map(cn=>Ze("ga-formula",cn)),Ne,Qe)}function gr(){ne(Oe("Calculate"),Ze("ga-border",l("orbits","Orbits"),d("field"),l("rest",Je()?"Deterministic fixed points":"Rest points")),l("live","Live coordinates")),ne(Se(Oe("Nash equilibria"),o("ne")),H.ne.length||!H.sets.length?mr(H.ne):null,...H.sets.map(D=>hr(D))),v.rest&&ne(Se(Oe(Tr("rest")),o("rest")),H.restIncomplete?At(Wl(Je())):null,H.diagnostic?Me("Unavailable for this choice of dynamics."):H.rest.length||!H.restSets.length&&!H.restIncomplete?mr(H.rest):null,...H.restSets.map(D=>H.sets.includes(D)?D.region===H.kind?Me(Je()?"Every point is fixed.":"Every point is at rest."):Me("Includes the "+D.name+" · "+D.formula):hr(D,!0))),H.sets.some(D=>D.region===H.kind)&&dr();const A=B("output","",Wr(v.p));A.dataset.liveResult="",ne(Ze("ga-line ga-numbers","Initial point",A,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),We("View data",()=>{v.exportTab="Data",p("export")},"export")).classList.add("ga-bottom")}return{startEditor:L,editorKind:S,applyEditor:Un,leaveGame:C,shapeChoice:re,payoffEditor:mn,gamePage:pr,dynamicsPage:Kn,pointsPage:Wn,analysisPage:gr,movePoint:En}}function dy(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:a}=n,{segments:c,toggle:u,layerToggle:l,label:d,dropdown:p,input:f,num:m,textField:h,slide:y,eye:g}=e;function b(){const _=Ze("ga-layout"),x=v.width/v.height,P=()=>v.width>=v.height?fe(v.width/v.height,2)+" ∶ 1":"1 ∶ "+fe(v.height/v.width,2),S=u("locked","Lock aspect ratio"),E=B("output","",P());S.classList.add("ga-locked"),He(S,"Lock aspect ratio"),S.insertBefore(E,S.lastChild);const I=lo[v.format],N=I[1]===v.width&&I[2]===v.height?v.format:"custom";for(const[L,[K,T,Z]]of Object.entries(lo)){const re=Fe("",()=>{if(L!=="custom"){const ee=v.locked?fe(T/x,3):Z;if(ee<30||ee>500)return rt("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");v.width=T,v.height=ee}v.format=L,i()},"");re.dataset.layout=L,re.append(B("i"),B("span","",K,B("small","",L==="custom"?"Set size":T+" × "+Z))),_.append(on(re,L===N))}const F=f("Width (mm)",v.width,"number",()=>{},30,500),C=f("Height (mm)",v.height,"number",()=>{},30,500);for(const L of[F,C])L.oninput=()=>{if(!L.checkValidity())return;const K=L===F?L.valueAsNumber:v.locked?fe(L.valueAsNumber*x,3):v.width,T=L===C?L.valueAsNumber:v.locked?fe(L.valueAsNumber/x,3):v.height;if(Math.min(K,T)<30||Math.max(K,T)>500)return rt("Both dimensions must be between 30 and 500 mm.");rt(),v.width=K,v.height=T,v.format="custom";for(const Z of _.querySelectorAll("button"))on(Z,Z.dataset.layout===v.format);F!==L&&F.valueAsNumber!==K&&(F.value=String(K)),C!==L&&C.valueAsNumber!==T&&(C.value=String(T)),E.textContent=P(),dn()},L.onchange=()=>{const K=L===F?v.width:v.height;L.valueAsNumber!==K&&(L.value=String(K),rt("Both dimensions must be between 30 and 500 mm."))};ne(Oe("Canvas size"),_,ln(d("Width (mm)",F),d("Height (mm)",C)),S,y("padding","Margins",0,18,1,"%")),ne(Oe("Appearance"),p("background","",eo(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),We("Use figure defaults",()=>{Object.assign(v,rl(v.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),ne(Se(We("Plot layers",()=>o("layers"),"layers"),dt("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function k(){const _=u("labels","Show title");ne(Oe("Plot text"),h("heading","Title","Untitled plot",()=>{v.heading.trim()&&(v.labels=!0,on(_,!0)),a()}),Me("Use _ for subscripts and ^ for superscripts, as in x_0 or p^{12}."),_),zt()?ne(u("axisLabels","Axis labels"),ln(h("timeAxis","X axis",Je()?"Iteration":"Time"),h("probAxis","Y axis","Probability")),u("ticks","Tick labels"),m("ytick","Grid spacing y",.05,1)):Bl()?ne(u("axisLabels","Axis labels"),ln(h("axes.0","X axis","x"),h("axes.1","Y axis","y")),u("ticks","Tick labels"),ln(m("xtick","Grid spacing x",.05,1),m("ytick","Grid spacing y",.05,1))):ne(m("xtick","Grid spacing",.05,1),Oe("Strategy history"),Me("Variable names"),ln(...bn().map((x,P)=>h("axes."+P,x,x)))),zt()||ne(l("payoffLabels")),ne(y("points","Type size",8,20,.5," pt"))}function w(){const _=v.layer,x=v.styles[_],P=["ne","rest","start","tracker"].includes(_),S=["payoffLabels","weight"].includes(_),E=Object.fromEntries(Object.keys(wo).map(K=>[K,Tr(K)])),I=H.diagnostic&&["trace","orbits","field","rest","tracker"].includes(_)?"Unavailable for this choice of dynamics.":!v.orbits&&["orbits","trace","tracker"].includes(_)||!v.rest&&_==="rest"?"Calculation disabled in Plot → Data":"";ne(Se(Oe("Plot element"),g(_,E[_])),p("layer","",E,s,"Plot element"),I?Me(I):_==="tracker"&&wt(_)?Me("The marker shows the current position."):null,_==="trace"&&!zt()?u("style.initial","Show initial point"):null);const N=Ze("gs-palette"),F=["nbRed","nbGreen","nbBlue","purple","black","custom"];F.includes(x.ink)||F.unshift(x.ink);for(const K of F){const T=Fe("",()=>{v.mono=!1,x.scheme="Flat",s("style.ink",K)},"","check",mi[K]);T.dataset.paint=K,T.style.setProperty("--sw",K==="custom"?x.custom:Te(K)),N.append(on(T,K===x.ink))}let C=null;if(x.ink==="custom"){const K=He(B("input","cursor-interaction"),"Custom color");K.type="color",K.value=x.custom;const T=He(B("input"),"Hex color");T.type="text",T.maxLength=7,T.value=x.custom.toUpperCase(),T.spellcheck=!1;const Z=N.lastElementChild,re=ee=>{x.custom=ee,v.mono=!1,x.scheme="Flat",Z.style.setProperty("--sw",ee),a(),dn()};K.oninput=()=>{T.value=K.value.toUpperCase(),re(K.value)},T.oninput=()=>{const ee="#"+T.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(ee)&&(K.value=ee,re(ee))},T.onblur=()=>{T.value=x.custom.toUpperCase()},C=Ze("ga-line ga-swatch-row",Me("Custom"),K,T)}const L=_==="response";ne(Se(Oe(S?"Text color":"Color"),Me(v.mono?"Monochrome":x.scheme==="Flat"?mi[x.ink]:x.scheme+" · time")),N,C,["trace","orbits"].includes(_)?c("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),L?y("style.size","Head size",5,26,1," pt"):y("style.size",P?"Marker size":S?"Text size":"Line weight",P?1:S?9:.25,P?13:S?20:5,P||S?.5:.25," pt"),P?p("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):S||L?null:c("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),ne(u("mono","Monochrome"),Se(We("Restore style",()=>{Object.assign(v.styles[_],Ju()[_],{show:wt(_)}),i()},"rewind"),We("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function z(){ne(Se(Oe("Orbit arrows"),We("Line styles",()=>{v.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),ne(Se(Oe(Tr("field")),g("field")),c("origin",{grid:"Uniform grid",seeds:"Initial points"}),v.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const _=ne(Se(Oe("Preference arrows"),g("response"))),x=He(B("input"),"Preference arrow size"),P=B("output","",v.styles.response.size+" pt");x.type="range",x.min="5",x.max="26",x.value=String(v.styles.response.size),Gt(x),x.oninput=()=>{v.styles.response.size=x.valueAsNumber,P.textContent=x.value+" pt",Gt(x),a(),dn()},_.append(B("label","ga-setting",Se(B("span","ga-label","Head size"),P),x),Se("Payoff differences",g("weight"))),yn()&&_.append(Me("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:k,stylePage:w,arrowsPage:z}}let ze="",sn="",at=!1,Mo=!1,Dn=!1,oo=0,so=0,vn=null,ye=null,no=0,ti=0,Ft=null,ft=null;const va=iy({change:rr,layerSwitch:ka,repaint:Lr,resetTime:Os,transport:So,inspector:mt}),{segments:Do,toggle:Ii,dropdown:nr,input:py,num:my,textField:hy,range:gy,slide:yy}=va,Hl={update:ht,inspector:mt,repaint:Lr,resetTime:Os,change:rr,open:Lt,toTab:Ct,toggleFly:Fr},{startEditor:by,applyEditor:vy,editorKind:wy,leaveGame:Yl,shapeChoice:ky,payoffEditor:Uc,gamePage:xy,dynamicsPage:_y,pointsPage:zy,analysisPage:My,movePoint:qc}=fy(va,Hl),{layoutPage:Sy,labelsPage:Py,stylePage:Oy,arrowsPage:Ey}=dy(va,Hl),Ho=Ye("#experiment-file"),Gc=Ye("#file-error");function vo(e){Gc.hidden=!e,Gc.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const io=()=>v.file.trim()||Mr(v.game.name);function Xl(){if(!((ze==="edit"||ze==="new")&&!vy()))try{Dn&&(Vn(),Pt()),dn(),pl(ra(v),io()+".json","application/json"),vo()}catch(e){vo(e)}}Ho.onchange=async()=>{const e=Ho.files?.[0];if(!e)return;Ho.value="";let n;try{n=await vg(e)}catch(t){vo(t);return}Vn(),vo(),ft=null,vn=null,Yl(),Object.assign(v,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),Ct(ba())};function wa(){ye=$g(v,H,{panel:ze,focus:at,movieMode:lr,activeEdit:xr,editCaption:Iy})}let xr=null;function Iy(e,n,t,r,o){if(xr&&xr.blur(),t?.isConnected||(t=Uo.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=He(B("input"),n);s.type="text",s.maxLength=80,s.value=String(Nn(e)),s.dataset.plotKey=e,ve.querySelector('[data-label="'+e+'"]')?.remove();const i=sr.clientWidth,a=sr.clientHeight,c=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=c+"px",s.style.left=Ce(r-c/2,8,i-c-8)+"px",s.style.top=Ce(o-17,4,a-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(xr===s){if(xr=null,!u){const l=s.value.trim();Or(e,l);const d=fs.querySelector('input[data-key="'+e+'"]');d&&(d.value=String(Nn(e))),dn()}wa(),Pt()}},xr=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function Os(){Vn(),v.time=0}function rr(e,n){Or(e,n),["flow","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&Os(),e==="layer"&&zt()&&!["trace","tracker","border","grid"].includes(String(n))&&(v.view="phase"),ht()}function Ct(e){ze="",sn="",at=!1,Mo=!1,e==="Animation"?v.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(v.mode="figure",v.figure=e):(v.mode="explore",v.explore=e),ht()}function Lt(e){ze=ze===e?"":e,sn="",at=!1,Mo=!1,(ze==="games"||ze==="edit"||ze==="new")&&by(ze),ze==="export"&&(Vn(),Ar()&&ye&&(ft={W:ye.W,H:ye.H,key:Ql(),scene:Vc(v)})),ht()}function ka(e){v.styles[e].show=!wt(e),ht()}const Ar=()=>ze==="export"&&v.exportTab==="Plot",or=()=>v.outputLayout==="view",ls=()=>or()?v.imageType:v.filetype,$y=()=>io()+"."+ls().toLowerCase(),Ql=()=>JSON.stringify([v.game,v.view,v.p,v.time,v.theta,v.phi,v.roll,v.scale,v.depthCue,v.styles]);function ef(){const e=++ti;if(cancelAnimationFrame(no),no=0,Ft&&(Ft.preview.remove(),URL.revokeObjectURL(Ft.url),Ft=null),!Ar()){ft=null;return}ft&&(Dn||Ql()!==ft.key)&&(ft=null);const n=Ye("[data-image-action]"),t=Ye("[data-image-status]"),r=Ye("[data-image-size]"),o=Ye("[data-image-bytes]"),s=ft??ye;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=yf(v,s);if(r.textContent=i.label,Dn||vn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",no=requestAnimationFrame(async()=>{no=0;try{const a=ls();if(a==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const c=or()&&ft?ft.scene:Vc(v),u=await bf(c,i,a);if(e!==ti||!Ar()){URL.revokeObjectURL(u.url);return}sr.append(u.preview),Ft=u,n.disabled=!1,o.textContent=u.bytes<1e6?fe(u.bytes/1e3,1)+" KB":fe(u.bytes/1e6,2)+" MB",t.textContent=""}catch(a){e===ti&&(t.textContent=a instanceof vf?a.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function Ny(){if(!Ft)return;const e=B("a");e.href=Ft.url,e.download=$y(),e.click()}function jy(){const e=v.exportTab==="Data",n=v.exportTab==="Movie",t=n?"mov":e?v.data==="Trajectory"?"csv":"json":ls().toLowerCase(),r=B("span","ga-minor",io()+"."+t);if(!e&&!n&&ne(Oe("Source"),Do("outputLayout",{view:"Current view",paper:"Print layout"})),ne(hy("file","File name",Mr(v.game.name),()=>{r.textContent=io()+"."+t;const s=ds.querySelector("textarea");e&&s&&(s.value=Bo(v,H))})),e){const s=He(B("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=Bo(v,H),ne(nr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),Se(Oe("Data preview"),We("Select all",()=>{s.focus(),s.select()})),s,r);const i=v.data==="Experiment"?dt("Save experiment",Xl,"save"):dt("Download "+t.toUpperCase(),()=>pl(Bo(v,H),io()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=v.data==="Trajectory"&&!H.active,ne(i,At(cy(v,H)));return}if(n)ne(nr("movie","QuickTime codec",eo(["H.264","ProRes 422"])),ln(my("seconds","Duration (s)",1,120,1),nr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),nr("trail","Other orbits",eo(["Full orbit","Reveal over time"])));else{const s=ls(),i=s==="PNG"?or()?Do("multiplier",{1:"1×",2:"2×",4:"4×"}):nr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;ne(Oe("Format"),or()?Do("imageType",eo(["PNG","SVG"])):Do("filetype",eo(["PDF","SVG","PNG"])),i,s==="PDF"?At("Vector artwork with embedded fonts."):null);const a=B("output","ga-export-size"),c=At("Preparing image…"),u=He(B("output","ga-minor"),"File size");u.dataset.imageBytes="",a.dataset.imageSize="",c.dataset.imageStatus="",we(c,"role","status");const l=dt("Download "+s,Ny,"export");l.dataset.imageAction="",l.disabled=!0,ne(Se(Oe(or()?"Current view":"Print layout"),a),Se(u,Me(v.background)));const d=hl(v).points;ne(l,c,!or()&&d<v.points?At("Base type reduced to "+fe(d,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=v.width+" × "+fe(v.height,2)+" mm";ne(Se(Oe("Output preview"),We("Layout",()=>Ct("Layout"),"photo")),Ze("ga-values",Se("Size",B("output","",o)),Se("Background",B("output","",v.background)),Se("Color",B("output","",v.mono?"Monochrome":"Full color")),Se("Frames",B("output","",v.seconds*v.fps))),r),ne(dt(Dn?"Pause preview":"Play preview",()=>{tf(),mt()},Dn?"pause":"play"),At("Movie preview only.")).classList.add("ga-bottom")}function Ty(){ne(Oe("Playback"),nr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),Ii("loop","Loop playback"),Ii("live","Live coordinates")),ne(Oe("Game and data"),Fe("Choose a game",()=>Lt("games"),"ga-soft","book"),Fe("Inspect data",()=>{v.exportTab="Data",Lt("export")},"ga-soft","matrix"))}function Ay(){ne(At("Clear edited games, points and formatting?"),ln(Fe("Cancel",()=>{Mo=!1,mt()}),dt("Reset all",()=>{Vn(),Yl(!0),Object.assign(v,ol(),Jo,{highlight:0,exportTab:"Plot",data:"Experiment"}),Ct("Game")})))}function Fy(){const e=ze==="new"?wy():en(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=xt[e][0].split(" "),r=wf(n);r.append(B("span",""," "+t));const o=Se(r),s=!ze&&v.mode==="explore";ze?o.append(We("Back",()=>Lt(ze),"back")):(s&&o.append(We("Reset",()=>{Mo=!0,mt(),ds.scrollTop=0},"rewind")),(s||v.mode==="figure")&&o.append(We("Games",()=>Lt("games"),"book")));const i=ze==="new"?"New game":v.game.name+(Nr(v.game)?" *":""),a=s?Fe(i,()=>Lt("games"),"ga-name"):B("span","ga-name",i);if(s&&a.append(Dt("chevron")),$o.replaceChildren(o,B("h1","ga-game-title",a)),ze==="edit"&&$o.append(Me("Edit payoffs")),!ze&&!s&&$o.append(Me(ty())),!ze&&v.mode==="figure"&&!ya()&&!zt()){const c=nr("depthCue","Depth cue",Vu,(u,l)=>{Or(u,l),Lr(),dn()});c.classList.add("ga-depth"),$o.append(c)}fs.classList.toggle("ga-sym",e==="simplex")}function mt(){ds.replaceChildren(),Ds.replaceChildren(),rt();const e=v.mode==="figure",n=v.mode==="experiment";fs.setAttribute("aria-label",ze||sy()+" settings"),Fy();const t=ze==="export"?["Plot","Data","Movie"]:ze||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];Ds.hidden=!t.length;const r=ze==="export"?v.exportTab:ba();for(const s of t){const i=s==="Analysis"?"Data":s,a=()=>ze==="export"?rr("exportTab",s):Ct(s);Ds.append(on(Fe(i,a,""),r===s))}const o=ze?{games:ky,edit:Uc,new:Uc,export:jy}[ze]:{Game:xy,Animation:Ty,Dynamics:_y,Points:zy,Analysis:My,Layout:Sy,Labels:Py,Style:Oy,Arrows:Ey}[r];Mo?Ay():o()}function Fr(e){sn=sn===e?"":e,xa()}const Zy=(e,n)=>fe(ml(e+n),12);function ri(e,n){let t=v[e];const r=c=>{c!==v[e]&&(v[e]=c,sf(),Lr(),dn())},o=py(n+" in degrees",v[e],"number",r,0,360);o.dataset.angle=e,o.inputMode="decimal";const s=B("span","ga-angle-error","Use 0° to 360°.");we(s,"role","alert"),s.hidden=!0,o.onfocus=()=>{t=v[e],o.select()},o.oninput=()=>{s.hidden=o.validity.valid,o.validity.valid&&r(o.valueAsNumber)},o.onchange=()=>{o.validity.valid&&r(o.valueAsNumber)},o.onblur=()=>{o.validity.valid||(o.value=String(t),r(t)),s.hidden=!0};const i=(c,u)=>{c.preventDefault(),r(Zy(v[e],u*(c.shiftKey?10:1)))};o.onkeydown=c=>{if(o.validity.valid&&(c.key==="ArrowUp"||c.key==="ArrowDown"))return i(c,c.key==="ArrowUp"?1:-1);if(!(c.key!=="Enter"&&c.key!=="Escape")){if(c.preventDefault(),c.stopPropagation(),c.key==="Escape")o.value=String(t),r(t);else if(!o.validity.valid){s.hidden=!1;return}o.blur()}};const a=gy(e,n,0,360,"any",c=>{a.value=String(Math.round(c)),Gt(a),r(a.valueAsNumber)});return a.onkeydown=c=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[c.key];u&&i(c,u)},Ze("ga-setting",Se(B("span","ga-label",n),B("label","ga-degrees",o,"°")),s,a)}function xa(){const e=sn==="camera";lt.hidden=!sn;for(const t of["layers","camera"])we(rn(t),"aria-expanded",sn===t);if(lt.replaceChildren(),!sn)return;if(lt.classList.toggle("ga-camera",e),lt.append(Se(Oe(e?"Projection":"Layers"),Fe("",()=>Fr(sn),"gs-action gs-plain","close","Close"))),e){lt.append(Me(xt[en()][1]),ri("theta","θ · Tilt angle"),ri("phi","φ · Azimuthal angle"),ri("roll","ψ · Roll angle"),yy("scale","Zoom",.6,1.4,.05,"×"),Ii("signpost","Show signpost")),lt.append(Fe("Reset view",()=>{Object.assign(v,Ki(en())),ht()},"ga-soft","rewind"));return}const n=zt()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","field","start","tracker"],["ne","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=Ze("gs-layers");for(const o of t){const s=wt(o),[,i]=wo[o],a=on(Fe(zt()&&o==="trace"?"Strategies":Tr(o),()=>ka(o),""),s),c=B("span","gs-sign");o==="ne"||o==="rest"?c.append(Kl(o)):(c.style.color=o==="grid"&&v.styles.grid.ink==="mesh"?"var(--quiet)":ga(o),c.append(Dt(i))),a.prepend(c),a.append(Dt(s?"eye":"off")),a.dataset.layer=o,r.append(a)}lt.append(r)}}function lr(){return ze==="export"&&v.exportTab==="Movie"}function So(){const e=rn("play");e.replaceChildren(Dt(Dn?"pause":"play")),He(e,Dn?"Pause trajectory":"Play trajectory");const n=rn("speed");n.textContent=v.speed+"×",He(n,"Playback speed, "+v.speed+"×"),on(rn("loop"),v.loop);const t=Ye('[data-var="time"]');t.max=String(kt()),t.step=Je()?"1":".01",Ye(".gs-end").textContent=String(kt()),Ye(".gs-time i").textContent=Je()?"n":"t";for(const r of[e,rn("rewind"),t,rn("speed"),rn("loop")])r.disabled=!H.active}function Pt(){const e=Je()?Math.round(v.time):v.time,n=Ye('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),Gt(n),Ye('[data-read="time"]').textContent=Je()?String(e):e.toFixed(2),ye?.playMarker(),ze==="export"&&v.exportTab==="Data"&&v.data==="Experiment"&&!Dn&&!vn){const r=ds.querySelector("textarea");r&&(r.value=Bo(v,H))}(Ar()||no||Ft||ft)&&ef();const t=Ye(".ga-live");if(!t.hidden){const r=ry(H);t.replaceChildren(...bn().map((o,s)=>vi(B("span"),(v.axes[s]||o)+" = "+r[s].toFixed(v.precision))))}}function Vn(){Je()&&(v.time=Math.round(v.time)),Dn=!1,oo=0,so&&cancelAnimationFrame(so),so=0,So()}function nf(e){if(!Dn)return;const n=oo?Math.min(.1,(e-oo)/1e3):0;oo=e;const t=lr()?kt()/v.seconds:v.speed*(Je()?6:1);v.time+=n*t,v.time>=kt()&&(v.loop?v.time%=kt():(v.time=kt(),Vn(),dn(),lr()&&mt())),Pt(),Dn&&(so=requestAnimationFrame(nf))}function tf(){H.active&&(Dn?Vn():(v.time>=kt()&&(v.time=0),Dn=!0,oo=0,so=requestAnimationFrame(nf)),So(),Pt(),dn())}function Lr(){const e=H.active;Ei(),e!==H.active&&(H.active?So():Vn()),ji.style.setProperty("--trace",ga("trace"));const n=lr()||Ar()&&!or();Ye(".gs-main").classList.toggle("ga-paper-grid",n),sr.style.setProperty("--ratio",String(v.width/v.height)),sr.classList.toggle("ga-flat",v.background==="Ivory"),sr.classList.toggle("ga-transparent",v.background==="Transparent");const t=Ye(".ga-warning");t.textContent=ay(v,H,lr()),H.timedOut&&t.append(" ",We("Run anyway",()=>{Ei(!0),ht()},void 0,"Run without a time limit. The tab may be unresponsive until the calculation finishes.")),t.hidden=!t.textContent,Ye(".ga-live").hidden=!v.live||!H.active,wa(),Pt()}function ht(e=!0){v.time=Ce(v.time,0,kt()),Je()&&(v.time=Math.round(v.time)),ya()||zt()?(rn("camera").hidden=!0,sn==="camera"&&(sn="")):rn("camera").hidden=!1,ji.classList.toggle("is-focus",at);const n=ze==="export"?"export":v.mode;for(const t of["explore","experiment","figure","export"])on(rn(t),n===t);for(const t of["phase","history"])on(rn(t),v.view===t);on(rn("grid"),wt("grid")),on(rn("focus"),at),rn("focus").replaceChildren(Dt(at?"contract":"focus")),He(rn("focus"),at?"Show inspector":"Focus on plot"),rn("focus").dataset.tooltip=rn("focus").getAttribute("aria-label"),Ei(),H.active||Vn(),mt(),xa(),So(),Lr(),e&&dn()}const Cy={save:Xl,load:()=>Ho.click(),explore:()=>Ct(v.explore),experiment:()=>Ct("Animation"),figure:()=>Ct(v.figure),export:()=>{ze!=="export"&&(v.exportTab="Plot"),Lt("export")},phase:()=>{sn="",rr("view","phase")},history:()=>{sn="",rr("view","history")},layers:()=>Fr("layers"),camera:()=>Fr("camera"),grid:()=>ka("grid"),focus:()=>{at=!at,sn="",ht()},play:tf,rewind:()=>{Os(),Pt(),lr()&&mt(),dn()},loop:()=>rr("loop",!v.loop),speed:()=>{const e=[.25,.5,1,2,4,8];rr("speed",e[(e.indexOf(v.speed)+1)%e.length])}};for(const[e,n]of Object.entries(Cy)){const t=rn(e);t.classList.add("cursor-interaction"),t.onclick=n}const Bc=Ye('[data-var="time"]');Bc.oninput=()=>{Vn(),v.time=Bc.valueAsNumber,Pt(),lr()&&mt(),dn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(sn){const n=sn;Fr(n),rn(n).focus()}else at?(at=!1,ht()):ze&&Lt(ze)});hf.addEventListener("pointerdown",e=>{sn&&e.target instanceof Element&&!lt.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(sn="",xa())});function _a(e){if(e.currentTarget===Sn||ye?.cameraFrame)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(ve.getScreenCTM().inverse());return[n.x,n.y]}function rf([e,n,t]){v.theta=fe(e,3)%360,v.phi=fe(n,3)%360,v.roll=fe(t,3)%360,Lr(),sf()}function of(e){if(!vn||!ye||vn.id!==e.pointerId||vn.source!==e.currentTarget)return;const[n,t]=_a(e);if(zt())v.time=Ce((n-ye.left)/ye.span)*kt(),Je()&&(v.time=Math.round(v.time)),Pt();else if(ye.triangle){const r=pt(en()).safe(ye.fromTriangle(n,t));qc(r)}else ye.planar?qc([fe(Ce((n-ye.left)/ye.span),3),fe(Ce(1-(t-ye.yt)/ye.rise),3)]):rf(vn.rotate(n-vn.x,t-vn.y))}ve.addEventListener("pointerdown",e=>{if(e.button!==0||!ye||vn)return;const[n,t]=_a(e);ye.planar&&(n<ye.left-6||n>ye.left+ye.span+6||t<ye.yt-6||t>ye.yt+ye.rise+6)||ye.triangle&&ye.fromTriangle(n,t).some(r=>r<-.03)||(ve.setPointerCapture(e.pointerId),e.preventDefault(),Vn(),vn={x:n,y:t,id:e.pointerId,source:ve,rotate:ye.cameraFrame&&_g(ye.cameraFrame,ye.zoom)},ye.planar&&of(e))});let $i=!1;function sf(){if(sn==="camera")for(const e of["theta","phi","roll"]){const n=lt.querySelector('[data-key="'+e+'"]'),t=lt.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(v[e]),Gt(n)),t&&t.valueAsNumber!==v[e]&&(t.value=String(v[e]))}}Sn.addEventListener("pointerdown",e=>{if(e.button!==0||!e.isPrimary||vn||!ye?.cameraFrame)return;const[n,t]=_a(e),r=oa(ye.cameraFrame.cam,.9);$i=!1,Sn.setPointerCapture(e.pointerId),e.preventDefault(),Vn(),vn={x:n,y:t,source:Sn,id:e.pointerId,rotate:(o,s)=>(Math.hypot(o,s)>2&&($i=!0),r(o,s))}});Sn.onclick=e=>{(!e.detail||!$i)&&Fr("camera")};Sn.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!n||!ye?.cameraFrame)return;e.preventDefault();const t=oa(ye.cameraFrame.cam,e.shiftKey?10:1);rf(t(n[0],n[1])),dn()};for(const e of[ve,Sn]){e.addEventListener("pointermove",n=>{n instanceof PointerEvent&&of(n)});for(const n of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(n,t=>{!(t instanceof PointerEvent)||!vn||vn.id!==t.pointerId||vn.source!==e||(vn=null,ze==="export"&&(mt(),Ar()&&ef()),dn())})}ji.style.setProperty("--accent",Bu);try{await gf()}catch{vo(new Error("Could not load Gentium. The plot is using a fallback font."))}ht(!1);let Jc=0;new ResizeObserver(()=>{cancelAnimationFrame(Jc),Jc=requestAnimationFrame(()=>{const{width:e,height:n}=ve.getBoundingClientRect();e===ye?.W&&n===ye.H||(wa(),Pt())})}).observe(sr);
