import{s as ke,n as af,a as Dt,c as Ce,r as le,g as Oi,b as ve,x as mn,e as B,d as xe,f as Pn,h as be,$ as We,i as Ke,j as Lo,k as Fe,l as bt,p as Za,m as cf,o as an,q as Me,t as tt,u as Ut,v as Ze,w as us,y as ze,z as ne,A as Pe,B as Ft,C as nn,D as dn,E as pt,F as Ls,G as sn,H as Ei,I as uf,J as lt,K as lf,L as ar,M as ls,N as Rs,O as Uc,P as ff,Q as pf,R as df,S as mf,T as Oo}from"./figures-BtUWs031.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function ti(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function Ca(e,n="|"){return e.map(t=>Vc(t)).join(n)}function ri(e,n){return typeof n=="bigint"?n.toString():n}class hf{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function fs(e){return new hf(e)}function gf(e){return e==null}function Ii(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function yf(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function Jt(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function $i(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function Mt(e){return $i(e._zod.def)??e._zod.def.shape}function qc(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return Jt(this,n,r),r},enumerable:!0,configurable:!0})}function Gc(e,n,t){n in e?Jt(e,n,t):e[n]=t}function fr(e,n,t,r){const o=Mt(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?qc(e,s,()=>{const c=n._zod.def.shape[s];return r?r(c,s):c}):Gc(e,s,r?r(i.value,s):i.value))}}function bf(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?qc(e,t,()=>n[t]):Gc(e,t,r.value))}}function Ln(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function vf(e){return JSON.stringify(e)}function wf(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Bc="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function io(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const kf=fs(()=>{if(at.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function ao(e){if(io(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(io(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Jc(e){return ao(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const xf=new Set(["string","number","symbol"]);function Or(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Vt(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function X(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function Vc(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function _f(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const Kc={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},zf={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function Mf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return fr(s,e,ps(e,n)),Vt(e,Ln(t,{shape:s,checks:[]}))}function ps(e,n){const t=Mt(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function Sf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(ps(e,n)),i={};return fr(i,e,Reflect.ownKeys(Mt(e)).filter(c=>!s.has(c))),Vt(e,Ln(t,{shape:i,checks:[]}))}function Pf(e,n){if(!ao(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=Mt(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Vt(e,Ln(e._zod.def,{shape:Wc(e,n)}))}function Wc(e,n){const t={};return fr(t,e,Reflect.ownKeys(Mt(e))),bf(t,n),t}function Of(e,n){if(!ao(n))throw new Error("Invalid input to safeExtend: expected a plain object");return Vt(e,Ln(e._zod.def,{shape:Wc(e,n)}))}function Ef(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};fr(t,e,Reflect.ownKeys(Mt(e))),fr(t,n,Reflect.ownKeys(Mt(n)));const r=Ln(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return Vt(e,r)}function La(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const c=t?new Set(ps(n,t)):void 0,a={};return fr(a,n,Reflect.ownKeys(Mt(n)),e&&((u,l)=>c&&!c.has(l)?u:new e({type:"optional",innerType:u}))),Vt(n,Ln(n._zod.def,{shape:a,checks:[]}))}function If(e,n,t){const r=t?new Set(ps(n,t)):void 0,o={};return fr(o,n,Reflect.ownKeys(Mt(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),Vt(n,Ln(n._zod.def,{shape:o}))}function rt(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function $f(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function ds(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function Br(e){return typeof e=="string"?e:e?.message}function Ra(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function oi(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function Fr(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:Br(e.inst?._zod.def?.error?.(e))??Br(s?.(e))??Br(n?.error?.(e))??Br(t.customError?.(e))??Br(t.localeError?.(e))??"Invalid input",c={};for(const a of Object.keys(e))a==="inst"||a==="schema"||a==="continue"||a==="input"||a==="__proto__"||(c[a]=e[a]);return c.path??(c.path=[]),c.message=i,n?.reportInput&&(c.input=e.input),c}const Nf=/[\uD800-\uDBFF]/;function Ni(e){const n=e.length;if(!Nf.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function ji(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function jf(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function co(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function Tf(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):Af(e,t,r.value)}}function qt(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function Hc(e,n,t){return qt(e,n,t,!1)}function Yc(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return qt(this,t,r(this))},set(o){qt(this,t,o)}})}return n}function Af(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:qt(this,n,t.bind(this))},set(r){qt(this,n,r)}})}function Ff(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let Ds,jt=!1;const Zf={configurable:!0,get(){jt=!0}};function Ee(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&Ds!==e._zod){Ds=void 0;return}Ds=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,Zf);const o=jt;jt=!1;try{const s=t(this);return jt?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),jt=jt||o,s}catch(s){throw delete this[n],jt=jt||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function Cf(e,n,t,r){const o=Ff(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const Lf="~constantCatch";function Rf(e){const n=()=>e;return n[Lf]=!0,n}var Da;const Us={value:void 0,enumerable:!1};let Ua="captureStackTrace"in Error?Error:null;function Df(e){const n=Ua;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return Ua=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function $(e,n,t,r){const o={};function s(f){this.def=f,this.constr=p,this.traits=new Set}s.prototype=o;const i=t,c=i&&new WeakSet;function a(f,d){if(f._zod){if(f._zod.traits.has(e))return}else{Us.value=new s(d);try{Object.defineProperty(f,"_zod",Us)}finally{Us.value=void 0}}if(f._zod.traits.add(e),n(f,d),c){const h=Object.getPrototypeOf(f),y=f._zod.constr.prototype;let g=h;for(;g&&g!==y;)g=Object.getPrototypeOf(g);const b=g??h;c.has(b)||(c.add(b),Tf(b,i))}const m=p.prototype;for(const h in m)Object.prototype.hasOwnProperty.call(m,h)&&(h in f||(f[h]=m[h].bind(f)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function p(f){const d=r?.Parent?Df(l):this;a(d,f);const m=d._zod.deferred;if(m){for(const y of m)y();d._zod.deferred=void 0}const h=globalThis.__zod_globalConfig?.postProcessor;return h&&h(d),d}return Object.defineProperty(p,"init",{value:a}),Object.defineProperty(p,Symbol.hasInstance,{value:f=>r?.Parent&&f instanceof r.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(p,"name",{value:e}),p}class cr extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Xc extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(Da=globalThis).__zod_globalConfig??(Da.__zod_globalConfig={});const at=globalThis.__zod_globalConfig;function Kt(e){return e&&Object.assign(at,e),at}function Uf(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,ri,2)),e.message}function qf(e){this._zod.message=e}const Gf={get:Uf,set:qf,enumerable:!0,configurable:!0},qs={value:void 0,enumerable:!1},qa=new WeakSet([Object.prototype,Error.prototype]),Bf=(e,n)=>{e.name="$ZodError",qs.value=n,Object.defineProperty(e,"issues",qs),qs.value=void 0,Object.defineProperty(e,"message",Gf);const t=Object.getPrototypeOf(e);qa.has(t)||(qa.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},Jf=$("$ZodError",Bf);function Vf(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function Kf(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?Vf(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function Wf(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(c=>r({issues:c},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const c=[...s,...i.path];if(c.length===0)t._errors.push(n(i));else{let a=t,u=0;for(;u<c.length;){const l=c[u],p=u===c.length-1;if(l==="_errors"){p&&a._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(a,l)||Object.defineProperty(a,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const f=a[l];p&&f._errors.push(n(i)),a=f,u++}}}};return r(e),t}function ms(e,n){return{callee:n?.callee??e,Err:n?.Err}}const Ti=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},c=t._zod.run({value:r,issues:[]},i);if(c instanceof Promise)throw new cr;if(c.issues.length){const a=new(s?.Err??e)(c.issues.map(u=>Fr(u,i,Kt())));throw Bc(a,s?.callee??n),a}return c.value};return n},Ai=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let c=t._zod.run({value:r,issues:[]},i);if(c instanceof Promise&&(c=await c),c.issues.length){const a=new(s?.Err??e)(c.issues.map(u=>Fr(u,i,Kt())));throw Bc(a,s?.callee??n),a}return c.value};return n},Fi=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new cr;return s.issues.length?Qc(e,s.issues,o):{success:!0,data:s.value}};function Qc(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>Fr(o,t,Kt()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const Zi=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?Qc(e,s.issues,o):{success:!0,data:s.value}},Hf=Symbol.for("zod.compile.invalid"),Yf=Symbol.for("zod.compile.fallback"),Xf=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==Hf)return!0;if(r.definite===!0&&t===void 0)return!1}return Qf(e,n,t)});function Qf(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[Yf]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new cr;return s.issues.length===0}const ep=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},np=e=>{const n=Ti(e),t=(r,o,s,i)=>{const c=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,c,ms(t,i))};return t},tp=e=>{const n=Ti(e),t=(r,o,s,i)=>n(r,o,s,ms(t,i));return t},rp=e=>{const n=Ai(e),t=async(r,o,s,i)=>{const c=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,c,ms(t,i))};return t},op=e=>{const n=Ai(e),t=async(r,o,s,i)=>await n(r,o,s,ms(t,i));return t},sp=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Fi(e)(n,t,o)},ip=e=>(n,t,r)=>Fi(e)(n,t,r),ap=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Zi(e)(n,t,o)},cp=e=>async(n,t,r)=>Zi(e)(n,t,r),up=/^[cC][0-9a-z]{6,}$/,lp=/^[0-9a-z]+$/,fp=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,pp=/^[0-9a-vA-V]{20}$/,dp=/^[A-Za-z0-9]{27}$/,mp=/^[a-zA-Z0-9_-]{21}$/;function hp(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const gp=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,yp=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Ga=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,bp=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,vp="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function wp(){return new RegExp(vp,"u")}const kp=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,xp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,_p=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,zp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Mp=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Sp=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Pp=/^https?$/,Op=/^\+[1-9]\d{6,14}$/,eu="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function Ep(e){return new RegExp(`^${e}$`)}const Ip=Ep(eu);function si(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function $p(e){return new RegExp(`^${si(e)}$`)}function Np(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${si({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${si({precision:e.precision})}`:t;return new RegExp(`^${eu}T(?:${r})$`)}const jp=/^[\s\S]{0,}$/,Tp=/^-?\d+(?:\.\d+)?$/,Ap=/^(?:true|false)$/i,Fp=/^[^A-Z]*$/,Zp=/^[^a-z]*$/,jn=$("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),Ci=e=>{const n=e.value;return!gf(n)&&n.length!==void 0},Ko={number:"number",bigint:"bigint",object:"date"},nu=$("$ZodCheckLessThan",(e,n)=>{jn.init(e,n);const t=Ko[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:Ko[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),tu=$("$ZodCheckGreaterThan",(e,n)=>{jn.init(e,n);const t=Ko[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:Ko[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Cp=$("$ZodCheckMultipleOf",(e,n)=>{jn.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):yf(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),Lp=$("$ZodCheckNumberFormat",(e,n)=>{jn.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=Kc[n.format];e._zod.check=i=>{const c=i.value;if(t){if(!Number.isInteger(c)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:c,inst:e});return}if(!Number.isSafeInteger(c)){c>0?i.issues.push({input:c,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:c,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}c<o&&i.issues.push({origin:"number",input:c,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),c>s&&i.issues.push({origin:"number",input:c,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),Rp=$("$ZodCheckMaxLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=Ci),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?Ni(o):s)<=n.maximum)return;const c=ji(o);r.issues.push({origin:c,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Dp=$("$ZodCheckMinLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=Ci),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?Ni(o):s)>=n.minimum)return;const c=ji(o);r.issues.push({origin:c,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Up=$("$ZodCheckLengthEquals",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=Ci),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?Ni(o):s;if(i===n.length)return;const c=ji(o),a=i>n.length;r.issues.push({origin:c,...a?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),hs=$("$ZodCheckStringFormat",(e,n)=>{var t,r;jn.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),qp=$("$ZodCheckRegex",(e,n)=>{hs.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),Gp=$("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=Fp),hs.init(e,n)}),Bp=$("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=Zp),hs.init(e,n)}),Jp=$("$ZodCheckIncludes",(e,n)=>{jn.init(e,n);const t=Or(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),Vp=$("$ZodCheckStartsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`^${Or(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),Kp=$("$ZodCheckEndsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`.*${Or(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),Wp=$("$ZodCheckOverwrite",(e,n)=>{jn.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class Hp{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const Yp={major:4,minor:6,patch:7},Re=$("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=Yp;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(c,a,u)=>{if(c.memo)return c;let l=rt(c),p;for(const f of a){if(f._zod.def.when){if($f(c)||!f._zod.def.when(c))continue}else if(l)continue;const d=c.issues.length,m=f._zod.check(c);if(m instanceof Promise&&u?.async===!1)throw new cr;if(p||m instanceof Promise)p=(p??Promise.resolve()).then(async()=>{await m,c.issues.length!==d&&(oi(c.issues,d,e),l||(l=rt(c,d)))});else{if(c.issues.length===d)continue;oi(c.issues,d,e),l||(l=rt(c,d))}}return p?p.then(()=>c):c},i=(c,a,u)=>{if(rt(c))return c.aborted=!0,c;const l=s(a,o,u);if(l instanceof Promise){if(u.async===!1)throw new cr;return l.then(p=>e._zod.parse(p,u))}return e._zod.parse(l,u)};e._zod.run=(c,a)=>{if(a.skipChecks)return e._zod.parse(c,a);if(a.direction==="backward"){const l=e._zod.parse({value:c.value,issues:[]},{...a,skipChecks:!0});return l instanceof Promise?l.then(p=>i(p,c,a)):i(l,c,a)}const u=e._zod.parse(c,a);if(u instanceof Promise){if(a.async===!1)throw new cr;return u.then(l=>s(l,o,a))}return s(u,o,a)}}},{get"~standard"(){return Hc(this,"~standard",ou(this))},set"~standard"(e){qt(this,"~standard",e)}}),ru=(e,n)=>e.issues.length?{issues:e.issues.map(t=>Fr(t,n,Kt()))}:{value:e.value};async function Xp(e,n){const t={async:!0};return ru(await e._zod.run({value:n,issues:[]},t),t)}function ou(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return ru(r,t)}catch{}return Xp(e,n)},vendor:"zod",version:1}}const Li=$("$ZodString",(e,n)=>{Re.init(e,n),e._zod.pattern=n.pattern??jp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),De=$("$ZodStringFormat",(e,n)=>{hs.init(e,n),Li.init(e,n)}),Qp=$("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=yp),De.init(e,n)}),ed=$("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=Ga(r))}else n.pattern??(n.pattern=Ga());De.init(e,n)}),nd=$("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=bp),De.init(e,n)}),su=1,Wo=2;function iu(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function td(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?iu(e)||Wo:rd(e,n)}function rd(e,n){if(!n.normalize&&n.protocol?.source===Pp.source&&!/^https?:\/\//i.test(e))return su;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??Wo}return new URL(e)}catch{return Wo}}const od=/[\t\n\r]/g;function Ba(e){return e.replace(od,"")}function sd(e,n){return n.lastIndex=0,n.test(e.hostname)}function id(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const ad=$("$ZodURL",(e,n)=>{De.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=td(r,n);if(o===su){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===Wo){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=Ba(r);return}n.hostname&&!sd(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!id(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:Ba(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),cd=$("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=wp()),De.init(e,n)}),ud=$("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?mp:hp(n.length)),De.init(e,n)}),ld=$("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=up),De.init(e,n)}),fd=$("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=lp),De.init(e,n)}),pd=$("$ZodULID",(e,n)=>{n.pattern??(n.pattern=fp),De.init(e,n)}),dd=$("$ZodXID",(e,n)=>{n.pattern??(n.pattern=pp),De.init(e,n)}),md=$("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=dp),De.init(e,n)}),hd=$("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=Np(n)),De.init(e,n)}),gd=$("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=Ip),De.init(e,n)}),yd=$("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=$p(n)),De.init(e,n)}),bd=$("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=gp),De.init(e,n)}),vd=$("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=kp),De.init(e,n)}),wd=/^[0-9a-fA-F:.]+$/;function au(e){return wd.test(e)?iu(`http://[${e}]`):!1}const kd=$("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=xp),De.init(e,n),e._zod.check=t=>{au(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),xd=$("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=_p),De.init(e,n)});function _d(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:au(t)}const zd=$("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=zp),De.init(e,n),e._zod.check=t=>{_d(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function cu(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const uu=/^[0-9a-zA-Z+/]*={0,2}$/,Md=$("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=uu),De.init(e,n),e._zod.check=t=>{cu(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),Ri=/^[A-Za-z0-9_-]*$/;function Sd(e){if(!Ri.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return cu(t)}const Pd=$("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=Ri),De.init(e,n),e._zod.check=t=>{Sd(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),Od=$("$ZodE164",(e,n)=>{n.pattern??(n.pattern=Op),De.init(e,n)});function Ed(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const Id=$("$ZodJWT",(e,n)=>{De.init(e,n),e._zod.check=t=>{Ed(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),lu=$("$ZodNumber",(e,n)=>{Re.init(e,n),e._zod.pattern=Tp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),$d=$("$ZodNumberFormat",(e,n)=>{Lp.init(e,n),lu.init(e,n)}),Nd=$("$ZodBoolean",(e,n)=>{Re.init(e,n),e._zod.pattern=Ap,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),jd=$("$ZodUnknown",(e,n)=>{Re.init(e,n),e._zod.parse=t=>t}),Td=$("$ZodNever",(e,n)=>{Re.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function Ad(e,n){const t=Ra(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const c=n(s.value);if(c>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[a,u]of Ra(e._zod.def.checks))if(c>a&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,oi(s.issues,l,e),s}}return o(s,i)}}const Fd=e=>Array.isArray(e)?e.length:-1;function Ja(e,n,t){e.issues.length&&n.issues.push(...ds(t,e.issues)),n.value[t]=e.value}const Zd=$("$ZodArray",(e,n)=>{Re.init(e,n);const t=at.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],c=o?.abortEarly;for(let a=0;a<s.length;a++){const u=s[a],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(p=>Ja(p,r,a)));else if(Ja(l,r,a),c&&l.issues.length!==0&&rt(l))break}return i.length?Promise.all(i).then(()=>r):r},Ad(e,Fd)});function Ho(e,n,t,r,o,s){const i=t in r,c=s==="optional";if(!(!i&&c&&o==="optional")){if(e.issues.length){if(o!==void 0&&c&&!i)return;n.issues.push(...ds(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!c)&&(n.value[t]=void 0):n.value[t]=e.value}}const Cd=[];function fu(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:Cd,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=_f(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function pu(e,n,t,r,o,s,i){const c=[],a=o.keySet,u=o.catchall._zod,l=u.def.type,p=u.optin,f=u.optout;let d=0;for(const m in n){if(i&&t.issues.length!==d){if(rt(t,d))break;d=t.issues.length}if(a.has(m))continue;if(m==="__proto__"){l==="never"&&c.push(m);continue}if(l==="never"){c.push(m);continue}const h=u.run({value:n[m],issues:[]},r);h instanceof Promise?e.push(h.then(y=>Ho(y,t,m,n,p,f))):Ho(h,t,m,n,p,f)}return c.length&&t.issues.push({code:"unrecognized_keys",keys:c,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const Ld=$("$ZodObject",(e,n)=>{Re.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=fs(()=>fu(n));Ee(e,"propValues",u=>{const l=u.def.shape,p={};for(const f in l){const d=l[f]._zod;if(d.values){Object.prototype.hasOwnProperty.call(p,f)||Jt(p,f,new Set);for(const m of d.values)p[f].add(m);d.optin!==void 0&&p[f].add(void 0)}}return p});const s=io,i=n.catchall;let c;const a=at.memoizer;a?.attach(e),e._zod.parse=(u,l)=>{c??(c=o.value);const p=u.value;if(!s(p))return u.issues.push({expected:"object",code:"invalid_type",input:p,inst:e}),u;u.value=a?a.alloc(e,u,{},l):{};const f=[],d=c.shape,m=l?.abortEarly;let h=u.issues.length;for(const y of c.allKeys){if(m&&u.issues.length!==h){if(rt(u,h))break;h=u.issues.length}if(y==="__proto__")continue;const g=d[y],b=g._zod.optin,w=g._zod.optout,_=g._zod.run({value:p[y],issues:[]},l);_ instanceof Promise?f.push(_.then(S=>Ho(S,u,y,p,b,w))):Ho(_,u,y,p,b,w)}return i?pu(f,p,u,l,o.value,e,m===!0):f.length?Promise.all(f).then(()=>u):u}}),Rd=$("$ZodObjectJIT",(e,n)=>{Ld.init(e,n);const t=e._zod.parse,r=fs(()=>fu(n)),o=at.memoizer,s=d=>{const m=r.value,h=m.symbolKeys,y=new Hp(["payload","ctx"],{shape:d,inst:e,memo:o,syms:h}),g=S=>`shape[${S}]._zod.run({ value: input[${S}], issues: [] }, ctx)`,b=(S,z)=>`
          let ${S}_ab = false;
          for (let i = 0; i < ${S}.issues.length; i++) {
            const iss = ${S}.issues[i];
            iss.path = iss.path ? [${z}, ...iss.path] : [${z}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${S}_ab = true;
          }
          if (${S}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;y.write("const input = payload.value;");const w=Object.create(null);let _=0;for(const S of m.allKeys)w[S]=`key_${_++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const S of m.allKeys){if(S==="__proto__")continue;const z=w[S],x=typeof S=="symbol"?`syms[${h.indexOf(S)}]`:vf(S),k=`${x} in input`,P=d[S],E=P?._zod?.optin,j=E!==void 0,I=P?._zod?.optout==="optional";if(y.write(`const ${z} = ${g(x)};`),j&&I){const T=E==="optional"?`${z}_present`:`${z}.value !== undefined || ${z}_present`;y.write(`
        const ${z}_present = ${k};
        if (!${z}.issues.length || ${z}_present) {
          if (${z}.issues.length) {${b(z,x)}
          }

          if (${T}) {
            newResult[${x}] = ${z}.value;
          }
        }

      `)}else j?(y.write(`
        if (${z}.issues.length) {${b(z,x)}
        }
      `),E==="defaulted"?y.write(`newResult[${x}] = ${z}.value;`):y.write(`
        if (${z}.value !== undefined || ${k}) {
          newResult[${x}] = ${z}.value;
        }
      `)):y.write(`
        const ${z}_present = ${k};
        if (${z}.issues.length) {${b(z,x)}
        }
        if (!${z}_present && !${z}.issues.length) {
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

        if (${z}_present) {
          newResult[${x}] = ${z}.value;
        }

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const c=io,a=!at.jitless,l=a&&kf.value,p=n.catchall;let f;e._zod.parse=(d,m)=>{f??(f=r.value);const h=d.value;return c(h)?a&&l&&m?.async===!1&&m.jitless!==!0?(i||(i=s(n.shape)),d=i(d,m),p?pu([],h,d,m,f,e,m?.abortEarly===!0):d):t(d,m):(d.issues.push({expected:"object",code:"invalid_type",input:h,inst:e}),d)}});function Va(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!rt(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>Fr(i,r,Kt())))}),n)}const du=$("$ZodUnion",(e,n)=>{Re.init(e,n),Ee(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),Ee(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),Ee(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),Ee(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>Ii(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const c of n.options){const a=c._zod.run({value:r.value,issues:[]},o);if(a instanceof Promise)i.push(a),s=!0;else{if(a.issues.length===0)return a;i.push(a)}}return s?Promise.all(i).then(c=>Va(c,r,e,o)):Va(i,r,e,o)}});function Dd(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const Ud=$("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,du.init(e,n);const t=e._zod.parse;Ee(e,"propValues",o=>{const s={};let i=0;for(const c of o.def.options){const a=c._zod.propValues;if(!a||Object.keys(a).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(c)}"`);a[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(a)){Object.prototype.hasOwnProperty.call(s,u)||Jt(s,u,new Set);for(const p of l)s[u].add(p)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=$i(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=fs(()=>Dd(n));e._zod.parse=(o,s)=>{const i=o.value;if(!io(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const c=i?.[n.discriminator],a=r.value.get(c);return a&&(c!==void 0||s.direction!=="backward")?a._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),qd=$("$ZodIntersection",(e,n)=>{Re.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([a,u])=>Ka(t,a,u)):Ka(t,s,i)}});function ii(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(ao(e)&&ao(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=ii(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=ii(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function Ka(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let p;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),p=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const f=String(u.path[0]);s.has(f)||s.set(f,u),p=[f]}else return!1;for(const f of p)r.has(f)||r.set(f,{}),r.get(f)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const c=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(c.length){const u=o?c.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of c)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const a=ii(n.value,t.value);if(!a.valid){if(rt(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(a.mergeErrorPath)}`)}return e.value=a.data,e}const Gd=$("$ZodTuple",(e,n)=>{Re.init(e,n);const t=n.items,r=at.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const c=[],a=Wa(t,"optin"),u=Wa(t,"optout");if(!n.rest){if(i.length<a)return o.issues.push({code:"too_small",minimum:a,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),p=n.rest?s?.abortEarly:void 0;let f=!1;for(let d=0;d<t.length;d++){const m=t[d]._zod.run({value:i[d],issues:[]},s);m instanceof Promise?c.push(m.then(h=>{l[d]=h})):(l[d]=m,p&&!f&&m.issues.length&&(f=rt(m)))}if(n.rest&&!f){let d=t.length-1;const m=i.slice(t.length);let h=o.issues.length;for(const y of m){if(p&&o.issues.length!==h){if(rt(o,h))break;h=o.issues.length}d++;const g=n.rest._zod.run({value:y,issues:[]},s);g instanceof Promise?c.push(g.then(b=>Ha(b,o,d))):Ha(g,o,d)}}return c.length?Promise.all(c).then(()=>Ya(l,o,t,i,u)):Ya(l,o,t,i,u)}});function Wa(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function Ha(e,n,t){e.issues.length&&n.issues.push(...ds(t,e.issues)),n.value[t]=e.value}function Ya(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],c=s<r.length;if(!c&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!c&&s>=o){n.value.length=s;break}n.issues.push(...ds(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const Bd=$("$ZodEnum",(e,n)=>{Re.init(e,n);const t=ti(n.entries),r=new Set(t);e._zod.values=r,Ee(e,"pattern",o=>{const s=ti(o.def.entries).filter(i=>xf.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>Or(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),Jd=$("$ZodLiteral",(e,n)=>{Re.init(e,n);const t=new Set(n.values);e._zod.values=t,Ee(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?Or(s):s?Or(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),Vd=$("$ZodTransform",(e,n)=>{Re.init(e,n),e._zod.optin="optional",at.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Xc(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new cr;return t.value=o,t}});function Xa(e,n){return e.value=n.issues.length?void 0:n.value,e}const mu=$("$ZodOptional",(e,n)=>{Re.init(e,n),Ee(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",Ee(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),Ee(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Ii(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Xa(t,s)):Xa(t,o)}return n.innerType._zod.run(t,r)}}),Kd=$("$ZodExactOptional",(e,n)=>{mu.init(e,n),Ee(e,"values",t=>t.def.innerType._zod.values),Ee(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),Wd=$("$ZodNullable",(e,n)=>{Re.init(e,n),Ee(e,"optin",t=>t.def.innerType._zod.optin),Ee(e,"optout",t=>t.def.innerType._zod.optout),Ee(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Ii(r.source)}|null)$`):void 0}),Ee(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),Hd=$("$ZodDefault",(e,n)=>{Re.init(e,n),e._zod.optin="defaulted",Ee(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Qa(s,n)):Qa(o,n)}});function Qa(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const Yd=$("$ZodPrefault",(e,n)=>{Re.init(e,n),e._zod.optin="defaulted",Ee(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),Xd=$("$ZodNonOptional",(e,n)=>{Re.init(e,n),Ee(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>ec(s,e)):ec(o,e)}});function ec(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function nc(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>Fr(o,r,Kt()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const Qd=$("$ZodCatch",(e,n)=>{Re.init(e,n),Ee(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),Ee(e,"optout",t=>t.def.innerType._zod.optout),Ee(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>nc(t,s,n,r)):nc(t,o,n,r)}}),em=$("$ZodPipe",(e,n)=>{Re.init(e,n),Ee(e,"values",t=>t.def.in._zod.values),Ee(e,"optin",t=>t.def.in._zod.optin),Ee(e,"optout",t=>t.def.out._zod.optout),Ee(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>Eo(i,n.in,r)):Eo(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>Eo(s,n.out,r)):Eo(o,n.out,r)}});function Eo(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const nm=$("$ZodReadonly",(e,n)=>{Re.init(e,n),Ee(e,"propValues",t=>t.def.innerType._zod.propValues),Ee(e,"values",t=>t.def.innerType._zod.values),Ee(e,"optin",t=>t.def.innerType?._zod?.optin),Ee(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(tc):tc(o)}});function tc(e){return e.memo||(e.value=Object.freeze(e.value)),e}const tm=$("$ZodCustom",(e,n)=>{jn.init(e,n),Re.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>rc(s,t,r,e));rc(o,t,r,e)}});function rc(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(co(o))}}class rm extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const ai="~memo",oc=[];function hu(e){return e!==null&&typeof e=="object"}function Gs(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const gu=new WeakMap,Wr=0,Ro=1,no=2;function Do(e,n,t){const r=gu.get(e);if(r!==void 0)return r?no:Wr;if(n.has(e))return no;n.add(e);let o=Wr;const s=l=>{if(o!==no&&l?._zod){const p=Do(l,n);p>o&&(o=p)}},i=(l,p)=>{let f=Wr;for(const d of Reflect.ownKeys(l)){const m=Object.getOwnPropertyDescriptor(l,d);if(!m.enumerable)continue;const h=m.get?Ro:m.value?._zod?Do(m.value,n):Wr;h>f&&(f=h)}return f},c=l=>{l>o&&(o=l)},a=e._zod.def;switch(a.type){case"object":{const l=$i(a);c(l?i(l):Ro),s(a.catchall);break}case"array":s(a.element);break;case"tuple":for(const l of a.items)s(l);s(a.rest);break;case"record":case"map":s(a.keyType),s(a.valueType);break;case"set":s(a.valueType);break;case"union":for(const l of a.options)s(l);break;case"intersection":s(a.left),s(a.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(a.innerType);break;case"pipe":s(a.in),s(a.out);break;case"function":s(a.input),s(a.output);break;case"lazy":{const l=a._cachedInner??void 0;c(l?Do(l,n):Ro);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in a){const p=Object.getOwnPropertyDescriptor(a,l);if(!p||p.get)continue;const f=p.value;if(!(!f||typeof f!="object")){if(f._zod)s(f);else if(Array.isArray(f))for(const d of f)s(d)}}}return n.delete(e),om(e,o)}function om(e,n){return n!==Ro&&gu.set(e,n===no),n}function sm(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let Io;const $o=[],im={alloc(e,n,t){const r=Io;if(!r)return t;Io=void 0;const o={value:t,issues:null};return r.set(n.value,o),$o.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&cm(s,o.value))throw new rm;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,c=(a,u)=>{if(t===void 0){const g=Do(e,new Set);if(g===Wr)return e._zod.parse=i,e._zod.run===c&&(e._zod.run=i),i(a,u);g===no||r?t=!0:r=!0}const l=a.value;if(!hu(l))return i(a,u);let p=u[ai];p||(p={buckets:new WeakMap,backEdges:void 0},u[ai]=p);let f;o===u?f=s:(f=sm(p,e),o=u,s=f);const d=f.get(l);if(d)return a.value=d.value,d.issues?d.issues.length&&a.issues.push(...Gs(d.issues)):(a.memo=!0,p.backEdges??(p.backEdges=new WeakSet),p.backEdges.add(d.value)),a;Io=f;const m=$o.length,h=i(a,u);Io=void 0;const y=$o.length>m?$o.pop():void 0;return h instanceof Promise?h.then(g=>(y&&(y.issues=g.issues.length?Gs(g.issues):oc),g)):(y&&(y.issues=h.issues.length?Gs(h.issues):oc),h)};e._zod.parse=c,e._zod.run===i&&(e._zod.run=c)})}};function am(){return im}function cm(e,n){const t=e[ai]?.backEdges;return t!==void 0&&hu(n)&&t.has(n)}const um=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),c=jf(s.input),a=o(c,s.input);return`Invalid input: expected ${i}, received ${a}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Vc(s.values[0])}`:`Invalid option: expected one of ${Ca(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",c=n(s.origin);return c?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${c.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",c=n(s.origin);return c?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${c.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${Ca(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(c=>`'${c}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function lm(){return{localeError:um()}}var sc;class fm{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function pm(){return new fm}(sc=globalThis).__zod_globalRegistry??(sc.__zod_globalRegistry=pm());const Hr=globalThis.__zod_globalRegistry;function yu(e){return e.checks&&(e.checks=[...e.checks]),e}function dm(e,n){return new e(yu({type:"string",...X(n)}))}function mm(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...X(n)})}function hm(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...X(n)})}function gm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...X(n)})}function ym(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...X(n)})}function bm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...X(n)})}function vm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...X(n)})}function wm(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...X(n)})}function km(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...X(n)})}function xm(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...X(n)})}function _m(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...X(n)})}function zm(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...X(n)})}function Mm(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...X(n)})}function Sm(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...X(n)})}function Pm(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...X(n)})}function Om(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...X(n)})}function Em(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...X(n)})}function Im(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...X(n)})}function $m(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...X(n)})}function Nm(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...X(n)})}function jm(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...X(n)})}function Tm(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...X(n)})}function Am(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...X(n)})}function Fm(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...X(n)})}function Zm(e,n){return new e({type:"string",format:"date",check:"string_format",...X(n)})}function Cm(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...X(n)})}function Lm(e,n){return new e({type:"string",format:"duration",check:"string_format",...X(n)})}function Rm(e,n){return new e(yu({type:"number",checks:[],...X(n)}))}function Dm(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...X(n)})}function Um(e,n){return new e({type:"boolean",...X(n)})}function qm(e){return new e({type:"unknown"})}function Gm(e,n){return new e({type:"never",...X(n)})}function ic(e,n){return new nu({check:"less_than",...X(n),value:e,inclusive:!1})}function Bs(e,n){return new nu({check:"less_than",...X(n),value:e,inclusive:!0})}function ac(e,n){return new tu({check:"greater_than",...X(n),value:e,inclusive:!1})}function Js(e,n){return new tu({check:"greater_than",...X(n),value:e,inclusive:!0})}function cc(e,n){return new Cp({check:"multiple_of",...X(n),value:e})}function bu(e,n){return new Rp({check:"max_length",...X(n),maximum:e})}function Yo(e,n){return new Dp({check:"min_length",...X(n),minimum:e})}function vu(e,n){return new Up({check:"length_equals",...X(n),length:e})}function Bm(e,n){return new qp({check:"string_format",format:"regex",...X(n),pattern:e})}function Jm(e){return new Gp({check:"string_format",format:"lowercase",...X(e)})}function Vm(e){return new Bp({check:"string_format",format:"uppercase",...X(e)})}function Km(e,n){return new Jp({check:"string_format",format:"includes",...X(n),includes:e})}function Wm(e,n){return new Vp({check:"string_format",format:"starts_with",...X(n),prefix:e})}function Hm(e,n){return new Kp({check:"string_format",format:"ends_with",...X(n),suffix:e})}function Zr(e){return new Wp({check:"overwrite",tx:e})}function Ym(e){return Zr(n=>n.normalize(e))}function Xm(){return Zr(e=>e.trim())}function Qm(){return Zr(e=>e.toLowerCase())}function eh(){return Zr(e=>e.toUpperCase())}function nh(){return Zr(e=>wf(e))}function th(e,n,t){return new e({type:"array",element:n,...X(t)})}function rh(e,n,t){return new e({type:"custom",check:"custom",fn:n,...X(t)})}function oh(e,n){const t=sh(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(co(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(co(s))}},e(r.value,r)),n);return t}function sh(e,n){const t=new jn({check:"custom",...X(n)});return t._zod.check=e,t}function to(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&Jt(e,r,t[r]);return e}function wu(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??Hr,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function Gt(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function un(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const c=e._zod.toJSONSchema?.();if(c)i.schema=c;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const f=i.schema,d=n.processors[o.type];if(!d)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);d(e,n,f,l)}const p=e._zod.parent;p&&(i.ref||(i.ref=p),un(p,n,l),n.seen.get(p).isParent=!0)}const a=n.metadataRegistry.get(e);return a&&to(i.schema,a),n.io==="input"&&Sn(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function uc(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function ku(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const c=e.metadataRegistry.get(i[0])?.id;if(c){const a=r.get(c);if(a&&a!==i[0])throw new Error(`Duplicate schema id "${c}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(c,i[0])}}const o=i=>{const c=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const p=e.external.registry.get(i[0])?.id,f=e.external.uri??(m=>m);if(p)return{ref:f(p)};const d=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=d,{defId:d,ref:`${f("__shared")}#/${c}/${uc(d)}`}}const a="#",u=`${a}/${c}/`;if(i[1]===t&&!i[1].schema.id)return{ref:a};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+uc(l)}},s=i=>{if(i[1].schema.$ref)return;const c=i[1],{ref:a,defId:u}=o(i);c.def={...c.schema},u&&(c.defId=u);const l=c.schema;for(const p in l)delete l[p];l.$ref=a};if(e.cycles==="throw")for(const i of e.seen.entries()){const c=i[1];if(c.cycle)throw new Error(`Cycle detected: #/${c.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const c=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(c.cycle){s(i);continue}c.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function xu(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;xu(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const _u=new Set(["type","properties","required","additionalProperties"]),lc=["oneOf","anyOf"];function fc(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function ci(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!_u.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const c=[];for(const u of n){const l=u.properties?.[i]??fc(u);l!=null&&(c.some(p=>JSON.stringify(p)===JSON.stringify(l))||c.push(l))}const a=c.length===1?c[0]:ci(c)??{allOf:c};Jt(t,i,a)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const c=fc(i);c&&!s.some(a=>JSON.stringify(a)===JSON.stringify(c))&&s.push(c)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function ih(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of _u)if(o in e)return;const t=n.filter(o=>lc.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=ci(n);else{const o=t[0],s=lc.find(a=>Array.isArray(o[a]));if(Object.keys(o).length!==1)return;const i=n.filter(a=>a!==o),c=o[s].map(a=>ci([...i,a]));if(c.some(a=>!a))return;r={[s]:c}}r&&(delete e.allOf,to(e,r))}function zu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=c=>{const a=e.seen.get(c);if(a.ref===null)return;const u=a.def??a.schema,l={...u},p=a.ref;if(a.ref=null,p){r(p);const d=e.seen.get(p),m=d.schema;if(m.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(m)):to(u,m),to(u,l),c._zod.parent===p)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(m.$ref&&d.def)for(const y in u)y==="$ref"||y==="allOf"||y in d.def&&JSON.stringify(u[y])===JSON.stringify(d.def[y])&&delete u[y]}const f=c._zod.parent;if(f&&f!==p){r(f);const d=e.seen.get(f);if(d?.schema.$ref&&(u.$ref=d.schema.$ref,d.def))for(const m in u)m==="$ref"||m==="allOf"||m in d.def&&JSON.stringify(u[m])===JSON.stringify(d.def[m])&&delete u[m]}e.override({zodSchema:c,jsonSchema:u,path:a.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const c of[...e.seen.entries()].reverse())r(c[0]);if(e.target!=="openapi-3.0")for(const c of e.seen.entries())xu(c[1].def??c[1].schema);for(const c of e.deferred)c();if(e.intersections.length){const c=new Map;for(const a of e.seen.values())for(const u of[a.schema,a.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const p=c.get(l);p?p.push(u):c.set(l,[u])}for(const a of e.intersections)for(const u of c.get(a)??[])ih(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const c=e.external.registry.get(n)?.id;if(!c)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(c)}to(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const c of e.seen.entries()){const a=c[1];a.def&&a.defId&&(a.def.id===a.defId&&delete a.def.id,Jt(i,a.defId,a.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const c=JSON.parse(JSON.stringify(o));return Object.defineProperty(c,"~standard",{value:{...n["~standard"],jsonSchema:{input:Xo(n,"input",e.processors),output:Xo(n,"output",e.processors)}},enumerable:!1,writable:!1}),c}catch{throw new Error("Error converting schema to JSON.")}}function Sn(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return Sn(r.element,t);if(r.type==="set")return Sn(r.valueType,t);if(r.type==="lazy")return Sn(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return Sn(r.innerType,t);if(r.type==="intersection")return Sn(r.left,t)||Sn(r.right,t);if(r.type==="record"||r.type==="map")return Sn(r.keyType,t)||Sn(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:Sn(r.in,t)||Sn(r.out,t);if(r.type==="object"){for(const o in r.shape)if(Sn(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(Sn(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(Sn(o,t))return!0;return!!(r.rest&&Sn(r.rest,t))}return!1}const ah=(e,n={})=>t=>{const r=wu({...t,processors:n});return un(e,r),ku(r,e),zu(r,e)},Xo=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=wu({...o??{},target:s,io:n,processors:t});return un(e,i),ku(i,e),zu(i,e)},Er=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},Ir=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},pc=(e,n)=>{Er(e,"minimum",n),Ir(e,"maximum",n)},Mu=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},Su=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},Pu=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},Ou=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},dc=(e,n)=>Er(e,"minimum",n.minimum),mc=(e,n)=>Ir(e,"maximum",n.maximum),hc=e=>(n,t)=>{Ou(n,t.format);const[r,o]=e[t.format];Er(n,"minimum",r),Ir(n,"maximum",o)},ch={greater_than:(e,n)=>Er(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>Ir(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>Mu(e,n.value),number_format:hc(Kc),bigint_format:hc(zf),min_length:dc,max_length:mc,length_equals:(e,n)=>pc(e,n.length),min_size:dc,max_size:mc,size_equals:(e,n)=>pc(e,n.size),string_format:(e,n)=>{Ou(e,n.format),n.pattern&&Su(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>Pu(e,n.mime)};function ot(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)ch[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&Er(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&Er(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&Ir(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&Ir(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&Mu(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&Pu(n,o.mime);for(const s of o.patterns??[])Su(n,s);return n}const uh={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},lh=new Map([[uu,Mp],[Ri,Sp]]),fh=e=>lh.get(e)??e,ph=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:c,patterns:a,contentEncoding:u,laxFormat:l}=ot(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),c&&(o.format=uh[c]??c,o.format===""&&delete o.format,(c==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),a&&a.size>0){const p=[...a].map(fh);p.length===1?o.pattern=p[0].source:p.length>1&&(o.allOf=[...p.map(f=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:f.source}))])}},dh=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:c,exclusiveMaximum:a,exclusiveMinimum:u,isInt:l}=ot(e);o.type=l?"integer":"number";const p=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),f=typeof a=="number"&&a<=(i??Number.POSITIVE_INFINITY),d=n.target==="draft-04"||n.target==="openapi-3.0";if(p?d?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),f?d?(o.maximum=a,o.exclusiveMaximum=!0):o.exclusiveMaximum=a:typeof i=="number"&&(o.maximum=i),c){const m=new Set;for(const g of c)Number.isFinite(g)&&g!==0?m.add(Math.abs(g)):Gt(e,n,o,r,`A multipleOf divisor of ${g} cannot be represented in JSON Schema`);const[h,...y]=m;h!==void 0&&(o.multipleOf=h),y.length&&(o.allOf=[...o.allOf??[],...y.map(g=>({multipleOf:g}))])}},mh=(e,n,t,r)=>{t.type="boolean"},hh=(e,n,t,r)=>{t.not={}},gh=(e,n,t,r)=>{},yh=(e,n,t,r)=>{const o=e._zod.def,s=ti(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},bh=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(Gt(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(Gt(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},vh=(e,n,t,r)=>{Gt(e,n,t,r,"Custom types cannot be represented in JSON Schema")},wh=(e,n,t,r)=>{Gt(e,n,t,r,"Transforms cannot be represented in JSON Schema")},kh=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:c}=ot(e);typeof i=="number"&&(o.minItems=i),typeof c=="number"&&(o.maxItems=c),o.type="array",o.items=un(s.element,n,{...r,path:[...r.path,"items"]})};function Qo(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?Qo(n.out):n.type==="catch"?Qo(n.innerType):e._zod.optin}const xh=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&Gt(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)Jt(o.properties,u,un(i[u],n,{...r,path:[...r.path,"properties",u]}));const a=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?Qo(l)===void 0:l._zod.optout===void 0)&&a.push(u)}a.length>0&&(o.required=a),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=un(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},_h=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((c,a)=>un(c,n,{...r,path:[...r.path,s?"oneOf":"anyOf",a]}));s?t.oneOf=i:t.anyOf=i},zh=(e,n,t,r)=>{const o=e._zod.def,s=un(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=un(o.right,n,{...r,path:[...r.path,"allOf",1]}),c=u=>"allOf"in u&&Object.keys(u).length===1,a=[...c(s)?s.allOf:[s],...c(i)?i.allOf:[i]];t.allOf=a,n.intersections.push(a)},Mh=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",c=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",a=s.items.map((h,y)=>un(h,n,{...r,path:[...r.path,i,y]})),u=s.rest?un(s.rest,n,{...r,path:[...r.path,c,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const h=s.items[l-1];if(!(n.io==="input"?Qo(h)!==void 0:h._zod.optout==="optional"))break;l--}const p=s.items.length,f=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=a,f?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):n.target==="openapi-3.0"?(o.items={anyOf:a},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):(o.items=a,f?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),f&&(o.maxItems=p));const{minimum:d,maximum:m}=ot(e);typeof d=="number"&&(o.minItems=d),typeof m=="number"&&(o.maxItems=m)},Sh=(e,n,t,r)=>{const o=e._zod.def,s=un(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},Ph=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},Di=Symbol();function Eu(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(c,a)=>typeof a!="bigint"?a:(s=!0,null));return s?(Gt(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),Di):JSON.parse(i)}const Oh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=Eu(o.defaultValue,e,n,t,r);i!==Di&&(t.default=i)},Eh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=Eu(o.defaultValue,e,n,t,r);i!==Di&&(t._prefault=i)},Ih=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{Gt(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},$h=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;un(i,n,r);const c=n.seen.get(e);c.ref=i},Nh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},Iu=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},gc=new WeakSet([Object.prototype,Error.prototype]);function No(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const jh=(e,n)=>{Jf.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);gc.has(t)||(gc.add(t),No(t,"format",r=>o=>Wf(r,o)),No(t,"flatten",r=>o=>Kf(r,o)),No(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,ri,2)}),No(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,ri,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Gn=$("ZodError",jh,void 0,{Parent:Error}),Th=Ti(Gn),Ah=Ai(Gn),Fh=Fi(Gn),Zh=Zi(Gn),Ch=np(Gn),Lh=tp(Gn),Rh=rp(Gn),Dh=op(Gn),Uh=sp(Gn),qh=ip(Gn),Gh=ap(Gn),Bh=cp(Gn);function Jh(){at.localeError||Kt(lm())}function gs(){at.memoizer||Kt({memoizer:am()})}const qe=$("ZodType",(e,n)=>(Jh(),Re.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(Ln(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return Vt(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(J0(e,n))},superRefine(e,n){return this.check(V0(e,n))},overwrite(e){return this.check(Zr(e))},optional(){return bc(this)},exactOptional(){return j0(this)},nullable(){return vc(this)},nullish(){return bc(vc(this))},nonoptional(e){return L0(this,e)},array(){return Mr(this)},or(e){return z0([this,e])},and(e){return O0(this,e)},transform(e){return wc(this,N0(e))},default(e){return F0(this,e)},prefault(e){return C0(this,e)},catch(e){return D0(this,e)},pipe(e){return wc(this,e)},readonly(){return G0(this)},describe(e){const n=this.clone();return Hr.add(n,{description:e}),n},meta(...e){if(e.length===0)return Hr.get(this);const n=this.clone();return Hr.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return Hc(this,"~standard",{...ou(this),jsonSchema:{input:Xo(this,"input"),output:Xo(this,"output")}})},set"~standard"(e){qt(this,"~standard",e)},parse:function e(n,t){return Th(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await Ah(this,n,t,{callee:e})},safeParse(e,n){return Fh(this,e,n)},async safeParseAsync(e,n){return Zh(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){qt(this,"spa",e)},validate(e,n){return Xf(this,e,n)},validateAsync(e,n){return ep(this,e,n)},encode:function e(n,t){return Ch(this,n,t,{callee:e})},decode:function e(n,t){return Lh(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await Rh(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await Dh(this,n,t,{callee:e})},safeEncode(e,n){return Uh(this,e,n)},safeDecode(e,n){return qh(this,e,n)},async safeEncodeAsync(e,n){return Gh(this,e,n)},async safeDecodeAsync(e,n){return Bh(this,e,n)},toJSONSchema(e){return ah(this,{})(e)},get description(){return Hr.get(this)?.description},get _def(){return this._zod.def}}),$u=$("_ZodString",(e,n)=>{Li.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>ph(e,t,r)},Yc({format:e=>ot(e).format??null,minLength:e=>ot(e).minimum??null,maxLength:e=>ot(e).maximum??null},{regex(...e){return this.check(Bm(...e))},includes(...e){return this.check(Km(...e))},startsWith(...e){return this.check(Wm(...e))},endsWith(...e){return this.check(Hm(...e))},min(...e){return this.check(Yo(...e))},max(...e){return this.check(bu(...e))},length(...e){return this.check(vu(...e))},nonempty(...e){return this.check(Yo(1,...e))},lowercase(e){return this.check(Jm(e))},uppercase(e){return this.check(Vm(e))},trim(){return this.check(Xm())},normalize(...e){return this.check(Ym(...e))},toLowerCase(){return this.check(Qm())},toUpperCase(){return this.check(eh())},slugify(){return this.check(nh())}})),Vh=$("ZodString",(e,n)=>{Li.init(e,n),$u.init(e,n)},{email(e){return this.check(mm(Xh,e))},url(e){return this.check(wm(e0,e))},jwt(e){return this.check(Am(h0,e))},emoji(e){return this.check(km(n0,e))},guid(e){return this.check(hm(Qh,e))},uuid(e){return this.check(gm(jo,e))},uuidv4(e){return this.check(ym(jo,e))},uuidv6(e){return this.check(bm(jo,e))},uuidv7(e){return this.check(vm(jo,e))},nanoid(e){return this.check(xm(t0,e))},cuid(e){return this.check(_m(r0,e))},cuid2(e){return this.check(zm(o0,e))},ulid(e){return this.check(Mm(s0,e))},base64(e){return this.check(Nm(p0,e))},base64url(e){return this.check(jm(d0,e))},xid(e){return this.check(Sm(i0,e))},ksuid(e){return this.check(Pm(a0,e))},ipv4(e){return this.check(Om(c0,e))},ipv6(e){return this.check(Em(u0,e))},cidrv4(e){return this.check(Im(l0,e))},cidrv6(e){return this.check($m(f0,e))},e164(e){return this.check(Tm(m0,e))},datetime(e){return this.check(Fm(Kh,e))},date(e){return this.check(Zm(Wh,e))},time(e){return this.check(Cm(Hh,e))},duration(e){return this.check(Lm(Yh,e))}});function Nu(e){return dm(Vh,e)}const Ge=$("ZodStringFormat",(e,n)=>{De.init(e,n),$u.init(e,n)}),Kh=$("ZodISODateTime",(e,n)=>{hd.init(e,n),Ge.init(e,n)}),Wh=$("ZodISODate",(e,n)=>{gd.init(e,n),Ge.init(e,n)}),Hh=$("ZodISOTime",(e,n)=>{yd.init(e,n),Ge.init(e,n)}),Yh=$("ZodISODuration",(e,n)=>{bd.init(e,n),Ge.init(e,n)}),Xh=$("ZodEmail",(e,n)=>{nd.init(e,n),Ge.init(e,n)}),Qh=$("ZodGUID",(e,n)=>{Qp.init(e,n),Ge.init(e,n)}),jo=$("ZodUUID",(e,n)=>{ed.init(e,n),Ge.init(e,n)}),e0=$("ZodURL",(e,n)=>{ad.init(e,n),Ge.init(e,n)}),n0=$("ZodEmoji",(e,n)=>{cd.init(e,n),Ge.init(e,n)}),t0=$("ZodNanoID",(e,n)=>{ud.init(e,n),Ge.init(e,n)}),r0=$("ZodCUID",(e,n)=>{ld.init(e,n),Ge.init(e,n)}),o0=$("ZodCUID2",(e,n)=>{fd.init(e,n),Ge.init(e,n)}),s0=$("ZodULID",(e,n)=>{pd.init(e,n),Ge.init(e,n)}),i0=$("ZodXID",(e,n)=>{dd.init(e,n),Ge.init(e,n)}),a0=$("ZodKSUID",(e,n)=>{md.init(e,n),Ge.init(e,n)}),c0=$("ZodIPv4",(e,n)=>{vd.init(e,n),Ge.init(e,n)}),u0=$("ZodIPv6",(e,n)=>{kd.init(e,n),Ge.init(e,n)}),l0=$("ZodCIDRv4",(e,n)=>{xd.init(e,n),Ge.init(e,n)}),f0=$("ZodCIDRv6",(e,n)=>{zd.init(e,n),Ge.init(e,n)}),p0=$("ZodBase64",(e,n)=>{Md.init(e,n),Ge.init(e,n)}),d0=$("ZodBase64URL",(e,n)=>{Pd.init(e,n),Ge.init(e,n)}),m0=$("ZodE164",(e,n)=>{Od.init(e,n),Ge.init(e,n)}),h0=$("ZodJWT",(e,n)=>{Id.init(e,n),Ge.init(e,n)}),ju=$("ZodNumber",(e,n)=>{lu.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>dh(e,t,r,o),e.isFinite=!0},Yc({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=ot(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=ot(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=ot(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>ot(e).format??null},{gt(e,n){return this.check(ac(e,n))},gte(e,n){return this.check(Js(e,n))},min(e,n){return this.check(Js(e,n))},lt(e,n){return this.check(ic(e,n))},lte(e,n){return this.check(Bs(e,n))},max(e,n){return this.check(Bs(e,n))},int(e){return this.check(ui(e))},safe(e){return this.check(ui(e))},positive(e){return this.check(ac(0,e))},nonnegative(e){return this.check(Js(0,e))},negative(e){return this.check(ic(0,e))},nonpositive(e){return this.check(Bs(0,e))},multipleOf(e,n){return this.check(cc(e,n))},step(e,n){return this.check(cc(e,n))},finite(){return this}}));function g0(e){return Rm(ju,e)}const y0=$("ZodNumberFormat",(e,n)=>{$d.init(e,n),ju.init(e,n)});function ui(e){return Dm(y0,e)}const b0=$("ZodBoolean",(e,n)=>{Nd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>mh(e,t,r)});function v0(e){return Um(b0,e)}const w0=$("ZodUnknown",(e,n)=>{jd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>gh()});function yc(){return qm(w0)}const k0=$("ZodNever",(e,n)=>{Td.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>hh(e,t,r)});function Tu(e){return Gm(k0,e)}const x0=$("ZodArray",(e,n)=>{gs(),Zd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>kh(e,t,r,o),e.element=n.element},{min(e,n){return this.check(Yo(e,n))},nonempty(e){return this.check(Yo(1,e))},max(e,n){return this.check(bu(e,n))},length(e,n){return this.check(vu(e,n))},unwrap(){return this.element}});function Mr(e,n){return th(x0,e,n)}const Au=$("ZodObject",(e,n)=>{gs(),Rd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>xh(e,t,r,o),Cf(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return tn(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Ln(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Ln(this._zod.def,{catchall:yc()}))},loose(){return this.clone(Ln(this._zod.def,{catchall:yc()}))},strict(){return this.clone(Ln(this._zod.def,{catchall:Tu()}))},strip(){return this.clone(Ln(this._zod.def,{catchall:void 0}))},extend(e){return Pf(this,e)},safeExtend(e){return Of(this,e)},merge(e){return Ef(this,e)},pick(e){return Mf(this,e)},omit(e){return Sf(this,e)},partial(...e){return La(Ui,this,e[0])},exactPartial(...e){return La(Zu,this,e[0],"exactPartial")},required(...e){return If(Cu,this,e[0])}});function _0(e,n){const t={type:"object",shape:e??{},...X(n)};return new Au(t)}function _n(e,n){return new Au({type:"object",shape:e,catchall:Tu(),...X(n)})}const Fu=$("ZodUnion",(e,n)=>{du.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>_h(e,t,r,o),e.options=n.options});function z0(e,n){return new Fu({type:"union",options:e,...X(n)})}const M0=$("ZodDiscriminatedUnion",(e,n)=>{Fu.init(e,n),Ud.init(e,n)});function S0(e,n,t){return new M0({type:"union",options:n,discriminator:e,...X(t)})}const P0=$("ZodIntersection",(e,n)=>{qd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>zh(e,t,r,o)});function O0(e,n){return new P0({type:"intersection",left:e,right:n})}const E0=$("ZodTuple",(e,n)=>{gs(),Gd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Mh(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new Ui({type:"optional",innerType:n}))})}});function $t(e,n,t){const r=n instanceof Re,o=r?t:n,s=r?n:null;return new E0({type:"tuple",items:e,rest:s,...X(o)})}const li=$("ZodEnum",(e,n)=>{Bd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(r,o,s)=>yh(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new li({...n,checks:[],...X(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new li({...n,checks:[],...X(o),entries:s})}});function tn(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new li({type:"enum",entries:t,...X(n)})}const I0=$("ZodLiteral",(e,n)=>{Jd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>bh(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function zn(e,n){return new I0({type:"literal",values:Array.isArray(e)?e:[e],...X(n)})}const $0=$("ZodTransform",(e,n)=>{gs(),Vd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>wh(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Xc(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(co(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(co(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function N0(e){return new $0({type:"transform",transform:e})}const Ui=$("ZodOptional",(e,n)=>{mu.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Iu(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function bc(e){return new Ui({type:"optional",innerType:e})}const Zu=$("ZodExactOptional",(e,n)=>{Kd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Iu(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function j0(e){return new Zu({type:"optional",innerType:e})}const T0=$("ZodNullable",(e,n)=>{Wd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Sh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function vc(e){return new T0({type:"nullable",innerType:e})}const A0=$("ZodDefault",(e,n)=>{Hd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Oh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function F0(e,n){return new A0({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():Jc(n)}})}const Z0=$("ZodPrefault",(e,n)=>{Yd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Eh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function C0(e,n){return new Z0({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():Jc(n)}})}const Cu=$("ZodNonOptional",(e,n)=>{Xd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ph(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function L0(e,n){return new Cu({type:"nonoptional",innerType:e,...X(n)})}const R0=$("ZodCatch",(e,n)=>{Qd.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ih(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function D0(e,n){return new R0({type:"catch",innerType:e,catchValue:typeof n=="function"?n:Rf(n)})}const U0=$("ZodPipe",(e,n)=>{em.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>$h(e,t,r,o),e.in=n.in,e.out=n.out});function wc(e,n){return new U0({type:"pipe",in:e,out:n})}const q0=$("ZodReadonly",(e,n)=>{nm.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Nh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function G0(e){return new q0({type:"readonly",innerType:e})}const B0=$("ZodCustom",(e,n)=>{tm.init(e,n),qe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>vh(e,t,r,o)});function J0(e,n={}){return rh(B0,e,n)}function V0(e,n){return oh(e,n)}const xt={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},et={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.36,.75,.65],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:ke(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:Vs("Rock–Paper–Scissors",1),good:Vs("Good RPS",.5),bad:Vs("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},fi=e=>e==="costlySignaling"?60:20;function Vs(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const Lu={rep:"Replicator",entropy:"Regularized Replicator",logit:"Logit",imit:"Imitative Logit",bnn:"BNN",smith:"Smith",projection:"Projection",custom:"Custom"},qi={...Lu,may:"Maynard Smith"},es={ftrl:"FTRL",prox:"Mirror-Prox",pg:"Projected Gradient"};function dt(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>xt[e][2],i=()=>r()?1:e==="cube"?3:2,c=()=>r()?3:t()?6:2**i();function a(g){return g.length===s().length&&g.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||g[0]+g[1]<=1+1e-12)&&(!r()||Math.abs(Dt(g)-1)<=1e-12)}function u(g){return g.every(b=>b>0&&b<1)&&(!t()||g[0]+g[1]<.9999999)}function l(g){return r()?[g]:t()?[g>>1,g%2]:ke(i()).map(b=>g>>i()-1-b&1)}function p(g){const b=l(g);return r()?ke(3).map(w=>+(g===w)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const f=g=>[1-g,g],d=g=>r()?[g]:t()?[[g[0],g[1],Math.max(0,1-g[0]-g[1])],f(g[2])]:g.map(f),m=g=>r()?g[0]:t()?[g[0][0],g[0][1],g[1][1]]:g.map(b=>b[1]);function h(g){if(r()){const w=af(g);return Dt(w)>0?w:[1/3,1/3,1/3]}const b=g.map(w=>Ce(w));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(g,b,w=0){const _=g*(r()?3:2)+b;return i()===3?2*_+w:_}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:c,actions:l,vertex:p,probs:d,flatten:m,validPoint:a,interior:u,safe:h,payoffIndex:y}}const Ru="#155ed0",K0={field:"#aaaaaa",rest:Ru},pi={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},bo={trace:["Highlighted orbit","orbit","purple",1.25,100],orbits:["Other orbits","wave","nbBlue",.75,100],field:["Vector field","vector","custom",1,100],start:["Initial points","target","nbBlue",3,95],tracker:["Playback marker","play","purple",5.5,100],ne:["Nash equilibria","marker","nbRed",3.5,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",13,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",12,100]},Du=()=>Object.fromEntries(Object.entries(bo).map(([e,n])=>[e,{show:!["start","field"].includes(e),ink:n[2],custom:K0[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),uo={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},Uu={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},Gi=e=>({...e==="cube"?{theta:75.736,phi:58.522}:{theta:75,phi:30},roll:0,scale:1}),ns=1,lo="hybrid-preview-1",Bi="matching-pennies-rk4-1",qu="square-replicator-rk4-1",Ji="outside-option-rk4-1",Gu="prism-replicator-rk4-1",Bu="cube-replicator-rk4-1",Ju="simplex-replicator-rk4-1",Vi="regularized-replicator-rk4-1",Ki="imitative-logit-rk4-1",Wi="logit-rk4-1",ys="smith-rk4-1",bs="bnn-rk4-1",vs="projection-rk4-1",ts="maynard-smith-rk4-1",Hi="ftrl-entropy-1",Yi="mirror-prox-entropy-1",ws="projected-gradient-1",Vu=[lo,Bi,qu,Ji,Gu,Bu,Ju,Vi,Ki,Wi,ys,bs,vs,ts,Hi,Yi,ws],Oe=(e,n)=>g0().min(e).max(n),Xn=(e,n)=>ui().min(e).max(n),bn=v0(),nr=Nu().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),zr=e=>tn(Object.keys(e)),W0=Oe(-999,999),Nt=e=>Mr(W0).length(e),Ku=nr.refine(e=>e.trim().length>0,"Missing game name"),To={preset:zr(et).optional(),name:Ku},xr=zn(2),Ks=zn(3),Yr=S0("kind",[_n({...To,kind:zn("square"),dimensions:$t([xr,xr]),coordinates:zn("bottom,right"),payoffs:$t([Nt(4),Nt(4)])}),_n({...To,kind:zn("prism"),dimensions:$t([Ks,xr]),coordinates:zn("top,middle,right"),payoffs:$t([Nt(6),Nt(6)])}),_n({...To,kind:zn("cube"),dimensions:$t([xr,xr,xr]),coordinates:zn("bottom,right,back"),payoffs:$t([Nt(8),Nt(8),Nt(8)]),adjT:Oe(-100,100).optional()}),_n({...To,kind:zn("simplex"),dimensions:$t([Ks,Ks]),coordinates:zn("top,middle,bottom"),payoffs:$t([Nt(9)])})]).superRefine((e,n)=>{e.preset&&et[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function di(e){const{name:n,shape:t,a:r}=et[e];return Wu(t,{preset:e,name:n,payoffs:r})}function H0(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return Wu(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function Wu(e,n){switch(e){case"square":return Yr.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return Yr.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return Yr.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return Yr.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function $r(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(et[e.preset].a)}function Y0(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0)}function Xi(e,n){return n.method==="steps"&&n.rule==="ftrl"?Hi:n.method==="steps"&&n.rule==="prox"?Yi:n.method==="steps"&&n.rule==="pg"?ws:n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?ts:lo:n.method==="flow"&&n.flow==="bnn"?bs:n.method==="flow"&&n.flow==="smith"?ys:n.method==="flow"&&n.flow==="projection"?vs:n.method==="flow"&&n.flow==="logit"?Wi:n.method==="flow"&&n.flow==="imit"?Ki:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?Vi:Y0(n)?e.kind==="simplex"?Ju:e.kind==="cube"?Bu:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(et.outside.a)?Ji:Gu:e.preset==="pennies"&&!$r(e)?Bi:qu:lo}const kc=Xn(1,9999),xc=Mr(Oe(0,1)).min(2).max(3),Tt=_n({show:bn,ink:zr(pi),custom:Nu().regex(/^#[0-9a-f]{6}$/i),alpha:Xn(0,100),size:Oe(.25,5),dash:tn(["solid","dashed","dotted"]),marker:tn(["ring","disc","diamond","square"]),scheme:tn(["Flat","Ocean","Solar"])}),Ao=Tt.extend({size:Oe(1,13)}),_c=Tt.extend({size:Oe(9,20)}),X0=_n({trace:Tt.extend({initial:bn}),orbits:Tt,field:Tt,start:Ao,tracker:Ao,ne:Ao,rest:Ao,response:Tt.extend({size:Oe(5,26)}),weight:_c,border:Tt,grid:Tt,payoffLabels:_c}),rs=500,Hu=900,Yu={dynamics:_n({method:tn(["flow","steps"]),flow:zr(qi),expr:Mr(nr).min(2).max(3),lambda:Oe(0,100),temp:Oe(.01,100),horizon:Oe(.1,100),resolution:Xn(50,Hu),rule:zr(es),step:Oe(1e-4,2),iterations:Xn(1,1e3),noise:Oe(0,10),randomSeed:kc}),initial:_n({p:xc,group:tn(["single","sample","grid","interior","random","custom"]),dx:Oe(.025,1),dy:Oe(.025,1),dz:Oe(.025,1),ix:Oe(.025,.49),iy:Oe(.025,.49),number:Xn(1,40),seed:kc,starts:Mr(xc).max(48)}),analysis:_n({orbits:bn,rest:bn,eqIndex:Xn(0,100),precision:Xn(2,6)}),view:_n({view:tn(["phase","history"]),theta:Oe(0,360),phi:Oe(0,360),roll:Oe(0,360).optional(),scale:Oe(.6,1.4),signpost:bn,depthCue:zr(Uu)}),playback:_n({time:Oe(0,1e3),speed:zn([.25,.5,1,2,4,8]),loop:bn,live:bn}),layout:_n({preview:bn,format:zr(uo),width:Oe(30,500),height:Oe(30,500),locked:bn,padding:Xn(0,18),background:tn(["Paper","Ivory","Transparent"]),mono:bn,caption:bn}),text:_n({points:Oe(8,20),labels:bn,axisLabels:bn.optional(),ticks:bn,heading:nr,axes:Mr(nr).min(2).max(3),xtick:Oe(.05,1),ytick:Oe(.05,1),timeAxis:nr,probAxis:nr}),arrows:_n({heads:Xn(0,6),tip:Oe(3,18),position:Oe(.05,.95),stagger:bn,density:Xn(5,23),length:Oe(4,32),normalize:bn,vectorTip:Oe(2,18),origin:tn(["grid","seeds"])}),output:_n({outputLayout:tn(["view","paper"]),imageType:tn(["PNG","SVG"]),multiplier:zn([1,2,4]),file:nr,filetype:tn(["PDF","SVG","PNG"]),dpi:zn([150,300,600,1200]),embed:bn,fps:zn([24,30,60]),seconds:Xn(1,120),movie:tn(["H.264","ProRes 422"]),trail:tn(["Full orbit","Reveal over time"])})},Q0=_n({format:zn("GameSeer"),version:zn(ns),engine:tn(Vu),game:Yr,...Yu,layers:X0}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:c,coords:a,flat:u}=dt(n.kind),l=(d,m)=>i.addIssue({code:"custom",path:d,message:m}),p=a().length;!u()&&t.resolution>rs&&l(["dynamics","resolution"],"At most "+rs+" samples in 3D"),t.expr.length!==p&&l(["dynamics","expr"],"Expected "+p+" field components"),o.axes.length!==p&&l(["text","axes"],"Expected "+p+" axis labels");const f="Expected "+p+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");c(r.p)||l(["initial","p"],f),r.starts.forEach((d,m)=>{c(d)||l(["initial","starts",m],f)}),(r.group==="single"&&r.starts.length||r.group==="custom"&&r.starts.length>40||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&l(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&l(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&l(["playback","time"],"Position outside the trajectory or invalid iteration"),e!==lo&&e!==Xi(n,t)&&l(["engine"],"The selected solver is incompatible with this game and dynamics.")}),zc=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:le(1-t,14));function os(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:c}=dt(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!$r(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(p=>[.5-p,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(p=>zc(n(),p));if(e.group==="sample"&&o()){const p=e.game.preset==="rps"&&!$r(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return p.flatMap(f=>{const d=[f,(1-f)/2,(1-f)/2];return p.length===3?[d,[d[1],d[0],d[2]],[d[2],d[1],d[0]]]:[d]})}if(["sample","random"].includes(e.group)){const p=Oi(e.seed);return ke(e.group==="sample"?8:e.number).map(()=>{const f=s().map(()=>le(.03+.94*p(),4));return(r()||o())&&f[0]+f[1]>1&&(f[0]=le(1-f[0],4),f[1]=le(1-f[1],4)),o()&&(f[2]=le(1-f[0]-f[1],4)||0),zc(n(),f)})}const a=e.group==="interior",u=[],l=p=>{if(o()&&p.length===2&&(p=[...p,le(1-p[0]-p[1],6)||0]),p.length===s().length){i(p)&&(!a||c(p))&&u.push(p);return}const f=p.length,d=a?[e.ix,e.iy,e.dz][f]:[e.dx,e.dy,e.dz][f];for(let m=a?d:0;m<=1-(a?d:0)+1e-7&&u.length<48;m+=a?d*2:d)l([...p,le(m,5)])};return l([]),u}function Xu(e){return{...Gi(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:uo.column[1],height:uo.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:Du(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"SVG",dpi:150}}function Sr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function Qu(){return{...eg("jordan"),time:0}}function eg(e="pennies"){const n=di(e),t=xt[n.kind][2],r={game:n,view:"phase",p:et[e].p.slice(),method:"flow",flow:"rep",lambda:.15,temp:1,horizon:fi(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",expr:t.map(()=>""),orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...Xu(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:Sr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=os(r),r}const el=256*1024;function nl(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==ns)throw new Error("Unsupported experiment version. Expected version "+ns+".");if(!("engine"in e)||!Vu.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=Q0.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function ng(e){const n=Object.fromEntries(Object.entries(Yu).map(([t,r])=>[t,Object.fromEntries(Object.keys(r.shape).map(o=>[o,e[o]]))]));return e.axisLabels===e.labels&&delete n.text.axisLabels,e.roll===0&&delete n.view.roll,nl({format:"GameSeer",version:ns,engine:Xi(e.game,e),game:e.game,...n,layers:e.styles})}function Qi(e){return JSON.stringify(ng(e),null,2)+`
`}function mi(e){if(new TextEncoder().encode(e).length>el)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:c,layout:a,text:u,arrows:l,output:p,layers:f}=nl(n);return{game:t,...r,...o,...s,...i,roll:i.roll??0,...c,...a,...u,axisLabels:u.axisLabels??u.labels,...l,...p,styles:f}}const hi=e=>le(e*100,1)+"%",je=e=>"var(--"+e+")",tl=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function vo(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history",s=()=>t()?es[e.rule]:qi[e.flow];function i(u){if(e.mono)return je(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const p=e.styles.trace.scheme;return p==="Flat"?i("trace"):je(p==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:je(l.ink)}function c(){const u=t()?Math.round(e.time):e.time;return Ce(u/r())}function a(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,p=l*c(),f=Math.floor(p),d=u.track[f],m=u.track[Math.min(f+1,l)];return t()?u.track[Math.round(p)]:d.map((h,y)=>h+(p-f)*(m[y]-h))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:c,atTime:a}}function Uo(e,n){if(e.data==="Experiment")return Qi(e);const{discrete:t,end:r}=vo(e),{coords:o}=dt(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const a=n.track,u=[[t()?"iteration":"t",...o()]];return a.forEach((l,p)=>u.push([le(r()*p/(a.length-1),6),...l.map(f=>le(f,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(a,u=!1)=>a.map(l=>({name:tl(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,c={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((a,u)=>[o()[u],a])),nash:n.ne,nashComponents:s(n.sets),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds.slice(0,48)};return e.data==="Points"?JSON.stringify(c,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const tg=`{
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
`,rg=`{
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
`,og=`{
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
`,sg=`{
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
`,ig=`{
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
`,ag=`{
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
`,cg=`{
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
`,rl=_0({mode:tn(["explore","experiment","figure"]),explore:tn(["Game","Dynamics","Points","Analysis"]),figure:tn(["Layout","Labels","Style","Arrows"]),layer:tn(Object.keys(bo))}),qo={mode:"explore",explore:"Game",figure:"Layout",layer:"trace"},ol=new URLSearchParams(location.search).get("portrait")??"",fo=new Map([["matching-pennies",tg],["costly-signaling",rg],["jordans-matching-pennies",og],["good-rps",sg],["outside-option",ig],["harmonic-game",ag],["rock-paper-scissors",cg]]).get(ol),ug=new URL(".",location.href).pathname,ss="gameseer:"+ug+(fo?"portrait:"+ol+":":""),lg=performance.getEntriesByType("navigation")[0],sl=lg?.type==="reload";function il(e){return fo?sl?sessionStorage.getItem(ss+e):null:localStorage.getItem(ss+e)}function fg(){try{const e=il("experiment");if(e)return mi(e)}catch{}if(fo)return mi(fo)}function pg(){try{const e=rl.parse(JSON.parse(il("preferences")??"null"));return sl?e:{...e,mode:qo.mode,explore:qo.explore}}catch{return qo}}function al(e){try{const n=fo?sessionStorage:localStorage;n.setItem(ss+"experiment",Qi(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(ss+"preferences",JSON.stringify(rl.parse(e)))}catch{}}function cl(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function dg(e){if(e.size>el)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return mi(t)}const ur=Math.PI/180;function mg(e,n,t=0){const r=e*ur,o=n*ur,s=t*ur,i=Math.sin(r),c=Math.cos(r),a=Math.sin(o),u=Math.cos(o),l=Math.sin(s),p=Math.cos(s),f=[[-a,c*u,i*u],[u,c*a,i*a],[0,-i,c]].map(([b,w,_])=>[p*b-l*w,l*b+p*w,_]),[d,m,h]=f,y=([b,w,_])=>(b-=.5,w-=.5,_-=.5,[d[0]*b+m[0]*w+h[0]*_,d[1]*b+m[1]*w+h[1]*_,d[2]*b+m[2]*w+h[2]*_]),g=f.reduce((b,w,_)=>w[2]>1e-10?b|4>>_:b,0);return{theta:e,phi:n,roll:t,axes:f,project:y,nearest:g}}function hg(e,n,t,r,o){const s=n.length===6,[i,c]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),a=s?2/Math.sqrt(3):Math.SQRT2,u=g=>Math.abs(g)+a*Math.sqrt(Math.max(0,1-g*g)),l=Math.cos(Math.PI/8)+a*Math.sin(Math.PI/8),p=Math.max(a,u(e.axes[2][0])),f=Math.max(l,u(e.axes[2][1])),d=Math.max(1,Math.min(r/p,o/f)),m=t[0]-i*d,h=t[1]-c*d;return{map:g=>{const[b,w,_]=e.project(g);return[m+d*b,h+d*w,_]},size:d,ox:m,oy:h,cam:e,vertices:n,center:t,width:r,height:o}}const ul=e=>(e%360+360)%360;function gg([e,n,t],r){const o=l=>le(ul(l/ur),12)%360,s=Math.hypot(t[0],t[1]),i=t[0]*Math.sin(r)-t[1]*Math.cos(r)<0?-1:1,c=s<1e-12?r:Math.atan2(i*t[0],-i*t[1]),a=([l,p])=>Math.cos(c)*l+Math.sin(c)*p,u=Math.atan2(-a(e),a(n));return[o(Math.atan2(i*s,t[2])),o(u),o(c)]}function yg({cam:e,size:n},t=1){return ea(e,1/(.78*n*t*ur))}function ea(e,n){let t=e.axes,r=[e.theta,e.phi,e.roll],o=0,s=0;return(i,c)=>{const a=i-o,u=c-s,l=Math.hypot(a,u);if(!l)return r;o=i,s=c;const p=a/l,f=u/l,d=l*n*ur,m=Math.cos(d),h=Math.sin(d);return t=t.map(([y,g,b])=>{const w=p*y+f*g,_=(m-1)*w+h*b;return[y+p*_,g+f*_,m*b-h*w]}),r=gg(t,r[2]*ur),r}}function bg(e,n){const[t,r,o]=e.axes.map(s=>s[2]);return n?[[[0,2,4],-o,.12],[[1,3,5],o,.12],[[2,3,5,4],(Math.sqrt(3)*t+r)/2,.095],[[0,1,5,4],-r,.07],[[0,1,3,2],(-Math.sqrt(3)*t+r)/2,.055]]:[[[0,1,3,2],-t,.095],[[4,5,7,6],t,.095],[[0,1,5,4],-r,.055],[[2,3,7,6],r,.055],[[0,2,6,4],-o,.125],[[1,3,7,5],o,.125]]}function Ws(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Fn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function vg(e,n,t=1){const r=[],o=e.length-1;let s=0,i,c=e[0],a=0;for(let u=1;u<=o;u++){const l=e[u-1],p=e[u],f=Math.floor((u-1)*t/o),d=n?Math.max(1,Math.ceil(Math.abs(p[2]-l[2])*n)):1;for(let m=1;m<=d;m++){const h=m===d?p:mn(l,p,m/d),y=(u-1+m/d)/o,g=n?Math.round((c[2]+h[2])*n/2):0;(!i||g!==i.z||f!==i.tone)&&(i={z:g,tone:f,offset:s,points:[c],times:[a]},r.push(i)),i.points.push(h),i.times.push(y),s+=Fn(c,h),c=h,a=y}}return r}const on=e=>le(e[0],3)+" "+le(e[1],3);function gi({points:e,times:n}){let t="M"+on(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+on(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const c=i+s>>1;n[c]<=o?s=c:i=c}return t.slice(0,r[s])+"L"+on(mn(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function wg(e){const n=[],t=[],r=1.25*e;function o(c,a,u=!1,l="solid"){const p={width:a,reveal:u,dash:l,cuts:[],runs:[],heads:[],length:0};n.push(p);for(let f=1;f<c.length;f++){const d=c[f-1],m=c[f],h=Fn(d,m),y=p.length;p.length+=h,!(h<.002)&&t.push({p:d,q:m,len:h,path:p,start:y,i:f,count:c.length-1,dx:m[0]-d[0],dy:m[1]-d[1],left:Math.min(d[0],m[0]),right:Math.max(d[0],m[0]),top:Math.min(d[1],m[1]),bottom:Math.max(d[1],m[1])})}return p}function s(c,a){return c.dash==="solid"||(c.dash==="dashed"?a%10<=6:a%5<=1)}function i(){t.sort((c,a)=>c.left-a.left);for(let c=0;c<t.length;c++){const a=t[c];for(let u=c+1;u<t.length;u++){const l=t[u];if(l.left>a.right)break;if(l.top>a.bottom||l.bottom<a.top||a.path===l.path&&Math.abs(a.i-l.i)<2)continue;const p=a.dx*l.dy-l.dx*a.dy;if(Math.abs(p)<1e-6)continue;const f=l.p[0]-a.p[0],d=l.p[1]-a.p[1],m=(f*l.dy-d*l.dx)/p,h=(f*a.dy-d*a.dx)/p;if(m<0||m>1||h<0||h>1)continue;const y=a.start+a.len*m,g=l.start+l.len*h;if(a.path===l.path&&Math.abs(y-g)<16*e)continue;const b=a.p[2]+m*(a.q[2]-a.p[2])-l.p[2]-h*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const w=b>0?a:l,_=b>0?l:a,S=b>0?g:y;if(!s(w.path,b>0?y:g))continue;const z=Math.abs(p)/(a.len*l.len),x=Math.min(4*e+r,(r+w.path.width*.5)/Math.max(z,.44))+_.path.width*.45,k=w.path.reveal?(w.i-1+(b>0?m:h))/w.count:0;_.path.cuts.push({lo:S-x,hi:S+x,time:k})}}for(const c of n){c.cuts.sort((u,l)=>u.lo-l.lo);const a=[];for(const u of c.cuts){const l=a.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):a.push(u)}c.cuts=a}return n}return{add:o,compute:i}}function kg(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,c=0;for(let a=1;a<t.length;a++){const u=t[a-1],l=t[a],p=Fn(u,l),f=i+p;if(!p)continue;let d=i;for(;d<f;){for(;c<n.length&&n[c].hi<=d;)c++;const m=n[c];if(m&&m.lo<=d){s=null,d=Math.min(f,m.hi);continue}const h=Math.min(f,m?m.lo:1/0);if(!s){const g=(d-i)/p;s={offset:d,points:[d===i?u:mn(u,l,g)],times:[r[a-1]+g*(r[a]-r[a-1])]},o.push(s)}const y=(h-i)/p;s.points.push(h===f?l:mn(u,l,y)),s.times.push(r[a-1]+y*(r[a]-r[a-1])),d=h}i=f}return o}function xg(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let c=0;for(let a=0;a<r.length;a++){let u=function(_){const S=y?d.filter(x=>x.time<=_):d,z=i?Ce(_,l.times[0],l.times.at(-1)):1;if(!(g===S.length&&w===z)){if(w=z,g!==S.length){g=S.length;const x=kg(l,S);if(b=x.map(gi),m){for(;h.length<b.length;){const k=p.cloneNode(!1);h.at(-1).after(k),h.push(k)}x.forEach((k,P)=>ve(h[P],"stroke-dashoffset",-k.offset))}}m?h.forEach((x,k)=>ve(x,"d",b[k]?.(z)||"")):ve(p,"d",b.map(x=>x(z)).join(""))}};const{run:l,node:p}=r[a],f=r[a+1]?.run.offset??t.length;for(;c<o.length&&o[c].hi<=l.offset;)c++;const d=[];for(let _=c;_<o.length&&o[_].lo<f;_++)o[_].hi>l.offset&&d.push(o[_]);if(!d.length&&!i){ve(p,"d",gi(l)(1));continue}const m=t.dash!=="solid",h=[p],y=d.some(_=>_.time>0);let g=-1,b=[],w;y||i?n.push(u):u(1)}for(const{node:a,pos:u,time:l}of s){const p=o.filter(d=>d.lo-2<u&&u<d.hi+2),f=d=>ve(a,"visibility",d>=l&&!p.some(m=>m.time<=d)?"visible":"hidden");i||p.some(d=>d.time>0)?n.push(f):p.length&&f(1)}}}function na(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function c(a){a&&((o.sub!=null||o.sup!=null)&&i(),o.base+=a)}for(const a of t.matchAll(r)){if(c(t.slice(s,a.index)),a[1])c(a[1]);else{const u=a[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=a[3]??a[4]}s=a.index+a[0].length}return c(t.slice(s)),n}function yi(e,n){for(const{base:t,sub:r,sup:o}of na(n))e.append(t),(r||o)&&e.append(B("span","ga-scripts",r?B("sub","",r):null,o?B("sup","",o):null));return e}function _g(e,n,t){const r=na(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,c,a)=>i?xe(e,"tspan",{x:o,y:c*t,"font-size":t*a},i).getComputedTextLength():0;for(const{base:i,sub:c,sup:a}of r)o+=s(i,0,1),o+=Math.max(s(c,.28,.72),s(a,-.42,.72));return o}function Mc(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(le(t,4));return[...n,1]}const Sc=new WeakMap;function zg({corners:e,edges:n,kind:t},r,o,s){const i=Sc.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const c=Mc(s?.25:r),a=Mc(o),u=c.slice(1,-1),l=[];if(s||t==="square"){for(const f of u)l.push([[f,0],[f,1]]);for(const f of a.slice(1,-1))l.push([[0,f],[1,f]])}else if(t==="simplex")for(let f=0;f<3;f++){const d=e[f],m=e[(f+1)%3],h=e[(f+2)%3];for(const y of u)l.push([mn(m,d,y),mn(h,d,y)])}else for(const[f,d,,m]of n){const h=e[f],y=e[d];if(t==="prism"){if(m!==0||h[2]!==0)continue;for(const g of u){const b=mn(h,y,g);l.push([[h[0],h[1],g],[y[0],y[1],g]],[b,[b[0],b[1],1]])}}else for(let g=0;g<h.length;g++)if(!(g===m||h[g]!==0))for(const b of u){const w=h.slice(),_=y.slice();w[g]=b,_[g]=b,l.push([w,_])}}const p={tx:c,ty:a,lines:l};return Sc.set(e,{dx:r,dy:o,history:s,grid:p}),p}function ll(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function Mg(e,n,{panel:t,focus:r,movieMode:o,activeEdit:s,editCaption:i}){const{sq:c,prism:a,sym:u,flat:l,coords:p,validPoint:f}=dt(e.game.kind),{show:d,discrete:m,end:h,history:y,currentRule:g,ink:b,progressAtTime:w,atTime:_}=vo(e);function S(M){return a()?[1-M[0]-.5*M[1],Math.sqrt(3)/2*M[1],M[2]]:M}function z(M){const{project:O}=M;return N=>O(S(N))}function x(M,O,N,q){const G=e.origin==="grid",V=O?Ce(Math.floor(N/13),1,e.density):Ce(Math.round(e.density/4),2,6),oe=ke(V).map(te=>(te+.5)/V);let ie;G?u()?ie=ke(V).flatMap(te=>ke(V-te).map(ce=>[(te+1/3)/V,(ce+1/3)/V,(V-te-ce-2/3)/V])):O?ie=oe.flatMap(te=>oe.map(ce=>[te,ce])):ie=oe.flatMap(te=>oe.flatMap(ce=>oe.map(Ve=>[te,ce,Ve]))).filter(f):ie=[e.p,...n.seeds.slice(0,48).filter(te=>te.join(",")!==n.at)];const W=ie.map(te=>{const ce=n.field(te),Ve=M(te),ue=M(te.map((re,Se)=>re+.01*ce[Se]));return[Ve,ue,Fn(Ve,ue)]}),D=Math.max(1e-8,...W.map(te=>te[2])),Q=q*Math.min(e.length,O&&G?N/V*.81:45);let ae="",me="";for(const[[te,ce],[Ve,ue],re]of W){if(re<D*1e-5)continue;const Se=Q*(e.normalize?1:re/D),$e=(Ve-te)/re,Ae=(ue-ce)/re,Le=Math.min(Se*.87,e.vectorTip*q),xn=G?.48:0,wr=te+(1-xn)*Se*$e,he=ce+(1-xn)*Se*Ae,ge=wr-Le*$e,we=he-Le*Ae,Ue=[ge+.2*Le*$e,we+.2*Le*Ae];ae+="M"+on([te-xn*Se*$e,ce-xn*Se*Ae])+"L"+on(Ue),me+="M"+on(Ue)+"L"+on([ge+Ae*Le*.2,we-$e*Le*.2])+"L"+on([wr,he])+"L"+on([ge-Ae*Le*.2,we+$e*Le*.2])+"Z"}return{shafts:ae,heads:me}}const k=Pn.querySelector("svg");function P(M,O,N){const q=!!M&&e.signpost&&t!=="export";if(Pn.hidden=!q,!q)return;const G=Pn.parentElement.getBoundingClientRect(),V=G.width<450?4:10,oe=O.left+(O.width-I*ee)/2-G.left-V,ie=G.bottom-3-O.top-(O.height-T*ee)/2,W=he=>[oe+he[0]*ee,ie-he[1]*ee];let D=G.width<415?82:G.width<530?98:112;for(const[he,ge]of N){const we=W(he),Ue=W(ge),An=(we[1]-we[0])/(Ue[0]-we[0]-Ue[1]+we[1]),Yn=Math.min(Math.max(...we),Math.max(...Ue),An>0&&An<1?Math.max(...mn(we,Ue,An)):1/0);D=Math.min(D,Yn+2)}for(const he of be.querySelectorAll("[data-pay-label]")){const ge=he.getBoundingClientRect();D=Math.min(D,Math.max(ge.left-G.left-V,G.bottom-ge.bottom-3))}const Q=Math.max(62,Math.floor(D)),ae=Q/2,me=ae-(Q<80?15:19),te=[e.game.kind,e.theta,e.phi,e.roll,Q,V].join(",");if(Pn.dataset.view===te)return;Pn.dataset.view=te,Object.assign(Pn.style,{width:Q+"px",height:Q+"px",left:V+"px"}),ve(k,"viewBox","0 0 "+Q+" "+Q),k.replaceChildren();const ce=M.cam.axes,Ve=S([0,0,0]),ue=p().map((he,ge)=>{const Ue=S(ke(3).map(Yn=>+(ge===Yn))).map((Yn,kr)=>Yn-Ve[kr]),An=ke(3).map(Yn=>Dt(Ue.map((kr,Zs)=>kr*ce[Zs][Yn])));return{name:he,v:An,color:je(["x","y","gold"][ge])}}).sort((he,ge)=>he.v[2]-ge.v[2]);Ke(Pn,"Rotate "+p().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const re=(he,ge)=>[ae+ge*he[0],ae+ge*he[1]],Se=(he,ge,we,Ue,An=1,Yn="none")=>xe(k,"line",{x1:he[0],y1:he[1],x2:ge[0],y2:ge[1],stroke:we,"stroke-linecap":"round","stroke-width":Ue,opacity:An,"stroke-dasharray":Yn}),$e=(he,ge,we,Ue="none")=>xe(k,"circle",{cx:he[0],cy:he[1],r:ge,fill:we,stroke:Ue,"stroke-width":1.2}),Ae=[ae,ae],Le=ke(49).map(he=>{const ge=2*Math.PI*he/48;return ce[0].map((we,Ue)=>we*Math.cos(ge)+ce[1][Ue]*Math.sin(ge))}),xn=Le.map(he=>re(he,me*.92));xe(k,"polygon",{points:xn.map(on).join(" "),fill:je("accent"),"fill-opacity":.06});for(const he of[!1,!0]){let ge="";for(let we=1;we<xn.length;we++)Le[we][2]+Le[we-1][2]>0===he&&(ge+="M"+on(xn[we-1])+"L"+on(xn[we]));xe(k,"path",{d:ge,fill:"none",stroke:je("axis"),"stroke-width":he?1.1:.85,opacity:he?.48:.23})}for(const{v:he,color:ge}of ue){const we=re(he,-me*.91);Se(Ae,we,ge,1.25,.52,"2 3.5"),Fn(we,Ae)>8&&$e(we,2.1,je("paper"),ge)}const wr=[];for(const{name:he,v:ge,color:we}of ue){const Ue=Math.hypot(ge[0],ge[1]),An=Ue>.001?[ge[0]/Ue,ge[1]/Ue]:[.74,.68],Yn=re(ge,me),kr=Math.min(8,me*Ue*.62);me*Ue>=7?(Se(Ae,re(An,me*Ue-kr*.65),we,Q<80?1.65:2),xe(k,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:we,transform:"translate("+on(Yn)+") rotate("+Math.atan2(An[1],An[0])*180/Math.PI+") scale("+kr/8+")"})):$e(Ae,5.6,je("paper"),we);const Zs=Math.max(14,me*Ue+(Q<80?8:10));let Na=[],ja=1/0;for(const Ta of[0,.45,-.45,.85,-.85,1.3,-1.3]){const Aa=Math.atan2(An[1],An[0])+Ta,Cs=re([Math.cos(Aa),Math.sin(Aa)],Zs),Fa=Math.abs(Ta)+10*wr.filter(Po=>Fn(Cs,Po.p)<14).length+4*ue.filter(Po=>Po.name!==he&&Fn(Cs,re(Po.v,me))<10).length;Fa<ja&&(Na=Cs,ja=Fa)}wr.push({name:he,color:we,p:Na})}$e(Ae,3.3,je("ink"),je("paper"));for(const{p:he,name:ge,color:we}of wr)xe(k,"text",{x:he[0],y:he[1]+.5,fill:we,"font-size":Q<80?13:16,"font-weight":600,"font-style":"italic","font-family":je("serif"),"text-anchor":"middle","dominant-baseline":"central"},ge)}const E=be.getBoundingClientRect(),j=We(".gs-main").classList.contains("ga-paper-grid")?ll(e):null,I=j?.W??E.width,T=j?.H??E.height;if(I<40||T<40||!E.width||!E.height)return null;be.replaceChildren(),ve(be,"viewBox","0 0 "+I+" "+T),j?ve(be,"text-rendering","geometricPrecision"):be.removeAttribute("text-rendering"),Ke(be,e.game.name+" · "+g()+" · "+(y()?"Strategy history":xt[e.game.kind][1]+" phase portrait"));const U=y()||l();U&&(Pn.hidden=!0);const K=j?Math.min(T,I)*e.padding/100:8,R=!j&&(I<398||T<338),F=R?.92:1,C=j?.font??Ce(e.points*1.1*F,11,R?14:20),fe=je("serif"),ee=Math.min(E.width/I,E.height/T),Ne=e.labels,Ye=Ne?e.heading.trim():"",Be=e.caption?e.game.name+" · "+g():"",rn=t!=="export"&&!r;s?Lo.querySelectorAll("button").forEach(M=>M.remove()):Lo.replaceChildren();const En=Ne?Math.max(25,C*2.15):Math.max(0,C+4-K),Xe=j&&Ne?Math.max(K,C*.7):K,ln=Xe+En+3,Bn=K+6;function gn(M,O,N,q,G,V,oe,ie=!1,W={}){if(s?.dataset.plotKey===N)return;const D=String(N.startsWith("axes.")?e.axes[Number(N.slice(5))]:e[N]).trim(),Q=!D&&N==="heading";if(Q&&!rn)return;const ae=D||G;let me=0;if(!Q){const ce=W.italic??(!y()&&N.startsWith("axes.")),Ve=Et(0,0,"",V,W.fill||je("ink"),"start",{"data-label":N,opacity:W.opacity??1,"font-weight":N==="heading"?600:W.weight||400,"font-style":ce?"italic":"normal","xml:space":"preserve"}),ue=_g(Ve,ae,V),re=Math.min(1,Math.max(12,oe)/Math.max(1,ue));me=ue*re,W.anchor==="end"&&(M-=me/2),W.anchor==="start"&&(M+=me/2),ie||(M=Ce(M,me/2+3,I-me/2-3)),ve(Ve,"transform","translate("+M+" "+O+")"+(ie?" rotate(-90)":"")+" scale("+re+" "+Math.max(.82,re)+") translate("+-ue/2+" 0)")}if(t==="export")return;M=M*ee+(E.width-I*ee)/2,O=O*ee+(E.height-T*ee)/2;const te=Fe(Q?ae:"",()=>i(N,q,te,M,O),"ga-editable"+(Q?" ga-placeholder":""),Q?"edit":"");Ke(te,"Edit "+q.toLowerCase()),te.dataset.plotKey=N,te.onpointerdown=ce=>{s&&ce.preventDefault()},te.style.left=M+"px",te.style.top=O+"px",Q||(te.style.width=me*ee+10+"px",te.style.height=V*1.3*ee+3+"px"),te.style.transform="translate(-50%,-50%)"+(ie?" rotate(-90deg)":""),Lo.append(te)}function Et(M,O,N,q=C,G=je("ink"),V="middle",oe={}){return xe(be,"text",{x:M,y:O,fill:G,"font-family":fe,"font-size":q,"text-anchor":V,"dominant-baseline":"central",...oe},N)}function dr(M,O,N,q){const G=Et(M,O,Be,q,je(Ye?"quiet":"ink")),V=G.getComputedTextLength();V>N&&(ve(G,"font-size",Math.max(10,q*N/V)),G.getComputedTextLength()>N&&(ve(G,"textLength",N),ve(G,"lengthAdjust","spacingAndGlyphs")));const oe=Math.min(V,N),ie=Ce(M,(I-N+oe)/2,(I+N-oe)/2);return ve(G,"x",ie),ie+oe/2}const ht=u()&&!y(),mr=(e.axisLabels??Ne)&&U&&!ht,Jn=!y()&&d("payoffLabels"),Ht=mr&&e.ticks,Vn=Ce(e.styles.payoffLabels.size*F,9,R?15:20),hr=R?Math.min(C,11.5):C,gr=.7*Vn+Math.max(8,Ht?.7*hr:0)+2,yr=Jn&&c()?gr+.4*Vn:0,A=C*1.29,L=(Ht?C*1.56:0)+(mr?C*1.76:0),H=Ht?C*(e.ytick.toString().length>4?3.25:2.6)+12:0;let Z=K+H+(mr?A*1.33:12),J=I-K-12,se=T-Bn-L-yr,pe=ln+7+yr;if(y()&&(pe+=C*2.2,J-=8),c()&&!y()){const M=Math.max(24,Math.min(J-Z,se-pe));Z+=(J-Z-M)/2,J=Z+M,pe+=(se-pe-M)/2,se=pe+M}if(ht){const M=Jn?Vn*1.75:8,O=Math.min(I-2*K-2*(Jn?Math.max(30,Vn*2.2):11),(T-ln-Bn-2*M-14)*2/Math.sqrt(3));Z=(I-O)/2,J=Z+O,pe=ln+(T-ln-Bn-O*Math.sqrt(3)/2)/2,se=pe+O*Math.sqrt(3)/2}const Ie=J-Z,Qe=se-pe,fn=U&&!j?(Z+J)/2:I/2,It=2*Math.min(fn,I-fn)-2*K-12,Mn=Xe+En/2;if(Be&&!Ye){const M=Ne?Mn:(K+En)/2,O=dr(fn,M,Math.max(30,I-2*K-(Ne?64:12)),C);Ne&&gn(O+16,M,"heading","Plot title","",C,30)}else Ne&&gn(fn,Mn-(Be?C*.46:0),"heading","Plot title","Add title",C*1.3,It),Be&&dr(fn,Xe+En*.86,Math.max(30,It),Math.max(11,C*.91));const In=M=>[Z+M[0]*Ie,se-M[1]*Qe];let de=ht?M=>In([M[1]+M[0]/2,M[0]]):In,Kn=()=>0,Un=null;if(!U){const M=Jn?Math.max(108,Vn*9.1):38,O=Jn?Math.max(78,Vn*4.8):45,N=mg(e.theta,e.phi,e.roll),q=[I/2,ln+(T-ln-Bn)/2];Un=hg(N,n.corners.map(S),q,e.scale*(I-2*K-M),e.scale*(T-ln-Bn-O)),de=V=>Un.map(S(V)).slice(0,2);const G=z(N);Kn=V=>G(V)[2]}const $n=(M,O)=>{const N=(se-O)/Qe,q=(M-Z)/Ie-N/2;return[N,q,1-N-q]},Yt={W:E.width,H:E.height,zoom:ee,left:Z,yt:pe,span:Ie,rise:Qe,planar:U,project:de,triangle:ht,fromTriangle:$n,cameraFrame:Un},Wn=[],Hn=new Set,Tn=[],yn=!U&&e.depthCue==="gaps"?wg(F):null,pn=!U&&e.depthCue==="shade",br=U?[]:bg(Un.cam,a()),Lr=M=>n.corners[M],Rr=U?[]:n.corners.map(M=>Un.map(S(M))),Xt=Rr.map(M=>M[2]),wa=U?1:Math.max(...Xt),ka=U?-1:Math.min(...Xt),zo=M=>Ce(.65+.92*(2*M-wa-ka)/(wa-ka)),xa=(M,O,N)=>pn?.25+.75*zo((Xt[M]+Xt[O])/2):yn&&N<0?.31:1;function _a(M,O){e.background==="Transparent"?M["stroke-opacity"]*=O:M.stroke="color-mix(in srgb,"+M.stroke+" "+hi(O)+","+je("paper")+")"}const Qt=(M,O=e.styles[M].size,N=b(M))=>({fill:"none",stroke:N,"stroke-width":Math.max(.35,O*F),"stroke-opacity":e.styles[M].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[M].dash]||"none"});function za(M,O,N,q,G){return xe(be,"line",{x1:M[0],y1:M[1],x2:O[0],y2:O[1],...Qt(N,q,G)})}function Ma(M,O,N,q,G=b(N),V=be){const oe=q*F/5,ie=Math.atan2(O[1]-M[1],O[0]-M[0])*180/Math.PI;return xe(V,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+on(O)+") rotate("+ie+") scale("+oe+")",fill:G,opacity:e.styles[N].alpha/100})}function er(M,O,N={},q=be,G=1){const V=e.styles[O==="lead"?"start":O],oe=V.size*F*G,ie=b(O),W=xe(q,"g",{transform:"translate("+on(M)+")",opacity:V.alpha/100,...N});Hn.size&&["rest","ne","border"].includes(O)&&[...Hn].some(Q=>Fn(M,de(n.corners[Q]))<.01)&&Tn.push(W);const D={fill:V.marker==="ring"?je("paper"):ie,stroke:V.marker==="ring"?ie:je("paper"),"stroke-width":Math.max(1.25,1.55*F)};return["diamond","square"].includes(V.marker)?xe(W,"rect",{x:-oe*.74,y:-oe*.74,width:oe*1.48,height:oe*1.48,rx:.7,transform:V.marker==="diamond"?"rotate(45)":"",...D}):xe(W,"circle",{r:oe,...D}),W}const{tx:ef,ty:nf,lines:tf}=zg(n,e.xtick,e.ytick,y());function Os(){if(d("grid"))for(const[M,O]of tf)za(de(M),de(O),"grid")}if(ht){const M=n.corners.map(de);xe(be,"polygon",{points:M.map(O=>O.join(",")).join(" "),fill:"transparent","data-plane":"true"}),Os(),d("border")&&xe(be,"polygon",{points:M.map(O=>O.join(",")).join(" "),...Qt("border")})}else if(U){if(xe(be,"rect",{x:Z,y:pe,width:Ie,height:Qe,fill:"transparent","data-plane":"true"}),Os(),Ht){let M=-1/0;for(const O of ef){if(Jn&&(O===0||O===1))continue;const N=Z+O*Ie;O>0&&O<1&&(N-M<C*2.65||J-N<C*2.45)||(M=N,Et(N,se+yr+C*1.19,""+le(O*(y()?h():1),3),hr,je("quiet")))}M=1/0;for(const O of nf){if(Jn&&(O===0||O===1))continue;const N=se-O*Qe;O<1&&(M-N<C*1.38||N-pe<C*1.28)||(M=N,Et(Z-10,N,""+O,hr,je("quiet"),"end"))}}if(mr){const M=Ht?C*2.64:C*1.1,O=Z-H-A*.48,N=(se+pe)/2,q=y()?e.probAxis:e.axes[1];gn((Z+J)/2,se+yr+M,y()?"timeAxis":"axes.0","X-axis label",y()?m()?"Iteration":"Time":"x",A,Ie);const G=y()||na(q||"").map(V=>V.base).join("").length>1;gn(O,N,y()?"probAxis":"axes.1","Y-axis label",y()?"Probability":"y",A,G?Qe:A*1.7,G)}d("border")&&xe(be,"rect",{x:Z,y:pe,width:Ie,height:Qe,...Qt("border")})}else{if(pn)for(const[M,O,N]of br)O>=-1e-7||xe(be,"polygon",{points:M.map(q=>on(Rr[q])).join(" "),fill:je(e.mono?"black":"axis"),"fill-opacity":N,"data-depth-face":M.join("-")});if(Os(),d("border"))for(const[M,O,N]of n.edges){const q=Ws(br,M,O),G=[Rr[M],Rr[O]],V=Qt("border");V["stroke-opacity"]*=xa(M,O,q);const oe=xe(be,"path",{...V,"data-edge":q});yn&&V["stroke-opacity"]?yn.add(G,V["stroke-width"],!1,e.styles.border.dash).runs.push({node:oe,run:{points:G,times:[0,1],offset:0}}):ve(oe,"d","M"+on(G[0])+"L"+on(G[1])),q>0&&(N!==0||!e.rest||!d("rest")||!n.restSets.length)&&(Wn.push(oe),Hn.add(M),Hn.add(O))}}const Es=!U&&(pn||d("ne")&&n.sets.length||e.rest&&d("rest")&&n.restSets.length),Mo=Es?yn?12:pn?32:96:0,Dr=new Map,Ur=[],vr=Es?xe(be,"g",{"data-scene":"depth"}):null,Is=M=>Es?(Dr.has(M)||Dr.set(M,xe(null,"g",{"data-depth":M})),Dr.get(M)):be,$s=M=>[...de(M),Kn(M)],qr=M=>Is(Math.round(Kn(M)*Mo));function rf(M,O){let N;Ur.push(q=>{const G=q>=O;G!==N&&(ve(M,"visibility",G?"visible":"hidden"),N=G)})}function Ns(M,O,{color:N=b(O),width:q,arrows:G=!1,index:V=-1,dash:oe,rear:ie=!1}={}){if(M.length<2)return;const W=O==="orbits"&&o()&&e.trail==="Reveal over time",D=G&&!e.mono&&e.styles[O].scheme!=="Flat",Q=e.styles[O].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ae=D?Math.min(20,M.length-1):1,me=ue=>{if(!D)return N;const re=ue/(ae-1||1)*2,Se=Math.min(1,Math.floor(re));return"color-mix(in srgb,"+je(Q[Se])+" "+hi(1-(re-Se))+","+je(Q[Se+1])+")"},te=yn&&e.styles[O].alpha>0?yn.add(M,Qt(O,q)["stroke-width"],W,e.styles[O].dash):null;for(const ue of vg(M,Mo,ae)){const re=Qt(O,q,me(ue.tone));if(pn&&G){const Le=zo(ue.z/Mo);re["stroke-width"]*=.76+.41*Le,_a(re,.25+.75*Le)}else ie&&_a(re,.58);oe&&(re["stroke-dasharray"]=oe),re["stroke-dasharray"]!=="none"&&Object.assign(re,{"stroke-dashoffset":-ue.offset});const Se=xe(Is(ue.z),"path",{...re,"data-curve":O});if(te){te.runs.push({run:ue,node:Se});continue}const $e=gi(ue);if(!W){ve(Se,"d",$e(1));continue}let Ae;Ur.push(Le=>{const xn=Ce(Le,ue.times[0],ue.times.at(-1));xn!==Ae&&(ve(Se,"d",$e(xn)),Ae=xn)})}if(!G||!e.heads)return;const ce=[0];for(let ue=1;ue<M.length;ue++)ce.push(ce[ue-1]+Fn(M[ue],M[ue-1]));const Ve=ce.at(-1);if(!(Ve<15))for(let ue=0;ue<e.heads;ue++){const re=e.stagger&&V>=0?V*.381966%1:0,Se=Ve*(ue+(e.position+re)%1)/e.heads,$e=ce.findIndex(Le=>Le>=Se);if($e<=0)continue;const Ae=Ma(M[$e-1],M[$e],O,e.tip*(O==="trace"?1.3:1),me(Math.floor(($e-1)*ae/(M.length-1))),Is(Math.round(M[$e][2]*Mo)));pn&&ve(Ae,"opacity",e.styles[O].alpha/100*(.25+.75*zo(M[$e][2]))),te?te.heads.push({node:Ae,pos:ce[$e],time:W?$e/(M.length-1):0}):W&&rf(Ae,$e/(M.length-1))}}if(y()){const M=n.line(n.track),O=p().map((W,D)=>e.axes[D]||W),N=a()?[1,3,2]:[1,2,3],q=W=>je(e.mono?"ink":"player"+N[W]),G=Math.min(77,(I-2*K)/O.length);O.forEach((W,D)=>{const Q=I/2+G*(D-(O.length-1)/2),ae=za([Q-21,ln+9],[Q-8,ln+9],"trace",2,q(D)),me=e.mono?["none","5 3","1 4"][D]:null;if(me&&ve(ae,"stroke-dasharray",me),gn(Q-2,ln+9,"axes."+D,p()[D]+" variable label",W,C*1.15,G-26,!1,{italic:!0,anchor:"start",fill:q(D)}),n.active&&d("trace")){const te=M.map((ce,Ve)=>In([Ve/(M.length-1),ce[D]]));Ns(te,"trace",{color:q(D),dash:me})}});const V=xe(be,"g",{visibility:n.active&&d("tracker")?"visible":"hidden"});xe(V,"line",{x1:0,x2:0,y1:pe,y2:se,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const oe=O.map((W,D)=>xe(V,"circle",{cx:0,r:e.styles.tracker.size*F,fill:q(D),stroke:je("paper"),"stroke-width":1.5}));return{...Yt,playMarker:()=>{const W=w();Ur.forEach(D=>D(W)),ve(V,"transform","translate("+(Z+Ie*W)+" 0)"),_(n).forEach((D,Q)=>ve(oe[Q],"cy",se-D*Qe))}}}if(d("field")&&!n.diagnostic){const{shafts:M,heads:O}=x(de,U,Ie,F);xe(be,"path",{"data-field":"shafts",d:M,...Qt("field")}),xe(be,"path",{"data-field":"heads",d:O,fill:b("field"),opacity:e.styles.field.alpha/100}),vr&&be.append(vr)}function Sa(M,O,N=-1){if(M.length<2)return;const q=(o()?n.line(M):n.portrait(M)).map($s);Ns(q,O,{arrows:!0,index:N})}d("orbits")&&n.paths.forEach((M,O)=>{(n.at!==M[0].join(",")||!d("trace"))&&Sa(M,"orbits",O)}),d("trace")&&Sa(n.track,"trace");const js=[];function of(M,O,N,q){const G=M-I/2,V=O-ln-(T-ln-Bn)/2,oe=G<0?-1:1,ie=V<0?-1:1,W=Math.abs(G)>Math.abs(V)*1.3,D=oe*(N/2+7),Q=ie*(q/2+7),ae=ie*(q+1),me=W?[[D,0],[D,ae],[D,-ae],[0,Q]]:[[0,Q],[0,Q+ae],[D,0],[D,ae]];me.push([0,-Q],[-D,0],[-D,ae],[D,-ae],[-D,-ae]);let te=[],ce=1/0;for(const[Ve,ue]of me){const re=Ce(M+Ve,N/2+3,I-N/2-3),Se=Ce(O+ue,ln+q/2,T-q/2-3);let $e=Math.hypot(re-M-Ve,Se-O-ue);for(const Ae of js){const Le=(N+Ae.w)/2-Math.abs(re-Ae.x),xn=(q+Ae.h)/2-Math.abs(Se-Ae.y);Le>.01&&xn>.01&&($e+=100+Le*xn)}if(Rr.some(([Ae,Le])=>Math.abs(re-Ae)<N/2+6&&Math.abs(Se-Le)<q/2+6)&&($e+=80),$e<ce&&(te=[re,Se],ce=$e),ce===0)break}return te}function Pa(M,O,N,q,G,V,oe,ie=.88){const W=Et(M,O,N,q,V,"middle",{"font-family":cf+", Gentium, serif","font-weight":Za[G].weight,"font-kerning":"none",[Za[G].attribute]:"",opacity:e.styles[G].alpha/100});let D=W.getBBox();if(D.width>I*.37&&(ve(W,"font-size",Math.max(9,q*(I*.37)/D.width)),D=W.getBBox()),G==="payoffLabels"&&!U){const[ae,me]=of(M,O,D.width+7,D.height+4);ve(W,"x",ae),ve(W,"y",me),D=W.getBBox()}else(D.x<5||D.x+D.width>I-5)&&(ve(W,"x",Ce(M,D.width/2+5,I-D.width/2-5)),D=W.getBBox());const Q=xe(null,"rect",{x:D.x-3.5,y:D.y-1,width:D.width+7,height:D.height+2,rx:3,fill:oe,opacity:ie*e.styles[G].alpha/100});be.insertBefore(Q,W),js.push({x:D.x+D.width/2,y:D.y+D.height/2,w:D.width+7,h:D.height+4})}const sf=M=>n.at===M.join(",");d("start")&&n.seeds.slice(0,48).forEach(M=>{(!sf(M)||!d("trace"))&&er(de(M),"start",{},qr(M))}),d("border")&&n.corners.forEach((M,O)=>{const q=yn&&br.every(([G,V])=>!G.includes(O)||V<-1e-7)?.31:pn?.24+.76*zo(Xt[O]):1;er(de(M),"border",{"data-corner":O,opacity:q*e.styles.border.alpha/100},qr(M),2.2)});const Ts=.9,So=new Map;if(d("ne")){for(const M of n.sets)if(!M.area)for(const O of[M.points[0],M.points.at(-1)])So.set(O.join(","),O)}function Oa(M,O){for(const N of M){if(O==="rest"&&d("ne")&&n.sets.includes(N))continue;if(N.area){if(N.region==="ruled"){const W=N.points.map(de),D=ke(W.length/2-1).map(Q=>{const ae=W[Q],me=W[Q+1],te=W.at(-Q-2),ce=W.at(-Q-1);return"M"+((me[0]-ae[0])*(ce[1]-ae[1])<(me[1]-ae[1])*(ce[0]-ae[0])?[ae,ce,te,me]:[ae,me,te,ce]).join("L")+"Z"});xe(be,"path",{d:D.join(""),fill:b(O),opacity:.154*e.styles[O].alpha/100,"pointer-events":"none","data-region":O}),xe(be,"polygon",{points:W.join(" "),fill:"none",stroke:b(O),"stroke-width":1.5,opacity:.7*e.styles[O].alpha/100,"pointer-events":"none"});continue}const ie=N.region==="prism"||N.region==="cube"?br.map(([W])=>W.map(Lr)):[N.points];for(const W of ie)xe(be,"polygon",{points:W.map(D=>de(D).join(",")).join(" "),fill:b(O),...N.region==="polygon"?{stroke:b(O),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:(N.region==="polygon"?.7:.08)*e.styles[O].alpha/100,"pointer-events":"none","data-region":O});continue}const q=Math.max(2,e.styles[O].size*.69),G=(!U&&N.points.length===2?ke(97).map(ie=>N.at(ie/96)):N.points).map($s),V=(e.styles.ne.size*Ts*1.05+q/2)*F+1;for(const ie of So.values()){if(ie!==N.points[0]&&ie!==N.points.at(-1)&&!N.contains?.(ie))continue;const W=$s(ie);for(let D=1;D<G.length;D++){const Q=G[D-1],ae=G[D];Ia(W,Q,ae)>V||(Q[2]=Math.min(Q[2],W[2]),ae[2]=Math.min(ae[2],W[2]))}}const oe=yn&&N.edge&&Ws(br,...N.edge)<0;Ns(G,O,{width:q,rear:oe})}}if(e.rest&&d("rest")&&(Oa(n.restSets,"rest"),n.rest.forEach(M=>er(de(M),"rest",{},qr(M)))),d("ne")){Oa(n.sets,"ne");for(const M of So.values())er(de(M),"ne",{"data-equilibrium":"endpoint"},qr(M),Ts);n.ne.forEach(M=>er(de(M),"ne",{},qr(M)))}if(yn&&xg(yn,Ur),vr)for(const M of[...Dr.keys()].sort((O,N)=>O-N))vr.append(Dr.get(M));Wn.length&&be.append(...Wn,...Tn);const As=n.corners.map(M=>de(M));function Fs(M,O){const N=de(M);As.push(N);const q=2*(O*F+2);js.push({x:N[0],y:N[1],w:q,h:q})}if(d("weight")||Jn){if(d("ne")){for(const M of n.ne)Fs(M,e.styles.ne.size);for(const M of So.values())Fs(M,e.styles.ne.size*Ts)}d("trace")&&e.styles.trace.initial&&Fs(e.p,e.styles.start.size)}const Ea=n.edges.map(([M,O])=>[de(Lr(M)),de(Lr(O))]);function Ia(M,O,N){const q=[N[0]-O[0],N[1]-O[1]],G=[M[0]-O[0],M[1]-O[1]];return Fn(M,mn(O,N,Ce(bt(q,G)/Math.max(1e-8,bt(q,q)))))}if(d("response")||d("weight"))for(const[M,{from:O,to:N,strict:q,weight:G}]of n.preferences.entries()){const V=de(Lr(O)),oe=de(Lr(N)),ie=Fn(V,oe);if(ie<5)continue;const W=Math.min(e.styles.response.size,ie*.34/F);if(d("response")&&q){const D=mn(V,oe,(d("weight")?.36:.5)+W*F*.43/ie),Q=Ma(V,D,"response",W);if(ve(Q,"data-preference",O+"-"+N),!U){const ae=Ws(br,O,N);ve(Q,"opacity",e.styles.response.alpha/100*xa(O,N,ae)),vr&&ae<0&&be.insertBefore(Q,vr)}}if(d("weight")){const D=G,Q=Ce(e.styles.weight.size*F,11,20),me=[d("response")&&q?.65:.5,.57,.73,.81,.21,.45,.28].map(re=>mn(V,oe,re)),te=re=>Math.min(...As.map(Se=>Fn(re,Se))),ce=me.filter(re=>te(re)>Q*(1.15+.46*D.length)),ue=ce.find(re=>Ea.every(([Se,$e],Ae)=>M===Ae||Ia(re,Se,$e)>Q*.87)&&(!d("response")||!q||Fn(re,mn(V,oe,.36))>W*F*.58+Q*.55))??ce[0]??me.reduce((re,Se)=>te(re)>=te(Se)?re:Se);As.push(ue),Pa(ue[0],ue[1],D,Q,"weight",b("weight"),je("paper"),.86)}}if(Jn){const M=ke(n.corners.length);U||M.sort((O,N)=>Xt[N]-Xt[O]);for(const O of M){const N=n.corners[O],[q,G]=de(N),V=n.payoffLabels[O],oe=c()?gr*(N[1]?-1:1):ht?gr*(O?1:-1):0;Pa(q,U?Ce(G+oe,Vn,T-Vn):G,V,Vn,"payoffLabels",b("payoffLabels"),je("paper"),.84)}}const $a=de(e.p);U||P(Un,E,Ea),d("trace")&&e.styles.trace.initial&&n.active&&er($a,"lead",{"data-dot":!0,"data-start":"highlight"});let Gr=null;if(d("tracker")&&n.active&&d("trace")){Gr=er($a,"tracker",{"data-dot":!0});const M=xe(null,"circle",{r:e.styles.tracker.size*F*2.1,fill:b("tracker"),opacity:.15});Gr.prepend(M)}return{...Yt,playMarker:()=>{const M=w();Ur.forEach(O=>O(M)),Gr&&(ve(Gr,"visibility",M===0?"hidden":"visible"),ve(Gr,"transform","translate("+on(de(_(n)))+")"))}}}function Rn(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function bi(e,n,t){if(e===0)return Rn(n,t[2],t[1]);if(n===0)return Rn(e,t[2],t[0]);if(e+n===1)return Rn(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const c=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*c?0:i}const Hs=[0,1,2];function Sg(e){for(let n=1;n<=1e15;n*=10){const t=e.map(r=>Math.round(r*n));if(t.some(r=>Math.abs(r)>Number.MAX_SAFE_INTEGER/4))break;if(t.every((r,o)=>r/n===e[o]))return{values:t,scale:n}}return{values:e,scale:1}}function Pg([e,n]){const{values:t,scale:r}=Sg(e),o=Hs.map(a=>t[2*a]),s=Hs.map(a=>t[2*a+1]),i=Hs.map(a=>n[2*a+1]-n[2*a]);return{left:o,right:s,scale:r,g:i,difference:(a,u,l)=>Rn(l,o[a]-o[u],s[a]-s[u])/r}}function ta(e){const n=e.map(o=>{const[s,i="0"]=String(o).split("e"),[c,a=""]=s.split(".");return{mantissa:BigInt(c+a),power:Number(i)-a.length}}),t=Math.min(...n.map(o=>o.power));return{scaled:n.map(({mantissa:o,power:s})=>o*10n**BigInt(s-t)),exponent:t}}function wo(e){return ta(e).scaled}function fl(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function ks(e,n,t,r){const o=[];function s(u){const l=[],p=[],f=[];for(const d of e(u))f.some(m=>n(m,d))||f.push(d);for(const d of f){if(f.some(g=>g!==d&&n(g,d)))continue;const m=t(d);if(m){l.push(m);continue}const y=o.find(g=>n(g.region,d)&&n(d,g.region))?.group??r(d,u);u&&o.push({region:d,group:y}),p.push(y)}return{points:l,sets:p}}const{points:i,sets:c}=s(!0);let a;return{ne:i,sets:c,supportTies:()=>a??=s(!1)}}const Pc=[0,1,"both"];function Oc(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),c=s(r);if(i&&c)return[0,1];if(t===r)return;const a=t===0?0:r===0?1:t/(t-r);if(i)return[0,a];if(c)return[a,1];if(n==="both"&&t<0!=r<0)return[a,a]}function Og(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function Eg(e,n,t){const r=[];for(const o of Pc)for(const s of Pc){const i=Oc(o,s,e[1],n[1],t),c=Oc(s,o,e[0],n[0],t);!i||!c||r.push([i,c])}return r}const Ys=e=>String(Number(e.toPrecision(8)));function Ig(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,c=e.map(([u,l],p)=>{const f=p?"y":"x";return u===l?f+" = "+Ys(u):Ys(u)+" ≤ "+f+" ≤ "+Ys(l)}).join(", "),a=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:c,at:a,points:i?[a(0,0),a(1,0),a(1,1),a(0,1)]:[a(0),a(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function $g(e,n){return ks(t=>Eg(e,n,t),Og,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,Ig)}const Ng=[0,1,"both"],vi=[0,1,2],jg=[[1,0],[0,1],[0,0]];function Tg(e,n,t,r){const o=[];for(let s=1;s<8;s++){const i=vi.filter(l=>s&1<<l),c=i[0];let a=0,u=1;for(const l of vi){if(l===c)continue;const p=i.includes(l);if(!p&&!r)continue;const f=e[c]-e[l],d=n[c]-n[l];if(f===0&&d===0)continue;if(f<0&&d<0||p&&f>0&&d>0){a=2;break}if(!p&&f>=0&&d>=0)continue;const m=f===0?0:d===0?1:f/(f-d);(p||f<0)&&(a=Math.max(a,m)),(p||d<0)&&(u=Math.min(u,m))}if(!(a>u))for(const l of Ng){const p=l==="both"?a:Math.max(a,l),f=l==="both"?u:Math.min(u,l);if(p>f)continue;const d=h=>l==="both"?h===0:!r||(l===1?h>=0:h<=0),m=[];for(const h of i)if(d(t[h])&&m.push({xy:jg[h],support:1<<h,gain:t[h]}),!(!r&&l!=="both"))for(const y of i){if(y<=h||!(t[h]<0&&t[y]>0||t[y]<0&&t[h]>0))continue;const g=t[y]/(t[y]-t[h]);m.push({xy:[h===0?g:0,h===1?g:y===1?1-g:0],support:1<<h|1<<y,gain:0})}m.length&&o.push({vertices:m,lo:p,hi:f,mask:s,accepts:d})}}return o}function Ag(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function Fg(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:c}=e,a=r.map(z=>z.xy),u=a.length,l=u===3&&o<s,p=u>=3||u===2&&o<s;if(u>=3&&!l){const z=[0,1].map(k=>a.reduce((P,E)=>P+E[k],0)/u),x=([k,P])=>Math.atan2(P-z[1],k-z[0]);a.sort((k,P)=>x(k)-x(P))}const f=(z,x=z,k=x)=>{let P=a[0];u>1&&(P=mn(P,a[1],z)),u>2&&(P=mn(P,u===3?a[2]:mn(a[3],a[2],z),x));const[E,j]=P,I=u===1?z:l?k:x;return[E,i&4?Math.min(1-E,j):1-E,o+(s-o)*I]},d=a.map(z=>[...z,o]),m=a.map(z=>[...z,s]),h=o===s?d:[...d,...l?m:m.reverse()],y=z=>String(Number(z.toPrecision(8))),g=z=>"("+z.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let w;l?w="All strategy profiles":u===1?w="(p, q) = "+g(a[0])+", "+b:u===2&&p?w="(p, q) on "+g(a[0])+" – "+g(a[1])+", "+b:u===2?w=g(h[0])+" – "+g(h[1]):(w="y = "+y(o),t&&n.some(z=>z!==0)&&(w+=o?", Right is optimal":", Left is optimal"));const _=vi.filter(z=>r.some(x=>x.support&1<<z));let S;return _.length===1?S=[2*_[0],2*_[0]+1]:_.length===2&&o===s&&(o===0||o===1)&&(S=[2*_[0]+o,2*_[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(p?" surface":" segment"),formula:w,at:f,points:h,area:p,region:l?"prism":p?"polygon":void 0,edge:S,contains:([z,x,k])=>o<=k&&k<=s&&z>=0&&x>=0&&z+x<=1&&(z===0||!!(i&1))&&(x===0||!!(i&2))&&(z+x===1||!!(i&4))&&c(bi(z,x,n))}}function Zg(e,n,t){return ks(r=>Tg(e,n,t,r),Ag,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>Fg(r,t,o))}const st={n:0n,d:1n},xs={n:1n,d:1n},Cn=[st,xs],ra={num:[0n,1n],den:[1n,0n]},vt=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),At=e=>fl(e.n,e.d),qn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),ko=(e,[n,t]=Cn)=>qn(n,e)<=0&&qn(e,t)<=0;function pl(e,n){const t=qn(e[0],n[0])>0?e[0]:n[0],r=qn(e[1],n[1])<0?e[1]:n[1];if(qn(t,r)<=0)return[t,r]}const oa=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function dl(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function _t(e,n){const t=dl(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function wi(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=wo([t,1]);return _t((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const ml=([e,n,t,r])=>[e,t,n,r],St=([e,n],t)=>e*t.d+n*t.n,Zn=([e,n,t,r],o)=>[St([e,n],o),St([t,r],o)],Cg=([e,n])=>n?_t(-e,n):void 0;function gt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Cn:void 0;const r=_t(-e,n);if(!t&&e>=0n&&e+n>=0n)return Cn;if(ko(r))return t?[r,r]:n>0n?[r,xs]:[st,r]}function sa(e){const n=Cn.slice();for(const t of e){const r=Cg(t);r&&ko(r)&&!n.some(o=>!qn(r,o))&&n.push(r)}return n.sort(qn)}function ki([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return vt(t?_t(-e,t):_t(-n,r));const o=[e,n,t,r].reduce(dl)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function On(e,n){return _t(St(e.num,n),St(e.den,n))}function Ec(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=wo([r?t+o:t-o,1]),c=St(n.den,e[0])>0n===r?1n:-1n,a=gt([c*(s*n.den[0]-i*n.num[0]),c*(s*n.den[1]-i*n.num[1])],!1);return a&&pl(e,a)}const xi=(e,n)=>!!St(e.den,n)&&ko(On(e,n));function hl({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function Lg(e,n,t){const r=[0n,0n,0n];function o(s,[i,c],[a,u]){r[0]+=s*i*a,r[1]+=s*(i*u+c*a),r[2]+=s*c*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function Ic(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function Rg([e,n,t],r){if(!t)return n?[_t(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[_t(-n,2n*t)];let s=Ic(o),i=1n;if(s*s!==o){const c=u=>u.toString(2).length,a=64+2*Math.max(...r.flat().map(c))+Math.max(c(t),c(n));i<<=BigInt(a),s=Ic(o*i*i)}return[-s,s].map(c=>_t(-n*i+c,2n*t*i))}const Go="xyz",_i=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(At(e));function $c(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+Go[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?_i({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function Dg(e,n,t){const o=ke(97).map(s=>wi(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,c],den:[a,u]}=s,l={num:[-i,a],den:[c,-u]},p=On(s,n),f=On(s,t);for(let d=1;d<96;d++)o.push(On(l,wi(p,f,d/96)))}return o.sort(qn).filter((s,i)=>!i||qn(s,o[i-1]))}function Ug({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],c=i.some(b=>b.some(w=>w.den[1])),a=!!o,u=(b,w)=>b.map(_=>At(On(_,w))),l=(b,w=b)=>{const _=wi(n,t,b),S=u(r,_);return o?S.map((z,x)=>r[x]===o[x]?z:z*(1-w)+At(On(o[x],_))*w):S},p=[_i(n)+" ≤ "+Go[e]+" ≤ "+_i(t)],f=[];for(const[b,w]of r.entries()){if(b===e)continue;const _=o?.[b]??w,S=$c(w,e),z=_===w?Go[b]+" = "+S:S+" ≤ "+Go[b]+" ≤ "+$c(_,e);w.num[1]||w.den[1]||_.num[1]||_.den[1]?f.push(z):p.push(z)}const d=c?Dg(i.flat(),n,t):[n,t],m=d.map(b=>u(r,b));o&&m.push(...d.reverse().map(b=>u(o,b)));const h=([b,w,_])=>4*b+2*w+_,y=!a&&m[0].every((b,w)=>w===e||(b===0||b===1)&&m.at(-1)[w]===b),g=o&&r.some((b,w)=>b===o[w]&&b.den[1]);return{name:(s?"Nash":"Rest")+(a?" surface":c?" curve":" segment"),formula:p.join(", "),equations:f,area:a,region:a?g?"ruled":"polygon":void 0,at:l,points:m,edge:y?[h(m[0].map((b,w)=>w===e?0:b)),h(m[0].map((b,w)=>w===e?1:b))]:void 0,contains:b=>{if(b[e]<At(n)||b[e]>At(t))return!1;let w=[n,t];for(let _=0;_<3;_++){if(!(b[_]>=0&&b[_]<=1))return!1;const S=r[_],z=o?.[_]??S;if(!S.num[1]&&!S.den[1]&&!z.num[1]&&!z.den[1]){if(b[_]<At(On(S,n))||b[_]>At(On(z,n)))return!1;continue}if(w=Ec(w,S,b[_],!0),w&&(w=Ec(w,z,b[_],!1)),!w)return!1}return!0}}}function qg(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:ke(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const lr=[0,1,2],is=e=>lr.filter(n=>n!==e),Nr=(e,n,t)=>n<t?e:ml(e),as=e=>!e.some(Boolean),Gg=[0n,0n,0n,0n],Qn=([e,n])=>!qn(e,n);function _s(e){return{axis:0,range:[e[0],e[0]],lower:e.map(vt)}}function tr(e,n,t){const r=t.map(vt);return r[e]=ra,{axis:e,range:n,lower:r}}function zi(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function Bg(e,n){const t=n[e.axis];return ko(t,e.range)?e.lower.every((r,o)=>{const s=qn(On(r,t),n[o]);return e.upper?s<=0&&qn(n[o],On(e.upper[o],t))<=0:!s}):!1}function Jg(e,n){const[t,r]=n.range,o=Qn(n.range)?[t]:[t,r,oa(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(c=>Bg(e,i.map(a=>On(a,c)))))}function Vg(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):Gg;for(const o of Cn)for(const s of Cn)for(const i of Cn){const c=[o,s,i];lr.every(a=>{const[u,l]=is(a);return St(Zn(r(a,c[a]),c[u]),c[l])>=0n})&&t.push(_s(c))}for(const o of lr){const[s,i]=is(o);for(const c of Cn)for(const a of Cn){if(St(Zn(e[o],c),a))continue;const u=Zn(Nr(r(s,c),i,o),a),l=Zn(Nr(r(i,a),s,o),c);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const p=gt(u,!1),f=gt(l,!1);if(!p||!f)continue;const d=pl(p,f);if(d){const m=[st,st,st];m[s]=c,m[i]=a,t.push(tr(o,d,m))}}}for(const o of lr)for(const s of Cn)t.push(...Mi(e,o,s,r(o,s),!1));for(const o of Kg(e))o.lower.some((i,c)=>(!o.upper||i===o.upper[c])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*gl(e,n){const t=sa(n.flatMap(hl)),r=o=>n.every(s=>xi(s,o));for(const[o,s]of t.entries())r(s)&&(yield _s(n.map(i=>On(i,s)))),o&&r(oa(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*Mi(e,n,t,r,o){const[s,i]=is(n),c=gt(Zn(Nr(e[i],n,s),t),!0),a=gt(Zn(Nr(e[s],n,i),t),!0);if(!c||!a)return;const u=[st,st,st];if(u[n]=t,u[s]=c[0],u[i]=a[0],Qn(c)&&Qn(a)){const g=St(Zn(r,u[s]),u[i]);(o?!g:g>=0n)&&(yield _s(u));return}if(Qn(c)||Qn(a)){const g=gt(Qn(c)?Zn(r,u[s]):Zn(ml(r),u[i]),o);g&&(yield tr(Qn(c)?i:s,g,u));return}const[l,p,f,d]=r,m=g=>zi(tr(s,g,u),i,vt(st),vt(xs));if(as(r)||!o&&[l,l+p,l+f,l+p+f+d].every(g=>g>=0n)){yield m(Cn);return}const h=ki(r);if(!h){const g=gt([l,p],o);if(!g)return;u[s]=g[0],yield Qn(g)?tr(i,Cn,u):m(g);return}const y=sa([[l,p],[l+f,p+d]]);if(o){const g=u.map(vt);g[s]=ra,g[i]=h,yield*gl(s,g)}for(const[g,b]of y.entries()){const w=Zn(r,b);if(o?!w.some(Boolean):g===0||g===y.length-1){const k=gt(w,o);u[s]=b,k&&(yield tr(i,k,u))}if(!g||o)continue;const _=[y[g-1],b],S=gt(Zn(r,oa(..._)),!1);if(!S)continue;const z=k=>!k.n||k.n===k.d?vt(k):h,x=tr(s,_,u);Qn(S)?(x.lower[i]=z(S[0]),yield x):yield zi(x,i,z(S[0]),z(S[1]))}}function*Kg(e){const n=lr.filter(f=>!as(e[f]));if(n.length===1){const f=n[0];for(const d of Mi(e,f,st,e[f],!0))yield Qn(d.range)?tr(f,Cn,d.lower.map(m=>On(m,d.range[0]))):zi(d,f,vt(st),vt(xs));return}const t=lr.find(f=>as(e[f]))??1,[r,o]=is(t),s=Nr(e[o],t,r),i=Nr(e[r],t,o),c=([f,d,m,h])=>[[f,d],[m,h]];for(const f of sa([...c(s),...c(i)]))(!Zn(s,f).some(Boolean)||!Zn(i,f).some(Boolean))&&(yield*Mi(e,t,f,e[t],!0));const a=ki(s),u=ki(i);if(!a||!u)return;const l=lr.map(f=>f===t?ra:f===r?a:u),p=Lg(e[t],a,u);if(!p.some(Boolean))yield*gl(t,l);else for(const f of Rg(p,l.flatMap(hl)))ko(f)&&xi(a,f)&&xi(u,f)&&(yield _s(l.map(d=>On(d,f))))}function Wg(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every(as)?qg():ks(t=>Vg(n,t),Jg,t=>Qn(t.range)?t.lower.map(r=>At(On(r,t.range[0]))):void 0,Ug)}const Ct=[0,1,2],Hg=Ct.map(e=>Ct.map(n=>BigInt(e===n))),Xr=([e,n,t])=>e+n+t,yl=e=>e.map(n=>fl(n,Xr(e)));function Yg(e,n){const t=[];for(let r=1;r<8;r++){const o=l=>!!(r&1<<l),s=Ct.find(o),i=Ct.map(l=>({row:Ct.map(p=>e[3*s+p]-e[3*l+p]),tie:o(l)})).filter(({row:l,tie:p})=>(n||p)&&l.some(Boolean)),c=l=>l.every((p,f)=>p===0n||p>0n&&o(f))&&i.every(({row:p,tie:f})=>{const d=p[0]*l[0]+p[1]*l[1]+p[2]*l[2];return f?d===0n:d>=0n}),a=[...Hg,...i.map(l=>l.row)],u=[];for(const[l,[p,f,d]]of a.entries())for(const[m,h,y]of a.slice(0,l)){let g=[f*y-d*h,d*m-p*y,p*h-f*m];Xr(g)!==0n&&(Xr(g)<0n&&(g=g.map(b=>-b)),c(g)&&(u.some(b=>g.every((w,_)=>w*Xr(b)===b[_]*Xr(g)))||u.push(g)))}u.length&&t.push({vertices:u,accepts:c})}return t}function Xg({vertices:e},n){const t=e.map(yl),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,p=l)=>mn(mn(r,o,l),s,p),contains:l=>l.every(p=>p>=0&&p<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(p=>Number(p.toPrecision(8))).join(", ")+")"),c=l=>mn(r,o,l),a=r.map((l,p)=>Math.abs(l-o[p])),u=a.indexOf(Math.max(...a));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:c,contains:l=>{const p=(l[u]-r[u])/(o[u]-r[u]);return p>=0&&p<=1&&c(p).every((f,d)=>Math.abs(f-l[d])<=1e-14)}}}function Qg(e){const{scaled:n,exponent:t}=ta(e),r=(s,i,c)=>n[3*s+c]-n[3*i+c],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,differences:Ct.map(s=>Ct.map(i=>Ct.map(c=>o(r(s,i,c))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,...ks(s=>Yg(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?yl(s[0]):void 0,Xg)}}function e1({kind:e,payoffs:n}){const t=n.map(k=>k.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:c,slots:a}=dt(e),u=ke(a()).map(i),l=(k,P,E)=>k[2*P]*(1-E)+k[2*P+1]*E;function p(k){const[P,E,j]=k,[I,T]=t;if(s())return[[I[0]*P+I[1]*E+I[2]*j,I[3]*P+I[4]*E+I[5]*j,I[6]*P+I[7]*E+I[8]*j]];if(r())return[[l(I,0,E),l(I,1,E)],[T[0]*(1-P)+T[2]*P,T[1]*(1-P)+T[3]*P]];if(o()){const R=Math.max(0,1-(P+E));return[[l(I,0,j),l(I,1,j),l(I,2,j)],[T[0]*P+T[2]*E+T[4]*R,T[1]*P+T[3]*E+T[5]*R]]}const U=k.map(()=>[0,0]),K=k.length;for(let R=0;R<2**K;R++){const F=u[R];for(let C=0;C<K;C++){let fe=t[C][R];for(let ee=0;ee<K;ee++)C!==ee&&(fe*=F[ee]?k[ee]:1-k[ee]);U[C][F[C]]+=fe}}return U}const f=e==="cube"?ta(t.flat()):void 0,d=[[],[],[]];function m(k,P,E){if(!f)return t[k][E]-t[k][P];const{scaled:j,exponent:I}=f,T=j[8*k+E]-j[8*k+P];return d[k].push(T),I?+(T+"e"+I):Number(T)}const h=e==="simplex"?Qg(t[0]):void 0;function y(){const k=[];for(let P=0;P<a();P++)for(let E=P+1;E<a();E++){if(h){k.push([P,E,h.midpoint(P,E),0]);continue}const j=u[P],I=u[E],T=ke(j.length).filter(U=>j[U]!==I[U]);if(T.length===1){const U=T[0];k.push([P,E,m(U,P,E),U])}}return k}const g=ke(a()).map(c),b=y(),w=k=>String(le(k,3)||Number(k.toPrecision(3))),_=g.map((k,P)=>s()?w(t[0][4*P]):"("+t.map(E=>w(E[P])).join(", ")+")"),S=b.map(([k,P,E])=>({from:E<0?P:k,to:E<0?k:P,strict:E!==0,weight:w(Math.abs(E))})),z=e==="square"||e==="cube"?t.map((k,P)=>b.filter(([,,,E])=>E===P).map(([,,E])=>E)):[],x={matrices:t,payoffs:p,corners:g,edges:b,payoffLabels:_,preferences:S,binaryGains:z};if(e==="square"){const k=z.map(E=>E[0]),P=z.map(E=>E[1]);return{...x,kind:e,low:k,high:P,...$g(k,P)}}if(e==="prism"){const k=Pg(t);return{...x,kind:e,gains:k,...Zg(k.left,k.right,k.g)}}return e==="cube"?{...x,kind:e,exactGains:()=>d,...Wg(d)}:{...x,kind:e,...h}}const yt=e=>Math.log(e)-Math.log1p(-e),Fo=7200,bl=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function Te(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function vl(e,n){return(t,r,o,s=0)=>{const i=e(r,s),c=n(t,s),a=e(r+o*c/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),p=n(t+o*a/2,s+o/2),f=e(r+o*p,s+o),d=n(t+o*l,s+o);return[t+o*(i+2*a+2*l+f)/6,r+o*(c+2*u+2*p+d)/6]}}function ia(e,n,t,r,o=1/64){const[s,i]=e,c=Rn(i,t[0],r[0]),a=Rn(s,t[1],r[1]),u=s===0||s===1||t[0]===0&&r[0]===0,l=i===0||i===1||t[1]===0&&r[1]===0;if((u||c===0)&&(l||a===0))return()=>e;if(u||l||t[0]===r[0]&&t[1]===r[1]){const y=yt(s),g=yt(i);return b=>{if(b<=0)return e;const w=Math.min(b,n);return[u?s:Te(y+w*c),l?i:Te(g+w*a)]}}const p=(i===1-s||s===1-i)&&t[0]===-r[1]&&r[0]===-t[1],f=y=>Rn(Te(y),t[0],r[0]),d=y=>p?-f(-y):Rn(Te(y),t[1],r[1]),m=bl(t,r),h=m>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return wl(e,n,o,m,[yt(s),p?-yt(s):yt(i)],f,d,(y,g)=>[Te(y),Te(g)],h)}function wl(e,n,t,r,o,s,i,c,a=!1){const u=vl(s,i),l=s(o[1],0),p=i(o[0],0),f=Math.abs(l)>=Math.abs(p)?d=>(d[0]-o[0])*Math.sign(l):d=>(d[1]-o[1])*Math.sign(p);return mo(e,n,t,r,o,(d,m,h)=>u(d[0],d[1],m,h),(d,m)=>c(d[0],d[1],m),a?f:void 0)}function po(e){return(n,t)=>{const r=(a,u)=>n.map((l,p)=>l+u*a[p]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),c=e(r(i,t));return n.map((a,u)=>a+t*(o[u]+2*s[u]+2*i[u]+c[u])/6)}}function mo(e,n,t,r,o,s,i,c){c&&(t=Math.min(t,1/r));const a=c?1e-13:1e-10;function u(l,p,f){const d=s(l,p,f);if(p*r<=(c?1/256:1/32))return d;const m=p/2,h=s(l,m,f),y=s(h,m,f+m);if(d.every((b,w)=>Math.abs(b-y[w])<=a))return y;const g=u(l,m,f);return u(g,m,f+m)}return aa(e,n,t,o,u,i,c)}function aa(e,n,t,r,o,s,i){const c=Math.floor(n/t),a=[r];let u;for(let p=0;p<c;p++){if(a.push(o(a[p],t,p*t)),!i||i(a[p])>=0||i(a[p+1])<0)continue;let f=0,d=t;for(let m=0;m<48;m++){const h=(f+d)/2;i(o(a[p],h,p*t))<0?f=h:d=h}u=p*t+d;break}const l=p=>{if(p<=0)return e;let f=Math.min(p,n);u&&f>u&&(f%=u);const d=Math.floor(f/t),m=f-d*t;return s(m?o(a[d],m,d*t):a[d],f)};return l.period=u,l}function n1([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function t1(e,n,t,r,o){return ct(e,n,s=>ia(s,e,t,r),Math.max(18,9*bl(t,r)),o)}function ct(e,n,t,r=18,o=!1){const s=r*e>Fo,i=Math.ceil(Math.min(Fo,r*e)/n),c=n*i,a=new WeakMap;function u(f){const d=t(f),m=Array.from({length:n+1},(h,y)=>d(e*(y/n)));return a.set(m,{at:d}),m}function l(f){const d=a.get(f);return!d||i===1?f:d.line??=Array.from({length:c+1},(m,h)=>h%i===0?f[h/i]:d.at(e*(h/c)))}function p(f){const d=a.get(f);if(!d)return f;if(d.lap)return d.lap;if(s&&d.at.period){const m=d.at.period,h=Math.min(Fo,Math.ceil(r*m));d.lap=Array.from({length:h+1},(y,g)=>d.at(m*(g/h)))}else{const m=o?n1(f[0]):1/0,h=l(f);d.lap=m<e?[...h.slice(0,Math.ceil(m*c/e)),d.at(m)]:h}return d.lap}return{drawingLimited:s,drawingLimitedFor(f,d){if(!s||f.every(h=>h===f[0]))return!1;const m=!d&&a.get(f)?.at.period;return m?r*m>Fo:r*e>c},sample:u,line:l,portrait:p,position:(f,d)=>a.get(f)?.at(d)??f[0]}}function Xs(e,n,t){return Rn(n,Rn(t,e[0],e[1]),Rn(t,e[2],e[3]))}const kl=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function zs(e){const n=e.exactGains();return kl.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(c=>c?c>0?r:2n-r:o),i=n.map(([c,a,u,l],p)=>{const[f,d]=s.filter((m,h)=>h!==p);return BigInt(t[p])*((2n-f)*((2n-d)*c+d*a)+f*((2n-d)*u+d*l))});if(i.some((c,a)=>t[a]&&c!==i[t.indexOf(1)]))return!1}return!0})}function ho(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function xl(e,n){const t=ho(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function r1(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(m,h,y)=>[Xs(t,h,y),Xs(r,m,y),Xs(o,m,h)],c=([m,h,y])=>i(m,h,y);function a(m,h){if(m.every((g,b)=>g===0||g===1||h[b]===0))return!0;if(m.some((g,b)=>g!==0&&g!==1&&Math.abs(h[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(g=>g.every((b,w)=>b===m[w]))||y.sets.some(g=>g.contains?.(m))}function u(m){const h=c(m);return a(m,h)?[0,0,0]:m.map((y,g)=>y===0||y===1?0:y*(1-y)*h[g])}function l(m,h,y,g){const[b,w]=[0,1,2].filter(x=>x!==h);function _(x){const k=[x,x,x];k[h]=m[h];const P=c(k);return[P[b],P[w]]}const S=ia([m[b],m[w]],y,_(0),_(1),g),z=x=>{if(x<=0)return m;const k=m.slice();return[k[b],k[w]]=S(x),k};return z.period=S.period,z}const p=m=>m.map(Te);let f;function d(m,h,y=1/128){const g=c(m);if(a(m,g))return()=>m;const b=m.findIndex((x,k)=>x===0||x===1||n[k].every(P=>P===0));if(b>=0)return l(m,b,h,y);const w=m.map(yt);if(n.every(x=>x.every(k=>k===x[0])))return x=>x<=0?m:w.map((k,P)=>Te(k+Math.min(x,h)*g[P]));const _=xl(f??=zs(e),m),S=(x,k,P)=>_(i(Te(x),Te(k),Te(P)));function z(x,k){const P=x[0],E=x[1],j=x[2],I=k/2,T=S(P,E,j),U=S(P+I*T[0],E+I*T[1],j+I*T[2]),K=S(P+I*U[0],E+I*U[1],j+I*U[2]),R=S(P+k*K[0],E+k*K[1],j+k*K[2]),F=[0,0,0];for(let C=0;C<3;C++)F[C]=x[C]+k*(T[C]+2*U[C]+2*K[C]+R[C])/6;return F}return mo(m,h,y,s,_(w),z,p)}return{differences:c,field:u,solve:d,speed:s}}function o1(e,n,t){const{field:r,solve:o,speed:s}=r1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}const ca=[0,1,2],Jr=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function _l({delta:e},n){const t=wo(n);for(const r of ca){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function Qs([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function s1({delta:e}){const n=ca.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function i1(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&s1(e);function o(u){const l=u.indexOf(Math.max(...u));let p=!1;for(const d of ca){if(!u[d]||d===l)continue;const m=n[d][l],h=Jr(m,u);if(h!==0){if(Math.abs(h)>8*Number.EPSILON*Jr(m.map(Math.abs),u))return!1;p=!0}}if(!p)return!0;const f=e.supportTies();return f.points.some(d=>d.every((m,h)=>m===u[h]))||f.sets.some(d=>d.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(m,h)=>u[m]*u[h]*Jr(n[m][h],u),p=l(0,1),f=l(0,2),d=l(1,2);return[u[0]?p+f:0,u[1]?d-p:0,u[2]?-f-d:0]}const i=u=>{const l=Qs(u);return[Jr(n[0][2],l),Jr(n[1][2],l)]},c=po(i);function a(u,l,p=1/128){if(o(u))return()=>u;const f=_l(e,u);if(f){let h=function([j]){const I=[0,0,0],T=Te(j);return I[y]=_*T,I[g]=S*T,I[b]=Te(-j),I};const{i:y,j:g,k:b,mass:w,a:_,b:S}=f,z=n[u[y]?y:g][b],x=_*z[y]+S*z[g],k=z[b],P=Math.log(w)-Math.log(u[b]);if(k===x)return j=>j<=0?u:h([P+Math.min(j,l)*k]);const E=po(([j])=>[x*Te(j)+k*Te(-j)]);return mo(u,l,p,Math.max(Math.abs(x),Math.abs(k)),[P],E,h)}const d=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(h=>h.every(y=>y===h[0])))return h=>h<=0?u:Qs(d.map((y,g)=>y+Math.min(h,l)*n[g][2][0]));let m;if(r){const h=i(d),y=Math.abs(h[0])>Math.abs(h[1])?0:1;m=g=>(g[y]-d[y])*Math.sign(h[y])}return mo(u,l,p,t,d,c,Qs,m)}return{field:s,solve:a,speed:t}}function a1(e,n,t){const{field:r,solve:o,speed:s}=i1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}function c1([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function u1(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(c1(e).every(h=>h===0))return()=>e;const c=h=>o+i*Math.exp(-h),a=h=>i*Math.exp(-h)/c(h),u=h=>Math.min(n,h),l=yt(s);if(r===1)return h=>h<=0?e:[1,0,Te(l-2*u(h))];if(r===0)return h=>{if(h<=0)return e;const y=c(u(h));return[0,o/y,Te(l-3*Math.log(y))]};if(s===0||s===1)return h=>{if(h<=0)return e;const y=u(h),g=r*Math.exp((2-4*s)*y),b=g+c(y),w=g/b;return[w,i===0?1-w:Math.min(1-w,o/b),s]};const p=vl((h,y)=>2-4*Te(h)+a(y),(h,y)=>3*a(y)*Te(-h)-2*Te(h)),f=Math.floor(n/t),d=new Float64Array(f+1),m=new Float64Array(f+1);d[0]=yt(r),m[0]=l;for(let h=0;h<f;h++)[d[h+1],m[h+1]]=p(d[h],m[h],t,h*t);return h=>{if(h<=0)return e;const y=u(h),g=Math.floor(y/t),b=y-g*t,[w,_]=b?p(d[g],m[g],b,g*t):[d[g],m[g]],S=Te(w);return[S,(1-S)*(o/c(y)),Te(_)]}}const l1=[0,1,2];function f1({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>(Math.max(...u)-Math.min(...u))/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function c([u,l,p]){const f=Math.max(0,1-(u+l)),d=u*l*o(0,1,p);return[d+u*f*o(0,2,p),-d+l*f*o(1,2,p),p*(1-p)*bi(u,l,r)]}function a(u,l,p=1/128){if(c(u).every(F=>F===0))return()=>u;const[f,d,m]=u,h=[f,d,Math.max(0,1-(f+d))],y=l1.filter(F=>h[F]>0),g=yt(m),b=[];for(const F of y){const C=b.find(([fe])=>e[F]===e[fe]&&n[F]===n[fe]);C?C.push(F):b.push([F])}if(b.length===1){const F=bi(f,d,r);return C=>C<=0?u:[f,d,Te(g+Math.min(C,l)*F)]}if(b.length===2){const[[F],[C]]=b,fe=b.map(Be=>Be.reduce((rn,En)=>rn+h[En],0)),ee=b.map((Be,rn)=>Be.reduce((En,Xe)=>En+r[Xe]*(h[Xe]/fe[rn]),0)),Ne=ia([fe[0],m],l,[o(F,C,0),ee[1]],[o(F,C,1),ee[0]],p),Ye=Be=>{if(Be<=0)return u;const[rn,En]=Ne(Be),Xe=[0,0,0];for(const[ln,Bn]of b.entries())for(const gn of Bn)Xe[gn]=(ln?1-rn:rn)*(h[gn]/fe[ln]);return[Xe[0],h[2]?Math.min(1-Xe[0],Xe[1]):1-Xe[0],En]};return Ye.period=Ne.period,Ye}const w=(F,C)=>n[F]-n[C]-(e[F]-e[C]),[_,S,z]=y.sort(w),x=e[z]-e[_],k=n[z]-n[_],P=k===x?0:w(S,_)/(k-x),E=(e[S]-e[_]-P*x)/t,j=h.map(Math.log);function I(F,C){const fe=j[_],ee=j[S]+P*F+E*C,Ne=j[z]+F,Ye=Math.max(fe,ee,Ne),Be=Math.exp(fe-Ye),rn=Math.exp(ee-Ye),En=Math.exp(Ne-Ye),Xe=[0,0,0];return Xe[_]=Be,Xe[S]=rn,Xe[z]=En,Xe}const T=(F,C,fe)=>{const[ee,Ne,Ye]=I(F,fe),Be=ee+Ne+Ye,rn=ee/Be;return[rn,Math.min(1-rn,Ne/Be),Te(C)]};if(m===0||m===1||r.every(F=>F===0)){const F=o(z,_,m);return C=>{if(C<=0)return u;const fe=Math.min(C,l),[ee,Ne]=T(F*fe,g,fe);return[ee,Ne,m]}}const U=F=>o(z,_,Te(F)),K=(F,C)=>{const[fe,ee,Ne]=I(F,C);return(fe*r[0]+ee*r[1]+Ne*r[2])/(fe+ee+Ne)},R=i>8&&E===0&&x<0&&k>0&&r[_]>0&&r[z]<0&&r[_]>=r[S]&&r[S]>=r[z];return wl(u,l,p,i,[0,g],U,K,T,R)}return{field:c,solve:a,speed:i}}function p1(e,n,t,r){const{field:o,solve:s,speed:i}=f1(e);return{field:o,...ct(n,t,c=>r?u1(c,n):s(c,n),r?18:Math.max(18,9*i))}}const Nc=e=>[1-e,e];function He(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],Nc(n[2])]:n.map(Nc)}const Wt=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]),Vr=(e,n,t)=>e[0]*n+e[1]*t,jc=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function zl(e,{player:n,action:t,base:r},o=1){const s=f=>o===1?f:f.map(d=>d*o);if(e.kind==="simplex"){const f=s(e.differences[t][r]);return d=>jc(d[0],f)}if(e.kind==="prism"){const{difference:f,g:d}=e.gains;if(n===1){const y=s(d);return g=>jc(g[0],y)}const m=o*f(t,r,0),h=o*f(t,r,1);return y=>Vr(y[1],m,h)}const[i,c,a,u]=s(e.binaryGains[n]);if(e.kind==="square")return f=>Vr(f[1-n],i,c);const[l,p]=[0,1,2].filter(f=>f!==n);return f=>Vr(f[l],Vr(f[p],i,c),Vr(f[p],a,u))}const nt=e=>Math.max(0,...e.map(Math.abs));function ua(e){const n=e.length,t=e.map((r,o)=>[...r,...ke(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const c=t[i][r];t[i]=t[i].map((a,u)=>a-c*t[r][u])}}return t.map(r=>r.slice(n))}function Ms(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:c,action:a})=>t[c][a]),s=e.axes.map(({player:c,action:a})=>{const u=t.slice();return u[c]=t[c].map((l,p)=>+(p===a)),e.gains(u)}),i=r.map((c,a)=>o.map((u,l)=>u*(s[l][a]-c)-(a===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function Ml(e,{lo:n,hi:t}){const r=ke(1<<n.length).map(a=>Ms(e,n.map((u,l)=>a&1<<l?t[l]:u))),o=a=>{const u=r.map(a);return[Math.min(...u),Math.max(...u)]},s=n.map((a,u)=>o(l=>l.weights[u])),i=n.map((a,u)=>o(l=>l.gain[u])),c=i.map(([a,u],l)=>s.map(([p,f],d)=>{const[m,h]=o(g=>g.conditional[d][l]),y=l===d?e.lambda:0;return[Math.min(p*(m-u),f*(m-u))-y,Math.max(p*(h-a),f*(h-a))-y]}));return{gains:i,jac:c}}function Sl(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function d1(e,n,t){const r=Ms(e,n).jac,o=ua(r)?.map(p=>p.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(nt(e.low),nt(e.high),e.lambda),i=e.rate(n).map(p=>Math.abs(p)+s),c=2*nt(o.map(p=>bt(p,i)));if(!n.some((p,f)=>Math.abs(p-t[f])>c))return!1;const a={lo:n.map(p=>p-c),hi:n.map(p=>p+c)},l=Sl(Ml(e,a).jac,r).map(p=>p.reduce((f,d)=>f+d,0));return o.every(p=>bt(p,l)<.5)}function Tc(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(a=>a===0))return r;const i=ua(Ms(e,r).jac);if(!i)return;const c=i.map(a=>bt(a,s));if(r=r.map((a,u)=>a-c[u]),nt(c)<2e-13*(1+nt(r))&&nt(e.rate(r))<=t)return r}}function Pl(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(nt(n),nt(t),r);function c(f){if(!f.every(Number.isFinite)||nt(e.rate(f))>i){s=!0;return}const d=e.decode(f);o.some(m=>m.every((h,y)=>Math.abs(h-d[y])<1e-12))||o.push(d)}if(e.constant)return c(n.map(f=>f/r)),{points:o,incomplete:s};const a=n.map(()=>0);if(e.centered){c(a);const f=a.length===2&&e.axes[0].player!==e.axes[1].player;if(a.length===1||f){const[d,m]=e.vertices[e.vertices.length-1];if(f?d/r*(m/r)>4:d>2*r){const h=w=>f?m*Math.tanh(w/2)/r:w;let y=0,g=Math.min(746,Math.abs(d)/r);for(let w=0;w<80;w++){const _=(y+g)/2;d*Math.tanh(h(_)/2)>r*_?y=_:g=_}const b=f?[g,h(g)]:[g];c(b),c(b.map(w=>-w))}return{points:o,incomplete:s}}}const u=f=>(Math.abs(f)>746&&(s=!0),Math.max(-746,Math.min(746,f))),l=[{lo:n.map(f=>u(f/r)),hi:t.map(f=>u(f/r))}];let p=0;for(;p<l.length&&p<1800;){const{lo:f,hi:d}=l[p++],m=f.map((E,j)=>(E+d[j])/2),h=f.map((E,j)=>(d[j]-E)/2),y=Ml(e,{lo:f,hi:d}),g=i/r;for(const[E,[j,I]]of y.gains.entries())f[E]=Math.max(f[E],j/r-g),d[E]=Math.min(d[E],I/r+g);if(f.some((E,j)=>E>d[j]))continue;const b=Ms(e,m),w=ua(b.jac);if(w){const E=e.rate(m),j=m.map((R,F)=>R-bt(w[F],E)),I=Sl(y.jac,b.jac),T=I.map(R=>bt(R,h)+i),U=I.map(R=>R.reduce((F,C)=>F+C,0));let K=!0;for(const[R,F]of w.entries()){const C=F.map(Math.abs),fe=bt(C,T);bt(C,U)>=.95&&(K=!1),f[R]=Math.max(f[R],j[R]-fe),d[R]=Math.min(d[R],j[R]+fe)}if(f.some((R,F)=>R>d[F]))continue;if(K){const R=Tc(e,j,i);if(R&&R.every((F,C)=>F>=f[C]-1e-11&&F<=d[C]+1e-11)){c(R);continue}}}const _=f.map((E,j)=>d[j]-E),S=Math.max(..._);if(S<1e-9&&nt(h)<1e-9){const E=Tc(e,m,i);E&&E.every((j,I)=>j>=f[I]-1e-9&&j<=d[I]+1e-9)&&c(E),s=!0;continue}if(S<nt(h)){l.push({lo:f,hi:d});continue}const z=_.indexOf(S),x=(f[z]+d[z])/2,k=d.slice(),P=f.slice();k[z]=P[z]=x,l.push({lo:f,hi:k},{lo:P,hi:d})}return{points:o,incomplete:s||p<l.length}}function la(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function m1(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=wo(e.matrices[r]),c=a=>la(n.map((u,l)=>l===r?[a]:u)).reduce((u,l)=>u+i[l.reduce((p,f)=>2*p+f,0)],0n);return c(o)===c(s)})}function h1(e,n,t,r){const o=t.flatMap(([g,...b],w)=>b.map(_=>({player:w,action:_,base:g}))),s=o.map(g=>zl(e,g)),i=g=>s.map(b=>b(g)),c=t.map((g,b)=>g.map(w=>ke(n[b]).map(_=>+(w===_)))),a=la(c).map(i),u=o.map((g,b)=>Math.min(...a.map(w=>w[b]))),l=o.map((g,b)=>Math.max(...a.map(w=>w[b]))),p=u.every((g,b)=>g===l[b]),f=g=>o.map(({player:b,action:w,base:_})=>Math.log(g[b][w])-Math.log(g[b][_]));function d(g){let b=0;return t.map((w,_)=>{const[S,z]=w;if(w.length===1)return c[_][0];const x=g[b++];if(w.length===2){const U=n[_]===2?[0,0]:[0,0,0];return U[S]=Te(-x),U[z]=Te(x),U}const k=g[b++],P=Math.max(0,x,k),E=Math.exp(-P),j=Math.exp(x-P),I=Math.exp(k-P),T=E+j+I;return[E/T,j/T,I/T]})}function m(g){const b=d(g),w=Wt(e,b);return e.kind==="prism"&&(w[1]=t[0].includes(2)?Math.min(w[1],1-w[0]):1-w[0]),w}function h(g){const b=d(g);return s.map((w,_)=>w(b)-r*g[_])}const y=!p&&m1(e,t,o);return{axes:o,vertices:a,low:u,high:l,constant:p,centered:y,lambda:r,gains:i,encode:f,shares:d,decode:m,rate:h}}function fa(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),p=r.get(l);if(p)return p;const f=h1(e,t,u,n);return r.set(l,f),f}const s=o(t.map(ke)),i=u=>u.map(l=>ke(l.length).filter(p=>l[p]>0)),c=new Map;function a(u){const l=c.get(u);if(l)return l;const p=Pl(u);return p.points=p.points.filter(f=>o(i(He(e,f)))===u?!0:(p.incomplete=!0,!1)),p.points.length||(p.incomplete=!0),c.set(u,p),p}return{sizes:t,full:s,on:o,support:i,restOn:a}}function g1(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=fa(e,n),c=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function a(){const m=t.map(y=>ke(2**y-1).map(g=>ke(y).filter(b=>g+1&1<<b))),h=la(m).map(y=>i(o(y)));return{rest:h.flatMap(y=>y.points),restIncomplete:h.some(y=>y.incomplete)}}function u(m){const h=He(e,m),y=o(s(h)),g=y.encode(h),b=y.gains(h).map((x,k)=>x-n*g[k]),w=t.map(x=>Array(x).fill(0));y.axes.forEach(({player:x,action:k},P)=>{w[x][k]=b[P]});const _=w.map((x,k)=>{const P=x.map(()=>0);for(let E=0;E<x.length;E++)for(let j=0;j<E;j++){const I=h[k][E]*h[k][j]*(x[E]-x[j]);P[E]+=I,P[j]-=I}return P}),S=Wt(e,_),z=b.every(x=>x===0)||S.every(x=>Math.abs(x)<=1e-12*c)&&i(y).points.some(x=>x.every((k,P)=>k===m[P]));return{model:y,u:g,fixed:z,velocity:S}}function l(m){const{velocity:h,fixed:y}=u(m);return y?m.map(()=>0):h}let p;function f(m,h){if(e.kind==="cube"&&m.axes.length===3)return xl(p??=zs(e),h);if(m.axes.length===2&&m.axes[0].player!==m.axes[1].player){const y=He(e,h),[g,b]=m.axes.map(({player:S,action:z})=>y[S][z]),[,w,_]=m.vertices;if((g===1-b||b===1-g)&&w[0]===-w[1]&&_[0]===-_[1])return S=>[S[0],-S[0]]}if(e.kind==="simplex"&&m.axes.length===2){const{delta:y}=e;for(const[g,b,w]of[[0,1,2],[0,2,1],[1,2,0]])if(h[g]===h[b]&&y(g,b,w)===0n&&y(g,b,g)===-y(g,b,b))return _=>(_[b-1]=g===0?0:_[g-1],_)}return y=>y}function d(m,h,y=1/128){const{model:g,u:b,fixed:w}=u(m);if(w)return()=>m;if(g.constant)return S=>{if(S<=0)return m;const z=Math.min(h,S),x=Math.exp(-n*z),k=n*z<Number.EPSILON?z:-Math.expm1(-n*z)/n;return g.decode(b.map((P,E)=>x*P+k*g.low[E]))};const _=f(g,m);return mo(m,h,y,Math.max(c,4*n),_(b),po(S=>_(g.rate(S))),g.decode)}return{field:l,solve:d,speed:c,stationary:a}}function y1(e,n,t,r,o){const s=g1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ct(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Ol(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function El(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=zs(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=ho(n,t);return r&&Ol(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([c])=>{const a=c.slice();return a[o]=a[s]=(c[o]+c[s])/2,a}}}}function Il(e,n){const t=_l(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([c])=>{const a=c[r]+c[o],u=c.slice();return u[r]=s*a,u[o]=i*a,u}}function pa(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function xo(e,n=1,t=1){const r=e.corners.map(m=>He(e,m));let o=0,s=0;const i=r[0].map((m,h)=>{const y=o;o+=m.length;const g=ke(m.length).flatMap(b=>ke(b).map(w=>{const _=zl(e,{player:h,base:w,action:b},t),S=Math.max(...r.map(z=>Math.abs(_(z))));return s=Math.max(s,S/n),{base:w,action:b,gain:_,scale:S}}));return{start:y,end:o,pairs:g}}),c=m=>i.map(({start:h,end:y})=>m.slice(h,y));function a(m,h){let y=!1;for(const[b,{pairs:w}]of i.entries())for(const{base:_,action:S,gain:z,scale:x}of w){if(!h[b][_]||!h[b][S])continue;const k=z(h);if(k!==0){if(Math.abs(k)>32*Number.EPSILON*x)return!1;y=!0}}if(!y)return!0;const g=e.supportTies();return g.points.some(b=>b.every((w,_)=>w===m[_]))||g.sets.some(b=>b.contains?.(m))}function u(m,h){const y=i.flatMap(({pairs:z},x)=>z.filter(({base:k,action:P})=>h(x,k)&&h(x,P)).map(k=>({...k,player:x})));if(y.length!==2)return;const[g,b]=y,w=r.filter(z=>z.every((x,k)=>h(k,x.indexOf(1)))),_=[[1,1],[1,-1]].filter(([,z])=>w.every(x=>x[g.player][g.action]===x[b.player][b.action]!==(z===1)||g.gain(x)===z*b.gain(x))),S=ho(_,y.map(({player:z,action:x})=>m[z][x]));if(S)return z=>{const x=z[g.player],k=z[b.player];return k[b.base]=x[S[1]>0?g.base:g.action],k[b.action]=x[S[1]>0?g.action:g.base],z.flat()}}let l;function p(m,h){if(e.kind==="simplex")return Il(e,m);if(e.kind==="cube"&&m.every(y=>y>0&&y<1)){const y=ho(l??=zs(e),m);return y&&Ol(y)}return u(h,(y,g)=>h[y][g]>0)}function f(m){const h=Wt(e,m);return e.kind==="prism"&&(!m[0][2]||h[0]+h[1]>1)&&(h[0]<h[1]?h[1]=1-h[0]:h[0]=1-h[1]),h}function d(m,h,y,g,b,{maxStep:w=1/0,tolerance:_=2e-10,minScale:S=1e-300}={}){const z=po(k=>b(c(k)));function x(k,P){const E=P/2;if(P>w)return x(x(k,E),E);const j=z(k,P),I=z(z(k,E),E);if(P>1e-13&&I.some((T,U)=>Math.abs(T-j[U])>_*Math.max(T,k[U],S))){const T=x(k,E);return x(T,E)}for(let T=0;T<I.length;T++){const U=I[T]+(I[T]-j[T])/15;U>0&&(I[T]=U)}for(const{start:T,end:U}of i){let K=0;for(let R=T;R<U;R++)K+=I[R];if(K!==1)for(let R=T;R<U;R++)I[R]/=K}return I}return aa(m,h,y,g,x,k=>f(c(k)))}return{pure:r,groups:i,speed:s,coordinates:f,integrate:d,faceAlignment:u,supportStationary:a,supportAlignment:p,split:c}}function Bo(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function b1([e,n,t],r,o,s){if(!t){const g=Bo(e,n,r);return[-g,g,0]}if(!n){const g=Bo(e,t,o);return[-g,0,g]}if(!e){const g=Bo(n,t,s);return[0,-g,g]}const[i,c,a]=pa(r,o,s),u=e*i,l=n*c,p=t*a,f=u+l+p,d=(g,b,w,_,S)=>g>0?b*(S/f)*-Math.expm1(-g):w*(_/f)*Math.expm1(g),m=d(r,e,n,u,l),h=d(o,e,t,u,p),y=d(s,n,t,l,p);return[-m-h,m-y,h+y]}function v1(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=xo(e,n);function c(l){return t.map(({pairs:p},f)=>{const[d,m,h]=p,y=d.gain(l)/n;if(m)return b1(l[f],y,m.gain(l)/n,h.gain(l)/n);const g=Bo(l[f][0],l[f][1],y);return[-g,g]})}function a(l){const p=He(e,l);return i(l,p)?l.map(()=>0):Wt(e,c(p)).map(f=>f===0?0:f)}function u(l,p,f=1/64){const d=He(e,l);if(i(l,d))return()=>l;const m=s(l,d)??(h=>h.flat());return o(l,p,f,m(d),h=>m(c(h)))}return{field:a,solve:u,speed:r}}function w1(e,n,t,r){const{field:o,solve:s,speed:i}=v1(e,n);return{field:o,...ct(t,r,c=>s(c,t),Math.max(18,9*i))}}function Zo(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function k1(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=xo(e,n),{full:i,restOn:c}=fa(e,n);function a(){const{points:m,incomplete:h}=c(i),y=m.filter(g=>!g.includes(1));return{rest:y,restIncomplete:h||y.length!==m.length}}function u(m){return t.map(({pairs:h},y)=>{const[g,b,w]=m[y],[_,S,z]=h,x=_.gain(m)/n;if(!S){const F=Math.exp(Math.min(0,-x)),C=Math.exp(Math.min(0,x)),fe=Zo(g,b,F,C,x)/(F+C);return[-fe,fe]}const k=S.gain(m)/n,P=z.gain(m)/n,[E,j,I]=pa(x,k,P),T=E+j+I,U=Zo(g,b,E,j,x)/T,K=Zo(g,w,E,I,k)/T,R=Zo(b,w,j,I,P)/T;return[-U-K,U-R,K+R]})}function l(m){const h=Wt(e,u(He(e,m))).map(y=>y===0?0:y);return h.every(y=>y===0)?h:h.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&a().rest.some(y=>y.every((g,b)=>g===m[b]))?m.map(()=>0):h}const p=El(e),f=i.constant?i.shares(i.low.map(m=>m/n)):void 0;function d(m,h,y=1/64){if(l(m).every(w=>w===0))return()=>m;const g=He(e,m);if(f)return w=>{if(w<=0)return m;const _=Math.min(h,w),S=Math.exp(-_),z=-Math.expm1(-_);return o(g.map((x,k)=>x.map((P,E)=>S*P+z*f[k][E])))};const b=p(m)??(w=>w.flat());return r(m,h,y,b(g),w=>b(u(w)))}return{field:l,solve:d,speed:f?0:s,stationary:a}}function x1(e,n,t,r,o){const s=k1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ct(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function $l(e,n){const t=xo(e),{pure:r,groups:o,speed:s,faceAlignment:i}=t,c=El(e),a=d=>o.map(({pairs:m},h)=>n(d[h],m,d));function u(d){const m=He(e,d),h=Wt(e,a(m));if(h.every(y=>y===0))return h;if(h.every(y=>Math.abs(y)<=32*Number.EPSILON*s)&&(e.ne.some(y=>y.every((g,b)=>g===d[b]))||e.sets.some(y=>y.contains?.(d)))){for(const[y,{pairs:g}]of o.entries())for(const{base:b,action:w,gain:_,scale:S}of g){const z=_(m);if(m[y][z>0?b:w]>0&&Math.abs(z)>32*Number.EPSILON*S)return h}return d.map(()=>0)}return h}function l(d){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[m,{pairs:h}]of o.entries())for(const[y,g]of d[m].entries()){if(g)continue;if(h.every(({base:w,action:_,gain:S})=>y===_?r.every(z=>S(z)<=0):y===w?r.every(z=>S(z)>=0):!0)){const w=i(d,(_,S)=>_!==m||S!==y);if(w)return w}}}const p=o.every(({pairs:d})=>d.every(({gain:m})=>r.every(h=>m(h)===m(r[0]))));return{...t,field:u,rates:a,constant:p,alignFor:(d,m)=>c(d)??l(m)}}function Nl(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,coordinates:c,field:a,rates:u,constant:l,alignFor:p}=$l(e,n),f=l&&o.map(({pairs:m,start:h,end:y})=>{const g=y-h,b=ke(g).map(()=>Array(g).fill(0));for(const{base:_,action:S,gain:z}of m)b[_][S]=z(r[0]),b[S][_]=-b[_][S];const w=ke(g).sort((_,S)=>b[S][_]);return(_,S)=>{const z=t(_,S,w,b),x=Dt(z);return x===1?z:z.map(k=>k/x)}});function d(m,h,y=1/64){if(a(m).every(w=>w===0))return()=>m;const g=He(e,m);if(f)return w=>w<=0?m:c(f.map((_,S)=>_(g[S],Math.min(w,h))));const b=p(m,g)??(w=>w.flat());return s(m,h,y,b(g),w=>b(u(w)),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:a,solve:d,speed:i}}const _1=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const c=i(t),a=(c>0?e[o]:e[s])*c;r[o]-=a,r[s]+=a}return r},z1=(e,n,[t,r,o],s)=>{const i=s[t][r],c=e.slice();if(e.length===2)c[t]=e[t]*Math.exp(-i*n),c[r]-=e[t]*Math.expm1(-i*n);else{const a=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);c[t]=e[t]*Math.exp(-(2*i+a)*n),c[r]=(e[r]+u)*Math.exp(-a*n),c[o]+=u-(e[t]+e[r]-u)*Math.expm1(-a*n)}return c};function M1(e){return Nl(e,_1,z1)}function S1(e,n,t){const{field:r,solve:o,speed:s}=M1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}const P1=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],c=s*i*i;return c?[-c,c]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:c}of n){const a=c(t);r[s]-=e[i]*a,r[i]+=e[s]*a}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const c=e[s]*r[i]-e[i]*r[s];o[s]-=c,o[i]+=c}return o},O1=(e,n,[t,r,o],s)=>{const i=e.slice(),c=s[t][r];if(e.length===2)return i[r]+=n*c*e[t],i;const a=s[r][o],u=c*e[t]-a*e[o],l=s[t][o]*e[t]+a*e[r];if(u<=0)return i[o]+=n*l,i;const p=a?Math.atan2(u,l)/a:1/0,f=Math.min(n,p),d=a?Math.sin(a*f)/a:f,m=a?2*Math.sin(a*f/2)**2/a:0;return i[r]+=u*d-l*m,i[o]+=l*d+u*m,n>p&&(i[o]+=(n-p)*a*Dt(i)),i};function E1(e){return Nl(e,P1,O1)}function I1(e,n,t){const{field:r,solve:o,speed:s}=E1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}function $1(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const c of t){let a=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];a+=u*l}s+=c*a}return s}function N1(e,n){const t=n.map(i=>ke(i.length).filter(c=>i[c]>0)),r=ke(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?kl:[[1,1],[1,-1]];for(const i of s){if(!ho([i],o))continue;const c=t.map(p=>p.slice());for(const[p,f]of r.entries())i[p]<0&&c[f].reverse();const a=r.filter((p,f)=>i[f]);if(!j1(e,c,a))continue;const[u,...l]=a;return p=>{for(const f of l){const[d,m]=c[f];p[f][d]=p[u][c[u][0]],p[f][m]=p[u][c[u][1]]}return p.flat()}}}function j1(e,n,t){const r=e.matrices.map(wo),o=ke(e.corners.length).map(dt(e.kind).actions),s=n.some((i,c)=>i.length===2&&!t.includes(c));for(const i of[0n,1n,2n,3n,4n])for(const c of s?[0n,2n,4n]:[0n]){const a=t.map(p=>{const f=[0n,0n];for(const[d,m]of o.entries()){const h=n[p].indexOf(m[p]);if(h<0)continue;let y=r[p][d];for(let g=0;g<m.length;g++){if(g===p)continue;const b=t.includes(g)?i:c;m[g]===n[g][0]?y*=n[g].length===1?4n:4n-b:m[g]===n[g][1]?y*=b:y=0n}f[h]+=y}return f}),[u,l]=a[0];if(a.some(([p,f])=>u*f!==l*p))return!1}return!0}function T1(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(p=>p.map(f=>f*t)),{groups:o,integrate:s,supportStationary:i}=xo(e,1,t),c=Math.max(...e.matrices.map(p=>Math.max(...p)/Math.min(...p)-1));function a(p){return o.map(({pairs:f},d)=>{const m=p[d],h=m.map(()=>0),y=$1(r[d],p);for(const{base:g,action:b,gain:w}of f){if(!m[g]||!m[b])continue;const _=w(p),S=_>0?m[g]*(m[b]*_/y):m[b]*(m[g]*_/y);h[g]-=S,h[b]+=S}return h})}function u(p){const f=He(e,p);return i(p,f)?p.map(()=>0):Wt(e,a(f))}function l(p,f,d=1/64){const m=He(e,p);if(i(p,m))return()=>p;const y=(e.kind==="simplex"?Il(e,p):N1(e,m))??(g=>g.flat());return s(p,f,d,y(m),g=>y(a(g)),{tolerance:2e-11})}return{field:u,solve:l,speed:c}}function A1(e,n,t){const{field:r,solve:o,speed:s}=T1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}function F1(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,c)=>{const a=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-a+i:i-a+o);return c&&(o=a,s=u),r+t*(a+u)}}function Z1(e,n){return jl(e,n,"ftrl")}function jl(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:c,coordinates:a,supportStationary:u,supportAlignment:l,split:p}=xo(e);function f(h){const y=He(e,h);if(u(h,y))return h.map(()=>0);const g=c.map(({pairs:b},w)=>{const _=y[w],S=_.map(()=>0);for(const{base:z,action:x,gain:k}of b){const P=_[z]*_[x]*k(y);S[z]-=P,S[x]+=P}return S});return Wt(e,g)}function d(h){const y=He(e,h);if(!r&&u(h,y))return Array(t+1).fill(h);const g=r?void 0:l(h,y),b=Oi(o),w=c.map(({pairs:x},k)=>{const P=y[k],E=x.filter(({base:I,action:T})=>P[I]>0&&P[T]>0),j=E.map(({base:I,action:T})=>F1(P[I],P[T],n));return(I,T,U)=>{const K=U&&r?P.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!E.length)return P;let R=!1;const F=E.map(({base:ee,action:Ne,gain:Ye},Be)=>{const rn=Ye(T)+(K?K[Ne]-K[ee]:0);return rn!==0&&(R=!0),j[Be](rn,U)});if(!R)return g?I.slice():I;if(E.length===1){const{base:ee,action:Ne}=E[0],Ye=P.map(()=>0);return Ye[ee]=Te(-F[0]),Ye[Ne]=Te(F[0]),Ye}const C=pa(F[0],F[1],F[2]),fe=Dt(C);return C.map(ee=>ee/fe)}}),_=[h];let S=g?p(g(y)):y;function z(x,k){const P=w.map((E,j)=>E(S[j],x,k));return g?p(g(P)):P}for(let x=0;x<t;x++){const k=s==="prox"?z(S,!1):S;S=z(k,!0);const P=a(S);if(x===0&&!r&&i&&P.every((E,j)=>Math.abs(E-h[j])<1e-9)&&i(h))return Array(t+1).fill(h);_.push(P)}return _}const m=h=>h;return{field:f,sample:d,line:m,portrait:m}}function C1(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(c=>t||c.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function L1(e,n,t){const r=i=>i.map((c,a)=>n[a]-t*c),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((c,a)=>c-i[a]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function Tl(e,n,t){const r=He(e,t).flat();return He(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function R1(e,n){const t=e.supportTies(),{on:r,support:o}=fa(e,1),s=l=>r(o(He(e,l))),i=l=>C1(l,n,e.kind==="simplex"),c=[];let a=!1;function u(l){const p=s(l);if(i(p))return;const f=p.encode(He(e,l)),d=L1(p,f,n),{points:m,incomplete:h}=Pl(d);(h||!m.length)&&(a=!0);for(const y of m){if(s(y)!==p){a=!0;continue}const g=He(e,y),b=p.encode(g);if(b.every((_,S)=>Math.abs(_-f[S])<1e-11))continue;const w=p.gains(g).map((_,S)=>b[S]+n*_);if(!d1(d,b,f)||!w.every((_,S)=>Math.abs(_-f[S])<=1e-10)||!p.gains(p.shares(w)).every(_=>Math.abs(n*_)<=1e-10)){a=!0;continue}c.some(_=>Tl(e,y,_))||c.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const p=s(l.at(.5,.5));i(p)||(a=!0);for(const f of l.points)s(f)!==p&&u(f)}return{extra:c,rest:[...t.points,...c],restSets:t.sets,restIncomplete:a}}function D1(e,n){let t;const r=()=>t??=R1(e,n.step),o=a=>r().extra.some(u=>Tl(e,a,u)),{rest:s,restSets:i,restIncomplete:c}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:c,...jl(e,n,"prox",o)}}function Ac(e,n,t,r,o){function s(f){const{gain:d,action:m,base:h}=n[f];return d(t)+(o?o[m]-o[h]:0)}const i=s(0);let c=0,a=1,u=i,l=0;if(e.length===3){const f=s(1),d=s(2),m=[(0-i-f)/3,(i-d)/3,(f+d)/3],h=r===void 0?m:e.map((g,b)=>g+r*m[b]),y=h.findIndex((g,b)=>g<0&&(r!==void 0||e[b]<=0));if(y<0)return h;c=y===0?1:0,a=y===2?1:2,u=y===0?d:y===1?f:i,l=e[y]/2}const p=e.map(()=>0);if(r===void 0)(u>0&&e[c]>0||u<0&&e[a]>0)&&(p[c]=-u/2,p[a]=u/2);else{const f=r*u/2;p[c]=Math.max(0,e[c]+l-f),p[a]=Math.max(0,e[a]+l+f),p[c]||(p[a]=1),p[a]||(p[c]=1)}return p}function Al(e){const n=Dt(e);return n===1?e:e.map(t=>t/n)}function Fl(e){const n=$l(e,Ac);function t(r,o,s){return n.groups.map(({pairs:i},c)=>Al(Ac(r[c],i,r,o,s&&r[c].map(s))))}return{...n,update:t}}function U1(e){if(e.kind==="square"){const[n,t]=e.low;if(n===-t&&e.high[0]===t&&e.high[1]===n)return 2*Math.PI/Math.abs(n)}if(e.kind==="simplex"){const{delta:n,differences:t}=e,r=n(1,0,0);if([0,1,2].every(o=>n((o+1)%3,o,o)===r&&n((o+2)%3,o,o)===-r))return 2*Math.PI/(Math.sqrt(3)*Math.abs(t[1][0][0]))}return 1/0}function q1(e){const{field:n,speed:t,rates:r,constant:o,update:s,alignFor:i,split:c,coordinates:a}=Fl(e),u=U1(e);function l(p,f,d=1/64){if(n(p).every(k=>k===0))return()=>p;const m=He(e,p);if(o)return k=>k<=0?p:a(s(m,Math.min(k,f)));const h=i(p,m)??(k=>k.flat());let y=!1,g;const b=po(k=>(k.some(P=>P<0)&&(y=!0),h(r(c(k)))));function w(k,P){if(k===g)return k;const E=P/2;if(P*t<=.25){y=!1;const j=b(k,P);if(j.every((I,T)=>I===k[T])&&r(c(k)).every(I=>I.every(T=>T===0)))return g=k;if(!y&&j.every(I=>I>=0)){const I=b(b(k,E),E);if(!y&&I.every((T,U)=>T>=0&&Math.abs(T-j[U])<=2e-12*Math.max(.001,T,k[U]))){const T=I.map((U,K)=>Math.max(0,U+(U-j[K])/15));return h(c(T).map(Al))}}if(P*t<=1e-8)return h(s(c(k),P))}return w(w(k,E),E)}const _=aa(p,Math.min(f,2*u),Math.min(d,u/256),h(m),w,k=>a(c(k)));if(f<=2*u)return _;const S=k=>{const P=Math.min(k,f);return _(P<=2*u?P:u+P%u)},z=e.kind==="square";return Dt(p.map(k=>(k-(z?.5:1/3))**2))<=(z?.25:1/6)&&(S.period=u),S}return{field:n,solve:l,speed:t}}function G1(e,n,t){const{field:r,solve:o,speed:s}=q1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}function B1(e,{step:n,iterations:t,noise:r,randomSeed:o}){const{field:s,update:i,alignFor:c,split:a,coordinates:u}=Fl(e);function l(f){if(!r&&s(f).every(b=>b===0))return Array(t+1).fill(f);const d=Oi(o),m=r?()=>r*(d()-.5)*Math.sqrt(12):void 0;let h=He(e,f);const y=!r&&c(f,h);y&&(h=a(y(h)));const g=[f];for(let b=0;b<t;b++)h=i(h,n,m),y&&(h=a(y(h))),g.push(u(h));return g}const p=f=>f;return{field:s,sample:l,line:p,portrait:p}}function J1(e,n){if(!e.rest)return{rest:[],restSets:[]};if([ys,bs,vs,ws].includes(e.engine))return{rest:n.ne,restSets:n.sets};const{points:t,sets:r}=n.supportTies();return{rest:t,restSets:r}}const V1=(e,n)=>{if(e.engine===Wi)return x1(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===Vi)return y1(n,e.lambda,e.horizon,e.resolution,e.rest);const t=e.method==="flow"&&e.flow==="custom"?"Custom expressions are saved as text only. Dynamics are unavailable.":e.method==="flow"&&e.flow==="may"&&e.engine!==ts?"Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.":e.engine===lo?"Dynamics are unavailable.":"",r=c=>c;if(t)return{diagnostic:t,field:()=>[],sample:()=>[],line:r,portrait:r,rest:[],restSets:[]};if(e.engine===Yi)return D1(n,e);const o=J1(e,n);if(e.engine===Hi)return{diagnostic:t,...o,...Z1(n,e)};if(e.engine===ws)return{diagnostic:t,...o,...B1(n,e)};if(e.engine===vs)return{diagnostic:t,...o,...G1(n,e.horizon,e.resolution)};if(e.engine===ts)return{diagnostic:t,...o,...A1(n,e.horizon,e.resolution)};if(e.engine===bs)return{diagnostic:t,...o,...I1(n,e.horizon,e.resolution)};if(e.engine===ys)return{diagnostic:t,...o,...S1(n,e.horizon,e.resolution)};if(e.engine===Ki)return{diagnostic:t,...o,...w1(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...o,...a1(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...o,...o1(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...o,...p1(n.gains,e.horizon,e.resolution,e.engine===Ji)};const{low:s,high:i}=n;return{diagnostic:t,...o,field:([c,a])=>[c*(1-c)*Rn(a,s[0],i[0]),a*(1-a)*Rn(c,s[1],i[1])],...t1(e.horizon,e.resolution,s,i,e.engine===Bi)}};function K1(){let e="",n="",t,r;return o=>{const{game:s,method:i,flow:c,expr:a,lambda:u,temp:l,horizon:p,resolution:f,rule:d,step:m,iterations:h,noise:y,randomSeed:g,rest:b}=o,w=JSON.stringify([s.kind,s.payoffs]);e!==w&&(t=e1(s),e=w,n="");const _={engine:Xi(s,o),method:i,flow:c,expr:a,lambda:u,temp:l,horizon:p,resolution:f,rule:d,step:m,iterations:h,noise:y,randomSeed:g,rest:b},S=JSON.stringify([_,o.orbits,o.starts]);if(n!==S){const x=V1(_,t),k=o.orbits&&!x.diagnostic;r={...x,...t,active:k,seeds:o.starts,paths:k?o.starts.map(x.sample):[],track:[],at:""},n=S}const z=o.p.join(",");return r.at!==z&&(r={...r,at:z,track:r.active?r.sample(o.p):[o.p]}),r}}const W1=fg()??Qu(),v={...W1,...pg(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:wt,discrete:Je,end:kt,history:zt,currentRule:H1,ink:da,atTime:Y1}=vo(v),Zl=K1();let Y=Zl(v);function Cl(){Y=Zl(v)}const en=()=>v.game.kind,Ll=()=>en()==="square",or=()=>en()==="prism",vn=()=>en()==="simplex",go=()=>Ll()||vn(),wn=()=>xt[en()][2],Rl=()=>v.game.payoffs,X1=()=>Rl().length,Kr=e=>"("+e.map(n=>le(n,v.precision)).join(", ")+")",Q1=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[v.mode],ma=()=>v.mode==="experiment"?"Animation":v[v.mode];let Fc=0;function hn(){clearTimeout(Fc),Fc=window.setTimeout(()=>al(v),120)}window.addEventListener("pagehide",()=>al(v));function Dl(e){const[n,t]=e.split(".");if(t===void 0)return[v,n];if(n==="style")return[v.styles[v.layer],t];if(n==="p"||n==="axes"||n==="expr")return[v[n],t];throw new Error("Unknown control "+e)}function Nn(e){const[n,t]=Dl(e);return Reflect.get(n,t)}function Pr(e,n){const[t,r]=Dl(e);e==="group"&&v.group==="custom"&&(v.customList=v.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&v.group==="custom"&&(v.starts=v.customList??[v.p.slice()]),v.group==="interior"&&(v.dz=Math.min(v.dz,.49)),v.starts=os(v),v.highlight=0)}function Bt(e){e.style.setProperty("--amount",hi(Ce((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function ey({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,w,_=e){return Ze("gs-segs",Object.entries(w).map(([S,z])=>an(Fe(z,()=>_(b,typeof Nn(b)=="number"?+S:S),""),String(Nn(b))===S)))}function c(b,w,_){const S=an(Fe(b,_,"gs-switch"),w);return S.append(B("i")),S}function a(b,w,_=e){return c(w,!!Nn(b),()=>_(b,!Nn(b)))}function u(b,w=jr(b)){return c(w,wt(b),()=>n(b))}const l=(b,w)=>b?B("label","ga-field",B("span","ga-label",b),w):w;function p(b,w,_,S=e,z=""){const x=B("select","cursor-interaction");x.dataset.key=b,Ke(x,w||z);for(const[k,P]of Object.entries(_)){const E=B("option","",P);E.value=k,x.append(E)}return x.value=String(Nn(b)),x.onchange=()=>S(b,typeof Nn(b)=="number"?+x.value:x.value),l(w,B("span","ga-select",x,Ut("chevron")))}function f(b,w,_,S,z,x,k="any"){const P=B("input");return P.type=_,P.value=String(w),Ke(P,b),_==="number"?(P.min=String(z),P.max=String(x),P.step=String(k),P.required=!0):P.maxLength=80,P.onchange=()=>{if(_==="number"&&!P.checkValidity()){P.reportValidity(),P.value=String(w);return}_==="number"&&S(P.valueAsNumber)},P}function d(b,w,_,S,z="any",x=e){const k=f(w,Nn(b),"number",P=>x(b,P),_,S,z);return k.dataset.key=b,k.onchange=()=>{if(!k.checkValidity()){tt(w+" must be between "+_+" and "+S+(z===1?" in whole numbers.":".")),k.value=String(Nn(b));return}const P=k.valueAsNumber,E=()=>us.contains(document.activeElement)?document.activeElement:null;P!==Nn(b)&&(x===e&&!["height","width"].includes(b)?(Pr(b,P),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),hn(),tt(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const j=E(),I=j?.dataset.key;j?.tagName!=="BUTTON"&&k.isConnected&&(s(),I&&We('[data-key="'+I+'"]')?.focus({preventScroll:!0}))})):x(b,P))},l(w,k)}function m(b,w,_="",S){const z=f(w,Nn(b),"text",()=>{});return z.placeholder=_,z.dataset.key=b,z.oninput=()=>{Pr(b,z.value),S?S():t(),hn()},l(w,z)}function h(b,w,_,S,z,x){const k=Ke(B("input"),w);return k.type="range",k.min=String(_),k.max=String(S),k.step=String(z),k.value=String(Nn(b)),Bt(k),k.dataset.key=b,k.oninput=()=>{Bt(k),x(k.valueAsNumber)},k}function y(b,w,_,S,z=1,x="",k){const P=B("output","",Nn(b)+x);P.dataset.read=b;const E=h(b,w,_,S,z,j=>{Pr(b,j),P.textContent=j+x,k?k():t(),hn()});return B("label","ga-setting",Me(B("span","ga-label",w),P),E)}function g(b,w=jr(b)){return an(Fe("",()=>n(b),"gs-action gs-plain",wt(b)?"eye":"off",(wt(b)?"Hide ":"Show ")+w.toLowerCase()),wt(b))}return{segments:i,toggle:a,layerToggle:u,label:l,dropdown:p,input:f,num:d,textField:m,range:h,slide:y,eye:g}}const Qr=e=>Object.fromEntries(e.map(n=>[n,n]));function Ul(e){const n=B("i","ga-marker");return n.dataset.marker=v.styles[e].marker,n.style.color=da(e),n}function jr(e){return Je()&&e==="field"?v.rule==="pg"?"Projection drift":"Replicator drift":Je()&&e==="rest"?"Fixed points":bo[e][0]}function ql(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function ny(e,n,t=!1){if(n.diagnostic)return n.diagnostic;const{history:r,discrete:o,show:s}=vo(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.active&&n.drawingLimited){const c=a=>n.drawingLimitedFor?.(a,r()||t)??!0;(s("trace")&&c(n.track)||!r()&&s("orbits")&&n.paths.some(c))&&i.push("Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function ty(e,n){const{discrete:t}=vo(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash equilibria are included. "+n.diagnostic:n.restIncomplete?ql(t()):t()?"Includes Nash equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria and rest points of the selected dynamics.":"Nash equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function Jo(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function ry(){return Y.binaryGains.map((e,n)=>{const t=wn().filter((c,a)=>n!==a),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return Jo([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function oy(){const e=Ze("ga-eq"),n=Je()?v.rule:v.flow;function t(c,a=!1){const u=Ze("ga-block"+(a?" ga-subblock":""));for(const[l,p]of c)u.append(yi(B("i"),l+" ="),yi(B("span","ga-math"),p));e.append(u)}const r=c=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[c];function o(c,a,u){const l=c+"(1 − "+c+")",p="ℓ("+c+")";switch(n){case"rep":return l+" "+a;case"may":return l+" "+a+" / "+u;case"entropy":return l+" ["+a+" − λ "+p+"]";case"imit":return"σ("+p+" + "+a+"/T) − "+c;case"logit":return"σ("+a+"/T) − "+c;case"smith":return"(1 − "+c+") ["+a+"]₊ − "+c+" [−"+a+"]₊";case"bnn":return"(1 − "+c+")² ["+a+"]₊ − "+c+"² [−"+a+"]₊";case"projection":return"Π_{T("+c+")}("+a+" / 2)";case"pg":return"Π_{[0,1]}("+c+" + η "+a+" / 2)";case"ftrl":return p+" + η "+a;case"prox":return p+" + η "+a+"^+";default:return""}}function s(c,a,u){return[n==="pg"?c+"⁺":Je()?"ℓ("+c+"⁺)":r(c),o(c,a,"ū"+["₁","₂","₃"][u])]}if(!or()&&!vn()){const c=ry(),a=wn().map(u=>"Δv_"+u);t(wn().map((u,l)=>s(u,a[l],l))),t(c.map((u,l)=>[a[l],u]),!0)}else{const[c]=Y.matrices,a=vn()?ke(3).map(m=>Jo(wn().map((h,y)=>[c[3*m+y],h]))):ke(3).map(m=>Jo([[c[2*m+1]-c[2*m],"y"],[c[2*m],""]])),u=vn()?wn():["p","q","(1 − p − q)"],l=["₁","₂","₃"],p=u.map((m,h)=>m+"u"+l[h]).join(" + "),f=wn().slice(0,vn()?3:2).map((m,h)=>{const y=l[h],g=Je()?m+"⁺":r(m);switch(n){case"rep":case"may":return[g,m+" (u"+y+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[g,m+" (v"+y+" − v̄)"];case"bnn":return[g,"g"+y+" − "+m+" Σⱼ gⱼ"];case"smith":return[g,"Σⱼ (mⱼ g"+y+"ⱼ − "+m+" gⱼ"+y+")"];case"projection":return[g,"[Π_{T(m)}(u)]"+y];case"pg":return[g,"[Π_Δ(m + η u)]"+y];default:return[g,"w"+y+" / Σⱼ wⱼ"+(Je()?"":" − "+m)]}});or()&&f.push(s("y","Δv_y",1)),t(f);const d=l.map((m,h)=>["u"+m,a[h]]);if(["rep","may","bnn"].includes(n)&&d.push(["ū",p]),n==="entropy"&&d.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",p.replaceAll("u","v")]),(n==="imit"||n==="logit")&&d.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&d.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&d.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),(n==="ftrl"||n==="prox")&&d.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),Y.kind==="prism"){const[m,h,y]=Y.gains.g;d.push(["Δv_y",Jo([[m-y,"p"],[h-y,"q"],[y,""]])])}t(d,!0),(["entropy","imit","smith","projection"].includes(n)||Je())&&e.append(ze(vn()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const i=v.game.coordinates.split(",");return e.append(ze(wn().map((c,a)=>c+" = Pr("+i[a][0].toUpperCase()+i[a].slice(1)+")").join("  ·  "))),!vn()&&["entropy","imit","ftrl","prox"].includes(n)&&e.append(ze("ℓ(t) = log(t / (1 − t))")),n==="projection"&&e.append(ze("Π projects onto the tangent cone T. A share at zero can grow but cannot decrease.")),n==="pg"&&e.append(ze(or()||vn()?"Π is Euclidean projection. Δ is the probability simplex.":"Π clips each share to [0, 1].")),n==="entropy"&&e.append(ze("Setting λ to 0 recovers the replicator dynamics.")),!vn()&&["logit","imit"].includes(n)&&e.append(ze("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(ze("[a]₊ = max(a, 0)")),e}function sy(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:c,num:a,textField:u,toggle:l,layerToggle:p}=e,{open:f,toTab:d,toggleFly:m,change:h,update:y,inspector:g,resetTime:b,repaint:w}=n;let _=en(),S=[],z="",x=null,k={adjT:6};const P=()=>x?.kind??en();let E=0,j=0;const I=()=>v.game.preset??v.game,T=new Map;function U(A=!1){A?T.clear():T.set(I(),{game:v.game,heading:v.heading,axes:v.axes,expr:v.expr,p:v.p,file:v.file}),x=null,E=0,S=[],v.customList=void 0}function K(A){if(x=null,A==="games")_=en();else{if(A==="new"){const L="Untitled "+xt[_][0],H=new Set([v.game.name,...Array.from(T.values(),J=>J.game.name)]);let Z=L;for(let J=2;H.has(Z);J++)Z=L+" ("+J+")";x=H0(_,Z)}z=(x??v.game).name,S=structuredClone((x??v.game).payoffs),j=x?0:E,k={adjT:v.game.kind==="cube"?v.game.adjT??6:6}}}const R=(A=en())=>({R:A==="square"||A==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:A==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function F(A){const L=v.mode;C(A),d(L==="explore"?"Game":ma())}function C(A){if(A===I())return;b(),U();const L=T.get(A);v.horizon===fi(v.game.preset)&&(v.horizon=fi(typeof A=="string"?A:A.preset)),v.game=L?.game??(typeof A=="string"?di(A):A),v.file=L?.file??Sr(v.game.name),v.axes=L?.axes??[...wn()],v.heading=L?.heading??"",v.expr=L?.expr??wn().map(()=>""),v.p=L?.p??(typeof A=="string"?et[A].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[A.kind]),Object.assign(v,{group:"sample",highlight:0,...Gi(en()),eqIndex:60,view:"phase"}),v.starts=os(v)}function fe(){const A=Ze("ga-games");for(const[Z,[J,se,,pe]]of Object.entries(xt)){const Ie=xe(null,"svg",{viewBox:Z==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});xe(Ie,"path",{d:pe,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const Qe=Fe("",()=>{_=Z,g()},"");Qe.append(Ie,B("span","",J)),ve(Qe,"data-tooltip",se),A.append(an(Qe,_===Z))}ne(Pe("Game type"),A,pt("New game",()=>f("new"),"edit"));const L=new Set;for(const{game:Z}of T.values())!Z.preset&&Z.kind===_&&L.add(Z);if(!v.game.preset&&en()===_&&L.add(v.game),L.size){const Z=Ze("ga-list");for(const J of L){const se=Fe(J.name,()=>F(J),"");se.append(Ut(J===v.game?"check":"caret")),Z.append(an(se,J===v.game))}ne(Pe("Your games"),Z,ze("Save each game to reopen it in another session."))}const H=Ze("ga-list");for(const Z of Object.keys(et))if(et[Z].shape===_){const J=et[Z],se=Z===v.game.preset?v.game:T.get(Z)?.game,pe=Fe((se?.name??J.name)+(se&&$r(se)?" · edited":""),()=>F(Z),"");pe.append(Ut(Z===v.game.preset?"check":"caret")),H.append(an(pe,Z===v.game.preset))}ne(Me(Pe("Examples"),ze(xt[_][1])),H),_===en()&&ne(Fe("Edit current game",()=>f("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function ee(A){return(A<0?"−":A>0?"+":"")+Math.abs(A)}function Ne(A,L){L?j=A:E=A,Ls(".ga-faces button").forEach((H,Z)=>an(H,Z===A));for(const H of Ls(".ga-matrices table"))H.inert=Number(H.dataset.face)!==A}function Ye(A=!1){if((A?P():en())!=="cube")return null;const L=Ke(Ze("gs-segs ga-faces"),"Player 3 action");return ve(L,"role","group"),R("cube").T.forEach((H,Z)=>{L.append(an(Fe(H,()=>Ne(Z,A),""),Z===(A?j:E)))}),L}function Be(A=-1,L=0){const H=A>=0,Z=H?P():en(),J=Z==="cube",se=H?S:Rl(),{payoffIndex:pe}=dt(Z),{R:Ie,C:Qe,T:fn}=R(Z),It=J?fn[L]:"",Mn=H?"Player "+(A+1)+" payoffs":"Payoffs",In=Ke(B("table","gs-pay"+(H?" ga-editgrid":"")),Mn+(J?" · "+It:""));J&&(In.dataset.face=String(L),In.inert=L!==(H?j:E));const de=B("th");ve(de,"aria-hidden",!0);const Kn=($n,Yt)=>{const Wn=B("th","",$n);return Wn.scope=Yt,Wn},Un=B("tbody");In.append(B("thead","",B("tr","",de,Qe.map($n=>Kn($n,"col")))),Un);for(let $n=0;$n<Ie.length;$n++){const Yt=B("tr","",Kn(Ie[$n],"row"));for(let Wn=0;Wn<Qe.length;Wn++){const Hn=pe($n,Wn,L),Tn=B("td");if(H){const yn="Player "+(A+1)+", "+Ie[$n]+", "+Qe[Wn]+(J?", "+It:""),pn=t(yn,se[A][Hn],"number",()=>{},-999,999);pn.onchange=null,pn.oninput=()=>{S[A][Hn]=pn.checkValidity()?pn.valueAsNumber:NaN},Tn.append(pn)}else if(vn())Tn.append(ee(se[0][Hn]));else if(J)Tn.className="ga-triple",Tn.append("("),se.forEach((yn,pn)=>{pn&&Tn.append(", "),Tn.append(B("span","",String(yn[Hn]).replace("-","−")))}),Tn.append(")");else{const yn=ee(se[0][Hn]),pn=ee(se[1][Hn]);Tn.append(B("b","",yn),", ",B("em","",pn)),yn.length+pn.length>8&&(Tn.style.fontSize=".86em")}Yt.append(Tn)}Un.append(Yt)}return In}function rn(A=-1){return(A>=0?P():en())!=="cube"?Be(A):Ze("ga-matrices",Be(A,0),Be(A,1))}function En(){if(x||v.game.preset!=="adjacent")return;const A=s("t",t("Parameter t",k.adjT,"number",H=>{k.adjT=H},-100,100)),L=Fe("Fill from parameter",()=>{S=structuredClone(et.adjacent.a),S[2][6]=k.adjT,g()},"ga-soft","matrix");ne(Pe("Game parameter"),dn(A,L))}function Xe(A){const L=B("i","ga-player");return L.dataset.player=String(A+1),ve(L,"aria-hidden",!0),L}function ln(){const A=t("Game name",z,"text",()=>{});A.required=!0,A.oninput=()=>{z=A.value},ne(s("Game name",A),Ye(!0)),En();for(let L=0;L<S.length;L++){const H=Pe(S.length===1?"Payoff matrix":"Player "+(L+1)+" payoffs");S.length!==1&&H.prepend(Xe(L)),ne(H,rn(L))}ne(dn(Fe(x?"Zero payoffs":v.game.preset?"Preset":"Revert",()=>{const L=x??(v.game.preset?di(v.game.preset):v.game);S=structuredClone(L.payoffs),x||(z=L.name),k={adjT:6},g()}),Fe("Randomize",()=>{S=S.map(L=>L.map(()=>Math.floor(Math.random()*9)-4)),g()},"ga-soft","dice")),dn(Fe("Cancel",()=>f(x?"new":"edit")),pt(x?"Create game":"Apply",Bn)),ze("Save applies these edits and downloads the experiment as JSON."))}function Bn(){const A=z.trim()||x?.name||"";if(!Ku.safeParse(A).success)return tt("Enter a game name of 1–80 characters."),!1;if(S.flat().some(J=>!Number.isFinite(J))){tt("Complete every payoff field with a number between −999 and 999.");const J=We(".ga-editgrid input:invalid"),se=J?.closest("table");return se?.inert&&Ne(Number(se.dataset.face),!0),J?.focus(),!1}const L=!!x,H=structuredClone(S),Z=L||JSON.stringify(v.game.payoffs)!==JSON.stringify(H);return x&&C(x),E=j,(L||A!==v.game.name&&[Sr(v.game.name),"gameseer",v.game.name,""].includes(v.file))&&(v.file=Sr(A)),v.game.name=A,v.game.payoffs=H,v.game.kind==="cube"&&v.game.preset==="adjacent"&&(v.game.adjT=k.adjT),Z&&(v.group==="sample"&&(v.starts=os(v)),b()),d("Game"),!0}function gn(A){b(),v.p=A.slice(),Et(),w(),hn()}function Et(){for(const H of Ls("[data-coordinate]")){const Z=Number(H.dataset.coordinate),J=v.p[Z];H!==document.activeElement&&H.valueAsNumber!==J&&(H.value=H.type==="number"?le(J,5).toFixed(Math.max(2,String(le(J,5)).split(".")[1]?.length||0)):String(J)),H.type==="range"&&Bt(H)}const A=We("[data-third]");A&&(A.textContent=String(le(1-v.p[0]-v.p[1],4)));const L=We("[data-live-result]");L&&(L.textContent=Kr(v.p))}function dr(A=!1){const L=Ze("gs-sliders"),H=Pe("Initial point");H.prepend(B("i","gs-point")),wn().forEach((pe,Ie)=>{const Qe=B("span","",pe,B("sub","","0")),fn=In=>{const de=v.p.slice();if(de[Ie]=In,or()&&Ie<2&&de[0]+de[1]>1&&(de[1-Ie]=1-In),vn()){const Kn=(Ie+1)%3,Un=(Ie+2)%3,$n=de[Kn]+de[Un];de[Kn]=Ce(le((1-In)*($n>0?de[Kn]/$n:.5),6),0,1-In),de[Un]=Math.max(0,1-In-de[Kn])}gn(de)},It=c("p."+Ie,"Initial "+pe,0,1,.001,fn),Mn=t("Initial "+pe+" value",v.p[Ie].toFixed(2),"number",fn,0,1);Mn.oninput=()=>{Mn.checkValidity()&&fn(Mn.valueAsNumber)},Mn.onblur=()=>{Mn.value=String(le(v.p[Ie],5))},Mn.onchange=()=>{Mn.checkValidity()||(Mn.value=String(v.p[Ie]))},It.dataset.coordinate=String(Ie),Mn.dataset.coordinate=String(Ie),L.append(Ze("gs-start",Qe,It,Mn))});const Z=B("output");Z.dataset.third="";const J=or()?ze(["Pr("+R().R[2]+") = 1 − p",B("sub","","0")," − q",B("sub","","0")," = ",Z]):null,se=Me(H,A?Ke(nn("Settings",()=>d("Points"),"settings"),"Settings for initial points"):nn("Random",()=>{const pe=wn().map(()=>le(Math.random(),2));or()&&pe[0]+pe[1]>1&&(pe[0]=le(1-pe[0],2),pe[1]=le(1-pe[1],2)),gn(vn()?dt(en()).safe(pe):pe)},"dice"));ne(se,L,J),Et()}const ht=()=>v.flow==="may"?qi:Lu;function mr(){const A=vn()?null:Ze("ga-players",ke(X1()).map(J=>B("span","",Xe(J),"Player "+(J+1))));ne(Me(Pe("Payoff matrix"),nn("Edit",()=>f("edit"),"edit")),Ze("ga-paywrap",Ye(),rn(),A)),ne(Me(Pe("Dynamics"),Ke(nn("Settings",()=>d("Dynamics"),"settings"),"Settings for dynamics")),Je()?r("rule","",es,h,"Learning rule"):r("flow","",ht(),h,"Dynamics")),dr(!0);const L=Fe(Y.ne.length===1&&!Y.sets.length?"Nash equilibrium":"Nash equilibria",()=>d("Analysis"),"");L.prepend(Ul("ne"));const H=Y.sets.find(J=>J.region===Y.kind),Z=H?H.name:Y.sets.length?Y.ne.length?Y.ne.length===1&&Y.sets.length===1&&!Y.sets[0].area?Y.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":Y.ne.length+" isolated + continuum":"Continuum":Y.ne.length===1&&go()?vn()&&Y.ne[0].every(J=>J===1/3)?"(⅓, ⅓, ⅓)":Kr(Y.ne[0]):Y.ne.length?Y.ne.length+" shown":"None found";ne(Ze("ga-nash",L,B("span",Y.sets.length?"ga-count":"",Z),o("ne"))).classList.add("ga-bottom")}function Jn(){const A=Je(),L=!A&&v.flow==="custom";ne(Ze("ga-mode",B("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),A?r("rule","Learning rule",es):r("flow","Dynamics",ht())),A?ne(dn(a("step","Step size η",1e-4,2),a("iterations","Iterations",1,1e3,1)),dn(a("noise","Noise amplitude",0,10),a("randomSeed","Seed",1,9999,1))):(L&&ne(Pe("Vector field"),...wn().map((H,Z)=>u("expr."+Z,"V"+H,v.game.preset==="pennies"&&!$r(v.game)?Z===0?"x (1−x) (4y−2)":"y (1−y) (2−4x)":"Component "+H)),Ft("Expression editor only. Inputs stay unevaluated.")),ne(v.flow==="entropy"?a("lambda","Regularization weight λ",0,100):["logit","imit"].includes(v.flow)?a("temp","Temperature T",.01,100):null,dn(a("horizon","Time horizon",.1,100),a("resolution","Samples",50,go()?Hu:rs,1)))),L||ne(Pe(A?"Update rule":"Equations of motion"),oy()),ne(Me(nn("Calculation options",()=>d("Analysis"),"settings"),pt("Update graph",()=>{b(),y(),tt(L?"Custom field stored for this experiment.":"Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function Ht(A){return A.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(H=>H.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(H=>H.split(/[,\s]+/).map(Number))}function Vn(){dr();const A={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},L=ne(Me(Pe("Additional initial points"),o("start")),r("group","",A,h,"Initial point generator"));if(v.group==="random"&&L.append(dn(a("number","Count",1,40,1),a("seed","Seed",1,9999,1)),nn("Resample",()=>h("seed",v.seed%9999+1),"dice")),["grid","interior"].includes(v.group)){const Z=v.group==="interior",J=wn().slice(0,vn()?2:3).map((se,pe)=>a((Z?["ix","iy","dz"]:["dx","dy","dz"])[pe],"d"+se,.025,Z?.49:1));L.append(dn(...J.slice(0,2))),J.length>2&&L.append(dn(...J.slice(2))),Z&&L.append(ze("Half-step offsets · spacing 2d"))}if(v.group==="custom"){const Z=Ke(B("textarea"),"Custom initial points");Z.rows=3,Z.maxLength=4e3,Z.value=v.starts.map(J=>J.join(", ")).join(`
`),L.append(ze("One point per line · "+wn().join(", ")),Z,dn(Fe("Add current",()=>{Z.value+=(Z.value.trim()?`
`:"")+v.p.join(", ")}),pt("Apply list",()=>{const J=Ht(Z.value);if(J.length>40||!J.every(dt(en()).validPoint))return tt("Use up to 40 valid points in "+wn().length+" coordinates"+(or()?" with p + q ≤ 1.":vn()?" with p + q + r = 1.":"."));v.starts=J,v.highlight=0,y()})))}const H=Math.min(Y.seeds.length,48);if(H){v.highlight=Ce(v.highlight,0,H-1);const Z=Object.fromEntries(Y.seeds.slice(0,H).map((J,se)=>[se,se+1+"   "+Kr(J)]));ne(Me(Pe("Highlight a point"),ze(H+(Y.seeds.length>48?" sampled":" points"))),dn(r("highlight","",Z,(J,se)=>{v.highlight=Number(se),gn(Y.seeds[v.highlight]),g()},"Point index"),Fe("Use point",()=>{gn(Y.seeds[v.highlight]),g()})),v.group!=="custom"?nn("Edit as a list",()=>{v.group="custom",v.starts=Y.seeds.slice(0,40),v.highlight=0,y()},"edit"):null,Y.seeds.length>40?ze("Up to 48 comparison orbits and 40 editable points."):null)}ne(Me(nn("Orbit settings",()=>d("Dynamics"),"settings"),nn("Show layers",()=>m("layers"),"layers"))).classList.add("ga-bottom")}function hr(A){if(!A.length)return ze("No points found.");const L=Ze("ga-coords"),H=Z=>Fe(Kr(Z),()=>gn(Z),"ga-soft","target","Use as initial point");if(L.append(...A.slice(0,12).map(H)),A.length>12){const Z=Fe("Show "+(A.length-12)+" more",()=>{const J=A.slice(12).map(H);Z.replaceWith(...J),J[0].focus()});L.append(Z)}return L}function gr(A,L=!1){const H=L&&Je(),Z=tl(A.name,H);if(A.region===Y.kind)return Ze("ga-point-set",Me(B("h3","",Z),ze(A.formula)));let J=v.eqIndex,se=J;const pe=()=>A.at(J/100,A.area?se/100:void 0),Ie=c("eqIndex",A.area?Z+" first coordinate":H?"Point on fixed set":L?"Point on rest segment":"Point on equilibrium curve",0,100,1,fn=>{J=fn,v.eqIndex=fn,gn(pe())}),Qe=A.area?c("eqIndex",Z+" second coordinate",0,100,1,fn=>{se=fn,gn(pe())}):null;return Ze("ga-point-set",Me(B("h3","",Z),ze(A.formula)),...(A.equations??[]).map(fn=>Ze("ga-formula",fn)),Ie,Qe)}function yr(){ne(Pe("Calculate"),Ze("ga-border",l("orbits","Orbits"),p("field"),l("rest",Je()?"Deterministic fixed points":"Rest points")),l("live","Live coordinates")),ne(Me(Pe("Nash equilibria"),o("ne")),Y.ne.length||!Y.sets.length?hr(Y.ne):null,...Y.sets.map(L=>gr(L))),v.rest&&ne(Me(Pe(jr("rest")),o("rest")),Y.restIncomplete?Ft(ql(Je())):null,Y.diagnostic?ze("Unavailable for this choice of dynamics."):Y.rest.length||!Y.restSets.length&&!Y.restIncomplete?hr(Y.rest):null,...Y.restSets.map(L=>Y.sets.includes(L)?L.region===Y.kind?ze(Je()?"Every point is fixed.":"Every point is at rest."):ze("Includes the "+L.name+" · "+L.formula):gr(L,!0))),Y.sets.some(L=>L.region===Y.kind)&&dr();const A=B("output","",Kr(v.p));A.dataset.liveResult="",ne(Ze("ga-line ga-numbers","Initial point",A,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),nn("View data",()=>{v.exportTab="Data",f("export")},"export")).classList.add("ga-bottom")}return{startEditor:K,editorKind:P,applyEditor:Bn,leaveGame:U,shapeChoice:fe,payoffEditor:ln,gamePage:mr,dynamicsPage:Jn,pointsPage:Vn,analysisPage:yr,movePoint:gn}}function iy(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:c}=n,{segments:a,toggle:u,layerToggle:l,label:p,dropdown:f,input:d,num:m,textField:h,slide:y,eye:g}=e;function b(){const z=Ze("ga-layout"),x=v.width/v.height,k=()=>v.width>=v.height?le(v.width/v.height,2)+" ∶ 1":"1 ∶ "+le(v.height/v.width,2),P=u("locked","Lock aspect ratio"),E=B("output","",k());P.classList.add("ga-locked"),Ke(P,"Lock aspect ratio"),P.insertBefore(E,P.lastChild);const j=uo[v.format],I=j[1]===v.width&&j[2]===v.height?v.format:"custom";for(const[K,[R,F,C]]of Object.entries(uo)){const fe=Fe("",()=>{if(K!=="custom"){const ee=v.locked?le(F/x,3):C;if(ee<30||ee>500)return tt("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");v.width=F,v.height=ee}v.format=K,i()},"");fe.dataset.layout=K,fe.append(B("i"),B("span","",R,B("small","",K==="custom"?"Set size":F+" × "+C))),z.append(an(fe,K===I))}const T=d("Width (mm)",v.width,"number",()=>{},30,500),U=d("Height (mm)",v.height,"number",()=>{},30,500);for(const K of[T,U])K.oninput=()=>{if(!K.checkValidity())return;const R=K===T?K.valueAsNumber:v.locked?le(K.valueAsNumber*x,3):v.width,F=K===U?K.valueAsNumber:v.locked?le(K.valueAsNumber/x,3):v.height;if(Math.min(R,F)<30||Math.max(R,F)>500)return tt("Both dimensions must be between 30 and 500 mm.");tt(),v.width=R,v.height=F,v.format="custom";for(const C of z.querySelectorAll("button"))an(C,C.dataset.layout===v.format);T!==K&&T.valueAsNumber!==R&&(T.value=String(R)),U!==K&&U.valueAsNumber!==F&&(U.value=String(F)),E.textContent=k(),hn()},K.onchange=()=>{const R=K===T?v.width:v.height;K.valueAsNumber!==R&&(K.value=String(R),tt("Both dimensions must be between 30 and 500 mm."))};ne(Pe("Canvas size"),z,dn(p("Width (mm)",T),p("Height (mm)",U)),P,y("padding","Margins",0,18,1,"%")),ne(Pe("Appearance"),f("background","",Qr(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),nn("Use figure defaults",()=>{Object.assign(v,Xu(v.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),ne(Me(nn("Plot layers",()=>o("layers"),"layers"),pt("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function w(){const z=u("labels","Show title");ne(Pe("Plot text"),h("heading","Title","Untitled plot",()=>{v.heading.trim()&&(v.labels=!0,an(z,!0)),c()}),ze("Use _ for subscripts and ^ for superscripts, as in x_0 or p^{12}."),z),zt()?ne(u("axisLabels","Axis labels"),dn(h("timeAxis","X axis",Je()?"Iteration":"Time"),h("probAxis","Y axis","Probability")),u("ticks","Tick labels"),m("ytick","Grid spacing y",.05,1)):Ll()?ne(u("axisLabels","Axis labels"),dn(h("axes.0","X axis","x"),h("axes.1","Y axis","y")),u("ticks","Tick labels"),dn(m("xtick","Grid spacing x",.05,1),m("ytick","Grid spacing y",.05,1))):ne(m("xtick","Grid spacing",.05,1),Pe("Strategy history"),ze("Variable names"),dn(...wn().map((x,k)=>h("axes."+k,x,x)))),zt()||ne(l("payoffLabels")),ne(y("points","Type size",8,20,.5," pt"))}function _(){const z=v.layer,x=v.styles[z],k=["ne","rest","start","tracker"].includes(z),P=["payoffLabels","weight"].includes(z),E=Object.fromEntries(Object.keys(bo).map(R=>[R,jr(R)])),j=Y.diagnostic&&["trace","orbits","field","rest","tracker"].includes(z)?"Unavailable for this choice of dynamics.":!v.orbits&&["orbits","trace","tracker"].includes(z)||!v.rest&&z==="rest"?"Calculation disabled in Plot → Data":"";ne(Me(Pe("Plot element"),g(z,E[z])),f("layer","",E,s,"Plot element"),j?ze(j):z==="tracker"&&wt(z)?ze("The marker shows the current position."):null,z==="trace"&&!zt()?u("style.initial","Show initial point"):null);const I=Ze("gs-palette"),T=["nbRed","nbGreen","nbBlue","purple","black","custom"];T.includes(x.ink)||T.unshift(x.ink);for(const R of T){const F=Fe("",()=>{v.mono=!1,x.scheme="Flat",s("style.ink",R)},"","check",pi[R]);F.dataset.paint=R,F.style.setProperty("--sw",R==="custom"?x.custom:je(R)),I.append(an(F,R===x.ink))}let U=null;if(x.ink==="custom"){const R=Ke(B("input","cursor-interaction"),"Custom color");R.type="color",R.value=x.custom;const F=Ke(B("input"),"Hex color");F.type="text",F.maxLength=7,F.value=x.custom.toUpperCase(),F.spellcheck=!1;const C=I.lastElementChild,fe=ee=>{x.custom=ee,v.mono=!1,x.scheme="Flat",C.style.setProperty("--sw",ee),c(),hn()};R.oninput=()=>{F.value=R.value.toUpperCase(),fe(R.value)},F.oninput=()=>{const ee="#"+F.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(ee)&&(R.value=ee,fe(ee))},F.onblur=()=>{F.value=x.custom.toUpperCase()},U=Ze("ga-line ga-swatch-row",ze("Custom"),R,F)}const K=z==="response";ne(Me(Pe(P?"Text color":"Color"),ze(v.mono?"Monochrome":x.scheme==="Flat"?pi[x.ink]:x.scheme+" · time")),I,U,["trace","orbits"].includes(z)?a("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),K?y("style.size","Head size",5,26,1," pt"):y("style.size",k?"Marker size":P?"Text size":"Line weight",k?1:P?9:.25,k?13:P?20:5,k||P?.5:.25," pt"),k?f("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):P||K?null:a("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),ne(u("mono","Monochrome"),Me(nn("Restore style",()=>{Object.assign(v.styles[z],Du()[z],{show:wt(z)}),i()},"rewind"),nn("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function S(){ne(Me(Pe("Orbit arrows"),nn("Line styles",()=>{v.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),ne(Me(Pe(jr("field")),g("field")),a("origin",{grid:"Uniform grid",seeds:"Initial points"}),v.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const z=ne(Me(Pe("Preference arrows"),g("response"))),x=Ke(B("input"),"Preference arrow size"),k=B("output","",v.styles.response.size+" pt");x.type="range",x.min="5",x.max="26",x.value=String(v.styles.response.size),Bt(x),x.oninput=()=>{v.styles.response.size=x.valueAsNumber,k.textContent=x.value+" pt",Bt(x),c(),hn()},z.append(B("label","ga-setting",Me(B("span","ga-label","Head size"),k),x),Me("Payoff differences",g("weight"))),vn()&&z.append(ze("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:w,stylePage:_,arrowsPage:S}}let _e="",cn="",it=!1,_o=!1,Dn=!1,ro=0,oo=0,kn=null,ye=null,eo=0,ei=0,Zt=null,ft=null;const ha=ey({change:sr,layerSwitch:ya,repaint:Cr,resetTime:Ss,transport:Ps,inspector:mt}),{segments:Co,toggle:Si,dropdown:rr,input:ay,num:cy,textField:uy,range:ly,slide:fy}=ha,Gl={update:Ot,inspector:mt,repaint:Cr,resetTime:Ss,change:sr,open:Rt,toTab:Lt,toggleFly:Ar},{startEditor:py,applyEditor:dy,editorKind:my,leaveGame:Bl,shapeChoice:hy,payoffEditor:Zc,gamePage:gy,dynamicsPage:yy,pointsPage:by,analysisPage:vy,movePoint:Cc}=sy(ha,Gl),{layoutPage:wy,labelsPage:ky,stylePage:xy,arrowsPage:_y}=iy(ha,Gl),Vo=We("#experiment-file"),Lc=We("#file-error");function yo(e){Lc.hidden=!e,Lc.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const so=()=>v.file.trim()||Sr(v.game.name);function Jl(){if(!((_e==="edit"||_e==="new")&&!dy()))try{Dn&&(ut(),Pt()),hn(),cl(Qi(v),so()+".json","application/json"),yo()}catch(e){yo(e)}}Vo.onchange=async()=>{const e=Vo.files?.[0];if(!e)return;Vo.value="";let n;try{n=await dg(e)}catch(t){yo(t);return}ut(),yo(),ft=null,kn=null,Bl(),Object.assign(v,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),Lt(ma())};function ga(){ye=Mg(v,Y,{panel:_e,focus:it,movieMode:pr,activeEdit:_r,editCaption:zy})}let _r=null;function zy(e,n,t,r,o){if(_r&&_r.blur(),t?.isConnected||(t=Lo.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=Ke(B("input"),n);s.type="text",s.maxLength=80,s.value=String(Nn(e)),s.dataset.plotKey=e,be.querySelector('[data-label="'+e+'"]')?.remove();const i=ar.clientWidth,c=ar.clientHeight,a=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=a+"px",s.style.left=Ce(r-a/2,8,i-a-8)+"px",s.style.top=Ce(o-17,4,c-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(_r===s){if(_r=null,!u){const l=s.value.trim();Pr(e,l);const p=us.querySelector('input[data-key="'+e+'"]');p&&(p.value=String(Nn(e))),hn()}ga(),Pt()}},_r=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function Ss(){ut(),v.time=0}function sr(e,n){Pr(e,n),["flow","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&Ss(),e==="layer"&&zt()&&!["trace","tracker","border","grid"].includes(String(n))&&(v.view="phase"),Ot()}function Lt(e){_e="",cn="",it=!1,_o=!1,e==="Animation"?v.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(v.mode="figure",v.figure=e):(v.mode="explore",v.explore=e),Ot()}function Rt(e){_e=_e===e?"":e,cn="",it=!1,_o=!1,(_e==="games"||_e==="edit"||_e==="new")&&py(_e),_e==="export"&&(ut(),Tr()&&ye&&(ft={W:ye.W,H:ye.H,key:Vl(),scene:Uc(v)})),Ot()}function ya(e){v.styles[e].show=!wt(e),Ot()}const Tr=()=>_e==="export"&&v.exportTab==="Plot",ir=()=>v.outputLayout==="view",cs=()=>ir()?v.imageType:v.filetype,My=()=>so()+"."+cs().toLowerCase(),Vl=()=>JSON.stringify([v.game,v.view,v.p,v.time,v.theta,v.phi,v.roll,v.scale,v.depthCue,v.styles]);function Kl(){const e=++ei;if(cancelAnimationFrame(eo),eo=0,Zt&&(Zt.preview.remove(),URL.revokeObjectURL(Zt.url),Zt=null),!Tr()){ft=null;return}ft&&(Dn||Vl()!==ft.key)&&(ft=null);const n=We("[data-image-action]"),t=We("[data-image-status]"),r=We("[data-image-size]"),o=We("[data-image-bytes]"),s=ft??ye;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=ff(v,s);if(r.textContent=i.label,Dn||kn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",eo=requestAnimationFrame(async()=>{eo=0;try{const c=cs();if(c==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const a=ir()&&ft?ft.scene:Uc(v),u=await pf(a,i,c);if(e!==ei||!Tr()){URL.revokeObjectURL(u.url);return}ar.append(u.preview),Zt=u,n.disabled=!1,o.textContent=u.bytes<1e6?le(u.bytes/1e3,1)+" KB":le(u.bytes/1e6,2)+" MB",t.textContent=""}catch(c){e===ei&&(t.textContent=c instanceof df?c.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function Sy(){if(!Zt)return;const e=B("a");e.href=Zt.url,e.download=My(),e.click()}function Py(){const e=v.exportTab==="Data",n=v.exportTab==="Movie",t=n?"mov":e?v.data==="Trajectory"?"csv":"json":cs().toLowerCase(),r=B("span","ga-minor",so()+"."+t);if(!e&&!n&&ne(Pe("Source"),Co("outputLayout",{view:"Current view",paper:"Print layout"})),ne(uy("file","File name",Sr(v.game.name),()=>{r.textContent=so()+"."+t;const s=ls.querySelector("textarea");e&&s&&(s.value=Uo(v,Y))})),e){const s=Ke(B("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=Uo(v,Y),ne(rr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),Me(Pe("Data preview"),nn("Select all",()=>{s.focus(),s.select()})),s,r);const i=v.data==="Experiment"?pt("Save experiment",Jl,"save"):pt("Download "+t.toUpperCase(),()=>cl(Uo(v,Y),so()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=v.data==="Trajectory"&&!Y.active,ne(i,Ft(ty(v,Y)));return}if(n)ne(rr("movie","QuickTime codec",Qr(["H.264","ProRes 422"])),dn(cy("seconds","Duration (s)",1,120,1),rr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),rr("trail","Other orbits",Qr(["Full orbit","Reveal over time"])));else{const s=cs(),i=s==="PNG"?ir()?Co("multiplier",{1:"1×",2:"2×",4:"4×"}):rr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;ne(Pe("Format"),ir()?Co("imageType",Qr(["PNG","SVG"])):Co("filetype",Qr(["PDF","SVG","PNG"])),i,s==="PDF"?Ft("Vector artwork with embedded fonts."):null);const c=B("output","ga-export-size"),a=Ft("Preparing image…"),u=Ke(B("output","ga-minor"),"File size");u.dataset.imageBytes="",c.dataset.imageSize="",a.dataset.imageStatus="",ve(a,"role","status");const l=pt("Download "+s,Sy,"export");l.dataset.imageAction="",l.disabled=!0,ne(Me(Pe(ir()?"Current view":"Print layout"),c),Me(u,ze(v.background)));const p=ll(v).points;ne(l,a,!ir()&&p<v.points?Ft("Base type reduced to "+le(p,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=v.width+" × "+le(v.height,2)+" mm";ne(Me(Pe("Output preview"),nn("Layout",()=>Lt("Layout"),"photo")),Ze("ga-values",Me("Size",B("output","",o)),Me("Background",B("output","",v.background)),Me("Color",B("output","",v.mono?"Monochrome":"Full color")),Me("Frames",B("output","",v.seconds*v.fps))),r),ne(pt(Dn?"Pause preview":"Play preview",()=>{Hl(),mt()},Dn?"pause":"play"),Ft("Movie preview only.")).classList.add("ga-bottom")}function Oy(){ne(Pe("Playback"),rr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),Si("loop","Loop playback"),Si("live","Live coordinates")),ne(Pe("Game and data"),Fe("Choose a game",()=>Rt("games"),"ga-soft","book"),Fe("Inspect data",()=>{v.exportTab="Data",Rt("export")},"ga-soft","matrix"))}function Ey(){ne(Ft("Clear edited games, points and formatting?"),dn(Fe("Cancel",()=>{_o=!1,mt()}),pt("Reset all",()=>{ut(),Bl(!0),Object.assign(v,Qu(),qo,{highlight:0,exportTab:"Plot",data:"Experiment"}),Lt("Game")})))}function Iy(){const e=_e==="new"?my():en(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=xt[e][0].split(" "),r=mf(n);r.append(B("span",""," "+t));const o=Me(r),s=!_e&&v.mode==="explore";_e?o.append(nn("Back",()=>Rt(_e),"back")):(s&&o.append(nn("Reset",()=>{_o=!0,mt(),ls.scrollTop=0},"rewind")),(s||v.mode==="figure")&&o.append(nn("Games",()=>Rt("games"),"book")));const i=_e==="new"?"New game":v.game.name+($r(v.game)?" *":""),c=s?Fe(i,()=>Rt("games"),"ga-name"):B("span","ga-name",i);if(s&&c.append(Ut("chevron")),Oo.replaceChildren(o,B("h1","ga-game-title",c)),_e==="edit"&&Oo.append(ze("Edit payoffs")),!_e&&!s&&Oo.append(ze(H1())),!_e&&v.mode==="figure"&&!go()&&!zt()){const a=rr("depthCue","Depth cue",Uu,(u,l)=>{Pr(u,l),Cr(),hn()});a.classList.add("ga-depth"),Oo.append(a)}us.classList.toggle("ga-sym",e==="simplex")}function mt(){ls.replaceChildren(),Rs.replaceChildren(),tt();const e=v.mode==="figure",n=v.mode==="experiment";us.setAttribute("aria-label",_e||Q1()+" settings"),Iy();const t=_e==="export"?["Plot","Data","Movie"]:_e||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];Rs.hidden=!t.length;const r=_e==="export"?v.exportTab:ma();for(const s of t){const i=s==="Analysis"?"Data":s,c=()=>_e==="export"?sr("exportTab",s):Lt(s);Rs.append(an(Fe(i,c,""),r===s))}const o=_e?{games:hy,edit:Zc,new:Zc,export:Py}[_e]:{Game:gy,Animation:Oy,Dynamics:yy,Points:by,Analysis:vy,Layout:wy,Labels:ky,Style:xy,Arrows:_y}[r];_o?Ey():o()}function Ar(e){cn=cn===e?"":e,ba()}const $y=(e,n)=>le(ul(e+n),12);function ni(e,n){let t=v[e];const r=a=>{a!==v[e]&&(v[e]=a,Ql(),Cr(),hn())},o=ay(n+" in degrees",v[e],"number",r,0,360);o.dataset.angle=e,o.inputMode="decimal";const s=B("span","ga-angle-error","Use 0° to 360°.");ve(s,"role","alert"),s.hidden=!0,o.onfocus=()=>{t=v[e],o.select()},o.oninput=()=>{s.hidden=o.validity.valid,o.validity.valid&&r(o.valueAsNumber)},o.onchange=()=>{o.validity.valid&&r(o.valueAsNumber)},o.onblur=()=>{o.validity.valid||(o.value=String(t),r(t)),s.hidden=!0};const i=(a,u)=>{a.preventDefault(),r($y(v[e],u*(a.shiftKey?10:1)))};o.onkeydown=a=>{if(o.validity.valid&&(a.key==="ArrowUp"||a.key==="ArrowDown"))return i(a,a.key==="ArrowUp"?1:-1);if(!(a.key!=="Enter"&&a.key!=="Escape")){if(a.preventDefault(),a.stopPropagation(),a.key==="Escape")o.value=String(t),r(t);else if(!o.validity.valid){s.hidden=!1;return}o.blur()}};const c=ly(e,n,0,360,"any",a=>{c.value=String(Math.round(a)),Bt(c),r(c.valueAsNumber)});return c.onkeydown=a=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[a.key];u&&i(a,u)},Ze("ga-setting",Me(B("span","ga-label",n),B("label","ga-degrees",o,"°")),s,c)}function ba(){const e=cn==="camera";lt.hidden=!cn;for(const t of["layers","camera"])ve(sn(t),"aria-expanded",cn===t);if(lt.replaceChildren(),!cn)return;if(lt.classList.toggle("ga-camera",e),lt.append(Me(Pe(e?"Projection":"Layers"),Fe("",()=>Ar(cn),"gs-action gs-plain","close","Close"))),e){lt.append(ze(xt[en()][1]),ni("theta","θ · Tilt angle"),ni("phi","φ · Azimuthal angle"),ni("roll","ψ · Roll angle"),fy("scale","Zoom",.6,1.4,.05,"×"),Si("signpost","Show signpost")),lt.append(Fe("Reset view",()=>{Object.assign(v,Gi(en())),Ot()},"ga-soft","rewind"));return}const n=zt()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","field","start","tracker"],["ne","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=Ze("gs-layers");for(const o of t){const s=wt(o),[,i]=bo[o],c=an(Fe(zt()&&o==="trace"?"Strategies":jr(o),()=>ya(o),""),s),a=B("span","gs-sign");o==="ne"||o==="rest"?a.append(Ul(o)):(a.style.color=o==="grid"&&v.styles.grid.ink==="mesh"?"var(--quiet)":da(o),a.append(Ut(i))),c.prepend(a),c.append(Ut(s?"eye":"off")),c.dataset.layer=o,r.append(c)}lt.append(r)}}function pr(){return _e==="export"&&v.exportTab==="Movie"}function Ps(){const e=sn("play");e.replaceChildren(Ut(Dn?"pause":"play")),Ke(e,Dn?"Pause trajectory":"Play trajectory");const n=sn("speed");n.textContent=v.speed+"×",Ke(n,"Playback speed, "+v.speed+"×"),an(sn("loop"),v.loop);const t=We('[data-var="time"]');t.max=String(kt()),t.step=Je()?"1":".01",We(".gs-end").textContent=String(kt()),We(".gs-time i").textContent=Je()?"n":"t";for(const r of[e,sn("rewind"),t,sn("speed"),sn("loop")])r.disabled=!Y.active}function Pt(){const e=Je()?Math.round(v.time):v.time,n=We('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),Bt(n),We('[data-read="time"]').textContent=Je()?String(e):e.toFixed(2),ye?.playMarker(),_e==="export"&&v.exportTab==="Data"&&v.data==="Experiment"&&!Dn&&!kn){const r=ls.querySelector("textarea");r&&(r.value=Uo(v,Y))}(Tr()||eo||Zt||ft)&&Kl();const t=We(".ga-live");if(!t.hidden){const r=Y1(Y);t.replaceChildren(...wn().map((o,s)=>yi(B("span"),(v.axes[s]||o)+" = "+r[s].toFixed(v.precision))))}}function ut(){Je()&&(v.time=Math.round(v.time)),Dn=!1,ro=0,oo&&cancelAnimationFrame(oo),oo=0,Ps()}function Wl(e){if(!Dn)return;const n=ro?Math.min(.1,(e-ro)/1e3):0;ro=e;const t=pr()?kt()/v.seconds:v.speed*(Je()?6:1);v.time+=n*t,v.time>=kt()&&(v.loop?v.time%=kt():(v.time=kt(),ut(),hn(),pr()&&mt())),Pt(),Dn&&(oo=requestAnimationFrame(Wl))}function Hl(){Y.active&&(Dn?ut():(v.time>=kt()&&(v.time=0),Dn=!0,ro=0,oo=requestAnimationFrame(Wl)),Ps(),Pt(),hn())}function Cr(){Cl(),Ei.style.setProperty("--trace",da("trace"));const e=pr()||Tr()&&!ir();We(".gs-main").classList.toggle("ga-paper-grid",e),ar.style.setProperty("--ratio",String(v.width/v.height)),ar.classList.toggle("ga-flat",v.background==="Ivory"),ar.classList.toggle("ga-transparent",v.background==="Transparent");const n=We(".ga-warning");n.textContent=ny(v,Y,pr()),n.hidden=!n.textContent,We(".ga-live").hidden=!v.live||!Y.active,ga(),Pt()}function Ot(e=!0){v.time=Ce(v.time,0,kt()),Je()&&(v.time=Math.round(v.time)),go()||(v.resolution=Math.min(rs,v.resolution)),go()||zt()?(sn("camera").hidden=!0,cn==="camera"&&(cn="")):sn("camera").hidden=!1,Ei.classList.toggle("is-focus",it);const n=_e==="export"?"export":v.mode;for(const t of["explore","experiment","figure","export"])an(sn(t),n===t);for(const t of["phase","history"])an(sn(t),v.view===t);an(sn("grid"),wt("grid")),an(sn("focus"),it),sn("focus").replaceChildren(Ut(it?"contract":"focus")),Ke(sn("focus"),it?"Show inspector":"Focus on plot"),sn("focus").dataset.tooltip=sn("focus").getAttribute("aria-label"),Cl(),Y.active||ut(),mt(),ba(),Ps(),Cr(),e&&hn()}const Ny={save:Jl,load:()=>Vo.click(),explore:()=>Lt(v.explore),experiment:()=>Lt("Animation"),figure:()=>Lt(v.figure),export:()=>{_e!=="export"&&(v.exportTab="Plot"),Rt("export")},phase:()=>{cn="",sr("view","phase")},history:()=>{cn="",sr("view","history")},layers:()=>Ar("layers"),camera:()=>Ar("camera"),grid:()=>ya("grid"),focus:()=>{it=!it,cn="",Ot()},play:Hl,rewind:()=>{Ss(),Pt(),pr()&&mt(),hn()},loop:()=>sr("loop",!v.loop),speed:()=>{const e=[.25,.5,1,2,4,8];sr("speed",e[(e.indexOf(v.speed)+1)%e.length])}};for(const[e,n]of Object.entries(Ny)){const t=sn(e);t.classList.add("cursor-interaction"),t.onclick=n}const Rc=We('[data-var="time"]');Rc.oninput=()=>{ut(),v.time=Rc.valueAsNumber,Pt(),pr()&&mt(),hn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(cn){const n=cn;Ar(n),sn(n).focus()}else it?(it=!1,Ot()):_e&&Rt(_e)});uf.addEventListener("pointerdown",e=>{cn&&e.target instanceof Element&&!lt.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(cn="",ba())});function va(e){if(e.currentTarget===Pn||ye?.cameraFrame)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(be.getScreenCTM().inverse());return[n.x,n.y]}function Yl([e,n,t]){v.theta=le(e,3)%360,v.phi=le(n,3)%360,v.roll=le(t,3)%360,Cr(),Ql()}function Xl(e){if(!kn||!ye||kn.id!==e.pointerId||kn.source!==e.currentTarget)return;const[n,t]=va(e);if(zt())v.time=Ce((n-ye.left)/ye.span)*kt(),Je()&&(v.time=Math.round(v.time)),Pt();else if(ye.triangle){const r=dt(en()).safe(ye.fromTriangle(n,t));Cc(r)}else ye.planar?Cc([le(Ce((n-ye.left)/ye.span),3),le(Ce(1-(t-ye.yt)/ye.rise),3)]):Yl(kn.rotate(n-kn.x,t-kn.y))}be.addEventListener("pointerdown",e=>{if(e.button!==0||!ye||kn)return;const[n,t]=va(e);ye.planar&&(n<ye.left-6||n>ye.left+ye.span+6||t<ye.yt-6||t>ye.yt+ye.rise+6)||ye.triangle&&ye.fromTriangle(n,t).some(r=>r<-.03)||(be.setPointerCapture(e.pointerId),e.preventDefault(),ut(),kn={x:n,y:t,id:e.pointerId,source:be,rotate:ye.cameraFrame&&yg(ye.cameraFrame,ye.zoom)},ye.planar&&Xl(e))});let Pi=!1;function Ql(){if(cn==="camera")for(const e of["theta","phi","roll"]){const n=lt.querySelector('[data-key="'+e+'"]'),t=lt.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(v[e]),Bt(n)),t&&t.valueAsNumber!==v[e]&&(t.value=String(v[e]))}}Pn.addEventListener("pointerdown",e=>{if(e.button!==0||!e.isPrimary||kn||!ye?.cameraFrame)return;const[n,t]=va(e),r=ea(ye.cameraFrame.cam,.9);Pi=!1,Pn.setPointerCapture(e.pointerId),e.preventDefault(),ut(),kn={x:n,y:t,source:Pn,id:e.pointerId,rotate:(o,s)=>(Math.hypot(o,s)>2&&(Pi=!0),r(o,s))}});Pn.onclick=e=>{(!e.detail||!Pi)&&Ar("camera")};Pn.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!n||!ye?.cameraFrame)return;e.preventDefault();const t=ea(ye.cameraFrame.cam,e.shiftKey?10:1);Yl(t(n[0],n[1])),hn()};for(const e of[be,Pn]){e.addEventListener("pointermove",n=>{n instanceof PointerEvent&&Xl(n)});for(const n of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(n,t=>{!(t instanceof PointerEvent)||!kn||kn.id!==t.pointerId||kn.source!==e||(kn=null,_e==="export"&&(mt(),Tr()&&Kl()),hn())})}Ei.style.setProperty("--accent",Ru);try{await lf()}catch{yo(new Error("Could not load Gentium. The plot is using a fallback font."))}Ot(!1);let Dc=0;new ResizeObserver(()=>{cancelAnimationFrame(Dc),Dc=requestAnimationFrame(()=>{const{width:e,height:n}=be.getBoundingClientRect();e===ye?.W&&n===ye.H||(ga(),Pt())})}).observe(ar);
