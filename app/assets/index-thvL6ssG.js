import{s as we,n as sf,a as Dt,c as ze,r as fe,g as Pi,b as be,x as mn,e as B,d as ke,f as Pn,h as ye,$ as He,i as We,j as Co,k as Ze,l as bt,p as Za,m as af,o as an,q as Se,t as tt,u as Ut,v as Ce,w as cs,y as Me,z as ne,A as Oe,B as Ft,C as nn,D as dn,E as pt,F as Cs,G as sn,H as Oi,I as cf,J as lt,K as uf,L as ar,M as us,N as Ls,O as qc,P as lf,Q as ff,R as pf,S as df,T as Po}from"./figures-BtUWs031.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function ei(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function Ca(e,n="|"){return e.map(t=>Kc(t)).join(n)}function ni(e,n){return typeof n=="bigint"?n.toString():n}class mf{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function ls(e){return new mf(e)}function hf(e){return e==null}function Ei(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function gf(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function Jt(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function Ii(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function Mt(e){return Ii(e._zod.def)??e._zod.def.shape}function Gc(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return Jt(this,n,r),r},enumerable:!0,configurable:!0})}function Bc(e,n,t){n in e?Jt(e,n,t):e[n]=t}function lr(e,n,t,r){const o=Mt(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?Gc(e,s,()=>{const a=n._zod.def.shape[s];return r?r(a,s):a}):Bc(e,s,r?r(i.value,s):i.value))}}function yf(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?Gc(e,t,()=>n[t]):Bc(e,t,r.value))}}function Ln(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function bf(e){return JSON.stringify(e)}function vf(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Jc="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function so(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const wf=ls(()=>{if(at.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function io(e){if(so(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(so(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Vc(e){return io(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const kf=new Set(["string","number","symbol"]);function Or(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Vt(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function X(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function Kc(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function xf(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const Wc={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},_f={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function zf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return lr(s,e,fs(e,n)),Vt(e,Ln(t,{shape:s,checks:[]}))}function fs(e,n){const t=Mt(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function Mf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(fs(e,n)),i={};return lr(i,e,Reflect.ownKeys(Mt(e)).filter(a=>!s.has(a))),Vt(e,Ln(t,{shape:i,checks:[]}))}function Sf(e,n){if(!io(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=Mt(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Vt(e,Ln(e._zod.def,{shape:Hc(e,n)}))}function Hc(e,n){const t={};return lr(t,e,Reflect.ownKeys(Mt(e))),yf(t,n),t}function Pf(e,n){if(!io(n))throw new Error("Invalid input to safeExtend: expected a plain object");return Vt(e,Ln(e._zod.def,{shape:Hc(e,n)}))}function Of(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};lr(t,e,Reflect.ownKeys(Mt(e))),lr(t,n,Reflect.ownKeys(Mt(n)));const r=Ln(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return Vt(e,r)}function La(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const a=t?new Set(fs(n,t)):void 0,c={};return lr(c,n,Reflect.ownKeys(Mt(n)),e&&((u,l)=>a&&!a.has(l)?u:new e({type:"optional",innerType:u}))),Vt(n,Ln(n._zod.def,{shape:c,checks:[]}))}function Ef(e,n,t){const r=t?new Set(fs(n,t)):void 0,o={};return lr(o,n,Reflect.ownKeys(Mt(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),Vt(n,Ln(n._zod.def,{shape:o}))}function rt(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function If(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function ps(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function Gr(e){return typeof e=="string"?e:e?.message}function Ra(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function ti(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function Fr(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:Gr(e.inst?._zod.def?.error?.(e))??Gr(s?.(e))??Gr(n?.error?.(e))??Gr(t.customError?.(e))??Gr(t.localeError?.(e))??"Invalid input",a={};for(const c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(a[c]=e[c]);return a.path??(a.path=[]),a.message=i,n?.reportInput&&(a.input=e.input),a}const $f=/[\uD800-\uDBFF]/;function $i(e){const n=e.length;if(!$f.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function Ni(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function Nf(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function ao(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function jf(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):Tf(e,t,r.value)}}function qt(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function Yc(e,n,t){return qt(e,n,t,!1)}function Xc(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return qt(this,t,r(this))},set(o){qt(this,t,o)}})}return n}function Tf(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:qt(this,n,t.bind(this))},set(r){qt(this,n,r)}})}function Af(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let Rs,jt=!1;const Ff={configurable:!0,get(){jt=!0}};function Ie(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&Rs!==e._zod){Rs=void 0;return}Rs=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,Ff);const o=jt;jt=!1;try{const s=t(this);return jt?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),jt=jt||o,s}catch(s){throw delete this[n],jt=jt||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function Zf(e,n,t,r){const o=Af(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const Cf="~constantCatch";function Lf(e){const n=()=>e;return n[Cf]=!0,n}var Da;const Ds={value:void 0,enumerable:!1};let Ua="captureStackTrace"in Error?Error:null;function Rf(e){const n=Ua;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return Ua=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function $(e,n,t,r){const o={};function s(f){this.def=f,this.constr=p,this.traits=new Set}s.prototype=o;const i=t,a=i&&new WeakSet;function c(f,d){if(f._zod){if(f._zod.traits.has(e))return}else{Ds.value=new s(d);try{Object.defineProperty(f,"_zod",Ds)}finally{Ds.value=void 0}}if(f._zod.traits.add(e),n(f,d),a){const h=Object.getPrototypeOf(f),y=f._zod.constr.prototype;let g=h;for(;g&&g!==y;)g=Object.getPrototypeOf(g);const b=g??h;a.has(b)||(a.add(b),jf(b,i))}const m=p.prototype;for(const h in m)Object.prototype.hasOwnProperty.call(m,h)&&(h in f||(f[h]=m[h].bind(f)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function p(f){const d=r?.Parent?Rf(l):this;c(d,f);const m=d._zod.deferred;if(m){for(const y of m)y();d._zod.deferred=void 0}const h=globalThis.__zod_globalConfig?.postProcessor;return h&&h(d),d}return Object.defineProperty(p,"init",{value:c}),Object.defineProperty(p,Symbol.hasInstance,{value:f=>r?.Parent&&f instanceof r.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(p,"name",{value:e}),p}class cr extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Qc extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(Da=globalThis).__zod_globalConfig??(Da.__zod_globalConfig={});const at=globalThis.__zod_globalConfig;function Kt(e){return e&&Object.assign(at,e),at}function Df(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,ni,2)),e.message}function Uf(e){this._zod.message=e}const qf={get:Df,set:Uf,enumerable:!0,configurable:!0},Us={value:void 0,enumerable:!1},qa=new WeakSet([Object.prototype,Error.prototype]),Gf=(e,n)=>{e.name="$ZodError",Us.value=n,Object.defineProperty(e,"issues",Us),Us.value=void 0,Object.defineProperty(e,"message",qf);const t=Object.getPrototypeOf(e);qa.has(t)||(qa.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},Bf=$("$ZodError",Gf);function Jf(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function Vf(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?Jf(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function Kf(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(a=>r({issues:a},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const a=[...s,...i.path];if(a.length===0)t._errors.push(n(i));else{let c=t,u=0;for(;u<a.length;){const l=a[u],p=u===a.length-1;if(l==="_errors"){p&&c._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(c,l)||Object.defineProperty(c,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const f=c[l];p&&f._errors.push(n(i)),c=f,u++}}}};return r(e),t}function ds(e,n){return{callee:n?.callee??e,Err:n?.Err}}const ji=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise)throw new cr;if(a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Fr(u,i,Kt())));throw Jc(c,s?.callee??n),c}return a.value};return n},Ti=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise&&(a=await a),a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Fr(u,i,Kt())));throw Jc(c,s?.callee??n),c}return a.value};return n},Ai=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new cr;return s.issues.length?eu(e,s.issues,o):{success:!0,data:s.value}};function eu(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>Fr(o,t,Kt()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const Fi=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?eu(e,s.issues,o):{success:!0,data:s.value}},Wf=Symbol.for("zod.compile.invalid"),Hf=Symbol.for("zod.compile.fallback"),Yf=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==Wf)return!0;if(r.definite===!0&&t===void 0)return!1}return Xf(e,n,t)});function Xf(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[Hf]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new cr;return s.issues.length===0}const Qf=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},ep=e=>{const n=ji(e),t=(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,a,ds(t,i))};return t},np=e=>{const n=ji(e),t=(r,o,s,i)=>n(r,o,s,ds(t,i));return t},tp=e=>{const n=Ti(e),t=async(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,a,ds(t,i))};return t},rp=e=>{const n=Ti(e),t=async(r,o,s,i)=>await n(r,o,s,ds(t,i));return t},op=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Ai(e)(n,t,o)},sp=e=>(n,t,r)=>Ai(e)(n,t,r),ip=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Fi(e)(n,t,o)},ap=e=>async(n,t,r)=>Fi(e)(n,t,r),cp=/^[cC][0-9a-z]{6,}$/,up=/^[0-9a-z]+$/,lp=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,fp=/^[0-9a-vA-V]{20}$/,pp=/^[A-Za-z0-9]{27}$/,dp=/^[a-zA-Z0-9_-]{21}$/;function mp(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const hp=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,gp=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Ga=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,yp=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,bp="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function vp(){return new RegExp(bp,"u")}const wp=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,kp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,xp=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,_p=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,zp=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Mp=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Sp=/^https?$/,Pp=/^\+[1-9]\d{6,14}$/,nu="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function Op(e){return new RegExp(`^${e}$`)}const Ep=Op(nu);function ri(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Ip(e){return new RegExp(`^${ri(e)}$`)}function $p(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${ri({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${ri({precision:e.precision})}`:t;return new RegExp(`^${nu}T(?:${r})$`)}const Np=/^[\s\S]{0,}$/,jp=/^-?\d+(?:\.\d+)?$/,Tp=/^(?:true|false)$/i,Ap=/^[^A-Z]*$/,Fp=/^[^a-z]*$/,jn=$("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),Zi=e=>{const n=e.value;return!hf(n)&&n.length!==void 0},Vo={number:"number",bigint:"bigint",object:"date"},tu=$("$ZodCheckLessThan",(e,n)=>{jn.init(e,n);const t=Vo[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:Vo[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),ru=$("$ZodCheckGreaterThan",(e,n)=>{jn.init(e,n);const t=Vo[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:Vo[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Zp=$("$ZodCheckMultipleOf",(e,n)=>{jn.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):gf(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),Cp=$("$ZodCheckNumberFormat",(e,n)=>{jn.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=Wc[n.format];e._zod.check=i=>{const a=i.value;if(t){if(!Number.isInteger(a)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:a,inst:e});return}if(!Number.isSafeInteger(a)){a>0?i.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}a<o&&i.issues.push({origin:"number",input:a,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),a>s&&i.issues.push({origin:"number",input:a,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),Lp=$("$ZodCheckMaxLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=Zi),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?$i(o):s)<=n.maximum)return;const a=Ni(o);r.issues.push({origin:a,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Rp=$("$ZodCheckMinLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=Zi),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?$i(o):s)>=n.minimum)return;const a=Ni(o);r.issues.push({origin:a,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Dp=$("$ZodCheckLengthEquals",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=Zi),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?$i(o):s;if(i===n.length)return;const a=Ni(o),c=i>n.length;r.issues.push({origin:a,...c?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),ms=$("$ZodCheckStringFormat",(e,n)=>{var t,r;jn.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),Up=$("$ZodCheckRegex",(e,n)=>{ms.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),qp=$("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=Ap),ms.init(e,n)}),Gp=$("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=Fp),ms.init(e,n)}),Bp=$("$ZodCheckIncludes",(e,n)=>{jn.init(e,n);const t=Or(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),Jp=$("$ZodCheckStartsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`^${Or(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),Vp=$("$ZodCheckEndsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`.*${Or(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),Kp=$("$ZodCheckOverwrite",(e,n)=>{jn.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class Wp{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const Hp={major:4,minor:6,patch:7},De=$("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=Hp;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(a,c,u)=>{if(a.memo)return a;let l=rt(a),p;for(const f of c){if(f._zod.def.when){if(If(a)||!f._zod.def.when(a))continue}else if(l)continue;const d=a.issues.length,m=f._zod.check(a);if(m instanceof Promise&&u?.async===!1)throw new cr;if(p||m instanceof Promise)p=(p??Promise.resolve()).then(async()=>{await m,a.issues.length!==d&&(ti(a.issues,d,e),l||(l=rt(a,d)))});else{if(a.issues.length===d)continue;ti(a.issues,d,e),l||(l=rt(a,d))}}return p?p.then(()=>a):a},i=(a,c,u)=>{if(rt(a))return a.aborted=!0,a;const l=s(c,o,u);if(l instanceof Promise){if(u.async===!1)throw new cr;return l.then(p=>e._zod.parse(p,u))}return e._zod.parse(l,u)};e._zod.run=(a,c)=>{if(c.skipChecks)return e._zod.parse(a,c);if(c.direction==="backward"){const l=e._zod.parse({value:a.value,issues:[]},{...c,skipChecks:!0});return l instanceof Promise?l.then(p=>i(p,a,c)):i(l,a,c)}const u=e._zod.parse(a,c);if(u instanceof Promise){if(c.async===!1)throw new cr;return u.then(l=>s(l,o,c))}return s(u,o,c)}}},{get"~standard"(){return Yc(this,"~standard",su(this))},set"~standard"(e){qt(this,"~standard",e)}}),ou=(e,n)=>e.issues.length?{issues:e.issues.map(t=>Fr(t,n,Kt()))}:{value:e.value};async function Yp(e,n){const t={async:!0};return ou(await e._zod.run({value:n,issues:[]},t),t)}function su(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return ou(r,t)}catch{}return Yp(e,n)},vendor:"zod",version:1}}const Ci=$("$ZodString",(e,n)=>{De.init(e,n),e._zod.pattern=n.pattern??Np,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),Ue=$("$ZodStringFormat",(e,n)=>{ms.init(e,n),Ci.init(e,n)}),Xp=$("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=gp),Ue.init(e,n)}),Qp=$("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=Ga(r))}else n.pattern??(n.pattern=Ga());Ue.init(e,n)}),ed=$("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=yp),Ue.init(e,n)}),iu=1,Ko=2;function au(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function nd(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?au(e)||Ko:td(e,n)}function td(e,n){if(!n.normalize&&n.protocol?.source===Sp.source&&!/^https?:\/\//i.test(e))return iu;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??Ko}return new URL(e)}catch{return Ko}}const rd=/[\t\n\r]/g;function Ba(e){return e.replace(rd,"")}function od(e,n){return n.lastIndex=0,n.test(e.hostname)}function sd(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const id=$("$ZodURL",(e,n)=>{Ue.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=nd(r,n);if(o===iu){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===Ko){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=Ba(r);return}n.hostname&&!od(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!sd(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:Ba(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),ad=$("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=vp()),Ue.init(e,n)}),cd=$("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?dp:mp(n.length)),Ue.init(e,n)}),ud=$("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=cp),Ue.init(e,n)}),ld=$("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=up),Ue.init(e,n)}),fd=$("$ZodULID",(e,n)=>{n.pattern??(n.pattern=lp),Ue.init(e,n)}),pd=$("$ZodXID",(e,n)=>{n.pattern??(n.pattern=fp),Ue.init(e,n)}),dd=$("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=pp),Ue.init(e,n)}),md=$("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=$p(n)),Ue.init(e,n)}),hd=$("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=Ep),Ue.init(e,n)}),gd=$("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=Ip(n)),Ue.init(e,n)}),yd=$("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=hp),Ue.init(e,n)}),bd=$("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=wp),Ue.init(e,n)}),vd=/^[0-9a-fA-F:.]+$/;function cu(e){return vd.test(e)?au(`http://[${e}]`):!1}const wd=$("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=kp),Ue.init(e,n),e._zod.check=t=>{cu(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),kd=$("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=xp),Ue.init(e,n)});function xd(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:cu(t)}const _d=$("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=_p),Ue.init(e,n),e._zod.check=t=>{xd(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function uu(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const lu=/^[0-9a-zA-Z+/]*={0,2}$/,zd=$("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=lu),Ue.init(e,n),e._zod.check=t=>{uu(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),Li=/^[A-Za-z0-9_-]*$/;function Md(e){if(!Li.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return uu(t)}const Sd=$("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=Li),Ue.init(e,n),e._zod.check=t=>{Md(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),Pd=$("$ZodE164",(e,n)=>{n.pattern??(n.pattern=Pp),Ue.init(e,n)});function Od(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const Ed=$("$ZodJWT",(e,n)=>{Ue.init(e,n),e._zod.check=t=>{Od(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),fu=$("$ZodNumber",(e,n)=>{De.init(e,n),e._zod.pattern=jp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),Id=$("$ZodNumberFormat",(e,n)=>{Cp.init(e,n),fu.init(e,n)}),$d=$("$ZodBoolean",(e,n)=>{De.init(e,n),e._zod.pattern=Tp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),Nd=$("$ZodUnknown",(e,n)=>{De.init(e,n),e._zod.parse=t=>t}),jd=$("$ZodNever",(e,n)=>{De.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function Td(e,n){const t=Ra(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const a=n(s.value);if(a>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[c,u]of Ra(e._zod.def.checks))if(a>c&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,ti(s.issues,l,e),s}}return o(s,i)}}const Ad=e=>Array.isArray(e)?e.length:-1;function Ja(e,n,t){e.issues.length&&n.issues.push(...ps(t,e.issues)),n.value[t]=e.value}const Fd=$("$ZodArray",(e,n)=>{De.init(e,n);const t=at.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],a=o?.abortEarly;for(let c=0;c<s.length;c++){const u=s[c],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(p=>Ja(p,r,c)));else if(Ja(l,r,c),a&&l.issues.length!==0&&rt(l))break}return i.length?Promise.all(i).then(()=>r):r},Td(e,Ad)});function Wo(e,n,t,r,o,s){const i=t in r,a=s==="optional";if(!(!i&&a&&o==="optional")){if(e.issues.length){if(o!==void 0&&a&&!i)return;n.issues.push(...ps(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!a)&&(n.value[t]=void 0):n.value[t]=e.value}}const Zd=[];function pu(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:Zd,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=xf(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function du(e,n,t,r,o,s,i){const a=[],c=o.keySet,u=o.catchall._zod,l=u.def.type,p=u.optin,f=u.optout;let d=0;for(const m in n){if(i&&t.issues.length!==d){if(rt(t,d))break;d=t.issues.length}if(c.has(m))continue;if(m==="__proto__"){l==="never"&&a.push(m);continue}if(l==="never"){a.push(m);continue}const h=u.run({value:n[m],issues:[]},r);h instanceof Promise?e.push(h.then(y=>Wo(y,t,m,n,p,f))):Wo(h,t,m,n,p,f)}return a.length&&t.issues.push({code:"unrecognized_keys",keys:a,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const Cd=$("$ZodObject",(e,n)=>{De.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=ls(()=>pu(n));Ie(e,"propValues",u=>{const l=u.def.shape,p={};for(const f in l){const d=l[f]._zod;if(d.values){Object.prototype.hasOwnProperty.call(p,f)||Jt(p,f,new Set);for(const m of d.values)p[f].add(m);d.optin!==void 0&&p[f].add(void 0)}}return p});const s=so,i=n.catchall;let a;const c=at.memoizer;c?.attach(e),e._zod.parse=(u,l)=>{a??(a=o.value);const p=u.value;if(!s(p))return u.issues.push({expected:"object",code:"invalid_type",input:p,inst:e}),u;u.value=c?c.alloc(e,u,{},l):{};const f=[],d=a.shape,m=l?.abortEarly;let h=u.issues.length;for(const y of a.allKeys){if(m&&u.issues.length!==h){if(rt(u,h))break;h=u.issues.length}if(y==="__proto__")continue;const g=d[y],b=g._zod.optin,w=g._zod.optout,M=g._zod.run({value:p[y],issues:[]},l);M instanceof Promise?f.push(M.then(z=>Wo(z,u,y,p,b,w))):Wo(M,u,y,p,b,w)}return i?du(f,p,u,l,o.value,e,m===!0):f.length?Promise.all(f).then(()=>u):u}}),Ld=$("$ZodObjectJIT",(e,n)=>{Cd.init(e,n);const t=e._zod.parse,r=ls(()=>pu(n)),o=at.memoizer,s=d=>{const m=r.value,h=m.symbolKeys,y=new Wp(["payload","ctx"],{shape:d,inst:e,memo:o,syms:h}),g=z=>`shape[${z}]._zod.run({ value: input[${z}], issues: [] }, ctx)`,b=(z,_)=>`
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
          }`;y.write("const input = payload.value;");const w=Object.create(null);let M=0;for(const z of m.allKeys)w[z]=`key_${M++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const z of m.allKeys){if(z==="__proto__")continue;const _=w[z],x=typeof z=="symbol"?`syms[${h.indexOf(z)}]`:bf(z),k=`${x} in input`,P=d[z],O=P?._zod?.optin,j=O!==void 0,I=P?._zod?.optout==="optional";if(y.write(`const ${_} = ${g(x)};`),j&&I){const T=O==="optional"?`${_}_present`:`${_}.value !== undefined || ${_}_present`;y.write(`
        const ${_}_present = ${k};
        if (!${_}.issues.length || ${_}_present) {
          if (${_}.issues.length) {${b(_,x)}
          }

          if (${T}) {
            newResult[${x}] = ${_}.value;
          }
        }

      `)}else j?(y.write(`
        if (${_}.issues.length) {${b(_,x)}
        }
      `),O==="defaulted"?y.write(`newResult[${x}] = ${_}.value;`):y.write(`
        if (${_}.value !== undefined || ${k}) {
          newResult[${x}] = ${_}.value;
        }
      `)):y.write(`
        const ${_}_present = ${k};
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

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const a=so,c=!at.jitless,l=c&&wf.value,p=n.catchall;let f;e._zod.parse=(d,m)=>{f??(f=r.value);const h=d.value;return a(h)?c&&l&&m?.async===!1&&m.jitless!==!0?(i||(i=s(n.shape)),d=i(d,m),p?du([],h,d,m,f,e,m?.abortEarly===!0):d):t(d,m):(d.issues.push({expected:"object",code:"invalid_type",input:h,inst:e}),d)}});function Va(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!rt(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>Fr(i,r,Kt())))}),n)}const mu=$("$ZodUnion",(e,n)=>{De.init(e,n),Ie(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),Ie(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),Ie(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),Ie(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>Ei(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const a of n.options){const c=a._zod.run({value:r.value,issues:[]},o);if(c instanceof Promise)i.push(c),s=!0;else{if(c.issues.length===0)return c;i.push(c)}}return s?Promise.all(i).then(a=>Va(a,r,e,o)):Va(i,r,e,o)}});function Rd(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const Dd=$("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,mu.init(e,n);const t=e._zod.parse;Ie(e,"propValues",o=>{const s={};let i=0;for(const a of o.def.options){const c=a._zod.propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);c[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(c)){Object.prototype.hasOwnProperty.call(s,u)||Jt(s,u,new Set);for(const p of l)s[u].add(p)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=Ii(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=ls(()=>Rd(n));e._zod.parse=(o,s)=>{const i=o.value;if(!so(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const a=i?.[n.discriminator],c=r.value.get(a);return c&&(a!==void 0||s.direction!=="backward")?c._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),Ud=$("$ZodIntersection",(e,n)=>{De.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([c,u])=>Ka(t,c,u)):Ka(t,s,i)}});function oi(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(io(e)&&io(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=oi(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=oi(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function Ka(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let p;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),p=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const f=String(u.path[0]);s.has(f)||s.set(f,u),p=[f]}else return!1;for(const f of p)r.has(f)||r.set(f,{}),r.get(f)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const a=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(a.length){const u=o?a.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of a)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const c=oi(n.value,t.value);if(!c.valid){if(rt(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}const qd=$("$ZodTuple",(e,n)=>{De.init(e,n);const t=n.items,r=at.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const a=[],c=Wa(t,"optin"),u=Wa(t,"optout");if(!n.rest){if(i.length<c)return o.issues.push({code:"too_small",minimum:c,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),p=n.rest?s?.abortEarly:void 0;let f=!1;for(let d=0;d<t.length;d++){const m=t[d]._zod.run({value:i[d],issues:[]},s);m instanceof Promise?a.push(m.then(h=>{l[d]=h})):(l[d]=m,p&&!f&&m.issues.length&&(f=rt(m)))}if(n.rest&&!f){let d=t.length-1;const m=i.slice(t.length);let h=o.issues.length;for(const y of m){if(p&&o.issues.length!==h){if(rt(o,h))break;h=o.issues.length}d++;const g=n.rest._zod.run({value:y,issues:[]},s);g instanceof Promise?a.push(g.then(b=>Ha(b,o,d))):Ha(g,o,d)}}return a.length?Promise.all(a).then(()=>Ya(l,o,t,i,u)):Ya(l,o,t,i,u)}});function Wa(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function Ha(e,n,t){e.issues.length&&n.issues.push(...ps(t,e.issues)),n.value[t]=e.value}function Ya(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],a=s<r.length;if(!a&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!a&&s>=o){n.value.length=s;break}n.issues.push(...ps(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const Gd=$("$ZodEnum",(e,n)=>{De.init(e,n);const t=ei(n.entries),r=new Set(t);e._zod.values=r,Ie(e,"pattern",o=>{const s=ei(o.def.entries).filter(i=>kf.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>Or(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),Bd=$("$ZodLiteral",(e,n)=>{De.init(e,n);const t=new Set(n.values);e._zod.values=t,Ie(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?Or(s):s?Or(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),Jd=$("$ZodTransform",(e,n)=>{De.init(e,n),e._zod.optin="optional",at.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Qc(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new cr;return t.value=o,t}});function Xa(e,n){return e.value=n.issues.length?void 0:n.value,e}const hu=$("$ZodOptional",(e,n)=>{De.init(e,n),Ie(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",Ie(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),Ie(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Ei(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Xa(t,s)):Xa(t,o)}return n.innerType._zod.run(t,r)}}),Vd=$("$ZodExactOptional",(e,n)=>{hu.init(e,n),Ie(e,"values",t=>t.def.innerType._zod.values),Ie(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),Kd=$("$ZodNullable",(e,n)=>{De.init(e,n),Ie(e,"optin",t=>t.def.innerType._zod.optin),Ie(e,"optout",t=>t.def.innerType._zod.optout),Ie(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Ei(r.source)}|null)$`):void 0}),Ie(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),Wd=$("$ZodDefault",(e,n)=>{De.init(e,n),e._zod.optin="defaulted",Ie(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Qa(s,n)):Qa(o,n)}});function Qa(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const Hd=$("$ZodPrefault",(e,n)=>{De.init(e,n),e._zod.optin="defaulted",Ie(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),Yd=$("$ZodNonOptional",(e,n)=>{De.init(e,n),Ie(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>ec(s,e)):ec(o,e)}});function ec(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function nc(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>Fr(o,r,Kt()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const Xd=$("$ZodCatch",(e,n)=>{De.init(e,n),Ie(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),Ie(e,"optout",t=>t.def.innerType._zod.optout),Ie(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>nc(t,s,n,r)):nc(t,o,n,r)}}),Qd=$("$ZodPipe",(e,n)=>{De.init(e,n),Ie(e,"values",t=>t.def.in._zod.values),Ie(e,"optin",t=>t.def.in._zod.optin),Ie(e,"optout",t=>t.def.out._zod.optout),Ie(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>Oo(i,n.in,r)):Oo(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>Oo(s,n.out,r)):Oo(o,n.out,r)}});function Oo(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const em=$("$ZodReadonly",(e,n)=>{De.init(e,n),Ie(e,"propValues",t=>t.def.innerType._zod.propValues),Ie(e,"values",t=>t.def.innerType._zod.values),Ie(e,"optin",t=>t.def.innerType?._zod?.optin),Ie(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(tc):tc(o)}});function tc(e){return e.memo||(e.value=Object.freeze(e.value)),e}const nm=$("$ZodCustom",(e,n)=>{jn.init(e,n),De.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>rc(s,t,r,e));rc(o,t,r,e)}});function rc(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(ao(o))}}class tm extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const si="~memo",oc=[];function gu(e){return e!==null&&typeof e=="object"}function qs(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const yu=new WeakMap,Kr=0,Lo=1,eo=2;function Ro(e,n,t){const r=yu.get(e);if(r!==void 0)return r?eo:Kr;if(n.has(e))return eo;n.add(e);let o=Kr;const s=l=>{if(o!==eo&&l?._zod){const p=Ro(l,n);p>o&&(o=p)}},i=(l,p)=>{let f=Kr;for(const d of Reflect.ownKeys(l)){const m=Object.getOwnPropertyDescriptor(l,d);if(!m.enumerable)continue;const h=m.get?Lo:m.value?._zod?Ro(m.value,n):Kr;h>f&&(f=h)}return f},a=l=>{l>o&&(o=l)},c=e._zod.def;switch(c.type){case"object":{const l=Ii(c);a(l?i(l):Lo),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const l of c.items)s(l);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const l of c.options)s(l);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const l=c._cachedInner??void 0;a(l?Ro(l,n):Lo);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in c){const p=Object.getOwnPropertyDescriptor(c,l);if(!p||p.get)continue;const f=p.value;if(!(!f||typeof f!="object")){if(f._zod)s(f);else if(Array.isArray(f))for(const d of f)s(d)}}}return n.delete(e),rm(e,o)}function rm(e,n){return n!==Lo&&yu.set(e,n===eo),n}function om(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let Eo;const Io=[],sm={alloc(e,n,t){const r=Eo;if(!r)return t;Eo=void 0;const o={value:t,issues:null};return r.set(n.value,o),Io.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&am(s,o.value))throw new tm;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,a=(c,u)=>{if(t===void 0){const g=Ro(e,new Set);if(g===Kr)return e._zod.parse=i,e._zod.run===a&&(e._zod.run=i),i(c,u);g===eo||r?t=!0:r=!0}const l=c.value;if(!gu(l))return i(c,u);let p=u[si];p||(p={buckets:new WeakMap,backEdges:void 0},u[si]=p);let f;o===u?f=s:(f=om(p,e),o=u,s=f);const d=f.get(l);if(d)return c.value=d.value,d.issues?d.issues.length&&c.issues.push(...qs(d.issues)):(c.memo=!0,p.backEdges??(p.backEdges=new WeakSet),p.backEdges.add(d.value)),c;Eo=f;const m=Io.length,h=i(c,u);Eo=void 0;const y=Io.length>m?Io.pop():void 0;return h instanceof Promise?h.then(g=>(y&&(y.issues=g.issues.length?qs(g.issues):oc),g)):(y&&(y.issues=h.issues.length?qs(h.issues):oc),h)};e._zod.parse=a,e._zod.run===i&&(e._zod.run=a)})}};function im(){return sm}function am(e,n){const t=e[si]?.backEdges;return t!==void 0&&gu(n)&&t.has(n)}const cm=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),a=Nf(s.input),c=o(a,s.input);return`Invalid input: expected ${i}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Kc(s.values[0])}`:`Invalid option: expected one of ${Ca(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",a=n(s.origin);return a?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${a.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",a=n(s.origin);return a?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${a.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${Ca(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(a=>`'${a}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function um(){return{localeError:cm()}}var sc;class lm{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function fm(){return new lm}(sc=globalThis).__zod_globalRegistry??(sc.__zod_globalRegistry=fm());const Wr=globalThis.__zod_globalRegistry;function bu(e){return e.checks&&(e.checks=[...e.checks]),e}function pm(e,n){return new e(bu({type:"string",...X(n)}))}function dm(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...X(n)})}function mm(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...X(n)})}function hm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...X(n)})}function gm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...X(n)})}function ym(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...X(n)})}function bm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...X(n)})}function vm(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...X(n)})}function wm(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...X(n)})}function km(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...X(n)})}function xm(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...X(n)})}function _m(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...X(n)})}function zm(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...X(n)})}function Mm(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...X(n)})}function Sm(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...X(n)})}function Pm(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...X(n)})}function Om(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...X(n)})}function Em(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...X(n)})}function Im(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...X(n)})}function $m(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...X(n)})}function Nm(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...X(n)})}function jm(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...X(n)})}function Tm(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...X(n)})}function Am(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...X(n)})}function Fm(e,n){return new e({type:"string",format:"date",check:"string_format",...X(n)})}function Zm(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...X(n)})}function Cm(e,n){return new e({type:"string",format:"duration",check:"string_format",...X(n)})}function Lm(e,n){return new e(bu({type:"number",checks:[],...X(n)}))}function Rm(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...X(n)})}function Dm(e,n){return new e({type:"boolean",...X(n)})}function Um(e){return new e({type:"unknown"})}function qm(e,n){return new e({type:"never",...X(n)})}function ic(e,n){return new tu({check:"less_than",...X(n),value:e,inclusive:!1})}function Gs(e,n){return new tu({check:"less_than",...X(n),value:e,inclusive:!0})}function ac(e,n){return new ru({check:"greater_than",...X(n),value:e,inclusive:!1})}function Bs(e,n){return new ru({check:"greater_than",...X(n),value:e,inclusive:!0})}function cc(e,n){return new Zp({check:"multiple_of",...X(n),value:e})}function vu(e,n){return new Lp({check:"max_length",...X(n),maximum:e})}function Ho(e,n){return new Rp({check:"min_length",...X(n),minimum:e})}function wu(e,n){return new Dp({check:"length_equals",...X(n),length:e})}function Gm(e,n){return new Up({check:"string_format",format:"regex",...X(n),pattern:e})}function Bm(e){return new qp({check:"string_format",format:"lowercase",...X(e)})}function Jm(e){return new Gp({check:"string_format",format:"uppercase",...X(e)})}function Vm(e,n){return new Bp({check:"string_format",format:"includes",...X(n),includes:e})}function Km(e,n){return new Jp({check:"string_format",format:"starts_with",...X(n),prefix:e})}function Wm(e,n){return new Vp({check:"string_format",format:"ends_with",...X(n),suffix:e})}function Zr(e){return new Kp({check:"overwrite",tx:e})}function Hm(e){return Zr(n=>n.normalize(e))}function Ym(){return Zr(e=>e.trim())}function Xm(){return Zr(e=>e.toLowerCase())}function Qm(){return Zr(e=>e.toUpperCase())}function eh(){return Zr(e=>vf(e))}function nh(e,n,t){return new e({type:"array",element:n,...X(t)})}function th(e,n,t){return new e({type:"custom",check:"custom",fn:n,...X(t)})}function rh(e,n){const t=oh(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(ao(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(ao(s))}},e(r.value,r)),n);return t}function oh(e,n){const t=new jn({check:"custom",...X(n)});return t._zod.check=e,t}function no(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&Jt(e,r,t[r]);return e}function ku(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??Wr,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function Gt(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function un(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const a=e._zod.toJSONSchema?.();if(a)i.schema=a;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const f=i.schema,d=n.processors[o.type];if(!d)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);d(e,n,f,l)}const p=e._zod.parent;p&&(i.ref||(i.ref=p),un(p,n,l),n.seen.get(p).isParent=!0)}const c=n.metadataRegistry.get(e);return c&&no(i.schema,c),n.io==="input"&&Sn(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function uc(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function xu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const a=e.metadataRegistry.get(i[0])?.id;if(a){const c=r.get(a);if(c&&c!==i[0])throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(a,i[0])}}const o=i=>{const a=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const p=e.external.registry.get(i[0])?.id,f=e.external.uri??(m=>m);if(p)return{ref:f(p)};const d=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=d,{defId:d,ref:`${f("__shared")}#/${a}/${uc(d)}`}}const c="#",u=`${c}/${a}/`;if(i[1]===t&&!i[1].schema.id)return{ref:c};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+uc(l)}},s=i=>{if(i[1].schema.$ref)return;const a=i[1],{ref:c,defId:u}=o(i);a.def={...a.schema},u&&(a.defId=u);const l=a.schema;for(const p in l)delete l[p];l.$ref=c};if(e.cycles==="throw")for(const i of e.seen.entries()){const a=i[1];if(a.cycle)throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const a=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(a.cycle){s(i);continue}a.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function _u(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;_u(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const zu=new Set(["type","properties","required","additionalProperties"]),lc=["oneOf","anyOf"];function fc(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function ii(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!zu.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const a=[];for(const u of n){const l=u.properties?.[i]??fc(u);l!=null&&(a.some(p=>JSON.stringify(p)===JSON.stringify(l))||a.push(l))}const c=a.length===1?a[0]:ii(a)??{allOf:a};Jt(t,i,c)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const a=fc(i);a&&!s.some(c=>JSON.stringify(c)===JSON.stringify(a))&&s.push(a)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function sh(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of zu)if(o in e)return;const t=n.filter(o=>lc.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=ii(n);else{const o=t[0],s=lc.find(c=>Array.isArray(o[c]));if(Object.keys(o).length!==1)return;const i=n.filter(c=>c!==o),a=o[s].map(c=>ii([...i,c]));if(a.some(c=>!c))return;r={[s]:a}}r&&(delete e.allOf,no(e,r))}function Mu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=a=>{const c=e.seen.get(a);if(c.ref===null)return;const u=c.def??c.schema,l={...u},p=c.ref;if(c.ref=null,p){r(p);const d=e.seen.get(p),m=d.schema;if(m.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(m)):no(u,m),no(u,l),a._zod.parent===p)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(m.$ref&&d.def)for(const y in u)y==="$ref"||y==="allOf"||y in d.def&&JSON.stringify(u[y])===JSON.stringify(d.def[y])&&delete u[y]}const f=a._zod.parent;if(f&&f!==p){r(f);const d=e.seen.get(f);if(d?.schema.$ref&&(u.$ref=d.schema.$ref,d.def))for(const m in u)m==="$ref"||m==="allOf"||m in d.def&&JSON.stringify(u[m])===JSON.stringify(d.def[m])&&delete u[m]}e.override({zodSchema:a,jsonSchema:u,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const a of[...e.seen.entries()].reverse())r(a[0]);if(e.target!=="openapi-3.0")for(const a of e.seen.entries())_u(a[1].def??a[1].schema);for(const a of e.deferred)a();if(e.intersections.length){const a=new Map;for(const c of e.seen.values())for(const u of[c.schema,c.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const p=a.get(l);p?p.push(u):a.set(l,[u])}for(const c of e.intersections)for(const u of a.get(c)??[])sh(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const a=e.external.registry.get(n)?.id;if(!a)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(a)}no(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const a of e.seen.entries()){const c=a[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,Jt(i,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const a=JSON.parse(JSON.stringify(o));return Object.defineProperty(a,"~standard",{value:{...n["~standard"],jsonSchema:{input:Yo(n,"input",e.processors),output:Yo(n,"output",e.processors)}},enumerable:!1,writable:!1}),a}catch{throw new Error("Error converting schema to JSON.")}}function Sn(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return Sn(r.element,t);if(r.type==="set")return Sn(r.valueType,t);if(r.type==="lazy")return Sn(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return Sn(r.innerType,t);if(r.type==="intersection")return Sn(r.left,t)||Sn(r.right,t);if(r.type==="record"||r.type==="map")return Sn(r.keyType,t)||Sn(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:Sn(r.in,t)||Sn(r.out,t);if(r.type==="object"){for(const o in r.shape)if(Sn(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(Sn(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(Sn(o,t))return!0;return!!(r.rest&&Sn(r.rest,t))}return!1}const ih=(e,n={})=>t=>{const r=ku({...t,processors:n});return un(e,r),xu(r,e),Mu(r,e)},Yo=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=ku({...o??{},target:s,io:n,processors:t});return un(e,i),xu(i,e),Mu(i,e)},Er=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},Ir=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},pc=(e,n)=>{Er(e,"minimum",n),Ir(e,"maximum",n)},Su=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},Pu=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},Ou=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},Eu=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},dc=(e,n)=>Er(e,"minimum",n.minimum),mc=(e,n)=>Ir(e,"maximum",n.maximum),hc=e=>(n,t)=>{Eu(n,t.format);const[r,o]=e[t.format];Er(n,"minimum",r),Ir(n,"maximum",o)},ah={greater_than:(e,n)=>Er(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>Ir(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>Su(e,n.value),number_format:hc(Wc),bigint_format:hc(_f),min_length:dc,max_length:mc,length_equals:(e,n)=>pc(e,n.length),min_size:dc,max_size:mc,size_equals:(e,n)=>pc(e,n.size),string_format:(e,n)=>{Eu(e,n.format),n.pattern&&Pu(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>Ou(e,n.mime)};function ot(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)ah[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&Er(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&Er(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&Ir(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&Ir(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&Su(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&Ou(n,o.mime);for(const s of o.patterns??[])Pu(n,s);return n}const ch={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},uh=new Map([[lu,zp],[Li,Mp]]),lh=e=>uh.get(e)??e,fh=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:a,patterns:c,contentEncoding:u,laxFormat:l}=ot(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),a&&(o.format=ch[a]??a,o.format===""&&delete o.format,(a==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),c&&c.size>0){const p=[...c].map(lh);p.length===1?o.pattern=p[0].source:p.length>1&&(o.allOf=[...p.map(f=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:f.source}))])}},ph=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:a,exclusiveMaximum:c,exclusiveMinimum:u,isInt:l}=ot(e);o.type=l?"integer":"number";const p=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),f=typeof c=="number"&&c<=(i??Number.POSITIVE_INFINITY),d=n.target==="draft-04"||n.target==="openapi-3.0";if(p?d?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),f?d?(o.maximum=c,o.exclusiveMaximum=!0):o.exclusiveMaximum=c:typeof i=="number"&&(o.maximum=i),a){const m=new Set;for(const g of a)Number.isFinite(g)&&g!==0?m.add(Math.abs(g)):Gt(e,n,o,r,`A multipleOf divisor of ${g} cannot be represented in JSON Schema`);const[h,...y]=m;h!==void 0&&(o.multipleOf=h),y.length&&(o.allOf=[...o.allOf??[],...y.map(g=>({multipleOf:g}))])}},dh=(e,n,t,r)=>{t.type="boolean"},mh=(e,n,t,r)=>{t.not={}},hh=(e,n,t,r)=>{},gh=(e,n,t,r)=>{const o=e._zod.def,s=ei(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},yh=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(Gt(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(Gt(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},bh=(e,n,t,r)=>{Gt(e,n,t,r,"Custom types cannot be represented in JSON Schema")},vh=(e,n,t,r)=>{Gt(e,n,t,r,"Transforms cannot be represented in JSON Schema")},wh=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:a}=ot(e);typeof i=="number"&&(o.minItems=i),typeof a=="number"&&(o.maxItems=a),o.type="array",o.items=un(s.element,n,{...r,path:[...r.path,"items"]})};function Xo(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?Xo(n.out):n.type==="catch"?Xo(n.innerType):e._zod.optin}const kh=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&Gt(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)Jt(o.properties,u,un(i[u],n,{...r,path:[...r.path,"properties",u]}));const c=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?Xo(l)===void 0:l._zod.optout===void 0)&&c.push(u)}c.length>0&&(o.required=c),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=un(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},xh=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((a,c)=>un(a,n,{...r,path:[...r.path,s?"oneOf":"anyOf",c]}));s?t.oneOf=i:t.anyOf=i},_h=(e,n,t,r)=>{const o=e._zod.def,s=un(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=un(o.right,n,{...r,path:[...r.path,"allOf",1]}),a=u=>"allOf"in u&&Object.keys(u).length===1,c=[...a(s)?s.allOf:[s],...a(i)?i.allOf:[i]];t.allOf=c,n.intersections.push(c)},zh=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",a=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",c=s.items.map((h,y)=>un(h,n,{...r,path:[...r.path,i,y]})),u=s.rest?un(s.rest,n,{...r,path:[...r.path,a,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const h=s.items[l-1];if(!(n.io==="input"?Xo(h)!==void 0:h._zod.optout==="optional"))break;l--}const p=s.items.length,f=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=c,f?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):n.target==="openapi-3.0"?(o.items={anyOf:c},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):(o.items=c,f?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),f&&(o.maxItems=p));const{minimum:d,maximum:m}=ot(e);typeof d=="number"&&(o.minItems=d),typeof m=="number"&&(o.maxItems=m)},Mh=(e,n,t,r)=>{const o=e._zod.def,s=un(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},Sh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},Ri=Symbol();function Iu(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(a,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(Gt(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),Ri):JSON.parse(i)}const Ph=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=Iu(o.defaultValue,e,n,t,r);i!==Ri&&(t.default=i)},Oh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=Iu(o.defaultValue,e,n,t,r);i!==Ri&&(t._prefault=i)},Eh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{Gt(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},Ih=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;un(i,n,r);const a=n.seen.get(e);a.ref=i},$h=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},$u=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},gc=new WeakSet([Object.prototype,Error.prototype]);function $o(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const Nh=(e,n)=>{Bf.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);gc.has(t)||(gc.add(t),$o(t,"format",r=>o=>Kf(r,o)),$o(t,"flatten",r=>o=>Vf(r,o)),$o(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,ni,2)}),$o(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,ni,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Gn=$("ZodError",Nh,void 0,{Parent:Error}),jh=ji(Gn),Th=Ti(Gn),Ah=Ai(Gn),Fh=Fi(Gn),Zh=ep(Gn),Ch=np(Gn),Lh=tp(Gn),Rh=rp(Gn),Dh=op(Gn),Uh=sp(Gn),qh=ip(Gn),Gh=ap(Gn);function Bh(){at.localeError||Kt(um())}function hs(){at.memoizer||Kt({memoizer:im()})}const Be=$("ZodType",(e,n)=>(Bh(),De.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(Ln(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return Vt(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(B0(e,n))},superRefine(e,n){return this.check(J0(e,n))},overwrite(e){return this.check(Zr(e))},optional(){return bc(this)},exactOptional(){return N0(this)},nullable(){return vc(this)},nullish(){return bc(vc(this))},nonoptional(e){return C0(this,e)},array(){return Mr(this)},or(e){return _0([this,e])},and(e){return P0(this,e)},transform(e){return wc(this,$0(e))},default(e){return A0(this,e)},prefault(e){return Z0(this,e)},catch(e){return R0(this,e)},pipe(e){return wc(this,e)},readonly(){return q0(this)},describe(e){const n=this.clone();return Wr.add(n,{description:e}),n},meta(...e){if(e.length===0)return Wr.get(this);const n=this.clone();return Wr.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return Yc(this,"~standard",{...su(this),jsonSchema:{input:Yo(this,"input"),output:Yo(this,"output")}})},set"~standard"(e){qt(this,"~standard",e)},parse:function e(n,t){return jh(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await Th(this,n,t,{callee:e})},safeParse(e,n){return Ah(this,e,n)},async safeParseAsync(e,n){return Fh(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){qt(this,"spa",e)},validate(e,n){return Yf(this,e,n)},validateAsync(e,n){return Qf(this,e,n)},encode:function e(n,t){return Zh(this,n,t,{callee:e})},decode:function e(n,t){return Ch(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await Lh(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await Rh(this,n,t,{callee:e})},safeEncode(e,n){return Dh(this,e,n)},safeDecode(e,n){return Uh(this,e,n)},async safeEncodeAsync(e,n){return qh(this,e,n)},async safeDecodeAsync(e,n){return Gh(this,e,n)},toJSONSchema(e){return ih(this,{})(e)},get description(){return Wr.get(this)?.description},get _def(){return this._zod.def}}),Nu=$("_ZodString",(e,n)=>{Ci.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>fh(e,t,r)},Xc({format:e=>ot(e).format??null,minLength:e=>ot(e).minimum??null,maxLength:e=>ot(e).maximum??null},{regex(...e){return this.check(Gm(...e))},includes(...e){return this.check(Vm(...e))},startsWith(...e){return this.check(Km(...e))},endsWith(...e){return this.check(Wm(...e))},min(...e){return this.check(Ho(...e))},max(...e){return this.check(vu(...e))},length(...e){return this.check(wu(...e))},nonempty(...e){return this.check(Ho(1,...e))},lowercase(e){return this.check(Bm(e))},uppercase(e){return this.check(Jm(e))},trim(){return this.check(Ym())},normalize(...e){return this.check(Hm(...e))},toLowerCase(){return this.check(Xm())},toUpperCase(){return this.check(Qm())},slugify(){return this.check(eh())}})),Jh=$("ZodString",(e,n)=>{Ci.init(e,n),Nu.init(e,n)},{email(e){return this.check(dm(Yh,e))},url(e){return this.check(vm(Qh,e))},jwt(e){return this.check(Tm(m0,e))},emoji(e){return this.check(wm(e0,e))},guid(e){return this.check(mm(Xh,e))},uuid(e){return this.check(hm(No,e))},uuidv4(e){return this.check(gm(No,e))},uuidv6(e){return this.check(ym(No,e))},uuidv7(e){return this.check(bm(No,e))},nanoid(e){return this.check(km(n0,e))},cuid(e){return this.check(xm(t0,e))},cuid2(e){return this.check(_m(r0,e))},ulid(e){return this.check(zm(o0,e))},base64(e){return this.check($m(f0,e))},base64url(e){return this.check(Nm(p0,e))},xid(e){return this.check(Mm(s0,e))},ksuid(e){return this.check(Sm(i0,e))},ipv4(e){return this.check(Pm(a0,e))},ipv6(e){return this.check(Om(c0,e))},cidrv4(e){return this.check(Em(u0,e))},cidrv6(e){return this.check(Im(l0,e))},e164(e){return this.check(jm(d0,e))},datetime(e){return this.check(Am(Vh,e))},date(e){return this.check(Fm(Kh,e))},time(e){return this.check(Zm(Wh,e))},duration(e){return this.check(Cm(Hh,e))}});function ju(e){return pm(Jh,e)}const Je=$("ZodStringFormat",(e,n)=>{Ue.init(e,n),Nu.init(e,n)}),Vh=$("ZodISODateTime",(e,n)=>{md.init(e,n),Je.init(e,n)}),Kh=$("ZodISODate",(e,n)=>{hd.init(e,n),Je.init(e,n)}),Wh=$("ZodISOTime",(e,n)=>{gd.init(e,n),Je.init(e,n)}),Hh=$("ZodISODuration",(e,n)=>{yd.init(e,n),Je.init(e,n)}),Yh=$("ZodEmail",(e,n)=>{ed.init(e,n),Je.init(e,n)}),Xh=$("ZodGUID",(e,n)=>{Xp.init(e,n),Je.init(e,n)}),No=$("ZodUUID",(e,n)=>{Qp.init(e,n),Je.init(e,n)}),Qh=$("ZodURL",(e,n)=>{id.init(e,n),Je.init(e,n)}),e0=$("ZodEmoji",(e,n)=>{ad.init(e,n),Je.init(e,n)}),n0=$("ZodNanoID",(e,n)=>{cd.init(e,n),Je.init(e,n)}),t0=$("ZodCUID",(e,n)=>{ud.init(e,n),Je.init(e,n)}),r0=$("ZodCUID2",(e,n)=>{ld.init(e,n),Je.init(e,n)}),o0=$("ZodULID",(e,n)=>{fd.init(e,n),Je.init(e,n)}),s0=$("ZodXID",(e,n)=>{pd.init(e,n),Je.init(e,n)}),i0=$("ZodKSUID",(e,n)=>{dd.init(e,n),Je.init(e,n)}),a0=$("ZodIPv4",(e,n)=>{bd.init(e,n),Je.init(e,n)}),c0=$("ZodIPv6",(e,n)=>{wd.init(e,n),Je.init(e,n)}),u0=$("ZodCIDRv4",(e,n)=>{kd.init(e,n),Je.init(e,n)}),l0=$("ZodCIDRv6",(e,n)=>{_d.init(e,n),Je.init(e,n)}),f0=$("ZodBase64",(e,n)=>{zd.init(e,n),Je.init(e,n)}),p0=$("ZodBase64URL",(e,n)=>{Sd.init(e,n),Je.init(e,n)}),d0=$("ZodE164",(e,n)=>{Pd.init(e,n),Je.init(e,n)}),m0=$("ZodJWT",(e,n)=>{Ed.init(e,n),Je.init(e,n)}),Tu=$("ZodNumber",(e,n)=>{fu.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>ph(e,t,r,o),e.isFinite=!0},Xc({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=ot(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=ot(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=ot(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>ot(e).format??null},{gt(e,n){return this.check(ac(e,n))},gte(e,n){return this.check(Bs(e,n))},min(e,n){return this.check(Bs(e,n))},lt(e,n){return this.check(ic(e,n))},lte(e,n){return this.check(Gs(e,n))},max(e,n){return this.check(Gs(e,n))},int(e){return this.check(ai(e))},safe(e){return this.check(ai(e))},positive(e){return this.check(ac(0,e))},nonnegative(e){return this.check(Bs(0,e))},negative(e){return this.check(ic(0,e))},nonpositive(e){return this.check(Gs(0,e))},multipleOf(e,n){return this.check(cc(e,n))},step(e,n){return this.check(cc(e,n))},finite(){return this}}));function h0(e){return Lm(Tu,e)}const g0=$("ZodNumberFormat",(e,n)=>{Id.init(e,n),Tu.init(e,n)});function ai(e){return Rm(g0,e)}const y0=$("ZodBoolean",(e,n)=>{$d.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>dh(e,t,r)});function b0(e){return Dm(y0,e)}const v0=$("ZodUnknown",(e,n)=>{Nd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>hh()});function yc(){return Um(v0)}const w0=$("ZodNever",(e,n)=>{jd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>mh(e,t,r)});function Au(e){return qm(w0,e)}const k0=$("ZodArray",(e,n)=>{hs(),Fd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>wh(e,t,r,o),e.element=n.element},{min(e,n){return this.check(Ho(e,n))},nonempty(e){return this.check(Ho(1,e))},max(e,n){return this.check(vu(e,n))},length(e,n){return this.check(wu(e,n))},unwrap(){return this.element}});function Mr(e,n){return nh(k0,e,n)}const Fu=$("ZodObject",(e,n)=>{hs(),Ld.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>kh(e,t,r,o),Zf(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return tn(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Ln(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Ln(this._zod.def,{catchall:yc()}))},loose(){return this.clone(Ln(this._zod.def,{catchall:yc()}))},strict(){return this.clone(Ln(this._zod.def,{catchall:Au()}))},strip(){return this.clone(Ln(this._zod.def,{catchall:void 0}))},extend(e){return Sf(this,e)},safeExtend(e){return Pf(this,e)},merge(e){return Of(this,e)},pick(e){return zf(this,e)},omit(e){return Mf(this,e)},partial(...e){return La(Di,this,e[0])},exactPartial(...e){return La(Cu,this,e[0],"exactPartial")},required(...e){return Ef(Lu,this,e[0])}});function x0(e,n){const t={type:"object",shape:e??{},...X(n)};return new Fu(t)}function _n(e,n){return new Fu({type:"object",shape:e,catchall:Au(),...X(n)})}const Zu=$("ZodUnion",(e,n)=>{mu.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>xh(e,t,r,o),e.options=n.options});function _0(e,n){return new Zu({type:"union",options:e,...X(n)})}const z0=$("ZodDiscriminatedUnion",(e,n)=>{Zu.init(e,n),Dd.init(e,n)});function M0(e,n,t){return new z0({type:"union",options:n,discriminator:e,...X(t)})}const S0=$("ZodIntersection",(e,n)=>{Ud.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>_h(e,t,r,o)});function P0(e,n){return new S0({type:"intersection",left:e,right:n})}const O0=$("ZodTuple",(e,n)=>{hs(),qd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>zh(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new Di({type:"optional",innerType:n}))})}});function $t(e,n,t){const r=n instanceof De,o=r?t:n,s=r?n:null;return new O0({type:"tuple",items:e,rest:s,...X(o)})}const ci=$("ZodEnum",(e,n)=>{Gd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(r,o,s)=>gh(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new ci({...n,checks:[],...X(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new ci({...n,checks:[],...X(o),entries:s})}});function tn(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new ci({type:"enum",entries:t,...X(n)})}const E0=$("ZodLiteral",(e,n)=>{Bd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>yh(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function zn(e,n){return new E0({type:"literal",values:Array.isArray(e)?e:[e],...X(n)})}const I0=$("ZodTransform",(e,n)=>{hs(),Jd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>vh(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Qc(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(ao(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(ao(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function $0(e){return new I0({type:"transform",transform:e})}const Di=$("ZodOptional",(e,n)=>{hu.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>$u(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function bc(e){return new Di({type:"optional",innerType:e})}const Cu=$("ZodExactOptional",(e,n)=>{Vd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>$u(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function N0(e){return new Cu({type:"optional",innerType:e})}const j0=$("ZodNullable",(e,n)=>{Kd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Mh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function vc(e){return new j0({type:"nullable",innerType:e})}const T0=$("ZodDefault",(e,n)=>{Wd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ph(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function A0(e,n){return new T0({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():Vc(n)}})}const F0=$("ZodPrefault",(e,n)=>{Hd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Oh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Z0(e,n){return new F0({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():Vc(n)}})}const Lu=$("ZodNonOptional",(e,n)=>{Yd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Sh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function C0(e,n){return new Lu({type:"nonoptional",innerType:e,...X(n)})}const L0=$("ZodCatch",(e,n)=>{Xd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Eh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function R0(e,n){return new L0({type:"catch",innerType:e,catchValue:typeof n=="function"?n:Lf(n)})}const D0=$("ZodPipe",(e,n)=>{Qd.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ih(e,t,r,o),e.in=n.in,e.out=n.out});function wc(e,n){return new D0({type:"pipe",in:e,out:n})}const U0=$("ZodReadonly",(e,n)=>{em.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>$h(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function q0(e){return new U0({type:"readonly",innerType:e})}const G0=$("ZodCustom",(e,n)=>{nm.init(e,n),Be.init(e,n),e._zod.processJSONSchema=(t,r,o)=>bh(e,t,r,o)});function B0(e,n={}){return th(G0,e,n)}function J0(e,n){return rh(e,n)}const xt={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},et={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.36,.75,.65],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:we(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:Js("Rock–Paper–Scissors",1),good:Js("Good RPS",.5),bad:Js("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},ui=e=>e==="costlySignaling"?60:20;function Js(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const Ru={rep:"Replicator",entropy:"Regularized Replicator",logit:"Logit",imit:"Imitative Logit",bnn:"BNN",smith:"Smith",projection:"Projection",custom:"Custom"},Ui={...Ru,may:"Maynard Smith"},Qo={ftrl:"FTRL",prox:"Mirror-Prox",pg:"Projected Gradient"};function dt(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>xt[e][2],i=()=>r()?1:e==="cube"?3:2,a=()=>r()?3:t()?6:2**i();function c(g){return g.length===s().length&&g.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||g[0]+g[1]<=1+1e-12)&&(!r()||Math.abs(Dt(g)-1)<=1e-12)}function u(g){return g.every(b=>b>0&&b<1)&&(!t()||g[0]+g[1]<.9999999)}function l(g){return r()?[g]:t()?[g>>1,g%2]:we(i()).map(b=>g>>i()-1-b&1)}function p(g){const b=l(g);return r()?we(3).map(w=>+(g===w)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const f=g=>[1-g,g],d=g=>r()?[g]:t()?[[g[0],g[1],Math.max(0,1-g[0]-g[1])],f(g[2])]:g.map(f),m=g=>r()?g[0]:t()?[g[0][0],g[0][1],g[1][1]]:g.map(b=>b[1]);function h(g){if(r()){const w=sf(g);return Dt(w)>0?w:[1/3,1/3,1/3]}const b=g.map(w=>ze(w));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(g,b,w=0){const M=g*(r()?3:2)+b;return i()===3?2*M+w:M}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:a,actions:l,vertex:p,probs:d,flatten:m,validPoint:c,interior:u,safe:h,payoffIndex:y}}const Du="#155ed0",V0={field:"#aaaaaa",rest:Du},li={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},yo={trace:["Highlighted orbit","orbit","purple",1.25,100],orbits:["Other orbits","wave","nbBlue",.75,100],field:["Vector field","vector","custom",1,100],start:["Initial points","target","nbBlue",3,95],tracker:["Playback marker","play","purple",5.5,100],ne:["Nash equilibria","marker","nbRed",3.5,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",13,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",12,100]},Uu=()=>Object.fromEntries(Object.entries(yo).map(([e,n])=>[e,{show:!["start","field"].includes(e),ink:n[2],custom:V0[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),co={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},qu={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},qi=e=>e==="cube"?{theta:75.736,phi:58.522,scale:1}:{theta:75,phi:30,scale:1},es=1,uo="hybrid-preview-1",Gi="matching-pennies-rk4-1",Gu="square-replicator-rk4-1",Bi="outside-option-rk4-1",Bu="prism-replicator-rk4-1",Ju="cube-replicator-rk4-1",Vu="simplex-replicator-rk4-1",Ji="regularized-replicator-rk4-1",Vi="imitative-logit-rk4-1",Ki="logit-rk4-1",gs="smith-rk4-1",ys="bnn-rk4-1",bs="projection-rk4-1",ns="maynard-smith-rk4-1",Wi="ftrl-entropy-1",Hi="mirror-prox-entropy-1",vs="projected-gradient-1",Ku=[uo,Gi,Gu,Bi,Bu,Ju,Vu,Ji,Vi,Ki,gs,ys,bs,ns,Wi,Hi,vs],je=(e,n)=>h0().min(e).max(n),Xn=(e,n)=>ai().min(e).max(n),bn=b0(),nr=ju().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),zr=e=>tn(Object.keys(e)),K0=je(-999,999),Nt=e=>Mr(K0).length(e),Wu=nr.refine(e=>e.trim().length>0,"Missing game name"),jo={preset:zr(et).optional(),name:Wu},xr=zn(2),Vs=zn(3),Hr=M0("kind",[_n({...jo,kind:zn("square"),dimensions:$t([xr,xr]),coordinates:zn("bottom,right"),payoffs:$t([Nt(4),Nt(4)])}),_n({...jo,kind:zn("prism"),dimensions:$t([Vs,xr]),coordinates:zn("top,middle,right"),payoffs:$t([Nt(6),Nt(6)])}),_n({...jo,kind:zn("cube"),dimensions:$t([xr,xr,xr]),coordinates:zn("bottom,right,back"),payoffs:$t([Nt(8),Nt(8),Nt(8)]),adjT:je(-100,100).optional()}),_n({...jo,kind:zn("simplex"),dimensions:$t([Vs,Vs]),coordinates:zn("top,middle,bottom"),payoffs:$t([Nt(9)])})]).superRefine((e,n)=>{e.preset&&et[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function fi(e){const{name:n,shape:t,a:r}=et[e];return Hu(t,{preset:e,name:n,payoffs:r})}function W0(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return Hu(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function Hu(e,n){switch(e){case"square":return Hr.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return Hr.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return Hr.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return Hr.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function $r(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(et[e.preset].a)}function H0(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0)}function Yi(e,n){return n.method==="steps"&&n.rule==="ftrl"?Wi:n.method==="steps"&&n.rule==="prox"?Hi:n.method==="steps"&&n.rule==="pg"?vs:n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?ns:uo:n.method==="flow"&&n.flow==="bnn"?ys:n.method==="flow"&&n.flow==="smith"?gs:n.method==="flow"&&n.flow==="projection"?bs:n.method==="flow"&&n.flow==="logit"?Ki:n.method==="flow"&&n.flow==="imit"?Vi:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?Ji:H0(n)?e.kind==="simplex"?Vu:e.kind==="cube"?Ju:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(et.outside.a)?Bi:Bu:e.preset==="pennies"&&!$r(e)?Gi:Gu:uo}const kc=Xn(1,9999),xc=Mr(je(0,1)).min(2).max(3),Tt=_n({show:bn,ink:zr(li),custom:ju().regex(/^#[0-9a-f]{6}$/i),alpha:Xn(0,100),size:je(.25,5),dash:tn(["solid","dashed","dotted"]),marker:tn(["ring","disc","diamond","square"]),scheme:tn(["Flat","Ocean","Solar"])}),To=Tt.extend({size:je(1,13)}),_c=Tt.extend({size:je(9,20)}),Y0=_n({trace:Tt.extend({initial:bn}),orbits:Tt,field:Tt,start:To,tracker:To,ne:To,rest:To,response:Tt.extend({size:je(5,26)}),weight:_c,border:Tt,grid:Tt,payoffLabels:_c}),ts=500,Yu=900,Xu={dynamics:_n({method:tn(["flow","steps"]),flow:zr(Ui),expr:Mr(nr).min(2).max(3),lambda:je(0,100),temp:je(.01,100),horizon:je(.1,100),resolution:Xn(50,Yu),rule:zr(Qo),step:je(1e-4,2),iterations:Xn(1,1e3),noise:je(0,10),randomSeed:kc}),initial:_n({p:xc,group:tn(["single","sample","grid","interior","random","custom"]),dx:je(.025,1),dy:je(.025,1),dz:je(.025,1),ix:je(.025,.49),iy:je(.025,.49),number:Xn(1,40),seed:kc,starts:Mr(xc).max(48)}),analysis:_n({orbits:bn,rest:bn,eqIndex:Xn(0,100),precision:Xn(2,6)}),view:_n({view:tn(["phase","history"]),theta:je(0,180),phi:je(0,360),scale:je(.6,1.4),signpost:bn,depthCue:zr(qu)}),playback:_n({time:je(0,1e3),speed:zn([.25,.5,1,2,4,8]),loop:bn,live:bn}),layout:_n({preview:bn,format:zr(co),width:je(30,500),height:je(30,500),locked:bn,padding:Xn(0,18),background:tn(["Paper","Ivory","Transparent"]),mono:bn,caption:bn}),text:_n({points:je(8,20),labels:bn,axisLabels:bn.optional(),ticks:bn,heading:nr,axes:Mr(nr).min(2).max(3),xtick:je(.05,1),ytick:je(.05,1),timeAxis:nr,probAxis:nr}),arrows:_n({heads:Xn(0,6),tip:je(3,18),position:je(.05,.95),stagger:bn,density:Xn(5,23),length:je(4,32),normalize:bn,vectorTip:je(2,18),origin:tn(["grid","seeds"])}),output:_n({outputLayout:tn(["view","paper"]),imageType:tn(["PNG","SVG"]),multiplier:zn([1,2,4]),file:nr,filetype:tn(["PDF","SVG","PNG"]),dpi:zn([150,300,600,1200]),embed:bn,fps:zn([24,30,60]),seconds:Xn(1,120),movie:tn(["H.264","ProRes 422"]),trail:tn(["Full orbit","Reveal over time"])})},X0=_n({format:zn("GameSeer"),version:zn(es),engine:tn(Ku),game:Hr,...Xu,layers:Y0}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:a,coords:c,flat:u}=dt(n.kind),l=(d,m)=>i.addIssue({code:"custom",path:d,message:m}),p=c().length;!u()&&t.resolution>ts&&l(["dynamics","resolution"],"At most "+ts+" samples in 3D"),t.expr.length!==p&&l(["dynamics","expr"],"Expected "+p+" field components"),o.axes.length!==p&&l(["text","axes"],"Expected "+p+" axis labels");const f="Expected "+p+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");a(r.p)||l(["initial","p"],f),r.starts.forEach((d,m)=>{a(d)||l(["initial","starts",m],f)}),(r.group==="single"&&r.starts.length||r.group==="custom"&&r.starts.length>40||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&l(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&l(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&l(["playback","time"],"Position outside the trajectory or invalid iteration"),e!==uo&&e!==Yi(n,t)&&l(["engine"],"The selected solver is incompatible with this game and dynamics.")}),zc=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:fe(1-t,14));function rs(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:a}=dt(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!$r(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(p=>[.5-p,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(p=>zc(n(),p));if(e.group==="sample"&&o()){const p=e.game.preset==="rps"&&!$r(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return p.flatMap(f=>{const d=[f,(1-f)/2,(1-f)/2];return p.length===3?[d,[d[1],d[0],d[2]],[d[2],d[1],d[0]]]:[d]})}if(["sample","random"].includes(e.group)){const p=Pi(e.seed);return we(e.group==="sample"?8:e.number).map(()=>{const f=s().map(()=>fe(.03+.94*p(),4));return(r()||o())&&f[0]+f[1]>1&&(f[0]=fe(1-f[0],4),f[1]=fe(1-f[1],4)),o()&&(f[2]=fe(1-f[0]-f[1],4)||0),zc(n(),f)})}const c=e.group==="interior",u=[],l=p=>{if(o()&&p.length===2&&(p=[...p,fe(1-p[0]-p[1],6)||0]),p.length===s().length){i(p)&&(!c||a(p))&&u.push(p);return}const f=p.length,d=c?[e.ix,e.iy,e.dz][f]:[e.dx,e.dy,e.dz][f];for(let m=c?d:0;m<=1-(c?d:0)+1e-7&&u.length<48;m+=c?d*2:d)l([...p,fe(m,5)])};return l([]),u}function Qu(e){return{...qi(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:co.column[1],height:co.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:Uu(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"SVG",dpi:150}}function Sr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function el(){return{...Q0("jordan"),time:0}}function Q0(e="pennies"){const n=fi(e),t=xt[n.kind][2],r={game:n,view:"phase",p:et[e].p.slice(),method:"flow",flow:"rep",lambda:.15,temp:1,horizon:ui(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",expr:t.map(()=>""),orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...Qu(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:Sr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=rs(r),r}const nl=256*1024;function tl(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==es)throw new Error("Unsupported experiment version. Expected version "+es+".");if(!("engine"in e)||!Ku.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=X0.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function eg(e){const n=Object.fromEntries(Object.entries(Xu).map(([t,r])=>[t,Object.fromEntries(Object.keys(r.shape).map(o=>[o,e[o]]))]));return e.axisLabels===e.labels&&delete n.text.axisLabels,tl({format:"GameSeer",version:es,engine:Yi(e.game,e),game:e.game,...n,layers:e.styles})}function Xi(e){return JSON.stringify(eg(e),null,2)+`
`}function pi(e){if(new TextEncoder().encode(e).length>nl)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:a,layout:c,text:u,arrows:l,output:p,layers:f}=tl(n);return{game:t,...r,...o,...s,...i,...a,...c,...u,axisLabels:u.axisLabels??u.labels,...l,...p,styles:f}}const di=e=>fe(e*100,1)+"%",Te=e=>"var(--"+e+")",rl=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function bo(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history",s=()=>t()?Qo[e.rule]:Ui[e.flow];function i(u){if(e.mono)return Te(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const p=e.styles.trace.scheme;return p==="Flat"?i("trace"):Te(p==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:Te(l.ink)}function a(){const u=t()?Math.round(e.time):e.time;return ze(u/r())}function c(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,p=l*a(),f=Math.floor(p),d=u.track[f],m=u.track[Math.min(f+1,l)];return t()?u.track[Math.round(p)]:d.map((h,y)=>h+(p-f)*(m[y]-h))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:a,atTime:c}}function Do(e,n){if(e.data==="Experiment")return Xi(e);const{discrete:t,end:r}=bo(e),{coords:o}=dt(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const c=n.track,u=[[t()?"iteration":"t",...o()]];return c.forEach((l,p)=>u.push([fe(r()*p/(c.length-1),6),...l.map(f=>fe(f,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(c,u=!1)=>c.map(l=>({name:rl(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,a={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((c,u)=>[o()[u],c])),nash:n.ne,nashComponents:s(n.sets),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds.slice(0,48)};return e.data==="Points"?JSON.stringify(a,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const ng=`{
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
`,tg=`{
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
`,rg=`{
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
`,og=`{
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
`,sg=`{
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
`,ig=`{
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
`,ag=`{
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
`,ol=x0({mode:tn(["explore","experiment","figure"]),explore:tn(["Game","Dynamics","Points","Analysis"]),figure:tn(["Layout","Labels","Style","Arrows"]),layer:tn(Object.keys(yo))}),Uo={mode:"explore",explore:"Game",figure:"Layout",layer:"trace"},sl=new URLSearchParams(location.search).get("portrait")??"",lo=new Map([["matching-pennies",ng],["costly-signaling",tg],["jordans-matching-pennies",rg],["good-rps",og],["outside-option",sg],["harmonic-game",ig],["rock-paper-scissors",ag]]).get(sl),cg=new URL(".",location.href).pathname,os="gameseer:"+cg+(lo?"portrait:"+sl+":":""),ug=performance.getEntriesByType("navigation")[0],il=ug?.type==="reload";function al(e){return lo?il?sessionStorage.getItem(os+e):null:localStorage.getItem(os+e)}function lg(){try{const e=al("experiment");if(e)return pi(e)}catch{}if(lo)return pi(lo)}function fg(){try{const e=ol.parse(JSON.parse(al("preferences")??"null"));return il?e:{...e,mode:Uo.mode,explore:Uo.explore}}catch{return Uo}}function cl(e){try{const n=lo?sessionStorage:localStorage;n.setItem(os+"experiment",Xi(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(os+"preferences",JSON.stringify(ol.parse(e)))}catch{}}function ul(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function pg(e){if(e.size>nl)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return pi(t)}function mi(e,n){const t=e*Math.PI/180,r=n*Math.PI/180,o=Math.sin(t),s=Math.cos(t),i=Math.sin(r),a=Math.cos(r),c=[[-i,s*a,o*a],[a,s*i,o*i],[0,-o,s]],u=([p,f,d])=>{p-=.5,f-=.5,d-=.5;const m=a*p+i*f;return[a*f-i*p,s*m-o*d,o*m+s*d]},l=c.reduce((p,f,d)=>f[2]>1e-10?p|4>>d:p,0);return{theta:e,phi:n,axes:c,project:u,nearest:l}}function ll(e,n,t,r,o){const s=n.length===6,[i,a]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),c=s?2/Math.sqrt(3):Math.SQRT2,[,u,l]=e.axes[2],p=Math.cos(Math.PI/8)+c*Math.sin(Math.PI/8),f=Math.max(p,Math.abs(u)+c*Math.abs(l)),d=Math.max(1,Math.min(r/c,o/f)),m=t[0]-i*d,h=t[1]-a*d;return{map:g=>{const[b,w,M]=e.project(g);return[m+d*b,h+d*w,M]},size:d,ox:m,oy:h,cam:e,vertices:n,center:t,width:r,height:o}}const Qi=e=>(e%360+360)%360;function dg(e,n,t){const{size:r,ox:o,oy:s,cam:i,vertices:a,center:c,width:u,height:l}=e,p=(n-o)/r,f=(t-s)/r,d=i.axes.map(z=>.5+p*z[0]+f*z[1]),m=i.axes.map(z=>z[2]);let h=-1/0,y=1/0;function g(z,_){_>1e-8?h=Math.max(h,-z/_):_<-1e-8?y=Math.min(y,-z/_):z<-1e-6&&(y=-1/0)}for(let z=0;z<3;z++)g(d[z],m[z]),g(1-d[z],-m[z]);if(a.length===6){const z=1/Math.sqrt(3);g(d[0]-z*d[1],m[0]-z*m[1]),g(1-d[0]-z*d[1],-m[0]-z*m[1])}const b=h<=y+1e-5?d.map((z,_)=>z+y*m[_]):null,w=180/(r*Math.PI),M=(z,_)=>ll(mi(z,_),a,c,u,l).map(b);return(z,_)=>{const x=i.theta-w*_/.78,k=i.phi-w*z/.7;let P=x,O=k;const j=ze(2.4-4*Math.hypot(z,_)/r,0,1);if(b&&j>0){const I=w*(Math.hypot(z,_)*.7);for(let T=0;T<3;T++){const D=M(P,O),J=M(P,O-.1),R=M(P+.1,O),F=(J[0]-D[0])*10,Z=(R[0]-D[0])*10,ie=(J[1]-D[1])*10,Q=(R[1]-D[1])*10,_e=F*Q-Z*ie;if(F*w<.22||Q*w>-.22||_e*w*w>-.12)break;const qe=n+z-D[0],Le=t+_-D[1];O=ze(O-(qe*Q-Le*Z)/_e,k-I,k+I),P=ze(P+(Le*F-qe*ie)/_e,x-I,x+I)}O=k+j*(O-k),P=x+j*(P-x)}return[ze(P,0,180),Qi(O)]}}function mg(e,n){const[t,r,o]=e.axes.map(s=>s[2]);return n?[[[0,2,4],-o,.12],[[1,3,5],o,.12],[[2,3,5,4],(Math.sqrt(3)*t+r)/2,.095],[[0,1,5,4],-r,.07],[[0,1,3,2],(-Math.sqrt(3)*t+r)/2,.055]]:[[[0,1,3,2],-t,.095],[[4,5,7,6],t,.095],[[0,1,5,4],-r,.055],[[2,3,7,6],r,.055],[[0,2,6,4],-o,.125],[[1,3,7,5],o,.125]]}function Ks(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Fn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function hg(e,n,t=1){const r=[],o=e.length-1;let s=0,i,a=e[0],c=0;for(let u=1;u<=o;u++){const l=e[u-1],p=e[u],f=Math.floor((u-1)*t/o),d=n?Math.max(1,Math.ceil(Math.abs(p[2]-l[2])*n)):1;for(let m=1;m<=d;m++){const h=m===d?p:mn(l,p,m/d),y=(u-1+m/d)/o,g=n?Math.round((a[2]+h[2])*n/2):0;(!i||g!==i.z||f!==i.tone)&&(i={z:g,tone:f,offset:s,points:[a],times:[c]},r.push(i)),i.points.push(h),i.times.push(y),s+=Fn(a,h),a=h,c=y}}return r}const on=e=>fe(e[0],3)+" "+fe(e[1],3);function hi({points:e,times:n}){let t="M"+on(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+on(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const a=i+s>>1;n[a]<=o?s=a:i=a}return t.slice(0,r[s])+"L"+on(mn(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function gg(e){const n=[],t=[],r=1.25*e;function o(a,c,u=!1,l="solid"){const p={width:c,reveal:u,dash:l,cuts:[],runs:[],heads:[],length:0};n.push(p);for(let f=1;f<a.length;f++){const d=a[f-1],m=a[f],h=Fn(d,m),y=p.length;p.length+=h,!(h<.002)&&t.push({p:d,q:m,len:h,path:p,start:y,i:f,count:a.length-1,dx:m[0]-d[0],dy:m[1]-d[1],left:Math.min(d[0],m[0]),right:Math.max(d[0],m[0]),top:Math.min(d[1],m[1]),bottom:Math.max(d[1],m[1])})}return p}function s(a,c){return a.dash==="solid"||(a.dash==="dashed"?c%10<=6:c%5<=1)}function i(){t.sort((a,c)=>a.left-c.left);for(let a=0;a<t.length;a++){const c=t[a];for(let u=a+1;u<t.length;u++){const l=t[u];if(l.left>c.right)break;if(l.top>c.bottom||l.bottom<c.top||c.path===l.path&&Math.abs(c.i-l.i)<2)continue;const p=c.dx*l.dy-l.dx*c.dy;if(Math.abs(p)<1e-6)continue;const f=l.p[0]-c.p[0],d=l.p[1]-c.p[1],m=(f*l.dy-d*l.dx)/p,h=(f*c.dy-d*c.dx)/p;if(m<0||m>1||h<0||h>1)continue;const y=c.start+c.len*m,g=l.start+l.len*h;if(c.path===l.path&&Math.abs(y-g)<16*e)continue;const b=c.p[2]+m*(c.q[2]-c.p[2])-l.p[2]-h*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const w=b>0?c:l,M=b>0?l:c,z=b>0?g:y;if(!s(w.path,b>0?y:g))continue;const _=Math.abs(p)/(c.len*l.len),x=Math.min(4*e+r,(r+w.path.width*.5)/Math.max(_,.44))+M.path.width*.45,k=w.path.reveal?(w.i-1+(b>0?m:h))/w.count:0;M.path.cuts.push({lo:z-x,hi:z+x,time:k})}}for(const a of n){a.cuts.sort((u,l)=>u.lo-l.lo);const c=[];for(const u of a.cuts){const l=c.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):c.push(u)}a.cuts=c}return n}return{add:o,compute:i}}function yg(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,a=0;for(let c=1;c<t.length;c++){const u=t[c-1],l=t[c],p=Fn(u,l),f=i+p;if(!p)continue;let d=i;for(;d<f;){for(;a<n.length&&n[a].hi<=d;)a++;const m=n[a];if(m&&m.lo<=d){s=null,d=Math.min(f,m.hi);continue}const h=Math.min(f,m?m.lo:1/0);if(!s){const g=(d-i)/p;s={offset:d,points:[d===i?u:mn(u,l,g)],times:[r[c-1]+g*(r[c]-r[c-1])]},o.push(s)}const y=(h-i)/p;s.points.push(h===f?l:mn(u,l,y)),s.times.push(r[c-1]+y*(r[c]-r[c-1])),d=h}i=f}return o}function bg(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let a=0;for(let c=0;c<r.length;c++){let u=function(M){const z=y?d.filter(x=>x.time<=M):d,_=i?ze(M,l.times[0],l.times.at(-1)):1;if(!(g===z.length&&w===_)){if(w=_,g!==z.length){g=z.length;const x=yg(l,z);if(b=x.map(hi),m){for(;h.length<b.length;){const k=p.cloneNode(!1);h.at(-1).after(k),h.push(k)}x.forEach((k,P)=>be(h[P],"stroke-dashoffset",-k.offset))}}m?h.forEach((x,k)=>be(x,"d",b[k]?.(_)||"")):be(p,"d",b.map(x=>x(_)).join(""))}};const{run:l,node:p}=r[c],f=r[c+1]?.run.offset??t.length;for(;a<o.length&&o[a].hi<=l.offset;)a++;const d=[];for(let M=a;M<o.length&&o[M].lo<f;M++)o[M].hi>l.offset&&d.push(o[M]);if(!d.length&&!i){be(p,"d",hi(l)(1));continue}const m=t.dash!=="solid",h=[p],y=d.some(M=>M.time>0);let g=-1,b=[],w;y||i?n.push(u):u(1)}for(const{node:c,pos:u,time:l}of s){const p=o.filter(d=>d.lo-2<u&&u<d.hi+2),f=d=>be(c,"visibility",d>=l&&!p.some(m=>m.time<=d)?"visible":"hidden");i||p.some(d=>d.time>0)?n.push(f):p.length&&f(1)}}}function ea(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function a(c){c&&((o.sub!=null||o.sup!=null)&&i(),o.base+=c)}for(const c of t.matchAll(r)){if(a(t.slice(s,c.index)),c[1])a(c[1]);else{const u=c[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=c[3]??c[4]}s=c.index+c[0].length}return a(t.slice(s)),n}function gi(e,n){for(const{base:t,sub:r,sup:o}of ea(n))e.append(t),(r||o)&&e.append(B("span","ga-scripts",r?B("sub","",r):null,o?B("sup","",o):null));return e}function vg(e,n,t){const r=ea(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,a,c)=>i?ke(e,"tspan",{x:o,y:a*t,"font-size":t*c},i).getComputedTextLength():0;for(const{base:i,sub:a,sup:c}of r)o+=s(i,0,1),o+=Math.max(s(a,.28,.72),s(c,-.42,.72));return o}function Mc(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(fe(t,4));return[...n,1]}const Sc=new WeakMap;function wg({corners:e,edges:n,kind:t},r,o,s){const i=Sc.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const a=Mc(s?.25:r),c=Mc(o),u=a.slice(1,-1),l=[];if(s||t==="square"){for(const f of u)l.push([[f,0],[f,1]]);for(const f of c.slice(1,-1))l.push([[0,f],[1,f]])}else if(t==="simplex")for(let f=0;f<3;f++){const d=e[f],m=e[(f+1)%3],h=e[(f+2)%3];for(const y of u)l.push([mn(m,d,y),mn(h,d,y)])}else for(const[f,d,,m]of n){const h=e[f],y=e[d];if(t==="prism"){if(m!==0||h[2]!==0)continue;for(const g of u){const b=mn(h,y,g);l.push([[h[0],h[1],g],[y[0],y[1],g]],[b,[b[0],b[1],1]])}}else for(let g=0;g<h.length;g++)if(!(g===m||h[g]!==0))for(const b of u){const w=h.slice(),M=y.slice();w[g]=b,M[g]=b,l.push([w,M])}}const p={tx:a,ty:c,lines:l};return Sc.set(e,{dx:r,dy:o,history:s,grid:p}),p}function fl(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function kg(e,n,{panel:t,focus:r,movieMode:o,activeEdit:s,editCaption:i}){const{sq:a,prism:c,sym:u,flat:l,coords:p,validPoint:f}=dt(e.game.kind),{show:d,discrete:m,end:h,history:y,currentRule:g,ink:b,progressAtTime:w,atTime:M}=bo(e);function z(S){return c()?[1-S[0]-.5*S[1],Math.sqrt(3)/2*S[1],S[2]]:S}function _(S=mi(e.theta,e.phi)){const{project:E}=S;return N=>E(z(N))}function x(S,E,N,q){const G=e.origin==="grid",K=E?ze(Math.floor(N/13),1,e.density):ze(Math.round(e.density/4),2,6),oe=we(K).map(te=>(te+.5)/K);let ae;G?u()?ae=we(K).flatMap(te=>we(K-te).map(ue=>[(te+1/3)/K,(ue+1/3)/K,(K-te-ue-2/3)/K])):E?ae=oe.flatMap(te=>oe.map(ue=>[te,ue])):ae=oe.flatMap(te=>oe.flatMap(ue=>oe.map(Ke=>[te,ue,Ke]))).filter(f):ae=[e.p,...n.seeds.slice(0,48).filter(te=>te.join(",")!==n.at)];const W=ae.map(te=>{const ue=n.field(te),Ke=S(te),le=S(te.map((re,Pe)=>re+.01*ue[Pe]));return[Ke,le,Fn(Ke,le)]}),U=Math.max(1e-8,...W.map(te=>te[2])),ee=q*Math.min(e.length,E&&G?N/K*.81:45);let ce="",me="";for(const[[te,ue],[Ke,le],re]of W){if(re<U*1e-5)continue;const Pe=ee*(e.normalize?1:re/U),Ne=(Ke-te)/re,Fe=(le-ue)/re,Re=Math.min(Pe*.87,e.vectorTip*q),xn=G?.48:0,wr=te+(1-xn)*Pe*Ne,he=ue+(1-xn)*Pe*Fe,ge=wr-Re*Ne,ve=he-Re*Fe,Ge=[ge+.2*Re*Ne,ve+.2*Re*Fe];ce+="M"+on([te-xn*Pe*Ne,ue-xn*Pe*Fe])+"L"+on(Ge),me+="M"+on(Ge)+"L"+on([ge+Fe*Re*.2,ve-Ne*Re*.2])+"L"+on([wr,he])+"L"+on([ge-Fe*Re*.2,ve+Ne*Re*.2])+"Z"}return{shafts:ce,heads:me}}const k=Pn.querySelector("svg");function P(S,E,N){const q=!!S&&e.signpost&&t!=="export";if(Pn.hidden=!q,!q)return;const G=Pn.parentElement.getBoundingClientRect(),K=G.width<450?4:10,oe=E.left+(E.width-I*Q)/2-G.left-K,ae=G.bottom-3-E.top-(E.height-T*Q)/2,W=he=>[oe+he[0]*Q,ae-he[1]*Q];let U=G.width<415?82:G.width<530?98:112;for(const[he,ge]of N){const ve=W(he),Ge=W(ge),An=(ve[1]-ve[0])/(Ge[0]-ve[0]-Ge[1]+ve[1]),Yn=Math.min(Math.max(...ve),Math.max(...Ge),An>0&&An<1?Math.max(...mn(ve,Ge,An)):1/0);U=Math.min(U,Yn+2)}for(const he of ye.querySelectorAll("[data-pay-label]")){const ge=he.getBoundingClientRect();U=Math.min(U,Math.max(ge.left-G.left-K,G.bottom-ge.bottom-3))}const ee=Math.max(62,Math.floor(U)),ce=ee/2,me=ce-(ee<80?15:19),te=[e.game.kind,e.theta,e.phi,ee,K].join(",");if(Pn.dataset.view===te)return;Pn.dataset.view=te,Object.assign(Pn.style,{width:ee+"px",height:ee+"px",left:K+"px"}),be(k,"viewBox","0 0 "+ee+" "+ee),k.replaceChildren();const ue=S.cam.axes,Ke=z([0,0,0]),le=p().map((he,ge)=>{const Ge=z(we(3).map(Yn=>+(ge===Yn))).map((Yn,kr)=>Yn-Ke[kr]),An=we(3).map(Yn=>Dt(Ge.map((kr,Fs)=>kr*ue[Fs][Yn])));return{name:he,v:An,color:Te(["x","y","gold"][ge])}}).sort((he,ge)=>he.v[2]-ge.v[2]);We(Pn,"Rotate "+p().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const re=(he,ge)=>[ce+ge*he[0],ce+ge*he[1]],Pe=(he,ge,ve,Ge,An=1,Yn="none")=>ke(k,"line",{x1:he[0],y1:he[1],x2:ge[0],y2:ge[1],stroke:ve,"stroke-linecap":"round","stroke-width":Ge,opacity:An,"stroke-dasharray":Yn}),Ne=(he,ge,ve,Ge="none")=>ke(k,"circle",{cx:he[0],cy:he[1],r:ge,fill:ve,stroke:Ge,"stroke-width":1.2}),Fe=[ce,ce],Re=we(49).map(he=>{const ge=2*Math.PI*he/48;return ue[0].map((ve,Ge)=>ve*Math.cos(ge)+ue[1][Ge]*Math.sin(ge))}),xn=Re.map(he=>re(he,me*.92));ke(k,"polygon",{points:xn.map(on).join(" "),fill:Te("accent"),"fill-opacity":.06});for(const he of[!1,!0]){let ge="";for(let ve=1;ve<xn.length;ve++)Re[ve][2]+Re[ve-1][2]>0===he&&(ge+="M"+on(xn[ve-1])+"L"+on(xn[ve]));ke(k,"path",{d:ge,fill:"none",stroke:Te("axis"),"stroke-width":he?1.1:.85,opacity:he?.48:.23})}for(const{v:he,color:ge}of le){const ve=re(he,-me*.91);Pe(Fe,ve,ge,1.25,.52,"2 3.5"),Fn(ve,Fe)>8&&Ne(ve,2.1,Te("paper"),ge)}const wr=[];for(const{name:he,v:ge,color:ve}of le){const Ge=Math.hypot(ge[0],ge[1]),An=Ge>.001?[ge[0]/Ge,ge[1]/Ge]:[.74,.68],Yn=re(ge,me),kr=Math.min(8,me*Ge*.62);me*Ge>=7?(Pe(Fe,re(An,me*Ge-kr*.65),ve,ee<80?1.65:2),ke(k,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:ve,transform:"translate("+on(Yn)+") rotate("+Math.atan2(An[1],An[0])*180/Math.PI+") scale("+kr/8+")"})):Ne(Fe,5.6,Te("paper"),ve);const Fs=Math.max(14,me*Ge+(ee<80?8:10));let Na=[],ja=1/0;for(const Ta of[0,.45,-.45,.85,-.85,1.3,-1.3]){const Aa=Math.atan2(An[1],An[0])+Ta,Zs=re([Math.cos(Aa),Math.sin(Aa)],Fs),Fa=Math.abs(Ta)+10*wr.filter(So=>Fn(Zs,So.p)<14).length+4*le.filter(So=>So.name!==he&&Fn(Zs,re(So.v,me))<10).length;Fa<ja&&(Na=Zs,ja=Fa)}wr.push({name:he,color:ve,p:Na})}Ne(Fe,3.3,Te("ink"),Te("paper"));for(const{p:he,name:ge,color:ve}of wr)ke(k,"text",{x:he[0],y:he[1]+.5,fill:ve,"font-size":ee<80?13:16,"font-weight":600,"font-style":"italic","font-family":Te("serif"),"text-anchor":"middle","dominant-baseline":"central"},ge)}const O=ye.getBoundingClientRect(),j=He(".gs-main").classList.contains("ga-paper-grid")?fl(e):null,I=j?.W??O.width,T=j?.H??O.height;if(I<40||T<40||!O.width||!O.height)return null;ye.replaceChildren(),be(ye,"viewBox","0 0 "+I+" "+T),j?be(ye,"text-rendering","geometricPrecision"):ye.removeAttribute("text-rendering"),We(ye,e.game.name+" · "+g()+" · "+(y()?"Strategy history":xt[e.game.kind][1]+" phase portrait"));const D=y()||l();D&&(Pn.hidden=!0);const J=j?Math.min(T,I)*e.padding/100:8,R=!j&&(I<398||T<338),F=R?.92:1,Z=j?.font??ze(e.points*1.1*F,11,R?14:20),ie=Te("serif"),Q=Math.min(O.width/I,O.height/T),_e=e.labels,qe=_e?e.heading.trim():"",Le=e.caption?e.game.name+" · "+g():"",rn=t!=="export"&&!r;s?Co.querySelectorAll("button").forEach(S=>S.remove()):Co.replaceChildren();const En=_e?Math.max(25,Z*2.15):Math.max(0,Z+4-J),Xe=j&&_e?Math.max(J,Z*.7):J,ln=Xe+En+3,Bn=J+6;function gn(S,E,N,q,G,K,oe,ae=!1,W={}){if(s?.dataset.plotKey===N)return;const U=String(N.startsWith("axes.")?e.axes[Number(N.slice(5))]:e[N]).trim(),ee=!U&&N==="heading";if(ee&&!rn)return;const ce=U||G;let me=0;if(!ee){const ue=W.italic??(!y()&&N.startsWith("axes.")),Ke=Et(0,0,"",K,W.fill||Te("ink"),"start",{"data-label":N,opacity:W.opacity??1,"font-weight":N==="heading"?600:W.weight||400,"font-style":ue?"italic":"normal","xml:space":"preserve"}),le=vg(Ke,ce,K),re=Math.min(1,Math.max(12,oe)/Math.max(1,le));me=le*re,W.anchor==="end"&&(S-=me/2),W.anchor==="start"&&(S+=me/2),ae||(S=ze(S,me/2+3,I-me/2-3)),be(Ke,"transform","translate("+S+" "+E+")"+(ae?" rotate(-90)":"")+" scale("+re+" "+Math.max(.82,re)+") translate("+-le/2+" 0)")}if(t==="export")return;S=S*Q+(O.width-I*Q)/2,E=E*Q+(O.height-T*Q)/2;const te=Ze(ee?ce:"",()=>i(N,q,te,S,E),"ga-editable"+(ee?" ga-placeholder":""),ee?"edit":"");We(te,"Edit "+q.toLowerCase()),te.dataset.plotKey=N,te.onpointerdown=ue=>{s&&ue.preventDefault()},te.style.left=S+"px",te.style.top=E+"px",ee||(te.style.width=me*Q+10+"px",te.style.height=K*1.3*Q+3+"px"),te.style.transform="translate(-50%,-50%)"+(ae?" rotate(-90deg)":""),Co.append(te)}function Et(S,E,N,q=Z,G=Te("ink"),K="middle",oe={}){return ke(ye,"text",{x:S,y:E,fill:G,"font-family":ie,"font-size":q,"text-anchor":K,"dominant-baseline":"central",...oe},N)}function dr(S,E,N,q){const G=Et(S,E,Le,q,Te(qe?"quiet":"ink")),K=G.getComputedTextLength();K>N&&(be(G,"font-size",Math.max(10,q*N/K)),G.getComputedTextLength()>N&&(be(G,"textLength",N),be(G,"lengthAdjust","spacingAndGlyphs")));const oe=Math.min(K,N),ae=ze(S,(I-N+oe)/2,(I+N-oe)/2);return be(G,"x",ae),ae+oe/2}const ht=u()&&!y(),mr=(e.axisLabels??_e)&&D&&!ht,Jn=!y()&&d("payoffLabels"),Ht=mr&&e.ticks,Vn=ze(e.styles.payoffLabels.size*F,9,R?15:20),hr=R?Math.min(Z,11.5):Z,gr=.7*Vn+Math.max(8,Ht?.7*hr:0)+2,yr=Jn&&a()?gr+.4*Vn:0,A=Z*1.29,L=(Ht?Z*1.56:0)+(mr?Z*1.76:0),H=Ht?Z*(e.ytick.toString().length>4?3.25:2.6)+12:0;let C=J+H+(mr?A*1.33:12),V=I-J-12,se=T-Bn-L-yr,pe=ln+7+yr;if(y()&&(pe+=Z*2.2,V-=8),a()&&!y()){const S=Math.max(24,Math.min(V-C,se-pe));C+=(V-C-S)/2,V=C+S,pe+=(se-pe-S)/2,se=pe+S}if(ht){const S=Jn?Vn*1.75:8,E=Math.min(I-2*J-2*(Jn?Math.max(30,Vn*2.2):11),(T-ln-Bn-2*S-14)*2/Math.sqrt(3));C=(I-E)/2,V=C+E,pe=ln+(T-ln-Bn-E*Math.sqrt(3)/2)/2,se=pe+E*Math.sqrt(3)/2}const $e=V-C,Qe=se-pe,fn=D&&!j?(C+V)/2:I/2,It=2*Math.min(fn,I-fn)-2*J-12,Mn=Xe+En/2;if(Le&&!qe){const S=_e?Mn:(J+En)/2,E=dr(fn,S,Math.max(30,I-2*J-(_e?64:12)),Z);_e&&gn(E+16,S,"heading","Plot title","",Z,30)}else _e&&gn(fn,Mn-(Le?Z*.46:0),"heading","Plot title","Add title",Z*1.3,It),Le&&dr(fn,Xe+En*.86,Math.max(30,It),Math.max(11,Z*.91));const In=S=>[C+S[0]*$e,se-S[1]*Qe];let de=ht?S=>In([S[1]+S[0]/2,S[0]]):In,Kn=()=>0,Un=null;if(!D){const S=Jn?Math.max(108,Vn*9.1):38,E=Jn?Math.max(78,Vn*4.8):45,N=mi(e.theta,e.phi),q=[I/2,ln+(T-ln-Bn)/2];Un=ll(N,n.corners.map(z),q,e.scale*(I-2*J-S),e.scale*(T-ln-Bn-E)),de=K=>Un.map(z(K)).slice(0,2);const G=_(N);Kn=K=>G(K)[2]}const $n=(S,E)=>{const N=(se-E)/Qe,q=(S-C)/$e-N/2;return[N,q,1-N-q]},Yt={W:O.width,H:O.height,left:C,yt:pe,span:$e,rise:Qe,planar:D,project:de,triangle:ht,fromTriangle:$n,cameraFrame:Un},Wn=[],Hn=new Set,Tn=[],yn=!D&&e.depthCue==="gaps"?gg(F):null,pn=!D&&e.depthCue==="shade",br=D?[]:mg(Un.cam,c()),Cr=S=>n.corners[S],Lr=D?[]:n.corners.map(S=>Un.map(z(S))),Xt=Lr.map(S=>S[2]),wa=D?1:Math.max(...Xt),ka=D?-1:Math.min(...Xt),_o=S=>ze(.65+.92*(2*S-wa-ka)/(wa-ka)),xa=(S,E,N)=>pn?.25+.75*_o((Xt[S]+Xt[E])/2):yn&&N<0?.31:1;function _a(S,E){e.background==="Transparent"?S["stroke-opacity"]*=E:S.stroke="color-mix(in srgb,"+S.stroke+" "+di(E)+","+Te("paper")+")"}const Qt=(S,E=e.styles[S].size,N=b(S))=>({fill:"none",stroke:N,"stroke-width":Math.max(.35,E*F),"stroke-opacity":e.styles[S].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[S].dash]||"none"});function za(S,E,N,q,G){return ke(ye,"line",{x1:S[0],y1:S[1],x2:E[0],y2:E[1],...Qt(N,q,G)})}function Ma(S,E,N,q,G=b(N),K=ye){const oe=q*F/5,ae=Math.atan2(E[1]-S[1],E[0]-S[0])*180/Math.PI;return ke(K,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+on(E)+") rotate("+ae+") scale("+oe+")",fill:G,opacity:e.styles[N].alpha/100})}function er(S,E,N={},q=ye,G=1){const K=e.styles[E==="lead"?"start":E],oe=K.size*F*G,ae=b(E),W=ke(q,"g",{transform:"translate("+on(S)+")",opacity:K.alpha/100,...N});Hn.size&&["rest","ne","border"].includes(E)&&[...Hn].some(ee=>Fn(S,de(n.corners[ee]))<.01)&&Tn.push(W);const U={fill:K.marker==="ring"?Te("paper"):ae,stroke:K.marker==="ring"?ae:Te("paper"),"stroke-width":Math.max(1.25,1.55*F)};return["diamond","square"].includes(K.marker)?ke(W,"rect",{x:-oe*.74,y:-oe*.74,width:oe*1.48,height:oe*1.48,rx:.7,transform:K.marker==="diamond"?"rotate(45)":"",...U}):ke(W,"circle",{r:oe,...U}),W}const{tx:Ql,ty:ef,lines:nf}=wg(n,e.xtick,e.ytick,y());function Ps(){if(d("grid"))for(const[S,E]of nf)za(de(S),de(E),"grid")}if(ht){const S=n.corners.map(de);ke(ye,"polygon",{points:S.map(E=>E.join(",")).join(" "),fill:"transparent","data-plane":"true"}),Ps(),d("border")&&ke(ye,"polygon",{points:S.map(E=>E.join(",")).join(" "),...Qt("border")})}else if(D){if(ke(ye,"rect",{x:C,y:pe,width:$e,height:Qe,fill:"transparent","data-plane":"true"}),Ps(),Ht){let S=-1/0;for(const E of Ql){if(Jn&&(E===0||E===1))continue;const N=C+E*$e;E>0&&E<1&&(N-S<Z*2.65||V-N<Z*2.45)||(S=N,Et(N,se+yr+Z*1.19,""+fe(E*(y()?h():1),3),hr,Te("quiet")))}S=1/0;for(const E of ef){if(Jn&&(E===0||E===1))continue;const N=se-E*Qe;E<1&&(S-N<Z*1.38||N-pe<Z*1.28)||(S=N,Et(C-10,N,""+E,hr,Te("quiet"),"end"))}}if(mr){const S=Ht?Z*2.64:Z*1.1,E=C-H-A*.48,N=(se+pe)/2,q=y()?e.probAxis:e.axes[1];gn((C+V)/2,se+yr+S,y()?"timeAxis":"axes.0","X-axis label",y()?m()?"Iteration":"Time":"x",A,$e);const G=y()||ea(q||"").map(K=>K.base).join("").length>1;gn(E,N,y()?"probAxis":"axes.1","Y-axis label",y()?"Probability":"y",A,G?Qe:A*1.7,G)}d("border")&&ke(ye,"rect",{x:C,y:pe,width:$e,height:Qe,...Qt("border")})}else{if(pn)for(const[S,E,N]of br)E>=-1e-7||ke(ye,"polygon",{points:S.map(q=>on(Lr[q])).join(" "),fill:Te(e.mono?"black":"axis"),"fill-opacity":N,"data-depth-face":S.join("-")});if(Ps(),d("border"))for(const[S,E,N]of n.edges){const q=Ks(br,S,E),G=[Lr[S],Lr[E]],K=Qt("border");K["stroke-opacity"]*=xa(S,E,q);const oe=ke(ye,"path",{...K,"data-edge":q});yn&&K["stroke-opacity"]?yn.add(G,K["stroke-width"],!1,e.styles.border.dash).runs.push({node:oe,run:{points:G,times:[0,1],offset:0}}):be(oe,"d","M"+on(G[0])+"L"+on(G[1])),q>0&&(N!==0||!e.rest||!d("rest")||!n.restSets.length)&&(Wn.push(oe),Hn.add(S),Hn.add(E))}}const Os=!D&&(pn||d("ne")&&n.sets.length||e.rest&&d("rest")&&n.restSets.length),zo=Os?yn?12:pn?32:96:0,Rr=new Map,Dr=[],vr=Os?ke(ye,"g",{"data-scene":"depth"}):null,Es=S=>Os?(Rr.has(S)||Rr.set(S,ke(null,"g",{"data-depth":S})),Rr.get(S)):ye,Is=S=>[...de(S),Kn(S)],Ur=S=>Es(Math.round(Kn(S)*zo));function tf(S,E){let N;Dr.push(q=>{const G=q>=E;G!==N&&(be(S,"visibility",G?"visible":"hidden"),N=G)})}function $s(S,E,{color:N=b(E),width:q,arrows:G=!1,index:K=-1,dash:oe,rear:ae=!1}={}){if(S.length<2)return;const W=E==="orbits"&&o()&&e.trail==="Reveal over time",U=G&&!e.mono&&e.styles[E].scheme!=="Flat",ee=e.styles[E].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ce=U?Math.min(20,S.length-1):1,me=le=>{if(!U)return N;const re=le/(ce-1||1)*2,Pe=Math.min(1,Math.floor(re));return"color-mix(in srgb,"+Te(ee[Pe])+" "+di(1-(re-Pe))+","+Te(ee[Pe+1])+")"},te=yn&&e.styles[E].alpha>0?yn.add(S,Qt(E,q)["stroke-width"],W,e.styles[E].dash):null;for(const le of hg(S,zo,ce)){const re=Qt(E,q,me(le.tone));if(pn&&G){const Re=_o(le.z/zo);re["stroke-width"]*=.76+.41*Re,_a(re,.25+.75*Re)}else ae&&_a(re,.58);oe&&(re["stroke-dasharray"]=oe),re["stroke-dasharray"]!=="none"&&Object.assign(re,{"stroke-dashoffset":-le.offset});const Pe=ke(Es(le.z),"path",{...re,"data-curve":E});if(te){te.runs.push({run:le,node:Pe});continue}const Ne=hi(le);if(!W){be(Pe,"d",Ne(1));continue}let Fe;Dr.push(Re=>{const xn=ze(Re,le.times[0],le.times.at(-1));xn!==Fe&&(be(Pe,"d",Ne(xn)),Fe=xn)})}if(!G||!e.heads)return;const ue=[0];for(let le=1;le<S.length;le++)ue.push(ue[le-1]+Fn(S[le],S[le-1]));const Ke=ue.at(-1);if(!(Ke<15))for(let le=0;le<e.heads;le++){const re=e.stagger&&K>=0?K*.381966%1:0,Pe=Ke*(le+(e.position+re)%1)/e.heads,Ne=ue.findIndex(Re=>Re>=Pe);if(Ne<=0)continue;const Fe=Ma(S[Ne-1],S[Ne],E,e.tip*(E==="trace"?1.3:1),me(Math.floor((Ne-1)*ce/(S.length-1))),Es(Math.round(S[Ne][2]*zo)));pn&&be(Fe,"opacity",e.styles[E].alpha/100*(.25+.75*_o(S[Ne][2]))),te?te.heads.push({node:Fe,pos:ue[Ne],time:W?Ne/(S.length-1):0}):W&&tf(Fe,Ne/(S.length-1))}}if(y()){const S=n.line(n.track),E=p().map((W,U)=>e.axes[U]||W),N=c()?[1,3,2]:[1,2,3],q=W=>Te(e.mono?"ink":"player"+N[W]),G=Math.min(77,(I-2*J)/E.length);E.forEach((W,U)=>{const ee=I/2+G*(U-(E.length-1)/2),ce=za([ee-21,ln+9],[ee-8,ln+9],"trace",2,q(U)),me=e.mono?["none","5 3","1 4"][U]:null;if(me&&be(ce,"stroke-dasharray",me),gn(ee-2,ln+9,"axes."+U,p()[U]+" variable label",W,Z*1.15,G-26,!1,{italic:!0,anchor:"start",fill:q(U)}),n.active&&d("trace")){const te=S.map((ue,Ke)=>In([Ke/(S.length-1),ue[U]]));$s(te,"trace",{color:q(U),dash:me})}});const K=ke(ye,"g",{visibility:n.active&&d("tracker")?"visible":"hidden"});ke(K,"line",{x1:0,x2:0,y1:pe,y2:se,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const oe=E.map((W,U)=>ke(K,"circle",{cx:0,r:e.styles.tracker.size*F,fill:q(U),stroke:Te("paper"),"stroke-width":1.5}));return{...Yt,playMarker:()=>{const W=w();Dr.forEach(U=>U(W)),be(K,"transform","translate("+(C+$e*W)+" 0)"),M(n).forEach((U,ee)=>be(oe[ee],"cy",se-U*Qe))}}}if(d("field")&&!n.diagnostic){const{shafts:S,heads:E}=x(de,D,$e,F);ke(ye,"path",{"data-field":"shafts",d:S,...Qt("field")}),ke(ye,"path",{"data-field":"heads",d:E,fill:b("field"),opacity:e.styles.field.alpha/100}),vr&&ye.append(vr)}function Sa(S,E,N=-1){if(S.length<2)return;const q=(o()?n.line(S):n.portrait(S)).map(Is);$s(q,E,{arrows:!0,index:N})}d("orbits")&&n.paths.forEach((S,E)=>{(n.at!==S[0].join(",")||!d("trace"))&&Sa(S,"orbits",E)}),d("trace")&&Sa(n.track,"trace");const Ns=[];function rf(S,E,N,q){const G=S-I/2,K=E-ln-(T-ln-Bn)/2,oe=G<0?-1:1,ae=K<0?-1:1,W=Math.abs(G)>Math.abs(K)*1.3,U=oe*(N/2+7),ee=ae*(q/2+7),ce=ae*(q+1),me=W?[[U,0],[U,ce],[U,-ce],[0,ee]]:[[0,ee],[0,ee+ce],[U,0],[U,ce]];me.push([0,-ee],[-U,0],[-U,ce],[U,-ce],[-U,-ce]);let te=[],ue=1/0;for(const[Ke,le]of me){const re=ze(S+Ke,N/2+3,I-N/2-3),Pe=ze(E+le,ln+q/2,T-q/2-3);let Ne=Math.hypot(re-S-Ke,Pe-E-le);for(const Fe of Ns){const Re=(N+Fe.w)/2-Math.abs(re-Fe.x),xn=(q+Fe.h)/2-Math.abs(Pe-Fe.y);Re>.01&&xn>.01&&(Ne+=100+Re*xn)}if(Lr.some(([Fe,Re])=>Math.abs(re-Fe)<N/2+6&&Math.abs(Pe-Re)<q/2+6)&&(Ne+=80),Ne<ue&&(te=[re,Pe],ue=Ne),ue===0)break}return te}function Pa(S,E,N,q,G,K,oe,ae=.88){const W=Et(S,E,N,q,K,"middle",{"font-family":af+", Gentium, serif","font-weight":Za[G].weight,"font-kerning":"none",[Za[G].attribute]:"",opacity:e.styles[G].alpha/100});let U=W.getBBox();if(U.width>I*.37&&(be(W,"font-size",Math.max(9,q*(I*.37)/U.width)),U=W.getBBox()),G==="payoffLabels"&&!D){const[ce,me]=rf(S,E,U.width+7,U.height+4);be(W,"x",ce),be(W,"y",me),U=W.getBBox()}else(U.x<5||U.x+U.width>I-5)&&(be(W,"x",ze(S,U.width/2+5,I-U.width/2-5)),U=W.getBBox());const ee=ke(null,"rect",{x:U.x-3.5,y:U.y-1,width:U.width+7,height:U.height+2,rx:3,fill:oe,opacity:ae*e.styles[G].alpha/100});ye.insertBefore(ee,W),Ns.push({x:U.x+U.width/2,y:U.y+U.height/2,w:U.width+7,h:U.height+4})}const of=S=>n.at===S.join(",");d("start")&&n.seeds.slice(0,48).forEach(S=>{(!of(S)||!d("trace"))&&er(de(S),"start",{},Ur(S))}),d("border")&&n.corners.forEach((S,E)=>{const q=yn&&br.every(([G,K])=>!G.includes(E)||K<-1e-7)?.31:pn?.24+.76*_o(Xt[E]):1;er(de(S),"border",{"data-corner":E,opacity:q*e.styles.border.alpha/100},Ur(S),2.2)});const js=.9,Mo=new Map;if(d("ne")){for(const S of n.sets)if(!S.area)for(const E of[S.points[0],S.points.at(-1)])Mo.set(E.join(","),E)}function Oa(S,E){for(const N of S){if(E==="rest"&&d("ne")&&n.sets.includes(N))continue;if(N.area){if(N.region==="ruled"){const W=N.points.map(de),U=we(W.length/2-1).map(ee=>{const ce=W[ee],me=W[ee+1],te=W.at(-ee-2),ue=W.at(-ee-1);return"M"+((me[0]-ce[0])*(ue[1]-ce[1])<(me[1]-ce[1])*(ue[0]-ce[0])?[ce,ue,te,me]:[ce,me,te,ue]).join("L")+"Z"});ke(ye,"path",{d:U.join(""),fill:b(E),opacity:.154*e.styles[E].alpha/100,"pointer-events":"none","data-region":E}),ke(ye,"polygon",{points:W.join(" "),fill:"none",stroke:b(E),"stroke-width":1.5,opacity:.7*e.styles[E].alpha/100,"pointer-events":"none"});continue}const ae=N.region==="prism"||N.region==="cube"?br.map(([W])=>W.map(Cr)):[N.points];for(const W of ae)ke(ye,"polygon",{points:W.map(U=>de(U).join(",")).join(" "),fill:b(E),...N.region==="polygon"?{stroke:b(E),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:(N.region==="polygon"?.7:.08)*e.styles[E].alpha/100,"pointer-events":"none","data-region":E});continue}const q=Math.max(2,e.styles[E].size*.69),G=(!D&&N.points.length===2?we(97).map(ae=>N.at(ae/96)):N.points).map(Is),K=(e.styles.ne.size*js*1.05+q/2)*F+1;for(const ae of Mo.values()){if(ae!==N.points[0]&&ae!==N.points.at(-1)&&!N.contains?.(ae))continue;const W=Is(ae);for(let U=1;U<G.length;U++){const ee=G[U-1],ce=G[U];Ia(W,ee,ce)>K||(ee[2]=Math.min(ee[2],W[2]),ce[2]=Math.min(ce[2],W[2]))}}const oe=yn&&N.edge&&Ks(br,...N.edge)<0;$s(G,E,{width:q,rear:oe})}}if(e.rest&&d("rest")&&(Oa(n.restSets,"rest"),n.rest.forEach(S=>er(de(S),"rest",{},Ur(S)))),d("ne")){Oa(n.sets,"ne");for(const S of Mo.values())er(de(S),"ne",{"data-equilibrium":"endpoint"},Ur(S),js);n.ne.forEach(S=>er(de(S),"ne",{},Ur(S)))}if(yn&&bg(yn,Dr),vr)for(const S of[...Rr.keys()].sort((E,N)=>E-N))vr.append(Rr.get(S));Wn.length&&ye.append(...Wn,...Tn);const Ts=n.corners.map(S=>de(S));function As(S,E){const N=de(S);Ts.push(N);const q=2*(E*F+2);Ns.push({x:N[0],y:N[1],w:q,h:q})}if(d("weight")||Jn){if(d("ne")){for(const S of n.ne)As(S,e.styles.ne.size);for(const S of Mo.values())As(S,e.styles.ne.size*js)}d("trace")&&e.styles.trace.initial&&As(e.p,e.styles.start.size)}const Ea=n.edges.map(([S,E])=>[de(Cr(S)),de(Cr(E))]);function Ia(S,E,N){const q=[N[0]-E[0],N[1]-E[1]],G=[S[0]-E[0],S[1]-E[1]];return Fn(S,mn(E,N,ze(bt(q,G)/Math.max(1e-8,bt(q,q)))))}if(d("response")||d("weight"))for(const[S,{from:E,to:N,strict:q,weight:G}]of n.preferences.entries()){const K=de(Cr(E)),oe=de(Cr(N)),ae=Fn(K,oe);if(ae<5)continue;const W=Math.min(e.styles.response.size,ae*.34/F);if(d("response")&&q){const U=mn(K,oe,(d("weight")?.36:.5)+W*F*.43/ae),ee=Ma(K,U,"response",W);if(be(ee,"data-preference",E+"-"+N),!D){const ce=Ks(br,E,N);be(ee,"opacity",e.styles.response.alpha/100*xa(E,N,ce)),vr&&ce<0&&ye.insertBefore(ee,vr)}}if(d("weight")){const U=G,ee=ze(e.styles.weight.size*F,11,20),me=[d("response")&&q?.65:.5,.57,.73,.81,.21,.45,.28].map(re=>mn(K,oe,re)),te=re=>Math.min(...Ts.map(Pe=>Fn(re,Pe))),ue=me.filter(re=>te(re)>ee*(1.15+.46*U.length)),le=ue.find(re=>Ea.every(([Pe,Ne],Fe)=>S===Fe||Ia(re,Pe,Ne)>ee*.87)&&(!d("response")||!q||Fn(re,mn(K,oe,.36))>W*F*.58+ee*.55))??ue[0]??me.reduce((re,Pe)=>te(re)>=te(Pe)?re:Pe);Ts.push(le),Pa(le[0],le[1],U,ee,"weight",b("weight"),Te("paper"),.86)}}if(Jn){const S=we(n.corners.length);D||S.sort((E,N)=>Xt[N]-Xt[E]);for(const E of S){const N=n.corners[E],[q,G]=de(N),K=n.payoffLabels[E],oe=a()?gr*(N[1]?-1:1):ht?gr*(E?1:-1):0;Pa(q,D?ze(G+oe,Vn,T-Vn):G,K,Vn,"payoffLabels",b("payoffLabels"),Te("paper"),.84)}}const $a=de(e.p);D||P(Un,O,Ea),d("trace")&&e.styles.trace.initial&&n.active&&er($a,"lead",{"data-dot":!0,"data-start":"highlight"});let qr=null;if(d("tracker")&&n.active&&d("trace")){qr=er($a,"tracker",{"data-dot":!0});const S=ke(null,"circle",{r:e.styles.tracker.size*F*2.1,fill:b("tracker"),opacity:.15});qr.prepend(S)}return{...Yt,playMarker:()=>{const S=w();Dr.forEach(E=>E(S)),qr&&(be(qr,"visibility",S===0?"hidden":"visible"),be(qr,"transform","translate("+on(de(M(n)))+")"))}}}function Rn(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function yi(e,n,t){if(e===0)return Rn(n,t[2],t[1]);if(n===0)return Rn(e,t[2],t[0]);if(e+n===1)return Rn(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const a=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*a?0:i}const Ws=[0,1,2];function xg(e){for(let n=1;n<=1e15;n*=10){const t=e.map(r=>Math.round(r*n));if(t.some(r=>Math.abs(r)>Number.MAX_SAFE_INTEGER/4))break;if(t.every((r,o)=>r/n===e[o]))return{values:t,scale:n}}return{values:e,scale:1}}function _g([e,n]){const{values:t,scale:r}=xg(e),o=Ws.map(c=>t[2*c]),s=Ws.map(c=>t[2*c+1]),i=Ws.map(c=>n[2*c+1]-n[2*c]);return{left:o,right:s,scale:r,g:i,difference:(c,u,l)=>Rn(l,o[c]-o[u],s[c]-s[u])/r}}function na(e){const n=e.map(o=>{const[s,i="0"]=String(o).split("e"),[a,c=""]=s.split(".");return{mantissa:BigInt(a+c),power:Number(i)-c.length}}),t=Math.min(...n.map(o=>o.power));return{scaled:n.map(({mantissa:o,power:s})=>o*10n**BigInt(s-t)),exponent:t}}function vo(e){return na(e).scaled}function pl(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function ws(e,n,t,r){const o=[];function s(u){const l=[],p=[],f=[];for(const d of e(u))f.some(m=>n(m,d))||f.push(d);for(const d of f){if(f.some(g=>g!==d&&n(g,d)))continue;const m=t(d);if(m){l.push(m);continue}const y=o.find(g=>n(g.region,d)&&n(d,g.region))?.group??r(d,u);u&&o.push({region:d,group:y}),p.push(y)}return{points:l,sets:p}}const{points:i,sets:a}=s(!0);let c;return{ne:i,sets:a,supportTies:()=>c??=s(!1)}}const Pc=[0,1,"both"];function Oc(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),a=s(r);if(i&&a)return[0,1];if(t===r)return;const c=t===0?0:r===0?1:t/(t-r);if(i)return[0,c];if(a)return[c,1];if(n==="both"&&t<0!=r<0)return[c,c]}function zg(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function Mg(e,n,t){const r=[];for(const o of Pc)for(const s of Pc){const i=Oc(o,s,e[1],n[1],t),a=Oc(s,o,e[0],n[0],t);!i||!a||r.push([i,a])}return r}const Hs=e=>String(Number(e.toPrecision(8)));function Sg(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,a=e.map(([u,l],p)=>{const f=p?"y":"x";return u===l?f+" = "+Hs(u):Hs(u)+" ≤ "+f+" ≤ "+Hs(l)}).join(", "),c=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:a,at:c,points:i?[c(0,0),c(1,0),c(1,1),c(0,1)]:[c(0),c(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function Pg(e,n){return ws(t=>Mg(e,n,t),zg,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,Sg)}const Og=[0,1,"both"],bi=[0,1,2],Eg=[[1,0],[0,1],[0,0]];function Ig(e,n,t,r){const o=[];for(let s=1;s<8;s++){const i=bi.filter(l=>s&1<<l),a=i[0];let c=0,u=1;for(const l of bi){if(l===a)continue;const p=i.includes(l);if(!p&&!r)continue;const f=e[a]-e[l],d=n[a]-n[l];if(f===0&&d===0)continue;if(f<0&&d<0||p&&f>0&&d>0){c=2;break}if(!p&&f>=0&&d>=0)continue;const m=f===0?0:d===0?1:f/(f-d);(p||f<0)&&(c=Math.max(c,m)),(p||d<0)&&(u=Math.min(u,m))}if(!(c>u))for(const l of Og){const p=l==="both"?c:Math.max(c,l),f=l==="both"?u:Math.min(u,l);if(p>f)continue;const d=h=>l==="both"?h===0:!r||(l===1?h>=0:h<=0),m=[];for(const h of i)if(d(t[h])&&m.push({xy:Eg[h],support:1<<h,gain:t[h]}),!(!r&&l!=="both"))for(const y of i){if(y<=h||!(t[h]<0&&t[y]>0||t[y]<0&&t[h]>0))continue;const g=t[y]/(t[y]-t[h]);m.push({xy:[h===0?g:0,h===1?g:y===1?1-g:0],support:1<<h|1<<y,gain:0})}m.length&&o.push({vertices:m,lo:p,hi:f,mask:s,accepts:d})}}return o}function $g(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function Ng(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:a}=e,c=r.map(_=>_.xy),u=c.length,l=u===3&&o<s,p=u>=3||u===2&&o<s;if(u>=3&&!l){const _=[0,1].map(k=>c.reduce((P,O)=>P+O[k],0)/u),x=([k,P])=>Math.atan2(P-_[1],k-_[0]);c.sort((k,P)=>x(k)-x(P))}const f=(_,x=_,k=x)=>{let P=c[0];u>1&&(P=mn(P,c[1],_)),u>2&&(P=mn(P,u===3?c[2]:mn(c[3],c[2],_),x));const[O,j]=P,I=u===1?_:l?k:x;return[O,i&4?Math.min(1-O,j):1-O,o+(s-o)*I]},d=c.map(_=>[..._,o]),m=c.map(_=>[..._,s]),h=o===s?d:[...d,...l?m:m.reverse()],y=_=>String(Number(_.toPrecision(8))),g=_=>"("+_.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let w;l?w="All strategy profiles":u===1?w="(p, q) = "+g(c[0])+", "+b:u===2&&p?w="(p, q) on "+g(c[0])+" – "+g(c[1])+", "+b:u===2?w=g(h[0])+" – "+g(h[1]):(w="y = "+y(o),t&&n.some(_=>_!==0)&&(w+=o?", Right is optimal":", Left is optimal"));const M=bi.filter(_=>r.some(x=>x.support&1<<_));let z;return M.length===1?z=[2*M[0],2*M[0]+1]:M.length===2&&o===s&&(o===0||o===1)&&(z=[2*M[0]+o,2*M[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(p?" surface":" segment"),formula:w,at:f,points:h,area:p,region:l?"prism":p?"polygon":void 0,edge:z,contains:([_,x,k])=>o<=k&&k<=s&&_>=0&&x>=0&&_+x<=1&&(_===0||!!(i&1))&&(x===0||!!(i&2))&&(_+x===1||!!(i&4))&&a(yi(_,x,n))}}function jg(e,n,t){return ws(r=>Ig(e,n,t,r),$g,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>Ng(r,t,o))}const st={n:0n,d:1n},ks={n:1n,d:1n},Cn=[st,ks],ta={num:[0n,1n],den:[1n,0n]},vt=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),At=e=>pl(e.n,e.d),qn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),wo=(e,[n,t]=Cn)=>qn(n,e)<=0&&qn(e,t)<=0;function dl(e,n){const t=qn(e[0],n[0])>0?e[0]:n[0],r=qn(e[1],n[1])<0?e[1]:n[1];if(qn(t,r)<=0)return[t,r]}const ra=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function ml(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function _t(e,n){const t=ml(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function vi(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=vo([t,1]);return _t((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const hl=([e,n,t,r])=>[e,t,n,r],St=([e,n],t)=>e*t.d+n*t.n,Zn=([e,n,t,r],o)=>[St([e,n],o),St([t,r],o)],Tg=([e,n])=>n?_t(-e,n):void 0;function gt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Cn:void 0;const r=_t(-e,n);if(!t&&e>=0n&&e+n>=0n)return Cn;if(wo(r))return t?[r,r]:n>0n?[r,ks]:[st,r]}function oa(e){const n=Cn.slice();for(const t of e){const r=Tg(t);r&&wo(r)&&!n.some(o=>!qn(r,o))&&n.push(r)}return n.sort(qn)}function wi([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return vt(t?_t(-e,t):_t(-n,r));const o=[e,n,t,r].reduce(ml)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function On(e,n){return _t(St(e.num,n),St(e.den,n))}function Ec(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=vo([r?t+o:t-o,1]),a=St(n.den,e[0])>0n===r?1n:-1n,c=gt([a*(s*n.den[0]-i*n.num[0]),a*(s*n.den[1]-i*n.num[1])],!1);return c&&dl(e,c)}const ki=(e,n)=>!!St(e.den,n)&&wo(On(e,n));function gl({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function Ag(e,n,t){const r=[0n,0n,0n];function o(s,[i,a],[c,u]){r[0]+=s*i*c,r[1]+=s*(i*u+a*c),r[2]+=s*a*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function Ic(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function Fg([e,n,t],r){if(!t)return n?[_t(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[_t(-n,2n*t)];let s=Ic(o),i=1n;if(s*s!==o){const a=u=>u.toString(2).length,c=64+2*Math.max(...r.flat().map(a))+Math.max(a(t),a(n));i<<=BigInt(c),s=Ic(o*i*i)}return[-s,s].map(a=>_t(-n*i+a,2n*t*i))}const qo="xyz",xi=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(At(e));function $c(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+qo[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?xi({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function Zg(e,n,t){const o=we(97).map(s=>vi(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,a],den:[c,u]}=s,l={num:[-i,c],den:[a,-u]},p=On(s,n),f=On(s,t);for(let d=1;d<96;d++)o.push(On(l,vi(p,f,d/96)))}return o.sort(qn).filter((s,i)=>!i||qn(s,o[i-1]))}function Cg({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],a=i.some(b=>b.some(w=>w.den[1])),c=!!o,u=(b,w)=>b.map(M=>At(On(M,w))),l=(b,w=b)=>{const M=vi(n,t,b),z=u(r,M);return o?z.map((_,x)=>r[x]===o[x]?_:_*(1-w)+At(On(o[x],M))*w):z},p=[xi(n)+" ≤ "+qo[e]+" ≤ "+xi(t)],f=[];for(const[b,w]of r.entries()){if(b===e)continue;const M=o?.[b]??w,z=$c(w,e),_=M===w?qo[b]+" = "+z:z+" ≤ "+qo[b]+" ≤ "+$c(M,e);w.num[1]||w.den[1]||M.num[1]||M.den[1]?f.push(_):p.push(_)}const d=a?Zg(i.flat(),n,t):[n,t],m=d.map(b=>u(r,b));o&&m.push(...d.reverse().map(b=>u(o,b)));const h=([b,w,M])=>4*b+2*w+M,y=!c&&m[0].every((b,w)=>w===e||(b===0||b===1)&&m.at(-1)[w]===b),g=o&&r.some((b,w)=>b===o[w]&&b.den[1]);return{name:(s?"Nash":"Rest")+(c?" surface":a?" curve":" segment"),formula:p.join(", "),equations:f,area:c,region:c?g?"ruled":"polygon":void 0,at:l,points:m,edge:y?[h(m[0].map((b,w)=>w===e?0:b)),h(m[0].map((b,w)=>w===e?1:b))]:void 0,contains:b=>{if(b[e]<At(n)||b[e]>At(t))return!1;let w=[n,t];for(let M=0;M<3;M++){if(!(b[M]>=0&&b[M]<=1))return!1;const z=r[M],_=o?.[M]??z;if(!z.num[1]&&!z.den[1]&&!_.num[1]&&!_.den[1]){if(b[M]<At(On(z,n))||b[M]>At(On(_,n)))return!1;continue}if(w=Ec(w,z,b[M],!0),w&&(w=Ec(w,_,b[M],!1)),!w)return!1}return!0}}}function Lg(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:we(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const ur=[0,1,2],ss=e=>ur.filter(n=>n!==e),Nr=(e,n,t)=>n<t?e:hl(e),is=e=>!e.some(Boolean),Rg=[0n,0n,0n,0n],Qn=([e,n])=>!qn(e,n);function xs(e){return{axis:0,range:[e[0],e[0]],lower:e.map(vt)}}function tr(e,n,t){const r=t.map(vt);return r[e]=ta,{axis:e,range:n,lower:r}}function _i(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function Dg(e,n){const t=n[e.axis];return wo(t,e.range)?e.lower.every((r,o)=>{const s=qn(On(r,t),n[o]);return e.upper?s<=0&&qn(n[o],On(e.upper[o],t))<=0:!s}):!1}function Ug(e,n){const[t,r]=n.range,o=Qn(n.range)?[t]:[t,r,ra(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(a=>Dg(e,i.map(c=>On(c,a)))))}function qg(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):Rg;for(const o of Cn)for(const s of Cn)for(const i of Cn){const a=[o,s,i];ur.every(c=>{const[u,l]=ss(c);return St(Zn(r(c,a[c]),a[u]),a[l])>=0n})&&t.push(xs(a))}for(const o of ur){const[s,i]=ss(o);for(const a of Cn)for(const c of Cn){if(St(Zn(e[o],a),c))continue;const u=Zn(Nr(r(s,a),i,o),c),l=Zn(Nr(r(i,c),s,o),a);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const p=gt(u,!1),f=gt(l,!1);if(!p||!f)continue;const d=dl(p,f);if(d){const m=[st,st,st];m[s]=a,m[i]=c,t.push(tr(o,d,m))}}}for(const o of ur)for(const s of Cn)t.push(...zi(e,o,s,r(o,s),!1));for(const o of Gg(e))o.lower.some((i,a)=>(!o.upper||i===o.upper[a])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*yl(e,n){const t=oa(n.flatMap(gl)),r=o=>n.every(s=>ki(s,o));for(const[o,s]of t.entries())r(s)&&(yield xs(n.map(i=>On(i,s)))),o&&r(ra(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*zi(e,n,t,r,o){const[s,i]=ss(n),a=gt(Zn(Nr(e[i],n,s),t),!0),c=gt(Zn(Nr(e[s],n,i),t),!0);if(!a||!c)return;const u=[st,st,st];if(u[n]=t,u[s]=a[0],u[i]=c[0],Qn(a)&&Qn(c)){const g=St(Zn(r,u[s]),u[i]);(o?!g:g>=0n)&&(yield xs(u));return}if(Qn(a)||Qn(c)){const g=gt(Qn(a)?Zn(r,u[s]):Zn(hl(r),u[i]),o);g&&(yield tr(Qn(a)?i:s,g,u));return}const[l,p,f,d]=r,m=g=>_i(tr(s,g,u),i,vt(st),vt(ks));if(is(r)||!o&&[l,l+p,l+f,l+p+f+d].every(g=>g>=0n)){yield m(Cn);return}const h=wi(r);if(!h){const g=gt([l,p],o);if(!g)return;u[s]=g[0],yield Qn(g)?tr(i,Cn,u):m(g);return}const y=oa([[l,p],[l+f,p+d]]);if(o){const g=u.map(vt);g[s]=ta,g[i]=h,yield*yl(s,g)}for(const[g,b]of y.entries()){const w=Zn(r,b);if(o?!w.some(Boolean):g===0||g===y.length-1){const k=gt(w,o);u[s]=b,k&&(yield tr(i,k,u))}if(!g||o)continue;const M=[y[g-1],b],z=gt(Zn(r,ra(...M)),!1);if(!z)continue;const _=k=>!k.n||k.n===k.d?vt(k):h,x=tr(s,M,u);Qn(z)?(x.lower[i]=_(z[0]),yield x):yield _i(x,i,_(z[0]),_(z[1]))}}function*Gg(e){const n=ur.filter(f=>!is(e[f]));if(n.length===1){const f=n[0];for(const d of zi(e,f,st,e[f],!0))yield Qn(d.range)?tr(f,Cn,d.lower.map(m=>On(m,d.range[0]))):_i(d,f,vt(st),vt(ks));return}const t=ur.find(f=>is(e[f]))??1,[r,o]=ss(t),s=Nr(e[o],t,r),i=Nr(e[r],t,o),a=([f,d,m,h])=>[[f,d],[m,h]];for(const f of oa([...a(s),...a(i)]))(!Zn(s,f).some(Boolean)||!Zn(i,f).some(Boolean))&&(yield*zi(e,t,f,e[t],!0));const c=wi(s),u=wi(i);if(!c||!u)return;const l=ur.map(f=>f===t?ta:f===r?c:u),p=Ag(e[t],c,u);if(!p.some(Boolean))yield*yl(t,l);else for(const f of Fg(p,l.flatMap(gl)))wo(f)&&ki(c,f)&&ki(u,f)&&(yield xs(l.map(d=>On(d,f))))}function Bg(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every(is)?Lg():ws(t=>qg(n,t),Ug,t=>Qn(t.range)?t.lower.map(r=>At(On(r,t.range[0]))):void 0,Cg)}const Ct=[0,1,2],Jg=Ct.map(e=>Ct.map(n=>BigInt(e===n))),Yr=([e,n,t])=>e+n+t,bl=e=>e.map(n=>pl(n,Yr(e)));function Vg(e,n){const t=[];for(let r=1;r<8;r++){const o=l=>!!(r&1<<l),s=Ct.find(o),i=Ct.map(l=>({row:Ct.map(p=>e[3*s+p]-e[3*l+p]),tie:o(l)})).filter(({row:l,tie:p})=>(n||p)&&l.some(Boolean)),a=l=>l.every((p,f)=>p===0n||p>0n&&o(f))&&i.every(({row:p,tie:f})=>{const d=p[0]*l[0]+p[1]*l[1]+p[2]*l[2];return f?d===0n:d>=0n}),c=[...Jg,...i.map(l=>l.row)],u=[];for(const[l,[p,f,d]]of c.entries())for(const[m,h,y]of c.slice(0,l)){let g=[f*y-d*h,d*m-p*y,p*h-f*m];Yr(g)!==0n&&(Yr(g)<0n&&(g=g.map(b=>-b)),a(g)&&(u.some(b=>g.every((w,M)=>w*Yr(b)===b[M]*Yr(g)))||u.push(g)))}u.length&&t.push({vertices:u,accepts:a})}return t}function Kg({vertices:e},n){const t=e.map(bl),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,p=l)=>mn(mn(r,o,l),s,p),contains:l=>l.every(p=>p>=0&&p<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(p=>Number(p.toPrecision(8))).join(", ")+")"),a=l=>mn(r,o,l),c=r.map((l,p)=>Math.abs(l-o[p])),u=c.indexOf(Math.max(...c));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:a,contains:l=>{const p=(l[u]-r[u])/(o[u]-r[u]);return p>=0&&p<=1&&a(p).every((f,d)=>Math.abs(f-l[d])<=1e-14)}}}function Wg(e){const{scaled:n,exponent:t}=na(e),r=(s,i,a)=>n[3*s+a]-n[3*i+a],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,differences:Ct.map(s=>Ct.map(i=>Ct.map(a=>o(r(s,i,a))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,...ws(s=>Vg(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?bl(s[0]):void 0,Kg)}}function Hg({kind:e,payoffs:n}){const t=n.map(k=>k.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:a,slots:c}=dt(e),u=we(c()).map(i),l=(k,P,O)=>k[2*P]*(1-O)+k[2*P+1]*O;function p(k){const[P,O,j]=k,[I,T]=t;if(s())return[[I[0]*P+I[1]*O+I[2]*j,I[3]*P+I[4]*O+I[5]*j,I[6]*P+I[7]*O+I[8]*j]];if(r())return[[l(I,0,O),l(I,1,O)],[T[0]*(1-P)+T[2]*P,T[1]*(1-P)+T[3]*P]];if(o()){const R=Math.max(0,1-(P+O));return[[l(I,0,j),l(I,1,j),l(I,2,j)],[T[0]*P+T[2]*O+T[4]*R,T[1]*P+T[3]*O+T[5]*R]]}const D=k.map(()=>[0,0]),J=k.length;for(let R=0;R<2**J;R++){const F=u[R];for(let Z=0;Z<J;Z++){let ie=t[Z][R];for(let Q=0;Q<J;Q++)Z!==Q&&(ie*=F[Q]?k[Q]:1-k[Q]);D[Z][F[Z]]+=ie}}return D}const f=e==="cube"?na(t.flat()):void 0,d=[[],[],[]];function m(k,P,O){if(!f)return t[k][O]-t[k][P];const{scaled:j,exponent:I}=f,T=j[8*k+O]-j[8*k+P];return d[k].push(T),I?+(T+"e"+I):Number(T)}const h=e==="simplex"?Wg(t[0]):void 0;function y(){const k=[];for(let P=0;P<c();P++)for(let O=P+1;O<c();O++){if(h){k.push([P,O,h.midpoint(P,O),0]);continue}const j=u[P],I=u[O],T=we(j.length).filter(D=>j[D]!==I[D]);if(T.length===1){const D=T[0];k.push([P,O,m(D,P,O),D])}}return k}const g=we(c()).map(a),b=y(),w=k=>String(fe(k,3)||Number(k.toPrecision(3))),M=g.map((k,P)=>s()?w(t[0][4*P]):"("+t.map(O=>w(O[P])).join(", ")+")"),z=b.map(([k,P,O])=>({from:O<0?P:k,to:O<0?k:P,strict:O!==0,weight:w(Math.abs(O))})),_=e==="square"||e==="cube"?t.map((k,P)=>b.filter(([,,,O])=>O===P).map(([,,O])=>O)):[],x={matrices:t,payoffs:p,corners:g,edges:b,payoffLabels:M,preferences:z,binaryGains:_};if(e==="square"){const k=_.map(O=>O[0]),P=_.map(O=>O[1]);return{...x,kind:e,low:k,high:P,...Pg(k,P)}}if(e==="prism"){const k=_g(t);return{...x,kind:e,gains:k,...jg(k.left,k.right,k.g)}}return e==="cube"?{...x,kind:e,exactGains:()=>d,...Bg(d)}:{...x,kind:e,...h}}const yt=e=>Math.log(e)-Math.log1p(-e),Ao=7200,vl=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function Ae(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function wl(e,n){return(t,r,o,s=0)=>{const i=e(r,s),a=n(t,s),c=e(r+o*a/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),p=n(t+o*c/2,s+o/2),f=e(r+o*p,s+o),d=n(t+o*l,s+o);return[t+o*(i+2*c+2*l+f)/6,r+o*(a+2*u+2*p+d)/6]}}function sa(e,n,t,r,o=1/64){const[s,i]=e,a=Rn(i,t[0],r[0]),c=Rn(s,t[1],r[1]),u=s===0||s===1||t[0]===0&&r[0]===0,l=i===0||i===1||t[1]===0&&r[1]===0;if((u||a===0)&&(l||c===0))return()=>e;if(u||l||t[0]===r[0]&&t[1]===r[1]){const y=yt(s),g=yt(i);return b=>{if(b<=0)return e;const w=Math.min(b,n);return[u?s:Ae(y+w*a),l?i:Ae(g+w*c)]}}const p=(i===1-s||s===1-i)&&t[0]===-r[1]&&r[0]===-t[1],f=y=>Rn(Ae(y),t[0],r[0]),d=y=>p?-f(-y):Rn(Ae(y),t[1],r[1]),m=vl(t,r),h=m>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return kl(e,n,o,m,[yt(s),p?-yt(s):yt(i)],f,d,(y,g)=>[Ae(y),Ae(g)],h)}function kl(e,n,t,r,o,s,i,a,c=!1){const u=wl(s,i),l=s(o[1],0),p=i(o[0],0),f=Math.abs(l)>=Math.abs(p)?d=>(d[0]-o[0])*Math.sign(l):d=>(d[1]-o[1])*Math.sign(p);return po(e,n,t,r,o,(d,m,h)=>u(d[0],d[1],m,h),(d,m)=>a(d[0],d[1],m),c?f:void 0)}function fo(e){return(n,t)=>{const r=(c,u)=>n.map((l,p)=>l+u*c[p]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),a=e(r(i,t));return n.map((c,u)=>c+t*(o[u]+2*s[u]+2*i[u]+a[u])/6)}}function po(e,n,t,r,o,s,i,a){a&&(t=Math.min(t,1/r));const c=a?1e-13:1e-10;function u(l,p,f){const d=s(l,p,f);if(p*r<=(a?1/256:1/32))return d;const m=p/2,h=s(l,m,f),y=s(h,m,f+m);if(d.every((b,w)=>Math.abs(b-y[w])<=c))return y;const g=u(l,m,f);return u(g,m,f+m)}return ia(e,n,t,o,u,i,a)}function ia(e,n,t,r,o,s,i){const a=Math.floor(n/t),c=[r];let u;for(let p=0;p<a;p++){if(c.push(o(c[p],t,p*t)),!i||i(c[p])>=0||i(c[p+1])<0)continue;let f=0,d=t;for(let m=0;m<48;m++){const h=(f+d)/2;i(o(c[p],h,p*t))<0?f=h:d=h}u=p*t+d;break}const l=p=>{if(p<=0)return e;let f=Math.min(p,n);u&&f>u&&(f%=u);const d=Math.floor(f/t),m=f-d*t;return s(m?o(c[d],m,d*t):c[d],f)};return l.period=u,l}function Yg([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function Xg(e,n,t,r,o){return ct(e,n,s=>sa(s,e,t,r),Math.max(18,9*vl(t,r)),o)}function ct(e,n,t,r=18,o=!1){const s=r*e>Ao,i=Math.ceil(Math.min(Ao,r*e)/n),a=n*i,c=new WeakMap;function u(f){const d=t(f),m=Array.from({length:n+1},(h,y)=>d(e*(y/n)));return c.set(m,{at:d}),m}function l(f){const d=c.get(f);return!d||i===1?f:d.line??=Array.from({length:a+1},(m,h)=>h%i===0?f[h/i]:d.at(e*(h/a)))}function p(f){const d=c.get(f);if(!d)return f;if(d.lap)return d.lap;if(s&&d.at.period){const m=d.at.period,h=Math.min(Ao,Math.ceil(r*m));d.lap=Array.from({length:h+1},(y,g)=>d.at(m*(g/h)))}else{const m=o?Yg(f[0]):1/0,h=l(f);d.lap=m<e?[...h.slice(0,Math.ceil(m*a/e)),d.at(m)]:h}return d.lap}return{drawingLimited:s,drawingLimitedFor(f,d){if(!s||f.every(h=>h===f[0]))return!1;const m=!d&&c.get(f)?.at.period;return m?r*m>Ao:r*e>a},sample:u,line:l,portrait:p,position:(f,d)=>c.get(f)?.at(d)??f[0]}}function Ys(e,n,t){return Rn(n,Rn(t,e[0],e[1]),Rn(t,e[2],e[3]))}const xl=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function _s(e){const n=e.exactGains();return xl.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(a=>a?a>0?r:2n-r:o),i=n.map(([a,c,u,l],p)=>{const[f,d]=s.filter((m,h)=>h!==p);return BigInt(t[p])*((2n-f)*((2n-d)*a+d*c)+f*((2n-d)*u+d*l))});if(i.some((a,c)=>t[c]&&a!==i[t.indexOf(1)]))return!1}return!0})}function mo(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function _l(e,n){const t=mo(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function Qg(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(m,h,y)=>[Ys(t,h,y),Ys(r,m,y),Ys(o,m,h)],a=([m,h,y])=>i(m,h,y);function c(m,h){if(m.every((g,b)=>g===0||g===1||h[b]===0))return!0;if(m.some((g,b)=>g!==0&&g!==1&&Math.abs(h[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(g=>g.every((b,w)=>b===m[w]))||y.sets.some(g=>g.contains?.(m))}function u(m){const h=a(m);return c(m,h)?[0,0,0]:m.map((y,g)=>y===0||y===1?0:y*(1-y)*h[g])}function l(m,h,y,g){const[b,w]=[0,1,2].filter(x=>x!==h);function M(x){const k=[x,x,x];k[h]=m[h];const P=a(k);return[P[b],P[w]]}const z=sa([m[b],m[w]],y,M(0),M(1),g),_=x=>{if(x<=0)return m;const k=m.slice();return[k[b],k[w]]=z(x),k};return _.period=z.period,_}const p=m=>m.map(Ae);let f;function d(m,h,y=1/128){const g=a(m);if(c(m,g))return()=>m;const b=m.findIndex((x,k)=>x===0||x===1||n[k].every(P=>P===0));if(b>=0)return l(m,b,h,y);const w=m.map(yt);if(n.every(x=>x.every(k=>k===x[0])))return x=>x<=0?m:w.map((k,P)=>Ae(k+Math.min(x,h)*g[P]));const M=_l(f??=_s(e),m),z=(x,k,P)=>M(i(Ae(x),Ae(k),Ae(P)));function _(x,k){const P=x[0],O=x[1],j=x[2],I=k/2,T=z(P,O,j),D=z(P+I*T[0],O+I*T[1],j+I*T[2]),J=z(P+I*D[0],O+I*D[1],j+I*D[2]),R=z(P+k*J[0],O+k*J[1],j+k*J[2]),F=[0,0,0];for(let Z=0;Z<3;Z++)F[Z]=x[Z]+k*(T[Z]+2*D[Z]+2*J[Z]+R[Z])/6;return F}return po(m,h,y,s,M(w),_,p)}return{differences:a,field:u,solve:d,speed:s}}function e1(e,n,t){const{field:r,solve:o,speed:s}=Qg(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}const aa=[0,1,2],Br=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function zl({delta:e},n){const t=vo(n);for(const r of aa){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function Xs([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function n1({delta:e}){const n=aa.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function t1(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&n1(e);function o(u){const l=u.indexOf(Math.max(...u));let p=!1;for(const d of aa){if(!u[d]||d===l)continue;const m=n[d][l],h=Br(m,u);if(h!==0){if(Math.abs(h)>8*Number.EPSILON*Br(m.map(Math.abs),u))return!1;p=!0}}if(!p)return!0;const f=e.supportTies();return f.points.some(d=>d.every((m,h)=>m===u[h]))||f.sets.some(d=>d.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(m,h)=>u[m]*u[h]*Br(n[m][h],u),p=l(0,1),f=l(0,2),d=l(1,2);return[u[0]?p+f:0,u[1]?d-p:0,u[2]?-f-d:0]}const i=u=>{const l=Xs(u);return[Br(n[0][2],l),Br(n[1][2],l)]},a=fo(i);function c(u,l,p=1/128){if(o(u))return()=>u;const f=zl(e,u);if(f){let h=function([j]){const I=[0,0,0],T=Ae(j);return I[y]=M*T,I[g]=z*T,I[b]=Ae(-j),I};const{i:y,j:g,k:b,mass:w,a:M,b:z}=f,_=n[u[y]?y:g][b],x=M*_[y]+z*_[g],k=_[b],P=Math.log(w)-Math.log(u[b]);if(k===x)return j=>j<=0?u:h([P+Math.min(j,l)*k]);const O=fo(([j])=>[x*Ae(j)+k*Ae(-j)]);return po(u,l,p,Math.max(Math.abs(x),Math.abs(k)),[P],O,h)}const d=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(h=>h.every(y=>y===h[0])))return h=>h<=0?u:Xs(d.map((y,g)=>y+Math.min(h,l)*n[g][2][0]));let m;if(r){const h=i(d),y=Math.abs(h[0])>Math.abs(h[1])?0:1;m=g=>(g[y]-d[y])*Math.sign(h[y])}return po(u,l,p,t,d,a,Xs,m)}return{field:s,solve:c,speed:t}}function r1(e,n,t){const{field:r,solve:o,speed:s}=t1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}function o1([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function s1(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(o1(e).every(h=>h===0))return()=>e;const a=h=>o+i*Math.exp(-h),c=h=>i*Math.exp(-h)/a(h),u=h=>Math.min(n,h),l=yt(s);if(r===1)return h=>h<=0?e:[1,0,Ae(l-2*u(h))];if(r===0)return h=>{if(h<=0)return e;const y=a(u(h));return[0,o/y,Ae(l-3*Math.log(y))]};if(s===0||s===1)return h=>{if(h<=0)return e;const y=u(h),g=r*Math.exp((2-4*s)*y),b=g+a(y),w=g/b;return[w,i===0?1-w:Math.min(1-w,o/b),s]};const p=wl((h,y)=>2-4*Ae(h)+c(y),(h,y)=>3*c(y)*Ae(-h)-2*Ae(h)),f=Math.floor(n/t),d=new Float64Array(f+1),m=new Float64Array(f+1);d[0]=yt(r),m[0]=l;for(let h=0;h<f;h++)[d[h+1],m[h+1]]=p(d[h],m[h],t,h*t);return h=>{if(h<=0)return e;const y=u(h),g=Math.floor(y/t),b=y-g*t,[w,M]=b?p(d[g],m[g],b,g*t):[d[g],m[g]],z=Ae(w);return[z,(1-z)*(o/a(y)),Ae(M)]}}const i1=[0,1,2];function a1({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>(Math.max(...u)-Math.min(...u))/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function a([u,l,p]){const f=Math.max(0,1-(u+l)),d=u*l*o(0,1,p);return[d+u*f*o(0,2,p),-d+l*f*o(1,2,p),p*(1-p)*yi(u,l,r)]}function c(u,l,p=1/128){if(a(u).every(F=>F===0))return()=>u;const[f,d,m]=u,h=[f,d,Math.max(0,1-(f+d))],y=i1.filter(F=>h[F]>0),g=yt(m),b=[];for(const F of y){const Z=b.find(([ie])=>e[F]===e[ie]&&n[F]===n[ie]);Z?Z.push(F):b.push([F])}if(b.length===1){const F=yi(f,d,r);return Z=>Z<=0?u:[f,d,Ae(g+Math.min(Z,l)*F)]}if(b.length===2){const[[F],[Z]]=b,ie=b.map(Le=>Le.reduce((rn,En)=>rn+h[En],0)),Q=b.map((Le,rn)=>Le.reduce((En,Xe)=>En+r[Xe]*(h[Xe]/ie[rn]),0)),_e=sa([ie[0],m],l,[o(F,Z,0),Q[1]],[o(F,Z,1),Q[0]],p),qe=Le=>{if(Le<=0)return u;const[rn,En]=_e(Le),Xe=[0,0,0];for(const[ln,Bn]of b.entries())for(const gn of Bn)Xe[gn]=(ln?1-rn:rn)*(h[gn]/ie[ln]);return[Xe[0],h[2]?Math.min(1-Xe[0],Xe[1]):1-Xe[0],En]};return qe.period=_e.period,qe}const w=(F,Z)=>n[F]-n[Z]-(e[F]-e[Z]),[M,z,_]=y.sort(w),x=e[_]-e[M],k=n[_]-n[M],P=k===x?0:w(z,M)/(k-x),O=(e[z]-e[M]-P*x)/t,j=h.map(Math.log);function I(F,Z){const ie=j[M],Q=j[z]+P*F+O*Z,_e=j[_]+F,qe=Math.max(ie,Q,_e),Le=Math.exp(ie-qe),rn=Math.exp(Q-qe),En=Math.exp(_e-qe),Xe=[0,0,0];return Xe[M]=Le,Xe[z]=rn,Xe[_]=En,Xe}const T=(F,Z,ie)=>{const[Q,_e,qe]=I(F,ie),Le=Q+_e+qe,rn=Q/Le;return[rn,Math.min(1-rn,_e/Le),Ae(Z)]};if(m===0||m===1||r.every(F=>F===0)){const F=o(_,M,m);return Z=>{if(Z<=0)return u;const ie=Math.min(Z,l),[Q,_e]=T(F*ie,g,ie);return[Q,_e,m]}}const D=F=>o(_,M,Ae(F)),J=(F,Z)=>{const[ie,Q,_e]=I(F,Z);return(ie*r[0]+Q*r[1]+_e*r[2])/(ie+Q+_e)},R=i>8&&O===0&&x<0&&k>0&&r[M]>0&&r[_]<0&&r[M]>=r[z]&&r[z]>=r[_];return kl(u,l,p,i,[0,g],D,J,T,R)}return{field:a,solve:c,speed:i}}function c1(e,n,t,r){const{field:o,solve:s,speed:i}=a1(e);return{field:o,...ct(n,t,a=>r?s1(a,n):s(a,n),r?18:Math.max(18,9*i))}}const Nc=e=>[1-e,e];function Ye(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],Nc(n[2])]:n.map(Nc)}const Wt=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]),Jr=(e,n,t)=>e[0]*n+e[1]*t,jc=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function Ml(e,{player:n,action:t,base:r},o=1){const s=f=>o===1?f:f.map(d=>d*o);if(e.kind==="simplex"){const f=s(e.differences[t][r]);return d=>jc(d[0],f)}if(e.kind==="prism"){const{difference:f,g:d}=e.gains;if(n===1){const y=s(d);return g=>jc(g[0],y)}const m=o*f(t,r,0),h=o*f(t,r,1);return y=>Jr(y[1],m,h)}const[i,a,c,u]=s(e.binaryGains[n]);if(e.kind==="square")return f=>Jr(f[1-n],i,a);const[l,p]=[0,1,2].filter(f=>f!==n);return f=>Jr(f[l],Jr(f[p],i,a),Jr(f[p],c,u))}const nt=e=>Math.max(0,...e.map(Math.abs));function ca(e){const n=e.length,t=e.map((r,o)=>[...r,...we(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const a=t[i][r];t[i]=t[i].map((c,u)=>c-a*t[r][u])}}return t.map(r=>r.slice(n))}function zs(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:a,action:c})=>t[a][c]),s=e.axes.map(({player:a,action:c})=>{const u=t.slice();return u[a]=t[a].map((l,p)=>+(p===c)),e.gains(u)}),i=r.map((a,c)=>o.map((u,l)=>u*(s[l][c]-a)-(c===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function Sl(e,{lo:n,hi:t}){const r=we(1<<n.length).map(c=>zs(e,n.map((u,l)=>c&1<<l?t[l]:u))),o=c=>{const u=r.map(c);return[Math.min(...u),Math.max(...u)]},s=n.map((c,u)=>o(l=>l.weights[u])),i=n.map((c,u)=>o(l=>l.gain[u])),a=i.map(([c,u],l)=>s.map(([p,f],d)=>{const[m,h]=o(g=>g.conditional[d][l]),y=l===d?e.lambda:0;return[Math.min(p*(m-u),f*(m-u))-y,Math.max(p*(h-c),f*(h-c))-y]}));return{gains:i,jac:a}}function Pl(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function u1(e,n,t){const r=zs(e,n).jac,o=ca(r)?.map(p=>p.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(nt(e.low),nt(e.high),e.lambda),i=e.rate(n).map(p=>Math.abs(p)+s),a=2*nt(o.map(p=>bt(p,i)));if(!n.some((p,f)=>Math.abs(p-t[f])>a))return!1;const c={lo:n.map(p=>p-a),hi:n.map(p=>p+a)},l=Pl(Sl(e,c).jac,r).map(p=>p.reduce((f,d)=>f+d,0));return o.every(p=>bt(p,l)<.5)}function Tc(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(c=>c===0))return r;const i=ca(zs(e,r).jac);if(!i)return;const a=i.map(c=>bt(c,s));if(r=r.map((c,u)=>c-a[u]),nt(a)<2e-13*(1+nt(r))&&nt(e.rate(r))<=t)return r}}function Ol(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(nt(n),nt(t),r);function a(f){if(!f.every(Number.isFinite)||nt(e.rate(f))>i){s=!0;return}const d=e.decode(f);o.some(m=>m.every((h,y)=>Math.abs(h-d[y])<1e-12))||o.push(d)}if(e.constant)return a(n.map(f=>f/r)),{points:o,incomplete:s};const c=n.map(()=>0);if(e.centered){a(c);const f=c.length===2&&e.axes[0].player!==e.axes[1].player;if(c.length===1||f){const[d,m]=e.vertices[e.vertices.length-1];if(f?d/r*(m/r)>4:d>2*r){const h=w=>f?m*Math.tanh(w/2)/r:w;let y=0,g=Math.min(746,Math.abs(d)/r);for(let w=0;w<80;w++){const M=(y+g)/2;d*Math.tanh(h(M)/2)>r*M?y=M:g=M}const b=f?[g,h(g)]:[g];a(b),a(b.map(w=>-w))}return{points:o,incomplete:s}}}const u=f=>(Math.abs(f)>746&&(s=!0),Math.max(-746,Math.min(746,f))),l=[{lo:n.map(f=>u(f/r)),hi:t.map(f=>u(f/r))}];let p=0;for(;p<l.length&&p<1800;){const{lo:f,hi:d}=l[p++],m=f.map((O,j)=>(O+d[j])/2),h=f.map((O,j)=>(d[j]-O)/2),y=Sl(e,{lo:f,hi:d}),g=i/r;for(const[O,[j,I]]of y.gains.entries())f[O]=Math.max(f[O],j/r-g),d[O]=Math.min(d[O],I/r+g);if(f.some((O,j)=>O>d[j]))continue;const b=zs(e,m),w=ca(b.jac);if(w){const O=e.rate(m),j=m.map((R,F)=>R-bt(w[F],O)),I=Pl(y.jac,b.jac),T=I.map(R=>bt(R,h)+i),D=I.map(R=>R.reduce((F,Z)=>F+Z,0));let J=!0;for(const[R,F]of w.entries()){const Z=F.map(Math.abs),ie=bt(Z,T);bt(Z,D)>=.95&&(J=!1),f[R]=Math.max(f[R],j[R]-ie),d[R]=Math.min(d[R],j[R]+ie)}if(f.some((R,F)=>R>d[F]))continue;if(J){const R=Tc(e,j,i);if(R&&R.every((F,Z)=>F>=f[Z]-1e-11&&F<=d[Z]+1e-11)){a(R);continue}}}const M=f.map((O,j)=>d[j]-O),z=Math.max(...M);if(z<1e-9&&nt(h)<1e-9){const O=Tc(e,m,i);O&&O.every((j,I)=>j>=f[I]-1e-9&&j<=d[I]+1e-9)&&a(O),s=!0;continue}if(z<nt(h)){l.push({lo:f,hi:d});continue}const _=M.indexOf(z),x=(f[_]+d[_])/2,k=d.slice(),P=f.slice();k[_]=P[_]=x,l.push({lo:f,hi:k},{lo:P,hi:d})}return{points:o,incomplete:s||p<l.length}}function ua(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function l1(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=vo(e.matrices[r]),a=c=>ua(n.map((u,l)=>l===r?[c]:u)).reduce((u,l)=>u+i[l.reduce((p,f)=>2*p+f,0)],0n);return a(o)===a(s)})}function f1(e,n,t,r){const o=t.flatMap(([g,...b],w)=>b.map(M=>({player:w,action:M,base:g}))),s=o.map(g=>Ml(e,g)),i=g=>s.map(b=>b(g)),a=t.map((g,b)=>g.map(w=>we(n[b]).map(M=>+(w===M)))),c=ua(a).map(i),u=o.map((g,b)=>Math.min(...c.map(w=>w[b]))),l=o.map((g,b)=>Math.max(...c.map(w=>w[b]))),p=u.every((g,b)=>g===l[b]),f=g=>o.map(({player:b,action:w,base:M})=>Math.log(g[b][w])-Math.log(g[b][M]));function d(g){let b=0;return t.map((w,M)=>{const[z,_]=w;if(w.length===1)return a[M][0];const x=g[b++];if(w.length===2){const D=n[M]===2?[0,0]:[0,0,0];return D[z]=Ae(-x),D[_]=Ae(x),D}const k=g[b++],P=Math.max(0,x,k),O=Math.exp(-P),j=Math.exp(x-P),I=Math.exp(k-P),T=O+j+I;return[O/T,j/T,I/T]})}function m(g){const b=d(g),w=Wt(e,b);return e.kind==="prism"&&(w[1]=t[0].includes(2)?Math.min(w[1],1-w[0]):1-w[0]),w}function h(g){const b=d(g);return s.map((w,M)=>w(b)-r*g[M])}const y=!p&&l1(e,t,o);return{axes:o,vertices:c,low:u,high:l,constant:p,centered:y,lambda:r,gains:i,encode:f,shares:d,decode:m,rate:h}}function la(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),p=r.get(l);if(p)return p;const f=f1(e,t,u,n);return r.set(l,f),f}const s=o(t.map(we)),i=u=>u.map(l=>we(l.length).filter(p=>l[p]>0)),a=new Map;function c(u){const l=a.get(u);if(l)return l;const p=Ol(u);return p.points=p.points.filter(f=>o(i(Ye(e,f)))===u?!0:(p.incomplete=!0,!1)),p.points.length||(p.incomplete=!0),a.set(u,p),p}return{sizes:t,full:s,on:o,support:i,restOn:c}}function p1(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=la(e,n),a=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function c(){const m=t.map(y=>we(2**y-1).map(g=>we(y).filter(b=>g+1&1<<b))),h=ua(m).map(y=>i(o(y)));return{rest:h.flatMap(y=>y.points),restIncomplete:h.some(y=>y.incomplete)}}function u(m){const h=Ye(e,m),y=o(s(h)),g=y.encode(h),b=y.gains(h).map((x,k)=>x-n*g[k]),w=t.map(x=>Array(x).fill(0));y.axes.forEach(({player:x,action:k},P)=>{w[x][k]=b[P]});const M=w.map((x,k)=>{const P=x.map(()=>0);for(let O=0;O<x.length;O++)for(let j=0;j<O;j++){const I=h[k][O]*h[k][j]*(x[O]-x[j]);P[O]+=I,P[j]-=I}return P}),z=Wt(e,M),_=b.every(x=>x===0)||z.every(x=>Math.abs(x)<=1e-12*a)&&i(y).points.some(x=>x.every((k,P)=>k===m[P]));return{model:y,u:g,fixed:_,velocity:z}}function l(m){const{velocity:h,fixed:y}=u(m);return y?m.map(()=>0):h}let p;function f(m,h){if(e.kind==="cube"&&m.axes.length===3)return _l(p??=_s(e),h);if(m.axes.length===2&&m.axes[0].player!==m.axes[1].player){const y=Ye(e,h),[g,b]=m.axes.map(({player:z,action:_})=>y[z][_]),[,w,M]=m.vertices;if((g===1-b||b===1-g)&&w[0]===-w[1]&&M[0]===-M[1])return z=>[z[0],-z[0]]}if(e.kind==="simplex"&&m.axes.length===2){const{delta:y}=e;for(const[g,b,w]of[[0,1,2],[0,2,1],[1,2,0]])if(h[g]===h[b]&&y(g,b,w)===0n&&y(g,b,g)===-y(g,b,b))return M=>(M[b-1]=g===0?0:M[g-1],M)}return y=>y}function d(m,h,y=1/128){const{model:g,u:b,fixed:w}=u(m);if(w)return()=>m;if(g.constant)return z=>{if(z<=0)return m;const _=Math.min(h,z),x=Math.exp(-n*_),k=n*_<Number.EPSILON?_:-Math.expm1(-n*_)/n;return g.decode(b.map((P,O)=>x*P+k*g.low[O]))};const M=f(g,m);return po(m,h,y,Math.max(a,4*n),M(b),fo(z=>M(g.rate(z))),g.decode)}return{field:l,solve:d,speed:a,stationary:c}}function d1(e,n,t,r,o){const s=p1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ct(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function El(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function Il(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=_s(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=mo(n,t);return r&&El(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([a])=>{const c=a.slice();return c[o]=c[s]=(a[o]+a[s])/2,c}}}}function $l(e,n){const t=zl(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([a])=>{const c=a[r]+a[o],u=a.slice();return u[r]=s*c,u[o]=i*c,u}}function fa(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function ko(e,n=1,t=1){const r=e.corners.map(m=>Ye(e,m));let o=0,s=0;const i=r[0].map((m,h)=>{const y=o;o+=m.length;const g=we(m.length).flatMap(b=>we(b).map(w=>{const M=Ml(e,{player:h,base:w,action:b},t),z=Math.max(...r.map(_=>Math.abs(M(_))));return s=Math.max(s,z/n),{base:w,action:b,gain:M,scale:z}}));return{start:y,end:o,pairs:g}}),a=m=>i.map(({start:h,end:y})=>m.slice(h,y));function c(m,h){let y=!1;for(const[b,{pairs:w}]of i.entries())for(const{base:M,action:z,gain:_,scale:x}of w){if(!h[b][M]||!h[b][z])continue;const k=_(h);if(k!==0){if(Math.abs(k)>32*Number.EPSILON*x)return!1;y=!0}}if(!y)return!0;const g=e.supportTies();return g.points.some(b=>b.every((w,M)=>w===m[M]))||g.sets.some(b=>b.contains?.(m))}function u(m,h){const y=i.flatMap(({pairs:_},x)=>_.filter(({base:k,action:P})=>h(x,k)&&h(x,P)).map(k=>({...k,player:x})));if(y.length!==2)return;const[g,b]=y,w=r.filter(_=>_.every((x,k)=>h(k,x.indexOf(1)))),M=[[1,1],[1,-1]].filter(([,_])=>w.every(x=>x[g.player][g.action]===x[b.player][b.action]!==(_===1)||g.gain(x)===_*b.gain(x))),z=mo(M,y.map(({player:_,action:x})=>m[_][x]));if(z)return _=>{const x=_[g.player],k=_[b.player];return k[b.base]=x[z[1]>0?g.base:g.action],k[b.action]=x[z[1]>0?g.action:g.base],_.flat()}}let l;function p(m,h){if(e.kind==="simplex")return $l(e,m);if(e.kind==="cube"&&m.every(y=>y>0&&y<1)){const y=mo(l??=_s(e),m);return y&&El(y)}return u(h,(y,g)=>h[y][g]>0)}function f(m){const h=Wt(e,m);return e.kind==="prism"&&(!m[0][2]||h[0]+h[1]>1)&&(h[0]<h[1]?h[1]=1-h[0]:h[0]=1-h[1]),h}function d(m,h,y,g,b,{maxStep:w=1/0,tolerance:M=2e-10,minScale:z=1e-300}={}){const _=fo(k=>b(a(k)));function x(k,P){const O=P/2;if(P>w)return x(x(k,O),O);const j=_(k,P),I=_(_(k,O),O);if(P>1e-13&&I.some((T,D)=>Math.abs(T-j[D])>M*Math.max(T,k[D],z))){const T=x(k,O);return x(T,O)}for(let T=0;T<I.length;T++){const D=I[T]+(I[T]-j[T])/15;D>0&&(I[T]=D)}for(const{start:T,end:D}of i){let J=0;for(let R=T;R<D;R++)J+=I[R];if(J!==1)for(let R=T;R<D;R++)I[R]/=J}return I}return ia(m,h,y,g,x,k=>f(a(k)))}return{pure:r,groups:i,speed:s,coordinates:f,integrate:d,faceAlignment:u,supportStationary:c,supportAlignment:p,split:a}}function Go(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function m1([e,n,t],r,o,s){if(!t){const g=Go(e,n,r);return[-g,g,0]}if(!n){const g=Go(e,t,o);return[-g,0,g]}if(!e){const g=Go(n,t,s);return[0,-g,g]}const[i,a,c]=fa(r,o,s),u=e*i,l=n*a,p=t*c,f=u+l+p,d=(g,b,w,M,z)=>g>0?b*(z/f)*-Math.expm1(-g):w*(M/f)*Math.expm1(g),m=d(r,e,n,u,l),h=d(o,e,t,u,p),y=d(s,n,t,l,p);return[-m-h,m-y,h+y]}function h1(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=ko(e,n);function a(l){return t.map(({pairs:p},f)=>{const[d,m,h]=p,y=d.gain(l)/n;if(m)return m1(l[f],y,m.gain(l)/n,h.gain(l)/n);const g=Go(l[f][0],l[f][1],y);return[-g,g]})}function c(l){const p=Ye(e,l);return i(l,p)?l.map(()=>0):Wt(e,a(p)).map(f=>f===0?0:f)}function u(l,p,f=1/64){const d=Ye(e,l);if(i(l,d))return()=>l;const m=s(l,d)??(h=>h.flat());return o(l,p,f,m(d),h=>m(a(h)))}return{field:c,solve:u,speed:r}}function g1(e,n,t,r){const{field:o,solve:s,speed:i}=h1(e,n);return{field:o,...ct(t,r,a=>s(a,t),Math.max(18,9*i))}}function Fo(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function y1(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=ko(e,n),{full:i,restOn:a}=la(e,n);function c(){const{points:m,incomplete:h}=a(i),y=m.filter(g=>!g.includes(1));return{rest:y,restIncomplete:h||y.length!==m.length}}function u(m){return t.map(({pairs:h},y)=>{const[g,b,w]=m[y],[M,z,_]=h,x=M.gain(m)/n;if(!z){const F=Math.exp(Math.min(0,-x)),Z=Math.exp(Math.min(0,x)),ie=Fo(g,b,F,Z,x)/(F+Z);return[-ie,ie]}const k=z.gain(m)/n,P=_.gain(m)/n,[O,j,I]=fa(x,k,P),T=O+j+I,D=Fo(g,b,O,j,x)/T,J=Fo(g,w,O,I,k)/T,R=Fo(b,w,j,I,P)/T;return[-D-J,D-R,J+R]})}function l(m){const h=Wt(e,u(Ye(e,m))).map(y=>y===0?0:y);return h.every(y=>y===0)?h:h.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&c().rest.some(y=>y.every((g,b)=>g===m[b]))?m.map(()=>0):h}const p=Il(e),f=i.constant?i.shares(i.low.map(m=>m/n)):void 0;function d(m,h,y=1/64){if(l(m).every(w=>w===0))return()=>m;const g=Ye(e,m);if(f)return w=>{if(w<=0)return m;const M=Math.min(h,w),z=Math.exp(-M),_=-Math.expm1(-M);return o(g.map((x,k)=>x.map((P,O)=>z*P+_*f[k][O])))};const b=p(m)??(w=>w.flat());return r(m,h,y,b(g),w=>b(u(w)))}return{field:l,solve:d,speed:f?0:s,stationary:c}}function b1(e,n,t,r,o){const s=y1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ct(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Nl(e,n){const t=ko(e),{pure:r,groups:o,speed:s,faceAlignment:i}=t,a=Il(e),c=d=>o.map(({pairs:m},h)=>n(d[h],m,d));function u(d){const m=Ye(e,d),h=Wt(e,c(m));if(h.every(y=>y===0))return h;if(h.every(y=>Math.abs(y)<=32*Number.EPSILON*s)&&(e.ne.some(y=>y.every((g,b)=>g===d[b]))||e.sets.some(y=>y.contains?.(d)))){for(const[y,{pairs:g}]of o.entries())for(const{base:b,action:w,gain:M,scale:z}of g){const _=M(m);if(m[y][_>0?b:w]>0&&Math.abs(_)>32*Number.EPSILON*z)return h}return d.map(()=>0)}return h}function l(d){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[m,{pairs:h}]of o.entries())for(const[y,g]of d[m].entries()){if(g)continue;if(h.every(({base:w,action:M,gain:z})=>y===M?r.every(_=>z(_)<=0):y===w?r.every(_=>z(_)>=0):!0)){const w=i(d,(M,z)=>M!==m||z!==y);if(w)return w}}}const p=o.every(({pairs:d})=>d.every(({gain:m})=>r.every(h=>m(h)===m(r[0]))));return{...t,field:u,rates:c,constant:p,alignFor:(d,m)=>a(d)??l(m)}}function jl(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,coordinates:a,field:c,rates:u,constant:l,alignFor:p}=Nl(e,n),f=l&&o.map(({pairs:m,start:h,end:y})=>{const g=y-h,b=we(g).map(()=>Array(g).fill(0));for(const{base:M,action:z,gain:_}of m)b[M][z]=_(r[0]),b[z][M]=-b[M][z];const w=we(g).sort((M,z)=>b[z][M]);return(M,z)=>{const _=t(M,z,w,b),x=Dt(_);return x===1?_:_.map(k=>k/x)}});function d(m,h,y=1/64){if(c(m).every(w=>w===0))return()=>m;const g=Ye(e,m);if(f)return w=>w<=0?m:a(f.map((M,z)=>M(g[z],Math.min(w,h))));const b=p(m,g)??(w=>w.flat());return s(m,h,y,b(g),w=>b(u(w)),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:c,solve:d,speed:i}}const v1=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const a=i(t),c=(a>0?e[o]:e[s])*a;r[o]-=c,r[s]+=c}return r},w1=(e,n,[t,r,o],s)=>{const i=s[t][r],a=e.slice();if(e.length===2)a[t]=e[t]*Math.exp(-i*n),a[r]-=e[t]*Math.expm1(-i*n);else{const c=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);a[t]=e[t]*Math.exp(-(2*i+c)*n),a[r]=(e[r]+u)*Math.exp(-c*n),a[o]+=u-(e[t]+e[r]-u)*Math.expm1(-c*n)}return a};function k1(e){return jl(e,v1,w1)}function x1(e,n,t){const{field:r,solve:o,speed:s}=k1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}const _1=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],a=s*i*i;return a?[-a,a]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:a}of n){const c=a(t);r[s]-=e[i]*c,r[i]+=e[s]*c}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const a=e[s]*r[i]-e[i]*r[s];o[s]-=a,o[i]+=a}return o},z1=(e,n,[t,r,o],s)=>{const i=e.slice(),a=s[t][r];if(e.length===2)return i[r]+=n*a*e[t],i;const c=s[r][o],u=a*e[t]-c*e[o],l=s[t][o]*e[t]+c*e[r];if(u<=0)return i[o]+=n*l,i;const p=c?Math.atan2(u,l)/c:1/0,f=Math.min(n,p),d=c?Math.sin(c*f)/c:f,m=c?2*Math.sin(c*f/2)**2/c:0;return i[r]+=u*d-l*m,i[o]+=l*d+u*m,n>p&&(i[o]+=(n-p)*c*Dt(i)),i};function M1(e){return jl(e,_1,z1)}function S1(e,n,t){const{field:r,solve:o,speed:s}=M1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}function P1(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const a of t){let c=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];c+=u*l}s+=a*c}return s}function O1(e,n){const t=n.map(i=>we(i.length).filter(a=>i[a]>0)),r=we(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?xl:[[1,1],[1,-1]];for(const i of s){if(!mo([i],o))continue;const a=t.map(p=>p.slice());for(const[p,f]of r.entries())i[p]<0&&a[f].reverse();const c=r.filter((p,f)=>i[f]);if(!E1(e,a,c))continue;const[u,...l]=c;return p=>{for(const f of l){const[d,m]=a[f];p[f][d]=p[u][a[u][0]],p[f][m]=p[u][a[u][1]]}return p.flat()}}}function E1(e,n,t){const r=e.matrices.map(vo),o=we(e.corners.length).map(dt(e.kind).actions),s=n.some((i,a)=>i.length===2&&!t.includes(a));for(const i of[0n,1n,2n,3n,4n])for(const a of s?[0n,2n,4n]:[0n]){const c=t.map(p=>{const f=[0n,0n];for(const[d,m]of o.entries()){const h=n[p].indexOf(m[p]);if(h<0)continue;let y=r[p][d];for(let g=0;g<m.length;g++){if(g===p)continue;const b=t.includes(g)?i:a;m[g]===n[g][0]?y*=n[g].length===1?4n:4n-b:m[g]===n[g][1]?y*=b:y=0n}f[h]+=y}return f}),[u,l]=c[0];if(c.some(([p,f])=>u*f!==l*p))return!1}return!0}function I1(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(p=>p.map(f=>f*t)),{groups:o,integrate:s,supportStationary:i}=ko(e,1,t),a=Math.max(...e.matrices.map(p=>Math.max(...p)/Math.min(...p)-1));function c(p){return o.map(({pairs:f},d)=>{const m=p[d],h=m.map(()=>0),y=P1(r[d],p);for(const{base:g,action:b,gain:w}of f){if(!m[g]||!m[b])continue;const M=w(p),z=M>0?m[g]*(m[b]*M/y):m[b]*(m[g]*M/y);h[g]-=z,h[b]+=z}return h})}function u(p){const f=Ye(e,p);return i(p,f)?p.map(()=>0):Wt(e,c(f))}function l(p,f,d=1/64){const m=Ye(e,p);if(i(p,m))return()=>p;const y=(e.kind==="simplex"?$l(e,p):O1(e,m))??(g=>g.flat());return s(p,f,d,y(m),g=>y(c(g)),{tolerance:2e-11})}return{field:u,solve:l,speed:a}}function $1(e,n,t){const{field:r,solve:o,speed:s}=I1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}function N1(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,a)=>{const c=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-c+i:i-c+o);return a&&(o=c,s=u),r+t*(c+u)}}function j1(e,n){return Tl(e,n,"ftrl")}function Tl(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:a,coordinates:c,supportStationary:u,supportAlignment:l,split:p}=ko(e);function f(h){const y=Ye(e,h);if(u(h,y))return h.map(()=>0);const g=a.map(({pairs:b},w)=>{const M=y[w],z=M.map(()=>0);for(const{base:_,action:x,gain:k}of b){const P=M[_]*M[x]*k(y);z[_]-=P,z[x]+=P}return z});return Wt(e,g)}function d(h){const y=Ye(e,h);if(!r&&u(h,y))return Array(t+1).fill(h);const g=r?void 0:l(h,y),b=Pi(o),w=a.map(({pairs:x},k)=>{const P=y[k],O=x.filter(({base:I,action:T})=>P[I]>0&&P[T]>0),j=O.map(({base:I,action:T})=>N1(P[I],P[T],n));return(I,T,D)=>{const J=D&&r?P.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!O.length)return P;let R=!1;const F=O.map(({base:Q,action:_e,gain:qe},Le)=>{const rn=qe(T)+(J?J[_e]-J[Q]:0);return rn!==0&&(R=!0),j[Le](rn,D)});if(!R)return g?I.slice():I;if(O.length===1){const{base:Q,action:_e}=O[0],qe=P.map(()=>0);return qe[Q]=Ae(-F[0]),qe[_e]=Ae(F[0]),qe}const Z=fa(F[0],F[1],F[2]),ie=Dt(Z);return Z.map(Q=>Q/ie)}}),M=[h];let z=g?p(g(y)):y;function _(x,k){const P=w.map((O,j)=>O(z[j],x,k));return g?p(g(P)):P}for(let x=0;x<t;x++){const k=s==="prox"?_(z,!1):z;z=_(k,!0);const P=c(z);if(x===0&&!r&&i&&P.every((O,j)=>Math.abs(O-h[j])<1e-9)&&i(h))return Array(t+1).fill(h);M.push(P)}return M}const m=h=>h;return{field:f,sample:d,line:m,portrait:m}}function T1(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(a=>t||a.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function A1(e,n,t){const r=i=>i.map((a,c)=>n[c]-t*a),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((a,c)=>a-i[c]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function Al(e,n,t){const r=Ye(e,t).flat();return Ye(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function F1(e,n){const t=e.supportTies(),{on:r,support:o}=la(e,1),s=l=>r(o(Ye(e,l))),i=l=>T1(l,n,e.kind==="simplex"),a=[];let c=!1;function u(l){const p=s(l);if(i(p))return;const f=p.encode(Ye(e,l)),d=A1(p,f,n),{points:m,incomplete:h}=Ol(d);(h||!m.length)&&(c=!0);for(const y of m){if(s(y)!==p){c=!0;continue}const g=Ye(e,y),b=p.encode(g);if(b.every((M,z)=>Math.abs(M-f[z])<1e-11))continue;const w=p.gains(g).map((M,z)=>b[z]+n*M);if(!u1(d,b,f)||!w.every((M,z)=>Math.abs(M-f[z])<=1e-10)||!p.gains(p.shares(w)).every(M=>Math.abs(n*M)<=1e-10)){c=!0;continue}a.some(M=>Al(e,y,M))||a.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const p=s(l.at(.5,.5));i(p)||(c=!0);for(const f of l.points)s(f)!==p&&u(f)}return{extra:a,rest:[...t.points,...a],restSets:t.sets,restIncomplete:c}}function Z1(e,n){let t;const r=()=>t??=F1(e,n.step),o=c=>r().extra.some(u=>Al(e,c,u)),{rest:s,restSets:i,restIncomplete:a}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:a,...Tl(e,n,"prox",o)}}function Ac(e,n,t,r,o){function s(f){const{gain:d,action:m,base:h}=n[f];return d(t)+(o?o[m]-o[h]:0)}const i=s(0);let a=0,c=1,u=i,l=0;if(e.length===3){const f=s(1),d=s(2),m=[(0-i-f)/3,(i-d)/3,(f+d)/3],h=r===void 0?m:e.map((g,b)=>g+r*m[b]),y=h.findIndex((g,b)=>g<0&&(r!==void 0||e[b]<=0));if(y<0)return h;a=y===0?1:0,c=y===2?1:2,u=y===0?d:y===1?f:i,l=e[y]/2}const p=e.map(()=>0);if(r===void 0)(u>0&&e[a]>0||u<0&&e[c]>0)&&(p[a]=-u/2,p[c]=u/2);else{const f=r*u/2;p[a]=Math.max(0,e[a]+l-f),p[c]=Math.max(0,e[c]+l+f),p[a]||(p[c]=1),p[c]||(p[a]=1)}return p}function Fl(e){const n=Dt(e);return n===1?e:e.map(t=>t/n)}function Zl(e){const n=Nl(e,Ac);function t(r,o,s){return n.groups.map(({pairs:i},a)=>Fl(Ac(r[a],i,r,o,s&&r[a].map(s))))}return{...n,update:t}}function C1(e){if(e.kind==="square"){const[n,t]=e.low;if(n===-t&&e.high[0]===t&&e.high[1]===n)return 2*Math.PI/Math.abs(n)}if(e.kind==="simplex"){const{delta:n,differences:t}=e,r=n(1,0,0);if([0,1,2].every(o=>n((o+1)%3,o,o)===r&&n((o+2)%3,o,o)===-r))return 2*Math.PI/(Math.sqrt(3)*Math.abs(t[1][0][0]))}return 1/0}function L1(e){const{field:n,speed:t,rates:r,constant:o,update:s,alignFor:i,split:a,coordinates:c}=Zl(e),u=C1(e);function l(p,f,d=1/64){if(n(p).every(k=>k===0))return()=>p;const m=Ye(e,p);if(o)return k=>k<=0?p:c(s(m,Math.min(k,f)));const h=i(p,m)??(k=>k.flat());let y=!1,g;const b=fo(k=>(k.some(P=>P<0)&&(y=!0),h(r(a(k)))));function w(k,P){if(k===g)return k;const O=P/2;if(P*t<=.25){y=!1;const j=b(k,P);if(j.every((I,T)=>I===k[T])&&r(a(k)).every(I=>I.every(T=>T===0)))return g=k;if(!y&&j.every(I=>I>=0)){const I=b(b(k,O),O);if(!y&&I.every((T,D)=>T>=0&&Math.abs(T-j[D])<=2e-12*Math.max(.001,T,k[D]))){const T=I.map((D,J)=>Math.max(0,D+(D-j[J])/15));return h(a(T).map(Fl))}}if(P*t<=1e-8)return h(s(a(k),P))}return w(w(k,O),O)}const M=ia(p,Math.min(f,2*u),Math.min(d,u/256),h(m),w,k=>c(a(k)));if(f<=2*u)return M;const z=k=>{const P=Math.min(k,f);return M(P<=2*u?P:u+P%u)},_=e.kind==="square";return Dt(p.map(k=>(k-(_?.5:1/3))**2))<=(_?.25:1/6)&&(z.period=u),z}return{field:n,solve:l,speed:t}}function R1(e,n,t){const{field:r,solve:o,speed:s}=L1(e);return{field:r,...ct(n,t,i=>o(i,n),Math.max(18,9*s))}}function D1(e,{step:n,iterations:t,noise:r,randomSeed:o}){const{field:s,update:i,alignFor:a,split:c,coordinates:u}=Zl(e);function l(f){if(!r&&s(f).every(b=>b===0))return Array(t+1).fill(f);const d=Pi(o),m=r?()=>r*(d()-.5)*Math.sqrt(12):void 0;let h=Ye(e,f);const y=!r&&a(f,h);y&&(h=c(y(h)));const g=[f];for(let b=0;b<t;b++)h=i(h,n,m),y&&(h=c(y(h))),g.push(u(h));return g}const p=f=>f;return{field:s,sample:l,line:p,portrait:p}}function U1(e,n){if(!e.rest)return{rest:[],restSets:[]};if([gs,ys,bs,vs].includes(e.engine))return{rest:n.ne,restSets:n.sets};const{points:t,sets:r}=n.supportTies();return{rest:t,restSets:r}}const q1=(e,n)=>{if(e.engine===Ki)return b1(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===Ji)return d1(n,e.lambda,e.horizon,e.resolution,e.rest);const t=e.method==="flow"&&e.flow==="custom"?"Custom expressions are saved as text only. Dynamics are unavailable.":e.method==="flow"&&e.flow==="may"&&e.engine!==ns?"Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.":e.engine===uo?"Dynamics are unavailable.":"",r=a=>a;if(t)return{diagnostic:t,field:()=>[],sample:()=>[],line:r,portrait:r,rest:[],restSets:[]};if(e.engine===Hi)return Z1(n,e);const o=U1(e,n);if(e.engine===Wi)return{diagnostic:t,...o,...j1(n,e)};if(e.engine===vs)return{diagnostic:t,...o,...D1(n,e)};if(e.engine===bs)return{diagnostic:t,...o,...R1(n,e.horizon,e.resolution)};if(e.engine===ns)return{diagnostic:t,...o,...$1(n,e.horizon,e.resolution)};if(e.engine===ys)return{diagnostic:t,...o,...S1(n,e.horizon,e.resolution)};if(e.engine===gs)return{diagnostic:t,...o,...x1(n,e.horizon,e.resolution)};if(e.engine===Vi)return{diagnostic:t,...o,...g1(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...o,...r1(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...o,...e1(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...o,...c1(n.gains,e.horizon,e.resolution,e.engine===Bi)};const{low:s,high:i}=n;return{diagnostic:t,...o,field:([a,c])=>[a*(1-a)*Rn(c,s[0],i[0]),c*(1-c)*Rn(a,s[1],i[1])],...Xg(e.horizon,e.resolution,s,i,e.engine===Gi)}};function G1(){let e="",n="",t,r;return o=>{const{game:s,method:i,flow:a,expr:c,lambda:u,temp:l,horizon:p,resolution:f,rule:d,step:m,iterations:h,noise:y,randomSeed:g,rest:b}=o,w=JSON.stringify([s.kind,s.payoffs]);e!==w&&(t=Hg(s),e=w,n="");const M={engine:Yi(s,o),method:i,flow:a,expr:c,lambda:u,temp:l,horizon:p,resolution:f,rule:d,step:m,iterations:h,noise:y,randomSeed:g,rest:b},z=JSON.stringify([M,o.orbits,o.starts]);if(n!==z){const x=q1(M,t),k=o.orbits&&!x.diagnostic;r={...x,...t,active:k,seeds:o.starts,paths:k?o.starts.map(x.sample):[],track:[],at:""},n=z}const _=o.p.join(",");return r.at!==_&&(r={...r,at:_,track:r.active?r.sample(o.p):[o.p]}),r}}const B1=lg()??el(),v={...B1,...fg(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:wt,discrete:Ve,end:kt,history:zt,currentRule:J1,ink:pa,atTime:V1}=bo(v),Cl=G1();let Y=Cl(v);function Ll(){Y=Cl(v)}const en=()=>v.game.kind,Rl=()=>en()==="square",or=()=>en()==="prism",vn=()=>en()==="simplex",ho=()=>Rl()||vn(),wn=()=>xt[en()][2],Dl=()=>v.game.payoffs,K1=()=>Dl().length,Vr=e=>"("+e.map(n=>fe(n,v.precision)).join(", ")+")",W1=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[v.mode],da=()=>v.mode==="experiment"?"Animation":v[v.mode];let Fc=0;function hn(){clearTimeout(Fc),Fc=window.setTimeout(()=>cl(v),120)}window.addEventListener("pagehide",()=>cl(v));function Ul(e){const[n,t]=e.split(".");if(t===void 0)return[v,n];if(n==="style")return[v.styles[v.layer],t];if(n==="p"||n==="axes"||n==="expr")return[v[n],t];throw new Error("Unknown control "+e)}function Nn(e){const[n,t]=Ul(e);return Reflect.get(n,t)}function Pr(e,n){const[t,r]=Ul(e);e==="group"&&v.group==="custom"&&(v.customList=v.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&v.group==="custom"&&(v.starts=v.customList??[v.p.slice()]),v.group==="interior"&&(v.dz=Math.min(v.dz,.49)),v.starts=rs(v),v.highlight=0)}function Bt(e){e.style.setProperty("--amount",di(ze((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function H1({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,w,M=e){return Ce("gs-segs",Object.entries(w).map(([z,_])=>an(Ze(_,()=>M(b,typeof Nn(b)=="number"?+z:z),""),String(Nn(b))===z)))}function a(b,w,M){const z=an(Ze(b,M,"gs-switch"),w);return z.append(B("i")),z}function c(b,w,M=e){return a(w,!!Nn(b),()=>M(b,!Nn(b)))}function u(b,w=jr(b)){return a(w,wt(b),()=>n(b))}const l=(b,w)=>b?B("label","ga-field",B("span","ga-label",b),w):w;function p(b,w,M,z=e,_=""){const x=B("select","cursor-interaction");x.dataset.key=b,We(x,w||_);for(const[k,P]of Object.entries(M)){const O=B("option","",P);O.value=k,x.append(O)}return x.value=String(Nn(b)),x.onchange=()=>z(b,typeof Nn(b)=="number"?+x.value:x.value),l(w,B("span","ga-select",x,Ut("chevron")))}function f(b,w,M,z,_,x,k="any"){const P=B("input");return P.type=M,P.value=String(w),We(P,b),M==="number"?(P.min=String(_),P.max=String(x),P.step=String(k),P.required=!0):P.maxLength=80,P.onchange=()=>{if(M==="number"&&!P.checkValidity()){P.reportValidity(),P.value=String(w);return}M==="number"&&z(P.valueAsNumber)},P}function d(b,w,M,z,_="any",x=e){const k=f(w,Nn(b),"number",P=>x(b,P),M,z,_);return k.dataset.key=b,k.onchange=()=>{if(!k.checkValidity()){tt(w+" must be between "+M+" and "+z+(_===1?" in whole numbers.":".")),k.value=String(Nn(b));return}const P=k.valueAsNumber,O=()=>cs.contains(document.activeElement)?document.activeElement:null;P!==Nn(b)&&(x===e&&!["height","width"].includes(b)?(Pr(b,P),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),hn(),tt(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const j=O(),I=j?.dataset.key;j?.tagName!=="BUTTON"&&k.isConnected&&(s(),I&&He('[data-key="'+I+'"]')?.focus({preventScroll:!0}))})):x(b,P))},l(w,k)}function m(b,w,M="",z){const _=f(w,Nn(b),"text",()=>{});return _.placeholder=M,_.dataset.key=b,_.oninput=()=>{Pr(b,_.value),z?z():t(),hn()},l(w,_)}function h(b,w,M,z,_,x){const k=We(B("input"),w);return k.type="range",k.min=String(M),k.max=String(z),k.step=String(_),k.value=String(Nn(b)),Bt(k),k.dataset.key=b,k.oninput=()=>{Bt(k),x(k.valueAsNumber)},k}function y(b,w,M,z,_=1,x="",k){const P=B("output","",Nn(b)+x);P.dataset.read=b;const O=h(b,w,M,z,_,j=>{Pr(b,j),P.textContent=j+x,k?k():t(),hn()});return B("label","ga-setting",Se(B("span","ga-label",w),P),O)}function g(b,w=jr(b)){return an(Ze("",()=>n(b),"gs-action gs-plain",wt(b)?"eye":"off",(wt(b)?"Hide ":"Show ")+w.toLowerCase()),wt(b))}return{segments:i,toggle:c,layerToggle:u,label:l,dropdown:p,input:f,num:d,textField:m,range:h,slide:y,eye:g}}const Xr=e=>Object.fromEntries(e.map(n=>[n,n]));function ql(e){const n=B("i","ga-marker");return n.dataset.marker=v.styles[e].marker,n.style.color=pa(e),n}function jr(e){return Ve()&&e==="field"?v.rule==="pg"?"Projection drift":"Replicator drift":Ve()&&e==="rest"?"Fixed points":yo[e][0]}function Gl(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function Y1(e,n,t=!1){if(n.diagnostic)return n.diagnostic;const{history:r,discrete:o,show:s}=bo(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.active&&n.drawingLimited){const a=c=>n.drawingLimitedFor?.(c,r()||t)??!0;(s("trace")&&a(n.track)||!r()&&s("orbits")&&n.paths.some(a))&&i.push("Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function X1(e,n){const{discrete:t}=bo(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash equilibria are included. "+n.diagnostic:n.restIncomplete?Gl(t()):t()?"Includes Nash equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria and rest points of the selected dynamics.":"Nash equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function Bo(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function Q1(){return Y.binaryGains.map((e,n)=>{const t=wn().filter((a,c)=>n!==c),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return Bo([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function ey(){const e=Ce("ga-eq"),n=Ve()?v.rule:v.flow;function t(a,c=!1){const u=Ce("ga-block"+(c?" ga-subblock":""));for(const[l,p]of a)u.append(gi(B("i"),l+" ="),gi(B("span","ga-math"),p));e.append(u)}const r=a=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[a];function o(a,c,u){const l=a+"(1 − "+a+")",p="ℓ("+a+")";switch(n){case"rep":return l+" "+c;case"may":return l+" "+c+" / "+u;case"entropy":return l+" ["+c+" − λ "+p+"]";case"imit":return"σ("+p+" + "+c+"/T) − "+a;case"logit":return"σ("+c+"/T) − "+a;case"smith":return"(1 − "+a+") ["+c+"]₊ − "+a+" [−"+c+"]₊";case"bnn":return"(1 − "+a+")² ["+c+"]₊ − "+a+"² [−"+c+"]₊";case"projection":return"Π_{T("+a+")}("+c+" / 2)";case"pg":return"Π_{[0,1]}("+a+" + η "+c+" / 2)";case"ftrl":return p+" + η "+c;case"prox":return p+" + η "+c+"^+";default:return""}}function s(a,c,u){return[n==="pg"?a+"⁺":Ve()?"ℓ("+a+"⁺)":r(a),o(a,c,"ū"+["₁","₂","₃"][u])]}if(!or()&&!vn()){const a=Q1(),c=wn().map(u=>"Δv_"+u);t(wn().map((u,l)=>s(u,c[l],l))),t(a.map((u,l)=>[c[l],u]),!0)}else{const[a]=Y.matrices,c=vn()?we(3).map(m=>Bo(wn().map((h,y)=>[a[3*m+y],h]))):we(3).map(m=>Bo([[a[2*m+1]-a[2*m],"y"],[a[2*m],""]])),u=vn()?wn():["p","q","(1 − p − q)"],l=["₁","₂","₃"],p=u.map((m,h)=>m+"u"+l[h]).join(" + "),f=wn().slice(0,vn()?3:2).map((m,h)=>{const y=l[h],g=Ve()?m+"⁺":r(m);switch(n){case"rep":case"may":return[g,m+" (u"+y+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[g,m+" (v"+y+" − v̄)"];case"bnn":return[g,"g"+y+" − "+m+" Σⱼ gⱼ"];case"smith":return[g,"Σⱼ (mⱼ g"+y+"ⱼ − "+m+" gⱼ"+y+")"];case"projection":return[g,"[Π_{T(m)}(u)]"+y];case"pg":return[g,"[Π_Δ(m + η u)]"+y];default:return[g,"w"+y+" / Σⱼ wⱼ"+(Ve()?"":" − "+m)]}});or()&&f.push(s("y","Δv_y",1)),t(f);const d=l.map((m,h)=>["u"+m,c[h]]);if(["rep","may","bnn"].includes(n)&&d.push(["ū",p]),n==="entropy"&&d.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",p.replaceAll("u","v")]),(n==="imit"||n==="logit")&&d.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&d.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&d.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),(n==="ftrl"||n==="prox")&&d.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),Y.kind==="prism"){const[m,h,y]=Y.gains.g;d.push(["Δv_y",Bo([[m-y,"p"],[h-y,"q"],[y,""]])])}t(d,!0),(["entropy","imit","smith","projection"].includes(n)||Ve())&&e.append(Me(vn()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const i=v.game.coordinates.split(",");return e.append(Me(wn().map((a,c)=>a+" = Pr("+i[c][0].toUpperCase()+i[c].slice(1)+")").join("  ·  "))),!vn()&&["entropy","imit","ftrl","prox"].includes(n)&&e.append(Me("ℓ(t) = log(t / (1 − t))")),n==="projection"&&e.append(Me("Π projects onto the tangent cone T. A share at zero can grow but cannot decrease.")),n==="pg"&&e.append(Me(or()||vn()?"Π is Euclidean projection. Δ is the probability simplex.":"Π clips each share to [0, 1].")),n==="entropy"&&e.append(Me("Setting λ to 0 recovers the replicator dynamics.")),!vn()&&["logit","imit"].includes(n)&&e.append(Me("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(Me("[a]₊ = max(a, 0)")),e}function ny(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:a,num:c,textField:u,toggle:l,layerToggle:p}=e,{open:f,toTab:d,toggleFly:m,change:h,update:y,inspector:g,resetTime:b,repaint:w}=n;let M=en(),z=[],_="",x=null,k={adjT:6};const P=()=>x?.kind??en();let O=0,j=0;const I=()=>v.game.preset??v.game,T=new Map;function D(A=!1){A?T.clear():T.set(I(),{game:v.game,heading:v.heading,axes:v.axes,expr:v.expr,p:v.p,file:v.file}),x=null,O=0,z=[],v.customList=void 0}function J(A){if(x=null,A==="games")M=en();else{if(A==="new"){const L="Untitled "+xt[M][0],H=new Set([v.game.name,...Array.from(T.values(),V=>V.game.name)]);let C=L;for(let V=2;H.has(C);V++)C=L+" ("+V+")";x=W0(M,C)}_=(x??v.game).name,z=structuredClone((x??v.game).payoffs),j=x?0:O,k={adjT:v.game.kind==="cube"?v.game.adjT??6:6}}}const R=(A=en())=>({R:A==="square"||A==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:A==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function F(A){const L=v.mode;Z(A),d(L==="explore"?"Game":da())}function Z(A){if(A===I())return;b(),D();const L=T.get(A);v.horizon===ui(v.game.preset)&&(v.horizon=ui(typeof A=="string"?A:A.preset)),v.game=L?.game??(typeof A=="string"?fi(A):A),v.file=L?.file??Sr(v.game.name),v.axes=L?.axes??[...wn()],v.heading=L?.heading??"",v.expr=L?.expr??wn().map(()=>""),v.p=L?.p??(typeof A=="string"?et[A].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[A.kind]),Object.assign(v,{group:"sample",highlight:0,...qi(en()),eqIndex:60,view:"phase"}),v.starts=rs(v)}function ie(){const A=Ce("ga-games");for(const[C,[V,se,,pe]]of Object.entries(xt)){const $e=ke(null,"svg",{viewBox:C==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});ke($e,"path",{d:pe,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const Qe=Ze("",()=>{M=C,g()},"");Qe.append($e,B("span","",V)),be(Qe,"data-tooltip",se),A.append(an(Qe,M===C))}ne(Oe("Game type"),A,pt("New game",()=>f("new"),"edit"));const L=new Set;for(const{game:C}of T.values())!C.preset&&C.kind===M&&L.add(C);if(!v.game.preset&&en()===M&&L.add(v.game),L.size){const C=Ce("ga-list");for(const V of L){const se=Ze(V.name,()=>F(V),"");se.append(Ut(V===v.game?"check":"caret")),C.append(an(se,V===v.game))}ne(Oe("Your games"),C,Me("Save each game to reopen it in another session."))}const H=Ce("ga-list");for(const C of Object.keys(et))if(et[C].shape===M){const V=et[C],se=C===v.game.preset?v.game:T.get(C)?.game,pe=Ze((se?.name??V.name)+(se&&$r(se)?" · edited":""),()=>F(C),"");pe.append(Ut(C===v.game.preset?"check":"caret")),H.append(an(pe,C===v.game.preset))}ne(Se(Oe("Examples"),Me(xt[M][1])),H),M===en()&&ne(Ze("Edit current game",()=>f("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function Q(A){return(A<0?"−":A>0?"+":"")+Math.abs(A)}function _e(A,L){L?j=A:O=A,Cs(".ga-faces button").forEach((H,C)=>an(H,C===A));for(const H of Cs(".ga-matrices table"))H.inert=Number(H.dataset.face)!==A}function qe(A=!1){if((A?P():en())!=="cube")return null;const L=We(Ce("gs-segs ga-faces"),"Player 3 action");return be(L,"role","group"),R("cube").T.forEach((H,C)=>{L.append(an(Ze(H,()=>_e(C,A),""),C===(A?j:O)))}),L}function Le(A=-1,L=0){const H=A>=0,C=H?P():en(),V=C==="cube",se=H?z:Dl(),{payoffIndex:pe}=dt(C),{R:$e,C:Qe,T:fn}=R(C),It=V?fn[L]:"",Mn=H?"Player "+(A+1)+" payoffs":"Payoffs",In=We(B("table","gs-pay"+(H?" ga-editgrid":"")),Mn+(V?" · "+It:""));V&&(In.dataset.face=String(L),In.inert=L!==(H?j:O));const de=B("th");be(de,"aria-hidden",!0);const Kn=($n,Yt)=>{const Wn=B("th","",$n);return Wn.scope=Yt,Wn},Un=B("tbody");In.append(B("thead","",B("tr","",de,Qe.map($n=>Kn($n,"col")))),Un);for(let $n=0;$n<$e.length;$n++){const Yt=B("tr","",Kn($e[$n],"row"));for(let Wn=0;Wn<Qe.length;Wn++){const Hn=pe($n,Wn,L),Tn=B("td");if(H){const yn="Player "+(A+1)+", "+$e[$n]+", "+Qe[Wn]+(V?", "+It:""),pn=t(yn,se[A][Hn],"number",()=>{},-999,999);pn.onchange=null,pn.oninput=()=>{z[A][Hn]=pn.checkValidity()?pn.valueAsNumber:NaN},Tn.append(pn)}else if(vn())Tn.append(Q(se[0][Hn]));else if(V)Tn.className="ga-triple",Tn.append("("),se.forEach((yn,pn)=>{pn&&Tn.append(", "),Tn.append(B("span","",String(yn[Hn]).replace("-","−")))}),Tn.append(")");else{const yn=Q(se[0][Hn]),pn=Q(se[1][Hn]);Tn.append(B("b","",yn),", ",B("em","",pn)),yn.length+pn.length>8&&(Tn.style.fontSize=".86em")}Yt.append(Tn)}Un.append(Yt)}return In}function rn(A=-1){return(A>=0?P():en())!=="cube"?Le(A):Ce("ga-matrices",Le(A,0),Le(A,1))}function En(){if(x||v.game.preset!=="adjacent")return;const A=s("t",t("Parameter t",k.adjT,"number",H=>{k.adjT=H},-100,100)),L=Ze("Fill from parameter",()=>{z=structuredClone(et.adjacent.a),z[2][6]=k.adjT,g()},"ga-soft","matrix");ne(Oe("Game parameter"),dn(A,L))}function Xe(A){const L=B("i","ga-player");return L.dataset.player=String(A+1),be(L,"aria-hidden",!0),L}function ln(){const A=t("Game name",_,"text",()=>{});A.required=!0,A.oninput=()=>{_=A.value},ne(s("Game name",A),qe(!0)),En();for(let L=0;L<z.length;L++){const H=Oe(z.length===1?"Payoff matrix":"Player "+(L+1)+" payoffs");z.length!==1&&H.prepend(Xe(L)),ne(H,rn(L))}ne(dn(Ze(x?"Zero payoffs":v.game.preset?"Preset":"Revert",()=>{const L=x??(v.game.preset?fi(v.game.preset):v.game);z=structuredClone(L.payoffs),x||(_=L.name),k={adjT:6},g()}),Ze("Randomize",()=>{z=z.map(L=>L.map(()=>Math.floor(Math.random()*9)-4)),g()},"ga-soft","dice")),dn(Ze("Cancel",()=>f(x?"new":"edit")),pt(x?"Create game":"Apply",Bn)),Me("Save applies these edits and downloads the experiment as JSON."))}function Bn(){const A=_.trim()||x?.name||"";if(!Wu.safeParse(A).success)return tt("Enter a game name of 1–80 characters."),!1;if(z.flat().some(V=>!Number.isFinite(V))){tt("Complete every payoff field with a number between −999 and 999.");const V=He(".ga-editgrid input:invalid"),se=V?.closest("table");return se?.inert&&_e(Number(se.dataset.face),!0),V?.focus(),!1}const L=!!x,H=structuredClone(z),C=L||JSON.stringify(v.game.payoffs)!==JSON.stringify(H);return x&&Z(x),O=j,(L||A!==v.game.name&&[Sr(v.game.name),"gameseer",v.game.name,""].includes(v.file))&&(v.file=Sr(A)),v.game.name=A,v.game.payoffs=H,v.game.kind==="cube"&&v.game.preset==="adjacent"&&(v.game.adjT=k.adjT),C&&(v.group==="sample"&&(v.starts=rs(v)),b()),d("Game"),!0}function gn(A){b(),v.p=A.slice(),Et(),w(),hn()}function Et(){for(const H of Cs("[data-coordinate]")){const C=Number(H.dataset.coordinate),V=v.p[C];H!==document.activeElement&&H.valueAsNumber!==V&&(H.value=H.type==="number"?fe(V,5).toFixed(Math.max(2,String(fe(V,5)).split(".")[1]?.length||0)):String(V)),H.type==="range"&&Bt(H)}const A=He("[data-third]");A&&(A.textContent=String(fe(1-v.p[0]-v.p[1],4)));const L=He("[data-live-result]");L&&(L.textContent=Vr(v.p))}function dr(A=!1){const L=Ce("gs-sliders"),H=Oe("Initial point");H.prepend(B("i","gs-point")),wn().forEach((pe,$e)=>{const Qe=B("span","",pe,B("sub","","0")),fn=In=>{const de=v.p.slice();if(de[$e]=In,or()&&$e<2&&de[0]+de[1]>1&&(de[1-$e]=1-In),vn()){const Kn=($e+1)%3,Un=($e+2)%3,$n=de[Kn]+de[Un];de[Kn]=ze(fe((1-In)*($n>0?de[Kn]/$n:.5),6),0,1-In),de[Un]=Math.max(0,1-In-de[Kn])}gn(de)},It=a("p."+$e,"Initial "+pe,0,1,.001,fn),Mn=t("Initial "+pe+" value",v.p[$e].toFixed(2),"number",fn,0,1);Mn.oninput=()=>{Mn.checkValidity()&&fn(Mn.valueAsNumber)},Mn.onblur=()=>{Mn.value=String(fe(v.p[$e],5))},Mn.onchange=()=>{Mn.checkValidity()||(Mn.value=String(v.p[$e]))},It.dataset.coordinate=String($e),Mn.dataset.coordinate=String($e),L.append(Ce("gs-start",Qe,It,Mn))});const C=B("output");C.dataset.third="";const V=or()?Me(["Pr("+R().R[2]+") = 1 − p",B("sub","","0")," − q",B("sub","","0")," = ",C]):null,se=Se(H,A?We(nn("Settings",()=>d("Points"),"settings"),"Settings for initial points"):nn("Random",()=>{const pe=wn().map(()=>fe(Math.random(),2));or()&&pe[0]+pe[1]>1&&(pe[0]=fe(1-pe[0],2),pe[1]=fe(1-pe[1],2)),gn(vn()?dt(en()).safe(pe):pe)},"dice"));ne(se,L,V),Et()}const ht=()=>v.flow==="may"?Ui:Ru;function mr(){const A=vn()?null:Ce("ga-players",we(K1()).map(V=>B("span","",Xe(V),"Player "+(V+1))));ne(Se(Oe("Payoff matrix"),nn("Edit",()=>f("edit"),"edit")),Ce("ga-paywrap",qe(),rn(),A)),ne(Se(Oe("Dynamics"),We(nn("Settings",()=>d("Dynamics"),"settings"),"Settings for dynamics")),Ve()?r("rule","",Qo,h,"Learning rule"):r("flow","",ht(),h,"Dynamics")),dr(!0);const L=Ze(Y.ne.length===1&&!Y.sets.length?"Nash equilibrium":"Nash equilibria",()=>d("Analysis"),"");L.prepend(ql("ne"));const H=Y.sets.find(V=>V.region===Y.kind),C=H?H.name:Y.sets.length?Y.ne.length?Y.ne.length===1&&Y.sets.length===1&&!Y.sets[0].area?Y.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":Y.ne.length+" isolated + continuum":"Continuum":Y.ne.length===1&&ho()?vn()&&Y.ne[0].every(V=>V===1/3)?"(⅓, ⅓, ⅓)":Vr(Y.ne[0]):Y.ne.length?Y.ne.length+" shown":"None found";ne(Ce("ga-nash",L,B("span",Y.sets.length?"ga-count":"",C),o("ne"))).classList.add("ga-bottom")}function Jn(){const A=Ve(),L=!A&&v.flow==="custom";ne(Ce("ga-mode",B("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),A?r("rule","Learning rule",Qo):r("flow","Dynamics",ht())),A?ne(dn(c("step","Step size η",1e-4,2),c("iterations","Iterations",1,1e3,1)),dn(c("noise","Noise amplitude",0,10),c("randomSeed","Seed",1,9999,1))):(L&&ne(Oe("Vector field"),...wn().map((H,C)=>u("expr."+C,"V"+H,v.game.preset==="pennies"&&!$r(v.game)?C===0?"x (1−x) (4y−2)":"y (1−y) (2−4x)":"Component "+H)),Ft("Expression editor only. Inputs stay unevaluated.")),ne(v.flow==="entropy"?c("lambda","Regularization weight λ",0,100):["logit","imit"].includes(v.flow)?c("temp","Temperature T",.01,100):null,dn(c("horizon","Time horizon",.1,100),c("resolution","Samples",50,ho()?Yu:ts,1)))),L||ne(Oe(A?"Update rule":"Equations of motion"),ey()),ne(Se(nn("Calculation options",()=>d("Analysis"),"settings"),pt("Update graph",()=>{b(),y(),tt(L?"Custom field stored for this experiment.":"Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function Ht(A){return A.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(H=>H.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(H=>H.split(/[,\s]+/).map(Number))}function Vn(){dr();const A={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},L=ne(Se(Oe("Additional initial points"),o("start")),r("group","",A,h,"Initial point generator"));if(v.group==="random"&&L.append(dn(c("number","Count",1,40,1),c("seed","Seed",1,9999,1)),nn("Resample",()=>h("seed",v.seed%9999+1),"dice")),["grid","interior"].includes(v.group)){const C=v.group==="interior",V=wn().slice(0,vn()?2:3).map((se,pe)=>c((C?["ix","iy","dz"]:["dx","dy","dz"])[pe],"d"+se,.025,C?.49:1));L.append(dn(...V.slice(0,2))),V.length>2&&L.append(dn(...V.slice(2))),C&&L.append(Me("Half-step offsets · spacing 2d"))}if(v.group==="custom"){const C=We(B("textarea"),"Custom initial points");C.rows=3,C.maxLength=4e3,C.value=v.starts.map(V=>V.join(", ")).join(`
`),L.append(Me("One point per line · "+wn().join(", ")),C,dn(Ze("Add current",()=>{C.value+=(C.value.trim()?`
`:"")+v.p.join(", ")}),pt("Apply list",()=>{const V=Ht(C.value);if(V.length>40||!V.every(dt(en()).validPoint))return tt("Use up to 40 valid points in "+wn().length+" coordinates"+(or()?" with p + q ≤ 1.":vn()?" with p + q + r = 1.":"."));v.starts=V,v.highlight=0,y()})))}const H=Math.min(Y.seeds.length,48);if(H){v.highlight=ze(v.highlight,0,H-1);const C=Object.fromEntries(Y.seeds.slice(0,H).map((V,se)=>[se,se+1+"   "+Vr(V)]));ne(Se(Oe("Highlight a point"),Me(H+(Y.seeds.length>48?" sampled":" points"))),dn(r("highlight","",C,(V,se)=>{v.highlight=Number(se),gn(Y.seeds[v.highlight]),g()},"Point index"),Ze("Use point",()=>{gn(Y.seeds[v.highlight]),g()})),v.group!=="custom"?nn("Edit as a list",()=>{v.group="custom",v.starts=Y.seeds.slice(0,40),v.highlight=0,y()},"edit"):null,Y.seeds.length>40?Me("Up to 48 comparison orbits and 40 editable points."):null)}ne(Se(nn("Orbit settings",()=>d("Dynamics"),"settings"),nn("Show layers",()=>m("layers"),"layers"))).classList.add("ga-bottom")}function hr(A){if(!A.length)return Me("No points found.");const L=Ce("ga-coords"),H=C=>Ze(Vr(C),()=>gn(C),"ga-soft","target","Use as initial point");if(L.append(...A.slice(0,12).map(H)),A.length>12){const C=Ze("Show "+(A.length-12)+" more",()=>{const V=A.slice(12).map(H);C.replaceWith(...V),V[0].focus()});L.append(C)}return L}function gr(A,L=!1){const H=L&&Ve(),C=rl(A.name,H);if(A.region===Y.kind)return Ce("ga-point-set",Se(B("h3","",C),Me(A.formula)));let V=v.eqIndex,se=V;const pe=()=>A.at(V/100,A.area?se/100:void 0),$e=a("eqIndex",A.area?C+" first coordinate":H?"Point on fixed set":L?"Point on rest segment":"Point on equilibrium curve",0,100,1,fn=>{V=fn,v.eqIndex=fn,gn(pe())}),Qe=A.area?a("eqIndex",C+" second coordinate",0,100,1,fn=>{se=fn,gn(pe())}):null;return Ce("ga-point-set",Se(B("h3","",C),Me(A.formula)),...(A.equations??[]).map(fn=>Ce("ga-formula",fn)),$e,Qe)}function yr(){ne(Oe("Calculate"),Ce("ga-border",l("orbits","Orbits"),p("field"),l("rest",Ve()?"Deterministic fixed points":"Rest points")),l("live","Live coordinates")),ne(Se(Oe("Nash equilibria"),o("ne")),Y.ne.length||!Y.sets.length?hr(Y.ne):null,...Y.sets.map(L=>gr(L))),v.rest&&ne(Se(Oe(jr("rest")),o("rest")),Y.restIncomplete?Ft(Gl(Ve())):null,Y.diagnostic?Me("Unavailable for this choice of dynamics."):Y.rest.length||!Y.restSets.length&&!Y.restIncomplete?hr(Y.rest):null,...Y.restSets.map(L=>Y.sets.includes(L)?L.region===Y.kind?Me(Ve()?"Every point is fixed.":"Every point is at rest."):Me("Includes the "+L.name+" · "+L.formula):gr(L,!0))),Y.sets.some(L=>L.region===Y.kind)&&dr();const A=B("output","",Vr(v.p));A.dataset.liveResult="",ne(Ce("ga-line ga-numbers","Initial point",A,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),nn("View data",()=>{v.exportTab="Data",f("export")},"export")).classList.add("ga-bottom")}return{startEditor:J,editorKind:P,applyEditor:Bn,leaveGame:D,shapeChoice:ie,payoffEditor:ln,gamePage:mr,dynamicsPage:Jn,pointsPage:Vn,analysisPage:yr,movePoint:gn}}function ty(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:a}=n,{segments:c,toggle:u,layerToggle:l,label:p,dropdown:f,input:d,num:m,textField:h,slide:y,eye:g}=e;function b(){const _=Ce("ga-layout"),x=v.width/v.height,k=()=>v.width>=v.height?fe(v.width/v.height,2)+" ∶ 1":"1 ∶ "+fe(v.height/v.width,2),P=u("locked","Lock aspect ratio"),O=B("output","",k());P.classList.add("ga-locked"),We(P,"Lock aspect ratio"),P.insertBefore(O,P.lastChild);const j=co[v.format],I=j[1]===v.width&&j[2]===v.height?v.format:"custom";for(const[J,[R,F,Z]]of Object.entries(co)){const ie=Ze("",()=>{if(J!=="custom"){const Q=v.locked?fe(F/x,3):Z;if(Q<30||Q>500)return tt("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");v.width=F,v.height=Q}v.format=J,i()},"");ie.dataset.layout=J,ie.append(B("i"),B("span","",R,B("small","",J==="custom"?"Set size":F+" × "+Z))),_.append(an(ie,J===I))}const T=d("Width (mm)",v.width,"number",()=>{},30,500),D=d("Height (mm)",v.height,"number",()=>{},30,500);for(const J of[T,D])J.oninput=()=>{if(!J.checkValidity())return;const R=J===T?J.valueAsNumber:v.locked?fe(J.valueAsNumber*x,3):v.width,F=J===D?J.valueAsNumber:v.locked?fe(J.valueAsNumber/x,3):v.height;if(Math.min(R,F)<30||Math.max(R,F)>500)return tt("Both dimensions must be between 30 and 500 mm.");tt(),v.width=R,v.height=F,v.format="custom";for(const Z of _.querySelectorAll("button"))an(Z,Z.dataset.layout===v.format);T!==J&&T.valueAsNumber!==R&&(T.value=String(R)),D!==J&&D.valueAsNumber!==F&&(D.value=String(F)),O.textContent=k(),hn()},J.onchange=()=>{const R=J===T?v.width:v.height;J.valueAsNumber!==R&&(J.value=String(R),tt("Both dimensions must be between 30 and 500 mm."))};ne(Oe("Canvas size"),_,dn(p("Width (mm)",T),p("Height (mm)",D)),P,y("padding","Margins",0,18,1,"%")),ne(Oe("Appearance"),f("background","",Xr(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),nn("Use figure defaults",()=>{Object.assign(v,Qu(v.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),ne(Se(nn("Plot layers",()=>o("layers"),"layers"),pt("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function w(){const _=u("labels","Show title");ne(Oe("Plot text"),h("heading","Title","Untitled plot",()=>{v.heading.trim()&&(v.labels=!0,an(_,!0)),a()}),Me("Use _ for subscripts and ^ for superscripts, as in x_0 or p^{12}."),_),zt()?ne(u("axisLabels","Axis labels"),dn(h("timeAxis","X axis",Ve()?"Iteration":"Time"),h("probAxis","Y axis","Probability")),u("ticks","Tick labels"),m("ytick","Grid spacing y",.05,1)):Rl()?ne(u("axisLabels","Axis labels"),dn(h("axes.0","X axis","x"),h("axes.1","Y axis","y")),u("ticks","Tick labels"),dn(m("xtick","Grid spacing x",.05,1),m("ytick","Grid spacing y",.05,1))):ne(m("xtick","Grid spacing",.05,1),Oe("Strategy history"),Me("Variable names"),dn(...wn().map((x,k)=>h("axes."+k,x,x)))),zt()||ne(l("payoffLabels")),ne(y("points","Type size",8,20,.5," pt"))}function M(){const _=v.layer,x=v.styles[_],k=["ne","rest","start","tracker"].includes(_),P=["payoffLabels","weight"].includes(_),O=Object.fromEntries(Object.keys(yo).map(R=>[R,jr(R)])),j=Y.diagnostic&&["trace","orbits","field","rest","tracker"].includes(_)?"Unavailable for this choice of dynamics.":!v.orbits&&["orbits","trace","tracker"].includes(_)||!v.rest&&_==="rest"?"Calculation disabled in Plot → Data":"";ne(Se(Oe("Plot element"),g(_,O[_])),f("layer","",O,s,"Plot element"),j?Me(j):_==="tracker"&&wt(_)?Me("The marker shows the current position."):null,_==="trace"&&!zt()?u("style.initial","Show initial point"):null);const I=Ce("gs-palette"),T=["nbRed","nbGreen","nbBlue","purple","black","custom"];T.includes(x.ink)||T.unshift(x.ink);for(const R of T){const F=Ze("",()=>{v.mono=!1,x.scheme="Flat",s("style.ink",R)},"","check",li[R]);F.dataset.paint=R,F.style.setProperty("--sw",R==="custom"?x.custom:Te(R)),I.append(an(F,R===x.ink))}let D=null;if(x.ink==="custom"){const R=We(B("input","cursor-interaction"),"Custom color");R.type="color",R.value=x.custom;const F=We(B("input"),"Hex color");F.type="text",F.maxLength=7,F.value=x.custom.toUpperCase(),F.spellcheck=!1;const Z=I.lastElementChild,ie=Q=>{x.custom=Q,v.mono=!1,x.scheme="Flat",Z.style.setProperty("--sw",Q),a(),hn()};R.oninput=()=>{F.value=R.value.toUpperCase(),ie(R.value)},F.oninput=()=>{const Q="#"+F.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(Q)&&(R.value=Q,ie(Q))},F.onblur=()=>{F.value=x.custom.toUpperCase()},D=Ce("ga-line ga-swatch-row",Me("Custom"),R,F)}const J=_==="response";ne(Se(Oe(P?"Text color":"Color"),Me(v.mono?"Monochrome":x.scheme==="Flat"?li[x.ink]:x.scheme+" · time")),I,D,["trace","orbits"].includes(_)?c("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),J?y("style.size","Head size",5,26,1," pt"):y("style.size",k?"Marker size":P?"Text size":"Line weight",k?1:P?9:.25,k?13:P?20:5,k||P?.5:.25," pt"),k?f("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):P||J?null:c("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),ne(u("mono","Monochrome"),Se(nn("Restore style",()=>{Object.assign(v.styles[_],Uu()[_],{show:wt(_)}),i()},"rewind"),nn("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function z(){ne(Se(Oe("Orbit arrows"),nn("Line styles",()=>{v.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),ne(Se(Oe(jr("field")),g("field")),c("origin",{grid:"Uniform grid",seeds:"Initial points"}),v.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const _=ne(Se(Oe("Preference arrows"),g("response"))),x=We(B("input"),"Preference arrow size"),k=B("output","",v.styles.response.size+" pt");x.type="range",x.min="5",x.max="26",x.value=String(v.styles.response.size),Bt(x),x.oninput=()=>{v.styles.response.size=x.valueAsNumber,k.textContent=x.value+" pt",Bt(x),a(),hn()},_.append(B("label","ga-setting",Se(B("span","ga-label","Head size"),k),x),Se("Payoff differences",g("weight"))),vn()&&_.append(Me("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:w,stylePage:M,arrowsPage:z}}let xe="",cn="",it=!1,xo=!1,Dn=!1,to=0,ro=0,kn=null,Ee=null,Qr=0,Qs=0,Zt=null,ft=null;const ma=H1({change:sr,layerSwitch:ga,repaint:pr,resetTime:Ms,transport:Ss,inspector:mt}),{segments:Zo,toggle:Mi,dropdown:rr,input:ry,num:oy,textField:sy,range:iy,slide:ay}=ma,Bl={update:Ot,inspector:mt,repaint:pr,resetTime:Ms,change:sr,open:Rt,toTab:Lt,toggleFly:Ar},{startEditor:cy,applyEditor:uy,editorKind:ly,leaveGame:Jl,shapeChoice:fy,payoffEditor:Zc,gamePage:py,dynamicsPage:dy,pointsPage:my,analysisPage:hy,movePoint:Cc}=ny(ma,Bl),{layoutPage:gy,labelsPage:yy,stylePage:by,arrowsPage:vy}=ty(ma,Bl),Jo=He("#experiment-file"),Lc=He("#file-error");function go(e){Lc.hidden=!e,Lc.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const oo=()=>v.file.trim()||Sr(v.game.name);function Vl(){if(!((xe==="edit"||xe==="new")&&!uy()))try{Dn&&(ut(),Pt()),hn(),ul(Xi(v),oo()+".json","application/json"),go()}catch(e){go(e)}}Jo.onchange=async()=>{const e=Jo.files?.[0];if(!e)return;Jo.value="";let n;try{n=await pg(e)}catch(t){go(t);return}ut(),go(),ft=null,kn=null,Jl(),Object.assign(v,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),Lt(da())};function ha(){Ee=kg(v,Y,{panel:xe,focus:it,movieMode:fr,activeEdit:_r,editCaption:wy})}let _r=null;function wy(e,n,t,r,o){if(_r&&_r.blur(),t?.isConnected||(t=Co.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=We(B("input"),n);s.type="text",s.maxLength=80,s.value=String(Nn(e)),s.dataset.plotKey=e,ye.querySelector('[data-label="'+e+'"]')?.remove();const i=ar.clientWidth,a=ar.clientHeight,c=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=c+"px",s.style.left=ze(r-c/2,8,i-c-8)+"px",s.style.top=ze(o-17,4,a-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(_r===s){if(_r=null,!u){const l=s.value.trim();Pr(e,l);const p=cs.querySelector('input[data-key="'+e+'"]');p&&(p.value=String(Nn(e))),hn()}ha(),Pt()}},_r=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function Ms(){ut(),v.time=0}function sr(e,n){Pr(e,n),["flow","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&Ms(),e==="layer"&&zt()&&!["trace","tracker","border","grid"].includes(String(n))&&(v.view="phase"),Ot()}function Lt(e){xe="",cn="",it=!1,xo=!1,e==="Animation"?v.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(v.mode="figure",v.figure=e):(v.mode="explore",v.explore=e),Ot()}function Rt(e){xe=xe===e?"":e,cn="",it=!1,xo=!1,(xe==="games"||xe==="edit"||xe==="new")&&cy(xe),xe==="export"&&(ut(),Tr()&&Ee&&(ft={W:Ee.W,H:Ee.H,key:Kl(),scene:qc(v)})),Ot()}function ga(e){v.styles[e].show=!wt(e),Ot()}const Tr=()=>xe==="export"&&v.exportTab==="Plot",ir=()=>v.outputLayout==="view",as=()=>ir()?v.imageType:v.filetype,ky=()=>oo()+"."+as().toLowerCase(),Kl=()=>JSON.stringify([v.game,v.view,v.p,v.time,v.theta,v.phi,v.scale,v.depthCue,v.styles]);function Wl(){const e=++Qs;if(cancelAnimationFrame(Qr),Qr=0,Zt&&(Zt.preview.remove(),URL.revokeObjectURL(Zt.url),Zt=null),!Tr()){ft=null;return}ft&&(Dn||Kl()!==ft.key)&&(ft=null);const n=He("[data-image-action]"),t=He("[data-image-status]"),r=He("[data-image-size]"),o=He("[data-image-bytes]"),s=ft??Ee;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=lf(v,s);if(r.textContent=i.label,Dn||kn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",Qr=requestAnimationFrame(async()=>{Qr=0;try{const a=as();if(a==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const c=ir()&&ft?ft.scene:qc(v),u=await ff(c,i,a);if(e!==Qs||!Tr()){URL.revokeObjectURL(u.url);return}ar.append(u.preview),Zt=u,n.disabled=!1,o.textContent=u.bytes<1e6?fe(u.bytes/1e3,1)+" KB":fe(u.bytes/1e6,2)+" MB",t.textContent=""}catch(a){e===Qs&&(t.textContent=a instanceof pf?a.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function xy(){if(!Zt)return;const e=B("a");e.href=Zt.url,e.download=ky(),e.click()}function _y(){const e=v.exportTab==="Data",n=v.exportTab==="Movie",t=n?"mov":e?v.data==="Trajectory"?"csv":"json":as().toLowerCase(),r=B("span","ga-minor",oo()+"."+t);if(!e&&!n&&ne(Oe("Source"),Zo("outputLayout",{view:"Current view",paper:"Print layout"})),ne(sy("file","File name",Sr(v.game.name),()=>{r.textContent=oo()+"."+t;const s=us.querySelector("textarea");e&&s&&(s.value=Do(v,Y))})),e){const s=We(B("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=Do(v,Y),ne(rr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),Se(Oe("Data preview"),nn("Select all",()=>{s.focus(),s.select()})),s,r);const i=v.data==="Experiment"?pt("Save experiment",Vl,"save"):pt("Download "+t.toUpperCase(),()=>ul(Do(v,Y),oo()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=v.data==="Trajectory"&&!Y.active,ne(i,Ft(X1(v,Y)));return}if(n)ne(rr("movie","QuickTime codec",Xr(["H.264","ProRes 422"])),dn(oy("seconds","Duration (s)",1,120,1),rr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),rr("trail","Other orbits",Xr(["Full orbit","Reveal over time"])));else{const s=as(),i=s==="PNG"?ir()?Zo("multiplier",{1:"1×",2:"2×",4:"4×"}):rr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;ne(Oe("Format"),ir()?Zo("imageType",Xr(["PNG","SVG"])):Zo("filetype",Xr(["PDF","SVG","PNG"])),i,s==="PDF"?Ft("Vector artwork with embedded fonts."):null);const a=B("output","ga-export-size"),c=Ft("Preparing image…"),u=We(B("output","ga-minor"),"File size");u.dataset.imageBytes="",a.dataset.imageSize="",c.dataset.imageStatus="",be(c,"role","status");const l=pt("Download "+s,xy,"export");l.dataset.imageAction="",l.disabled=!0,ne(Se(Oe(ir()?"Current view":"Print layout"),a),Se(u,Me(v.background)));const p=fl(v).points;ne(l,c,!ir()&&p<v.points?Ft("Base type reduced to "+fe(p,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=v.width+" × "+fe(v.height,2)+" mm";ne(Se(Oe("Output preview"),nn("Layout",()=>Lt("Layout"),"photo")),Ce("ga-values",Se("Size",B("output","",o)),Se("Background",B("output","",v.background)),Se("Color",B("output","",v.mono?"Monochrome":"Full color")),Se("Frames",B("output","",v.seconds*v.fps))),r),ne(pt(Dn?"Pause preview":"Play preview",()=>{Yl(),mt()},Dn?"pause":"play"),Ft("Movie preview only.")).classList.add("ga-bottom")}function zy(){ne(Oe("Playback"),rr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),Mi("loop","Loop playback"),Mi("live","Live coordinates")),ne(Oe("Game and data"),Ze("Choose a game",()=>Rt("games"),"ga-soft","book"),Ze("Inspect data",()=>{v.exportTab="Data",Rt("export")},"ga-soft","matrix"))}function My(){ne(Ft("Clear edited games, points and formatting?"),dn(Ze("Cancel",()=>{xo=!1,mt()}),pt("Reset all",()=>{ut(),Jl(!0),Object.assign(v,el(),Uo,{highlight:0,exportTab:"Plot",data:"Experiment"}),Lt("Game")})))}function Sy(){const e=xe==="new"?ly():en(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=xt[e][0].split(" "),r=df(n);r.append(B("span",""," "+t));const o=Se(r),s=!xe&&v.mode==="explore";xe?o.append(nn("Back",()=>Rt(xe),"back")):(s&&o.append(nn("Reset",()=>{xo=!0,mt(),us.scrollTop=0},"rewind")),(s||v.mode==="figure")&&o.append(nn("Games",()=>Rt("games"),"book")));const i=xe==="new"?"New game":v.game.name+($r(v.game)?" *":""),a=s?Ze(i,()=>Rt("games"),"ga-name"):B("span","ga-name",i);if(s&&a.append(Ut("chevron")),Po.replaceChildren(o,B("h1","ga-game-title",a)),xe==="edit"&&Po.append(Me("Edit payoffs")),!xe&&!s&&Po.append(Me(J1())),!xe&&v.mode==="figure"&&!ho()&&!zt()){const c=rr("depthCue","Depth cue",qu,(u,l)=>{Pr(u,l),pr(),hn()});c.classList.add("ga-depth"),Po.append(c)}cs.classList.toggle("ga-sym",e==="simplex")}function mt(){us.replaceChildren(),Ls.replaceChildren(),tt();const e=v.mode==="figure",n=v.mode==="experiment";cs.setAttribute("aria-label",xe||W1()+" settings"),Sy();const t=xe==="export"?["Plot","Data","Movie"]:xe||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];Ls.hidden=!t.length;const r=xe==="export"?v.exportTab:da();for(const s of t){const i=s==="Analysis"?"Data":s,a=()=>xe==="export"?sr("exportTab",s):Lt(s);Ls.append(an(Ze(i,a,""),r===s))}const o=xe?{games:fy,edit:Zc,new:Zc,export:_y}[xe]:{Game:py,Animation:zy,Dynamics:dy,Points:my,Analysis:hy,Layout:gy,Labels:yy,Style:by,Arrows:vy}[r];xo?My():o()}function Ar(e){cn=cn===e?"":e,ya()}function Rc(e,n,t){let r=v[e];const o=c=>{c!==v[e]&&(v[e]=c,va(),pr(),hn())},s=ry(n+" in degrees",v[e],"number",o,0,t);s.dataset.angle=e,s.inputMode="decimal";const i=B("span","ga-angle-error","Use 0° to "+t+"°.");be(i,"role","alert"),i.hidden=!0,s.onfocus=()=>{r=v[e],s.select()},s.oninput=()=>{i.hidden=s.validity.valid,s.validity.valid&&o(s.valueAsNumber)},s.onchange=()=>{s.validity.valid&&o(s.valueAsNumber)},s.onblur=()=>{s.validity.valid||(s.value=String(r),o(r)),i.hidden=!0},s.onkeydown=c=>{if(!(c.key!=="Enter"&&c.key!=="Escape")){if(c.preventDefault(),c.stopPropagation(),c.key==="Escape")s.value=String(r),o(r);else if(!s.validity.valid){i.hidden=!1;return}s.blur()}};const a=iy(e,n,0,t,"any",c=>{a.value=String(Math.round(c)),Bt(a),o(a.valueAsNumber)});return a.onkeydown=c=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[c.key];u&&(c.preventDefault(),o(ze(fe(v[e]+u*(c.shiftKey?10:1),12),0,t)))},Ce("ga-setting",Se(B("span","ga-label",n),B("label","ga-degrees",s,"°")),i,a)}function ya(){const e=cn==="camera";lt.hidden=!cn;for(const t of["layers","camera"])be(sn(t),"aria-expanded",cn===t);if(lt.replaceChildren(),!cn)return;if(lt.classList.toggle("ga-camera",e),lt.append(Se(Oe(e?"Projection":"Layers"),Ze("",()=>Ar(cn),"gs-action gs-plain","close","Close"))),e){lt.append(Me(xt[en()][1]),Rc("theta","θ · Polar angle",180),Rc("phi","φ · Azimuthal angle",360),ay("scale","Zoom",.6,1.4,.05,"×"),Mi("signpost","Show signpost")),lt.append(Ze("Reset view",()=>{Object.assign(v,qi(en())),Ot()},"ga-soft","rewind"));return}const n=zt()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","field","start","tracker"],["ne","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=Ce("gs-layers");for(const o of t){const s=wt(o),[,i]=yo[o],a=an(Ze(zt()&&o==="trace"?"Strategies":jr(o),()=>ga(o),""),s),c=B("span","gs-sign");o==="ne"||o==="rest"?c.append(ql(o)):(c.style.color=o==="grid"&&v.styles.grid.ink==="mesh"?"var(--quiet)":pa(o),c.append(Ut(i))),a.prepend(c),a.append(Ut(s?"eye":"off")),a.dataset.layer=o,r.append(a)}lt.append(r)}}function fr(){return xe==="export"&&v.exportTab==="Movie"}function Ss(){const e=sn("play");e.replaceChildren(Ut(Dn?"pause":"play")),We(e,Dn?"Pause trajectory":"Play trajectory");const n=sn("speed");n.textContent=v.speed+"×",We(n,"Playback speed, "+v.speed+"×"),an(sn("loop"),v.loop);const t=He('[data-var="time"]');t.max=String(kt()),t.step=Ve()?"1":".01",He(".gs-end").textContent=String(kt()),He(".gs-time i").textContent=Ve()?"n":"t";for(const r of[e,sn("rewind"),t,sn("speed"),sn("loop")])r.disabled=!Y.active}function Pt(){const e=Ve()?Math.round(v.time):v.time,n=He('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),Bt(n),He('[data-read="time"]').textContent=Ve()?String(e):e.toFixed(2),Ee?.playMarker(),xe==="export"&&v.exportTab==="Data"&&v.data==="Experiment"&&!Dn&&!kn){const r=us.querySelector("textarea");r&&(r.value=Do(v,Y))}(Tr()||Qr||Zt||ft)&&Wl();const t=He(".ga-live");if(!t.hidden){const r=V1(Y);t.replaceChildren(...wn().map((o,s)=>gi(B("span"),(v.axes[s]||o)+" = "+r[s].toFixed(v.precision))))}}function ut(){Ve()&&(v.time=Math.round(v.time)),Dn=!1,to=0,ro&&cancelAnimationFrame(ro),ro=0,Ss()}function Hl(e){if(!Dn)return;const n=to?Math.min(.1,(e-to)/1e3):0;to=e;const t=fr()?kt()/v.seconds:v.speed*(Ve()?6:1);v.time+=n*t,v.time>=kt()&&(v.loop?v.time%=kt():(v.time=kt(),ut(),hn(),fr()&&mt())),Pt(),Dn&&(ro=requestAnimationFrame(Hl))}function Yl(){Y.active&&(Dn?ut():(v.time>=kt()&&(v.time=0),Dn=!0,to=0,ro=requestAnimationFrame(Hl)),Ss(),Pt(),hn())}function pr(){Ll(),Oi.style.setProperty("--trace",pa("trace"));const e=fr()||Tr()&&!ir();He(".gs-main").classList.toggle("ga-paper-grid",e),ar.style.setProperty("--ratio",String(v.width/v.height)),ar.classList.toggle("ga-flat",v.background==="Ivory"),ar.classList.toggle("ga-transparent",v.background==="Transparent");const n=He(".ga-warning");n.textContent=Y1(v,Y,fr()),n.hidden=!n.textContent,He(".ga-live").hidden=!v.live||!Y.active,ha(),Pt()}function Ot(e=!0){v.time=ze(v.time,0,kt()),Ve()&&(v.time=Math.round(v.time)),ho()||(v.resolution=Math.min(ts,v.resolution)),ho()||zt()?(sn("camera").hidden=!0,cn==="camera"&&(cn="")):sn("camera").hidden=!1,Oi.classList.toggle("is-focus",it);const n=xe==="export"?"export":v.mode;for(const t of["explore","experiment","figure","export"])an(sn(t),n===t);for(const t of["phase","history"])an(sn(t),v.view===t);an(sn("grid"),wt("grid")),an(sn("focus"),it),sn("focus").replaceChildren(Ut(it?"contract":"focus")),We(sn("focus"),it?"Show inspector":"Focus on plot"),sn("focus").dataset.tooltip=sn("focus").getAttribute("aria-label"),Ll(),Y.active||ut(),mt(),ya(),Ss(),pr(),e&&hn()}const Py={save:Vl,load:()=>Jo.click(),explore:()=>Lt(v.explore),experiment:()=>Lt("Animation"),figure:()=>Lt(v.figure),export:()=>{xe!=="export"&&(v.exportTab="Plot"),Rt("export")},phase:()=>{cn="",sr("view","phase")},history:()=>{cn="",sr("view","history")},layers:()=>Ar("layers"),camera:()=>Ar("camera"),grid:()=>ga("grid"),focus:()=>{it=!it,cn="",Ot()},play:Yl,rewind:()=>{Ms(),Pt(),fr()&&mt(),hn()},loop:()=>sr("loop",!v.loop),speed:()=>{const e=[.25,.5,1,2,4,8];sr("speed",e[(e.indexOf(v.speed)+1)%e.length])}};for(const[e,n]of Object.entries(Py)){const t=sn(e);t.classList.add("cursor-interaction"),t.onclick=n}const Dc=He('[data-var="time"]');Dc.oninput=()=>{ut(),v.time=Dc.valueAsNumber,Pt(),fr()&&mt(),hn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(cn){const n=cn;Ar(n),sn(n).focus()}else it?(it=!1,Ot()):xe&&Rt(xe)});cf.addEventListener("pointerdown",e=>{cn&&e.target instanceof Element&&!lt.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(cn="",ya())});function ba(e){if(e.currentTarget===Pn)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(ye.getScreenCTM().inverse());return[n.x,n.y]}function Xl(e){if(!kn||!Ee||kn.id!==e.pointerId||kn.source!==e.currentTarget)return;const[n,t]=ba(e);if(zt())v.time=ze((n-Ee.left)/Ee.span)*kt(),Ve()&&(v.time=Math.round(v.time)),Pt();else if(Ee.triangle){const r=dt(en()).safe(Ee.fromTriangle(n,t));Cc(r)}else if(Ee.planar)Cc([fe(ze((n-Ee.left)/Ee.span),3),fe(ze(1-(t-Ee.yt)/Ee.rise),3)]);else{const[r,o]=kn.rotate(n-kn.x,t-kn.y);v.theta=fe(r,3),v.phi=fe(o,3),pr(),va()}}ye.addEventListener("pointerdown",e=>{if(e.button!==0||!Ee||kn)return;const[n,t]=ba(e);Ee.planar&&(n<Ee.left-6||n>Ee.left+Ee.span+6||t<Ee.yt-6||t>Ee.yt+Ee.rise+6)||Ee.triangle&&Ee.fromTriangle(n,t).some(r=>r<-.03)||(ye.setPointerCapture(e.pointerId),e.preventDefault(),ut(),kn={x:n,y:t,id:e.pointerId,source:ye,rotate:Ee.planar?null:dg(Ee.cameraFrame,n,t)},Ee.planar&&Xl(e))});let Si=!1;function va(){if(cn==="camera")for(const e of["theta","phi"]){const n=lt.querySelector('[data-key="'+e+'"]'),t=lt.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(v[e]),Bt(n)),t&&t.valueAsNumber!==v[e]&&(t.value=String(v[e]))}}Pn.addEventListener("pointerdown",e=>{if(e.button!==0||!e.isPrimary||kn||!Ee?.cameraFrame)return;const[n,t]=ba(e),{theta:r,phi:o}=v;Si=!1,Pn.setPointerCapture(e.pointerId),e.preventDefault(),ut(),kn={x:n,y:t,source:Pn,id:e.pointerId,rotate:(s,i)=>(Math.hypot(s,i)>2&&(Si=!0),[ze(r-.9*i,0,180),Qi(o-.9*s)])}});Pn.onclick=e=>{(!e.detail||!Si)&&Ar("camera")};Pn.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key];if(!n)return;e.preventDefault();const t=e.shiftKey?10:1;n[0]&&(v.phi=fe(Qi(v.phi-n[0]*t),12)),n[1]&&(v.theta=ze(fe(v.theta+n[1]*t,12),0,180)),pr(),va(),hn()};for(const e of[ye,Pn]){e.addEventListener("pointermove",n=>{n instanceof PointerEvent&&Xl(n)});for(const n of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(n,t=>{!(t instanceof PointerEvent)||!kn||kn.id!==t.pointerId||kn.source!==e||(kn=null,xe==="export"&&(mt(),Tr()&&Wl()),hn())})}Oi.style.setProperty("--accent",Du);try{await uf()}catch{go(new Error("Could not load Gentium. The plot is using a fallback font."))}Ot(!1);let Uc=0;new ResizeObserver(()=>{cancelAnimationFrame(Uc),Uc=requestAnimationFrame(()=>{const{width:e,height:n}=ye.getBoundingClientRect();e===Ee?.W&&n===Ee.H||(ha(),Pt())})}).observe(ar);
