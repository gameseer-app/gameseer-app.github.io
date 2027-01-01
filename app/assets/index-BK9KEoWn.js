import{s as xe,n as mf,a as Ut,c as Ce,r as fe,g as ji,b as we,x as fn,e as B,d as _e,f as Sn,h as ve,$ as Ye,i as He,j as qo,k as Fe,l as vt,p as Ua,m as hf,o as on,q as Me,t as Bn,u as qt,v as Ze,w as ps,y as Oe,z as ne,A as Pe,B as Zt,C as We,D as ln,E as dt,F as Ds,G as rn,H as Ti,I as gf,J as lt,K as yf,L as ir,M as ds,N as Us,O as Kc,P as bf,Q as vf,R as wf,S as kf,T as No}from"./figures-BtUWs031.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function si(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function qa(e,n="|"){return e.map(t=>Qc(t)).join(n)}function ii(e,n){return typeof n=="bigint"?n.toString():n}class xf{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function ms(e){return new xf(e)}function _f(e){return e==null}function Ai(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function zf(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function Vt(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function Fi(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function St(e){return Fi(e._zod.def)??e._zod.def.shape}function Wc(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return Vt(this,n,r),r},enumerable:!0,configurable:!0})}function Hc(e,n,t){n in e?Vt(e,n,t):e[n]=t}function lr(e,n,t,r){const o=St(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?Wc(e,s,()=>{const a=n._zod.def.shape[s];return r?r(a,s):a}):Hc(e,s,r?r(i.value,s):i.value))}}function Mf(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?Wc(e,t,()=>n[t]):Hc(e,t,r.value))}}function Rn(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function Sf(e){return JSON.stringify(e)}function Pf(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Yc="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function co(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const Of=ms(()=>{if(ct.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function uo(e){if(co(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(co(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Xc(e){return uo(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const Ef=new Set(["string","number","symbol"]);function Ir(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Kt(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function X(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function Qc(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function If(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const eu={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},$f={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function Nf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return lr(s,e,hs(e,n)),Kt(e,Rn(t,{shape:s,checks:[]}))}function hs(e,n){const t=St(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function jf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(hs(e,n)),i={};return lr(i,e,Reflect.ownKeys(St(e)).filter(a=>!s.has(a))),Kt(e,Rn(t,{shape:i,checks:[]}))}function Tf(e,n){if(!uo(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=St(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Kt(e,Rn(e._zod.def,{shape:nu(e,n)}))}function nu(e,n){const t={};return lr(t,e,Reflect.ownKeys(St(e))),Mf(t,n),t}function Af(e,n){if(!uo(n))throw new Error("Invalid input to safeExtend: expected a plain object");return Kt(e,Rn(e._zod.def,{shape:nu(e,n)}))}function Ff(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};lr(t,e,Reflect.ownKeys(St(e))),lr(t,n,Reflect.ownKeys(St(n)));const r=Rn(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return Kt(e,r)}function Ga(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const a=t?new Set(hs(n,t)):void 0,c={};return lr(c,n,Reflect.ownKeys(St(n)),e&&((u,l)=>a&&!a.has(l)?u:new e({type:"optional",innerType:u}))),Kt(n,Rn(n._zod.def,{shape:c,checks:[]}))}function Zf(e,n,t){const r=t?new Set(hs(n,t)):void 0,o={};return lr(o,n,Reflect.ownKeys(St(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),Kt(n,Rn(n._zod.def,{shape:o}))}function ot(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function Cf(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function gs(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function Vr(e){return typeof e=="string"?e:e?.message}function Ba(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function ai(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function Cr(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:Vr(e.inst?._zod.def?.error?.(e))??Vr(s?.(e))??Vr(n?.error?.(e))??Vr(t.customError?.(e))??Vr(t.localeError?.(e))??"Invalid input",a={};for(const c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(a[c]=e[c]);return a.path??(a.path=[]),a.message=i,n?.reportInput&&(a.input=e.input),a}const Lf=/[\uD800-\uDBFF]/;function Zi(e){const n=e.length;if(!Lf.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function Ci(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function Rf(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function lo(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function Df(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):Uf(e,t,r.value)}}function Gt(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function tu(e,n,t){return Gt(e,n,t,!1)}function ru(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return Gt(this,t,r(this))},set(o){Gt(this,t,o)}})}return n}function Uf(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:Gt(this,n,t.bind(this))},set(r){Gt(this,n,r)}})}function qf(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let qs,Tt=!1;const Gf={configurable:!0,get(){Tt=!0}};function $e(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&qs!==e._zod){qs=void 0;return}qs=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,Gf);const o=Tt;Tt=!1;try{const s=t(this);return Tt?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),Tt=Tt||o,s}catch(s){throw delete this[n],Tt=Tt||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function Bf(e,n,t,r){const o=qf(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const Jf="~constantCatch";function Vf(e){const n=()=>e;return n[Jf]=!0,n}var Ja;const Gs={value:void 0,enumerable:!1};let Va="captureStackTrace"in Error?Error:null;function Kf(e){const n=Va;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return Va=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function $(e,n,t,r){const o={};function s(d){this.def=d,this.constr=p,this.traits=new Set}s.prototype=o;const i=t,a=i&&new WeakSet;function c(d,f){if(d._zod){if(d._zod.traits.has(e))return}else{Gs.value=new s(f);try{Object.defineProperty(d,"_zod",Gs)}finally{Gs.value=void 0}}if(d._zod.traits.add(e),n(d,f),a){const h=Object.getPrototypeOf(d),y=d._zod.constr.prototype;let g=h;for(;g&&g!==y;)g=Object.getPrototypeOf(g);const b=g??h;a.has(b)||(a.add(b),Df(b,i))}const m=p.prototype;for(const h in m)Object.prototype.hasOwnProperty.call(m,h)&&(h in d||(d[h]=m[h].bind(d)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function p(d){const f=r?.Parent?Kf(l):this;c(f,d);const m=f._zod.deferred;if(m){for(const y of m)y();f._zod.deferred=void 0}const h=globalThis.__zod_globalConfig?.postProcessor;return h&&h(f),f}return Object.defineProperty(p,"init",{value:c}),Object.defineProperty(p,Symbol.hasInstance,{value:d=>r?.Parent&&d instanceof r.Parent?!0:d?._zod?.traits?.has(e)}),Object.defineProperty(p,"name",{value:e}),p}class ar extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class ou extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(Ja=globalThis).__zod_globalConfig??(Ja.__zod_globalConfig={});const ct=globalThis.__zod_globalConfig;function Wt(e){return e&&Object.assign(ct,e),ct}function Wf(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,ii,2)),e.message}function Hf(e){this._zod.message=e}const Yf={get:Wf,set:Hf,enumerable:!0,configurable:!0},Bs={value:void 0,enumerable:!1},Ka=new WeakSet([Object.prototype,Error.prototype]),Xf=(e,n)=>{e.name="$ZodError",Bs.value=n,Object.defineProperty(e,"issues",Bs),Bs.value=void 0,Object.defineProperty(e,"message",Yf);const t=Object.getPrototypeOf(e);Ka.has(t)||(Ka.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},Qf=$("$ZodError",Xf);function ep(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function np(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?ep(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function tp(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(a=>r({issues:a},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const a=[...s,...i.path];if(a.length===0)t._errors.push(n(i));else{let c=t,u=0;for(;u<a.length;){const l=a[u],p=u===a.length-1;if(l==="_errors"){p&&c._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(c,l)||Object.defineProperty(c,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const d=c[l];p&&d._errors.push(n(i)),c=d,u++}}}};return r(e),t}function ys(e,n){return{callee:n?.callee??e,Err:n?.Err}}const Li=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise)throw new ar;if(a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Cr(u,i,Wt())));throw Yc(c,s?.callee??n),c}return a.value};return n},Ri=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise&&(a=await a),a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Cr(u,i,Wt())));throw Yc(c,s?.callee??n),c}return a.value};return n},Di=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new ar;return s.issues.length?su(e,s.issues,o):{success:!0,data:s.value}};function su(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>Cr(o,t,Wt()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const Ui=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?su(e,s.issues,o):{success:!0,data:s.value}},rp=Symbol.for("zod.compile.invalid"),op=Symbol.for("zod.compile.fallback"),sp=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==rp)return!0;if(r.definite===!0&&t===void 0)return!1}return ip(e,n,t)});function ip(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[op]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new ar;return s.issues.length===0}const ap=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},cp=e=>{const n=Li(e),t=(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,a,ys(t,i))};return t},up=e=>{const n=Li(e),t=(r,o,s,i)=>n(r,o,s,ys(t,i));return t},lp=e=>{const n=Ri(e),t=async(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,a,ys(t,i))};return t},fp=e=>{const n=Ri(e),t=async(r,o,s,i)=>await n(r,o,s,ys(t,i));return t},pp=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Di(e)(n,t,o)},dp=e=>(n,t,r)=>Di(e)(n,t,r),mp=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Ui(e)(n,t,o)},hp=e=>async(n,t,r)=>Ui(e)(n,t,r),gp=/^[cC][0-9a-z]{6,}$/,yp=/^[0-9a-z]+$/,bp=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,vp=/^[0-9a-vA-V]{20}$/,wp=/^[A-Za-z0-9]{27}$/,kp=/^[a-zA-Z0-9_-]{21}$/;function xp(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const _p=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,zp=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Wa=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,Mp=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,Sp="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function Pp(){return new RegExp(Sp,"u")}const Op=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Ep=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,Ip=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,$p=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Np=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,jp=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Tp=/^https?$/,Ap=/^\+[1-9]\d{6,14}$/,iu="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function Fp(e){return new RegExp(`^${e}$`)}const Zp=Fp(iu);function ci(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Cp(e){return new RegExp(`^${ci(e)}$`)}function Lp(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${ci({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${ci({precision:e.precision})}`:t;return new RegExp(`^${iu}T(?:${r})$`)}const Rp=/^[\s\S]{0,}$/,Dp=/^-?\d+(?:\.\d+)?$/,Up=/^(?:true|false)$/i,qp=/^[^A-Z]*$/,Gp=/^[^a-z]*$/,Tn=$("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),qi=e=>{const n=e.value;return!_f(n)&&n.length!==void 0},Xo={number:"number",bigint:"bigint",object:"date"},au=$("$ZodCheckLessThan",(e,n)=>{Tn.init(e,n);const t=Xo[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:Xo[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),cu=$("$ZodCheckGreaterThan",(e,n)=>{Tn.init(e,n);const t=Xo[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:Xo[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Bp=$("$ZodCheckMultipleOf",(e,n)=>{Tn.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):zf(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),Jp=$("$ZodCheckNumberFormat",(e,n)=>{Tn.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=eu[n.format];e._zod.check=i=>{const a=i.value;if(t){if(!Number.isInteger(a)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:a,inst:e});return}if(!Number.isSafeInteger(a)){a>0?i.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}a<o&&i.issues.push({origin:"number",input:a,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),a>s&&i.issues.push({origin:"number",input:a,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),Vp=$("$ZodCheckMaxLength",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=qi),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?Zi(o):s)<=n.maximum)return;const a=Ci(o);r.issues.push({origin:a,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Kp=$("$ZodCheckMinLength",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=qi),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?Zi(o):s)>=n.minimum)return;const a=Ci(o);r.issues.push({origin:a,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Wp=$("$ZodCheckLengthEquals",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=qi),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?Zi(o):s;if(i===n.length)return;const a=Ci(o),c=i>n.length;r.issues.push({origin:a,...c?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),bs=$("$ZodCheckStringFormat",(e,n)=>{var t,r;Tn.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),Hp=$("$ZodCheckRegex",(e,n)=>{bs.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),Yp=$("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=qp),bs.init(e,n)}),Xp=$("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=Gp),bs.init(e,n)}),Qp=$("$ZodCheckIncludes",(e,n)=>{Tn.init(e,n);const t=Ir(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),ed=$("$ZodCheckStartsWith",(e,n)=>{Tn.init(e,n);const t=new RegExp(`^${Ir(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),nd=$("$ZodCheckEndsWith",(e,n)=>{Tn.init(e,n);const t=new RegExp(`.*${Ir(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),td=$("$ZodCheckOverwrite",(e,n)=>{Tn.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class rd{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const od={major:4,minor:6,patch:7},De=$("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=od;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(a,c,u)=>{if(a.memo)return a;let l=ot(a),p;for(const d of c){if(d._zod.def.when){if(Cf(a)||!d._zod.def.when(a))continue}else if(l)continue;const f=a.issues.length,m=d._zod.check(a);if(m instanceof Promise&&u?.async===!1)throw new ar;if(p||m instanceof Promise)p=(p??Promise.resolve()).then(async()=>{await m,a.issues.length!==f&&(ai(a.issues,f,e),l||(l=ot(a,f)))});else{if(a.issues.length===f)continue;ai(a.issues,f,e),l||(l=ot(a,f))}}return p?p.then(()=>a):a},i=(a,c,u)=>{if(ot(a))return a.aborted=!0,a;const l=s(c,o,u);if(l instanceof Promise){if(u.async===!1)throw new ar;return l.then(p=>e._zod.parse(p,u))}return e._zod.parse(l,u)};e._zod.run=(a,c)=>{if(c.skipChecks)return e._zod.parse(a,c);if(c.direction==="backward"){const l=e._zod.parse({value:a.value,issues:[]},{...c,skipChecks:!0});return l instanceof Promise?l.then(p=>i(p,a,c)):i(l,a,c)}const u=e._zod.parse(a,c);if(u instanceof Promise){if(c.async===!1)throw new ar;return u.then(l=>s(l,o,c))}return s(u,o,c)}}},{get"~standard"(){return tu(this,"~standard",lu(this))},set"~standard"(e){Gt(this,"~standard",e)}}),uu=(e,n)=>e.issues.length?{issues:e.issues.map(t=>Cr(t,n,Wt()))}:{value:e.value};async function sd(e,n){const t={async:!0};return uu(await e._zod.run({value:n,issues:[]},t),t)}function lu(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return uu(r,t)}catch{}return sd(e,n)},vendor:"zod",version:1}}const Gi=$("$ZodString",(e,n)=>{De.init(e,n),e._zod.pattern=n.pattern??Rp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),Ue=$("$ZodStringFormat",(e,n)=>{bs.init(e,n),Gi.init(e,n)}),id=$("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=zp),Ue.init(e,n)}),ad=$("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=Wa(r))}else n.pattern??(n.pattern=Wa());Ue.init(e,n)}),cd=$("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=Mp),Ue.init(e,n)}),fu=1,Qo=2;function pu(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function ud(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?pu(e)||Qo:ld(e,n)}function ld(e,n){if(!n.normalize&&n.protocol?.source===Tp.source&&!/^https?:\/\//i.test(e))return fu;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??Qo}return new URL(e)}catch{return Qo}}const fd=/[\t\n\r]/g;function Ha(e){return e.replace(fd,"")}function pd(e,n){return n.lastIndex=0,n.test(e.hostname)}function dd(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const md=$("$ZodURL",(e,n)=>{Ue.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=ud(r,n);if(o===fu){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===Qo){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=Ha(r);return}n.hostname&&!pd(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!dd(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:Ha(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),hd=$("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=Pp()),Ue.init(e,n)}),gd=$("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?kp:xp(n.length)),Ue.init(e,n)}),yd=$("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=gp),Ue.init(e,n)}),bd=$("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=yp),Ue.init(e,n)}),vd=$("$ZodULID",(e,n)=>{n.pattern??(n.pattern=bp),Ue.init(e,n)}),wd=$("$ZodXID",(e,n)=>{n.pattern??(n.pattern=vp),Ue.init(e,n)}),kd=$("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=wp),Ue.init(e,n)}),xd=$("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=Lp(n)),Ue.init(e,n)}),_d=$("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=Zp),Ue.init(e,n)}),zd=$("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=Cp(n)),Ue.init(e,n)}),Md=$("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=_p),Ue.init(e,n)}),Sd=$("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=Op),Ue.init(e,n)}),Pd=/^[0-9a-fA-F:.]+$/;function du(e){return Pd.test(e)?pu(`http://[${e}]`):!1}const Od=$("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=Ep),Ue.init(e,n),e._zod.check=t=>{du(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),Ed=$("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=Ip),Ue.init(e,n)});function Id(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:du(t)}const $d=$("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=$p),Ue.init(e,n),e._zod.check=t=>{Id(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function mu(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const hu=/^[0-9a-zA-Z+/]*={0,2}$/,Nd=$("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=hu),Ue.init(e,n),e._zod.check=t=>{mu(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),Bi=/^[A-Za-z0-9_-]*$/;function jd(e){if(!Bi.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return mu(t)}const Td=$("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=Bi),Ue.init(e,n),e._zod.check=t=>{jd(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),Ad=$("$ZodE164",(e,n)=>{n.pattern??(n.pattern=Ap),Ue.init(e,n)});function Fd(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const Zd=$("$ZodJWT",(e,n)=>{Ue.init(e,n),e._zod.check=t=>{Fd(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),gu=$("$ZodNumber",(e,n)=>{De.init(e,n),e._zod.pattern=Dp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),Cd=$("$ZodNumberFormat",(e,n)=>{Jp.init(e,n),gu.init(e,n)}),Ld=$("$ZodBoolean",(e,n)=>{De.init(e,n),e._zod.pattern=Up,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),Rd=$("$ZodUnknown",(e,n)=>{De.init(e,n),e._zod.parse=t=>t}),Dd=$("$ZodNever",(e,n)=>{De.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function Ud(e,n){const t=Ba(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const a=n(s.value);if(a>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[c,u]of Ba(e._zod.def.checks))if(a>c&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,ai(s.issues,l,e),s}}return o(s,i)}}const qd=e=>Array.isArray(e)?e.length:-1;function Ya(e,n,t){e.issues.length&&n.issues.push(...gs(t,e.issues)),n.value[t]=e.value}const Gd=$("$ZodArray",(e,n)=>{De.init(e,n);const t=ct.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],a=o?.abortEarly;for(let c=0;c<s.length;c++){const u=s[c],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(p=>Ya(p,r,c)));else if(Ya(l,r,c),a&&l.issues.length!==0&&ot(l))break}return i.length?Promise.all(i).then(()=>r):r},Ud(e,qd)});function es(e,n,t,r,o,s){const i=t in r,a=s==="optional";if(!(!i&&a&&o==="optional")){if(e.issues.length){if(o!==void 0&&a&&!i)return;n.issues.push(...gs(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!a)&&(n.value[t]=void 0):n.value[t]=e.value}}const Bd=[];function yu(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:Bd,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=If(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function bu(e,n,t,r,o,s,i){const a=[],c=o.keySet,u=o.catchall._zod,l=u.def.type,p=u.optin,d=u.optout;let f=0;for(const m in n){if(i&&t.issues.length!==f){if(ot(t,f))break;f=t.issues.length}if(c.has(m))continue;if(m==="__proto__"){l==="never"&&a.push(m);continue}if(l==="never"){a.push(m);continue}const h=u.run({value:n[m],issues:[]},r);h instanceof Promise?e.push(h.then(y=>es(y,t,m,n,p,d))):es(h,t,m,n,p,d)}return a.length&&t.issues.push({code:"unrecognized_keys",keys:a,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const Jd=$("$ZodObject",(e,n)=>{De.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=ms(()=>yu(n));$e(e,"propValues",u=>{const l=u.def.shape,p={};for(const d in l){const f=l[d]._zod;if(f.values){Object.prototype.hasOwnProperty.call(p,d)||Vt(p,d,new Set);for(const m of f.values)p[d].add(m);f.optin!==void 0&&p[d].add(void 0)}}return p});const s=co,i=n.catchall;let a;const c=ct.memoizer;c?.attach(e),e._zod.parse=(u,l)=>{a??(a=o.value);const p=u.value;if(!s(p))return u.issues.push({expected:"object",code:"invalid_type",input:p,inst:e}),u;u.value=c?c.alloc(e,u,{},l):{};const d=[],f=a.shape,m=l?.abortEarly;let h=u.issues.length;for(const y of a.allKeys){if(m&&u.issues.length!==h){if(ot(u,h))break;h=u.issues.length}if(y==="__proto__")continue;const g=f[y],b=g._zod.optin,k=g._zod.optout,w=g._zod.run({value:p[y],issues:[]},l);w instanceof Promise?d.push(w.then(z=>es(z,u,y,p,b,k))):es(w,u,y,p,b,k)}return i?bu(d,p,u,l,o.value,e,m===!0):d.length?Promise.all(d).then(()=>u):u}}),Vd=$("$ZodObjectJIT",(e,n)=>{Jd.init(e,n);const t=e._zod.parse,r=ms(()=>yu(n)),o=ct.memoizer,s=f=>{const m=r.value,h=m.symbolKeys,y=new rd(["payload","ctx"],{shape:f,inst:e,memo:o,syms:h}),g=z=>`shape[${z}]._zod.run({ value: input[${z}], issues: [] }, ctx)`,b=(z,_)=>`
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
          }`;y.write("const input = payload.value;");const k=Object.create(null);let w=0;for(const z of m.allKeys)k[z]=`key_${w++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const z of m.allKeys){if(z==="__proto__")continue;const _=k[z],x=typeof z=="symbol"?`syms[${h.indexOf(z)}]`:Sf(z),P=`${x} in input`,S=f[z],E=S?._zod?.optin,I=E!==void 0,N=S?._zod?.optout==="optional";if(y.write(`const ${_} = ${g(x)};`),I&&N){const F=E==="optional"?`${_}_present`:`${_}.value !== undefined || ${_}_present`;y.write(`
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

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const a=co,c=!ct.jitless,l=c&&Of.value,p=n.catchall;let d;e._zod.parse=(f,m)=>{d??(d=r.value);const h=f.value;return a(h)?c&&l&&m?.async===!1&&m.jitless!==!0?(i||(i=s(n.shape)),f=i(f,m),p?bu([],h,f,m,d,e,m?.abortEarly===!0):f):t(f,m):(f.issues.push({expected:"object",code:"invalid_type",input:h,inst:e}),f)}});function Xa(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!ot(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>Cr(i,r,Wt())))}),n)}const vu=$("$ZodUnion",(e,n)=>{De.init(e,n),$e(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),$e(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),$e(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),$e(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>Ai(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const a of n.options){const c=a._zod.run({value:r.value,issues:[]},o);if(c instanceof Promise)i.push(c),s=!0;else{if(c.issues.length===0)return c;i.push(c)}}return s?Promise.all(i).then(a=>Xa(a,r,e,o)):Xa(i,r,e,o)}});function Kd(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const Wd=$("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,vu.init(e,n);const t=e._zod.parse;$e(e,"propValues",o=>{const s={};let i=0;for(const a of o.def.options){const c=a._zod.propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);c[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(c)){Object.prototype.hasOwnProperty.call(s,u)||Vt(s,u,new Set);for(const p of l)s[u].add(p)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=Fi(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=ms(()=>Kd(n));e._zod.parse=(o,s)=>{const i=o.value;if(!co(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const a=i?.[n.discriminator],c=r.value.get(a);return c&&(a!==void 0||s.direction!=="backward")?c._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),Hd=$("$ZodIntersection",(e,n)=>{De.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([c,u])=>Qa(t,c,u)):Qa(t,s,i)}});function ui(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(uo(e)&&uo(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=ui(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=ui(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function Qa(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let p;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),p=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const d=String(u.path[0]);s.has(d)||s.set(d,u),p=[d]}else return!1;for(const d of p)r.has(d)||r.set(d,{}),r.get(d)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const a=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(a.length){const u=o?a.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of a)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const c=ui(n.value,t.value);if(!c.valid){if(ot(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}const Yd=$("$ZodTuple",(e,n)=>{De.init(e,n);const t=n.items,r=ct.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const a=[],c=ec(t,"optin"),u=ec(t,"optout");if(!n.rest){if(i.length<c)return o.issues.push({code:"too_small",minimum:c,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),p=n.rest?s?.abortEarly:void 0;let d=!1;for(let f=0;f<t.length;f++){const m=t[f]._zod.run({value:i[f],issues:[]},s);m instanceof Promise?a.push(m.then(h=>{l[f]=h})):(l[f]=m,p&&!d&&m.issues.length&&(d=ot(m)))}if(n.rest&&!d){let f=t.length-1;const m=i.slice(t.length);let h=o.issues.length;for(const y of m){if(p&&o.issues.length!==h){if(ot(o,h))break;h=o.issues.length}f++;const g=n.rest._zod.run({value:y,issues:[]},s);g instanceof Promise?a.push(g.then(b=>nc(b,o,f))):nc(g,o,f)}}return a.length?Promise.all(a).then(()=>tc(l,o,t,i,u)):tc(l,o,t,i,u)}});function ec(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function nc(e,n,t){e.issues.length&&n.issues.push(...gs(t,e.issues)),n.value[t]=e.value}function tc(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],a=s<r.length;if(!a&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!a&&s>=o){n.value.length=s;break}n.issues.push(...gs(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const Xd=$("$ZodEnum",(e,n)=>{De.init(e,n);const t=si(n.entries),r=new Set(t);e._zod.values=r,$e(e,"pattern",o=>{const s=si(o.def.entries).filter(i=>Ef.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>Ir(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),Qd=$("$ZodLiteral",(e,n)=>{De.init(e,n);const t=new Set(n.values);e._zod.values=t,$e(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?Ir(s):s?Ir(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),em=$("$ZodTransform",(e,n)=>{De.init(e,n),e._zod.optin="optional",ct.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new ou(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new ar;return t.value=o,t}});function rc(e,n){return e.value=n.issues.length?void 0:n.value,e}const wu=$("$ZodOptional",(e,n)=>{De.init(e,n),$e(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",$e(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),$e(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Ai(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>rc(t,s)):rc(t,o)}return n.innerType._zod.run(t,r)}}),nm=$("$ZodExactOptional",(e,n)=>{wu.init(e,n),$e(e,"values",t=>t.def.innerType._zod.values),$e(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),tm=$("$ZodNullable",(e,n)=>{De.init(e,n),$e(e,"optin",t=>t.def.innerType._zod.optin),$e(e,"optout",t=>t.def.innerType._zod.optout),$e(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Ai(r.source)}|null)$`):void 0}),$e(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),rm=$("$ZodDefault",(e,n)=>{De.init(e,n),e._zod.optin="defaulted",$e(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>oc(s,n)):oc(o,n)}});function oc(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const om=$("$ZodPrefault",(e,n)=>{De.init(e,n),e._zod.optin="defaulted",$e(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),sm=$("$ZodNonOptional",(e,n)=>{De.init(e,n),$e(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>sc(s,e)):sc(o,e)}});function sc(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function ic(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>Cr(o,r,Wt()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const im=$("$ZodCatch",(e,n)=>{De.init(e,n),$e(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),$e(e,"optout",t=>t.def.innerType._zod.optout),$e(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>ic(t,s,n,r)):ic(t,o,n,r)}}),am=$("$ZodPipe",(e,n)=>{De.init(e,n),$e(e,"values",t=>t.def.in._zod.values),$e(e,"optin",t=>t.def.in._zod.optin),$e(e,"optout",t=>t.def.out._zod.optout),$e(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>jo(i,n.in,r)):jo(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>jo(s,n.out,r)):jo(o,n.out,r)}});function jo(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const cm=$("$ZodReadonly",(e,n)=>{De.init(e,n),$e(e,"propValues",t=>t.def.innerType._zod.propValues),$e(e,"values",t=>t.def.innerType._zod.values),$e(e,"optin",t=>t.def.innerType?._zod?.optin),$e(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(ac):ac(o)}});function ac(e){return e.memo||(e.value=Object.freeze(e.value)),e}const um=$("$ZodCustom",(e,n)=>{Tn.init(e,n),De.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>cc(s,t,r,e));cc(o,t,r,e)}});function cc(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(lo(o))}}class lm extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const li="~memo",uc=[];function ku(e){return e!==null&&typeof e=="object"}function Js(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const xu=new WeakMap,Yr=0,Go=1,ro=2;function Bo(e,n,t){const r=xu.get(e);if(r!==void 0)return r?ro:Yr;if(n.has(e))return ro;n.add(e);let o=Yr;const s=l=>{if(o!==ro&&l?._zod){const p=Bo(l,n);p>o&&(o=p)}},i=(l,p)=>{let d=Yr;for(const f of Reflect.ownKeys(l)){const m=Object.getOwnPropertyDescriptor(l,f);if(!m.enumerable)continue;const h=m.get?Go:m.value?._zod?Bo(m.value,n):Yr;h>d&&(d=h)}return d},a=l=>{l>o&&(o=l)},c=e._zod.def;switch(c.type){case"object":{const l=Fi(c);a(l?i(l):Go),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const l of c.items)s(l);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const l of c.options)s(l);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const l=c._cachedInner??void 0;a(l?Bo(l,n):Go);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in c){const p=Object.getOwnPropertyDescriptor(c,l);if(!p||p.get)continue;const d=p.value;if(!(!d||typeof d!="object")){if(d._zod)s(d);else if(Array.isArray(d))for(const f of d)s(f)}}}return n.delete(e),fm(e,o)}function fm(e,n){return n!==Go&&xu.set(e,n===ro),n}function pm(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let To;const Ao=[],dm={alloc(e,n,t){const r=To;if(!r)return t;To=void 0;const o={value:t,issues:null};return r.set(n.value,o),Ao.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&hm(s,o.value))throw new lm;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,a=(c,u)=>{if(t===void 0){const g=Bo(e,new Set);if(g===Yr)return e._zod.parse=i,e._zod.run===a&&(e._zod.run=i),i(c,u);g===ro||r?t=!0:r=!0}const l=c.value;if(!ku(l))return i(c,u);let p=u[li];p||(p={buckets:new WeakMap,backEdges:void 0},u[li]=p);let d;o===u?d=s:(d=pm(p,e),o=u,s=d);const f=d.get(l);if(f)return c.value=f.value,f.issues?f.issues.length&&c.issues.push(...Js(f.issues)):(c.memo=!0,p.backEdges??(p.backEdges=new WeakSet),p.backEdges.add(f.value)),c;To=d;const m=Ao.length,h=i(c,u);To=void 0;const y=Ao.length>m?Ao.pop():void 0;return h instanceof Promise?h.then(g=>(y&&(y.issues=g.issues.length?Js(g.issues):uc),g)):(y&&(y.issues=h.issues.length?Js(h.issues):uc),h)};e._zod.parse=a,e._zod.run===i&&(e._zod.run=a)})}};function mm(){return dm}function hm(e,n){const t=e[li]?.backEdges;return t!==void 0&&ku(n)&&t.has(n)}const gm=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),a=Rf(s.input),c=o(a,s.input);return`Invalid input: expected ${i}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Qc(s.values[0])}`:`Invalid option: expected one of ${qa(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",a=n(s.origin);return a?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${a.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",a=n(s.origin);return a?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${a.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${qa(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(a=>`'${a}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function ym(){return{localeError:gm()}}var lc;class bm{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function vm(){return new bm}(lc=globalThis).__zod_globalRegistry??(lc.__zod_globalRegistry=vm());const Xr=globalThis.__zod_globalRegistry;function _u(e){return e.checks&&(e.checks=[...e.checks]),e}function wm(e,n){return new e(_u({type:"string",...X(n)}))}function km(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...X(n)})}function xm(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...X(n)})}function _m(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...X(n)})}function zm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...X(n)})}function Mm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...X(n)})}function Sm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...X(n)})}function Pm(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...X(n)})}function Om(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...X(n)})}function Em(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...X(n)})}function Im(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...X(n)})}function $m(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...X(n)})}function Nm(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...X(n)})}function jm(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...X(n)})}function Tm(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...X(n)})}function Am(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...X(n)})}function Fm(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...X(n)})}function Zm(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...X(n)})}function Cm(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...X(n)})}function Lm(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...X(n)})}function Rm(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...X(n)})}function Dm(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...X(n)})}function Um(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...X(n)})}function qm(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...X(n)})}function Gm(e,n){return new e({type:"string",format:"date",check:"string_format",...X(n)})}function Bm(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...X(n)})}function Jm(e,n){return new e({type:"string",format:"duration",check:"string_format",...X(n)})}function Vm(e,n){return new e(_u({type:"number",checks:[],...X(n)}))}function Km(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...X(n)})}function Wm(e,n){return new e({type:"boolean",...X(n)})}function Hm(e){return new e({type:"unknown"})}function Ym(e,n){return new e({type:"never",...X(n)})}function fc(e,n){return new au({check:"less_than",...X(n),value:e,inclusive:!1})}function Vs(e,n){return new au({check:"less_than",...X(n),value:e,inclusive:!0})}function pc(e,n){return new cu({check:"greater_than",...X(n),value:e,inclusive:!1})}function Ks(e,n){return new cu({check:"greater_than",...X(n),value:e,inclusive:!0})}function dc(e,n){return new Bp({check:"multiple_of",...X(n),value:e})}function zu(e,n){return new Vp({check:"max_length",...X(n),maximum:e})}function ns(e,n){return new Kp({check:"min_length",...X(n),minimum:e})}function Mu(e,n){return new Wp({check:"length_equals",...X(n),length:e})}function Xm(e,n){return new Hp({check:"string_format",format:"regex",...X(n),pattern:e})}function Qm(e){return new Yp({check:"string_format",format:"lowercase",...X(e)})}function eh(e){return new Xp({check:"string_format",format:"uppercase",...X(e)})}function nh(e,n){return new Qp({check:"string_format",format:"includes",...X(n),includes:e})}function th(e,n){return new ed({check:"string_format",format:"starts_with",...X(n),prefix:e})}function rh(e,n){return new nd({check:"string_format",format:"ends_with",...X(n),suffix:e})}function Lr(e){return new td({check:"overwrite",tx:e})}function oh(e){return Lr(n=>n.normalize(e))}function sh(){return Lr(e=>e.trim())}function ih(){return Lr(e=>e.toLowerCase())}function ah(){return Lr(e=>e.toUpperCase())}function ch(){return Lr(e=>Pf(e))}function uh(e,n,t){return new e({type:"array",element:n,...X(t)})}function lh(e,n,t){return new e({type:"custom",check:"custom",fn:n,...X(t)})}function fh(e,n){const t=ph(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(lo(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(lo(s))}},e(r.value,r)),n);return t}function ph(e,n){const t=new Tn({check:"custom",...X(n)});return t._zod.check=e,t}function oo(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&Vt(e,r,t[r]);return e}function Su(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??Xr,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function Bt(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function an(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const a=e._zod.toJSONSchema?.();if(a)i.schema=a;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const d=i.schema,f=n.processors[o.type];if(!f)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);f(e,n,d,l)}const p=e._zod.parent;p&&(i.ref||(i.ref=p),an(p,n,l),n.seen.get(p).isParent=!0)}const c=n.metadataRegistry.get(e);return c&&oo(i.schema,c),n.io==="input"&&Mn(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function mc(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function Pu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const a=e.metadataRegistry.get(i[0])?.id;if(a){const c=r.get(a);if(c&&c!==i[0])throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(a,i[0])}}const o=i=>{const a=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const p=e.external.registry.get(i[0])?.id,d=e.external.uri??(m=>m);if(p)return{ref:d(p)};const f=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=f,{defId:f,ref:`${d("__shared")}#/${a}/${mc(f)}`}}const c="#",u=`${c}/${a}/`;if(i[1]===t&&!i[1].schema.id)return{ref:c};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+mc(l)}},s=i=>{if(i[1].schema.$ref)return;const a=i[1],{ref:c,defId:u}=o(i);a.def={...a.schema},u&&(a.defId=u);const l=a.schema;for(const p in l)delete l[p];l.$ref=c};if(e.cycles==="throw")for(const i of e.seen.entries()){const a=i[1];if(a.cycle)throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const a=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(a.cycle){s(i);continue}a.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function Ou(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;Ou(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const Eu=new Set(["type","properties","required","additionalProperties"]),hc=["oneOf","anyOf"];function gc(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function fi(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!Eu.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const a=[];for(const u of n){const l=u.properties?.[i]??gc(u);l!=null&&(a.some(p=>JSON.stringify(p)===JSON.stringify(l))||a.push(l))}const c=a.length===1?a[0]:fi(a)??{allOf:a};Vt(t,i,c)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const a=gc(i);a&&!s.some(c=>JSON.stringify(c)===JSON.stringify(a))&&s.push(a)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function dh(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of Eu)if(o in e)return;const t=n.filter(o=>hc.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=fi(n);else{const o=t[0],s=hc.find(c=>Array.isArray(o[c]));if(Object.keys(o).length!==1)return;const i=n.filter(c=>c!==o),a=o[s].map(c=>fi([...i,c]));if(a.some(c=>!c))return;r={[s]:a}}r&&(delete e.allOf,oo(e,r))}function Iu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=a=>{const c=e.seen.get(a);if(c.ref===null)return;const u=c.def??c.schema,l={...u},p=c.ref;if(c.ref=null,p){r(p);const f=e.seen.get(p),m=f.schema;if(m.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(m)):oo(u,m),oo(u,l),a._zod.parent===p)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(m.$ref&&f.def)for(const y in u)y==="$ref"||y==="allOf"||y in f.def&&JSON.stringify(u[y])===JSON.stringify(f.def[y])&&delete u[y]}const d=a._zod.parent;if(d&&d!==p){r(d);const f=e.seen.get(d);if(f?.schema.$ref&&(u.$ref=f.schema.$ref,f.def))for(const m in u)m==="$ref"||m==="allOf"||m in f.def&&JSON.stringify(u[m])===JSON.stringify(f.def[m])&&delete u[m]}e.override({zodSchema:a,jsonSchema:u,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const a of[...e.seen.entries()].reverse())r(a[0]);if(e.target!=="openapi-3.0")for(const a of e.seen.entries())Ou(a[1].def??a[1].schema);for(const a of e.deferred)a();if(e.intersections.length){const a=new Map;for(const c of e.seen.values())for(const u of[c.schema,c.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const p=a.get(l);p?p.push(u):a.set(l,[u])}for(const c of e.intersections)for(const u of a.get(c)??[])dh(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const a=e.external.registry.get(n)?.id;if(!a)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(a)}oo(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const a of e.seen.entries()){const c=a[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,Vt(i,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const a=JSON.parse(JSON.stringify(o));return Object.defineProperty(a,"~standard",{value:{...n["~standard"],jsonSchema:{input:ts(n,"input",e.processors),output:ts(n,"output",e.processors)}},enumerable:!1,writable:!1}),a}catch{throw new Error("Error converting schema to JSON.")}}function Mn(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return Mn(r.element,t);if(r.type==="set")return Mn(r.valueType,t);if(r.type==="lazy")return Mn(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return Mn(r.innerType,t);if(r.type==="intersection")return Mn(r.left,t)||Mn(r.right,t);if(r.type==="record"||r.type==="map")return Mn(r.keyType,t)||Mn(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:Mn(r.in,t)||Mn(r.out,t);if(r.type==="object"){for(const o in r.shape)if(Mn(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(Mn(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(Mn(o,t))return!0;return!!(r.rest&&Mn(r.rest,t))}return!1}const mh=(e,n={})=>t=>{const r=Su({...t,processors:n});return an(e,r),Pu(r,e),Iu(r,e)},ts=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=Su({...o??{},target:s,io:n,processors:t});return an(e,i),Pu(i,e),Iu(i,e)},$r=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},Nr=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},yc=(e,n)=>{$r(e,"minimum",n),Nr(e,"maximum",n)},$u=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},Nu=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},ju=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},Tu=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},bc=(e,n)=>$r(e,"minimum",n.minimum),vc=(e,n)=>Nr(e,"maximum",n.maximum),wc=e=>(n,t)=>{Tu(n,t.format);const[r,o]=e[t.format];$r(n,"minimum",r),Nr(n,"maximum",o)},hh={greater_than:(e,n)=>$r(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>Nr(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>$u(e,n.value),number_format:wc(eu),bigint_format:wc($f),min_length:bc,max_length:vc,length_equals:(e,n)=>yc(e,n.length),min_size:bc,max_size:vc,size_equals:(e,n)=>yc(e,n.size),string_format:(e,n)=>{Tu(e,n.format),n.pattern&&Nu(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>ju(e,n.mime)};function st(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)hh[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&$r(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&$r(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&Nr(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&Nr(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&$u(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&ju(n,o.mime);for(const s of o.patterns??[])Nu(n,s);return n}const gh={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},yh=new Map([[hu,Np],[Bi,jp]]),bh=e=>yh.get(e)??e,vh=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:a,patterns:c,contentEncoding:u,laxFormat:l}=st(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),a&&(o.format=gh[a]??a,o.format===""&&delete o.format,(a==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),c&&c.size>0){const p=[...c].map(bh);p.length===1?o.pattern=p[0].source:p.length>1&&(o.allOf=[...p.map(d=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:d.source}))])}},wh=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:a,exclusiveMaximum:c,exclusiveMinimum:u,isInt:l}=st(e);o.type=l?"integer":"number";const p=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),d=typeof c=="number"&&c<=(i??Number.POSITIVE_INFINITY),f=n.target==="draft-04"||n.target==="openapi-3.0";if(p?f?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),d?f?(o.maximum=c,o.exclusiveMaximum=!0):o.exclusiveMaximum=c:typeof i=="number"&&(o.maximum=i),a){const m=new Set;for(const g of a)Number.isFinite(g)&&g!==0?m.add(Math.abs(g)):Bt(e,n,o,r,`A multipleOf divisor of ${g} cannot be represented in JSON Schema`);const[h,...y]=m;h!==void 0&&(o.multipleOf=h),y.length&&(o.allOf=[...o.allOf??[],...y.map(g=>({multipleOf:g}))])}},kh=(e,n,t,r)=>{t.type="boolean"},xh=(e,n,t,r)=>{t.not={}},_h=(e,n,t,r)=>{},zh=(e,n,t,r)=>{const o=e._zod.def,s=si(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},Mh=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(Bt(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(Bt(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},Sh=(e,n,t,r)=>{Bt(e,n,t,r,"Custom types cannot be represented in JSON Schema")},Ph=(e,n,t,r)=>{Bt(e,n,t,r,"Transforms cannot be represented in JSON Schema")},Oh=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:a}=st(e);typeof i=="number"&&(o.minItems=i),typeof a=="number"&&(o.maxItems=a),o.type="array",o.items=an(s.element,n,{...r,path:[...r.path,"items"]})};function rs(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?rs(n.out):n.type==="catch"?rs(n.innerType):e._zod.optin}const Eh=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&Bt(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)Vt(o.properties,u,an(i[u],n,{...r,path:[...r.path,"properties",u]}));const c=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?rs(l)===void 0:l._zod.optout===void 0)&&c.push(u)}c.length>0&&(o.required=c),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=an(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},Ih=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((a,c)=>an(a,n,{...r,path:[...r.path,s?"oneOf":"anyOf",c]}));s?t.oneOf=i:t.anyOf=i},$h=(e,n,t,r)=>{const o=e._zod.def,s=an(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=an(o.right,n,{...r,path:[...r.path,"allOf",1]}),a=u=>"allOf"in u&&Object.keys(u).length===1,c=[...a(s)?s.allOf:[s],...a(i)?i.allOf:[i]];t.allOf=c,n.intersections.push(c)},Nh=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",a=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",c=s.items.map((h,y)=>an(h,n,{...r,path:[...r.path,i,y]})),u=s.rest?an(s.rest,n,{...r,path:[...r.path,a,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const h=s.items[l-1];if(!(n.io==="input"?rs(h)!==void 0:h._zod.optout==="optional"))break;l--}const p=s.items.length,d=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=c,d?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),d&&(o.maxItems=p)):n.target==="openapi-3.0"?(o.items={anyOf:c},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),d&&(o.maxItems=p)):(o.items=c,d?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),d&&(o.maxItems=p));const{minimum:f,maximum:m}=st(e);typeof f=="number"&&(o.minItems=f),typeof m=="number"&&(o.maxItems=m)},jh=(e,n,t,r)=>{const o=e._zod.def,s=an(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},Th=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},Ji=Symbol();function Au(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(a,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(Bt(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),Ji):JSON.parse(i)}const Ah=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=Au(o.defaultValue,e,n,t,r);i!==Ji&&(t.default=i)},Fh=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=Au(o.defaultValue,e,n,t,r);i!==Ji&&(t._prefault=i)},Zh=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{Bt(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},Ch=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;an(i,n,r);const a=n.seen.get(e);a.ref=i},Lh=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},Fu=(e,n,t,r)=>{const o=e._zod.def;an(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},kc=new WeakSet([Object.prototype,Error.prototype]);function Fo(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const Rh=(e,n)=>{Qf.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);kc.has(t)||(kc.add(t),Fo(t,"format",r=>o=>tp(r,o)),Fo(t,"flatten",r=>o=>np(r,o)),Fo(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,ii,2)}),Fo(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,ii,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Vn=$("ZodError",Rh,void 0,{Parent:Error}),Dh=Li(Vn),Uh=Ri(Vn),qh=Di(Vn),Gh=Ui(Vn),Bh=cp(Vn),Jh=up(Vn),Vh=lp(Vn),Kh=fp(Vn),Wh=pp(Vn),Hh=dp(Vn),Yh=mp(Vn),Xh=hp(Vn);function Qh(){ct.localeError||Wt(ym())}function vs(){ct.memoizer||Wt({memoizer:mm()})}const Ge=$("ZodType",(e,n)=>(Qh(),De.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(Rn(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return Kt(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(Q0(e,n))},superRefine(e,n){return this.check(eg(e,n))},overwrite(e){return this.check(Lr(e))},optional(){return _c(this)},exactOptional(){return R0(this)},nullable(){return zc(this)},nullish(){return _c(zc(this))},nonoptional(e){return J0(this,e)},array(){return Mr(this)},or(e){return $0([this,e])},and(e){return A0(this,e)},transform(e){return Mc(this,L0(e))},default(e){return q0(this,e)},prefault(e){return B0(this,e)},catch(e){return K0(this,e)},pipe(e){return Mc(this,e)},readonly(){return Y0(this)},describe(e){const n=this.clone();return Xr.add(n,{description:e}),n},meta(...e){if(e.length===0)return Xr.get(this);const n=this.clone();return Xr.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return tu(this,"~standard",{...lu(this),jsonSchema:{input:ts(this,"input"),output:ts(this,"output")}})},set"~standard"(e){Gt(this,"~standard",e)},parse:function e(n,t){return Dh(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await Uh(this,n,t,{callee:e})},safeParse(e,n){return qh(this,e,n)},async safeParseAsync(e,n){return Gh(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){Gt(this,"spa",e)},validate(e,n){return sp(this,e,n)},validateAsync(e,n){return ap(this,e,n)},encode:function e(n,t){return Bh(this,n,t,{callee:e})},decode:function e(n,t){return Jh(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await Vh(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await Kh(this,n,t,{callee:e})},safeEncode(e,n){return Wh(this,e,n)},safeDecode(e,n){return Hh(this,e,n)},async safeEncodeAsync(e,n){return Yh(this,e,n)},async safeDecodeAsync(e,n){return Xh(this,e,n)},toJSONSchema(e){return mh(this,{})(e)},get description(){return Xr.get(this)?.description},get _def(){return this._zod.def}}),Zu=$("_ZodString",(e,n)=>{Gi.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>vh(e,t,r)},ru({format:e=>st(e).format??null,minLength:e=>st(e).minimum??null,maxLength:e=>st(e).maximum??null},{regex(...e){return this.check(Xm(...e))},includes(...e){return this.check(nh(...e))},startsWith(...e){return this.check(th(...e))},endsWith(...e){return this.check(rh(...e))},min(...e){return this.check(ns(...e))},max(...e){return this.check(zu(...e))},length(...e){return this.check(Mu(...e))},nonempty(...e){return this.check(ns(1,...e))},lowercase(e){return this.check(Qm(e))},uppercase(e){return this.check(eh(e))},trim(){return this.check(sh())},normalize(...e){return this.check(oh(...e))},toLowerCase(){return this.check(ih())},toUpperCase(){return this.check(ah())},slugify(){return this.check(ch())}})),e0=$("ZodString",(e,n)=>{Gi.init(e,n),Zu.init(e,n)},{email(e){return this.check(km(s0,e))},url(e){return this.check(Pm(a0,e))},jwt(e){return this.check(Um(x0,e))},emoji(e){return this.check(Om(c0,e))},guid(e){return this.check(xm(i0,e))},uuid(e){return this.check(_m(Zo,e))},uuidv4(e){return this.check(zm(Zo,e))},uuidv6(e){return this.check(Mm(Zo,e))},uuidv7(e){return this.check(Sm(Zo,e))},nanoid(e){return this.check(Em(u0,e))},cuid(e){return this.check(Im(l0,e))},cuid2(e){return this.check($m(f0,e))},ulid(e){return this.check(Nm(p0,e))},base64(e){return this.check(Lm(v0,e))},base64url(e){return this.check(Rm(w0,e))},xid(e){return this.check(jm(d0,e))},ksuid(e){return this.check(Tm(m0,e))},ipv4(e){return this.check(Am(h0,e))},ipv6(e){return this.check(Fm(g0,e))},cidrv4(e){return this.check(Zm(y0,e))},cidrv6(e){return this.check(Cm(b0,e))},e164(e){return this.check(Dm(k0,e))},datetime(e){return this.check(qm(n0,e))},date(e){return this.check(Gm(t0,e))},time(e){return this.check(Bm(r0,e))},duration(e){return this.check(Jm(o0,e))}});function Cu(e){return wm(e0,e)}const Be=$("ZodStringFormat",(e,n)=>{Ue.init(e,n),Zu.init(e,n)}),n0=$("ZodISODateTime",(e,n)=>{xd.init(e,n),Be.init(e,n)}),t0=$("ZodISODate",(e,n)=>{_d.init(e,n),Be.init(e,n)}),r0=$("ZodISOTime",(e,n)=>{zd.init(e,n),Be.init(e,n)}),o0=$("ZodISODuration",(e,n)=>{Md.init(e,n),Be.init(e,n)}),s0=$("ZodEmail",(e,n)=>{cd.init(e,n),Be.init(e,n)}),i0=$("ZodGUID",(e,n)=>{id.init(e,n),Be.init(e,n)}),Zo=$("ZodUUID",(e,n)=>{ad.init(e,n),Be.init(e,n)}),a0=$("ZodURL",(e,n)=>{md.init(e,n),Be.init(e,n)}),c0=$("ZodEmoji",(e,n)=>{hd.init(e,n),Be.init(e,n)}),u0=$("ZodNanoID",(e,n)=>{gd.init(e,n),Be.init(e,n)}),l0=$("ZodCUID",(e,n)=>{yd.init(e,n),Be.init(e,n)}),f0=$("ZodCUID2",(e,n)=>{bd.init(e,n),Be.init(e,n)}),p0=$("ZodULID",(e,n)=>{vd.init(e,n),Be.init(e,n)}),d0=$("ZodXID",(e,n)=>{wd.init(e,n),Be.init(e,n)}),m0=$("ZodKSUID",(e,n)=>{kd.init(e,n),Be.init(e,n)}),h0=$("ZodIPv4",(e,n)=>{Sd.init(e,n),Be.init(e,n)}),g0=$("ZodIPv6",(e,n)=>{Od.init(e,n),Be.init(e,n)}),y0=$("ZodCIDRv4",(e,n)=>{Ed.init(e,n),Be.init(e,n)}),b0=$("ZodCIDRv6",(e,n)=>{$d.init(e,n),Be.init(e,n)}),v0=$("ZodBase64",(e,n)=>{Nd.init(e,n),Be.init(e,n)}),w0=$("ZodBase64URL",(e,n)=>{Td.init(e,n),Be.init(e,n)}),k0=$("ZodE164",(e,n)=>{Ad.init(e,n),Be.init(e,n)}),x0=$("ZodJWT",(e,n)=>{Zd.init(e,n),Be.init(e,n)}),Lu=$("ZodNumber",(e,n)=>{gu.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>wh(e,t,r,o),e.isFinite=!0},ru({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=st(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=st(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=st(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>st(e).format??null},{gt(e,n){return this.check(pc(e,n))},gte(e,n){return this.check(Ks(e,n))},min(e,n){return this.check(Ks(e,n))},lt(e,n){return this.check(fc(e,n))},lte(e,n){return this.check(Vs(e,n))},max(e,n){return this.check(Vs(e,n))},int(e){return this.check(pi(e))},safe(e){return this.check(pi(e))},positive(e){return this.check(pc(0,e))},nonnegative(e){return this.check(Ks(0,e))},negative(e){return this.check(fc(0,e))},nonpositive(e){return this.check(Vs(0,e))},multipleOf(e,n){return this.check(dc(e,n))},step(e,n){return this.check(dc(e,n))},finite(){return this}}));function _0(e){return Vm(Lu,e)}const z0=$("ZodNumberFormat",(e,n)=>{Cd.init(e,n),Lu.init(e,n)});function pi(e){return Km(z0,e)}const M0=$("ZodBoolean",(e,n)=>{Ld.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>kh(e,t,r)});function S0(e){return Wm(M0,e)}const P0=$("ZodUnknown",(e,n)=>{Rd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>_h()});function xc(){return Hm(P0)}const O0=$("ZodNever",(e,n)=>{Dd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>xh(e,t,r)});function Ru(e){return Ym(O0,e)}const E0=$("ZodArray",(e,n)=>{vs(),Gd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Oh(e,t,r,o),e.element=n.element},{min(e,n){return this.check(ns(e,n))},nonempty(e){return this.check(ns(1,e))},max(e,n){return this.check(zu(e,n))},length(e,n){return this.check(Mu(e,n))},unwrap(){return this.element}});function Mr(e,n){return uh(E0,e,n)}const Du=$("ZodObject",(e,n)=>{vs(),Vd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Eh(e,t,r,o),Bf(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return nn(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Rn(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Rn(this._zod.def,{catchall:xc()}))},loose(){return this.clone(Rn(this._zod.def,{catchall:xc()}))},strict(){return this.clone(Rn(this._zod.def,{catchall:Ru()}))},strip(){return this.clone(Rn(this._zod.def,{catchall:void 0}))},extend(e){return Tf(this,e)},safeExtend(e){return Af(this,e)},merge(e){return Ff(this,e)},pick(e){return Nf(this,e)},omit(e){return jf(this,e)},partial(...e){return Ga(Vi,this,e[0])},exactPartial(...e){return Ga(qu,this,e[0],"exactPartial")},required(...e){return Zf(Gu,this,e[0])}});function I0(e,n){const t={type:"object",shape:e??{},...X(n)};return new Du(t)}function xn(e,n){return new Du({type:"object",shape:e,catchall:Ru(),...X(n)})}const Uu=$("ZodUnion",(e,n)=>{vu.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ih(e,t,r,o),e.options=n.options});function $0(e,n){return new Uu({type:"union",options:e,...X(n)})}const N0=$("ZodDiscriminatedUnion",(e,n)=>{Uu.init(e,n),Wd.init(e,n)});function j0(e,n,t){return new N0({type:"union",options:n,discriminator:e,...X(t)})}const T0=$("ZodIntersection",(e,n)=>{Hd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>$h(e,t,r,o)});function A0(e,n){return new T0({type:"intersection",left:e,right:n})}const F0=$("ZodTuple",(e,n)=>{vs(),Yd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Nh(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new Vi({type:"optional",innerType:n}))})}});function Nt(e,n,t){const r=n instanceof De,o=r?t:n,s=r?n:null;return new F0({type:"tuple",items:e,rest:s,...X(o)})}const di=$("ZodEnum",(e,n)=>{Xd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(r,o,s)=>zh(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new di({...n,checks:[],...X(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new di({...n,checks:[],...X(o),entries:s})}});function nn(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new di({type:"enum",entries:t,...X(n)})}const Z0=$("ZodLiteral",(e,n)=>{Qd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Mh(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function _n(e,n){return new Z0({type:"literal",values:Array.isArray(e)?e:[e],...X(n)})}const C0=$("ZodTransform",(e,n)=>{vs(),em.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ph(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new ou(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(lo(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(lo(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function L0(e){return new C0({type:"transform",transform:e})}const Vi=$("ZodOptional",(e,n)=>{wu.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Fu(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function _c(e){return new Vi({type:"optional",innerType:e})}const qu=$("ZodExactOptional",(e,n)=>{nm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Fu(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function R0(e){return new qu({type:"optional",innerType:e})}const D0=$("ZodNullable",(e,n)=>{tm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>jh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function zc(e){return new D0({type:"nullable",innerType:e})}const U0=$("ZodDefault",(e,n)=>{rm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ah(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function q0(e,n){return new U0({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():Xc(n)}})}const G0=$("ZodPrefault",(e,n)=>{om.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Fh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function B0(e,n){return new G0({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():Xc(n)}})}const Gu=$("ZodNonOptional",(e,n)=>{sm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Th(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function J0(e,n){return new Gu({type:"nonoptional",innerType:e,...X(n)})}const V0=$("ZodCatch",(e,n)=>{im.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Zh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function K0(e,n){return new V0({type:"catch",innerType:e,catchValue:typeof n=="function"?n:Vf(n)})}const W0=$("ZodPipe",(e,n)=>{am.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ch(e,t,r,o),e.in=n.in,e.out=n.out});function Mc(e,n){return new W0({type:"pipe",in:e,out:n})}const H0=$("ZodReadonly",(e,n)=>{cm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Lh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Y0(e){return new H0({type:"readonly",innerType:e})}const X0=$("ZodCustom",(e,n)=>{um.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Sh(e,t,r,o)});function Q0(e,n={}){return lh(X0,e,n)}function eg(e,n){return fh(e,n)}const _t={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},rt={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.36,.75,.65],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:xe(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:Ws("Rock–Paper–Scissors",1),good:Ws("Good RPS",.5),bad:Ws("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},mi=e=>e==="costlySignaling"?60:20;function Ws(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const Bu={rep:"Replicator",entropy:"Regularized Replicator",logit:"Logit",imit:"Imitative Logit",bnn:"BNN",smith:"Smith",projection:"Projection",custom:"Custom"},Ki={...Bu,may:"Maynard Smith"},os={ftrl:"FTRL",prox:"Mirror-Prox",pg:"Projected Gradient"};function mt(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>_t[e][2],i=()=>r()?1:e==="cube"?3:2,a=()=>r()?3:t()?6:2**i();function c(g){return g.length===s().length&&g.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||g[0]+g[1]<=1+1e-12)&&(!r()||Math.abs(Ut(g)-1)<=1e-12)}function u(g){return g.every(b=>b>0&&b<1)&&(!t()||g[0]+g[1]<.9999999)}function l(g){return r()?[g]:t()?[g>>1,g%2]:xe(i()).map(b=>g>>i()-1-b&1)}function p(g){const b=l(g);return r()?xe(3).map(k=>+(g===k)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const d=g=>[1-g,g],f=g=>r()?[g]:t()?[[g[0],g[1],Math.max(0,1-g[0]-g[1])],d(g[2])]:g.map(d),m=g=>r()?g[0]:t()?[g[0][0],g[0][1],g[1][1]]:g.map(b=>b[1]);function h(g){if(r()){const k=mf(g);return Ut(k)>0?k:[1/3,1/3,1/3]}const b=g.map(k=>Ce(k));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(g,b,k=0){const w=g*(r()?3:2)+b;return i()===3?2*w+k:w}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:a,actions:l,vertex:p,probs:f,flatten:m,validPoint:c,interior:u,safe:h,payoffIndex:y}}const Ju="#155ed0",ng={field:"#aaaaaa",rest:Ju},hi={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},ko={trace:["Highlighted orbit","orbit","purple",1.25,100],orbits:["Other orbits","wave","nbBlue",.75,100],field:["Vector field","vector","custom",1,100],start:["Initial points","target","nbBlue",3,95],tracker:["Playback marker","play","purple",5.5,100],ne:["Nash equilibria","marker","nbRed",3.5,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",13,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",12,100]},Vu=()=>Object.fromEntries(Object.entries(ko).map(([e,n])=>[e,{show:!["start","field"].includes(e),ink:n[2],custom:ng[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),fo={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},Ku={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},Wi=e=>({...e==="cube"?{theta:75.736,phi:58.522}:{theta:75,phi:30},roll:0,scale:1}),ss=1,po="hybrid-preview-1",Hi="matching-pennies-rk4-1",Wu="square-replicator-rk4-1",Yi="outside-option-rk4-1",Hu="prism-replicator-rk4-1",Yu="cube-replicator-rk4-1",Xu="simplex-replicator-rk4-1",Xi="regularized-replicator-rk4-1",Qi="imitative-logit-rk4-1",ea="logit-rk4-1",ws="smith-rk4-1",ks="bnn-rk4-1",xs="projection-rk4-1",is="maynard-smith-rk4-1",na="ftrl-entropy-1",ta="mirror-prox-entropy-1",_s="projected-gradient-1",Qu=[po,Hi,Wu,Yi,Hu,Yu,Xu,Xi,Qi,ea,ws,ks,xs,is,na,ta,_s],Ee=(e,n)=>_0().min(e).max(n),nt=(e,n)=>pi().min(e).max(n),gn=S0(),er=Cu().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),zr=e=>nn(Object.keys(e)),tg=Ee(-999,999),jt=e=>Mr(tg).length(e),el=er.refine(e=>e.trim().length>0,"Missing game name"),Co={preset:zr(rt).optional(),name:el},xr=_n(2),Hs=_n(3),Qr=j0("kind",[xn({...Co,kind:_n("square"),dimensions:Nt([xr,xr]),coordinates:_n("bottom,right"),payoffs:Nt([jt(4),jt(4)])}),xn({...Co,kind:_n("prism"),dimensions:Nt([Hs,xr]),coordinates:_n("top,middle,right"),payoffs:Nt([jt(6),jt(6)])}),xn({...Co,kind:_n("cube"),dimensions:Nt([xr,xr,xr]),coordinates:_n("bottom,right,back"),payoffs:Nt([jt(8),jt(8),jt(8)]),adjT:Ee(-100,100).optional()}),xn({...Co,kind:_n("simplex"),dimensions:Nt([Hs,Hs]),coordinates:_n("top,middle,bottom"),payoffs:Nt([jt(9)])})]).superRefine((e,n)=>{e.preset&&rt[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function gi(e){const{name:n,shape:t,a:r}=rt[e];return nl(t,{preset:e,name:n,payoffs:r})}function rg(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return nl(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function nl(e,n){switch(e){case"square":return Qr.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return Qr.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return Qr.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return Qr.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function jr(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(rt[e.preset].a)}function og(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0)}function ra(e,n){return n.method==="steps"&&n.rule==="ftrl"?na:n.method==="steps"&&n.rule==="prox"?ta:n.method==="steps"&&n.rule==="pg"?_s:n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?is:po:n.method==="flow"&&n.flow==="bnn"?ks:n.method==="flow"&&n.flow==="smith"?ws:n.method==="flow"&&n.flow==="projection"?xs:n.method==="flow"&&n.flow==="logit"?ea:n.method==="flow"&&n.flow==="imit"?Qi:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?Xi:og(n)?e.kind==="simplex"?Xu:e.kind==="cube"?Yu:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(rt.outside.a)?Yi:Hu:e.preset==="pennies"&&!jr(e)?Hi:Wu:po}const Sc=nt(1,9999),Pc=Mr(Ee(0,1)).min(2).max(3),At=xn({show:gn,ink:zr(hi),custom:Cu().regex(/^#[0-9a-f]{6}$/i),alpha:nt(0,100),size:Ee(.25,5),dash:nn(["solid","dashed","dotted"]),marker:nn(["ring","disc","diamond","square"]),scheme:nn(["Flat","Ocean","Solar"])}),Lo=At.extend({size:Ee(1,13)}),Oc=At.extend({size:Ee(9,20)}),sg=xn({trace:At.extend({initial:gn}),orbits:At,field:At,start:Lo,tracker:Lo,ne:Lo,rest:Lo,response:At.extend({size:Ee(5,26)}),weight:Oc,border:At,grid:At,payoffLabels:Oc}),tl=1e3,ft=128,rl={dynamics:xn({method:nn(["flow","steps"]),flow:zr(Ki),expr:Mr(er).min(2).max(3),lambda:Ee(0,100),temp:Ee(.01,100),horizon:Ee(.1,100),resolution:nt(50,tl),rule:zr(os),step:Ee(1e-4,2),iterations:nt(1,1e3),noise:Ee(0,10),randomSeed:Sc}),initial:xn({p:Pc,group:nn(["single","sample","grid","interior","random","custom"]),dx:Ee(.025,1),dy:Ee(.025,1),dz:Ee(.025,1),ix:Ee(.025,.49),iy:Ee(.025,.49),number:nt(1,ft),seed:Sc,starts:Mr(Pc).max(ft)}),analysis:xn({orbits:gn,rest:gn,eqIndex:nt(0,100),precision:nt(2,6)}),view:xn({view:nn(["phase","history"]),theta:Ee(0,360),phi:Ee(0,360),roll:Ee(0,360).optional(),scale:Ee(.6,1.4),signpost:gn,depthCue:zr(Ku)}),playback:xn({time:Ee(0,1e3),speed:_n([.25,.5,1,2,4,8]),loop:gn,live:gn}),layout:xn({preview:gn,format:zr(fo),width:Ee(30,500),height:Ee(30,500),locked:gn,padding:nt(0,18),background:nn(["Paper","Ivory","Transparent"]),mono:gn,caption:gn}),text:xn({points:Ee(8,20),labels:gn,axisLabels:gn.optional(),ticks:gn,heading:er,axes:Mr(er).min(2).max(3),xtick:Ee(.05,1),ytick:Ee(.05,1),timeAxis:er,probAxis:er}),arrows:xn({heads:nt(0,6),tip:Ee(3,18),position:Ee(.05,.95),stagger:gn,density:nt(5,23),length:Ee(4,32),normalize:gn,vectorTip:Ee(2,18),origin:nn(["grid","seeds"])}),output:xn({outputLayout:nn(["view","paper"]),imageType:nn(["PNG","SVG"]),multiplier:_n([1,2,4]),file:er,filetype:nn(["PDF","SVG","PNG"]),dpi:_n([150,300,600,1200]),embed:gn,fps:_n([24,30,60]),seconds:nt(1,120),movie:nn(["H.264","ProRes 422"]),trail:nn(["Full orbit","Reveal over time"])})},ig=xn({format:_n("GameSeer"),version:_n(ss),engine:nn(Qu),game:Qr,...rl,layers:sg}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:a,coords:c}=mt(n.kind),u=(d,f)=>i.addIssue({code:"custom",path:d,message:f}),l=c().length;t.expr.length!==l&&u(["dynamics","expr"],"Expected "+l+" field components"),o.axes.length!==l&&u(["text","axes"],"Expected "+l+" axis labels");const p="Expected "+l+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");a(r.p)||u(["initial","p"],p),r.starts.forEach((d,f)=>{a(d)||u(["initial","starts",f],p)}),(r.group==="single"&&r.starts.length||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&u(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&u(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&u(["playback","time"],"Position outside the trajectory or invalid iteration"),e!==po&&e!==ra(n,t)&&u(["engine"],"The selected solver is incompatible with this game and dynamics.")}),Ec=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:fe(1-t,14));function as(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:a}=mt(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!jr(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(p=>[.5-p,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(p=>Ec(n(),p));if(e.group==="sample"&&o()){const p=e.game.preset==="rps"&&!jr(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return p.flatMap(d=>{const f=[d,(1-d)/2,(1-d)/2];return p.length===3?[f,[f[1],f[0],f[2]],[f[2],f[1],f[0]]]:[f]})}if(["sample","random"].includes(e.group)){const p=ji(e.seed);return xe(e.group==="sample"?8:e.number).map(()=>{const d=s().map(()=>fe(.03+.94*p(),4));return(r()||o())&&d[0]+d[1]>1&&(d[0]=fe(1-d[0],4),d[1]=fe(1-d[1],4)),o()&&(d[2]=fe(1-d[0]-d[1],4)||0),Ec(n(),d)})}const c=e.group==="interior",u=[],l=p=>{if(o()&&p.length===2&&(p=[...p,fe(1-p[0]-p[1],6)||0]),p.length===s().length){i(p)&&(!c||a(p))&&u.push(p);return}const d=p.length,f=c?[e.ix,e.iy,e.dz][d]:[e.dx,e.dy,e.dz][d];for(let m=c?f:0;m<=1-(c?f:0)+1e-7&&u.length<ft;m+=c?f*2:f)l([...p,fe(m,5)])};return l([]),u}function ol(e){return{...Wi(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:fo.column[1],height:fo.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:Vu(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"SVG",dpi:150}}function Sr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function sl(){return{...ag("jordan"),time:0}}function ag(e="pennies"){const n=gi(e),t=_t[n.kind][2],r={game:n,view:"phase",p:rt[e].p.slice(),method:"flow",flow:"rep",lambda:.15,temp:1,horizon:mi(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",expr:t.map(()=>""),orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...ol(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:Sr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=as(r),r}const il=256*1024;function al(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==ss)throw new Error("Unsupported experiment version. Expected version "+ss+".");if(!("engine"in e)||!Qu.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=ig.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function cg(e){const n=Object.fromEntries(Object.entries(rl).map(([t,r])=>[t,Object.fromEntries(Object.keys(r.shape).map(o=>[o,e[o]]))]));return e.axisLabels===e.labels&&delete n.text.axisLabels,e.roll===0&&delete n.view.roll,al({format:"GameSeer",version:ss,engine:ra(e.game,e),game:e.game,...n,layers:e.styles})}function oa(e){return JSON.stringify(cg(e),null,2)+`
`}function yi(e){if(new TextEncoder().encode(e).length>il)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:a,layout:c,text:u,arrows:l,output:p,layers:d}=al(n);return{game:t,...r,...o,...s,...i,roll:i.roll??0,...a,...c,...u,axisLabels:u.axisLabels??u.labels,...l,...p,styles:d}}const bi=e=>fe(e*100,1)+"%",Te=e=>"var(--"+e+")",cl=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function xo(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history",s=()=>t()?os[e.rule]:Ki[e.flow];function i(u){if(e.mono)return Te(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const p=e.styles.trace.scheme;return p==="Flat"?i("trace"):Te(p==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:Te(l.ink)}function a(){const u=t()?Math.round(e.time):e.time;return Ce(u/r())}function c(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,p=l*a(),d=Math.floor(p),f=u.track[d],m=u.track[Math.min(d+1,l)];return t()?u.track[Math.round(p)]:f.map((h,y)=>h+(p-d)*(m[y]-h))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:a,atTime:c}}function Jo(e,n){if(e.data==="Experiment")return oa(e);const{discrete:t,end:r}=xo(e),{coords:o}=mt(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const c=n.track,u=[[t()?"iteration":"t",...o()]];return c.forEach((l,p)=>u.push([fe(r()*p/(c.length-1),6),...l.map(d=>fe(d,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(c,u=!1)=>c.map(l=>({name:cl(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,a={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((c,u)=>[o()[u],c])),nash:n.ne,nashComponents:s(n.sets),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds};return e.data==="Points"?JSON.stringify(a,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const ug=`{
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
`,lg=`{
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
`,fg=`{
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
`,pg=`{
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
`,mg=`{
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
`,hg=`{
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
`,ul=I0({mode:nn(["explore","experiment","figure"]),explore:nn(["Game","Dynamics","Points","Analysis"]),figure:nn(["Layout","Labels","Style","Arrows"]),layer:nn(Object.keys(ko))}),Vo={mode:"explore",explore:"Game",figure:"Layout",layer:"trace"},ll=new URLSearchParams(location.search).get("portrait")??"",mo=new Map([["matching-pennies",ug],["costly-signaling",lg],["jordans-matching-pennies",fg],["good-rps",pg],["outside-option",dg],["harmonic-game",mg],["rock-paper-scissors",hg]]).get(ll),gg=new URL(".",location.href).pathname,cs="gameseer:"+gg+(mo?"portrait:"+ll+":":""),yg=performance.getEntriesByType("navigation")[0],fl=yg?.type==="reload";function pl(e){return mo?fl?sessionStorage.getItem(cs+e):null:localStorage.getItem(cs+e)}function bg(){try{const e=pl("experiment");if(e)return yi(e)}catch{}if(mo)return yi(mo)}function vg(){try{const e=ul.parse(JSON.parse(pl("preferences")??"null"));return fl?e:{...e,mode:Vo.mode,explore:Vo.explore}}catch{return Vo}}function dl(e){try{const n=mo?sessionStorage:localStorage;n.setItem(cs+"experiment",oa(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(cs+"preferences",JSON.stringify(ul.parse(e)))}catch{}}function ml(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function wg(e){if(e.size>il)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return yi(t)}const cr=Math.PI/180;function kg(e,n,t=0){const r=e*cr,o=n*cr,s=t*cr,i=Math.sin(r),a=Math.cos(r),c=Math.sin(o),u=Math.cos(o),l=Math.sin(s),p=Math.cos(s),d=[[-c,a*u,i*u],[u,a*c,i*c],[0,-i,a]].map(([b,k,w])=>[p*b-l*k,l*b+p*k,w]),[f,m,h]=d,y=([b,k,w])=>(b-=.5,k-=.5,w-=.5,[f[0]*b+m[0]*k+h[0]*w,f[1]*b+m[1]*k+h[1]*w,f[2]*b+m[2]*k+h[2]*w]),g=d.reduce((b,k,w)=>k[2]>1e-10?b|4>>w:b,0);return{theta:e,phi:n,roll:t,axes:d,project:y,nearest:g}}function xg(e,n,t,r,o){const s=n.length===6,[i,a]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),c=s?2/Math.sqrt(3):Math.SQRT2,u=g=>Math.abs(g)+c*Math.sqrt(Math.max(0,1-g*g)),l=Math.cos(Math.PI/8)+c*Math.sin(Math.PI/8),p=Math.max(c,u(e.axes[2][0])),d=Math.max(l,u(e.axes[2][1])),f=Math.max(1,Math.min(r/p,o/d)),m=t[0]-i*f,h=t[1]-a*f;return{map:g=>{const[b,k,w]=e.project(g);return[m+f*b,h+f*k,w]},size:f,ox:m,oy:h,cam:e,vertices:n,center:t,width:r,height:o}}const hl=e=>(e%360+360)%360;function _g([e,n,t],r){const o=l=>fe(hl(l/cr),12)%360,s=Math.hypot(t[0],t[1]),i=t[0]*Math.sin(r)-t[1]*Math.cos(r)<0?-1:1,a=s<1e-12?r:Math.atan2(i*t[0],-i*t[1]),c=([l,p])=>Math.cos(a)*l+Math.sin(a)*p,u=Math.atan2(-c(e),c(n));return[o(Math.atan2(i*s,t[2])),o(u),o(a)]}function zg({cam:e,size:n},t=1){return sa(e,1/(.78*n*t*cr))}function sa(e,n){let t=e.axes,r=[e.theta,e.phi,e.roll],o=0,s=0;return(i,a)=>{const c=i-o,u=a-s,l=Math.hypot(c,u);if(!l)return r;o=i,s=a;const p=c/l,d=u/l,f=l*n*cr,m=Math.cos(f),h=Math.sin(f);return t=t.map(([y,g,b])=>{const k=p*y+d*g,w=(m-1)*k+h*b;return[y+p*w,g+d*w,m*b-h*k]}),r=_g(t,r[2]*cr),r}}function Mg(e,n){const[t,r,o]=e.axes.map(s=>s[2]);return n?[[[0,2,4],-o,.12],[[1,3,5],o,.12],[[2,3,5,4],(Math.sqrt(3)*t+r)/2,.095],[[0,1,5,4],-r,.07],[[0,1,3,2],(-Math.sqrt(3)*t+r)/2,.055]]:[[[0,1,3,2],-t,.095],[[4,5,7,6],t,.095],[[0,1,5,4],-r,.055],[[2,3,7,6],r,.055],[[0,2,6,4],-o,.125],[[1,3,7,5],o,.125]]}function Ys(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Zn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function Sg(e,n,t=1){const r=[],o=e.length-1;let s=0,i,a=e[0],c=0;for(let u=1;u<=o;u++){const l=e[u-1],p=e[u],d=Math.floor((u-1)*t/o),f=n?Math.max(1,Math.ceil(Math.abs(p[2]-l[2])*n)):1;for(let m=1;m<=f;m++){const h=m===f?p:fn(l,p,m/f),y=(u-1+m/f)/o,g=n?Math.round((a[2]+h[2])*n/2):0;(!i||g!==i.z||d!==i.tone)&&(i={z:g,tone:d,offset:s,points:[a],times:[c]},r.push(i)),i.points.push(h),i.times.push(y),s+=Zn(a,h),a=h,c=y}}return r}const tn=e=>fe(e[0],3)+" "+fe(e[1],3);function vi({points:e,times:n}){let t="M"+tn(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+tn(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const a=i+s>>1;n[a]<=o?s=a:i=a}return t.slice(0,r[s])+"L"+tn(fn(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function Pg(e){const n=[],t=[],r=1.25*e;function o(a,c,u=!1,l="solid"){const p={width:c,reveal:u,dash:l,cuts:[],runs:[],heads:[],length:0};n.push(p);for(let d=1;d<a.length;d++){const f=a[d-1],m=a[d],h=Zn(f,m),y=p.length;p.length+=h,!(h<.002)&&t.push({p:f,q:m,len:h,path:p,start:y,i:d,count:a.length-1,dx:m[0]-f[0],dy:m[1]-f[1],left:Math.min(f[0],m[0]),right:Math.max(f[0],m[0]),top:Math.min(f[1],m[1]),bottom:Math.max(f[1],m[1])})}return p}function s(a,c){return a.dash==="solid"||(a.dash==="dashed"?c%10<=6:c%5<=1)}function i(){t.sort((a,c)=>a.left-c.left);for(let a=0;a<t.length;a++){const c=t[a];for(let u=a+1;u<t.length;u++){const l=t[u];if(l.left>c.right)break;if(l.top>c.bottom||l.bottom<c.top||c.path===l.path&&Math.abs(c.i-l.i)<2)continue;const p=c.dx*l.dy-l.dx*c.dy;if(Math.abs(p)<1e-6)continue;const d=l.p[0]-c.p[0],f=l.p[1]-c.p[1],m=(d*l.dy-f*l.dx)/p,h=(d*c.dy-f*c.dx)/p;if(m<0||m>1||h<0||h>1)continue;const y=c.start+c.len*m,g=l.start+l.len*h;if(c.path===l.path&&Math.abs(y-g)<16*e)continue;const b=c.p[2]+m*(c.q[2]-c.p[2])-l.p[2]-h*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const k=b>0?c:l,w=b>0?l:c,z=b>0?g:y;if(!s(k.path,b>0?y:g))continue;const _=Math.abs(p)/(c.len*l.len),x=Math.min(4*e+r,(r+k.path.width*.5)/Math.max(_,.44))+w.path.width*.45,P=k.path.reveal?(k.i-1+(b>0?m:h))/k.count:0;w.path.cuts.push({lo:z-x,hi:z+x,time:P})}}for(const a of n){a.cuts.sort((u,l)=>u.lo-l.lo);const c=[];for(const u of a.cuts){const l=c.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):c.push(u)}a.cuts=c}return n}return{add:o,compute:i}}function Og(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,a=0;for(let c=1;c<t.length;c++){const u=t[c-1],l=t[c],p=Zn(u,l),d=i+p;if(!p)continue;let f=i;for(;f<d;){for(;a<n.length&&n[a].hi<=f;)a++;const m=n[a];if(m&&m.lo<=f){s=null,f=Math.min(d,m.hi);continue}const h=Math.min(d,m?m.lo:1/0);if(!s){const g=(f-i)/p;s={offset:f,points:[f===i?u:fn(u,l,g)],times:[r[c-1]+g*(r[c]-r[c-1])]},o.push(s)}const y=(h-i)/p;s.points.push(h===d?l:fn(u,l,y)),s.times.push(r[c-1]+y*(r[c]-r[c-1])),f=h}i=d}return o}function Eg(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let a=0;for(let c=0;c<r.length;c++){let u=function(w){const z=y?f.filter(x=>x.time<=w):f,_=i?Ce(w,l.times[0],l.times.at(-1)):1;if(!(g===z.length&&k===_)){if(k=_,g!==z.length){g=z.length;const x=Og(l,z);if(b=x.map(vi),m){for(;h.length<b.length;){const P=p.cloneNode(!1);h.at(-1).after(P),h.push(P)}x.forEach((P,S)=>we(h[S],"stroke-dashoffset",-P.offset))}}m?h.forEach((x,P)=>we(x,"d",b[P]?.(_)||"")):we(p,"d",b.map(x=>x(_)).join(""))}};const{run:l,node:p}=r[c],d=r[c+1]?.run.offset??t.length;for(;a<o.length&&o[a].hi<=l.offset;)a++;const f=[];for(let w=a;w<o.length&&o[w].lo<d;w++)o[w].hi>l.offset&&f.push(o[w]);if(!f.length&&!i){we(p,"d",vi(l)(1));continue}const m=t.dash!=="solid",h=[p],y=f.some(w=>w.time>0);let g=-1,b=[],k;y||i?n.push(u):u(1)}for(const{node:c,pos:u,time:l}of s){const p=o.filter(f=>f.lo-2<u&&u<f.hi+2),d=f=>we(c,"visibility",f>=l&&!p.some(m=>m.time<=f)?"visible":"hidden");i||p.some(f=>f.time>0)?n.push(d):p.length&&d(1)}}}function ia(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function a(c){c&&((o.sub!=null||o.sup!=null)&&i(),o.base+=c)}for(const c of t.matchAll(r)){if(a(t.slice(s,c.index)),c[1])a(c[1]);else{const u=c[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=c[3]??c[4]}s=c.index+c[0].length}return a(t.slice(s)),n}function wi(e,n){for(const{base:t,sub:r,sup:o}of ia(n))e.append(t),(r||o)&&e.append(B("span","ga-scripts",r?B("sub","",r):null,o?B("sup","",o):null));return e}function Ig(e,n,t){const r=ia(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,a,c)=>i?_e(e,"tspan",{x:o,y:a*t,"font-size":t*c},i).getComputedTextLength():0;for(const{base:i,sub:a,sup:c}of r)o+=s(i,0,1),o+=Math.max(s(a,.28,.72),s(c,-.42,.72));return o}function Ic(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(fe(t,4));return[...n,1]}const $c=new WeakMap;function $g({corners:e,edges:n,kind:t},r,o,s){const i=$c.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const a=Ic(s?.25:r),c=Ic(o),u=a.slice(1,-1),l=[];if(s||t==="square"){for(const d of u)l.push([[d,0],[d,1]]);for(const d of c.slice(1,-1))l.push([[0,d],[1,d]])}else if(t==="simplex")for(let d=0;d<3;d++){const f=e[d],m=e[(d+1)%3],h=e[(d+2)%3];for(const y of u)l.push([fn(m,f,y),fn(h,f,y)])}else for(const[d,f,,m]of n){const h=e[d],y=e[f];if(t==="prism"){if(m!==0||h[2]!==0)continue;for(const g of u){const b=fn(h,y,g);l.push([[h[0],h[1],g],[y[0],y[1],g]],[b,[b[0],b[1],1]])}}else for(let g=0;g<h.length;g++)if(!(g===m||h[g]!==0))for(const b of u){const k=h.slice(),w=y.slice();k[g]=b,w[g]=b,l.push([k,w])}}const p={tx:a,ty:c,lines:l};return $c.set(e,{dx:r,dy:o,history:s,grid:p}),p}function gl(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function Ng(e,n,{panel:t,focus:r,movieMode:o,activeEdit:s,editCaption:i}){const{sq:a,prism:c,sym:u,flat:l,coords:p,validPoint:d}=mt(e.game.kind),{show:f,discrete:m,end:h,history:y,currentRule:g,ink:b,progressAtTime:k,atTime:w}=xo(e);function z(M){return c()?[1-M[0]-.5*M[1],Math.sqrt(3)/2*M[1],M[2]]:M}function _(M){const{project:O}=M;return j=>O(z(j))}function x(M,O,j,q){const G=e.origin==="grid",V=O?Ce(Math.floor(j/13),1,e.density):Ce(Math.round(e.density/4),2,6),se=xe(V).map(te=>(te+.5)/V);let ae;G?u()?ae=xe(V).flatMap(te=>xe(V-te).map(ue=>[(te+1/3)/V,(ue+1/3)/V,(V-te-ue-2/3)/V])):O?ae=se.flatMap(te=>se.map(ue=>[te,ue])):ae=se.flatMap(te=>se.flatMap(ue=>se.map(Ke=>[te,ue,Ke]))).filter(d):ae=[e.p,...n.seeds.filter(te=>te.join(",")!==n.at)];const W=ae.map(te=>{const ue=n.field(te),Ke=M(te),le=M(te.map((oe,Se)=>oe+.01*ue[Se]));return[Ke,le,Zn(Ke,le)]}),U=Math.max(1e-8,...W.map(te=>te[2])),Q=q*Math.min(e.length,O&&G?j/V*.81:45);let ce="",me="";for(const[[te,ue],[Ke,le],oe]of W){if(oe<U*1e-5)continue;const Se=Q*(e.normalize?1:oe/U),je=(Ke-te)/oe,Ae=(le-ue)/oe,Re=Math.min(Se*.87,e.vectorTip*q),kn=G?.48:0,wr=te+(1-kn)*Se*je,he=ue+(1-kn)*Se*Ae,ge=wr-Re*je,ke=he-Re*Ae,qe=[ge+.2*Re*je,ke+.2*Re*Ae];ce+="M"+tn([te-kn*Se*je,ue-kn*Se*Ae])+"L"+tn(qe),me+="M"+tn(qe)+"L"+tn([ge+Ae*Re*.2,ke-je*Re*.2])+"L"+tn([wr,he])+"L"+tn([ge-Ae*Re*.2,ke+je*Re*.2])+"Z"}return{shafts:ce,heads:me}}const P=Sn.querySelector("svg");function S(M,O,j){const q=!!M&&e.signpost&&t!=="export";if(Sn.hidden=!q,!q)return;const G=Sn.parentElement.getBoundingClientRect(),V=G.width<450?4:10,se=O.left+(O.width-N*ee)/2-G.left-V,ae=G.bottom-3-O.top-(O.height-F*ee)/2,W=he=>[se+he[0]*ee,ae-he[1]*ee];let U=G.width<415?82:G.width<530?98:112;for(const[he,ge]of j){const ke=W(he),qe=W(ge),Fn=(ke[1]-ke[0])/(qe[0]-ke[0]-qe[1]+ke[1]),et=Math.min(Math.max(...ke),Math.max(...qe),Fn>0&&Fn<1?Math.max(...fn(ke,qe,Fn)):1/0);U=Math.min(U,et+2)}for(const he of ve.querySelectorAll("[data-pay-label]")){const ge=he.getBoundingClientRect();U=Math.min(U,Math.max(ge.left-G.left-V,G.bottom-ge.bottom-3))}const Q=Math.max(62,Math.floor(U)),ce=Q/2,me=ce-(Q<80?15:19),te=[e.game.kind,e.theta,e.phi,e.roll,Q,V].join(",");if(Sn.dataset.view===te)return;Sn.dataset.view=te,Object.assign(Sn.style,{width:Q+"px",height:Q+"px",left:V+"px"}),we(P,"viewBox","0 0 "+Q+" "+Q),P.replaceChildren();const ue=M.cam.axes,Ke=z([0,0,0]),le=p().map((he,ge)=>{const qe=z(xe(3).map(et=>+(ge===et))).map((et,kr)=>et-Ke[kr]),Fn=xe(3).map(et=>Ut(qe.map((kr,Ls)=>kr*ue[Ls][et])));return{name:he,v:Fn,color:Te(["x","y","gold"][ge])}}).sort((he,ge)=>he.v[2]-ge.v[2]);He(Sn,"Rotate "+p().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const oe=(he,ge)=>[ce+ge*he[0],ce+ge*he[1]],Se=(he,ge,ke,qe,Fn=1,et="none")=>_e(P,"line",{x1:he[0],y1:he[1],x2:ge[0],y2:ge[1],stroke:ke,"stroke-linecap":"round","stroke-width":qe,opacity:Fn,"stroke-dasharray":et}),je=(he,ge,ke,qe="none")=>_e(P,"circle",{cx:he[0],cy:he[1],r:ge,fill:ke,stroke:qe,"stroke-width":1.2}),Ae=[ce,ce],Re=xe(49).map(he=>{const ge=2*Math.PI*he/48;return ue[0].map((ke,qe)=>ke*Math.cos(ge)+ue[1][qe]*Math.sin(ge))}),kn=Re.map(he=>oe(he,me*.92));_e(P,"polygon",{points:kn.map(tn).join(" "),fill:Te("accent"),"fill-opacity":.06});for(const he of[!1,!0]){let ge="";for(let ke=1;ke<kn.length;ke++)Re[ke][2]+Re[ke-1][2]>0===he&&(ge+="M"+tn(kn[ke-1])+"L"+tn(kn[ke]));_e(P,"path",{d:ge,fill:"none",stroke:Te("axis"),"stroke-width":he?1.1:.85,opacity:he?.48:.23})}for(const{v:he,color:ge}of le){const ke=oe(he,-me*.91);Se(Ae,ke,ge,1.25,.52,"2 3.5"),Zn(ke,Ae)>8&&je(ke,2.1,Te("paper"),ge)}const wr=[];for(const{name:he,v:ge,color:ke}of le){const qe=Math.hypot(ge[0],ge[1]),Fn=qe>.001?[ge[0]/qe,ge[1]/qe]:[.74,.68],et=oe(ge,me),kr=Math.min(8,me*qe*.62);me*qe>=7?(Se(Ae,oe(Fn,me*qe-kr*.65),ke,Q<80?1.65:2),_e(P,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:ke,transform:"translate("+tn(et)+") rotate("+Math.atan2(Fn[1],Fn[0])*180/Math.PI+") scale("+kr/8+")"})):je(Ae,5.6,Te("paper"),ke);const Ls=Math.max(14,me*qe+(Q<80?8:10));let Za=[],Ca=1/0;for(const La of[0,.45,-.45,.85,-.85,1.3,-1.3]){const Ra=Math.atan2(Fn[1],Fn[0])+La,Rs=oe([Math.cos(Ra),Math.sin(Ra)],Ls),Da=Math.abs(La)+10*wr.filter($o=>Zn(Rs,$o.p)<14).length+4*le.filter($o=>$o.name!==he&&Zn(Rs,oe($o.v,me))<10).length;Da<Ca&&(Za=Rs,Ca=Da)}wr.push({name:he,color:ke,p:Za})}je(Ae,3.3,Te("ink"),Te("paper"));for(const{p:he,name:ge,color:ke}of wr)_e(P,"text",{x:he[0],y:he[1]+.5,fill:ke,"font-size":Q<80?13:16,"font-weight":600,"font-style":"italic","font-family":Te("serif"),"text-anchor":"middle","dominant-baseline":"central"},ge)}const E=ve.getBoundingClientRect(),I=Ye(".gs-main").classList.contains("ga-paper-grid")?gl(e):null,N=I?.W??E.width,F=I?.H??E.height;if(N<40||F<40||!E.width||!E.height)return null;ve.replaceChildren(),we(ve,"viewBox","0 0 "+N+" "+F),I?we(ve,"text-rendering","geometricPrecision"):ve.removeAttribute("text-rendering"),He(ve,e.game.name+" · "+g()+" · "+(y()?"Strategy history":_t[e.game.kind][1]+" phase portrait"));const C=y()||l();C&&(Sn.hidden=!0);const R=I?Math.min(F,N)*e.padding/100:8,K=!I&&(N<398||F<338),T=K?.92:1,Z=I?.font??Ce(e.points*1.1*T,11,K?14:20),re=Te("serif"),ee=Math.min(E.width/N,E.height/F),be=e.labels,Le=be?e.heading.trim():"",Ve=e.caption?e.game.name+" · "+g():"",dn=t!=="export"&&!r;s?qo.querySelectorAll("button").forEach(M=>M.remove()):qo.replaceChildren();const wn=be?Math.max(25,Z*2.15):Math.max(0,Z+4-R),On=I&&be?Math.max(R,Z*.7):R,mn=On+wn+3,Un=R+6;function En(M,O,j,q,G,V,se,ae=!1,W={}){if(s?.dataset.plotKey===j)return;const U=String(j.startsWith("axes.")?e.axes[Number(j.slice(5))]:e[j]).trim(),Q=!U&&j==="heading";if(Q&&!dn)return;const ce=U||G;let me=0;if(!Q){const ue=W.italic??(!y()&&j.startsWith("axes.")),Ke=Et(0,0,"",V,W.fill||Te("ink"),"start",{"data-label":j,opacity:W.opacity??1,"font-weight":j==="heading"?600:W.weight||400,"font-style":ue?"italic":"normal","xml:space":"preserve"}),le=Ig(Ke,ce,V),oe=Math.min(1,Math.max(12,se)/Math.max(1,le));me=le*oe,W.anchor==="end"&&(M-=me/2),W.anchor==="start"&&(M+=me/2),ae||(M=Ce(M,me/2+3,N-me/2-3)),we(Ke,"transform","translate("+M+" "+O+")"+(ae?" rotate(-90)":"")+" scale("+oe+" "+Math.max(.82,oe)+") translate("+-le/2+" 0)")}if(t==="export")return;M=M*ee+(E.width-N*ee)/2,O=O*ee+(E.height-F*ee)/2;const te=Fe(Q?ce:"",()=>i(j,q,te,M,O),"ga-editable"+(Q?" ga-placeholder":""),Q?"edit":"");He(te,"Edit "+q.toLowerCase()),te.dataset.plotKey=j,te.onpointerdown=ue=>{s&&ue.preventDefault()},te.style.left=M+"px",te.style.top=O+"px",Q||(te.style.width=me*ee+10+"px",te.style.height=V*1.3*ee+3+"px"),te.style.transform="translate(-50%,-50%)"+(ae?" rotate(-90deg)":""),qo.append(te)}function Et(M,O,j,q=Z,G=Te("ink"),V="middle",se={}){return _e(ve,"text",{x:M,y:O,fill:G,"font-family":re,"font-size":q,"text-anchor":V,"dominant-baseline":"central",...se},j)}function dr(M,O,j,q){const G=Et(M,O,Ve,q,Te(Le?"quiet":"ink")),V=G.getComputedTextLength();V>j&&(we(G,"font-size",Math.max(10,q*j/V)),G.getComputedTextLength()>j&&(we(G,"textLength",j),we(G,"lengthAdjust","spacingAndGlyphs")));const se=Math.min(V,j),ae=Ce(M,(N-j+se)/2,(N+j-se)/2);return we(G,"x",ae),ae+se/2}const yt=u()&&!y(),mr=(e.axisLabels??be)&&C&&!yt,Wn=!y()&&f("payoffLabels"),It=mr&&e.ticks,Hn=Ce(e.styles.payoffLabels.size*T,9,K?15:20),hr=K?Math.min(Z,11.5):Z,gr=.7*Hn+Math.max(8,It?.7*hr:0)+2,yr=Wn&&a()?gr+.4*Hn:0,A=Z*1.29,D=(It?Z*1.56:0)+(mr?Z*1.76:0),H=It?Z*(e.ytick.toString().length>4?3.25:2.6)+12:0;let L=R+H+(mr?A*1.33:12),J=N-R-12,ie=F-Un-D-yr,pe=mn+7+yr;if(y()&&(pe+=Z*2.2,J-=8),a()&&!y()){const M=Math.max(24,Math.min(J-L,ie-pe));L+=(J-L-M)/2,J=L+M,pe+=(ie-pe-M)/2,ie=pe+M}if(yt){const M=Wn?Hn*1.75:8,O=Math.min(N-2*R-2*(Wn?Math.max(30,Hn*2.2):11),(F-mn-Un-2*M-14)*2/Math.sqrt(3));L=(N-O)/2,J=L+O,pe=mn+(F-mn-Un-O*Math.sqrt(3)/2)/2,ie=pe+O*Math.sqrt(3)/2}const Ne=J-L,Qe=ie-pe,cn=C&&!I?(L+J)/2:N/2,$t=2*Math.min(cn,N-cn)-2*R-12,zn=On+wn/2;if(Ve&&!Le){const M=be?zn:(R+wn)/2,O=dr(cn,M,Math.max(30,N-2*R-(be?64:12)),Z);be&&En(O+16,M,"heading","Plot title","",Z,30)}else be&&En(cn,zn-(Ve?Z*.46:0),"heading","Plot title","Add title",Z*1.3,$t),Ve&&dr(cn,On+wn*.86,Math.max(30,$t),Math.max(11,Z*.91));const In=M=>[L+M[0]*Ne,ie-M[1]*Qe];let de=yt?M=>In([M[1]+M[0]/2,M[0]]):In,Yn=()=>0,qn=null;if(!C){const M=Wn?Math.max(108,Hn*9.1):38,O=Wn?Math.max(78,Hn*4.8):45,j=kg(e.theta,e.phi,e.roll),q=[N/2,mn+(F-mn-Un)/2];qn=xg(j,n.corners.map(z),q,e.scale*(N-2*R-M),e.scale*(F-mn-Un-O)),de=V=>qn.map(z(V)).slice(0,2);const G=_(j);Yn=V=>G(V)[2]}const $n=(M,O)=>{const j=(ie-O)/Qe,q=(M-L)/Ne-j/2;return[j,q,1-j-q]},Ht={W:E.width,H:E.height,zoom:ee,left:L,yt:pe,span:Ne,rise:Qe,planar:C,project:de,triangle:yt,fromTriangle:$n,cameraFrame:qn},Xn=[],Qn=new Set,An=[],hn=!C&&e.depthCue==="gaps"?Pg(T):null,un=!C&&e.depthCue==="shade",br=C?[]:Mg(qn.cam,c()),Dr=M=>n.corners[M],Ur=C?[]:n.corners.map(M=>qn.map(z(M))),Yt=Ur.map(M=>M[2]),Ma=C?1:Math.max(...Yt),Sa=C?-1:Math.min(...Yt),Oo=M=>Ce(.65+.92*(2*M-Ma-Sa)/(Ma-Sa)),Pa=(M,O,j)=>un?.25+.75*Oo((Yt[M]+Yt[O])/2):hn&&j<0?.31:1;function Oa(M,O){e.background==="Transparent"?M["stroke-opacity"]*=O:M.stroke="color-mix(in srgb,"+M.stroke+" "+bi(O)+","+Te("paper")+")"}const Xt=(M,O=e.styles[M].size,j=b(M))=>({fill:"none",stroke:j,"stroke-width":Math.max(.35,O*T),"stroke-opacity":e.styles[M].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[M].dash]||"none"});function Ea(M,O,j,q,G){return _e(ve,"line",{x1:M[0],y1:M[1],x2:O[0],y2:O[1],...Xt(j,q,G)})}function Ia(M,O,j,q,G=b(j),V=ve){const se=q*T/5,ae=Math.atan2(O[1]-M[1],O[0]-M[0])*180/Math.PI;return _e(V,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+tn(O)+") rotate("+ae+") scale("+se+")",fill:G,opacity:e.styles[j].alpha/100})}function Qt(M,O,j={},q=ve,G=1){const V=e.styles[O==="lead"?"start":O],se=V.size*T*G,ae=b(O),W=_e(q,"g",{transform:"translate("+tn(M)+")",opacity:V.alpha/100,...j});Qn.size&&["rest","ne","border"].includes(O)&&[...Qn].some(Q=>Zn(M,de(n.corners[Q]))<.01)&&An.push(W);const U={fill:V.marker==="ring"?Te("paper"):ae,stroke:V.marker==="ring"?ae:Te("paper"),"stroke-width":Math.max(1.25,1.55*T)};return["diamond","square"].includes(V.marker)?_e(W,"rect",{x:-se*.74,y:-se*.74,width:se*1.48,height:se*1.48,rx:.7,transform:V.marker==="diamond"?"rotate(45)":"",...U}):_e(W,"circle",{r:se,...U}),W}const{tx:cf,ty:uf,lines:lf}=$g(n,e.xtick,e.ytick,y());function Is(){if(f("grid"))for(const[M,O]of lf)Ea(de(M),de(O),"grid")}if(yt){const M=n.corners.map(de);_e(ve,"polygon",{points:M.map(O=>O.join(",")).join(" "),fill:"transparent","data-plane":"true"}),Is(),f("border")&&_e(ve,"polygon",{points:M.map(O=>O.join(",")).join(" "),...Xt("border")})}else if(C){if(_e(ve,"rect",{x:L,y:pe,width:Ne,height:Qe,fill:"transparent","data-plane":"true"}),Is(),It){let M=-1/0;for(const O of cf){if(Wn&&(O===0||O===1))continue;const j=L+O*Ne;O>0&&O<1&&(j-M<Z*2.65||J-j<Z*2.45)||(M=j,Et(j,ie+yr+Z*1.19,""+fe(O*(y()?h():1),3),hr,Te("quiet")))}M=1/0;for(const O of uf){if(Wn&&(O===0||O===1))continue;const j=ie-O*Qe;O<1&&(M-j<Z*1.38||j-pe<Z*1.28)||(M=j,Et(L-10,j,""+O,hr,Te("quiet"),"end"))}}if(mr){const M=It?Z*2.64:Z*1.1,O=L-H-A*.48,j=(ie+pe)/2,q=y()?e.probAxis:e.axes[1];En((L+J)/2,ie+yr+M,y()?"timeAxis":"axes.0","X-axis label",y()?m()?"Iteration":"Time":"x",A,Ne);const G=y()||ia(q||"").map(V=>V.base).join("").length>1;En(O,j,y()?"probAxis":"axes.1","Y-axis label",y()?"Probability":"y",A,G?Qe:A*1.7,G)}f("border")&&_e(ve,"rect",{x:L,y:pe,width:Ne,height:Qe,...Xt("border")})}else{if(un)for(const[M,O,j]of br)O>=-1e-7||_e(ve,"polygon",{points:M.map(q=>tn(Ur[q])).join(" "),fill:Te(e.mono?"black":"axis"),"fill-opacity":j,"data-depth-face":M.join("-")});if(Is(),f("border"))for(const[M,O,j]of n.edges){const q=Ys(br,M,O),G=[Ur[M],Ur[O]],V=Xt("border");V["stroke-opacity"]*=Pa(M,O,q);const se=_e(ve,"path",{...V,"data-edge":q});hn&&V["stroke-opacity"]?hn.add(G,V["stroke-width"],!1,e.styles.border.dash).runs.push({node:se,run:{points:G,times:[0,1],offset:0}}):we(se,"d","M"+tn(G[0])+"L"+tn(G[1])),q>0&&(j!==0||!e.rest||!f("rest")||!n.restSets.length)&&(Xn.push(se),Qn.add(M),Qn.add(O))}}const $s=!C&&(un||f("ne")&&n.sets.length||e.rest&&f("rest")&&n.restSets.length),Eo=$s?hn?12:un?32:96:0,qr=new Map,Gr=[],vr=$s?_e(ve,"g",{"data-scene":"depth"}):null,Ns=M=>$s?(qr.has(M)||qr.set(M,_e(null,"g",{"data-depth":M})),qr.get(M)):ve,js=M=>[...de(M),Yn(M)],Br=M=>Ns(Math.round(Yn(M)*Eo));function ff(M,O){let j;Gr.push(q=>{const G=q>=O;G!==j&&(we(M,"visibility",G?"visible":"hidden"),j=G)})}function Ts(M,O,{color:j=b(O),width:q,arrows:G=!1,index:V=-1,dash:se,rear:ae=!1}={}){if(M.length<2)return;const W=O==="orbits"&&o()&&e.trail==="Reveal over time",U=G&&!e.mono&&e.styles[O].scheme!=="Flat",Q=e.styles[O].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ce=U?Math.min(20,M.length-1):1,me=le=>{if(!U)return j;const oe=le/(ce-1||1)*2,Se=Math.min(1,Math.floor(oe));return"color-mix(in srgb,"+Te(Q[Se])+" "+bi(1-(oe-Se))+","+Te(Q[Se+1])+")"},te=hn&&e.styles[O].alpha>0?hn.add(M,Xt(O,q)["stroke-width"],W,e.styles[O].dash):null;for(const le of Sg(M,Eo,ce)){const oe=Xt(O,q,me(le.tone));if(un&&G){const Re=Oo(le.z/Eo);oe["stroke-width"]*=.76+.41*Re,Oa(oe,.25+.75*Re)}else ae&&Oa(oe,.58);se&&(oe["stroke-dasharray"]=se),oe["stroke-dasharray"]!=="none"&&Object.assign(oe,{"stroke-dashoffset":-le.offset});const Se=_e(Ns(le.z),"path",{...oe,"data-curve":O});if(te){te.runs.push({run:le,node:Se});continue}const je=vi(le);if(!W){we(Se,"d",je(1));continue}let Ae;Gr.push(Re=>{const kn=Ce(Re,le.times[0],le.times.at(-1));kn!==Ae&&(we(Se,"d",je(kn)),Ae=kn)})}if(!G||!e.heads)return;const ue=[0];for(let le=1;le<M.length;le++)ue.push(ue[le-1]+Zn(M[le],M[le-1]));const Ke=ue.at(-1);if(!(Ke<15))for(let le=0;le<e.heads;le++){const oe=e.stagger&&V>=0?V*.381966%1:0,Se=Ke*(le+(e.position+oe)%1)/e.heads,je=ue.findIndex(Re=>Re>=Se);if(je<=0)continue;const Ae=Ia(M[je-1],M[je],O,e.tip*(O==="trace"?1.3:1),me(Math.floor((je-1)*ce/(M.length-1))),Ns(Math.round(M[je][2]*Eo)));un&&we(Ae,"opacity",e.styles[O].alpha/100*(.25+.75*Oo(M[je][2]))),te?te.heads.push({node:Ae,pos:ue[je],time:W?je/(M.length-1):0}):W&&ff(Ae,je/(M.length-1))}}if(y()){const M=n.line(n.track),O=p().map((W,U)=>e.axes[U]||W),j=c()?[1,3,2]:[1,2,3],q=W=>Te(e.mono?"ink":"player"+j[W]),G=Math.min(77,(N-2*R)/O.length);O.forEach((W,U)=>{const Q=N/2+G*(U-(O.length-1)/2),ce=Ea([Q-21,mn+9],[Q-8,mn+9],"trace",2,q(U)),me=e.mono?["none","5 3","1 4"][U]:null;if(me&&we(ce,"stroke-dasharray",me),En(Q-2,mn+9,"axes."+U,p()[U]+" variable label",W,Z*1.15,G-26,!1,{italic:!0,anchor:"start",fill:q(U)}),n.active&&f("trace")){const te=M.map((ue,Ke)=>In([Ke/(M.length-1),ue[U]]));Ts(te,"trace",{color:q(U),dash:me})}});const V=_e(ve,"g",{visibility:n.active&&f("tracker")?"visible":"hidden"});_e(V,"line",{x1:0,x2:0,y1:pe,y2:ie,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const se=O.map((W,U)=>_e(V,"circle",{cx:0,r:e.styles.tracker.size*T,fill:q(U),stroke:Te("paper"),"stroke-width":1.5}));return{...Ht,playMarker:()=>{const W=k();Gr.forEach(U=>U(W)),we(V,"transform","translate("+(L+Ne*W)+" 0)"),w(n).forEach((U,Q)=>we(se[Q],"cy",ie-U*Qe))}}}if(f("field")&&!n.diagnostic){const{shafts:M,heads:O}=x(de,C,Ne,T);_e(ve,"path",{"data-field":"shafts",d:M,...Xt("field")}),_e(ve,"path",{"data-field":"heads",d:O,fill:b("field"),opacity:e.styles.field.alpha/100}),vr&&ve.append(vr)}function $a(M,O,j=-1){if(M.length<2)return;const q=(o()?n.line(M):n.portrait(M)).map(js);Ts(q,O,{arrows:!0,index:j})}f("orbits")&&n.paths.forEach((M,O)=>{(n.at!==M[0].join(",")||!f("trace"))&&$a(M,"orbits",O)}),f("trace")&&$a(n.track,"trace");const As=[];function pf(M,O,j,q){const G=M-N/2,V=O-mn-(F-mn-Un)/2,se=G<0?-1:1,ae=V<0?-1:1,W=Math.abs(G)>Math.abs(V)*1.3,U=se*(j/2+7),Q=ae*(q/2+7),ce=ae*(q+1),me=W?[[U,0],[U,ce],[U,-ce],[0,Q]]:[[0,Q],[0,Q+ce],[U,0],[U,ce]];me.push([0,-Q],[-U,0],[-U,ce],[U,-ce],[-U,-ce]);let te=[],ue=1/0;for(const[Ke,le]of me){const oe=Ce(M+Ke,j/2+3,N-j/2-3),Se=Ce(O+le,mn+q/2,F-q/2-3);let je=Math.hypot(oe-M-Ke,Se-O-le);for(const Ae of As){const Re=(j+Ae.w)/2-Math.abs(oe-Ae.x),kn=(q+Ae.h)/2-Math.abs(Se-Ae.y);Re>.01&&kn>.01&&(je+=100+Re*kn)}if(Ur.some(([Ae,Re])=>Math.abs(oe-Ae)<j/2+6&&Math.abs(Se-Re)<q/2+6)&&(je+=80),je<ue&&(te=[oe,Se],ue=je),ue===0)break}return te}function Na(M,O,j,q,G,V,se,ae=.88){const W=Et(M,O,j,q,V,"middle",{"font-family":hf+", Gentium, serif","font-weight":Ua[G].weight,"font-kerning":"none",[Ua[G].attribute]:"",opacity:e.styles[G].alpha/100});let U=W.getBBox();if(U.width>N*.37&&(we(W,"font-size",Math.max(9,q*(N*.37)/U.width)),U=W.getBBox()),G==="payoffLabels"&&!C){const[ce,me]=pf(M,O,U.width+7,U.height+4);we(W,"x",ce),we(W,"y",me),U=W.getBBox()}else(U.x<5||U.x+U.width>N-5)&&(we(W,"x",Ce(M,U.width/2+5,N-U.width/2-5)),U=W.getBBox());const Q=_e(null,"rect",{x:U.x-3.5,y:U.y-1,width:U.width+7,height:U.height+2,rx:3,fill:se,opacity:ae*e.styles[G].alpha/100});ve.insertBefore(Q,W),As.push({x:U.x+U.width/2,y:U.y+U.height/2,w:U.width+7,h:U.height+4})}const df=M=>n.at===M.join(",");f("start")&&n.seeds.forEach(M=>{(!df(M)||!f("trace"))&&Qt(de(M),"start",{},Br(M))}),f("border")&&n.corners.forEach((M,O)=>{const q=hn&&br.every(([G,V])=>!G.includes(O)||V<-1e-7)?.31:un?.24+.76*Oo(Yt[O]):1;Qt(de(M),"border",{"data-corner":O,opacity:q*e.styles.border.alpha/100},Br(M),2.2)});const Fs=.9,Io=new Map;if(f("ne")){for(const M of n.sets)if(!M.area)for(const O of[M.points[0],M.points.at(-1)])Io.set(O.join(","),O)}function ja(M,O){for(const j of M){if(O==="rest"&&f("ne")&&n.sets.includes(j))continue;if(j.area){if(j.region==="ruled"){const W=j.points.map(de),U=xe(W.length/2-1).map(Q=>{const ce=W[Q],me=W[Q+1],te=W.at(-Q-2),ue=W.at(-Q-1);return"M"+((me[0]-ce[0])*(ue[1]-ce[1])<(me[1]-ce[1])*(ue[0]-ce[0])?[ce,ue,te,me]:[ce,me,te,ue]).join("L")+"Z"});_e(ve,"path",{d:U.join(""),fill:b(O),opacity:.154*e.styles[O].alpha/100,"pointer-events":"none","data-region":O}),_e(ve,"polygon",{points:W.join(" "),fill:"none",stroke:b(O),"stroke-width":1.5,opacity:.7*e.styles[O].alpha/100,"pointer-events":"none"});continue}const ae=j.region==="prism"||j.region==="cube"?br.map(([W])=>W.map(Dr)):[j.points];for(const W of ae)_e(ve,"polygon",{points:W.map(U=>de(U).join(",")).join(" "),fill:b(O),...j.region==="polygon"?{stroke:b(O),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:(j.region==="polygon"?.7:.08)*e.styles[O].alpha/100,"pointer-events":"none","data-region":O});continue}const q=Math.max(2,e.styles[O].size*.69),G=(!C&&j.points.length===2?xe(97).map(ae=>j.at(ae/96)):j.points).map(js),V=(e.styles.ne.size*Fs*1.05+q/2)*T+1;for(const ae of Io.values()){if(ae!==j.points[0]&&ae!==j.points.at(-1)&&!j.contains?.(ae))continue;const W=js(ae);for(let U=1;U<G.length;U++){const Q=G[U-1],ce=G[U];Aa(W,Q,ce)>V||(Q[2]=Math.min(Q[2],W[2]),ce[2]=Math.min(ce[2],W[2]))}}const se=hn&&j.edge&&Ys(br,...j.edge)<0;Ts(G,O,{width:q,rear:se})}}if(e.rest&&f("rest")&&(ja(n.restSets,"rest"),n.rest.forEach(M=>Qt(de(M),"rest",{},Br(M)))),f("ne")){ja(n.sets,"ne");for(const M of Io.values())Qt(de(M),"ne",{"data-equilibrium":"endpoint"},Br(M),Fs);n.ne.forEach(M=>Qt(de(M),"ne",{},Br(M)))}if(hn&&Eg(hn,Gr),vr)for(const M of[...qr.keys()].sort((O,j)=>O-j))vr.append(qr.get(M));Xn.length&&ve.append(...Xn,...An);const Zs=n.corners.map(M=>de(M));function Cs(M,O){const j=de(M);Zs.push(j);const q=2*(O*T+2);As.push({x:j[0],y:j[1],w:q,h:q})}if(f("weight")||Wn){if(f("ne")){for(const M of n.ne)Cs(M,e.styles.ne.size);for(const M of Io.values())Cs(M,e.styles.ne.size*Fs)}f("trace")&&e.styles.trace.initial&&Cs(e.p,e.styles.start.size)}const Ta=n.edges.map(([M,O])=>[de(Dr(M)),de(Dr(O))]);function Aa(M,O,j){const q=[j[0]-O[0],j[1]-O[1]],G=[M[0]-O[0],M[1]-O[1]];return Zn(M,fn(O,j,Ce(vt(q,G)/Math.max(1e-8,vt(q,q)))))}if(f("response")||f("weight"))for(const[M,{from:O,to:j,strict:q,weight:G}]of n.preferences.entries()){const V=de(Dr(O)),se=de(Dr(j)),ae=Zn(V,se);if(ae<5)continue;const W=Math.min(e.styles.response.size,ae*.34/T);if(f("response")&&q){const U=fn(V,se,(f("weight")?.36:.5)+W*T*.43/ae),Q=Ia(V,U,"response",W);if(we(Q,"data-preference",O+"-"+j),!C){const ce=Ys(br,O,j);we(Q,"opacity",e.styles.response.alpha/100*Pa(O,j,ce)),vr&&ce<0&&ve.insertBefore(Q,vr)}}if(f("weight")){const U=G,Q=Ce(e.styles.weight.size*T,11,20),me=[f("response")&&q?.65:.5,.57,.73,.81,.21,.45,.28].map(oe=>fn(V,se,oe)),te=oe=>Math.min(...Zs.map(Se=>Zn(oe,Se))),ue=me.filter(oe=>te(oe)>Q*(1.15+.46*U.length)),le=ue.find(oe=>Ta.every(([Se,je],Ae)=>M===Ae||Aa(oe,Se,je)>Q*.87)&&(!f("response")||!q||Zn(oe,fn(V,se,.36))>W*T*.58+Q*.55))??ue[0]??me.reduce((oe,Se)=>te(oe)>=te(Se)?oe:Se);Zs.push(le),Na(le[0],le[1],U,Q,"weight",b("weight"),Te("paper"),.86)}}if(Wn){const M=xe(n.corners.length);C||M.sort((O,j)=>Yt[j]-Yt[O]);for(const O of M){const j=n.corners[O],[q,G]=de(j),V=n.payoffLabels[O],se=a()?gr*(j[1]?-1:1):yt?gr*(O?1:-1):0;Na(q,C?Ce(G+se,Hn,F-Hn):G,V,Hn,"payoffLabels",b("payoffLabels"),Te("paper"),.84)}}const Fa=de(e.p);C||S(qn,E,Ta),f("trace")&&e.styles.trace.initial&&n.active&&Qt(Fa,"lead",{"data-dot":!0,"data-start":"highlight"});let Jr=null;if(f("tracker")&&n.active&&f("trace")){Jr=Qt(Fa,"tracker",{"data-dot":!0});const M=_e(null,"circle",{r:e.styles.tracker.size*T*2.1,fill:b("tracker"),opacity:.15});Jr.prepend(M)}return{...Ht,playMarker:()=>{const M=k();Gr.forEach(O=>O(M)),Jr&&(we(Jr,"visibility",M===0?"hidden":"visible"),we(Jr,"transform","translate("+tn(de(w(n)))+")"))}}}function ho(e){const n=e.map(s=>{const[i,a="0"]=String(s).split("e"),[c,u=""]=i.split(".");return{mantissa:BigInt(c+u),power:Number(a)-u.length}}),t=Math.min(...n.map(s=>s.power));return{scaled:n.map(({mantissa:s,power:i})=>s*10n**BigInt(i-t)),exponent:t,value:s=>t?+(s+"e"+t):Number(s)}}function _o(e){return ho(e).scaled}function yl(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function jn(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function ki(e,n,t){if(e===0)return jn(n,t[2],t[1]);if(n===0)return jn(e,t[2],t[0]);if(e+n===1)return jn(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const a=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*a?0:i}const Xs=[0,1,2];function jg([e,n]){const t=ho(e),r=ho(n),o=t.exponent>=-15&&t.scaled.every(l=>Math.abs(Number(l))<=Number.MAX_SAFE_INTEGER/4)?10**-t.exponent:1,s=l=>Xs.map(p=>Xs.map(d=>{const f=t.scaled[2*p+l]-t.scaled[2*d+l];return o===1?t.value(f):Number(f)})),i=s(0),a=s(1),c=Xs.map(l=>r.value(r.scaled[2*l+1]-r.scaled[2*l]));return{left:i,right:a,scale:o,g:c,difference:(l,p,d)=>jn(d,i[l][p],a[l][p])/o}}function zs(e,n,t,r){const o=[];function s(u){const l=[],p=[],d=[];for(const f of e(u))d.some(m=>n(m,f))||d.push(f);for(const f of d){if(d.some(g=>g!==f&&n(g,f)))continue;const m=t(f);if(m){l.push(m);continue}const y=o.find(g=>n(g.region,f)&&n(f,g.region))?.group??r(f,u);u&&o.push({region:f,group:y}),p.push(y)}return{points:l,sets:p}}const{points:i,sets:a}=s(!0);let c;return{ne:i,sets:a,supportTies:()=>c??=s(!1)}}const Nc=[0,1,"both"];function jc(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),a=s(r);if(i&&a)return[0,1];if(t===r)return;const c=t===0?0:r===0?1:t/(t-r);if(i)return[0,c];if(a)return[c,1];if(n==="both"&&t<0!=r<0)return[c,c]}function Tg(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function Ag(e,n,t){const r=[];for(const o of Nc)for(const s of Nc){const i=jc(o,s,e[1],n[1],t),a=jc(s,o,e[0],n[0],t);!i||!a||r.push([i,a])}return r}const Qs=e=>String(Number(e.toPrecision(8)));function Fg(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,a=e.map(([u,l],p)=>{const d=p?"y":"x";return u===l?d+" = "+Qs(u):Qs(u)+" ≤ "+d+" ≤ "+Qs(l)}).join(", "),c=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:a,at:c,points:i?[c(0,0),c(1,0),c(1,1),c(0,1)]:[c(0),c(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function Zg(e,n){return zs(t=>Ag(e,n,t),Tg,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,Fg)}const Cg=[0,1,"both"],xi=[0,1,2],Lg=[[1,0],[0,1],[0,0]];function Rg(e,n,t,r){const o=[];for(let s=1;s<8;s++){const i=xi.filter(l=>s&1<<l),a=i[0];let c=0,u=1;for(const l of xi){if(l===a)continue;const p=i.includes(l);if(!p&&!r)continue;const d=e[a][l],f=n[a][l];if(d===0&&f===0)continue;if(d<0&&f<0||p&&d>0&&f>0){c=2;break}if(!p&&d>=0&&f>=0)continue;const m=d===0?0:f===0?1:d/(d-f);(p||d<0)&&(c=Math.max(c,m)),(p||f<0)&&(u=Math.min(u,m))}if(!(c>u))for(const l of Cg){const p=l==="both"?c:Math.max(c,l),d=l==="both"?u:Math.min(u,l);if(p>d)continue;const f=h=>l==="both"?h===0:!r||(l===1?h>=0:h<=0),m=[];for(const h of i)if(f(t[h])&&m.push({xy:Lg[h],support:1<<h,gain:t[h]}),!(!r&&l!=="both"))for(const y of i){if(y<=h||!(t[h]<0&&t[y]>0||t[y]<0&&t[h]>0))continue;const g=t[y]/(t[y]-t[h]);m.push({xy:[h===0?g:0,h===1?g:y===1?1-g:0],support:1<<h|1<<y,gain:0})}m.length&&o.push({vertices:m,lo:p,hi:d,mask:s,accepts:f})}}return o}function Dg(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function Ug(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:a}=e,c=r.map(_=>_.xy),u=c.length,l=u===3&&o<s,p=u>=3||u===2&&o<s;if(u>=3&&!l){const _=[0,1].map(P=>c.reduce((S,E)=>S+E[P],0)/u),x=([P,S])=>Math.atan2(S-_[1],P-_[0]);c.sort((P,S)=>x(P)-x(S))}const d=(_,x=_,P=x)=>{let S=c[0];u>1&&(S=fn(S,c[1],_)),u>2&&(S=fn(S,u===3?c[2]:fn(c[3],c[2],_),x));const[E,I]=S,N=u===1?_:l?P:x;return[E,i&4?Math.min(1-E,I):1-E,o+(s-o)*N]},f=c.map(_=>[..._,o]),m=c.map(_=>[..._,s]),h=o===s?f:[...f,...l?m:m.reverse()],y=_=>String(Number(_.toPrecision(8))),g=_=>"("+_.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let k;l?k="All strategy profiles":u===1?k="(p, q) = "+g(c[0])+", "+b:u===2&&p?k="(p, q) on "+g(c[0])+" – "+g(c[1])+", "+b:u===2?k=g(h[0])+" – "+g(h[1]):(k="y = "+y(o),t&&n.some(_=>_!==0)&&(k+=o?", Right is optimal":", Left is optimal"));const w=xi.filter(_=>r.some(x=>x.support&1<<_));let z;return w.length===1?z=[2*w[0],2*w[0]+1]:w.length===2&&o===s&&(o===0||o===1)&&(z=[2*w[0]+o,2*w[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(p?" surface":" segment"),formula:k,at:d,points:h,area:p,region:l?"prism":p?"polygon":void 0,edge:z,contains:([_,x,P])=>o<=P&&P<=s&&_>=0&&x>=0&&_+x<=1&&(_===0||!!(i&1))&&(x===0||!!(i&2))&&(_+x===1||!!(i&4))&&a(ki(_,x,n))}}function qg(e,n,t){return zs(r=>Rg(e,n,t,r),Dg,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>Ug(r,t,o))}const it={n:0n,d:1n},Ms={n:1n,d:1n},Ln=[it,Ms],aa={num:[0n,1n],den:[1n,0n]},wt=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),Ft=e=>yl(e.n,e.d),Jn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),zo=(e,[n,t]=Ln)=>Jn(n,e)<=0&&Jn(e,t)<=0;function bl(e,n){const t=Jn(e[0],n[0])>0?e[0]:n[0],r=Jn(e[1],n[1])<0?e[1]:n[1];if(Jn(t,r)<=0)return[t,r]}const ca=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function vl(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function zt(e,n){const t=vl(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function _i(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=_o([t,1]);return zt((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const wl=([e,n,t,r])=>[e,t,n,r],Pt=([e,n],t)=>e*t.d+n*t.n,Cn=([e,n,t,r],o)=>[Pt([e,n],o),Pt([t,r],o)],Gg=([e,n])=>n?zt(-e,n):void 0;function bt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Ln:void 0;const r=zt(-e,n);if(!t&&e>=0n&&e+n>=0n)return Ln;if(zo(r))return t?[r,r]:n>0n?[r,Ms]:[it,r]}function ua(e){const n=Ln.slice();for(const t of e){const r=Gg(t);r&&zo(r)&&!n.some(o=>!Jn(r,o))&&n.push(r)}return n.sort(Jn)}function zi([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return wt(t?zt(-e,t):zt(-n,r));const o=[e,n,t,r].reduce(vl)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function Pn(e,n){return zt(Pt(e.num,n),Pt(e.den,n))}function Tc(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=_o([r?t+o:t-o,1]),a=Pt(n.den,e[0])>0n===r?1n:-1n,c=bt([a*(s*n.den[0]-i*n.num[0]),a*(s*n.den[1]-i*n.num[1])],!1);return c&&bl(e,c)}const Mi=(e,n)=>!!Pt(e.den,n)&&zo(Pn(e,n));function kl({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function Bg(e,n,t){const r=[0n,0n,0n];function o(s,[i,a],[c,u]){r[0]+=s*i*c,r[1]+=s*(i*u+a*c),r[2]+=s*a*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function Ac(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function Jg([e,n,t],r){if(!t)return n?[zt(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[zt(-n,2n*t)];let s=Ac(o),i=1n;if(s*s!==o){const a=u=>u.toString(2).length,c=64+2*Math.max(...r.flat().map(a))+Math.max(a(t),a(n));i<<=BigInt(c),s=Ac(o*i*i)}return[-s,s].map(a=>zt(-n*i+a,2n*t*i))}const Ko="xyz",Si=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(Ft(e));function Fc(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+Ko[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?Si({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function Vg(e,n,t){const o=xe(97).map(s=>_i(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,a],den:[c,u]}=s,l={num:[-i,c],den:[a,-u]},p=Pn(s,n),d=Pn(s,t);for(let f=1;f<96;f++)o.push(Pn(l,_i(p,d,f/96)))}return o.sort(Jn).filter((s,i)=>!i||Jn(s,o[i-1]))}function Kg({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],a=i.some(b=>b.some(k=>k.den[1])),c=!!o,u=(b,k)=>b.map(w=>Ft(Pn(w,k))),l=(b,k=b)=>{const w=_i(n,t,b),z=u(r,w);return o?z.map((_,x)=>r[x]===o[x]?_:_*(1-k)+Ft(Pn(o[x],w))*k):z},p=[Si(n)+" ≤ "+Ko[e]+" ≤ "+Si(t)],d=[];for(const[b,k]of r.entries()){if(b===e)continue;const w=o?.[b]??k,z=Fc(k,e),_=w===k?Ko[b]+" = "+z:z+" ≤ "+Ko[b]+" ≤ "+Fc(w,e);k.num[1]||k.den[1]||w.num[1]||w.den[1]?d.push(_):p.push(_)}const f=a?Vg(i.flat(),n,t):[n,t],m=f.map(b=>u(r,b));o&&m.push(...f.reverse().map(b=>u(o,b)));const h=([b,k,w])=>4*b+2*k+w,y=!c&&m[0].every((b,k)=>k===e||(b===0||b===1)&&m.at(-1)[k]===b),g=o&&r.some((b,k)=>b===o[k]&&b.den[1]);return{name:(s?"Nash":"Rest")+(c?" surface":a?" curve":" segment"),formula:p.join(", "),equations:d,area:c,region:c?g?"ruled":"polygon":void 0,at:l,points:m,edge:y?[h(m[0].map((b,k)=>k===e?0:b)),h(m[0].map((b,k)=>k===e?1:b))]:void 0,contains:b=>{if(b[e]<Ft(n)||b[e]>Ft(t))return!1;let k=[n,t];for(let w=0;w<3;w++){if(!(b[w]>=0&&b[w]<=1))return!1;const z=r[w],_=o?.[w]??z;if(!z.num[1]&&!z.den[1]&&!_.num[1]&&!_.den[1]){if(b[w]<Ft(Pn(z,n))||b[w]>Ft(Pn(_,n)))return!1;continue}if(k=Tc(k,z,b[w],!0),k&&(k=Tc(k,_,b[w],!1)),!k)return!1}return!0}}}function Wg(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:xe(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const ur=[0,1,2],us=e=>ur.filter(n=>n!==e),Tr=(e,n,t)=>n<t?e:wl(e),ls=e=>!e.some(Boolean),Hg=[0n,0n,0n,0n],tt=([e,n])=>!Jn(e,n);function Ss(e){return{axis:0,range:[e[0],e[0]],lower:e.map(wt)}}function nr(e,n,t){const r=t.map(wt);return r[e]=aa,{axis:e,range:n,lower:r}}function Pi(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function Yg(e,n){const t=n[e.axis];return zo(t,e.range)?e.lower.every((r,o)=>{const s=Jn(Pn(r,t),n[o]);return e.upper?s<=0&&Jn(n[o],Pn(e.upper[o],t))<=0:!s}):!1}function Xg(e,n){const[t,r]=n.range,o=tt(n.range)?[t]:[t,r,ca(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(a=>Yg(e,i.map(c=>Pn(c,a)))))}function Qg(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):Hg;for(const o of Ln)for(const s of Ln)for(const i of Ln){const a=[o,s,i];ur.every(c=>{const[u,l]=us(c);return Pt(Cn(r(c,a[c]),a[u]),a[l])>=0n})&&t.push(Ss(a))}for(const o of ur){const[s,i]=us(o);for(const a of Ln)for(const c of Ln){if(Pt(Cn(e[o],a),c))continue;const u=Cn(Tr(r(s,a),i,o),c),l=Cn(Tr(r(i,c),s,o),a);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const p=bt(u,!1),d=bt(l,!1);if(!p||!d)continue;const f=bl(p,d);if(f){const m=[it,it,it];m[s]=a,m[i]=c,t.push(nr(o,f,m))}}}for(const o of ur)for(const s of Ln)t.push(...Oi(e,o,s,r(o,s),!1));for(const o of e1(e))o.lower.some((i,a)=>(!o.upper||i===o.upper[a])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*xl(e,n){const t=ua(n.flatMap(kl)),r=o=>n.every(s=>Mi(s,o));for(const[o,s]of t.entries())r(s)&&(yield Ss(n.map(i=>Pn(i,s)))),o&&r(ca(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*Oi(e,n,t,r,o){const[s,i]=us(n),a=bt(Cn(Tr(e[i],n,s),t),!0),c=bt(Cn(Tr(e[s],n,i),t),!0);if(!a||!c)return;const u=[it,it,it];if(u[n]=t,u[s]=a[0],u[i]=c[0],tt(a)&&tt(c)){const g=Pt(Cn(r,u[s]),u[i]);(o?!g:g>=0n)&&(yield Ss(u));return}if(tt(a)||tt(c)){const g=bt(tt(a)?Cn(r,u[s]):Cn(wl(r),u[i]),o);g&&(yield nr(tt(a)?i:s,g,u));return}const[l,p,d,f]=r,m=g=>Pi(nr(s,g,u),i,wt(it),wt(Ms));if(ls(r)||!o&&[l,l+p,l+d,l+p+d+f].every(g=>g>=0n)){yield m(Ln);return}const h=zi(r);if(!h){const g=bt([l,p],o);if(!g)return;u[s]=g[0],yield tt(g)?nr(i,Ln,u):m(g);return}const y=ua([[l,p],[l+d,p+f]]);if(o){const g=u.map(wt);g[s]=aa,g[i]=h,yield*xl(s,g)}for(const[g,b]of y.entries()){const k=Cn(r,b);if(o?!k.some(Boolean):g===0||g===y.length-1){const P=bt(k,o);u[s]=b,P&&(yield nr(i,P,u))}if(!g||o)continue;const w=[y[g-1],b],z=bt(Cn(r,ca(...w)),!1);if(!z)continue;const _=P=>!P.n||P.n===P.d?wt(P):h,x=nr(s,w,u);tt(z)?(x.lower[i]=_(z[0]),yield x):yield Pi(x,i,_(z[0]),_(z[1]))}}function*e1(e){const n=ur.filter(d=>!ls(e[d]));if(n.length===1){const d=n[0];for(const f of Oi(e,d,it,e[d],!0))yield tt(f.range)?nr(d,Ln,f.lower.map(m=>Pn(m,f.range[0]))):Pi(f,d,wt(it),wt(Ms));return}const t=ur.find(d=>ls(e[d]))??1,[r,o]=us(t),s=Tr(e[o],t,r),i=Tr(e[r],t,o),a=([d,f,m,h])=>[[d,f],[m,h]];for(const d of ua([...a(s),...a(i)]))(!Cn(s,d).some(Boolean)||!Cn(i,d).some(Boolean))&&(yield*Oi(e,t,d,e[t],!0));const c=zi(s),u=zi(i);if(!c||!u)return;const l=ur.map(d=>d===t?aa:d===r?c:u),p=Bg(e[t],c,u);if(!p.some(Boolean))yield*xl(t,l);else for(const d of Jg(p,l.flatMap(kl)))zo(d)&&Mi(c,d)&&Mi(u,d)&&(yield Ss(l.map(f=>Pn(f,d))))}function n1(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every(ls)?Wg():zs(t=>Qg(n,t),Xg,t=>tt(t.range)?t.lower.map(r=>Ft(Pn(r,t.range[0]))):void 0,Kg)}const Lt=[0,1,2],t1=Lt.map(e=>Lt.map(n=>BigInt(e===n))),eo=([e,n,t])=>e+n+t,_l=e=>e.map(n=>yl(n,eo(e)));function r1(e,n){const t=[];for(let r=1;r<8;r++){const o=l=>!!(r&1<<l),s=Lt.find(o),i=Lt.map(l=>({row:Lt.map(p=>e[3*s+p]-e[3*l+p]),tie:o(l)})).filter(({row:l,tie:p})=>(n||p)&&l.some(Boolean)),a=l=>l.every((p,d)=>p===0n||p>0n&&o(d))&&i.every(({row:p,tie:d})=>{const f=p[0]*l[0]+p[1]*l[1]+p[2]*l[2];return d?f===0n:f>=0n}),c=[...t1,...i.map(l=>l.row)],u=[];for(const[l,[p,d,f]]of c.entries())for(const[m,h,y]of c.slice(0,l)){let g=[d*y-f*h,f*m-p*y,p*h-d*m];eo(g)!==0n&&(eo(g)<0n&&(g=g.map(b=>-b)),a(g)&&(u.some(b=>g.every((k,w)=>k*eo(b)===b[w]*eo(g)))||u.push(g)))}u.length&&t.push({vertices:u,accepts:a})}return t}function o1({vertices:e},n){const t=e.map(_l),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,p=l)=>fn(fn(r,o,l),s,p),contains:l=>l.every(p=>p>=0&&p<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(p=>Number(p.toPrecision(8))).join(", ")+")"),a=l=>fn(r,o,l),c=r.map((l,p)=>Math.abs(l-o[p])),u=c.indexOf(Math.max(...c));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:a,contains:l=>{const p=(l[u]-r[u])/(o[u]-r[u]);return p>=0&&p<=1&&a(p).every((d,f)=>Math.abs(d-l[f])<=1e-14)}}}function s1(e){const{scaled:n,exponent:t}=ho(e),r=(s,i,a)=>n[3*s+a]-n[3*i+a],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,differences:Lt.map(s=>Lt.map(i=>Lt.map(a=>o(r(s,i,a))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,...zs(s=>r1(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?_l(s[0]):void 0,o1)}}function i1({kind:e,payoffs:n}){const t=n.map(S=>S.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:a,slots:c}=mt(e),u=xe(c()).map(i),l=(S,E,I)=>S[2*E]*(1-I)+S[2*E+1]*I;function p(S){const[E,I,N]=S,[F,C]=t;if(s())return[[F[0]*E+F[1]*I+F[2]*N,F[3]*E+F[4]*I+F[5]*N,F[6]*E+F[7]*I+F[8]*N]];if(r())return[[l(F,0,I),l(F,1,I)],[C[0]*(1-E)+C[2]*E,C[1]*(1-E)+C[3]*E]];if(o()){const T=Math.max(0,1-(E+I));return[[l(F,0,N),l(F,1,N),l(F,2,N)],[C[0]*E+C[2]*I+C[4]*T,C[1]*E+C[3]*I+C[5]*T]]}const R=S.map(()=>[0,0]),K=S.length;for(let T=0;T<2**K;T++){const Z=u[T];for(let re=0;re<K;re++){let ee=t[re][T];for(let be=0;be<K;be++)re!==be&&(ee*=Z[be]?S[be]:1-S[be]);R[re][Z[re]]+=ee}}return R}const d=r()||e==="cube"?ho(t.flat()):void 0,f=e==="prism"?jg(t):void 0,m=[[],[],[]];function h(S,E,I){if(f)return S?f.g[E>>1]:f.difference(I>>1,E>>1,E%2);const{scaled:N,value:F}=d,C=c()*S,R=N[C+I]-N[C+E];return m[S].push(R),F(R)}const y=e==="simplex"?s1(t[0]):void 0;function g(){const S=[];for(let E=0;E<c();E++)for(let I=E+1;I<c();I++){if(y){S.push([E,I,y.midpoint(E,I),0]);continue}const N=u[E],F=u[I],C=xe(N.length).filter(R=>N[R]!==F[R]);if(C.length===1){const R=C[0];S.push([E,I,h(R,E,I),R])}}return S}const b=xe(c()).map(a),k=g(),w=S=>String(fe(S,3)||Number(S.toPrecision(3))),z=b.map((S,E)=>s()?w(t[0][4*E]):"("+t.map(I=>w(I[E])).join(", ")+")"),_=k.map(([S,E,I])=>({from:I<0?E:S,to:I<0?S:E,strict:I!==0,weight:w(Math.abs(I))})),x=e==="square"||e==="cube"?t.map((S,E)=>k.filter(([,,,I])=>I===E).map(([,,I])=>I)):[],P={matrices:t,payoffs:p,corners:b,edges:k,payoffLabels:z,preferences:_,binaryGains:x};if(e==="square"){const S=x.map(I=>I[0]),E=x.map(I=>I[1]);return{...P,kind:e,low:S,high:E,...Zg(S,E)}}if(e==="prism"){const S=f;return{...P,kind:e,gains:S,...qg(S.left,S.right,S.g)}}return e==="cube"?{...P,kind:e,exactGains:()=>m,...n1(m)}:{...P,kind:e,...y}}const Pr=e=>Math.log(e)-Math.log1p(-e),Ro=7200,zl=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function Ie(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function Ml(e,n){return(t,r,o,s=0)=>{const i=e(r,s),a=n(t,s),c=e(r+o*a/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),p=n(t+o*c/2,s+o/2),d=e(r+o*p,s+o),f=n(t+o*l,s+o);return[t+o*(i+2*c+2*l+d)/6,r+o*(a+2*u+2*p+f)/6]}}function la(e,n,t,r,o=1/64,s){const[i,a]=s?.mass??[e[0],1-e[0]],c=e.at(-1),u=s?Math.log(i)-Math.log(a):Pr(i),l=(w,z)=>s?s.lift(Ie(w),Ie(-w),z):[Ie(w),z],p=jn(c,t[0],r[0]),d=s&&i===1?jn(a,r[1],t[1]):jn(i,t[1],r[1]),f=i===0||a===0||t[0]===0&&r[0]===0,m=c===0||c===1||t[1]===0&&r[1]===0;if((f||p===0)&&(m||d===0))return()=>e;if(f||m||t[0]===r[0]&&t[1]===r[1]){const w=Pr(c);return z=>{if(z<=0)return e;const _=Math.min(z,n),x=m?c:Ie(w+_*d);return f?s?s.lift(i,a,x):[i,x]:l(u+_*p,x)}}const h=(c===a||i<1&&i===1-c)&&t[0]===-r[1]&&r[0]===-t[1],y=w=>jn(Ie(w),t[0],r[0]),g=w=>h?-y(-w):jn(Ie(w),t[1],r[1]),b=zl(t,r),k=b>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return Sl(e,n,o,b,[u,h?-u:Pr(c)],y,g,(w,z)=>l(w,Ie(z)),k)}function Sl(e,n,t,r,o,s,i,a,c=!1){const u=Ml(s,i),l=s(o[1],0),p=i(o[0],0),d=Math.abs(l)>=Math.abs(p)?f=>(f[0]-o[0])*Math.sign(l):f=>(f[1]-o[1])*Math.sign(p);return yo(e,n,t,r,o,(f,m,h)=>u(f[0],f[1],m,h),(f,m)=>a(f[0],f[1],m),c?d:void 0)}function go(e){return(n,t)=>{const r=(c,u)=>n.map((l,p)=>l+u*c[p]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),a=e(r(i,t));return n.map((c,u)=>c+t*(o[u]+2*s[u]+2*i[u]+a[u])/6)}}function yo(e,n,t,r,o,s,i,a){a&&(t=Math.min(t,1/r));const c=a?1e-13:1e-10;function u(l,p,d){const f=s(l,p,d);if(p*r<=(a?1/256:1/32))return f;const m=p/2,h=s(l,m,d),y=s(h,m,d+m);if(f.every((b,k)=>Math.abs(b-y[k])<=c))return y;const g=u(l,m,d);return u(g,m,d+m)}return fa(e,n,t,o,u,i,a)}function Pl(e,n,t){for(;e>t&&n/e<=6400;)e/=2;return e}const Ol=Symbol("orbit deadline");let Or;function a1(e,n){const t=Or;try{return Or=e===1/0?void 0:{deadline:performance.now()+e,checks:0},n()}catch(r){if(r!==Ol)throw r}finally{Or=t}}function Zc(){if(Or&&Or.checks++%8===0&&performance.now()>=Or.deadline)throw Ol}function fa(e,n,t,r,o,s,i){const a=Math.floor(n/t),c=[r];let u;for(let p=0;p<a;p++){if(Zc(),c.push(o(c[p],t,p*t)),!i||i(c[p])>=0||i(c[p+1])<0)continue;let d=0,f=t;for(let m=0;m<48;m++){const h=(d+f)/2;i(o(c[p],h,p*t))<0?d=h:f=h}u=p*t+f;break}const l=p=>{if(p<=0)return e;Zc();let d=Math.min(p,n);u&&d>u&&(d%=u);const f=Math.floor(d/t),m=d-f*t;return s(m?o(c[f],m,f*t):c[f],d)};return l.period=u,l}function c1([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function u1(e,n,t,r,o){return ut(e,n,s=>la(s,e,t,r),Math.max(18,9*zl(t,r)),o)}function ut(e,n,t,r=18,o=!1){const s=r*e>Ro,i=Math.ceil(Math.min(Ro,r*e)/n),a=n*i,c=new WeakMap;function u(d){const f=t(d),m=Array.from({length:n+1},(h,y)=>f(e*(y/n)));return c.set(m,{at:f}),m}function l(d){const f=c.get(d);return!f||i===1?d:f.line??=Array.from({length:a+1},(m,h)=>h%i===0?d[h/i]:f.at(e*(h/a)))}function p(d){const f=c.get(d);if(!f)return d;if(f.lap)return f.lap;if(s&&f.at.period){const m=f.at.period,h=Math.min(Ro,Math.ceil(r*m));f.lap=Array.from({length:h+1},(y,g)=>f.at(m*(g/h)))}else{const m=o?c1(d[0]):1/0,h=l(d);f.lap=m<e?[...h.slice(0,Math.ceil(m*a/e)),f.at(m)]:h}return f.lap}return{drawingLimited:s,drawingLimitedFor(d,f){if(!s||d.every(h=>h===d[0]))return!1;const m=!f&&c.get(d)?.at.period;return m?r*m>Ro:r*e>a},sample:u,line:l,portrait:p,position:(d,f)=>c.get(d)?.at(f)??d[0]}}function ei(e,n,t){return jn(n,jn(t,e[0],e[1]),jn(t,e[2],e[3]))}const El=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function Ps(e){const n=e.exactGains();return El.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(a=>a?a>0?r:2n-r:o),i=n.map(([a,c,u,l],p)=>{const[d,f]=s.filter((m,h)=>h!==p);return BigInt(t[p])*((2n-d)*((2n-f)*a+f*c)+d*((2n-f)*u+f*l))});if(i.some((a,c)=>t[c]&&a!==i[t.indexOf(1)]))return!1}return!0})}function bo(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function Il(e,n){const t=bo(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function l1(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(m,h,y)=>[ei(t,h,y),ei(r,m,y),ei(o,m,h)],a=([m,h,y])=>i(m,h,y);function c(m,h){if(m.every((g,b)=>g===0||g===1||h[b]===0))return!0;if(m.some((g,b)=>g!==0&&g!==1&&Math.abs(h[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(g=>g.every((b,k)=>b===m[k]))||y.sets.some(g=>g.contains?.(m))}function u(m){const h=a(m);return c(m,h)?[0,0,0]:m.map((y,g)=>y===0||y===1?0:y*(1-y)*h[g])}function l(m,h,y,g){const[b,k]=[0,1,2].filter(x=>x!==h);function w(x){const P=[x,x,x];P[h]=m[h];const S=a(P);return[S[b],S[k]]}const z=la([m[b],m[k]],y,w(0),w(1),g),_=x=>{if(x<=0)return m;const P=m.slice();return[P[b],P[k]]=z(x),P};return _.period=z.period,_}const p=m=>m.map(Ie);let d;function f(m,h,y=1/128){const g=a(m);if(c(m,g))return()=>m;const b=m.findIndex((x,P)=>x===0||x===1||n[P].every(S=>S===0));if(b>=0)return l(m,b,h,y);const k=m.map(Pr);if(n.every(x=>x.every(P=>P===x[0])))return x=>x<=0?m:k.map((P,S)=>Ie(P+Math.min(x,h)*g[S]));const w=Il(d??=Ps(e),m),z=(x,P,S)=>w(i(Ie(x),Ie(P),Ie(S)));function _(x,P){const S=x[0],E=x[1],I=x[2],N=P/2,F=z(S,E,I),C=z(S+N*F[0],E+N*F[1],I+N*F[2]),R=z(S+N*C[0],E+N*C[1],I+N*C[2]),K=z(S+P*R[0],E+P*R[1],I+P*R[2]),T=[0,0,0];for(let Z=0;Z<3;Z++)T[Z]=x[Z]+P*(F[Z]+2*C[Z]+2*R[Z]+K[Z])/6;return T}return yo(m,h,y,s,w(k),_,p)}return{differences:a,field:u,solve:f,speed:s}}function f1(e,n,t){const{field:r,solve:o,speed:s}=l1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}const pa=[0,1,2],Kr=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function $l({delta:e},n){const t=_o(n);for(const r of pa){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function ni([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function p1({delta:e}){const n=pa.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function d1(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&p1(e);function o(u){const l=u.indexOf(Math.max(...u));let p=!1;for(const f of pa){if(!u[f]||f===l)continue;const m=n[f][l],h=Kr(m,u);if(h!==0){if(Math.abs(h)>8*Number.EPSILON*Kr(m.map(Math.abs),u))return!1;p=!0}}if(!p)return!0;const d=e.supportTies();return d.points.some(f=>f.every((m,h)=>m===u[h]))||d.sets.some(f=>f.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(m,h)=>u[m]*u[h]*Kr(n[m][h],u),p=l(0,1),d=l(0,2),f=l(1,2);return[u[0]?p+d:0,u[1]?f-p:0,u[2]?-d-f:0]}const i=u=>{const l=ni(u);return[Kr(n[0][2],l),Kr(n[1][2],l)]},a=go(i);function c(u,l,p=1/128){if(o(u))return()=>u;const d=$l(e,u);if(d){let h=function([I]){const N=[0,0,0],F=Ie(I);return N[y]=w*F,N[g]=z*F,N[b]=Ie(-I),N};const{i:y,j:g,k:b,mass:k,a:w,b:z}=d,_=n[u[y]?y:g][b],x=w*_[y]+z*_[g],P=_[b],S=Math.log(k)-Math.log(u[b]);if(P===x)return I=>I<=0?u:h([S+Math.min(I,l)*P]);const E=go(([I])=>[x*Ie(I)+P*Ie(-I)]);return yo(u,l,p,Math.max(Math.abs(x),Math.abs(P)),[S],E,h)}const f=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(h=>h.every(y=>y===h[0])))return h=>h<=0?u:ni(f.map((y,g)=>y+Math.min(h,l)*n[g][2][0]));let m;if(r){const h=i(f),y=Math.abs(h[0])>Math.abs(h[1])?0:1;m=g=>(g[y]-f[y])*Math.sign(h[y])}return yo(u,l,p,t,f,a,ni,m)}return{field:s,solve:c,speed:t}}function m1(e,n,t){const{field:r,solve:o,speed:s}=d1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}const Cc=e=>[1-e,e];function Xe(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],Cc(n[2])]:n.map(Cc)}const pr=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]);function vo(e,n,t,r){return(!t||e+n>1)&&(e<n?n=1-e:e=1-n),[e,n,r]}function Ei(e,n){return e.kind==="prism"?vo(n[0][0],n[0][1],n[0][2],n[1][1]):pr(e,n)}const Wr=(e,n,t)=>e[0]*n+e[1]*t,Lc=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function Nl(e,{player:n,action:t,base:r},o=1){const s=d=>o===1?d:d.map(f=>f*o);if(e.kind==="simplex"){const d=s(e.differences[t][r]);return f=>Lc(f[0],d)}if(e.kind==="prism"){const{difference:d,g:f}=e.gains;if(n===1){const y=s(f);return g=>Lc(g[0],y)}const m=o*d(t,r,0),h=o*d(t,r,1);return y=>Wr(y[1],m,h)}const[i,a,c,u]=s(e.binaryGains[n]);if(e.kind==="square")return d=>Wr(d[1-n],i,a);const[l,p]=[0,1,2].filter(d=>d!==n);return d=>Wr(d[l],Wr(d[p],i,a),Wr(d[p],c,u))}function h1([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function g1(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(h1(e).every(h=>h===0))return()=>e;const a=h=>o+i*Math.exp(-h),c=h=>i*Math.exp(-h)/a(h),u=h=>Math.min(n,h),l=Pr(s);if(!o&&!i)return h=>h<=0?e:[1,0,Ie(l-2*u(h))];if(r===0)return h=>{if(h<=0)return e;const y=a(u(h));return[0,o/y,Ie(l-3*Math.log(y))]};if(s===0||s===1)return h=>{if(h<=0)return e;const y=u(h),g=r*Math.exp((2-4*s)*y),b=g+a(y),k=g/b;return vo(k,o/b,i,s)};const p=Ml((h,y)=>2-4*Ie(h)+c(y),(h,y)=>3*c(y)*Ie(-h)-2*Ie(h)),d=Math.floor(n/t),f=new Float64Array(d+1),m=new Float64Array(d+1);f[0]=Math.log(r)-Math.log(o+i),m[0]=l;for(let h=0;h<d;h++)[f[h+1],m[h+1]]=p(f[h],m[h],t,h*t);return h=>{if(h<=0)return e;const y=u(h),g=Math.floor(y/t),b=y-g*t,[k,w]=b?p(f[g],m[g],b,g*t):[f[g],m[g]],z=Ie(k);return vo(z,Ie(-k)*(o/a(y)),i,Ie(w))}}const y1=[0,1,2];function b1({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>Math.max(...u.flat())/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function a([u,l,p]){const d=Math.max(0,1-(u+l)),f=u*l*o(0,1,p);return[f+u*d*o(0,2,p),-f+l*d*o(1,2,p),p*(1-p)*ki(u,l,r)]}function c(u,l,p=1/128){if(a(u).every(T=>T===0))return()=>u;const[d,f,m]=u,h=[d,f,Math.max(0,1-(d+f))],y=y1.filter(T=>h[T]>0),g=Pr(m),b=[];for(const T of y){const Z=b.find(([re])=>e[T][re]===0&&n[T][re]===0);Z?Z.push(T):b.push([T])}if(b.length===1){const T=ki(d,f,r);return Z=>Z<=0?u:[d,f,Ie(g+Math.min(Z,l)*T)]}if(b.length===2){let T=function(Le,Ve,dn){const wn=[0,0,0];for(const[On,mn]of b.entries())for(const Un of mn)wn[Un]=(On?Ve:Le)*(h[Un]/ee[On]);return vo(wn[0],wn[1],wn[2],dn)};const[[Z],[re]]=b,ee=b.map(Le=>Le.reduce((Ve,dn)=>Ve+h[dn],0)),be=b.map((Le,Ve)=>Le.reduce((dn,wn)=>dn+r[wn]*(h[wn]/ee[Ve]),0));return la(u,l,[o(Z,re,0),be[1]],[o(Z,re,1),be[0]],p,{mass:ee,lift:T})}const k=(T,Z)=>n[T][Z]-e[T][Z],[w,z,_]=y.sort(k),x=e[_][w],P=n[_][w],S=P===x?0:k(z,w)/(P-x),E=(e[z][w]-S*x)/t,I=h.map(Math.log);function N(T,Z){const re=I[w],ee=I[z]+S*T+E*Z,be=I[_]+T,Le=Math.max(re,ee,be),Ve=Math.exp(re-Le),dn=Math.exp(ee-Le),wn=Math.exp(be-Le),On=[0,0,0];return On[w]=Ve,On[z]=dn,On[_]=wn,On}const F=(T,Z,re)=>{const[ee,be,Le]=N(T,re),Ve=ee+be+Le,dn=ee/Ve;return vo(dn,be/Ve,Le,Ie(Z))};if(m===0||m===1||r.every(T=>T===0)){const T=o(_,w,m);return Z=>{if(Z<=0)return u;const re=Math.min(Z,l),[ee,be]=F(T*re,g,re);return[ee,be,m]}}const C=T=>o(_,w,Ie(T)),R=(T,Z)=>{const[re,ee,be]=N(T,Z);return(re*r[0]+ee*r[1]+be*r[2])/(re+ee+be)},K=i>8&&E===0&&x<0&&P>0&&r[w]>0&&r[_]<0&&r[w]>=r[z]&&r[z]>=r[_];return Sl(u,l,p,i,[0,g],C,R,F,K)}return{field:a,solve:c,speed:i}}function v1(e,n,t,r){const{field:o,solve:s,speed:i}=b1(e);return{field:o,...ut(n,t,a=>r?g1(a,n):s(a,n),r?18:Math.max(18,9*i))}}const Gn=e=>Math.max(0,...e.map(Math.abs)),ti=-Math.log(Number.EPSILON);function da(e){const n=e.length,t=e.map((r,o)=>[...r,...xe(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const a=t[i][r];t[i]=t[i].map((c,u)=>c-a*t[r][u])}}return t.map(r=>r.slice(n))}function Os(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:a,action:c})=>t[a][c]),s=e.axes.map(({player:a,action:c})=>{const u=t.slice();return u[a]=t[a].map((l,p)=>+(p===c)),e.gains(u)}),i=r.map((a,c)=>o.map((u,l)=>u*(s[l][c]-a)-(c===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function jl(e,{lo:n,hi:t}){const r=xe(1<<n.length).map(c=>Os(e,n.map((u,l)=>c&1<<l?t[l]:u))),o=c=>{const u=r.map(c);return[Math.min(...u),Math.max(...u)]},s=n.map((c,u)=>o(l=>l.weights[u])),i=n.map((c,u)=>o(l=>l.gain[u])),a=i.map(([c,u],l)=>s.map(([p,d],f)=>{const[m,h]=o(g=>g.conditional[f][l]),y=l===f?e.lambda:0;return[Math.min(p*(m-u),d*(m-u))-y,Math.max(p*(h-c),d*(h-c))-y]}));return{gains:i,jac:a}}function Tl(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function w1(e,n,t){const r=Os(e,n).jac,o=da(r)?.map(p=>p.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(Gn(e.low),Gn(e.high),e.lambda),i=e.rate(n).map(p=>Math.abs(p)+s),a=2*Gn(o.map(p=>vt(p,i)));if(!n.some((p,d)=>Math.abs(p-t[d])>a))return!1;const c={lo:n.map(p=>p-a),hi:n.map(p=>p+a)},l=Tl(jl(e,c).jac,r).map(p=>p.reduce((d,f)=>d+f,0));return o.every(p=>vt(p,l)<.5)}function Rc(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(c=>c===0))return r;const i=da(Os(e,r).jac);if(!i)return;const a=i.map(c=>vt(c,s));if(r=r.map((c,u)=>c-a[u]),Gn(a)<2e-13*(1+Gn(r))&&Gn(e.rate(r))<=t)return r}}function Al(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(Gn(n),Gn(t),r);function a(d){if(!d.every(Number.isFinite)||Gn(d)>746||Gn(e.rate(d))>i){s=!0;return}const f=e.decode(d);o.some(m=>m.every((h,y)=>Math.abs(h-f[y])<1e-12))||o.push(f)}if(e.constant)return a(n.map(d=>d/r)),{points:o,incomplete:s};const c=n.map(()=>0);if(e.centered){if(a(c),e.axes.length===2&&e.axes[0].player===e.axes[1].player){const f=e.vertices.map(h=>[0,...h]),m=[0,1,2].flatMap(h=>{const y=(h+1)%3;return[f[h][y]-f[h][h],f[y][y]-f[y][h]]});if(m.every(h=>h>0)||m.every(h=>h<0))return{points:o,incomplete:s}}const d=c.length===2&&e.axes[0].player!==e.axes[1].player;if(c.length===1||d){const[f,m]=e.vertices[e.vertices.length-1];if(d?f/r*(m/r)>4:f>2*r){const h=k=>d?m*Math.tanh(k/2)/r:k;let y=0,g=Math.min(746,Math.abs(f)/r);for(let k=0;k<80;k++){const w=(y+g)/2;f*Math.tanh(h(w)/2)>r*w?y=w:g=w}const b=d?[g,h(g)]:[g];a(b),a(b.map(k=>-k))}return{points:o,incomplete:s}}}const u=d=>{const f=d/r;return r>i||Math.abs(f)<=746?f:(s=!0,Math.sign(f)*746)},l=[{lo:n.map(u),hi:t.map(u)}];let p=0;for(;p<l.length&&p<1800;){const{lo:d,hi:f}=l[p++],m=d.map((I,N)=>(I+f[N])/2),h=d.map((I,N)=>(f[N]-I)/2),y=jl(e,{lo:d,hi:f}),g=i/r;for(const[I,[N,F]]of y.gains.entries())d[I]=Math.max(d[I],N/r-g),f[I]=Math.min(f[I],F/r+g);if(d.some((I,N)=>I>f[N]))continue;const b=Os(e,m),k=da(b.jac);if(k){const I=e.rate(m),N=m.map((T,Z)=>T-vt(k[Z],I)),F=Tl(y.jac,b.jac),C=F.map(T=>vt(T,h)+i),R=F.map(T=>T.reduce((Z,re)=>Z+re,0));let K=!0;for(const[T,Z]of k.entries()){const re=Z.map(Math.abs),ee=vt(re,C);vt(re,R)>=.95&&(K=!1),d[T]=Math.max(d[T],N[T]-ee),f[T]=Math.min(f[T],N[T]+ee)}if(d.some((T,Z)=>T>f[Z]))continue;if(K){const T=Rc(e,N,i);if(T&&T.every((Z,re)=>Z>=d[re]-1e-11&&Z<=f[re]+1e-11)){a(T);continue}}}const w=d.map((I,N)=>f[N]-I),z=Math.max(...w);if(z<1e-9&&Gn(h)<1e-9){const I=Rc(e,m,i);I&&I.every((N,F)=>N>=d[F]-1e-9&&N<=f[F]+1e-9)&&a(I),s=!0;continue}if(z<Gn(h)){l.push({lo:d,hi:f});continue}const _=w.indexOf(z),P=(z>ti?[0,-ti,ti].find(I=>d[_]<I&&I<f[_]):void 0)??(d[_]+f[_])/2,S=f.slice(),E=d.slice();S[_]=E[_]=P,l.push({lo:d,hi:S},{lo:E,hi:f})}return{points:o,incomplete:s||p<l.length}}function ma(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function k1(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=_o(e.matrices[r]),a=c=>ma(n.map((u,l)=>l===r?[c]:u)).reduce((u,l)=>u+i[l.reduce((p,d)=>2*p+d,0)],0n);return a(o)===a(s)})}function x1(e,n,t,r){const o=t.flatMap(([g,...b],k)=>b.map(w=>({player:k,action:w,base:g}))),s=o.map(g=>Nl(e,g)),i=g=>s.map(b=>b(g)),a=t.map((g,b)=>g.map(k=>xe(n[b]).map(w=>+(k===w)))),c=ma(a).map(i),u=o.map((g,b)=>Math.min(...c.map(k=>k[b]))),l=o.map((g,b)=>Math.max(...c.map(k=>k[b]))),p=u.every((g,b)=>g===l[b]),d=g=>o.map(({player:b,action:k,base:w})=>Math.log(g[b][k])-Math.log(g[b][w]));function f(g){let b=0;return t.map((k,w)=>{const[z,_]=k;if(k.length===1)return a[w][0];const x=g[b++];if(k.length===2){const C=n[w]===2?[0,0]:[0,0,0];return C[z]=Ie(-x),C[_]=Ie(x),C}const P=g[b++],S=Math.max(0,x,P),E=Math.exp(-S),I=Math.exp(x-S),N=Math.exp(P-S),F=E+I+N;return[E/F,I/F,N/F]})}function m(g){return Ei(e,f(g))}function h(g){const b=f(g);return s.map((k,w)=>k(b)-r*g[w])}const y=!p&&k1(e,t,o);return{axes:o,vertices:c,low:u,high:l,constant:p,centered:y,lambda:r,gains:i,encode:d,shares:f,decode:m,rate:h}}function ha(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),p=r.get(l);if(p)return p;const d=x1(e,t,u,n);return r.set(l,d),d}const s=o(t.map(xe)),i=u=>u.map(l=>xe(l.length).filter(p=>l[p]>0)),a=new Map;function c(u){const l=a.get(u);if(l)return l;const p=Al(u);return p.points=p.points.filter(d=>o(i(Xe(e,d)))===u?!0:(p.incomplete=!0,!1)),p.points.length||(p.incomplete=!0),a.set(u,p),p}return{sizes:t,full:s,on:o,support:i,restOn:c}}function _1(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=ha(e,n),a=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function c(){const m=t.map(y=>xe(2**y-1).map(g=>xe(y).filter(b=>g+1&1<<b))),h=ma(m).map(y=>i(o(y)));return{rest:h.flatMap(y=>y.points),restIncomplete:h.some(y=>y.incomplete)}}function u(m){const h=Xe(e,m),y=o(s(h)),g=y.encode(h),b=y.gains(h).map((x,P)=>x-n*g[P]),k=t.map(x=>Array(x).fill(0));y.axes.forEach(({player:x,action:P},S)=>{k[x][P]=b[S]});const w=k.map((x,P)=>{const S=x.map(()=>0);for(let E=0;E<x.length;E++)for(let I=0;I<E;I++){const N=h[P][E]*h[P][I]*(x[E]-x[I]);S[E]+=N,S[I]-=N}return S}),z=pr(e,w),_=b.every(x=>x===0)||z.every(x=>Math.abs(x)<=1e-12*a)&&i(y).points.some(x=>x.every((P,S)=>P===m[S]));return{model:y,u:g,fixed:_,velocity:z}}function l(m){const{velocity:h,fixed:y}=u(m);return y?m.map(()=>0):h}let p;function d(m,h){if(e.kind==="cube"&&m.axes.length===3)return Il(p??=Ps(e),h);if(m.axes.length===2&&m.axes[0].player!==m.axes[1].player){const y=Xe(e,h),[g,b]=m.axes.map(({player:z,action:_})=>y[z][_]),[,k,w]=m.vertices;if((g===1-b||b===1-g)&&k[0]===-k[1]&&w[0]===-w[1])return z=>[z[0],-z[0]]}if(e.kind==="simplex"&&m.axes.length===2){const{delta:y}=e;for(const[g,b,k]of[[0,1,2],[0,2,1],[1,2,0]])if(h[g]===h[b]&&y(g,b,k)===0n&&y(g,b,g)===-y(g,b,b))return w=>(w[b-1]=g===0?0:w[g-1],w)}return y=>y}function f(m,h,y=1/128){const{model:g,u:b,fixed:k}=u(m);if(k)return()=>m;if(g.constant)return z=>{if(z<=0)return m;const _=Math.min(h,z),x=Math.exp(-n*_),P=n*_<Number.EPSILON?_:-Math.expm1(-n*_)/n;return g.decode(b.map((S,E)=>x*S+P*g.low[E]))};const w=d(g,m);return yo(m,h,y,Math.max(a,4*n),w(b),go(z=>w(g.rate(z))),g.decode)}return{field:l,solve:f,speed:a,stationary:c}}function z1(e,n,t,r,o){const s=_1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ut(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Fl(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function Zl(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=Ps(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=bo(n,t);return r&&Fl(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([a])=>{const c=a.slice();return c[o]=c[s]=(a[o]+a[s])/2,c}}}}function Cl(e,n){const t=$l(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([a])=>{const c=a[r]+a[o],u=a.slice();return u[r]=s*c,u[o]=i*c,u}}function ga(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function Mo(e,n=1,t=1){const r=e.corners.map(f=>Xe(e,f));let o=0,s=0;const i=r[0].map((f,m)=>{const h=o;o+=f.length;const y=xe(f.length).flatMap(g=>xe(g).map(b=>{const k=Nl(e,{player:m,base:b,action:g},t),w=Math.max(...r.map(z=>Math.abs(k(z))));return s=Math.max(s,w/n),{base:b,action:g,gain:k,scale:w}}));return{start:h,end:o,pairs:y}}),a=f=>i.map(({start:m,end:h})=>f.slice(m,h));function c(f,m){let h=!1;for(const[g,{pairs:b}]of i.entries())for(const{base:k,action:w,gain:z,scale:_}of b){if(!m[g][k]||!m[g][w])continue;const x=z(m);if(x!==0){if(Math.abs(x)>32*Number.EPSILON*_)return!1;h=!0}}if(!h)return!0;const y=e.supportTies();return y.points.some(g=>g.every((b,k)=>b===f[k]))||y.sets.some(g=>g.contains?.(f))}function u(f,m){const h=i.flatMap(({pairs:z},_)=>z.filter(({base:x,action:P})=>m(_,x)&&m(_,P)).map(x=>({...x,player:_})));if(h.length!==2)return;const[y,g]=h,b=r.filter(z=>z.every((_,x)=>m(x,_.indexOf(1)))),k=[[1,1],[1,-1]].filter(([,z])=>b.every(_=>_[y.player][y.action]===_[g.player][g.action]!==(z===1)||y.gain(_)===z*g.gain(_))),w=bo(k,h.map(({player:z,action:_})=>f[z][_]));if(w)return z=>{const _=z[y.player],x=z[g.player];return x[g.base]=_[w[1]>0?y.base:y.action],x[g.action]=_[w[1]>0?y.action:y.base],z.flat()}}let l;function p(f,m){if(e.kind==="simplex")return Cl(e,f);if(e.kind==="cube"&&f.every(h=>h>0&&h<1)){const h=bo(l??=Ps(e),f);return h&&Fl(h)}return u(m,(h,y)=>m[h][y]>0)}function d(f,m,h,y,g,b,{maxStep:k=1/0,tolerance:w=2e-10,minScale:z=1e-300}={}){const _=b??(E=>E.flat()),x=go(E=>_(g(a(E))));function P(E,I){const N=I/2;if(I>k)return P(P(E,N),N);const F=x(E,I),C=x(x(E,N),N);if(I>1e-13&&C.some((R,K)=>Math.abs(R-F[K])>w*Math.max(R,E[K],z))){const R=P(E,N);return P(R,N)}for(let R=0;R<C.length;R++){const K=C[R]+(C[R]-F[R])/15;K>0&&(C[R]=K)}for(const{start:R,end:K}of i){let T=0;for(let Z=R;Z<K;Z++)T+=C[Z];if(T!==1)for(let Z=R;Z<K;Z++)C[Z]/=T}return b?b(a(C)):C}const S=Pl(h,m,k);return fa(f,m,S,_(y),P,E=>Ei(e,a(E)))}return{pure:r,groups:i,speed:s,coordinates:f=>Ei(e,f),integrate:d,faceAlignment:u,supportStationary:c,supportAlignment:p,split:a}}function Wo(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function M1([e,n,t],r,o,s){if(!t){const g=Wo(e,n,r);return[-g,g,0]}if(!n){const g=Wo(e,t,o);return[-g,0,g]}if(!e){const g=Wo(n,t,s);return[0,-g,g]}const[i,a,c]=ga(r,o,s),u=e*i,l=n*a,p=t*c,d=u+l+p,f=(g,b,k,w,z)=>g>0?b*(z/d)*-Math.expm1(-g):k*(w/d)*Math.expm1(g),m=f(r,e,n,u,l),h=f(o,e,t,u,p),y=f(s,n,t,l,p);return[-m-h,m-y,h+y]}function S1(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=Mo(e,n);function a(l){return t.map(({pairs:p},d)=>{const[f,m,h]=p,y=f.gain(l)/n;if(m)return M1(l[d],y,m.gain(l)/n,h.gain(l)/n);const g=Wo(l[d][0],l[d][1],y);return[-g,g]})}function c(l){const p=Xe(e,l);return i(l,p)?l.map(()=>0):pr(e,a(p)).map(d=>d===0?0:d)}function u(l,p,d=1/64){const f=Xe(e,l);return i(l,f)?()=>l:o(l,p,d,f,a,s(l,f))}return{field:c,solve:u,speed:r}}function P1(e,n,t,r){const{field:o,solve:s,speed:i}=S1(e,n);return{field:o,...ut(t,r,a=>s(a,t),Math.max(18,9*i))}}function Do(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function O1(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=Mo(e,n),{full:i,restOn:a}=ha(e,n);function c(){const{points:m,incomplete:h}=a(i),y=m.filter(g=>!g.includes(1));return{rest:y,restIncomplete:h||y.length!==m.length}}function u(m){return t.map(({pairs:h},y)=>{const[g,b,k]=m[y],[w,z,_]=h,x=w.gain(m)/n;if(!z){const T=Math.exp(Math.min(0,-x)),Z=Math.exp(Math.min(0,x)),re=Do(g,b,T,Z,x)/(T+Z);return[-re,re]}const P=z.gain(m)/n,S=_.gain(m)/n,[E,I,N]=ga(x,P,S),F=E+I+N,C=Do(g,b,E,I,x)/F,R=Do(g,k,E,N,P)/F,K=Do(b,k,I,N,S)/F;return[-C-R,C-K,R+K]})}function l(m){const h=pr(e,u(Xe(e,m))).map(y=>y===0?0:y);return h.every(y=>y===0)?h:h.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&c().rest.some(y=>y.every((g,b)=>g===m[b]))?m.map(()=>0):h}const p=Zl(e),d=i.constant?i.shares(i.low.map(m=>m/n)):void 0;function f(m,h,y=1/64){if(l(m).every(b=>b===0))return()=>m;const g=Xe(e,m);return d?b=>{if(b<=0)return m;const k=Math.min(h,b),w=Math.exp(-k),z=-Math.expm1(-k);return o(g.map((_,x)=>_.map((P,S)=>w*P+z*d[x][S])))}:r(m,h,y,g,u,p(m))}return{field:l,solve:f,speed:d?0:s,stationary:c}}function E1(e,n,t,r,o){const s=O1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ut(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Ll(e,n){const t=Mo(e),{pure:r,groups:o,speed:s,faceAlignment:i}=t,a=Zl(e),c=f=>o.map(({pairs:m},h)=>n(f[h],m,f));function u(f){const m=Xe(e,f),h=pr(e,c(m));if(h.every(y=>y===0))return h;if(h.every(y=>Math.abs(y)<=32*Number.EPSILON*s)&&(e.ne.some(y=>y.every((g,b)=>g===f[b]))||e.sets.some(y=>y.contains?.(f)))){for(const[y,{pairs:g}]of o.entries())for(const{base:b,action:k,gain:w,scale:z}of g){const _=w(m);if(m[y][_>0?b:k]>0&&Math.abs(_)>32*Number.EPSILON*z)return h}return f.map(()=>0)}return h}function l(f){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[m,{pairs:h}]of o.entries())for(const[y,g]of f[m].entries()){if(g)continue;if(h.every(({base:k,action:w,gain:z})=>y===w?r.every(_=>z(_)<=0):y===k?r.every(_=>z(_)>=0):!0)){const k=i(f,(w,z)=>w!==m||z!==y);if(k)return k}}}const p=o.every(({pairs:f})=>f.every(({gain:m})=>r.every(h=>m(h)===m(r[0]))));return{...t,field:u,rates:c,constant:p,alignFor:(f,m)=>a(f)??l(m)}}function Rl(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,coordinates:a,field:c,rates:u,constant:l,alignFor:p}=Ll(e,n),d=l&&o.map(({pairs:m,start:h,end:y})=>{const g=y-h,b=xe(g).map(()=>Array(g).fill(0));for(const{base:w,action:z,gain:_}of m)b[w][z]=_(r[0]),b[z][w]=-b[w][z];const k=xe(g).sort((w,z)=>b[z][w]);return(w,z)=>{const _=t(w,z,k,b),x=Ut(_);return x===1?_:_.map(P=>P/x)}});function f(m,h,y=1/64){if(c(m).every(b=>b===0))return()=>m;const g=Xe(e,m);return d?b=>b<=0?m:a(d.map((k,w)=>k(g[w],Math.min(b,h)))):s(m,h,y,g,u,p(m,g),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:c,solve:f,speed:i}}const I1=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const a=i(t),c=(a>0?e[o]:e[s])*a;r[o]-=c,r[s]+=c}return r},$1=(e,n,[t,r,o],s)=>{const i=s[t][r],a=e.slice();if(e.length===2)a[t]=e[t]*Math.exp(-i*n),a[r]-=e[t]*Math.expm1(-i*n);else{const c=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);a[t]=e[t]*Math.exp(-(2*i+c)*n),a[r]=(e[r]+u)*Math.exp(-c*n),a[o]+=u-(e[t]+e[r]-u)*Math.expm1(-c*n)}return a};function N1(e){return Rl(e,I1,$1)}function j1(e,n,t){const{field:r,solve:o,speed:s}=N1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}const T1=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],a=s*i*i;return a?[-a,a]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:a}of n){const c=a(t);r[s]-=e[i]*c,r[i]+=e[s]*c}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const a=e[s]*r[i]-e[i]*r[s];o[s]-=a,o[i]+=a}return o},A1=(e,n,[t,r,o],s)=>{const i=e.slice(),a=s[t][r];if(e.length===2)return i[r]+=n*a*e[t],i;const c=s[r][o],u=a*e[t]-c*e[o],l=s[t][o]*e[t]+c*e[r];if(u<=0)return i[o]+=n*l,i;const p=c?Math.atan2(u,l)/c:1/0,d=Math.min(n,p),f=c?Math.sin(c*d)/c:d,m=c?2*Math.sin(c*d/2)**2/c:0;return i[r]+=u*f-l*m,i[o]+=l*f+u*m,n>p&&(i[o]+=(n-p)*c*Ut(i)),i};function F1(e){return Rl(e,T1,A1)}function Z1(e,n,t){const{field:r,solve:o,speed:s}=F1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}function C1(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const a of t){let c=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];c+=u*l}s+=a*c}return s}function L1(e,n){const t=n.map(i=>xe(i.length).filter(a=>i[a]>0)),r=xe(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?El:[[1,1],[1,-1]];for(const i of s){if(!bo([i],o))continue;const a=t.map(p=>p.slice());for(const[p,d]of r.entries())i[p]<0&&a[d].reverse();const c=r.filter((p,d)=>i[d]);if(!R1(e,a,c))continue;const[u,...l]=c;return p=>{for(const d of l){const[f,m]=a[d];p[d][f]=p[u][a[u][0]],p[d][m]=p[u][a[u][1]]}return p.flat()}}}function R1(e,n,t){const r=e.matrices.map(_o),o=xe(e.corners.length).map(mt(e.kind).actions),s=n.some((i,a)=>i.length===2&&!t.includes(a));for(const i of[0n,1n,2n,3n,4n])for(const a of s?[0n,2n,4n]:[0n]){const c=t.map(p=>{const d=[0n,0n];for(const[f,m]of o.entries()){const h=n[p].indexOf(m[p]);if(h<0)continue;let y=r[p][f];for(let g=0;g<m.length;g++){if(g===p)continue;const b=t.includes(g)?i:a;m[g]===n[g][0]?y*=n[g].length===1?4n:4n-b:m[g]===n[g][1]?y*=b:y=0n}d[h]+=y}return d}),[u,l]=c[0];if(c.some(([p,d])=>u*d!==l*p))return!1}return!0}function D1(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(p=>p.map(d=>d*t)),{groups:o,integrate:s,supportStationary:i}=Mo(e,1,t),a=Math.max(...e.matrices.map(p=>Math.max(...p)/Math.min(...p)-1));function c(p){return o.map(({pairs:d},f)=>{const m=p[f],h=m.map(()=>0),y=C1(r[f],p);for(const{base:g,action:b,gain:k}of d){if(!m[g]||!m[b])continue;const w=k(p),z=w>0?m[g]*(m[b]*w/y):m[b]*(m[g]*w/y);h[g]-=z,h[b]+=z}return h})}function u(p){const d=Xe(e,p);return i(p,d)?p.map(()=>0):pr(e,c(d))}function l(p,d,f=1/64){const m=Xe(e,p);if(i(p,m))return()=>p;const h=e.kind==="simplex"?Cl(e,p):L1(e,m);return s(p,d,f,m,c,h,{tolerance:2e-11})}return{field:u,solve:l,speed:a}}function U1(e,n,t){const{field:r,solve:o,speed:s}=D1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}function q1(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,a)=>{const c=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-c+i:i-c+o);return a&&(o=c,s=u),r+t*(c+u)}}function G1(e,n){return Dl(e,n,"ftrl")}function Dl(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:a,coordinates:c,supportStationary:u,supportAlignment:l,split:p}=Mo(e);function d(h){const y=Xe(e,h);if(u(h,y))return h.map(()=>0);const g=a.map(({pairs:b},k)=>{const w=y[k],z=w.map(()=>0);for(const{base:_,action:x,gain:P}of b){const S=w[_]*w[x]*P(y);z[_]-=S,z[x]+=S}return z});return pr(e,g)}function f(h){const y=Xe(e,h);if(!r&&u(h,y))return Array(t+1).fill(h);const g=r?void 0:l(h,y),b=ji(o),k=a.map(({pairs:x},P)=>{const S=y[P],E=x.filter(({base:N,action:F})=>S[N]>0&&S[F]>0),I=E.map(({base:N,action:F})=>q1(S[N],S[F],n));return(N,F,C)=>{const R=C&&r?S.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!E.length)return S;let K=!1;const T=E.map(({base:ee,action:be,gain:Le},Ve)=>{const dn=Le(F)+(R?R[be]-R[ee]:0);return dn!==0&&(K=!0),I[Ve](dn,C)});if(!K)return g?N.slice():N;if(E.length===1){const{base:ee,action:be}=E[0],Le=S.map(()=>0);return Le[ee]=Ie(-T[0]),Le[be]=Ie(T[0]),Le}const Z=ga(T[0],T[1],T[2]),re=Ut(Z);return Z.map(ee=>ee/re)}}),w=[h];let z=g?p(g(y)):y;function _(x,P){const S=k.map((E,I)=>E(z[I],x,P));return g?p(g(S)):S}for(let x=0;x<t;x++){const P=s==="prox"?_(z,!1):z;z=_(P,!0);const S=c(z);if(x===0&&!r&&i&&S.every((E,I)=>Math.abs(E-h[I])<1e-9)&&i(h))return Array(t+1).fill(h);w.push(S)}return w}const m=h=>h;return{field:d,sample:f,line:m,portrait:m}}function B1(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(a=>t||a.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function J1(e,n,t){const r=i=>i.map((a,c)=>n[c]-t*a),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((a,c)=>a-i[c]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function Ul(e,n,t){const r=Xe(e,t).flat();return Xe(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function V1(e,n){const t=e.supportTies(),{on:r,support:o}=ha(e,1),s=l=>r(o(Xe(e,l))),i=l=>B1(l,n,e.kind==="simplex"),a=[];let c=!1;function u(l){const p=s(l);if(i(p))return;const d=p.encode(Xe(e,l)),f=J1(p,d,n),{points:m,incomplete:h}=Al(f);(h||!m.length)&&(c=!0);for(const y of m){if(s(y)!==p){c=!0;continue}const g=Xe(e,y),b=p.encode(g);if(b.every((w,z)=>Math.abs(w-d[z])<1e-11))continue;const k=p.gains(g).map((w,z)=>b[z]+n*w);if(!w1(f,b,d)||!k.every((w,z)=>Math.abs(w-d[z])<=1e-10)||!p.gains(p.shares(k)).every(w=>Math.abs(n*w)<=1e-10)){c=!0;continue}a.some(w=>Ul(e,y,w))||a.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const p=s(l.at(.5,.5));i(p)||(c=!0);for(const d of l.points)s(d)!==p&&u(d)}return{extra:a,rest:[...t.points,...a],restSets:t.sets,restIncomplete:c}}function K1(e,n){let t;const r=()=>t??=V1(e,n.step),o=c=>r().extra.some(u=>Ul(e,c,u)),{rest:s,restSets:i,restIncomplete:a}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:a,...Dl(e,n,"prox",o)}}function Dc(e,n,t,r,o){function s(d){const{gain:f,action:m,base:h}=n[d];return f(t)+(o?o[m]-o[h]:0)}const i=s(0);let a=0,c=1,u=i,l=0;if(e.length===3){const d=s(1),f=s(2),m=[(0-i-d)/3,(i-f)/3,(d+f)/3],h=r===void 0?m:e.map((g,b)=>g+r*m[b]),y=h.findIndex((g,b)=>g<0&&(r!==void 0||e[b]<=0));if(y<0)return h;a=y===0?1:0,c=y===2?1:2,u=y===0?f:y===1?d:i,l=e[y]/2}const p=e.map(()=>0);if(r===void 0)(u>0&&e[a]>0||u<0&&e[c]>0)&&(p[a]=-u/2,p[c]=u/2);else{const d=r*u/2;p[a]=Math.max(0,e[a]+l-d),p[c]=Math.max(0,e[c]+l+d),p[a]||(p[c]=1),p[c]||(p[a]=1)}return p}function ql(e){const n=Ut(e);return n===1?e:e.map(t=>t/n)}function Gl(e){const n=Ll(e,Dc);function t(r,o,s){return n.groups.map(({pairs:i},a)=>ql(Dc(r[a],i,r,o,s&&r[a].map(s))))}return{...n,update:t}}function W1(e){if(e.kind==="square"){const[n,t]=e.low;if(n===-t&&e.high[0]===t&&e.high[1]===n)return 2*Math.PI/Math.abs(n)}if(e.kind==="simplex"){const{delta:n,differences:t}=e,r=n(1,0,0);if([0,1,2].every(o=>n((o+1)%3,o,o)===r&&n((o+2)%3,o,o)===-r))return 2*Math.PI/(Math.sqrt(3)*Math.abs(t[1][0][0]))}return 1/0}function H1(e){const{field:n,speed:t,rates:r,constant:o,update:s,alignFor:i,split:a,coordinates:c}=Gl(e),u=W1(e);function l(p,d,f=1/64){if(n(p).every(S=>S===0))return()=>p;const m=Xe(e,p);if(o)return S=>S<=0?p:c(s(m,Math.min(S,d)));const h=i(p,m)??(S=>S.flat());let y=!1,g;const b=go(S=>(S.some(E=>E<0)&&(y=!0),h(r(a(S)))));function k(S,E){if(S===g)return S;const I=E/2;if(E*t<=.25){y=!1;const N=b(S,E);if(N.every((F,C)=>F===S[C])&&r(a(S)).every(F=>F.every(C=>C===0)))return g=S;if(!y&&N.every(F=>F>=0)){const F=b(b(S,I),I);if(!y&&F.every((C,R)=>C>=0&&Math.abs(C-N[R])<=2e-12*Math.max(.001,C,S[R]))){const C=F.map((R,K)=>Math.max(0,R+(R-N[K])/15));return h(a(C).map(ql))}}if(E*t<=1e-8)return h(s(a(S),E))}return k(k(S,I),I)}const w=Math.min(d,2*u),z=fa(p,w,Pl(Math.min(f,u/256),w,.25/t),h(m),k,S=>c(a(S)));if(d<=2*u)return z;const _=S=>{const E=Math.min(S,d);return z(E<=2*u?E:u+E%u)},x=e.kind==="square";return Ut(p.map(S=>(S-(x?.5:1/3))**2))<=(x?.25:1/6)&&(_.period=u),_}return{field:n,solve:l,speed:t}}function Y1(e,n,t){const{field:r,solve:o,speed:s}=H1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}function X1(e,{step:n,iterations:t,noise:r,randomSeed:o}){const{field:s,update:i,alignFor:a,split:c,coordinates:u}=Gl(e);function l(d){if(!r&&s(d).every(b=>b===0))return Array(t+1).fill(d);const f=ji(o),m=r?()=>r*(f()-.5)*Math.sqrt(12):void 0;let h=Xe(e,d);const y=!r&&a(d,h);y&&(h=c(y(h)));const g=[d];for(let b=0;b<t;b++)h=i(h,n,m),y&&(h=c(y(h))),g.push(u(h));return g}const p=d=>d;return{field:s,sample:l,line:p,portrait:p}}function Q1(e,n){if(!e.rest)return{rest:[],restSets:[]};if([ws,ks,xs,_s].includes(e.engine))return{rest:n.ne,restSets:n.sets};const{points:t,sets:r}=n.supportTies();return{rest:t,restSets:r}}const ey=(e,n)=>{if(e.engine===ea)return E1(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===Xi)return z1(n,e.lambda,e.horizon,e.resolution,e.rest);const t=e.method==="flow"&&e.flow==="custom"?"Custom expressions are saved as text only. Dynamics are unavailable.":e.method==="flow"&&e.flow==="may"&&e.engine!==is?"Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.":e.engine===po?"Dynamics are unavailable.":"",r=a=>a;if(t)return{diagnostic:t,field:()=>[],sample:()=>[],line:r,portrait:r,rest:[],restSets:[]};if(e.engine===ta)return K1(n,e);const o=Q1(e,n);if(e.engine===na)return{diagnostic:t,...o,...G1(n,e)};if(e.engine===_s)return{diagnostic:t,...o,...X1(n,e)};if(e.engine===xs)return{diagnostic:t,...o,...Y1(n,e.horizon,e.resolution)};if(e.engine===is)return{diagnostic:t,...o,...U1(n,e.horizon,e.resolution)};if(e.engine===ks)return{diagnostic:t,...o,...Z1(n,e.horizon,e.resolution)};if(e.engine===ws)return{diagnostic:t,...o,...j1(n,e.horizon,e.resolution)};if(e.engine===Qi)return{diagnostic:t,...o,...P1(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...o,...m1(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...o,...f1(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...o,...v1(n.gains,e.horizon,e.resolution,e.engine===Yi)};const{low:s,high:i}=n;return{diagnostic:t,...o,field:([a,c])=>[a*(1-a)*jn(c,s[0],i[0]),c*(1-c)*jn(a,s[1],i[1])],...u1(e.horizon,e.resolution,s,i,e.engine===Hi)}};function ny(e=1/0){let n="",t="",r,o;return(s,i=!1)=>{const{game:a,method:c,flow:u,expr:l,lambda:p,temp:d,horizon:f,resolution:m,rule:h,step:y,iterations:g,noise:b,randomSeed:k,rest:w}=s,z=JSON.stringify([a.kind,a.payoffs]);n!==z&&(r=i1(a),n=z,t="");const _={engine:ra(a,s),method:c,flow:u,expr:l,lambda:p,temp:d,horizon:f,resolution:m,rule:h,step:y,iterations:g,noise:b,randomSeed:k,rest:w},x=JSON.stringify([_,s.orbits,s.starts]),P=s.p.join(","),S=t!==x||o.timedOut&&(i||o.at!==P);if(S){const E=ey(_,r),I=s.orbits&&!E.diagnostic;o={...E,...r,active:I,seeds:s.starts,paths:[],track:[],at:""},t=x}if(o.at!==P){const E=N=>{const F=o.sample(N);return e!==1/0&&o.drawingLimited&&o.portrait(F),F},I=a1(i?1/0:e,()=>({paths:S&&o.active?s.starts.map(E):o.paths,track:o.active?E(s.p):[s.p]}));o=I?{...o,at:P,...I}:{...o,at:P,active:!1,timedOut:!0,paths:[],track:[s.p]}}return o}}const ty=bg()??sl(),v={...ty,...vg(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:kt,discrete:Je,end:xt,history:Mt,currentRule:ry,ink:ya,atTime:oy}=xo(v),Bl=ny(4e3);let Y=Bl(v);function Ii(e=!1){Y=Bl(v,e)}const en=()=>v.game.kind,Jl=()=>en()==="square",rr=()=>en()==="prism",yn=()=>en()==="simplex",ba=()=>Jl()||yn(),bn=()=>_t[en()][2],Vl=()=>v.game.payoffs,sy=()=>Vl().length,Hr=e=>"("+e.map(n=>fe(n,v.precision)).join(", ")+")",iy=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[v.mode],va=()=>v.mode==="experiment"?"Animation":v[v.mode];let Uc=0;function pn(){clearTimeout(Uc),Uc=window.setTimeout(()=>dl(v),120)}window.addEventListener("pagehide",()=>dl(v));function Kl(e){const[n,t]=e.split(".");if(t===void 0)return[v,n];if(n==="style")return[v.styles[v.layer],t];if(n==="p"||n==="axes"||n==="expr")return[v[n],t];throw new Error("Unknown control "+e)}function Nn(e){const[n,t]=Kl(e);return Reflect.get(n,t)}function Er(e,n){const[t,r]=Kl(e);e==="group"&&v.group==="custom"&&(v.customList=v.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&v.group==="custom"&&(v.starts=v.customList??[v.p.slice()]),v.group==="interior"&&(v.dz=Math.min(v.dz,.49)),v.starts=as(v),v.highlight=0)}function Jt(e){e.style.setProperty("--amount",bi(Ce((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function ay({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,k,w=e){return Ze("gs-segs",Object.entries(k).map(([z,_])=>on(Fe(_,()=>w(b,typeof Nn(b)=="number"?+z:z),""),String(Nn(b))===z)))}function a(b,k,w){const z=on(Fe(b,w,"gs-switch"),k);return z.append(B("i")),z}function c(b,k,w=e){return a(k,!!Nn(b),()=>w(b,!Nn(b)))}function u(b,k=Ar(b)){return a(k,kt(b),()=>n(b))}const l=(b,k)=>b?B("label","ga-field",B("span","ga-label",b),k):k;function p(b,k,w,z=e,_=""){const x=B("select","cursor-interaction");x.dataset.key=b,He(x,k||_);for(const[P,S]of Object.entries(w)){const E=B("option","",S);E.value=P,x.append(E)}return x.value=String(Nn(b)),x.onchange=()=>z(b,typeof Nn(b)=="number"?+x.value:x.value),l(k,B("span","ga-select",x,qt("chevron")))}function d(b,k,w,z,_,x,P="any"){const S=B("input");return S.type=w,S.value=String(k),He(S,b),w==="number"?(S.min=String(_),S.max=String(x),S.step=String(P),S.required=!0):S.maxLength=80,S.onchange=()=>{if(w==="number"&&!S.checkValidity()){S.reportValidity(),S.value=String(k);return}w==="number"&&z(S.valueAsNumber)},S}function f(b,k,w,z,_="any",x=e){const P=d(k,Nn(b),"number",S=>x(b,S),w,z,_);return P.dataset.key=b,P.onchange=()=>{if(!P.checkValidity()){Bn(k+" must be between "+w+" and "+z+(_===1?" in whole numbers.":".")),P.value=String(Nn(b));return}const S=P.valueAsNumber,E=()=>ps.contains(document.activeElement)?document.activeElement:null;S!==Nn(b)&&(x===e&&!["height","width"].includes(b)?(Er(b,S),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),pn(),Bn(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const I=E(),N=I?.dataset.key;I?.tagName!=="BUTTON"&&P.isConnected&&(s(),N&&Ye('[data-key="'+N+'"]')?.focus({preventScroll:!0}))})):x(b,S))},l(k,P)}function m(b,k,w="",z){const _=d(k,Nn(b),"text",()=>{});return _.placeholder=w,_.dataset.key=b,_.oninput=()=>{Er(b,_.value),z?z():t(),pn()},l(k,_)}function h(b,k,w,z,_,x){const P=He(B("input"),k);return P.type="range",P.min=String(w),P.max=String(z),P.step=String(_),P.value=String(Nn(b)),Jt(P),P.dataset.key=b,P.oninput=()=>{Jt(P),x(P.valueAsNumber)},P}function y(b,k,w,z,_=1,x="",P){const S=B("output","",Nn(b)+x);S.dataset.read=b;const E=h(b,k,w,z,_,I=>{Er(b,I),S.textContent=I+x,P?P():t(),pn()});return B("label","ga-setting",Me(B("span","ga-label",k),S),E)}function g(b,k=Ar(b)){return on(Fe("",()=>n(b),"gs-action gs-plain",kt(b)?"eye":"off",(kt(b)?"Hide ":"Show ")+k.toLowerCase()),kt(b))}return{segments:i,toggle:c,layerToggle:u,label:l,dropdown:p,input:d,num:f,textField:m,range:h,slide:y,eye:g}}const no=e=>Object.fromEntries(e.map(n=>[n,n]));function Wl(e){const n=B("i","ga-marker");return n.dataset.marker=v.styles[e].marker,n.style.color=ya(e),n}function Ar(e){return Je()&&e==="field"?v.rule==="pg"?"Projection drift":"Replicator drift":Je()&&e==="rest"?"Fixed points":ko[e][0]}function Hl(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function cy(e,n,t=!1){if(n.diagnostic)return n.diagnostic;if(n.timedOut)return"Orbit calculation stopped. Try a shorter horizon or fewer starting points.";const{history:r,discrete:o,show:s}=xo(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.active&&n.drawingLimited){const a=c=>n.drawingLimitedFor?.(c,r()||t)??!0;(s("trace")&&a(n.track)||!r()&&s("orbits")&&n.paths.some(a))&&i.push("Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function uy(e,n){const{discrete:t}=xo(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.timedOut?"Calculation stopped. Run again to export the complete trajectory.":n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash equilibria are included. "+n.diagnostic:n.restIncomplete?Hl(t()):t()?"Includes Nash equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria and rest points of the selected dynamics.":"Nash equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function Ho(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function ly(){return Y.binaryGains.map((e,n)=>{const t=bn().filter((a,c)=>n!==c),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return Ho([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function fy(){const e=Ze("ga-eq"),n=Je()?v.rule:v.flow;function t(a,c=!1){const u=Ze("ga-block"+(c?" ga-subblock":""));for(const[l,p]of a)u.append(wi(B("i"),l+" ="),wi(B("span","ga-math"),p));e.append(u)}const r=a=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[a];function o(a,c,u){const l=a+"(1 − "+a+")",p="ℓ("+a+")";switch(n){case"rep":return l+" "+c;case"may":return l+" "+c+" / "+u;case"entropy":return l+" ["+c+" − λ "+p+"]";case"imit":return"σ("+p+" + "+c+"/T) − "+a;case"logit":return"σ("+c+"/T) − "+a;case"smith":return"(1 − "+a+") ["+c+"]₊ − "+a+" [−"+c+"]₊";case"bnn":return"(1 − "+a+")² ["+c+"]₊ − "+a+"² [−"+c+"]₊";case"projection":return"Π_{T("+a+")}("+c+" / 2)";case"pg":return"Π_{[0,1]}("+a+" + η "+c+" / 2)";case"ftrl":return p+" + η "+c;case"prox":return p+" + η "+c+"^+";default:return""}}function s(a,c,u){return[n==="pg"?a+"⁺":Je()?"ℓ("+a+"⁺)":r(a),o(a,c,"ū"+["₁","₂","₃"][u])]}if(!rr()&&!yn()){const a=ly(),c=bn().map(u=>"Δv_"+u);t(bn().map((u,l)=>s(u,c[l],l))),t(a.map((u,l)=>[c[l],u]),!0)}else{const[a]=Y.matrices,c=yn()?xe(3).map(m=>Ho(bn().map((h,y)=>[a[3*m+y],h]))):xe(3).map(m=>Ho([[a[2*m+1]-a[2*m],"y"],[a[2*m],""]])),u=yn()?bn():["p","q","(1 − p − q)"],l=["₁","₂","₃"],p=u.map((m,h)=>m+"u"+l[h]).join(" + "),d=bn().slice(0,yn()?3:2).map((m,h)=>{const y=l[h],g=Je()?m+"⁺":r(m);switch(n){case"rep":case"may":return[g,m+" (u"+y+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[g,m+" (v"+y+" − v̄)"];case"bnn":return[g,"g"+y+" − "+m+" Σⱼ gⱼ"];case"smith":return[g,"Σⱼ (mⱼ g"+y+"ⱼ − "+m+" gⱼ"+y+")"];case"projection":return[g,"[Π_{T(m)}(u)]"+y];case"pg":return[g,"[Π_Δ(m + η u)]"+y];default:return[g,"w"+y+" / Σⱼ wⱼ"+(Je()?"":" − "+m)]}});rr()&&d.push(s("y","Δv_y",1)),t(d);const f=l.map((m,h)=>["u"+m,c[h]]);if(["rep","may","bnn"].includes(n)&&f.push(["ū",p]),n==="entropy"&&f.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",p.replaceAll("u","v")]),(n==="imit"||n==="logit")&&f.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&f.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&f.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),(n==="ftrl"||n==="prox")&&f.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),Y.kind==="prism"){const[m,h,y]=Y.gains.g;f.push(["Δv_y",Ho([[m-y,"p"],[h-y,"q"],[y,""]])])}t(f,!0),(["entropy","imit","smith","projection"].includes(n)||Je())&&e.append(Oe(yn()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const i=v.game.coordinates.split(",");return e.append(Oe(bn().map((a,c)=>a+" = Pr("+i[c][0].toUpperCase()+i[c].slice(1)+")").join("  ·  "))),!yn()&&["entropy","imit","ftrl","prox"].includes(n)&&e.append(Oe("ℓ(t) = log(t / (1 − t))")),n==="projection"&&e.append(Oe("Π projects onto the tangent cone T. A share at zero can grow but cannot decrease.")),n==="pg"&&e.append(Oe(rr()||yn()?"Π is Euclidean projection. Δ is the probability simplex.":"Π clips each share to [0, 1].")),n==="entropy"&&e.append(Oe("Setting λ to 0 recovers the replicator dynamics.")),!yn()&&["logit","imit"].includes(n)&&e.append(Oe("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(Oe("[a]₊ = max(a, 0)")),e}function py(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:a,num:c,textField:u,toggle:l,layerToggle:p}=e,{open:d,toTab:f,toggleFly:m,change:h,update:y,inspector:g,resetTime:b,repaint:k}=n;let w=en(),z=[],_="",x=null,P={adjT:6};const S=()=>x?.kind??en();let E=0,I=0;const N=()=>v.game.preset??v.game,F=new Map;function C(A=!1){A?F.clear():F.set(N(),{game:v.game,heading:v.heading,axes:v.axes,expr:v.expr,p:v.p,file:v.file}),x=null,E=0,z=[],v.customList=void 0}function R(A){if(x=null,A==="games")w=en();else{if(A==="new"){const D="Untitled "+_t[w][0],H=new Set([v.game.name,...Array.from(F.values(),J=>J.game.name)]);let L=D;for(let J=2;H.has(L);J++)L=D+" ("+J+")";x=rg(w,L)}_=(x??v.game).name,z=structuredClone((x??v.game).payoffs),I=x?0:E,P={adjT:v.game.kind==="cube"?v.game.adjT??6:6}}}const K=(A=en())=>({R:A==="square"||A==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:A==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function T(A){const D=v.mode;Z(A),f(D==="explore"?"Game":va())}function Z(A){if(A===N())return;b(),C();const D=F.get(A);v.horizon===mi(v.game.preset)&&(v.horizon=mi(typeof A=="string"?A:A.preset)),v.game=D?.game??(typeof A=="string"?gi(A):A),v.file=D?.file??Sr(v.game.name),v.axes=D?.axes??[...bn()],v.heading=D?.heading??"",v.expr=D?.expr??bn().map(()=>""),v.p=D?.p??(typeof A=="string"?rt[A].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[A.kind]),Object.assign(v,{group:"sample",highlight:0,...Wi(en()),eqIndex:60,view:"phase"}),v.starts=as(v)}function re(){const A=Ze("ga-games");for(const[L,[J,ie,,pe]]of Object.entries(_t)){const Ne=_e(null,"svg",{viewBox:L==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});_e(Ne,"path",{d:pe,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const Qe=Fe("",()=>{w=L,g()},"");Qe.append(Ne,B("span","",J)),we(Qe,"data-tooltip",ie),A.append(on(Qe,w===L))}ne(Pe("Game type"),A,dt("New game",()=>d("new"),"edit"));const D=new Set;for(const{game:L}of F.values())!L.preset&&L.kind===w&&D.add(L);if(!v.game.preset&&en()===w&&D.add(v.game),D.size){const L=Ze("ga-list");for(const J of D){const ie=Fe(J.name,()=>T(J),"");ie.append(qt(J===v.game?"check":"caret")),L.append(on(ie,J===v.game))}ne(Pe("Your games"),L,Oe("Save each game to reopen it in another session."))}const H=Ze("ga-list");for(const L of Object.keys(rt))if(rt[L].shape===w){const J=rt[L],ie=L===v.game.preset?v.game:F.get(L)?.game,pe=Fe((ie?.name??J.name)+(ie&&jr(ie)?" · edited":""),()=>T(L),"");pe.append(qt(L===v.game.preset?"check":"caret")),H.append(on(pe,L===v.game.preset))}ne(Me(Pe("Examples"),Oe(_t[w][1])),H),w===en()&&ne(Fe("Edit current game",()=>d("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function ee(A){return(A<0?"−":A>0?"+":"")+Math.abs(A)}function be(A,D){D?I=A:E=A,Ds(".ga-faces button").forEach((H,L)=>on(H,L===A));for(const H of Ds(".ga-matrices table"))H.inert=Number(H.dataset.face)!==A}function Le(A=!1){if((A?S():en())!=="cube")return null;const D=He(Ze("gs-segs ga-faces"),"Player 3 action");return we(D,"role","group"),K("cube").T.forEach((H,L)=>{D.append(on(Fe(H,()=>be(L,A),""),L===(A?I:E)))}),D}function Ve(A=-1,D=0){const H=A>=0,L=H?S():en(),J=L==="cube",ie=H?z:Vl(),{payoffIndex:pe}=mt(L),{R:Ne,C:Qe,T:cn}=K(L),$t=J?cn[D]:"",zn=H?"Player "+(A+1)+" payoffs":"Payoffs",In=He(B("table","gs-pay"+(H?" ga-editgrid":"")),zn+(J?" · "+$t:""));J&&(In.dataset.face=String(D),In.inert=D!==(H?I:E));const de=B("th");we(de,"aria-hidden",!0);const Yn=($n,Ht)=>{const Xn=B("th","",$n);return Xn.scope=Ht,Xn},qn=B("tbody");In.append(B("thead","",B("tr","",de,Qe.map($n=>Yn($n,"col")))),qn);for(let $n=0;$n<Ne.length;$n++){const Ht=B("tr","",Yn(Ne[$n],"row"));for(let Xn=0;Xn<Qe.length;Xn++){const Qn=pe($n,Xn,D),An=B("td");if(H){const hn="Player "+(A+1)+", "+Ne[$n]+", "+Qe[Xn]+(J?", "+$t:""),un=t(hn,ie[A][Qn],"number",()=>{},-999,999);un.onchange=null,un.oninput=()=>{z[A][Qn]=un.checkValidity()?un.valueAsNumber:NaN},An.append(un)}else if(yn())An.append(ee(ie[0][Qn]));else if(J)An.className="ga-triple",An.append("("),ie.forEach((hn,un)=>{un&&An.append(", "),An.append(B("span","",String(hn[Qn]).replace("-","−")))}),An.append(")");else{const hn=ee(ie[0][Qn]),un=ee(ie[1][Qn]);An.append(B("b","",hn),", ",B("em","",un)),hn.length+un.length>8&&(An.style.fontSize=".86em")}Ht.append(An)}qn.append(Ht)}return In}function dn(A=-1){return(A>=0?S():en())!=="cube"?Ve(A):Ze("ga-matrices",Ve(A,0),Ve(A,1))}function wn(){if(x||v.game.preset!=="adjacent")return;const A=s("t",t("Parameter t",P.adjT,"number",H=>{P.adjT=H},-100,100)),D=Fe("Fill from parameter",()=>{z=structuredClone(rt.adjacent.a),z[2][6]=P.adjT,g()},"ga-soft","matrix");ne(Pe("Game parameter"),ln(A,D))}function On(A){const D=B("i","ga-player");return D.dataset.player=String(A+1),we(D,"aria-hidden",!0),D}function mn(){const A=t("Game name",_,"text",()=>{});A.required=!0,A.oninput=()=>{_=A.value},ne(s("Game name",A),Le(!0)),wn();for(let D=0;D<z.length;D++){const H=Pe(z.length===1?"Payoff matrix":"Player "+(D+1)+" payoffs");z.length!==1&&H.prepend(On(D)),ne(H,dn(D))}ne(ln(Fe(x?"Zero payoffs":v.game.preset?"Preset":"Revert",()=>{const D=x??(v.game.preset?gi(v.game.preset):v.game);z=structuredClone(D.payoffs),x||(_=D.name),P={adjT:6},g()}),Fe("Randomize",()=>{z=z.map(D=>D.map(()=>Math.floor(Math.random()*9)-4)),g()},"ga-soft","dice")),ln(Fe("Cancel",()=>d(x?"new":"edit")),dt(x?"Create game":"Apply",Un)),Oe("Save applies these edits and downloads the experiment as JSON."))}function Un(){const A=_.trim()||x?.name||"";if(!el.safeParse(A).success)return Bn("Enter a game name of 1–80 characters."),!1;if(z.flat().some(J=>!Number.isFinite(J))){Bn("Complete every payoff field with a number between −999 and 999.");const J=Ye(".ga-editgrid input:invalid"),ie=J?.closest("table");return ie?.inert&&be(Number(ie.dataset.face),!0),J?.focus(),!1}const D=!!x,H=structuredClone(z),L=D||JSON.stringify(v.game.payoffs)!==JSON.stringify(H);return x&&Z(x),E=I,(D||A!==v.game.name&&[Sr(v.game.name),"gameseer",v.game.name,""].includes(v.file))&&(v.file=Sr(A)),v.game.name=A,v.game.payoffs=H,v.game.kind==="cube"&&v.game.preset==="adjacent"&&(v.game.adjT=P.adjT),L&&(v.group==="sample"&&(v.starts=as(v)),b()),f("Game"),!0}function En(A){b(),v.p=A.slice(),Et(),k(),pn()}function Et(){for(const H of Ds("[data-coordinate]")){const L=Number(H.dataset.coordinate),J=v.p[L];H!==document.activeElement&&H.valueAsNumber!==J&&(H.value=H.type==="number"?fe(J,5).toFixed(Math.max(2,String(fe(J,5)).split(".")[1]?.length||0)):String(J)),H.type==="range"&&Jt(H)}const A=Ye("[data-third]");A&&(A.textContent=String(fe(1-v.p[0]-v.p[1],4)));const D=Ye("[data-live-result]");D&&(D.textContent=Hr(v.p))}function dr(A=!1){const D=Ze("gs-sliders"),H=Pe("Initial point");H.prepend(B("i","gs-point")),bn().forEach((pe,Ne)=>{const Qe=B("span","",pe,B("sub","","0")),cn=In=>{const de=v.p.slice();if(de[Ne]=In,rr()&&Ne<2&&de[0]+de[1]>1&&(de[1-Ne]=1-In),yn()){const Yn=(Ne+1)%3,qn=(Ne+2)%3,$n=de[Yn]+de[qn];de[Yn]=Ce(fe((1-In)*($n>0?de[Yn]/$n:.5),6),0,1-In),de[qn]=Math.max(0,1-In-de[Yn])}En(de)},$t=a("p."+Ne,"Initial "+pe,0,1,.001,cn),zn=t("Initial "+pe+" value",v.p[Ne].toFixed(2),"number",cn,0,1);zn.oninput=()=>{zn.checkValidity()&&cn(zn.valueAsNumber)},zn.onblur=()=>{zn.value=String(fe(v.p[Ne],5))},zn.onchange=()=>{zn.checkValidity()||(zn.value=String(v.p[Ne]))},$t.dataset.coordinate=String(Ne),zn.dataset.coordinate=String(Ne),D.append(Ze("gs-start",Qe,$t,zn))});const L=B("output");L.dataset.third="";const J=rr()?Oe(["Pr("+K().R[2]+") = 1 − p",B("sub","","0")," − q",B("sub","","0")," = ",L]):null,ie=Me(H,A?He(We("Settings",()=>f("Points"),"settings"),"Settings for initial points"):We("Random",()=>{const pe=bn().map(()=>fe(Math.random(),2));rr()&&pe[0]+pe[1]>1&&(pe[0]=fe(1-pe[0],2),pe[1]=fe(1-pe[1],2)),En(yn()?mt(en()).safe(pe):pe)},"dice"));ne(ie,D,J),Et()}const yt=()=>v.flow==="may"?Ki:Bu;function mr(){const A=yn()?null:Ze("ga-players",xe(sy()).map(J=>B("span","",On(J),"Player "+(J+1))));ne(Me(Pe("Payoff matrix"),We("Edit",()=>d("edit"),"edit")),Ze("ga-paywrap",Le(),dn(),A)),ne(Me(Pe("Dynamics"),He(We("Settings",()=>f("Dynamics"),"settings"),"Settings for dynamics")),Je()?r("rule","",os,h,"Learning rule"):r("flow","",yt(),h,"Dynamics")),dr(!0);const D=Fe(Y.ne.length===1&&!Y.sets.length?"Nash equilibrium":"Nash equilibria",()=>f("Analysis"),"");D.prepend(Wl("ne"));const H=Y.sets.find(J=>J.region===Y.kind),L=H?H.name:Y.sets.length?Y.ne.length?Y.ne.length===1&&Y.sets.length===1&&!Y.sets[0].area?Y.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":Y.ne.length+" isolated + continuum":"Continuum":Y.ne.length===1&&ba()?yn()&&Y.ne[0].every(J=>J===1/3)?"(⅓, ⅓, ⅓)":Hr(Y.ne[0]):Y.ne.length?Y.ne.length+" shown":"None found";ne(Ze("ga-nash",D,B("span",Y.sets.length?"ga-count":"",L),o("ne"))).classList.add("ga-bottom")}function Wn(){const A=Je(),D=!A&&v.flow==="custom";ne(Ze("ga-mode",B("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),A?r("rule","Learning rule",os):r("flow","Dynamics",yt())),A?ne(ln(c("step","Step size η",1e-4,2),c("iterations","Iterations",1,1e3,1)),ln(c("noise","Noise amplitude",0,10),c("randomSeed","Seed",1,9999,1))):(D&&ne(Pe("Vector field"),...bn().map((H,L)=>u("expr."+L,"V"+H,v.game.preset==="pennies"&&!jr(v.game)?L===0?"x (1−x) (4y−2)":"y (1−y) (2−4x)":"Component "+H)),Zt("Expression editor only. Inputs stay unevaluated.")),ne(v.flow==="entropy"?c("lambda","Regularization weight λ",0,100):["logit","imit"].includes(v.flow)?c("temp","Temperature T",.01,100):null,ln(c("horizon","Time horizon",.1,100),c("resolution","Samples",50,tl,1)))),D||ne(Pe(A?"Update rule":"Equations of motion"),fy()),ne(Me(We("Calculation options",()=>f("Analysis"),"settings"),dt("Update graph",()=>{b(),y(),Bn(D?"Custom field stored for this experiment.":"Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function It(A){return A.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(H=>H.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(H=>H.split(/[,\s]+/).map(Number))}function Hn(){dr();const A={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},D=ne(Me(Pe("Additional initial points"),o("start")),r("group","",A,h,"Initial point generator"));if(v.group==="random"&&D.append(ln(c("number","Count",1,ft,1),c("seed","Seed",1,9999,1)),We("Resample",()=>h("seed",v.seed%9999+1),"dice")),["grid","interior"].includes(v.group)){const L=v.group==="interior",J=bn().slice(0,yn()?2:3).map((ie,pe)=>c((L?["ix","iy","dz"]:["dx","dy","dz"])[pe],"d"+ie,.025,L?.49:1));D.append(ln(...J.slice(0,2))),J.length>2&&D.append(ln(...J.slice(2))),L&&D.append(Oe("Half-step offsets · spacing 2d"))}if(v.group==="custom"){const L=He(B("textarea"),"Custom initial points");L.rows=3,L.maxLength=ft*100,L.value=v.starts.map(J=>J.join(", ")).join(`
`),D.append(Oe("One point per line · "+bn().join(", ")),L,ln(Fe("Add current",()=>{if(It(L.value).length>=ft)return Bn("The list can contain up to "+ft+" points.");L.value+=(L.value.trim()?`
`:"")+v.p.join(", ")}),dt("Apply list",()=>{const J=It(L.value);if(J.length>ft||!J.every(mt(en()).validPoint))return Bn("Use up to "+ft+" valid points in "+bn().length+" coordinates"+(rr()?" with p + q ≤ 1.":yn()?" with p + q + r = 1.":"."));v.starts=J,v.highlight=0,y()})))}const H=Y.seeds.length;if(H){v.highlight=Ce(v.highlight,0,H-1);const L=Object.fromEntries(Y.seeds.map((J,ie)=>[ie,ie+1+"   "+Hr(J)]));ne(Me(Pe("Highlight a point"),Oe(H+(H===ft?" points (max)":" points"))),ln(r("highlight","",L,(J,ie)=>{v.highlight=Number(ie),En(Y.seeds[v.highlight]),g()},"Point index"),Fe("Use point",()=>{En(Y.seeds[v.highlight]),g()})),v.group!=="custom"?We("Edit as a list",()=>{v.group="custom",v.highlight=0,y()},"edit"):null)}ne(Me(We("Orbit settings",()=>f("Dynamics"),"settings"),We("Show layers",()=>m("layers"),"layers"))).classList.add("ga-bottom")}function hr(A){if(!A.length)return Oe("No points found.");const D=Ze("ga-coords"),H=L=>Fe(Hr(L),()=>En(L),"ga-soft","target","Use as initial point");if(D.append(...A.slice(0,12).map(H)),A.length>12){const L=Fe("Show "+(A.length-12)+" more",()=>{const J=A.slice(12).map(H);L.replaceWith(...J),J[0].focus()});D.append(L)}return D}function gr(A,D=!1){const H=D&&Je(),L=cl(A.name,H);if(A.region===Y.kind)return Ze("ga-point-set",Me(B("h3","",L),Oe(A.formula)));let J=v.eqIndex,ie=J;const pe=()=>A.at(J/100,A.area?ie/100:void 0),Ne=a("eqIndex",A.area?L+" first coordinate":H?"Point on fixed set":D?"Point on rest segment":"Point on equilibrium curve",0,100,1,cn=>{J=cn,v.eqIndex=cn,En(pe())}),Qe=A.area?a("eqIndex",L+" second coordinate",0,100,1,cn=>{ie=cn,En(pe())}):null;return Ze("ga-point-set",Me(B("h3","",L),Oe(A.formula)),...(A.equations??[]).map(cn=>Ze("ga-formula",cn)),Ne,Qe)}function yr(){ne(Pe("Calculate"),Ze("ga-border",l("orbits","Orbits"),p("field"),l("rest",Je()?"Deterministic fixed points":"Rest points")),l("live","Live coordinates")),ne(Me(Pe("Nash equilibria"),o("ne")),Y.ne.length||!Y.sets.length?hr(Y.ne):null,...Y.sets.map(D=>gr(D))),v.rest&&ne(Me(Pe(Ar("rest")),o("rest")),Y.restIncomplete?Zt(Hl(Je())):null,Y.diagnostic?Oe("Unavailable for this choice of dynamics."):Y.rest.length||!Y.restSets.length&&!Y.restIncomplete?hr(Y.rest):null,...Y.restSets.map(D=>Y.sets.includes(D)?D.region===Y.kind?Oe(Je()?"Every point is fixed.":"Every point is at rest."):Oe("Includes the "+D.name+" · "+D.formula):gr(D,!0))),Y.sets.some(D=>D.region===Y.kind)&&dr();const A=B("output","",Hr(v.p));A.dataset.liveResult="",ne(Ze("ga-line ga-numbers","Initial point",A,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),We("View data",()=>{v.exportTab="Data",d("export")},"export")).classList.add("ga-bottom")}return{startEditor:R,editorKind:S,applyEditor:Un,leaveGame:C,shapeChoice:re,payoffEditor:mn,gamePage:mr,dynamicsPage:Wn,pointsPage:Hn,analysisPage:yr,movePoint:En}}function dy(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:a}=n,{segments:c,toggle:u,layerToggle:l,label:p,dropdown:d,input:f,num:m,textField:h,slide:y,eye:g}=e;function b(){const _=Ze("ga-layout"),x=v.width/v.height,P=()=>v.width>=v.height?fe(v.width/v.height,2)+" ∶ 1":"1 ∶ "+fe(v.height/v.width,2),S=u("locked","Lock aspect ratio"),E=B("output","",P());S.classList.add("ga-locked"),He(S,"Lock aspect ratio"),S.insertBefore(E,S.lastChild);const I=fo[v.format],N=I[1]===v.width&&I[2]===v.height?v.format:"custom";for(const[R,[K,T,Z]]of Object.entries(fo)){const re=Fe("",()=>{if(R!=="custom"){const ee=v.locked?fe(T/x,3):Z;if(ee<30||ee>500)return Bn("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");v.width=T,v.height=ee}v.format=R,i()},"");re.dataset.layout=R,re.append(B("i"),B("span","",K,B("small","",R==="custom"?"Set size":T+" × "+Z))),_.append(on(re,R===N))}const F=f("Width (mm)",v.width,"number",()=>{},30,500),C=f("Height (mm)",v.height,"number",()=>{},30,500);for(const R of[F,C])R.oninput=()=>{if(!R.checkValidity())return;const K=R===F?R.valueAsNumber:v.locked?fe(R.valueAsNumber*x,3):v.width,T=R===C?R.valueAsNumber:v.locked?fe(R.valueAsNumber/x,3):v.height;if(Math.min(K,T)<30||Math.max(K,T)>500)return Bn("Both dimensions must be between 30 and 500 mm.");Bn(),v.width=K,v.height=T,v.format="custom";for(const Z of _.querySelectorAll("button"))on(Z,Z.dataset.layout===v.format);F!==R&&F.valueAsNumber!==K&&(F.value=String(K)),C!==R&&C.valueAsNumber!==T&&(C.value=String(T)),E.textContent=P(),pn()},R.onchange=()=>{const K=R===F?v.width:v.height;R.valueAsNumber!==K&&(R.value=String(K),Bn("Both dimensions must be between 30 and 500 mm."))};ne(Pe("Canvas size"),_,ln(p("Width (mm)",F),p("Height (mm)",C)),S,y("padding","Margins",0,18,1,"%")),ne(Pe("Appearance"),d("background","",no(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),We("Use figure defaults",()=>{Object.assign(v,ol(v.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),ne(Me(We("Plot layers",()=>o("layers"),"layers"),dt("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function k(){const _=u("labels","Show title");ne(Pe("Plot text"),h("heading","Title","Untitled plot",()=>{v.heading.trim()&&(v.labels=!0,on(_,!0)),a()}),Oe("Use _ for subscripts and ^ for superscripts, as in x_0 or p^{12}."),_),Mt()?ne(u("axisLabels","Axis labels"),ln(h("timeAxis","X axis",Je()?"Iteration":"Time"),h("probAxis","Y axis","Probability")),u("ticks","Tick labels"),m("ytick","Grid spacing y",.05,1)):Jl()?ne(u("axisLabels","Axis labels"),ln(h("axes.0","X axis","x"),h("axes.1","Y axis","y")),u("ticks","Tick labels"),ln(m("xtick","Grid spacing x",.05,1),m("ytick","Grid spacing y",.05,1))):ne(m("xtick","Grid spacing",.05,1),Pe("Strategy history"),Oe("Variable names"),ln(...bn().map((x,P)=>h("axes."+P,x,x)))),Mt()||ne(l("payoffLabels")),ne(y("points","Type size",8,20,.5," pt"))}function w(){const _=v.layer,x=v.styles[_],P=["ne","rest","start","tracker"].includes(_),S=["payoffLabels","weight"].includes(_),E=Object.fromEntries(Object.keys(ko).map(K=>[K,Ar(K)])),I=Y.diagnostic&&["trace","orbits","field","rest","tracker"].includes(_)?"Unavailable for this choice of dynamics.":!v.orbits&&["orbits","trace","tracker"].includes(_)||!v.rest&&_==="rest"?"Calculation disabled in Plot → Data":"";ne(Me(Pe("Plot element"),g(_,E[_])),d("layer","",E,s,"Plot element"),I?Oe(I):_==="tracker"&&kt(_)?Oe("The marker shows the current position."):null,_==="trace"&&!Mt()?u("style.initial","Show initial point"):null);const N=Ze("gs-palette"),F=["nbRed","nbGreen","nbBlue","purple","black","custom"];F.includes(x.ink)||F.unshift(x.ink);for(const K of F){const T=Fe("",()=>{v.mono=!1,x.scheme="Flat",s("style.ink",K)},"","check",hi[K]);T.dataset.paint=K,T.style.setProperty("--sw",K==="custom"?x.custom:Te(K)),N.append(on(T,K===x.ink))}let C=null;if(x.ink==="custom"){const K=He(B("input","cursor-interaction"),"Custom color");K.type="color",K.value=x.custom;const T=He(B("input"),"Hex color");T.type="text",T.maxLength=7,T.value=x.custom.toUpperCase(),T.spellcheck=!1;const Z=N.lastElementChild,re=ee=>{x.custom=ee,v.mono=!1,x.scheme="Flat",Z.style.setProperty("--sw",ee),a(),pn()};K.oninput=()=>{T.value=K.value.toUpperCase(),re(K.value)},T.oninput=()=>{const ee="#"+T.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(ee)&&(K.value=ee,re(ee))},T.onblur=()=>{T.value=x.custom.toUpperCase()},C=Ze("ga-line ga-swatch-row",Oe("Custom"),K,T)}const R=_==="response";ne(Me(Pe(S?"Text color":"Color"),Oe(v.mono?"Monochrome":x.scheme==="Flat"?hi[x.ink]:x.scheme+" · time")),N,C,["trace","orbits"].includes(_)?c("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),R?y("style.size","Head size",5,26,1," pt"):y("style.size",P?"Marker size":S?"Text size":"Line weight",P?1:S?9:.25,P?13:S?20:5,P||S?.5:.25," pt"),P?d("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):S||R?null:c("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),ne(u("mono","Monochrome"),Me(We("Restore style",()=>{Object.assign(v.styles[_],Vu()[_],{show:kt(_)}),i()},"rewind"),We("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function z(){ne(Me(Pe("Orbit arrows"),We("Line styles",()=>{v.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),ne(Me(Pe(Ar("field")),g("field")),c("origin",{grid:"Uniform grid",seeds:"Initial points"}),v.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const _=ne(Me(Pe("Preference arrows"),g("response"))),x=He(B("input"),"Preference arrow size"),P=B("output","",v.styles.response.size+" pt");x.type="range",x.min="5",x.max="26",x.value=String(v.styles.response.size),Jt(x),x.oninput=()=>{v.styles.response.size=x.valueAsNumber,P.textContent=x.value+" pt",Jt(x),a(),pn()},_.append(B("label","ga-setting",Me(B("span","ga-label","Head size"),P),x),Me("Payoff differences",g("weight"))),yn()&&_.append(Oe("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:k,stylePage:w,arrowsPage:z}}let ze="",sn="",at=!1,So=!1,Dn=!1,so=0,io=0,vn=null,ye=null,to=0,ri=0,Ct=null,pt=null;const wa=ay({change:or,layerSwitch:xa,repaint:Rr,resetTime:Es,transport:Po,inspector:ht}),{segments:Uo,toggle:$i,dropdown:tr,input:my,num:hy,textField:gy,range:yy,slide:by}=wa,Yl={update:gt,inspector:ht,repaint:Rr,resetTime:Es,change:or,open:Dt,toTab:Rt,toggleFly:Zr},{startEditor:vy,applyEditor:wy,editorKind:ky,leaveGame:Xl,shapeChoice:xy,payoffEditor:qc,gamePage:_y,dynamicsPage:zy,pointsPage:My,analysisPage:Sy,movePoint:Gc}=py(wa,Yl),{layoutPage:Py,labelsPage:Oy,stylePage:Ey,arrowsPage:Iy}=dy(wa,Yl),Yo=Ye("#experiment-file"),Bc=Ye("#file-error");function wo(e){Bc.hidden=!e,Bc.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const ao=()=>v.file.trim()||Sr(v.game.name);function Ql(){if(!((ze==="edit"||ze==="new")&&!wy()))try{Dn&&(Kn(),Ot()),pn(),ml(oa(v),ao()+".json","application/json"),wo()}catch(e){wo(e)}}Yo.onchange=async()=>{const e=Yo.files?.[0];if(!e)return;Yo.value="";let n;try{n=await wg(e)}catch(t){wo(t);return}Kn(),wo(),pt=null,vn=null,Xl(),Object.assign(v,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),Rt(va())};function ka(){ye=Ng(v,Y,{panel:ze,focus:at,movieMode:fr,activeEdit:_r,editCaption:$y})}let _r=null;function $y(e,n,t,r,o){if(_r&&_r.blur(),t?.isConnected||(t=qo.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=He(B("input"),n);s.type="text",s.maxLength=80,s.value=String(Nn(e)),s.dataset.plotKey=e,ve.querySelector('[data-label="'+e+'"]')?.remove();const i=ir.clientWidth,a=ir.clientHeight,c=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=c+"px",s.style.left=Ce(r-c/2,8,i-c-8)+"px",s.style.top=Ce(o-17,4,a-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(_r===s){if(_r=null,!u){const l=s.value.trim();Er(e,l);const p=ps.querySelector('input[data-key="'+e+'"]');p&&(p.value=String(Nn(e))),pn()}ka(),Ot()}},_r=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function Es(){Kn(),v.time=0}function or(e,n){Er(e,n),["flow","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&Es(),e==="layer"&&Mt()&&!["trace","tracker","border","grid"].includes(String(n))&&(v.view="phase"),gt()}function Rt(e){ze="",sn="",at=!1,So=!1,e==="Animation"?v.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(v.mode="figure",v.figure=e):(v.mode="explore",v.explore=e),gt()}function Dt(e){ze=ze===e?"":e,sn="",at=!1,So=!1,(ze==="games"||ze==="edit"||ze==="new")&&vy(ze),ze==="export"&&(Kn(),Fr()&&ye&&(pt={W:ye.W,H:ye.H,key:ef(),scene:Kc(v)})),gt()}function xa(e){v.styles[e].show=!kt(e),gt()}const Fr=()=>ze==="export"&&v.exportTab==="Plot",sr=()=>v.outputLayout==="view",fs=()=>sr()?v.imageType:v.filetype,Ny=()=>ao()+"."+fs().toLowerCase(),ef=()=>JSON.stringify([v.game,v.view,v.p,v.time,v.theta,v.phi,v.roll,v.scale,v.depthCue,v.styles]);function nf(){const e=++ri;if(cancelAnimationFrame(to),to=0,Ct&&(Ct.preview.remove(),URL.revokeObjectURL(Ct.url),Ct=null),!Fr()){pt=null;return}pt&&(Dn||ef()!==pt.key)&&(pt=null);const n=Ye("[data-image-action]"),t=Ye("[data-image-status]"),r=Ye("[data-image-size]"),o=Ye("[data-image-bytes]"),s=pt??ye;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=bf(v,s);if(r.textContent=i.label,Dn||vn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",to=requestAnimationFrame(async()=>{to=0;try{const a=fs();if(a==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const c=sr()&&pt?pt.scene:Kc(v),u=await vf(c,i,a);if(e!==ri||!Fr()){URL.revokeObjectURL(u.url);return}ir.append(u.preview),Ct=u,n.disabled=!1,o.textContent=u.bytes<1e6?fe(u.bytes/1e3,1)+" KB":fe(u.bytes/1e6,2)+" MB",t.textContent=""}catch(a){e===ri&&(t.textContent=a instanceof wf?a.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function jy(){if(!Ct)return;const e=B("a");e.href=Ct.url,e.download=Ny(),e.click()}function Ty(){const e=v.exportTab==="Data",n=v.exportTab==="Movie",t=n?"mov":e?v.data==="Trajectory"?"csv":"json":fs().toLowerCase(),r=B("span","ga-minor",ao()+"."+t);if(!e&&!n&&ne(Pe("Source"),Uo("outputLayout",{view:"Current view",paper:"Print layout"})),ne(gy("file","File name",Sr(v.game.name),()=>{r.textContent=ao()+"."+t;const s=ds.querySelector("textarea");e&&s&&(s.value=Jo(v,Y))})),e){const s=He(B("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=Jo(v,Y),ne(tr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),Me(Pe("Data preview"),We("Select all",()=>{s.focus(),s.select()})),s,r);const i=v.data==="Experiment"?dt("Save experiment",Ql,"save"):dt("Download "+t.toUpperCase(),()=>ml(Jo(v,Y),ao()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=v.data==="Trajectory"&&!Y.active,ne(i,Zt(uy(v,Y)));return}if(n)ne(tr("movie","QuickTime codec",no(["H.264","ProRes 422"])),ln(hy("seconds","Duration (s)",1,120,1),tr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),tr("trail","Other orbits",no(["Full orbit","Reveal over time"])));else{const s=fs(),i=s==="PNG"?sr()?Uo("multiplier",{1:"1×",2:"2×",4:"4×"}):tr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;ne(Pe("Format"),sr()?Uo("imageType",no(["PNG","SVG"])):Uo("filetype",no(["PDF","SVG","PNG"])),i,s==="PDF"?Zt("Vector artwork with embedded fonts."):null);const a=B("output","ga-export-size"),c=Zt("Preparing image…"),u=He(B("output","ga-minor"),"File size");u.dataset.imageBytes="",a.dataset.imageSize="",c.dataset.imageStatus="",we(c,"role","status");const l=dt("Download "+s,jy,"export");l.dataset.imageAction="",l.disabled=!0,ne(Me(Pe(sr()?"Current view":"Print layout"),a),Me(u,Oe(v.background)));const p=gl(v).points;ne(l,c,!sr()&&p<v.points?Zt("Base type reduced to "+fe(p,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=v.width+" × "+fe(v.height,2)+" mm";ne(Me(Pe("Output preview"),We("Layout",()=>Rt("Layout"),"photo")),Ze("ga-values",Me("Size",B("output","",o)),Me("Background",B("output","",v.background)),Me("Color",B("output","",v.mono?"Monochrome":"Full color")),Me("Frames",B("output","",v.seconds*v.fps))),r),ne(dt(Dn?"Pause preview":"Play preview",()=>{rf(),ht()},Dn?"pause":"play"),Zt("Movie preview only.")).classList.add("ga-bottom")}function Ay(){ne(Pe("Playback"),tr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),$i("loop","Loop playback"),$i("live","Live coordinates")),ne(Pe("Game and data"),Fe("Choose a game",()=>Dt("games"),"ga-soft","book"),Fe("Inspect data",()=>{v.exportTab="Data",Dt("export")},"ga-soft","matrix"))}function Fy(){ne(Zt("Clear edited games, points and formatting?"),ln(Fe("Cancel",()=>{So=!1,ht()}),dt("Reset all",()=>{Kn(),Xl(!0),Object.assign(v,sl(),Vo,{highlight:0,exportTab:"Plot",data:"Experiment"}),Rt("Game")})))}function Zy(){const e=ze==="new"?ky():en(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=_t[e][0].split(" "),r=kf(n);r.append(B("span",""," "+t));const o=Me(r),s=!ze&&v.mode==="explore";ze?o.append(We("Back",()=>Dt(ze),"back")):(s&&o.append(We("Reset",()=>{So=!0,ht(),ds.scrollTop=0},"rewind")),(s||v.mode==="figure")&&o.append(We("Games",()=>Dt("games"),"book")));const i=ze==="new"?"New game":v.game.name+(jr(v.game)?" *":""),a=s?Fe(i,()=>Dt("games"),"ga-name"):B("span","ga-name",i);if(s&&a.append(qt("chevron")),No.replaceChildren(o,B("h1","ga-game-title",a)),ze==="edit"&&No.append(Oe("Edit payoffs")),!ze&&!s&&No.append(Oe(ry())),!ze&&v.mode==="figure"&&!ba()&&!Mt()){const c=tr("depthCue","Depth cue",Ku,(u,l)=>{Er(u,l),Rr(),pn()});c.classList.add("ga-depth"),No.append(c)}ps.classList.toggle("ga-sym",e==="simplex")}function ht(){ds.replaceChildren(),Us.replaceChildren(),Bn();const e=v.mode==="figure",n=v.mode==="experiment";ps.setAttribute("aria-label",ze||iy()+" settings"),Zy();const t=ze==="export"?["Plot","Data","Movie"]:ze||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];Us.hidden=!t.length;const r=ze==="export"?v.exportTab:va();for(const s of t){const i=s==="Analysis"?"Data":s,a=()=>ze==="export"?or("exportTab",s):Rt(s);Us.append(on(Fe(i,a,""),r===s))}const o=ze?{games:xy,edit:qc,new:qc,export:Ty}[ze]:{Game:_y,Animation:Ay,Dynamics:zy,Points:My,Analysis:Sy,Layout:Py,Labels:Oy,Style:Ey,Arrows:Iy}[r];So?Fy():o()}function Zr(e){sn=sn===e?"":e,_a()}const Cy=(e,n)=>fe(hl(e+n),12);function oi(e,n){let t=v[e];const r=c=>{c!==v[e]&&(v[e]=c,af(),Rr(),pn())},o=my(n+" in degrees",v[e],"number",r,0,360);o.dataset.angle=e,o.inputMode="decimal";const s=B("span","ga-angle-error","Use 0° to 360°.");we(s,"role","alert"),s.hidden=!0,o.onfocus=()=>{t=v[e],o.select()},o.oninput=()=>{s.hidden=o.validity.valid,o.validity.valid&&r(o.valueAsNumber)},o.onchange=()=>{o.validity.valid&&r(o.valueAsNumber)},o.onblur=()=>{o.validity.valid||(o.value=String(t),r(t)),s.hidden=!0};const i=(c,u)=>{c.preventDefault(),r(Cy(v[e],u*(c.shiftKey?10:1)))};o.onkeydown=c=>{if(o.validity.valid&&(c.key==="ArrowUp"||c.key==="ArrowDown"))return i(c,c.key==="ArrowUp"?1:-1);if(!(c.key!=="Enter"&&c.key!=="Escape")){if(c.preventDefault(),c.stopPropagation(),c.key==="Escape")o.value=String(t),r(t);else if(!o.validity.valid){s.hidden=!1;return}o.blur()}};const a=yy(e,n,0,360,"any",c=>{a.value=String(Math.round(c)),Jt(a),r(a.valueAsNumber)});return a.onkeydown=c=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[c.key];u&&i(c,u)},Ze("ga-setting",Me(B("span","ga-label",n),B("label","ga-degrees",o,"°")),s,a)}function _a(){const e=sn==="camera";lt.hidden=!sn;for(const t of["layers","camera"])we(rn(t),"aria-expanded",sn===t);if(lt.replaceChildren(),!sn)return;if(lt.classList.toggle("ga-camera",e),lt.append(Me(Pe(e?"Projection":"Layers"),Fe("",()=>Zr(sn),"gs-action gs-plain","close","Close"))),e){lt.append(Oe(_t[en()][1]),oi("theta","θ · Tilt angle"),oi("phi","φ · Azimuthal angle"),oi("roll","ψ · Roll angle"),by("scale","Zoom",.6,1.4,.05,"×"),$i("signpost","Show signpost")),lt.append(Fe("Reset view",()=>{Object.assign(v,Wi(en())),gt()},"ga-soft","rewind"));return}const n=Mt()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","field","start","tracker"],["ne","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=Ze("gs-layers");for(const o of t){const s=kt(o),[,i]=ko[o],a=on(Fe(Mt()&&o==="trace"?"Strategies":Ar(o),()=>xa(o),""),s),c=B("span","gs-sign");o==="ne"||o==="rest"?c.append(Wl(o)):(c.style.color=o==="grid"&&v.styles.grid.ink==="mesh"?"var(--quiet)":ya(o),c.append(qt(i))),a.prepend(c),a.append(qt(s?"eye":"off")),a.dataset.layer=o,r.append(a)}lt.append(r)}}function fr(){return ze==="export"&&v.exportTab==="Movie"}function Po(){const e=rn("play");e.replaceChildren(qt(Dn?"pause":"play")),He(e,Dn?"Pause trajectory":"Play trajectory");const n=rn("speed");n.textContent=v.speed+"×",He(n,"Playback speed, "+v.speed+"×"),on(rn("loop"),v.loop);const t=Ye('[data-var="time"]');t.max=String(xt()),t.step=Je()?"1":".01",Ye(".gs-end").textContent=String(xt()),Ye(".gs-time i").textContent=Je()?"n":"t";for(const r of[e,rn("rewind"),t,rn("speed"),rn("loop")])r.disabled=!Y.active}function Ot(){const e=Je()?Math.round(v.time):v.time,n=Ye('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),Jt(n),Ye('[data-read="time"]').textContent=Je()?String(e):e.toFixed(2),ye?.playMarker(),ze==="export"&&v.exportTab==="Data"&&v.data==="Experiment"&&!Dn&&!vn){const r=ds.querySelector("textarea");r&&(r.value=Jo(v,Y))}(Fr()||to||Ct||pt)&&nf();const t=Ye(".ga-live");if(!t.hidden){const r=oy(Y);t.replaceChildren(...bn().map((o,s)=>wi(B("span"),(v.axes[s]||o)+" = "+r[s].toFixed(v.precision))))}}function Kn(){Je()&&(v.time=Math.round(v.time)),Dn=!1,so=0,io&&cancelAnimationFrame(io),io=0,Po()}function tf(e){if(!Dn)return;const n=so?Math.min(.1,(e-so)/1e3):0;so=e;const t=fr()?xt()/v.seconds:v.speed*(Je()?6:1);v.time+=n*t,v.time>=xt()&&(v.loop?v.time%=xt():(v.time=xt(),Kn(),pn(),fr()&&ht())),Ot(),Dn&&(io=requestAnimationFrame(tf))}function rf(){Y.active&&(Dn?Kn():(v.time>=xt()&&(v.time=0),Dn=!0,so=0,io=requestAnimationFrame(tf)),Po(),Ot(),pn())}function Rr(){const e=Y.active;Ii(),e!==Y.active&&(Y.active?Po():Kn()),Ti.style.setProperty("--trace",ya("trace"));const n=fr()||Fr()&&!sr();Ye(".gs-main").classList.toggle("ga-paper-grid",n),ir.style.setProperty("--ratio",String(v.width/v.height)),ir.classList.toggle("ga-flat",v.background==="Ivory"),ir.classList.toggle("ga-transparent",v.background==="Transparent");const t=Ye(".ga-warning");t.textContent=cy(v,Y,fr()),Y.timedOut&&t.append(" ",We("Run anyway",()=>{Ii(!0),gt()},void 0,"Run without a time limit. The tab may be unresponsive until the calculation finishes.")),t.hidden=!t.textContent,Ye(".ga-live").hidden=!v.live||!Y.active,ka(),Ot()}function gt(e=!0){v.time=Ce(v.time,0,xt()),Je()&&(v.time=Math.round(v.time)),ba()||Mt()?(rn("camera").hidden=!0,sn==="camera"&&(sn="")):rn("camera").hidden=!1,Ti.classList.toggle("is-focus",at);const n=ze==="export"?"export":v.mode;for(const t of["explore","experiment","figure","export"])on(rn(t),n===t);for(const t of["phase","history"])on(rn(t),v.view===t);on(rn("grid"),kt("grid")),on(rn("focus"),at),rn("focus").replaceChildren(qt(at?"contract":"focus")),He(rn("focus"),at?"Show inspector":"Focus on plot"),rn("focus").dataset.tooltip=rn("focus").getAttribute("aria-label"),Ii(),Y.active||Kn(),ht(),_a(),Po(),Rr(),e&&pn()}const Ly={save:Ql,load:()=>Yo.click(),explore:()=>Rt(v.explore),experiment:()=>Rt("Animation"),figure:()=>Rt(v.figure),export:()=>{ze!=="export"&&(v.exportTab="Plot"),Dt("export")},phase:()=>{sn="",or("view","phase")},history:()=>{sn="",or("view","history")},layers:()=>Zr("layers"),camera:()=>Zr("camera"),grid:()=>xa("grid"),focus:()=>{at=!at,sn="",gt()},play:rf,rewind:()=>{Es(),Ot(),fr()&&ht(),pn()},loop:()=>or("loop",!v.loop),speed:()=>{const e=[.25,.5,1,2,4,8];or("speed",e[(e.indexOf(v.speed)+1)%e.length])}};for(const[e,n]of Object.entries(Ly)){const t=rn(e);t.classList.add("cursor-interaction"),t.onclick=n}const Jc=Ye('[data-var="time"]');Jc.oninput=()=>{Kn(),v.time=Jc.valueAsNumber,Ot(),fr()&&ht(),pn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(sn){const n=sn;Zr(n),rn(n).focus()}else at?(at=!1,gt()):ze&&Dt(ze)});gf.addEventListener("pointerdown",e=>{sn&&e.target instanceof Element&&!lt.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(sn="",_a())});function za(e){if(e.currentTarget===Sn||ye?.cameraFrame)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(ve.getScreenCTM().inverse());return[n.x,n.y]}function of([e,n,t]){v.theta=fe(e,3)%360,v.phi=fe(n,3)%360,v.roll=fe(t,3)%360,Rr(),af()}function sf(e){if(!vn||!ye||vn.id!==e.pointerId||vn.source!==e.currentTarget)return;const[n,t]=za(e);if(Mt())v.time=Ce((n-ye.left)/ye.span)*xt(),Je()&&(v.time=Math.round(v.time)),Ot();else if(ye.triangle){const r=mt(en()).safe(ye.fromTriangle(n,t));Gc(r)}else ye.planar?Gc([fe(Ce((n-ye.left)/ye.span),3),fe(Ce(1-(t-ye.yt)/ye.rise),3)]):of(vn.rotate(n-vn.x,t-vn.y))}ve.addEventListener("pointerdown",e=>{if(e.button!==0||!ye||vn)return;const[n,t]=za(e);ye.planar&&(n<ye.left-6||n>ye.left+ye.span+6||t<ye.yt-6||t>ye.yt+ye.rise+6)||ye.triangle&&ye.fromTriangle(n,t).some(r=>r<-.03)||(ve.setPointerCapture(e.pointerId),e.preventDefault(),Kn(),vn={x:n,y:t,id:e.pointerId,source:ve,rotate:ye.cameraFrame&&zg(ye.cameraFrame,ye.zoom)},ye.planar&&sf(e))});let Ni=!1;function af(){if(sn==="camera")for(const e of["theta","phi","roll"]){const n=lt.querySelector('[data-key="'+e+'"]'),t=lt.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(v[e]),Jt(n)),t&&t.valueAsNumber!==v[e]&&(t.value=String(v[e]))}}Sn.addEventListener("pointerdown",e=>{if(e.button!==0||!e.isPrimary||vn||!ye?.cameraFrame)return;const[n,t]=za(e),r=sa(ye.cameraFrame.cam,.9);Ni=!1,Sn.setPointerCapture(e.pointerId),e.preventDefault(),Kn(),vn={x:n,y:t,source:Sn,id:e.pointerId,rotate:(o,s)=>(Math.hypot(o,s)>2&&(Ni=!0),r(o,s))}});Sn.onclick=e=>{(!e.detail||!Ni)&&Zr("camera")};Sn.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!n||!ye?.cameraFrame)return;e.preventDefault();const t=sa(ye.cameraFrame.cam,e.shiftKey?10:1);of(t(n[0],n[1])),pn()};for(const e of[ve,Sn]){e.addEventListener("pointermove",n=>{n instanceof PointerEvent&&sf(n)});for(const n of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(n,t=>{!(t instanceof PointerEvent)||!vn||vn.id!==t.pointerId||vn.source!==e||(vn=null,ze==="export"&&(ht(),Fr()&&nf()),pn())})}Ti.style.setProperty("--accent",Ju);try{await yf()}catch{wo(new Error("Could not load Gentium. The plot is using a fallback font."))}gt(!1);let Vc=0;new ResizeObserver(()=>{cancelAnimationFrame(Vc),Vc=requestAnimationFrame(()=>{const{width:e,height:n}=ve.getBoundingClientRect();e===ye?.W&&n===ye.H||(ka(),Ot())})}).observe(ir);
