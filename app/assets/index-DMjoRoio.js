import{s as we,n as Xl,a as Pr,c as ze,r as fe,g as Zc,b as be,x as mn,e as B,d as ke,f as Pn,h as ye,$ as He,i as We,j as Zo,k as Ze,l as bt,p as Na,m as Ql,o as sn,q as Se,t as tt,u as Dt,v as Ce,w as as,y as Ee,z as ne,A as Pe,B as Ft,C as en,D as dn,E as ft,F as Ts,G as on,H as xi,I as ef,J as ut,K as nf,L as sr,M as cs,N as As,O as Cc,P as tf,Q as rf,R as of,S as sf,T as Mo}from"./figures-BtUWs031.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function Ws(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function Ta(e,n="|"){return e.map(t=>qc(t)).join(n)}function Hs(e,n){return typeof n=="bigint"?n.toString():n}class af{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function us(e){return new af(e)}function cf(e){return e==null}function _i(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function uf(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function Bt(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function zi(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function St(e){return zi(e._zod.def)??e._zod.def.shape}function Lc(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return Bt(this,n,r),r},enumerable:!0,configurable:!0})}function Rc(e,n,t){n in e?Bt(e,n,t):e[n]=t}function cr(e,n,t,r){const o=St(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?Lc(e,s,()=>{const a=n._zod.def.shape[s];return r?r(a,s):a}):Rc(e,s,r?r(i.value,s):i.value))}}function lf(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?Lc(e,t,()=>n[t]):Rc(e,t,r.value))}}function Ln(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function ff(e){return JSON.stringify(e)}function pf(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Dc="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function so(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const df=us(()=>{if(at.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function io(e){if(so(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(so(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Uc(e){return io(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const mf=new Set(["string","number","symbol"]);function Or(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Jt(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function X(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function qc(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function hf(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const Gc={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},gf={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function yf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return cr(s,e,ls(e,n)),Jt(e,Ln(t,{shape:s,checks:[]}))}function ls(e,n){const t=St(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function bf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(ls(e,n)),i={};return cr(i,e,Reflect.ownKeys(St(e)).filter(a=>!s.has(a))),Jt(e,Ln(t,{shape:i,checks:[]}))}function vf(e,n){if(!io(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=St(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Jt(e,Ln(e._zod.def,{shape:Bc(e,n)}))}function Bc(e,n){const t={};return cr(t,e,Reflect.ownKeys(St(e))),lf(t,n),t}function wf(e,n){if(!io(n))throw new Error("Invalid input to safeExtend: expected a plain object");return Jt(e,Ln(e._zod.def,{shape:Bc(e,n)}))}function kf(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};cr(t,e,Reflect.ownKeys(St(e))),cr(t,n,Reflect.ownKeys(St(n)));const r=Ln(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return Jt(e,r)}function Aa(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const a=t?new Set(ls(n,t)):void 0,c={};return cr(c,n,Reflect.ownKeys(St(n)),e&&((u,l)=>a&&!a.has(l)?u:new e({type:"optional",innerType:u}))),Jt(n,Ln(n._zod.def,{shape:c,checks:[]}))}function xf(e,n,t){const r=t?new Set(ls(n,t)):void 0,o={};return cr(o,n,Reflect.ownKeys(St(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),Jt(n,Ln(n._zod.def,{shape:o}))}function rt(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function _f(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function fs(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function Gr(e){return typeof e=="string"?e:e?.message}function ja(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function Ys(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function Fr(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:Gr(e.inst?._zod.def?.error?.(e))??Gr(s?.(e))??Gr(n?.error?.(e))??Gr(t.customError?.(e))??Gr(t.localeError?.(e))??"Invalid input",a={};for(const c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(a[c]=e[c]);return a.path??(a.path=[]),a.message=i,n?.reportInput&&(a.input=e.input),a}const zf=/[\uD800-\uDBFF]/;function Si(e){const n=e.length;if(!zf.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function Mi(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function Sf(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function ao(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function Mf(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):Pf(e,t,r.value)}}function Ut(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function Jc(e,n,t){return Ut(e,n,t,!1)}function Vc(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return Ut(this,t,r(this))},set(o){Ut(this,t,o)}})}return n}function Pf(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:Ut(this,n,t.bind(this))},set(r){Ut(this,n,r)}})}function Of(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let js,Tt=!1;const Ef={configurable:!0,get(){Tt=!0}};function Ie(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&js!==e._zod){js=void 0;return}js=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,Ef);const o=Tt;Tt=!1;try{const s=t(this);return Tt?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),Tt=Tt||o,s}catch(s){throw delete this[n],Tt=Tt||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function If(e,n,t,r){const o=Of(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const $f="~constantCatch";function Nf(e){const n=()=>e;return n[$f]=!0,n}var Fa;const Fs={value:void 0,enumerable:!1};let Za="captureStackTrace"in Error?Error:null;function Tf(e){const n=Za;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return Za=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function I(e,n,t,r){const o={};function s(p){this.def=p,this.constr=f,this.traits=new Set}s.prototype=o;const i=t,a=i&&new WeakSet;function c(p,d){if(p._zod){if(p._zod.traits.has(e))return}else{Fs.value=new s(d);try{Object.defineProperty(p,"_zod",Fs)}finally{Fs.value=void 0}}if(p._zod.traits.add(e),n(p,d),a){const h=Object.getPrototypeOf(p),y=p._zod.constr.prototype;let g=h;for(;g&&g!==y;)g=Object.getPrototypeOf(g);const b=g??h;a.has(b)||(a.add(b),Mf(b,i))}const m=f.prototype;for(const h in m)Object.prototype.hasOwnProperty.call(m,h)&&(h in p||(p[h]=m[h].bind(p)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function f(p){const d=r?.Parent?Tf(l):this;c(d,p);const m=d._zod.deferred;if(m){for(const y of m)y();d._zod.deferred=void 0}const h=globalThis.__zod_globalConfig?.postProcessor;return h&&h(d),d}return Object.defineProperty(f,"init",{value:c}),Object.defineProperty(f,Symbol.hasInstance,{value:p=>r?.Parent&&p instanceof r.Parent?!0:p?._zod?.traits?.has(e)}),Object.defineProperty(f,"name",{value:e}),f}class ir extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Kc extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(Fa=globalThis).__zod_globalConfig??(Fa.__zod_globalConfig={});const at=globalThis.__zod_globalConfig;function Vt(e){return e&&Object.assign(at,e),at}function Af(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,Hs,2)),e.message}function jf(e){this._zod.message=e}const Ff={get:Af,set:jf,enumerable:!0,configurable:!0},Zs={value:void 0,enumerable:!1},Ca=new WeakSet([Object.prototype,Error.prototype]),Zf=(e,n)=>{e.name="$ZodError",Zs.value=n,Object.defineProperty(e,"issues",Zs),Zs.value=void 0,Object.defineProperty(e,"message",Ff);const t=Object.getPrototypeOf(e);Ca.has(t)||(Ca.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},Cf=I("$ZodError",Zf);function Lf(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function Rf(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?Lf(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function Df(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(a=>r({issues:a},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const a=[...s,...i.path];if(a.length===0)t._errors.push(n(i));else{let c=t,u=0;for(;u<a.length;){const l=a[u],f=u===a.length-1;if(l==="_errors"){f&&c._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(c,l)||Object.defineProperty(c,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const p=c[l];f&&p._errors.push(n(i)),c=p,u++}}}};return r(e),t}function ps(e,n){return{callee:n?.callee??e,Err:n?.Err}}const Pi=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise)throw new ir;if(a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Fr(u,i,Vt())));throw Dc(c,s?.callee??n),c}return a.value};return n},Oi=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise&&(a=await a),a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Fr(u,i,Vt())));throw Dc(c,s?.callee??n),c}return a.value};return n},Ei=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new ir;return s.issues.length?Wc(e,s.issues,o):{success:!0,data:s.value}};function Wc(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>Fr(o,t,Vt()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const Ii=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?Wc(e,s.issues,o):{success:!0,data:s.value}},Uf=Symbol.for("zod.compile.invalid"),qf=Symbol.for("zod.compile.fallback"),Gf=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==Uf)return!0;if(r.definite===!0&&t===void 0)return!1}return Bf(e,n,t)});function Bf(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[qf]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new ir;return s.issues.length===0}const Jf=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},Vf=e=>{const n=Pi(e),t=(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,a,ps(t,i))};return t},Kf=e=>{const n=Pi(e),t=(r,o,s,i)=>n(r,o,s,ps(t,i));return t},Wf=e=>{const n=Oi(e),t=async(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,a,ps(t,i))};return t},Hf=e=>{const n=Oi(e),t=async(r,o,s,i)=>await n(r,o,s,ps(t,i));return t},Yf=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Ei(e)(n,t,o)},Xf=e=>(n,t,r)=>Ei(e)(n,t,r),Qf=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Ii(e)(n,t,o)},ep=e=>async(n,t,r)=>Ii(e)(n,t,r),np=/^[cC][0-9a-z]{6,}$/,tp=/^[0-9a-z]+$/,rp=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,op=/^[0-9a-vA-V]{20}$/,sp=/^[A-Za-z0-9]{27}$/,ip=/^[a-zA-Z0-9_-]{21}$/;function ap(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const cp=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,up=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,La=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,lp=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,fp="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function pp(){return new RegExp(fp,"u")}const dp=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,mp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,hp=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,gp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,yp=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,bp=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,vp=/^https?$/,wp=/^\+[1-9]\d{6,14}$/,Hc="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function kp(e){return new RegExp(`^${e}$`)}const xp=kp(Hc);function Xs(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function _p(e){return new RegExp(`^${Xs(e)}$`)}function zp(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${Xs({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${Xs({precision:e.precision})}`:t;return new RegExp(`^${Hc}T(?:${r})$`)}const Sp=/^[\s\S]{0,}$/,Mp=/^-?\d+(?:\.\d+)?$/,Pp=/^(?:true|false)$/i,Op=/^[^A-Z]*$/,Ep=/^[^a-z]*$/,Tn=I("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),$i=e=>{const n=e.value;return!cf(n)&&n.length!==void 0},Bo={number:"number",bigint:"bigint",object:"date"},Yc=I("$ZodCheckLessThan",(e,n)=>{Tn.init(e,n);const t=Bo[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:Bo[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Xc=I("$ZodCheckGreaterThan",(e,n)=>{Tn.init(e,n);const t=Bo[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:Bo[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Ip=I("$ZodCheckMultipleOf",(e,n)=>{Tn.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):uf(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),$p=I("$ZodCheckNumberFormat",(e,n)=>{Tn.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=Gc[n.format];e._zod.check=i=>{const a=i.value;if(t){if(!Number.isInteger(a)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:a,inst:e});return}if(!Number.isSafeInteger(a)){a>0?i.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}a<o&&i.issues.push({origin:"number",input:a,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),a>s&&i.issues.push({origin:"number",input:a,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),Np=I("$ZodCheckMaxLength",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=$i),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?Si(o):s)<=n.maximum)return;const a=Mi(o);r.issues.push({origin:a,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Tp=I("$ZodCheckMinLength",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=$i),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?Si(o):s)>=n.minimum)return;const a=Mi(o);r.issues.push({origin:a,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Ap=I("$ZodCheckLengthEquals",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=$i),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?Si(o):s;if(i===n.length)return;const a=Mi(o),c=i>n.length;r.issues.push({origin:a,...c?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),ds=I("$ZodCheckStringFormat",(e,n)=>{var t,r;Tn.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),jp=I("$ZodCheckRegex",(e,n)=>{ds.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),Fp=I("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=Op),ds.init(e,n)}),Zp=I("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=Ep),ds.init(e,n)}),Cp=I("$ZodCheckIncludes",(e,n)=>{Tn.init(e,n);const t=Or(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),Lp=I("$ZodCheckStartsWith",(e,n)=>{Tn.init(e,n);const t=new RegExp(`^${Or(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),Rp=I("$ZodCheckEndsWith",(e,n)=>{Tn.init(e,n);const t=new RegExp(`.*${Or(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),Dp=I("$ZodCheckOverwrite",(e,n)=>{Tn.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class Up{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const qp={major:4,minor:6,patch:7},Ue=I("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=qp;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(a,c,u)=>{if(a.memo)return a;let l=rt(a),f;for(const p of c){if(p._zod.def.when){if(_f(a)||!p._zod.def.when(a))continue}else if(l)continue;const d=a.issues.length,m=p._zod.check(a);if(m instanceof Promise&&u?.async===!1)throw new ir;if(f||m instanceof Promise)f=(f??Promise.resolve()).then(async()=>{await m,a.issues.length!==d&&(Ys(a.issues,d,e),l||(l=rt(a,d)))});else{if(a.issues.length===d)continue;Ys(a.issues,d,e),l||(l=rt(a,d))}}return f?f.then(()=>a):a},i=(a,c,u)=>{if(rt(a))return a.aborted=!0,a;const l=s(c,o,u);if(l instanceof Promise){if(u.async===!1)throw new ir;return l.then(f=>e._zod.parse(f,u))}return e._zod.parse(l,u)};e._zod.run=(a,c)=>{if(c.skipChecks)return e._zod.parse(a,c);if(c.direction==="backward"){const l=e._zod.parse({value:a.value,issues:[]},{...c,skipChecks:!0});return l instanceof Promise?l.then(f=>i(f,a,c)):i(l,a,c)}const u=e._zod.parse(a,c);if(u instanceof Promise){if(c.async===!1)throw new ir;return u.then(l=>s(l,o,c))}return s(u,o,c)}}},{get"~standard"(){return Jc(this,"~standard",eu(this))},set"~standard"(e){Ut(this,"~standard",e)}}),Qc=(e,n)=>e.issues.length?{issues:e.issues.map(t=>Fr(t,n,Vt()))}:{value:e.value};async function Gp(e,n){const t={async:!0};return Qc(await e._zod.run({value:n,issues:[]},t),t)}function eu(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return Qc(r,t)}catch{}return Gp(e,n)},vendor:"zod",version:1}}const Ni=I("$ZodString",(e,n)=>{Ue.init(e,n),e._zod.pattern=n.pattern??Sp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),qe=I("$ZodStringFormat",(e,n)=>{ds.init(e,n),Ni.init(e,n)}),Bp=I("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=up),qe.init(e,n)}),Jp=I("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=La(r))}else n.pattern??(n.pattern=La());qe.init(e,n)}),Vp=I("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=lp),qe.init(e,n)}),nu=1,Jo=2;function tu(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function Kp(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?tu(e)||Jo:Wp(e,n)}function Wp(e,n){if(!n.normalize&&n.protocol?.source===vp.source&&!/^https?:\/\//i.test(e))return nu;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??Jo}return new URL(e)}catch{return Jo}}const Hp=/[\t\n\r]/g;function Ra(e){return e.replace(Hp,"")}function Yp(e,n){return n.lastIndex=0,n.test(e.hostname)}function Xp(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const Qp=I("$ZodURL",(e,n)=>{qe.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=Kp(r,n);if(o===nu){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===Jo){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=Ra(r);return}n.hostname&&!Yp(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!Xp(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:Ra(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),ed=I("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=pp()),qe.init(e,n)}),nd=I("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?ip:ap(n.length)),qe.init(e,n)}),td=I("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=np),qe.init(e,n)}),rd=I("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=tp),qe.init(e,n)}),od=I("$ZodULID",(e,n)=>{n.pattern??(n.pattern=rp),qe.init(e,n)}),sd=I("$ZodXID",(e,n)=>{n.pattern??(n.pattern=op),qe.init(e,n)}),id=I("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=sp),qe.init(e,n)}),ad=I("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=zp(n)),qe.init(e,n)}),cd=I("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=xp),qe.init(e,n)}),ud=I("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=_p(n)),qe.init(e,n)}),ld=I("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=cp),qe.init(e,n)}),fd=I("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=dp),qe.init(e,n)}),pd=/^[0-9a-fA-F:.]+$/;function ru(e){return pd.test(e)?tu(`http://[${e}]`):!1}const dd=I("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=mp),qe.init(e,n),e._zod.check=t=>{ru(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),md=I("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=hp),qe.init(e,n)});function hd(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:ru(t)}const gd=I("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=gp),qe.init(e,n),e._zod.check=t=>{hd(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function ou(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const su=/^[0-9a-zA-Z+/]*={0,2}$/,yd=I("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=su),qe.init(e,n),e._zod.check=t=>{ou(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),Ti=/^[A-Za-z0-9_-]*$/;function bd(e){if(!Ti.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return ou(t)}const vd=I("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=Ti),qe.init(e,n),e._zod.check=t=>{bd(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),wd=I("$ZodE164",(e,n)=>{n.pattern??(n.pattern=wp),qe.init(e,n)});function kd(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const xd=I("$ZodJWT",(e,n)=>{qe.init(e,n),e._zod.check=t=>{kd(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),iu=I("$ZodNumber",(e,n)=>{Ue.init(e,n),e._zod.pattern=Mp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),_d=I("$ZodNumberFormat",(e,n)=>{$p.init(e,n),iu.init(e,n)}),zd=I("$ZodBoolean",(e,n)=>{Ue.init(e,n),e._zod.pattern=Pp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),Sd=I("$ZodUnknown",(e,n)=>{Ue.init(e,n),e._zod.parse=t=>t}),Md=I("$ZodNever",(e,n)=>{Ue.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function Pd(e,n){const t=ja(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const a=n(s.value);if(a>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[c,u]of ja(e._zod.def.checks))if(a>c&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,Ys(s.issues,l,e),s}}return o(s,i)}}const Od=e=>Array.isArray(e)?e.length:-1;function Da(e,n,t){e.issues.length&&n.issues.push(...fs(t,e.issues)),n.value[t]=e.value}const Ed=I("$ZodArray",(e,n)=>{Ue.init(e,n);const t=at.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],a=o?.abortEarly;for(let c=0;c<s.length;c++){const u=s[c],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(f=>Da(f,r,c)));else if(Da(l,r,c),a&&l.issues.length!==0&&rt(l))break}return i.length?Promise.all(i).then(()=>r):r},Pd(e,Od)});function Vo(e,n,t,r,o,s){const i=t in r,a=s==="optional";if(!(!i&&a&&o==="optional")){if(e.issues.length){if(o!==void 0&&a&&!i)return;n.issues.push(...fs(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!a)&&(n.value[t]=void 0):n.value[t]=e.value}}const Id=[];function au(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:Id,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=hf(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function cu(e,n,t,r,o,s,i){const a=[],c=o.keySet,u=o.catchall._zod,l=u.def.type,f=u.optin,p=u.optout;let d=0;for(const m in n){if(i&&t.issues.length!==d){if(rt(t,d))break;d=t.issues.length}if(c.has(m))continue;if(m==="__proto__"){l==="never"&&a.push(m);continue}if(l==="never"){a.push(m);continue}const h=u.run({value:n[m],issues:[]},r);h instanceof Promise?e.push(h.then(y=>Vo(y,t,m,n,f,p))):Vo(h,t,m,n,f,p)}return a.length&&t.issues.push({code:"unrecognized_keys",keys:a,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const $d=I("$ZodObject",(e,n)=>{Ue.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=us(()=>au(n));Ie(e,"propValues",u=>{const l=u.def.shape,f={};for(const p in l){const d=l[p]._zod;if(d.values){Object.prototype.hasOwnProperty.call(f,p)||Bt(f,p,new Set);for(const m of d.values)f[p].add(m);d.optin!==void 0&&f[p].add(void 0)}}return f});const s=so,i=n.catchall;let a;const c=at.memoizer;c?.attach(e),e._zod.parse=(u,l)=>{a??(a=o.value);const f=u.value;if(!s(f))return u.issues.push({expected:"object",code:"invalid_type",input:f,inst:e}),u;u.value=c?c.alloc(e,u,{},l):{};const p=[],d=a.shape,m=l?.abortEarly;let h=u.issues.length;for(const y of a.allKeys){if(m&&u.issues.length!==h){if(rt(u,h))break;h=u.issues.length}if(y==="__proto__")continue;const g=d[y],b=g._zod.optin,k=g._zod.optout,S=g._zod.run({value:f[y],issues:[]},l);S instanceof Promise?p.push(S.then(z=>Vo(z,u,y,f,b,k))):Vo(S,u,y,f,b,k)}return i?cu(p,f,u,l,o.value,e,m===!0):p.length?Promise.all(p).then(()=>u):u}}),Nd=I("$ZodObjectJIT",(e,n)=>{$d.init(e,n);const t=e._zod.parse,r=us(()=>au(n)),o=at.memoizer,s=d=>{const m=r.value,h=m.symbolKeys,y=new Up(["payload","ctx"],{shape:d,inst:e,memo:o,syms:h}),g=z=>`shape[${z}]._zod.run({ value: input[${z}], issues: [] }, ctx)`,b=(z,x)=>`
          let ${z}_ab = false;
          for (let i = 0; i < ${z}.issues.length; i++) {
            const iss = ${z}.issues[i];
            iss.path = iss.path ? [${x}, ...iss.path] : [${x}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${z}_ab = true;
          }
          if (${z}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;y.write("const input = payload.value;");const k=Object.create(null);let S=0;for(const z of m.allKeys)k[z]=`key_${S++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const z of m.allKeys){if(z==="__proto__")continue;const x=k[z],w=typeof z=="symbol"?`syms[${h.indexOf(z)}]`:ff(z),_=`${w} in input`,P=d[z],E=P?._zod?.optin,A=E!==void 0,N=P?._zod?.optout==="optional";if(y.write(`const ${x} = ${g(w)};`),A&&N){const F=E==="optional"?`${x}_present`:`${x}.value !== undefined || ${x}_present`;y.write(`
        const ${x}_present = ${_};
        if (!${x}.issues.length || ${x}_present) {
          if (${x}.issues.length) {${b(x,w)}
          }

          if (${F}) {
            newResult[${w}] = ${x}.value;
          }
        }

      `)}else A?(y.write(`
        if (${x}.issues.length) {${b(x,w)}
        }
      `),E==="defaulted"?y.write(`newResult[${w}] = ${x}.value;`):y.write(`
        if (${x}.value !== undefined || ${_}) {
          newResult[${w}] = ${x}.value;
        }
      `)):y.write(`
        const ${x}_present = ${_};
        if (${x}.issues.length) {${b(x,w)}
        }
        if (!${x}_present && !${x}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${w}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${x}_present) {
          newResult[${w}] = ${x}.value;
        }

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const a=so,c=!at.jitless,l=c&&df.value,f=n.catchall;let p;e._zod.parse=(d,m)=>{p??(p=r.value);const h=d.value;return a(h)?c&&l&&m?.async===!1&&m.jitless!==!0?(i||(i=s(n.shape)),d=i(d,m),f?cu([],h,d,m,p,e,m?.abortEarly===!0):d):t(d,m):(d.issues.push({expected:"object",code:"invalid_type",input:h,inst:e}),d)}});function Ua(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!rt(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>Fr(i,r,Vt())))}),n)}const uu=I("$ZodUnion",(e,n)=>{Ue.init(e,n),Ie(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),Ie(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),Ie(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),Ie(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>_i(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const a of n.options){const c=a._zod.run({value:r.value,issues:[]},o);if(c instanceof Promise)i.push(c),s=!0;else{if(c.issues.length===0)return c;i.push(c)}}return s?Promise.all(i).then(a=>Ua(a,r,e,o)):Ua(i,r,e,o)}});function Td(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const Ad=I("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,uu.init(e,n);const t=e._zod.parse;Ie(e,"propValues",o=>{const s={};let i=0;for(const a of o.def.options){const c=a._zod.propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);c[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(c)){Object.prototype.hasOwnProperty.call(s,u)||Bt(s,u,new Set);for(const f of l)s[u].add(f)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=zi(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=us(()=>Td(n));e._zod.parse=(o,s)=>{const i=o.value;if(!so(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const a=i?.[n.discriminator],c=r.value.get(a);return c&&(a!==void 0||s.direction!=="backward")?c._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),jd=I("$ZodIntersection",(e,n)=>{Ue.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([c,u])=>qa(t,c,u)):qa(t,s,i)}});function Qs(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(io(e)&&io(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=Qs(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=Qs(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function qa(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let f;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),f=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const p=String(u.path[0]);s.has(p)||s.set(p,u),f=[p]}else return!1;for(const p of f)r.has(p)||r.set(p,{}),r.get(p)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const a=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(a.length){const u=o?a.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of a)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const c=Qs(n.value,t.value);if(!c.valid){if(rt(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}const Fd=I("$ZodTuple",(e,n)=>{Ue.init(e,n);const t=n.items,r=at.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const a=[],c=Ga(t,"optin"),u=Ga(t,"optout");if(!n.rest){if(i.length<c)return o.issues.push({code:"too_small",minimum:c,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),f=n.rest?s?.abortEarly:void 0;let p=!1;for(let d=0;d<t.length;d++){const m=t[d]._zod.run({value:i[d],issues:[]},s);m instanceof Promise?a.push(m.then(h=>{l[d]=h})):(l[d]=m,f&&!p&&m.issues.length&&(p=rt(m)))}if(n.rest&&!p){let d=t.length-1;const m=i.slice(t.length);let h=o.issues.length;for(const y of m){if(f&&o.issues.length!==h){if(rt(o,h))break;h=o.issues.length}d++;const g=n.rest._zod.run({value:y,issues:[]},s);g instanceof Promise?a.push(g.then(b=>Ba(b,o,d))):Ba(g,o,d)}}return a.length?Promise.all(a).then(()=>Ja(l,o,t,i,u)):Ja(l,o,t,i,u)}});function Ga(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function Ba(e,n,t){e.issues.length&&n.issues.push(...fs(t,e.issues)),n.value[t]=e.value}function Ja(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],a=s<r.length;if(!a&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!a&&s>=o){n.value.length=s;break}n.issues.push(...fs(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const Zd=I("$ZodEnum",(e,n)=>{Ue.init(e,n);const t=Ws(n.entries),r=new Set(t);e._zod.values=r,Ie(e,"pattern",o=>{const s=Ws(o.def.entries).filter(i=>mf.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>Or(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),Cd=I("$ZodLiteral",(e,n)=>{Ue.init(e,n);const t=new Set(n.values);e._zod.values=t,Ie(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?Or(s):s?Or(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),Ld=I("$ZodTransform",(e,n)=>{Ue.init(e,n),e._zod.optin="optional",at.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Kc(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new ir;return t.value=o,t}});function Va(e,n){return e.value=n.issues.length?void 0:n.value,e}const lu=I("$ZodOptional",(e,n)=>{Ue.init(e,n),Ie(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",Ie(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),Ie(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${_i(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Va(t,s)):Va(t,o)}return n.innerType._zod.run(t,r)}}),Rd=I("$ZodExactOptional",(e,n)=>{lu.init(e,n),Ie(e,"values",t=>t.def.innerType._zod.values),Ie(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),Dd=I("$ZodNullable",(e,n)=>{Ue.init(e,n),Ie(e,"optin",t=>t.def.innerType._zod.optin),Ie(e,"optout",t=>t.def.innerType._zod.optout),Ie(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${_i(r.source)}|null)$`):void 0}),Ie(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),Ud=I("$ZodDefault",(e,n)=>{Ue.init(e,n),e._zod.optin="defaulted",Ie(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Ka(s,n)):Ka(o,n)}});function Ka(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const qd=I("$ZodPrefault",(e,n)=>{Ue.init(e,n),e._zod.optin="defaulted",Ie(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),Gd=I("$ZodNonOptional",(e,n)=>{Ue.init(e,n),Ie(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Wa(s,e)):Wa(o,e)}});function Wa(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function Ha(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>Fr(o,r,Vt()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const Bd=I("$ZodCatch",(e,n)=>{Ue.init(e,n),Ie(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),Ie(e,"optout",t=>t.def.innerType._zod.optout),Ie(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Ha(t,s,n,r)):Ha(t,o,n,r)}}),Jd=I("$ZodPipe",(e,n)=>{Ue.init(e,n),Ie(e,"values",t=>t.def.in._zod.values),Ie(e,"optin",t=>t.def.in._zod.optin),Ie(e,"optout",t=>t.def.out._zod.optout),Ie(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>Po(i,n.in,r)):Po(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>Po(s,n.out,r)):Po(o,n.out,r)}});function Po(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const Vd=I("$ZodReadonly",(e,n)=>{Ue.init(e,n),Ie(e,"propValues",t=>t.def.innerType._zod.propValues),Ie(e,"values",t=>t.def.innerType._zod.values),Ie(e,"optin",t=>t.def.innerType?._zod?.optin),Ie(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(Ya):Ya(o)}});function Ya(e){return e.memo||(e.value=Object.freeze(e.value)),e}const Kd=I("$ZodCustom",(e,n)=>{Tn.init(e,n),Ue.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>Xa(s,t,r,e));Xa(o,t,r,e)}});function Xa(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(ao(o))}}class Wd extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const ei="~memo",Qa=[];function fu(e){return e!==null&&typeof e=="object"}function Cs(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const pu=new WeakMap,Kr=0,Co=1,eo=2;function Lo(e,n,t){const r=pu.get(e);if(r!==void 0)return r?eo:Kr;if(n.has(e))return eo;n.add(e);let o=Kr;const s=l=>{if(o!==eo&&l?._zod){const f=Lo(l,n);f>o&&(o=f)}},i=(l,f)=>{let p=Kr;for(const d of Reflect.ownKeys(l)){const m=Object.getOwnPropertyDescriptor(l,d);if(!m.enumerable)continue;const h=m.get?Co:m.value?._zod?Lo(m.value,n):Kr;h>p&&(p=h)}return p},a=l=>{l>o&&(o=l)},c=e._zod.def;switch(c.type){case"object":{const l=zi(c);a(l?i(l):Co),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const l of c.items)s(l);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const l of c.options)s(l);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const l=c._cachedInner??void 0;a(l?Lo(l,n):Co);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in c){const f=Object.getOwnPropertyDescriptor(c,l);if(!f||f.get)continue;const p=f.value;if(!(!p||typeof p!="object")){if(p._zod)s(p);else if(Array.isArray(p))for(const d of p)s(d)}}}return n.delete(e),Hd(e,o)}function Hd(e,n){return n!==Co&&pu.set(e,n===eo),n}function Yd(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let Oo;const Eo=[],Xd={alloc(e,n,t){const r=Oo;if(!r)return t;Oo=void 0;const o={value:t,issues:null};return r.set(n.value,o),Eo.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&em(s,o.value))throw new Wd;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,a=(c,u)=>{if(t===void 0){const g=Lo(e,new Set);if(g===Kr)return e._zod.parse=i,e._zod.run===a&&(e._zod.run=i),i(c,u);g===eo||r?t=!0:r=!0}const l=c.value;if(!fu(l))return i(c,u);let f=u[ei];f||(f={buckets:new WeakMap,backEdges:void 0},u[ei]=f);let p;o===u?p=s:(p=Yd(f,e),o=u,s=p);const d=p.get(l);if(d)return c.value=d.value,d.issues?d.issues.length&&c.issues.push(...Cs(d.issues)):(c.memo=!0,f.backEdges??(f.backEdges=new WeakSet),f.backEdges.add(d.value)),c;Oo=p;const m=Eo.length,h=i(c,u);Oo=void 0;const y=Eo.length>m?Eo.pop():void 0;return h instanceof Promise?h.then(g=>(y&&(y.issues=g.issues.length?Cs(g.issues):Qa),g)):(y&&(y.issues=h.issues.length?Cs(h.issues):Qa),h)};e._zod.parse=a,e._zod.run===i&&(e._zod.run=a)})}};function Qd(){return Xd}function em(e,n){const t=e[ei]?.backEdges;return t!==void 0&&fu(n)&&t.has(n)}const nm=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),a=Sf(s.input),c=o(a,s.input);return`Invalid input: expected ${i}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${qc(s.values[0])}`:`Invalid option: expected one of ${Ta(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",a=n(s.origin);return a?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${a.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",a=n(s.origin);return a?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${a.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${Ta(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(a=>`'${a}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function tm(){return{localeError:nm()}}var ec;class rm{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function om(){return new rm}(ec=globalThis).__zod_globalRegistry??(ec.__zod_globalRegistry=om());const Wr=globalThis.__zod_globalRegistry;function du(e){return e.checks&&(e.checks=[...e.checks]),e}function sm(e,n){return new e(du({type:"string",...X(n)}))}function im(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...X(n)})}function am(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...X(n)})}function cm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...X(n)})}function um(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...X(n)})}function lm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...X(n)})}function fm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...X(n)})}function pm(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...X(n)})}function dm(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...X(n)})}function mm(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...X(n)})}function hm(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...X(n)})}function gm(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...X(n)})}function ym(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...X(n)})}function bm(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...X(n)})}function vm(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...X(n)})}function wm(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...X(n)})}function km(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...X(n)})}function xm(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...X(n)})}function _m(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...X(n)})}function zm(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...X(n)})}function Sm(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...X(n)})}function Mm(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...X(n)})}function Pm(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...X(n)})}function Om(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...X(n)})}function Em(e,n){return new e({type:"string",format:"date",check:"string_format",...X(n)})}function Im(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...X(n)})}function $m(e,n){return new e({type:"string",format:"duration",check:"string_format",...X(n)})}function Nm(e,n){return new e(du({type:"number",checks:[],...X(n)}))}function Tm(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...X(n)})}function Am(e,n){return new e({type:"boolean",...X(n)})}function jm(e){return new e({type:"unknown"})}function Fm(e,n){return new e({type:"never",...X(n)})}function nc(e,n){return new Yc({check:"less_than",...X(n),value:e,inclusive:!1})}function Ls(e,n){return new Yc({check:"less_than",...X(n),value:e,inclusive:!0})}function tc(e,n){return new Xc({check:"greater_than",...X(n),value:e,inclusive:!1})}function Rs(e,n){return new Xc({check:"greater_than",...X(n),value:e,inclusive:!0})}function rc(e,n){return new Ip({check:"multiple_of",...X(n),value:e})}function mu(e,n){return new Np({check:"max_length",...X(n),maximum:e})}function Ko(e,n){return new Tp({check:"min_length",...X(n),minimum:e})}function hu(e,n){return new Ap({check:"length_equals",...X(n),length:e})}function Zm(e,n){return new jp({check:"string_format",format:"regex",...X(n),pattern:e})}function Cm(e){return new Fp({check:"string_format",format:"lowercase",...X(e)})}function Lm(e){return new Zp({check:"string_format",format:"uppercase",...X(e)})}function Rm(e,n){return new Cp({check:"string_format",format:"includes",...X(n),includes:e})}function Dm(e,n){return new Lp({check:"string_format",format:"starts_with",...X(n),prefix:e})}function Um(e,n){return new Rp({check:"string_format",format:"ends_with",...X(n),suffix:e})}function Zr(e){return new Dp({check:"overwrite",tx:e})}function qm(e){return Zr(n=>n.normalize(e))}function Gm(){return Zr(e=>e.trim())}function Bm(){return Zr(e=>e.toLowerCase())}function Jm(){return Zr(e=>e.toUpperCase())}function Vm(){return Zr(e=>pf(e))}function Km(e,n,t){return new e({type:"array",element:n,...X(t)})}function Wm(e,n,t){return new e({type:"custom",check:"custom",fn:n,...X(t)})}function Hm(e,n){const t=Ym(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(ao(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(ao(s))}},e(r.value,r)),n);return t}function Ym(e,n){const t=new Tn({check:"custom",...X(n)});return t._zod.check=e,t}function no(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&Bt(e,r,t[r]);return e}function gu(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??Wr,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function qt(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function un(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const a=e._zod.toJSONSchema?.();if(a)i.schema=a;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const p=i.schema,d=n.processors[o.type];if(!d)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);d(e,n,p,l)}const f=e._zod.parent;f&&(i.ref||(i.ref=f),un(f,n,l),n.seen.get(f).isParent=!0)}const c=n.metadataRegistry.get(e);return c&&no(i.schema,c),n.io==="input"&&Mn(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function oc(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function yu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const a=e.metadataRegistry.get(i[0])?.id;if(a){const c=r.get(a);if(c&&c!==i[0])throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(a,i[0])}}const o=i=>{const a=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const f=e.external.registry.get(i[0])?.id,p=e.external.uri??(m=>m);if(f)return{ref:p(f)};const d=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=d,{defId:d,ref:`${p("__shared")}#/${a}/${oc(d)}`}}const c="#",u=`${c}/${a}/`;if(i[1]===t&&!i[1].schema.id)return{ref:c};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+oc(l)}},s=i=>{if(i[1].schema.$ref)return;const a=i[1],{ref:c,defId:u}=o(i);a.def={...a.schema},u&&(a.defId=u);const l=a.schema;for(const f in l)delete l[f];l.$ref=c};if(e.cycles==="throw")for(const i of e.seen.entries()){const a=i[1];if(a.cycle)throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const a=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(a.cycle){s(i);continue}a.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function bu(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;bu(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const vu=new Set(["type","properties","required","additionalProperties"]),sc=["oneOf","anyOf"];function ic(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function ni(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!vu.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const a=[];for(const u of n){const l=u.properties?.[i]??ic(u);l!=null&&(a.some(f=>JSON.stringify(f)===JSON.stringify(l))||a.push(l))}const c=a.length===1?a[0]:ni(a)??{allOf:a};Bt(t,i,c)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const a=ic(i);a&&!s.some(c=>JSON.stringify(c)===JSON.stringify(a))&&s.push(a)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function Xm(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of vu)if(o in e)return;const t=n.filter(o=>sc.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=ni(n);else{const o=t[0],s=sc.find(c=>Array.isArray(o[c]));if(Object.keys(o).length!==1)return;const i=n.filter(c=>c!==o),a=o[s].map(c=>ni([...i,c]));if(a.some(c=>!c))return;r={[s]:a}}r&&(delete e.allOf,no(e,r))}function wu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=a=>{const c=e.seen.get(a);if(c.ref===null)return;const u=c.def??c.schema,l={...u},f=c.ref;if(c.ref=null,f){r(f);const d=e.seen.get(f),m=d.schema;if(m.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(m)):no(u,m),no(u,l),a._zod.parent===f)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(m.$ref&&d.def)for(const y in u)y==="$ref"||y==="allOf"||y in d.def&&JSON.stringify(u[y])===JSON.stringify(d.def[y])&&delete u[y]}const p=a._zod.parent;if(p&&p!==f){r(p);const d=e.seen.get(p);if(d?.schema.$ref&&(u.$ref=d.schema.$ref,d.def))for(const m in u)m==="$ref"||m==="allOf"||m in d.def&&JSON.stringify(u[m])===JSON.stringify(d.def[m])&&delete u[m]}e.override({zodSchema:a,jsonSchema:u,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const a of[...e.seen.entries()].reverse())r(a[0]);if(e.target!=="openapi-3.0")for(const a of e.seen.entries())bu(a[1].def??a[1].schema);for(const a of e.deferred)a();if(e.intersections.length){const a=new Map;for(const c of e.seen.values())for(const u of[c.schema,c.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const f=a.get(l);f?f.push(u):a.set(l,[u])}for(const c of e.intersections)for(const u of a.get(c)??[])Xm(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const a=e.external.registry.get(n)?.id;if(!a)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(a)}no(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const a of e.seen.entries()){const c=a[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,Bt(i,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const a=JSON.parse(JSON.stringify(o));return Object.defineProperty(a,"~standard",{value:{...n["~standard"],jsonSchema:{input:Wo(n,"input",e.processors),output:Wo(n,"output",e.processors)}},enumerable:!1,writable:!1}),a}catch{throw new Error("Error converting schema to JSON.")}}function Mn(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return Mn(r.element,t);if(r.type==="set")return Mn(r.valueType,t);if(r.type==="lazy")return Mn(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return Mn(r.innerType,t);if(r.type==="intersection")return Mn(r.left,t)||Mn(r.right,t);if(r.type==="record"||r.type==="map")return Mn(r.keyType,t)||Mn(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:Mn(r.in,t)||Mn(r.out,t);if(r.type==="object"){for(const o in r.shape)if(Mn(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(Mn(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(Mn(o,t))return!0;return!!(r.rest&&Mn(r.rest,t))}return!1}const Qm=(e,n={})=>t=>{const r=gu({...t,processors:n});return un(e,r),yu(r,e),wu(r,e)},Wo=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=gu({...o??{},target:s,io:n,processors:t});return un(e,i),yu(i,e),wu(i,e)},Er=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},Ir=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},ac=(e,n)=>{Er(e,"minimum",n),Ir(e,"maximum",n)},ku=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},xu=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},_u=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},zu=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},cc=(e,n)=>Er(e,"minimum",n.minimum),uc=(e,n)=>Ir(e,"maximum",n.maximum),lc=e=>(n,t)=>{zu(n,t.format);const[r,o]=e[t.format];Er(n,"minimum",r),Ir(n,"maximum",o)},eh={greater_than:(e,n)=>Er(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>Ir(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>ku(e,n.value),number_format:lc(Gc),bigint_format:lc(gf),min_length:cc,max_length:uc,length_equals:(e,n)=>ac(e,n.length),min_size:cc,max_size:uc,size_equals:(e,n)=>ac(e,n.size),string_format:(e,n)=>{zu(e,n.format),n.pattern&&xu(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>_u(e,n.mime)};function ot(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)eh[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&Er(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&Er(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&Ir(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&Ir(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&ku(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&_u(n,o.mime);for(const s of o.patterns??[])xu(n,s);return n}const nh={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},th=new Map([[su,yp],[Ti,bp]]),rh=e=>th.get(e)??e,oh=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:a,patterns:c,contentEncoding:u,laxFormat:l}=ot(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),a&&(o.format=nh[a]??a,o.format===""&&delete o.format,(a==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),c&&c.size>0){const f=[...c].map(rh);f.length===1?o.pattern=f[0].source:f.length>1&&(o.allOf=[...f.map(p=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:p.source}))])}},sh=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:a,exclusiveMaximum:c,exclusiveMinimum:u,isInt:l}=ot(e);o.type=l?"integer":"number";const f=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),p=typeof c=="number"&&c<=(i??Number.POSITIVE_INFINITY),d=n.target==="draft-04"||n.target==="openapi-3.0";if(f?d?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),p?d?(o.maximum=c,o.exclusiveMaximum=!0):o.exclusiveMaximum=c:typeof i=="number"&&(o.maximum=i),a){const m=new Set;for(const g of a)Number.isFinite(g)&&g!==0?m.add(Math.abs(g)):qt(e,n,o,r,`A multipleOf divisor of ${g} cannot be represented in JSON Schema`);const[h,...y]=m;h!==void 0&&(o.multipleOf=h),y.length&&(o.allOf=[...o.allOf??[],...y.map(g=>({multipleOf:g}))])}},ih=(e,n,t,r)=>{t.type="boolean"},ah=(e,n,t,r)=>{t.not={}},ch=(e,n,t,r)=>{},uh=(e,n,t,r)=>{const o=e._zod.def,s=Ws(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},lh=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(qt(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(qt(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},fh=(e,n,t,r)=>{qt(e,n,t,r,"Custom types cannot be represented in JSON Schema")},ph=(e,n,t,r)=>{qt(e,n,t,r,"Transforms cannot be represented in JSON Schema")},dh=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:a}=ot(e);typeof i=="number"&&(o.minItems=i),typeof a=="number"&&(o.maxItems=a),o.type="array",o.items=un(s.element,n,{...r,path:[...r.path,"items"]})};function Ho(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?Ho(n.out):n.type==="catch"?Ho(n.innerType):e._zod.optin}const mh=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&qt(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)Bt(o.properties,u,un(i[u],n,{...r,path:[...r.path,"properties",u]}));const c=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?Ho(l)===void 0:l._zod.optout===void 0)&&c.push(u)}c.length>0&&(o.required=c),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=un(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},hh=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((a,c)=>un(a,n,{...r,path:[...r.path,s?"oneOf":"anyOf",c]}));s?t.oneOf=i:t.anyOf=i},gh=(e,n,t,r)=>{const o=e._zod.def,s=un(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=un(o.right,n,{...r,path:[...r.path,"allOf",1]}),a=u=>"allOf"in u&&Object.keys(u).length===1,c=[...a(s)?s.allOf:[s],...a(i)?i.allOf:[i]];t.allOf=c,n.intersections.push(c)},yh=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",a=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",c=s.items.map((h,y)=>un(h,n,{...r,path:[...r.path,i,y]})),u=s.rest?un(s.rest,n,{...r,path:[...r.path,a,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const h=s.items[l-1];if(!(n.io==="input"?Ho(h)!==void 0:h._zod.optout==="optional"))break;l--}const f=s.items.length,p=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=c,p?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),p&&(o.maxItems=f)):n.target==="openapi-3.0"?(o.items={anyOf:c},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),p&&(o.maxItems=f)):(o.items=c,p?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),p&&(o.maxItems=f));const{minimum:d,maximum:m}=ot(e);typeof d=="number"&&(o.minItems=d),typeof m=="number"&&(o.maxItems=m)},bh=(e,n,t,r)=>{const o=e._zod.def,s=un(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},vh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},Ai=Symbol();function Su(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(a,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(qt(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),Ai):JSON.parse(i)}const wh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=Su(o.defaultValue,e,n,t,r);i!==Ai&&(t.default=i)},kh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=Su(o.defaultValue,e,n,t,r);i!==Ai&&(t._prefault=i)},xh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{qt(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},_h=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;un(i,n,r);const a=n.seen.get(e);a.ref=i},zh=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},Mu=(e,n,t,r)=>{const o=e._zod.def;un(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},fc=new WeakSet([Object.prototype,Error.prototype]);function Io(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const Sh=(e,n)=>{Cf.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);fc.has(t)||(fc.add(t),Io(t,"format",r=>o=>Df(r,o)),Io(t,"flatten",r=>o=>Rf(r,o)),Io(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,Hs,2)}),Io(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,Hs,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Gn=I("ZodError",Sh,void 0,{Parent:Error}),Mh=Pi(Gn),Ph=Oi(Gn),Oh=Ei(Gn),Eh=Ii(Gn),Ih=Vf(Gn),$h=Kf(Gn),Nh=Wf(Gn),Th=Hf(Gn),Ah=Yf(Gn),jh=Xf(Gn),Fh=Qf(Gn),Zh=ep(Gn);function Ch(){at.localeError||Vt(tm())}function ms(){at.memoizer||Vt({memoizer:Qd()})}const Je=I("ZodType",(e,n)=>(Ch(),Ue.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(Ln(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return Jt(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(C0(e,n))},superRefine(e,n){return this.check(L0(e,n))},overwrite(e){return this.check(Zr(e))},optional(){return dc(this)},exactOptional(){return S0(this)},nullable(){return mc(this)},nullish(){return dc(mc(this))},nonoptional(e){return $0(this,e)},array(){return zr(this)},or(e){return g0([this,e])},and(e){return w0(this,e)},transform(e){return hc(this,z0(e))},default(e){return O0(this,e)},prefault(e){return I0(this,e)},catch(e){return T0(this,e)},pipe(e){return hc(this,e)},readonly(){return F0(this)},describe(e){const n=this.clone();return Wr.add(n,{description:e}),n},meta(...e){if(e.length===0)return Wr.get(this);const n=this.clone();return Wr.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return Jc(this,"~standard",{...eu(this),jsonSchema:{input:Wo(this,"input"),output:Wo(this,"output")}})},set"~standard"(e){Ut(this,"~standard",e)},parse:function e(n,t){return Mh(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await Ph(this,n,t,{callee:e})},safeParse(e,n){return Oh(this,e,n)},async safeParseAsync(e,n){return Eh(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){Ut(this,"spa",e)},validate(e,n){return Gf(this,e,n)},validateAsync(e,n){return Jf(this,e,n)},encode:function e(n,t){return Ih(this,n,t,{callee:e})},decode:function e(n,t){return $h(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await Nh(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await Th(this,n,t,{callee:e})},safeEncode(e,n){return Ah(this,e,n)},safeDecode(e,n){return jh(this,e,n)},async safeEncodeAsync(e,n){return Fh(this,e,n)},async safeDecodeAsync(e,n){return Zh(this,e,n)},toJSONSchema(e){return Qm(this,{})(e)},get description(){return Wr.get(this)?.description},get _def(){return this._zod.def}}),Pu=I("_ZodString",(e,n)=>{Ni.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>oh(e,t,r)},Vc({format:e=>ot(e).format??null,minLength:e=>ot(e).minimum??null,maxLength:e=>ot(e).maximum??null},{regex(...e){return this.check(Zm(...e))},includes(...e){return this.check(Rm(...e))},startsWith(...e){return this.check(Dm(...e))},endsWith(...e){return this.check(Um(...e))},min(...e){return this.check(Ko(...e))},max(...e){return this.check(mu(...e))},length(...e){return this.check(hu(...e))},nonempty(...e){return this.check(Ko(1,...e))},lowercase(e){return this.check(Cm(e))},uppercase(e){return this.check(Lm(e))},trim(){return this.check(Gm())},normalize(...e){return this.check(qm(...e))},toLowerCase(){return this.check(Bm())},toUpperCase(){return this.check(Jm())},slugify(){return this.check(Vm())}})),Lh=I("ZodString",(e,n)=>{Ni.init(e,n),Pu.init(e,n)},{email(e){return this.check(im(Gh,e))},url(e){return this.check(pm(Jh,e))},jwt(e){return this.check(Pm(a0,e))},emoji(e){return this.check(dm(Vh,e))},guid(e){return this.check(am(Bh,e))},uuid(e){return this.check(cm($o,e))},uuidv4(e){return this.check(um($o,e))},uuidv6(e){return this.check(lm($o,e))},uuidv7(e){return this.check(fm($o,e))},nanoid(e){return this.check(mm(Kh,e))},cuid(e){return this.check(hm(Wh,e))},cuid2(e){return this.check(gm(Hh,e))},ulid(e){return this.check(ym(Yh,e))},base64(e){return this.check(zm(o0,e))},base64url(e){return this.check(Sm(s0,e))},xid(e){return this.check(bm(Xh,e))},ksuid(e){return this.check(vm(Qh,e))},ipv4(e){return this.check(wm(e0,e))},ipv6(e){return this.check(km(n0,e))},cidrv4(e){return this.check(xm(t0,e))},cidrv6(e){return this.check(_m(r0,e))},e164(e){return this.check(Mm(i0,e))},datetime(e){return this.check(Om(Rh,e))},date(e){return this.check(Em(Dh,e))},time(e){return this.check(Im(Uh,e))},duration(e){return this.check($m(qh,e))}});function Ou(e){return sm(Lh,e)}const Ve=I("ZodStringFormat",(e,n)=>{qe.init(e,n),Pu.init(e,n)}),Rh=I("ZodISODateTime",(e,n)=>{ad.init(e,n),Ve.init(e,n)}),Dh=I("ZodISODate",(e,n)=>{cd.init(e,n),Ve.init(e,n)}),Uh=I("ZodISOTime",(e,n)=>{ud.init(e,n),Ve.init(e,n)}),qh=I("ZodISODuration",(e,n)=>{ld.init(e,n),Ve.init(e,n)}),Gh=I("ZodEmail",(e,n)=>{Vp.init(e,n),Ve.init(e,n)}),Bh=I("ZodGUID",(e,n)=>{Bp.init(e,n),Ve.init(e,n)}),$o=I("ZodUUID",(e,n)=>{Jp.init(e,n),Ve.init(e,n)}),Jh=I("ZodURL",(e,n)=>{Qp.init(e,n),Ve.init(e,n)}),Vh=I("ZodEmoji",(e,n)=>{ed.init(e,n),Ve.init(e,n)}),Kh=I("ZodNanoID",(e,n)=>{nd.init(e,n),Ve.init(e,n)}),Wh=I("ZodCUID",(e,n)=>{td.init(e,n),Ve.init(e,n)}),Hh=I("ZodCUID2",(e,n)=>{rd.init(e,n),Ve.init(e,n)}),Yh=I("ZodULID",(e,n)=>{od.init(e,n),Ve.init(e,n)}),Xh=I("ZodXID",(e,n)=>{sd.init(e,n),Ve.init(e,n)}),Qh=I("ZodKSUID",(e,n)=>{id.init(e,n),Ve.init(e,n)}),e0=I("ZodIPv4",(e,n)=>{fd.init(e,n),Ve.init(e,n)}),n0=I("ZodIPv6",(e,n)=>{dd.init(e,n),Ve.init(e,n)}),t0=I("ZodCIDRv4",(e,n)=>{md.init(e,n),Ve.init(e,n)}),r0=I("ZodCIDRv6",(e,n)=>{gd.init(e,n),Ve.init(e,n)}),o0=I("ZodBase64",(e,n)=>{yd.init(e,n),Ve.init(e,n)}),s0=I("ZodBase64URL",(e,n)=>{vd.init(e,n),Ve.init(e,n)}),i0=I("ZodE164",(e,n)=>{wd.init(e,n),Ve.init(e,n)}),a0=I("ZodJWT",(e,n)=>{xd.init(e,n),Ve.init(e,n)}),Eu=I("ZodNumber",(e,n)=>{iu.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>sh(e,t,r,o),e.isFinite=!0},Vc({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=ot(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=ot(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=ot(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>ot(e).format??null},{gt(e,n){return this.check(tc(e,n))},gte(e,n){return this.check(Rs(e,n))},min(e,n){return this.check(Rs(e,n))},lt(e,n){return this.check(nc(e,n))},lte(e,n){return this.check(Ls(e,n))},max(e,n){return this.check(Ls(e,n))},int(e){return this.check(ti(e))},safe(e){return this.check(ti(e))},positive(e){return this.check(tc(0,e))},nonnegative(e){return this.check(Rs(0,e))},negative(e){return this.check(nc(0,e))},nonpositive(e){return this.check(Ls(0,e))},multipleOf(e,n){return this.check(rc(e,n))},step(e,n){return this.check(rc(e,n))},finite(){return this}}));function c0(e){return Nm(Eu,e)}const u0=I("ZodNumberFormat",(e,n)=>{_d.init(e,n),Eu.init(e,n)});function ti(e){return Tm(u0,e)}const l0=I("ZodBoolean",(e,n)=>{zd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>ih(e,t,r)});function f0(e){return Am(l0,e)}const p0=I("ZodUnknown",(e,n)=>{Sd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>ch()});function pc(){return jm(p0)}const d0=I("ZodNever",(e,n)=>{Md.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>ah(e,t,r)});function Iu(e){return Fm(d0,e)}const m0=I("ZodArray",(e,n)=>{ms(),Ed.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>dh(e,t,r,o),e.element=n.element},{min(e,n){return this.check(Ko(e,n))},nonempty(e){return this.check(Ko(1,e))},max(e,n){return this.check(mu(e,n))},length(e,n){return this.check(hu(e,n))},unwrap(){return this.element}});function zr(e,n){return Km(m0,e,n)}const $u=I("ZodObject",(e,n)=>{ms(),Nd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>mh(e,t,r,o),If(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return nn(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Ln(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Ln(this._zod.def,{catchall:pc()}))},loose(){return this.clone(Ln(this._zod.def,{catchall:pc()}))},strict(){return this.clone(Ln(this._zod.def,{catchall:Iu()}))},strip(){return this.clone(Ln(this._zod.def,{catchall:void 0}))},extend(e){return vf(this,e)},safeExtend(e){return wf(this,e)},merge(e){return kf(this,e)},pick(e){return yf(this,e)},omit(e){return bf(this,e)},partial(...e){return Aa(ji,this,e[0])},exactPartial(...e){return Aa(Tu,this,e[0],"exactPartial")},required(...e){return xf(Au,this,e[0])}});function h0(e,n){const t={type:"object",shape:e??{},...X(n)};return new $u(t)}function _n(e,n){return new $u({type:"object",shape:e,catchall:Iu(),...X(n)})}const Nu=I("ZodUnion",(e,n)=>{uu.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>hh(e,t,r,o),e.options=n.options});function g0(e,n){return new Nu({type:"union",options:e,...X(n)})}const y0=I("ZodDiscriminatedUnion",(e,n)=>{Nu.init(e,n),Ad.init(e,n)});function b0(e,n,t){return new y0({type:"union",options:n,discriminator:e,...X(t)})}const v0=I("ZodIntersection",(e,n)=>{jd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>gh(e,t,r,o)});function w0(e,n){return new v0({type:"intersection",left:e,right:n})}const k0=I("ZodTuple",(e,n)=>{ms(),Fd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>yh(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new ji({type:"optional",innerType:n}))})}});function $t(e,n,t){const r=n instanceof Ue,o=r?t:n,s=r?n:null;return new k0({type:"tuple",items:e,rest:s,...X(o)})}const ri=I("ZodEnum",(e,n)=>{Zd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(r,o,s)=>uh(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new ri({...n,checks:[],...X(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new ri({...n,checks:[],...X(o),entries:s})}});function nn(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new ri({type:"enum",entries:t,...X(n)})}const x0=I("ZodLiteral",(e,n)=>{Cd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>lh(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function zn(e,n){return new x0({type:"literal",values:Array.isArray(e)?e:[e],...X(n)})}const _0=I("ZodTransform",(e,n)=>{ms(),Ld.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>ph(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Kc(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(ao(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(ao(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function z0(e){return new _0({type:"transform",transform:e})}const ji=I("ZodOptional",(e,n)=>{lu.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Mu(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function dc(e){return new ji({type:"optional",innerType:e})}const Tu=I("ZodExactOptional",(e,n)=>{Rd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Mu(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function S0(e){return new Tu({type:"optional",innerType:e})}const M0=I("ZodNullable",(e,n)=>{Dd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>bh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function mc(e){return new M0({type:"nullable",innerType:e})}const P0=I("ZodDefault",(e,n)=>{Ud.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>wh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function O0(e,n){return new P0({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():Uc(n)}})}const E0=I("ZodPrefault",(e,n)=>{qd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>kh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function I0(e,n){return new E0({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():Uc(n)}})}const Au=I("ZodNonOptional",(e,n)=>{Gd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>vh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function $0(e,n){return new Au({type:"nonoptional",innerType:e,...X(n)})}const N0=I("ZodCatch",(e,n)=>{Bd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>xh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function T0(e,n){return new N0({type:"catch",innerType:e,catchValue:typeof n=="function"?n:Nf(n)})}const A0=I("ZodPipe",(e,n)=>{Jd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>_h(e,t,r,o),e.in=n.in,e.out=n.out});function hc(e,n){return new A0({type:"pipe",in:e,out:n})}const j0=I("ZodReadonly",(e,n)=>{Vd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>zh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function F0(e){return new j0({type:"readonly",innerType:e})}const Z0=I("ZodCustom",(e,n)=>{Kd.init(e,n),Je.init(e,n),e._zod.processJSONSchema=(t,r,o)=>fh(e,t,r,o)});function C0(e,n={}){return Wm(Z0,e,n)}function L0(e,n){return Hm(e,n)}const xt={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},et={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.36,.75,.65],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:we(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:Ds("Rock–Paper–Scissors",1),good:Ds("Good RPS",.5),bad:Ds("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},oi=e=>e==="costlySignaling"?60:20;function Ds(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const ju={rep:"Replicator",entropy:"Regularized Replicator",logit:"Logit",imit:"Imitative Logit",bnn:"BNN",smith:"Smith",custom:"Custom"},Fi={...ju,may:"Maynard Smith"},Yo={ftrl:"FTRL",prox:"Mirror-Prox"};function pt(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>xt[e][2],i=()=>r()?1:e==="cube"?3:2,a=()=>r()?3:t()?6:2**i();function c(g){return g.length===s().length&&g.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||g[0]+g[1]<=1+1e-12)&&(!r()||Math.abs(Pr(g)-1)<=1e-12)}function u(g){return g.every(b=>b>0&&b<1)&&(!t()||g[0]+g[1]<.9999999)}function l(g){return r()?[g]:t()?[g>>1,g%2]:we(i()).map(b=>g>>i()-1-b&1)}function f(g){const b=l(g);return r()?we(3).map(k=>+(g===k)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const p=g=>[1-g,g],d=g=>r()?[g]:t()?[[g[0],g[1],Math.max(0,1-g[0]-g[1])],p(g[2])]:g.map(p),m=g=>r()?g[0]:t()?[g[0][0],g[0][1],g[1][1]]:g.map(b=>b[1]);function h(g){if(r()){const k=Xl(g);return Pr(k)>0?k:[1/3,1/3,1/3]}const b=g.map(k=>ze(k));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(g,b,k=0){const S=g*(r()?3:2)+b;return i()===3?2*S+k:S}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:a,actions:l,vertex:f,probs:d,flatten:m,validPoint:c,interior:u,safe:h,payoffIndex:y}}const Fu="#155ed0",R0={field:"#aaaaaa",rest:Fu},si={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},go={trace:["Highlighted orbit","orbit","purple",1.25,100],orbits:["Other orbits","wave","nbBlue",.75,100],field:["Vector field","vector","custom",1,100],start:["Initial points","target","nbBlue",3,95],tracker:["Playback marker","play","purple",5.5,100],ne:["Nash equilibria","marker","nbRed",3.5,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",13,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",12,100]},Zu=()=>Object.fromEntries(Object.entries(go).map(([e,n])=>[e,{show:!["start","field"].includes(e),ink:n[2],custom:R0[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),co={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},Cu={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},Zi=e=>e==="cube"?{theta:75.736,phi:58.522,scale:1}:{theta:75,phi:30,scale:1},Xo=1,uo="hybrid-preview-1",Ci="matching-pennies-rk4-1",Lu="square-replicator-rk4-1",Li="outside-option-rk4-1",Ru="prism-replicator-rk4-1",Du="cube-replicator-rk4-1",Uu="simplex-replicator-rk4-1",Ri="regularized-replicator-rk4-1",Di="imitative-logit-rk4-1",Ui="logit-rk4-1",qi="smith-rk4-1",Gi="bnn-rk4-1",Qo="maynard-smith-rk4-1",Bi="ftrl-entropy-1",Ji="mirror-prox-entropy-1",qu=[uo,Ci,Lu,Li,Ru,Du,Uu,Ri,Di,Ui,qi,Gi,Qo,Bi,Ji],Te=(e,n)=>c0().min(e).max(n),Xn=(e,n)=>ti().min(e).max(n),bn=f0(),er=Ou().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),xr=e=>nn(Object.keys(e)),D0=Te(-999,999),Nt=e=>zr(D0).length(e),Gu=er.refine(e=>e.trim().length>0,"Missing game name"),No={preset:xr(et).optional(),name:Gu},wr=zn(2),Us=zn(3),Hr=b0("kind",[_n({...No,kind:zn("square"),dimensions:$t([wr,wr]),coordinates:zn("bottom,right"),payoffs:$t([Nt(4),Nt(4)])}),_n({...No,kind:zn("prism"),dimensions:$t([Us,wr]),coordinates:zn("top,middle,right"),payoffs:$t([Nt(6),Nt(6)])}),_n({...No,kind:zn("cube"),dimensions:$t([wr,wr,wr]),coordinates:zn("bottom,right,back"),payoffs:$t([Nt(8),Nt(8),Nt(8)]),adjT:Te(-100,100).optional()}),_n({...No,kind:zn("simplex"),dimensions:$t([Us,Us]),coordinates:zn("top,middle,bottom"),payoffs:$t([Nt(9)])})]).superRefine((e,n)=>{e.preset&&et[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function ii(e){const{name:n,shape:t,a:r}=et[e];return Bu(t,{preset:e,name:n,payoffs:r})}function U0(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return Bu(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function Bu(e,n){switch(e){case"square":return Hr.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return Hr.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return Hr.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return Hr.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function $r(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(et[e.preset].a)}function q0(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0)}function Vi(e,n){return n.method==="steps"&&n.rule==="ftrl"?Bi:n.method==="steps"&&n.rule==="prox"?Ji:n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?Qo:uo:n.method==="flow"&&n.flow==="bnn"?Gi:n.method==="flow"&&n.flow==="smith"?qi:n.method==="flow"&&n.flow==="logit"?Ui:n.method==="flow"&&n.flow==="imit"?Di:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?Ri:q0(n)?e.kind==="simplex"?Uu:e.kind==="cube"?Du:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(et.outside.a)?Li:Ru:e.preset==="pennies"&&!$r(e)?Ci:Lu:uo}const gc=Xn(1,9999),yc=zr(Te(0,1)).min(2).max(3),At=_n({show:bn,ink:xr(si),custom:Ou().regex(/^#[0-9a-f]{6}$/i),alpha:Xn(0,100),size:Te(.25,5),dash:nn(["solid","dashed","dotted"]),marker:nn(["ring","disc","diamond","square"]),scheme:nn(["Flat","Ocean","Solar"])}),To=At.extend({size:Te(1,13)}),bc=At.extend({size:Te(9,20)}),G0=_n({trace:At.extend({initial:bn}),orbits:At,field:At,start:To,tracker:To,ne:To,rest:To,response:At.extend({size:Te(5,26)}),weight:bc,border:At,grid:At,payoffLabels:bc}),es=500,Ju=900,Vu={dynamics:_n({method:nn(["flow","steps"]),flow:xr(Fi),expr:zr(er).min(2).max(3),lambda:Te(0,100),temp:Te(.01,100),horizon:Te(.1,100),resolution:Xn(50,Ju),rule:xr(Yo),step:Te(1e-4,2),iterations:Xn(1,1e3),noise:Te(0,10),randomSeed:gc}),initial:_n({p:yc,group:nn(["single","sample","grid","interior","random","custom"]),dx:Te(.025,1),dy:Te(.025,1),dz:Te(.025,1),ix:Te(.025,.49),iy:Te(.025,.49),number:Xn(1,40),seed:gc,starts:zr(yc).max(48)}),analysis:_n({orbits:bn,rest:bn,eqIndex:Xn(0,100),precision:Xn(2,6)}),view:_n({view:nn(["phase","history"]),theta:Te(0,180),phi:Te(0,360),scale:Te(.6,1.4),signpost:bn,depthCue:xr(Cu)}),playback:_n({time:Te(0,1e3),speed:zn([.25,.5,1,2,4,8]),loop:bn,live:bn}),layout:_n({preview:bn,format:xr(co),width:Te(30,500),height:Te(30,500),locked:bn,padding:Xn(0,18),background:nn(["Paper","Ivory","Transparent"]),mono:bn,caption:bn}),text:_n({points:Te(8,20),labels:bn,axisLabels:bn.optional(),ticks:bn,heading:er,axes:zr(er).min(2).max(3),xtick:Te(.05,1),ytick:Te(.05,1),timeAxis:er,probAxis:er}),arrows:_n({heads:Xn(0,6),tip:Te(3,18),position:Te(.05,.95),stagger:bn,density:Xn(5,23),length:Te(4,32),normalize:bn,vectorTip:Te(2,18),origin:nn(["grid","seeds"])}),output:_n({outputLayout:nn(["view","paper"]),imageType:nn(["PNG","SVG"]),multiplier:zn([1,2,4]),file:er,filetype:nn(["PDF","SVG","PNG"]),dpi:zn([150,300,600,1200]),embed:bn,fps:zn([24,30,60]),seconds:Xn(1,120),movie:nn(["H.264","ProRes 422"]),trail:nn(["Full orbit","Reveal over time"])})},B0=_n({format:zn("GameSeer"),version:zn(Xo),engine:nn(qu),game:Hr,...Vu,layers:G0}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:a,coords:c,flat:u}=pt(n.kind),l=(d,m)=>i.addIssue({code:"custom",path:d,message:m}),f=c().length;!u()&&t.resolution>es&&l(["dynamics","resolution"],"At most "+es+" samples in 3D"),t.expr.length!==f&&l(["dynamics","expr"],"Expected "+f+" field components"),o.axes.length!==f&&l(["text","axes"],"Expected "+f+" axis labels");const p="Expected "+f+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");a(r.p)||l(["initial","p"],p),r.starts.forEach((d,m)=>{a(d)||l(["initial","starts",m],p)}),(r.group==="single"&&r.starts.length||r.group==="custom"&&r.starts.length>40||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&l(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&l(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&l(["playback","time"],"Position outside the trajectory or invalid iteration"),e!==uo&&e!==Vi(n,t)&&l(["engine"],"The selected solver is incompatible with this game and dynamics.")}),vc=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:fe(1-t,14));function ns(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:a}=pt(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!$r(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(f=>[.5-f,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(f=>vc(n(),f));if(e.group==="sample"&&o()){const f=e.game.preset==="rps"&&!$r(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return f.flatMap(p=>{const d=[p,(1-p)/2,(1-p)/2];return f.length===3?[d,[d[1],d[0],d[2]],[d[2],d[1],d[0]]]:[d]})}if(["sample","random"].includes(e.group)){const f=Zc(e.seed);return we(e.group==="sample"?8:e.number).map(()=>{const p=s().map(()=>fe(.03+.94*f(),4));return(r()||o())&&p[0]+p[1]>1&&(p[0]=fe(1-p[0],4),p[1]=fe(1-p[1],4)),o()&&(p[2]=fe(1-p[0]-p[1],4)||0),vc(n(),p)})}const c=e.group==="interior",u=[],l=f=>{if(o()&&f.length===2&&(f=[...f,fe(1-f[0]-f[1],6)||0]),f.length===s().length){i(f)&&(!c||a(f))&&u.push(f);return}const p=f.length,d=c?[e.ix,e.iy,e.dz][p]:[e.dx,e.dy,e.dz][p];for(let m=c?d:0;m<=1-(c?d:0)+1e-7&&u.length<48;m+=c?d*2:d)l([...f,fe(m,5)])};return l([]),u}function Ku(e){return{...Zi(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:co.column[1],height:co.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:Zu(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"SVG",dpi:150}}function Sr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function Wu(){return{...J0("jordan"),time:0}}function J0(e="pennies"){const n=ii(e),t=xt[n.kind][2],r={game:n,view:"phase",p:et[e].p.slice(),method:"flow",flow:"rep",lambda:.15,temp:1,horizon:oi(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",expr:t.map(()=>""),orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...Ku(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:Sr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=ns(r),r}const Hu=256*1024;function Yu(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==Xo)throw new Error("Unsupported experiment version. Expected version "+Xo+".");if(!("engine"in e)||!qu.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=B0.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function V0(e){const n=Object.fromEntries(Object.entries(Vu).map(([t,r])=>[t,Object.fromEntries(Object.keys(r.shape).map(o=>[o,e[o]]))]));return e.axisLabels===e.labels&&delete n.text.axisLabels,Yu({format:"GameSeer",version:Xo,engine:Vi(e.game,e),game:e.game,...n,layers:e.styles})}function Ki(e){return JSON.stringify(V0(e),null,2)+`
`}function ai(e){if(new TextEncoder().encode(e).length>Hu)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:a,layout:c,text:u,arrows:l,output:f,layers:p}=Yu(n);return{game:t,...r,...o,...s,...i,...a,...c,...u,axisLabels:u.axisLabels??u.labels,...l,...f,styles:p}}const ci=e=>fe(e*100,1)+"%",Ae=e=>"var(--"+e+")",Xu=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function yo(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history",s=()=>t()?Yo[e.rule]:Fi[e.flow];function i(u){if(e.mono)return Ae(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const f=e.styles.trace.scheme;return f==="Flat"?i("trace"):Ae(f==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:Ae(l.ink)}function a(){const u=t()?Math.round(e.time):e.time;return ze(u/r())}function c(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,f=l*a(),p=Math.floor(f),d=u.track[p],m=u.track[Math.min(p+1,l)];return t()?u.track[Math.round(f)]:d.map((h,y)=>h+(f-p)*(m[y]-h))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:a,atTime:c}}function Ro(e,n){if(e.data==="Experiment")return Ki(e);const{discrete:t,end:r}=yo(e),{coords:o}=pt(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const c=n.track,u=[[t()?"iteration":"t",...o()]];return c.forEach((l,f)=>u.push([fe(r()*f/(c.length-1),6),...l.map(p=>fe(p,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(c,u=!1)=>c.map(l=>({name:Xu(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,a={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((c,u)=>[o()[u],c])),nash:n.ne,nashComponents:s(n.sets),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds.slice(0,48)};return e.data==="Points"?JSON.stringify(a,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const K0=`{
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
`,W0=`{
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
`,H0=`{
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
`,Y0=`{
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
`,X0=`{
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
`,Q0=`{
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
`,eg=`{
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
`,Qu=h0({mode:nn(["explore","experiment","figure"]),explore:nn(["Game","Dynamics","Points","Analysis"]),figure:nn(["Layout","Labels","Style","Arrows"]),layer:nn(Object.keys(go))}),el={mode:"figure",explore:"Game",figure:"Layout",layer:"trace"},nl=new URLSearchParams(location.search).get("portrait")??"",lo=new Map([["matching-pennies",K0],["costly-signaling",W0],["jordans-matching-pennies",H0],["good-rps",Y0],["outside-option",X0],["harmonic-game",Q0],["rock-paper-scissors",eg]]).get(nl),ng=new URL(".",location.href).pathname,ts="gameseer:"+ng+(lo?"portrait:"+nl+":":"");function tl(e){return lo?performance.getEntriesByType("navigation")[0]?.type==="reload"?sessionStorage.getItem(ts+e):null:localStorage.getItem(ts+e)}function tg(){try{const e=tl("experiment");if(e)return ai(e)}catch{}if(lo)return ai(lo)}function rg(){try{return Qu.parse(JSON.parse(tl("preferences")??"null"))}catch{return el}}function rl(e){try{const n=lo?sessionStorage:localStorage;n.setItem(ts+"experiment",Ki(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(ts+"preferences",JSON.stringify(Qu.parse(e)))}catch{}}function ol(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function og(e){if(e.size>Hu)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return ai(t)}function ui(e,n){const t=e*Math.PI/180,r=n*Math.PI/180,o=Math.sin(t),s=Math.cos(t),i=Math.sin(r),a=Math.cos(r),c=[[-i,s*a,o*a],[a,s*i,o*i],[0,-o,s]],u=([f,p,d])=>{f-=.5,p-=.5,d-=.5;const m=a*f+i*p;return[a*p-i*f,s*m-o*d,o*m+s*d]},l=c.reduce((f,p,d)=>p[2]>1e-10?f|4>>d:f,0);return{theta:e,phi:n,axes:c,project:u,nearest:l}}function sl(e,n,t,r,o){const s=n.length===6,[i,a]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),c=s?2/Math.sqrt(3):Math.SQRT2,[,u,l]=e.axes[2],f=Math.cos(Math.PI/8)+c*Math.sin(Math.PI/8),p=Math.max(f,Math.abs(u)+c*Math.abs(l)),d=Math.max(1,Math.min(r/c,o/p)),m=t[0]-i*d,h=t[1]-a*d;return{map:g=>{const[b,k,S]=e.project(g);return[m+d*b,h+d*k,S]},size:d,ox:m,oy:h,cam:e,vertices:n,center:t,width:r,height:o}}const Wi=e=>(e%360+360)%360;function sg(e,n,t){const{size:r,ox:o,oy:s,cam:i,vertices:a,center:c,width:u,height:l}=e,f=(n-o)/r,p=(t-s)/r,d=i.axes.map(z=>.5+f*z[0]+p*z[1]),m=i.axes.map(z=>z[2]);let h=-1/0,y=1/0;function g(z,x){x>1e-8?h=Math.max(h,-z/x):x<-1e-8?y=Math.min(y,-z/x):z<-1e-6&&(y=-1/0)}for(let z=0;z<3;z++)g(d[z],m[z]),g(1-d[z],-m[z]);if(a.length===6){const z=1/Math.sqrt(3);g(d[0]-z*d[1],m[0]-z*m[1]),g(1-d[0]-z*d[1],-m[0]-z*m[1])}const b=h<=y+1e-5?d.map((z,x)=>z+y*m[x]):null,k=180/(r*Math.PI),S=(z,x)=>sl(ui(z,x),a,c,u,l).map(b);return(z,x)=>{const w=i.theta-k*x/.78,_=i.phi-k*z/.7;let P=w,E=_;const A=ze(2.4-4*Math.hypot(z,x)/r,0,1);if(b&&A>0){const N=k*(Math.hypot(z,x)*.7);for(let F=0;F<3;F++){const U=S(P,E),K=S(P,E-.1),R=S(P+.1,E),j=(K[0]-U[0])*10,Z=(R[0]-U[0])*10,ie=(K[1]-U[1])*10,Q=(R[1]-U[1])*10,_e=j*Q-Z*ie;if(j*k<.22||Q*k>-.22||_e*k*k>-.12)break;const Ge=n+z-U[0],Le=t+x-U[1];E=ze(E-(Ge*Q-Le*Z)/_e,_-N,_+N),P=ze(P+(Le*j-Ge*ie)/_e,w-N,w+N)}E=_+A*(E-_),P=w+A*(P-w)}return[ze(P,0,180),Wi(E)]}}function ig(e,n){const[t,r,o]=e.axes.map(s=>s[2]);return n?[[[0,2,4],-o,.12],[[1,3,5],o,.12],[[2,3,5,4],(Math.sqrt(3)*t+r)/2,.095],[[0,1,5,4],-r,.07],[[0,1,3,2],(-Math.sqrt(3)*t+r)/2,.055]]:[[[0,1,3,2],-t,.095],[[4,5,7,6],t,.095],[[0,1,5,4],-r,.055],[[2,3,7,6],r,.055],[[0,2,6,4],-o,.125],[[1,3,7,5],o,.125]]}function qs(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Fn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function ag(e,n,t=1){const r=[],o=e.length-1;let s=0,i,a=e[0],c=0;for(let u=1;u<=o;u++){const l=e[u-1],f=e[u],p=Math.floor((u-1)*t/o),d=n?Math.max(1,Math.ceil(Math.abs(f[2]-l[2])*n)):1;for(let m=1;m<=d;m++){const h=m===d?f:mn(l,f,m/d),y=(u-1+m/d)/o,g=n?Math.round((a[2]+h[2])*n/2):0;(!i||g!==i.z||p!==i.tone)&&(i={z:g,tone:p,offset:s,points:[a],times:[c]},r.push(i)),i.points.push(h),i.times.push(y),s+=Fn(a,h),a=h,c=y}}return r}const rn=e=>fe(e[0],3)+" "+fe(e[1],3);function li({points:e,times:n}){let t="M"+rn(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+rn(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const a=i+s>>1;n[a]<=o?s=a:i=a}return t.slice(0,r[s])+"L"+rn(mn(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function cg(e){const n=[],t=[],r=1.25*e;function o(a,c,u=!1,l="solid"){const f={width:c,reveal:u,dash:l,cuts:[],runs:[],heads:[],length:0};n.push(f);for(let p=1;p<a.length;p++){const d=a[p-1],m=a[p],h=Fn(d,m),y=f.length;f.length+=h,!(h<.002)&&t.push({p:d,q:m,len:h,path:f,start:y,i:p,count:a.length-1,dx:m[0]-d[0],dy:m[1]-d[1],left:Math.min(d[0],m[0]),right:Math.max(d[0],m[0]),top:Math.min(d[1],m[1]),bottom:Math.max(d[1],m[1])})}return f}function s(a,c){return a.dash==="solid"||(a.dash==="dashed"?c%10<=6:c%5<=1)}function i(){t.sort((a,c)=>a.left-c.left);for(let a=0;a<t.length;a++){const c=t[a];for(let u=a+1;u<t.length;u++){const l=t[u];if(l.left>c.right)break;if(l.top>c.bottom||l.bottom<c.top||c.path===l.path&&Math.abs(c.i-l.i)<2)continue;const f=c.dx*l.dy-l.dx*c.dy;if(Math.abs(f)<1e-6)continue;const p=l.p[0]-c.p[0],d=l.p[1]-c.p[1],m=(p*l.dy-d*l.dx)/f,h=(p*c.dy-d*c.dx)/f;if(m<0||m>1||h<0||h>1)continue;const y=c.start+c.len*m,g=l.start+l.len*h;if(c.path===l.path&&Math.abs(y-g)<16*e)continue;const b=c.p[2]+m*(c.q[2]-c.p[2])-l.p[2]-h*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const k=b>0?c:l,S=b>0?l:c,z=b>0?g:y;if(!s(k.path,b>0?y:g))continue;const x=Math.abs(f)/(c.len*l.len),w=Math.min(4*e+r,(r+k.path.width*.5)/Math.max(x,.44))+S.path.width*.45,_=k.path.reveal?(k.i-1+(b>0?m:h))/k.count:0;S.path.cuts.push({lo:z-w,hi:z+w,time:_})}}for(const a of n){a.cuts.sort((u,l)=>u.lo-l.lo);const c=[];for(const u of a.cuts){const l=c.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):c.push(u)}a.cuts=c}return n}return{add:o,compute:i}}function ug(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,a=0;for(let c=1;c<t.length;c++){const u=t[c-1],l=t[c],f=Fn(u,l),p=i+f;if(!f)continue;let d=i;for(;d<p;){for(;a<n.length&&n[a].hi<=d;)a++;const m=n[a];if(m&&m.lo<=d){s=null,d=Math.min(p,m.hi);continue}const h=Math.min(p,m?m.lo:1/0);if(!s){const g=(d-i)/f;s={offset:d,points:[d===i?u:mn(u,l,g)],times:[r[c-1]+g*(r[c]-r[c-1])]},o.push(s)}const y=(h-i)/f;s.points.push(h===p?l:mn(u,l,y)),s.times.push(r[c-1]+y*(r[c]-r[c-1])),d=h}i=p}return o}function lg(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let a=0;for(let c=0;c<r.length;c++){let u=function(S){const z=y?d.filter(w=>w.time<=S):d,x=i?ze(S,l.times[0],l.times.at(-1)):1;if(!(g===z.length&&k===x)){if(k=x,g!==z.length){g=z.length;const w=ug(l,z);if(b=w.map(li),m){for(;h.length<b.length;){const _=f.cloneNode(!1);h.at(-1).after(_),h.push(_)}w.forEach((_,P)=>be(h[P],"stroke-dashoffset",-_.offset))}}m?h.forEach((w,_)=>be(w,"d",b[_]?.(x)||"")):be(f,"d",b.map(w=>w(x)).join(""))}};const{run:l,node:f}=r[c],p=r[c+1]?.run.offset??t.length;for(;a<o.length&&o[a].hi<=l.offset;)a++;const d=[];for(let S=a;S<o.length&&o[S].lo<p;S++)o[S].hi>l.offset&&d.push(o[S]);if(!d.length&&!i){be(f,"d",li(l)(1));continue}const m=t.dash!=="solid",h=[f],y=d.some(S=>S.time>0);let g=-1,b=[],k;y||i?n.push(u):u(1)}for(const{node:c,pos:u,time:l}of s){const f=o.filter(d=>d.lo-2<u&&u<d.hi+2),p=d=>be(c,"visibility",d>=l&&!f.some(m=>m.time<=d)?"visible":"hidden");i||f.some(d=>d.time>0)?n.push(p):f.length&&p(1)}}}function Hi(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function a(c){c&&((o.sub!=null||o.sup!=null)&&i(),o.base+=c)}for(const c of t.matchAll(r)){if(a(t.slice(s,c.index)),c[1])a(c[1]);else{const u=c[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=c[3]??c[4]}s=c.index+c[0].length}return a(t.slice(s)),n}function fi(e,n){for(const{base:t,sub:r,sup:o}of Hi(n))e.append(t),(r||o)&&e.append(B("span","ga-scripts",r?B("sub","",r):null,o?B("sup","",o):null));return e}function fg(e,n,t){const r=Hi(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,a,c)=>i?ke(e,"tspan",{x:o,y:a*t,"font-size":t*c},i).getComputedTextLength():0;for(const{base:i,sub:a,sup:c}of r)o+=s(i,0,1),o+=Math.max(s(a,.28,.72),s(c,-.42,.72));return o}function wc(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(fe(t,4));return[...n,1]}const kc=new WeakMap;function pg({corners:e,edges:n,kind:t},r,o,s){const i=kc.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const a=wc(s?.25:r),c=wc(o),u=a.slice(1,-1),l=[];if(s||t==="square"){for(const p of u)l.push([[p,0],[p,1]]);for(const p of c.slice(1,-1))l.push([[0,p],[1,p]])}else if(t==="simplex")for(let p=0;p<3;p++){const d=e[p],m=e[(p+1)%3],h=e[(p+2)%3];for(const y of u)l.push([mn(m,d,y),mn(h,d,y)])}else for(const[p,d,,m]of n){const h=e[p],y=e[d];if(t==="prism"){if(m!==0||h[2]!==0)continue;for(const g of u){const b=mn(h,y,g);l.push([[h[0],h[1],g],[y[0],y[1],g]],[b,[b[0],b[1],1]])}}else for(let g=0;g<h.length;g++)if(!(g===m||h[g]!==0))for(const b of u){const k=h.slice(),S=y.slice();k[g]=b,S[g]=b,l.push([k,S])}}const f={tx:a,ty:c,lines:l};return kc.set(e,{dx:r,dy:o,history:s,grid:f}),f}function il(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function dg(e,n,{panel:t,focus:r,movieMode:o,activeEdit:s,editCaption:i}){const{sq:a,prism:c,sym:u,flat:l,coords:f,validPoint:p}=pt(e.game.kind),{show:d,discrete:m,end:h,history:y,currentRule:g,ink:b,progressAtTime:k,atTime:S}=yo(e);function z(M){return c()?[1-M[0]-.5*M[1],Math.sqrt(3)/2*M[1],M[2]]:M}function x(M=ui(e.theta,e.phi)){const{project:O}=M;return $=>O(z($))}function w(M,O,$,q){const G=e.origin==="grid",V=O?ze(Math.floor($/13),1,e.density):ze(Math.round(e.density/4),2,6),oe=we(V).map(te=>(te+.5)/V);let ae;G?u()?ae=we(V).flatMap(te=>we(V-te).map(ue=>[(te+1/3)/V,(ue+1/3)/V,(V-te-ue-2/3)/V])):O?ae=oe.flatMap(te=>oe.map(ue=>[te,ue])):ae=oe.flatMap(te=>oe.flatMap(ue=>oe.map(Ke=>[te,ue,Ke]))).filter(p):ae=[e.p,...n.seeds.slice(0,48).filter(te=>te.join(",")!==n.at)];const W=ae.map(te=>{const ue=n.field(te),Ke=M(te),le=M(te.map((re,Me)=>re+.01*ue[Me]));return[Ke,le,Fn(Ke,le)]}),D=Math.max(1e-8,...W.map(te=>te[2])),ee=q*Math.min(e.length,O&&G?$/V*.81:45);let ce="",me="";for(const[[te,ue],[Ke,le],re]of W){if(re<D*1e-5)continue;const Me=ee*(e.normalize?1:re/D),Ne=(Ke-te)/re,Fe=(le-ue)/re,Re=Math.min(Me*.87,e.vectorTip*q),xn=G?.48:0,br=te+(1-xn)*Me*Ne,he=ue+(1-xn)*Me*Fe,ge=br-Re*Ne,ve=he-Re*Fe,Be=[ge+.2*Re*Ne,ve+.2*Re*Fe];ce+="M"+rn([te-xn*Me*Ne,ue-xn*Me*Fe])+"L"+rn(Be),me+="M"+rn(Be)+"L"+rn([ge+Fe*Re*.2,ve-Ne*Re*.2])+"L"+rn([br,he])+"L"+rn([ge-Fe*Re*.2,ve+Ne*Re*.2])+"Z"}return{shafts:ce,heads:me}}const _=Pn.querySelector("svg");function P(M,O,$){const q=!!M&&e.signpost&&t!=="export";if(Pn.hidden=!q,!q)return;const G=Pn.parentElement.getBoundingClientRect(),V=G.width<450?4:10,oe=O.left+(O.width-N*Q)/2-G.left-V,ae=G.bottom-3-O.top-(O.height-F*Q)/2,W=he=>[oe+he[0]*Q,ae-he[1]*Q];let D=G.width<415?82:G.width<530?98:112;for(const[he,ge]of $){const ve=W(he),Be=W(ge),jn=(ve[1]-ve[0])/(Be[0]-ve[0]-Be[1]+ve[1]),Yn=Math.min(Math.max(...ve),Math.max(...Be),jn>0&&jn<1?Math.max(...mn(ve,Be,jn)):1/0);D=Math.min(D,Yn+2)}for(const he of ye.querySelectorAll("[data-pay-label]")){const ge=he.getBoundingClientRect();D=Math.min(D,Math.max(ge.left-G.left-V,G.bottom-ge.bottom-3))}const ee=Math.max(62,Math.floor(D)),ce=ee/2,me=ce-(ee<80?15:19),te=[e.game.kind,e.theta,e.phi,ee,V].join(",");if(Pn.dataset.view===te)return;Pn.dataset.view=te,Object.assign(Pn.style,{width:ee+"px",height:ee+"px",left:V+"px"}),be(_,"viewBox","0 0 "+ee+" "+ee),_.replaceChildren();const ue=M.cam.axes,Ke=z([0,0,0]),le=f().map((he,ge)=>{const Be=z(we(3).map(Yn=>+(ge===Yn))).map((Yn,vr)=>Yn-Ke[vr]),jn=we(3).map(Yn=>Pr(Be.map((vr,$s)=>vr*ue[$s][Yn])));return{name:he,v:jn,color:Ae(["x","y","gold"][ge])}}).sort((he,ge)=>he.v[2]-ge.v[2]);We(Pn,"Rotate "+f().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const re=(he,ge)=>[ce+ge*he[0],ce+ge*he[1]],Me=(he,ge,ve,Be,jn=1,Yn="none")=>ke(_,"line",{x1:he[0],y1:he[1],x2:ge[0],y2:ge[1],stroke:ve,"stroke-linecap":"round","stroke-width":Be,opacity:jn,"stroke-dasharray":Yn}),Ne=(he,ge,ve,Be="none")=>ke(_,"circle",{cx:he[0],cy:he[1],r:ge,fill:ve,stroke:Be,"stroke-width":1.2}),Fe=[ce,ce],Re=we(49).map(he=>{const ge=2*Math.PI*he/48;return ue[0].map((ve,Be)=>ve*Math.cos(ge)+ue[1][Be]*Math.sin(ge))}),xn=Re.map(he=>re(he,me*.92));ke(_,"polygon",{points:xn.map(rn).join(" "),fill:Ae("accent"),"fill-opacity":.06});for(const he of[!1,!0]){let ge="";for(let ve=1;ve<xn.length;ve++)Re[ve][2]+Re[ve-1][2]>0===he&&(ge+="M"+rn(xn[ve-1])+"L"+rn(xn[ve]));ke(_,"path",{d:ge,fill:"none",stroke:Ae("axis"),"stroke-width":he?1.1:.85,opacity:he?.48:.23})}for(const{v:he,color:ge}of le){const ve=re(he,-me*.91);Me(Fe,ve,ge,1.25,.52,"2 3.5"),Fn(ve,Fe)>8&&Ne(ve,2.1,Ae("paper"),ge)}const br=[];for(const{name:he,v:ge,color:ve}of le){const Be=Math.hypot(ge[0],ge[1]),jn=Be>.001?[ge[0]/Be,ge[1]/Be]:[.74,.68],Yn=re(ge,me),vr=Math.min(8,me*Be*.62);me*Be>=7?(Me(Fe,re(jn,me*Be-vr*.65),ve,ee<80?1.65:2),ke(_,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:ve,transform:"translate("+rn(Yn)+") rotate("+Math.atan2(jn[1],jn[0])*180/Math.PI+") scale("+vr/8+")"})):Ne(Fe,5.6,Ae("paper"),ve);const $s=Math.max(14,me*Be+(ee<80?8:10));let Pa=[],Oa=1/0;for(const Ea of[0,.45,-.45,.85,-.85,1.3,-1.3]){const Ia=Math.atan2(jn[1],jn[0])+Ea,Ns=re([Math.cos(Ia),Math.sin(Ia)],$s),$a=Math.abs(Ea)+10*br.filter(So=>Fn(Ns,So.p)<14).length+4*le.filter(So=>So.name!==he&&Fn(Ns,re(So.v,me))<10).length;$a<Oa&&(Pa=Ns,Oa=$a)}br.push({name:he,color:ve,p:Pa})}Ne(Fe,3.3,Ae("ink"),Ae("paper"));for(const{p:he,name:ge,color:ve}of br)ke(_,"text",{x:he[0],y:he[1]+.5,fill:ve,"font-size":ee<80?13:16,"font-weight":600,"font-style":"italic","font-family":Ae("serif"),"text-anchor":"middle","dominant-baseline":"central"},ge)}const E=ye.getBoundingClientRect(),A=He(".gs-main").classList.contains("ga-paper-grid")?il(e):null,N=A?.W??E.width,F=A?.H??E.height;if(N<40||F<40||!E.width||!E.height)return null;ye.replaceChildren(),be(ye,"viewBox","0 0 "+N+" "+F),A?be(ye,"text-rendering","geometricPrecision"):ye.removeAttribute("text-rendering"),We(ye,e.game.name+" · "+g()+" · "+(y()?"Strategy history":xt[e.game.kind][1]+" phase portrait"));const U=y()||l();U&&(Pn.hidden=!0);const K=A?Math.min(F,N)*e.padding/100:8,R=!A&&(N<398||F<338),j=R?.92:1,Z=A?.font??ze(e.points*1.1*j,11,R?14:20),ie=Ae("serif"),Q=Math.min(E.width/N,E.height/F),_e=e.labels,Ge=_e?e.heading.trim():"",Le=e.caption?e.game.name+" · "+g():"",tn=t!=="export"&&!r;s?Zo.querySelectorAll("button").forEach(M=>M.remove()):Zo.replaceChildren();const En=_e?Math.max(25,Z*2.15):Math.max(0,Z+4-K),Ye=A&&_e?Math.max(K,Z*.7):K,ln=Ye+En+3,Bn=K+6;function gn(M,O,$,q,G,V,oe,ae=!1,W={}){if(s?.dataset.plotKey===$)return;const D=String($.startsWith("axes.")?e.axes[Number($.slice(5))]:e[$]).trim(),ee=!D&&$==="heading";if(ee&&!tn)return;const ce=D||G;let me=0;if(!ee){const ue=W.italic??(!y()&&$.startsWith("axes.")),Ke=Et(0,0,"",V,W.fill||Ae("ink"),"start",{"data-label":$,opacity:W.opacity??1,"font-weight":$==="heading"?600:W.weight||400,"font-style":ue?"italic":"normal","xml:space":"preserve"}),le=fg(Ke,ce,V),re=Math.min(1,Math.max(12,oe)/Math.max(1,le));me=le*re,W.anchor==="end"&&(M-=me/2),W.anchor==="start"&&(M+=me/2),ae||(M=ze(M,me/2+3,N-me/2-3)),be(Ke,"transform","translate("+M+" "+O+")"+(ae?" rotate(-90)":"")+" scale("+re+" "+Math.max(.82,re)+") translate("+-le/2+" 0)")}if(t==="export")return;M=M*Q+(E.width-N*Q)/2,O=O*Q+(E.height-F*Q)/2;const te=Ze(ee?ce:"",()=>i($,q,te,M,O),"ga-editable"+(ee?" ga-placeholder":""),ee?"edit":"");We(te,"Edit "+q.toLowerCase()),te.dataset.plotKey=$,te.onpointerdown=ue=>{s&&ue.preventDefault()},te.style.left=M+"px",te.style.top=O+"px",ee||(te.style.width=me*Q+10+"px",te.style.height=V*1.3*Q+3+"px"),te.style.transform="translate(-50%,-50%)"+(ae?" rotate(-90deg)":""),Zo.append(te)}function Et(M,O,$,q=Z,G=Ae("ink"),V="middle",oe={}){return ke(ye,"text",{x:M,y:O,fill:G,"font-family":ie,"font-size":q,"text-anchor":V,"dominant-baseline":"central",...oe},$)}function fr(M,O,$,q){const G=Et(M,O,Le,q,Ae(Ge?"quiet":"ink")),V=G.getComputedTextLength();V>$&&(be(G,"font-size",Math.max(10,q*$/V)),G.getComputedTextLength()>$&&(be(G,"textLength",$),be(G,"lengthAdjust","spacingAndGlyphs")));const oe=Math.min(V,$),ae=ze(M,(N-$+oe)/2,(N+$-oe)/2);return be(G,"x",ae),ae+oe/2}const ht=u()&&!y(),pr=(e.axisLabels??_e)&&U&&!ht,Jn=!y()&&d("payoffLabels"),Wt=pr&&e.ticks,Vn=ze(e.styles.payoffLabels.size*j,9,R?15:20),dr=R?Math.min(Z,11.5):Z,mr=.7*Vn+Math.max(8,Wt?.7*dr:0)+2,hr=Jn&&a()?mr+.4*Vn:0,T=Z*1.29,L=(Wt?Z*1.56:0)+(pr?Z*1.76:0),H=Wt?Z*(e.ytick.toString().length>4?3.25:2.6)+12:0;let C=K+H+(pr?T*1.33:12),J=N-K-12,se=F-Bn-L-hr,pe=ln+7+hr;if(y()&&(pe+=Z*2.2,J-=8),a()&&!y()){const M=Math.max(24,Math.min(J-C,se-pe));C+=(J-C-M)/2,J=C+M,pe+=(se-pe-M)/2,se=pe+M}if(ht){const M=Jn?Vn*1.75:8,O=Math.min(N-2*K-2*(Jn?Math.max(30,Vn*2.2):11),(F-ln-Bn-2*M-14)*2/Math.sqrt(3));C=(N-O)/2,J=C+O,pe=ln+(F-ln-Bn-O*Math.sqrt(3)/2)/2,se=pe+O*Math.sqrt(3)/2}const $e=J-C,Xe=se-pe,fn=U&&!A?(C+J)/2:N/2,It=2*Math.min(fn,N-fn)-2*K-12,Sn=Ye+En/2;if(Le&&!Ge){const M=_e?Sn:(K+En)/2,O=fr(fn,M,Math.max(30,N-2*K-(_e?64:12)),Z);_e&&gn(O+16,M,"heading","Plot title","",Z,30)}else _e&&gn(fn,Sn-(Le?Z*.46:0),"heading","Plot title","Add title",Z*1.3,It),Le&&fr(fn,Ye+En*.86,Math.max(30,It),Math.max(11,Z*.91));const In=M=>[C+M[0]*$e,se-M[1]*Xe];let de=ht?M=>In([M[1]+M[0]/2,M[0]]):In,Kn=()=>0,Un=null;if(!U){const M=Jn?Math.max(108,Vn*9.1):38,O=Jn?Math.max(78,Vn*4.8):45,$=ui(e.theta,e.phi),q=[N/2,ln+(F-ln-Bn)/2];Un=sl($,n.corners.map(z),q,e.scale*(N-2*K-M),e.scale*(F-ln-Bn-O)),de=V=>Un.map(z(V)).slice(0,2);const G=x($);Kn=V=>G(V)[2]}const $n=(M,O)=>{const $=(se-O)/Xe,q=(M-C)/$e-$/2;return[$,q,1-$-q]},Ht={W:E.width,H:E.height,left:C,yt:pe,span:$e,rise:Xe,planar:U,project:de,triangle:ht,fromTriangle:$n,cameraFrame:Un},Wn=[],Hn=new Set,An=[],yn=!U&&e.depthCue==="gaps"?cg(j):null,pn=!U&&e.depthCue==="shade",gr=U?[]:ig(Un.cam,c()),Cr=M=>n.corners[M],Lr=U?[]:n.corners.map(M=>Un.map(z(M))),Yt=Lr.map(M=>M[2]),ha=U?1:Math.max(...Yt),ga=U?-1:Math.min(...Yt),xo=M=>ze(.65+.92*(2*M-ha-ga)/(ha-ga)),ya=(M,O,$)=>pn?.25+.75*xo((Yt[M]+Yt[O])/2):yn&&$<0?.31:1;function ba(M,O){e.background==="Transparent"?M["stroke-opacity"]*=O:M.stroke="color-mix(in srgb,"+M.stroke+" "+ci(O)+","+Ae("paper")+")"}const Xt=(M,O=e.styles[M].size,$=b(M))=>({fill:"none",stroke:$,"stroke-width":Math.max(.35,O*j),"stroke-opacity":e.styles[M].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[M].dash]||"none"});function va(M,O,$,q,G){return ke(ye,"line",{x1:M[0],y1:M[1],x2:O[0],y2:O[1],...Xt($,q,G)})}function wa(M,O,$,q,G=b($),V=ye){const oe=q*j/5,ae=Math.atan2(O[1]-M[1],O[0]-M[0])*180/Math.PI;return ke(V,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+rn(O)+") rotate("+ae+") scale("+oe+")",fill:G,opacity:e.styles[$].alpha/100})}function Qt(M,O,$={},q=ye,G=1){const V=e.styles[O==="lead"?"start":O],oe=V.size*j*G,ae=b(O),W=ke(q,"g",{transform:"translate("+rn(M)+")",opacity:V.alpha/100,...$});Hn.size&&["rest","ne","border"].includes(O)&&[...Hn].some(ee=>Fn(M,de(n.corners[ee]))<.01)&&An.push(W);const D={fill:V.marker==="ring"?Ae("paper"):ae,stroke:V.marker==="ring"?ae:Ae("paper"),"stroke-width":Math.max(1.25,1.55*j)};return["diamond","square"].includes(V.marker)?ke(W,"rect",{x:-oe*.74,y:-oe*.74,width:oe*1.48,height:oe*1.48,rx:.7,transform:V.marker==="diamond"?"rotate(45)":"",...D}):ke(W,"circle",{r:oe,...D}),W}const{tx:Jl,ty:Vl,lines:Kl}=pg(n,e.xtick,e.ytick,y());function xs(){if(d("grid"))for(const[M,O]of Kl)va(de(M),de(O),"grid")}if(ht){const M=n.corners.map(de);ke(ye,"polygon",{points:M.map(O=>O.join(",")).join(" "),fill:"transparent","data-plane":"true"}),xs(),d("border")&&ke(ye,"polygon",{points:M.map(O=>O.join(",")).join(" "),...Xt("border")})}else if(U){if(ke(ye,"rect",{x:C,y:pe,width:$e,height:Xe,fill:"transparent","data-plane":"true"}),xs(),Wt){let M=-1/0;for(const O of Jl){if(Jn&&(O===0||O===1))continue;const $=C+O*$e;O>0&&O<1&&($-M<Z*2.65||J-$<Z*2.45)||(M=$,Et($,se+hr+Z*1.19,""+fe(O*(y()?h():1),3),dr,Ae("quiet")))}M=1/0;for(const O of Vl){if(Jn&&(O===0||O===1))continue;const $=se-O*Xe;O<1&&(M-$<Z*1.38||$-pe<Z*1.28)||(M=$,Et(C-10,$,""+O,dr,Ae("quiet"),"end"))}}if(pr){const M=Wt?Z*2.64:Z*1.1,O=C-H-T*.48,$=(se+pe)/2,q=y()?e.probAxis:e.axes[1];gn((C+J)/2,se+hr+M,y()?"timeAxis":"axes.0","X-axis label",y()?m()?"Iteration":"Time":"x",T,$e);const G=y()||Hi(q||"").map(V=>V.base).join("").length>1;gn(O,$,y()?"probAxis":"axes.1","Y-axis label",y()?"Probability":"y",T,G?Xe:T*1.7,G)}d("border")&&ke(ye,"rect",{x:C,y:pe,width:$e,height:Xe,...Xt("border")})}else{if(pn)for(const[M,O,$]of gr)O>=-1e-7||ke(ye,"polygon",{points:M.map(q=>rn(Lr[q])).join(" "),fill:Ae(e.mono?"black":"axis"),"fill-opacity":$,"data-depth-face":M.join("-")});if(xs(),d("border"))for(const[M,O,$]of n.edges){const q=qs(gr,M,O),G=[Lr[M],Lr[O]],V=Xt("border");V["stroke-opacity"]*=ya(M,O,q);const oe=ke(ye,"path",{...V,"data-edge":q});yn&&V["stroke-opacity"]?yn.add(G,V["stroke-width"],!1,e.styles.border.dash).runs.push({node:oe,run:{points:G,times:[0,1],offset:0}}):be(oe,"d","M"+rn(G[0])+"L"+rn(G[1])),q>0&&($!==0||!e.rest||!d("rest")||!n.restSets.length)&&(Wn.push(oe),Hn.add(M),Hn.add(O))}}const _s=!U&&(pn||d("ne")&&n.sets.length||e.rest&&d("rest")&&n.restSets.length),_o=_s?yn?12:pn?32:96:0,Rr=new Map,Dr=[],yr=_s?ke(ye,"g",{"data-scene":"depth"}):null,zs=M=>_s?(Rr.has(M)||Rr.set(M,ke(null,"g",{"data-depth":M})),Rr.get(M)):ye,Ss=M=>[...de(M),Kn(M)],Ur=M=>zs(Math.round(Kn(M)*_o));function Wl(M,O){let $;Dr.push(q=>{const G=q>=O;G!==$&&(be(M,"visibility",G?"visible":"hidden"),$=G)})}function Ms(M,O,{color:$=b(O),width:q,arrows:G=!1,index:V=-1,dash:oe,rear:ae=!1}={}){if(M.length<2)return;const W=O==="orbits"&&o()&&e.trail==="Reveal over time",D=G&&!e.mono&&e.styles[O].scheme!=="Flat",ee=e.styles[O].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ce=D?Math.min(20,M.length-1):1,me=le=>{if(!D)return $;const re=le/(ce-1||1)*2,Me=Math.min(1,Math.floor(re));return"color-mix(in srgb,"+Ae(ee[Me])+" "+ci(1-(re-Me))+","+Ae(ee[Me+1])+")"},te=yn&&e.styles[O].alpha>0?yn.add(M,Xt(O,q)["stroke-width"],W,e.styles[O].dash):null;for(const le of ag(M,_o,ce)){const re=Xt(O,q,me(le.tone));if(pn&&G){const Re=xo(le.z/_o);re["stroke-width"]*=.76+.41*Re,ba(re,.25+.75*Re)}else ae&&ba(re,.58);oe&&(re["stroke-dasharray"]=oe),re["stroke-dasharray"]!=="none"&&Object.assign(re,{"stroke-dashoffset":-le.offset});const Me=ke(zs(le.z),"path",{...re,"data-curve":O});if(te){te.runs.push({run:le,node:Me});continue}const Ne=li(le);if(!W){be(Me,"d",Ne(1));continue}let Fe;Dr.push(Re=>{const xn=ze(Re,le.times[0],le.times.at(-1));xn!==Fe&&(be(Me,"d",Ne(xn)),Fe=xn)})}if(!G||!e.heads)return;const ue=[0];for(let le=1;le<M.length;le++)ue.push(ue[le-1]+Fn(M[le],M[le-1]));const Ke=ue.at(-1);if(!(Ke<15))for(let le=0;le<e.heads;le++){const re=e.stagger&&V>=0?V*.381966%1:0,Me=Ke*(le+(e.position+re)%1)/e.heads,Ne=ue.findIndex(Re=>Re>=Me);if(Ne<=0)continue;const Fe=wa(M[Ne-1],M[Ne],O,e.tip*(O==="trace"?1.3:1),me(Math.floor((Ne-1)*ce/(M.length-1))),zs(Math.round(M[Ne][2]*_o)));pn&&be(Fe,"opacity",e.styles[O].alpha/100*(.25+.75*xo(M[Ne][2]))),te?te.heads.push({node:Fe,pos:ue[Ne],time:W?Ne/(M.length-1):0}):W&&Wl(Fe,Ne/(M.length-1))}}if(y()){const M=n.line(n.track),O=f().map((W,D)=>e.axes[D]||W),$=c()?[1,3,2]:[1,2,3],q=W=>Ae(e.mono?"ink":"player"+$[W]),G=Math.min(77,(N-2*K)/O.length);O.forEach((W,D)=>{const ee=N/2+G*(D-(O.length-1)/2),ce=va([ee-21,ln+9],[ee-8,ln+9],"trace",2,q(D)),me=e.mono?["none","5 3","1 4"][D]:null;if(me&&be(ce,"stroke-dasharray",me),gn(ee-2,ln+9,"axes."+D,f()[D]+" variable label",W,Z*1.15,G-26,!1,{italic:!0,anchor:"start",fill:q(D)}),n.active&&d("trace")){const te=M.map((ue,Ke)=>In([Ke/(M.length-1),ue[D]]));Ms(te,"trace",{color:q(D),dash:me})}});const V=ke(ye,"g",{visibility:n.active&&d("tracker")?"visible":"hidden"});ke(V,"line",{x1:0,x2:0,y1:pe,y2:se,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const oe=O.map((W,D)=>ke(V,"circle",{cx:0,r:e.styles.tracker.size*j,fill:q(D),stroke:Ae("paper"),"stroke-width":1.5}));return{...Ht,playMarker:()=>{const W=k();Dr.forEach(D=>D(W)),be(V,"transform","translate("+(C+$e*W)+" 0)"),S(n).forEach((D,ee)=>be(oe[ee],"cy",se-D*Xe))}}}if(d("field")&&!n.diagnostic){const{shafts:M,heads:O}=w(de,U,$e,j);ke(ye,"path",{"data-field":"shafts",d:M,...Xt("field")}),ke(ye,"path",{"data-field":"heads",d:O,fill:b("field"),opacity:e.styles.field.alpha/100}),yr&&ye.append(yr)}function ka(M,O,$=-1){if(M.length<2)return;const q=(o()?n.line(M):n.portrait(M)).map(Ss);Ms(q,O,{arrows:!0,index:$})}d("orbits")&&n.paths.forEach((M,O)=>{(n.at!==M[0].join(",")||!d("trace"))&&ka(M,"orbits",O)}),d("trace")&&ka(n.track,"trace");const Ps=[];function Hl(M,O,$,q){const G=M-N/2,V=O-ln-(F-ln-Bn)/2,oe=G<0?-1:1,ae=V<0?-1:1,W=Math.abs(G)>Math.abs(V)*1.3,D=oe*($/2+7),ee=ae*(q/2+7),ce=ae*(q+1),me=W?[[D,0],[D,ce],[D,-ce],[0,ee]]:[[0,ee],[0,ee+ce],[D,0],[D,ce]];me.push([0,-ee],[-D,0],[-D,ce],[D,-ce],[-D,-ce]);let te=[],ue=1/0;for(const[Ke,le]of me){const re=ze(M+Ke,$/2+3,N-$/2-3),Me=ze(O+le,ln+q/2,F-q/2-3);let Ne=Math.hypot(re-M-Ke,Me-O-le);for(const Fe of Ps){const Re=($+Fe.w)/2-Math.abs(re-Fe.x),xn=(q+Fe.h)/2-Math.abs(Me-Fe.y);Re>.01&&xn>.01&&(Ne+=100+Re*xn)}if(Lr.some(([Fe,Re])=>Math.abs(re-Fe)<$/2+6&&Math.abs(Me-Re)<q/2+6)&&(Ne+=80),Ne<ue&&(te=[re,Me],ue=Ne),ue===0)break}return te}function xa(M,O,$,q,G,V,oe,ae=.88){const W=Et(M,O,$,q,V,"middle",{"font-family":Ql+", Gentium, serif","font-weight":Na[G].weight,"font-kerning":"none",[Na[G].attribute]:"",opacity:e.styles[G].alpha/100});let D=W.getBBox();if(D.width>N*.37&&(be(W,"font-size",Math.max(9,q*(N*.37)/D.width)),D=W.getBBox()),G==="payoffLabels"&&!U){const[ce,me]=Hl(M,O,D.width+7,D.height+4);be(W,"x",ce),be(W,"y",me),D=W.getBBox()}else(D.x<5||D.x+D.width>N-5)&&(be(W,"x",ze(M,D.width/2+5,N-D.width/2-5)),D=W.getBBox());const ee=ke(null,"rect",{x:D.x-3.5,y:D.y-1,width:D.width+7,height:D.height+2,rx:3,fill:oe,opacity:ae*e.styles[G].alpha/100});ye.insertBefore(ee,W),Ps.push({x:D.x+D.width/2,y:D.y+D.height/2,w:D.width+7,h:D.height+4})}const Yl=M=>n.at===M.join(",");d("start")&&n.seeds.slice(0,48).forEach(M=>{(!Yl(M)||!d("trace"))&&Qt(de(M),"start",{},Ur(M))}),d("border")&&n.corners.forEach((M,O)=>{const q=yn&&gr.every(([G,V])=>!G.includes(O)||V<-1e-7)?.31:pn?.24+.76*xo(Yt[O]):1;Qt(de(M),"border",{"data-corner":O,opacity:q*e.styles.border.alpha/100},Ur(M),2.2)});const Os=.9,zo=new Map;if(d("ne")){for(const M of n.sets)if(!M.area)for(const O of[M.points[0],M.points.at(-1)])zo.set(O.join(","),O)}function _a(M,O){for(const $ of M){if(O==="rest"&&d("ne")&&n.sets.includes($))continue;if($.area){if($.region==="ruled"){const W=$.points.map(de),D=we(W.length/2-1).map(ee=>{const ce=W[ee],me=W[ee+1],te=W.at(-ee-2),ue=W.at(-ee-1);return"M"+((me[0]-ce[0])*(ue[1]-ce[1])<(me[1]-ce[1])*(ue[0]-ce[0])?[ce,ue,te,me]:[ce,me,te,ue]).join("L")+"Z"});ke(ye,"path",{d:D.join(""),fill:b(O),opacity:.154*e.styles[O].alpha/100,"pointer-events":"none","data-region":O}),ke(ye,"polygon",{points:W.join(" "),fill:"none",stroke:b(O),"stroke-width":1.5,opacity:.7*e.styles[O].alpha/100,"pointer-events":"none"});continue}const ae=$.region==="prism"||$.region==="cube"?gr.map(([W])=>W.map(Cr)):[$.points];for(const W of ae)ke(ye,"polygon",{points:W.map(D=>de(D).join(",")).join(" "),fill:b(O),...$.region==="polygon"?{stroke:b(O),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:($.region==="polygon"?.7:.08)*e.styles[O].alpha/100,"pointer-events":"none","data-region":O});continue}const q=Math.max(2,e.styles[O].size*.69),G=(!U&&$.points.length===2?we(97).map(ae=>$.at(ae/96)):$.points).map(Ss),V=(e.styles.ne.size*Os*1.05+q/2)*j+1;for(const ae of zo.values()){if(ae!==$.points[0]&&ae!==$.points.at(-1)&&!$.contains?.(ae))continue;const W=Ss(ae);for(let D=1;D<G.length;D++){const ee=G[D-1],ce=G[D];Sa(W,ee,ce)>V||(ee[2]=Math.min(ee[2],W[2]),ce[2]=Math.min(ce[2],W[2]))}}const oe=yn&&$.edge&&qs(gr,...$.edge)<0;Ms(G,O,{width:q,rear:oe})}}if(e.rest&&d("rest")&&(_a(n.restSets,"rest"),n.rest.forEach(M=>Qt(de(M),"rest",{},Ur(M)))),d("ne")){_a(n.sets,"ne");for(const M of zo.values())Qt(de(M),"ne",{"data-equilibrium":"endpoint"},Ur(M),Os);n.ne.forEach(M=>Qt(de(M),"ne",{},Ur(M)))}if(yn&&lg(yn,Dr),yr)for(const M of[...Rr.keys()].sort((O,$)=>O-$))yr.append(Rr.get(M));Wn.length&&ye.append(...Wn,...An);const Es=n.corners.map(M=>de(M));function Is(M,O){const $=de(M);Es.push($);const q=2*(O*j+2);Ps.push({x:$[0],y:$[1],w:q,h:q})}if(d("weight")||Jn){if(d("ne")){for(const M of n.ne)Is(M,e.styles.ne.size);for(const M of zo.values())Is(M,e.styles.ne.size*Os)}d("trace")&&e.styles.trace.initial&&Is(e.p,e.styles.start.size)}const za=n.edges.map(([M,O])=>[de(Cr(M)),de(Cr(O))]);function Sa(M,O,$){const q=[$[0]-O[0],$[1]-O[1]],G=[M[0]-O[0],M[1]-O[1]];return Fn(M,mn(O,$,ze(bt(q,G)/Math.max(1e-8,bt(q,q)))))}if(d("response")||d("weight"))for(const[M,{from:O,to:$,strict:q,weight:G}]of n.preferences.entries()){const V=de(Cr(O)),oe=de(Cr($)),ae=Fn(V,oe);if(ae<5)continue;const W=Math.min(e.styles.response.size,ae*.34/j);if(d("response")&&q){const D=mn(V,oe,(d("weight")?.36:.5)+W*j*.43/ae),ee=wa(V,D,"response",W);if(be(ee,"data-preference",O+"-"+$),!U){const ce=qs(gr,O,$);be(ee,"opacity",e.styles.response.alpha/100*ya(O,$,ce)),yr&&ce<0&&ye.insertBefore(ee,yr)}}if(d("weight")){const D=G,ee=ze(e.styles.weight.size*j,11,20),me=[d("response")&&q?.65:.5,.57,.73,.81,.21,.45,.28].map(re=>mn(V,oe,re)),te=re=>Math.min(...Es.map(Me=>Fn(re,Me))),ue=me.filter(re=>te(re)>ee*(1.15+.46*D.length)),le=ue.find(re=>za.every(([Me,Ne],Fe)=>M===Fe||Sa(re,Me,Ne)>ee*.87)&&(!d("response")||!q||Fn(re,mn(V,oe,.36))>W*j*.58+ee*.55))??ue[0]??me.reduce((re,Me)=>te(re)>=te(Me)?re:Me);Es.push(le),xa(le[0],le[1],D,ee,"weight",b("weight"),Ae("paper"),.86)}}if(Jn){const M=we(n.corners.length);U||M.sort((O,$)=>Yt[$]-Yt[O]);for(const O of M){const $=n.corners[O],[q,G]=de($),V=n.payoffLabels[O],oe=a()?mr*($[1]?-1:1):ht?mr*(O?1:-1):0;xa(q,U?ze(G+oe,Vn,F-Vn):G,V,Vn,"payoffLabels",b("payoffLabels"),Ae("paper"),.84)}}const Ma=de(e.p);U||P(Un,E,za),d("trace")&&e.styles.trace.initial&&n.active&&Qt(Ma,"lead",{"data-dot":!0,"data-start":"highlight"});let qr=null;if(d("tracker")&&n.active&&d("trace")){qr=Qt(Ma,"tracker",{"data-dot":!0});const M=ke(null,"circle",{r:e.styles.tracker.size*j*2.1,fill:b("tracker"),opacity:.15});qr.prepend(M)}return{...Ht,playMarker:()=>{const M=k();Dr.forEach(O=>O(M)),qr&&(be(qr,"visibility",M===0?"hidden":"visible"),be(qr,"transform","translate("+rn(de(S(n)))+")"))}}}function Rn(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function pi(e,n,t){if(e===0)return Rn(n,t[2],t[1]);if(n===0)return Rn(e,t[2],t[0]);if(e+n===1)return Rn(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const a=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*a?0:i}const Gs=[0,1,2];function mg(e){for(let n=1;n<=1e15;n*=10){const t=e.map(r=>Math.round(r*n));if(t.some(r=>Math.abs(r)>Number.MAX_SAFE_INTEGER/4))break;if(t.every((r,o)=>r/n===e[o]))return{values:t,scale:n}}return{values:e,scale:1}}function hg([e,n]){const{values:t,scale:r}=mg(e),o=Gs.map(c=>t[2*c]),s=Gs.map(c=>t[2*c+1]),i=Gs.map(c=>n[2*c+1]-n[2*c]);return{left:o,right:s,scale:r,g:i,difference:(c,u,l)=>Rn(l,o[c]-o[u],s[c]-s[u])/r}}function Yi(e){const n=e.map(o=>{const[s,i="0"]=String(o).split("e"),[a,c=""]=s.split(".");return{mantissa:BigInt(a+c),power:Number(i)-c.length}}),t=Math.min(...n.map(o=>o.power));return{scaled:n.map(({mantissa:o,power:s})=>o*10n**BigInt(s-t)),exponent:t}}function bo(e){return Yi(e).scaled}function al(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function hs(e,n,t,r){const o=[];function s(u){const l=[],f=[],p=[];for(const d of e(u))p.some(m=>n(m,d))||p.push(d);for(const d of p){if(p.some(g=>g!==d&&n(g,d)))continue;const m=t(d);if(m){l.push(m);continue}const y=o.find(g=>n(g.region,d)&&n(d,g.region))?.group??r(d,u);u&&o.push({region:d,group:y}),f.push(y)}return{points:l,sets:f}}const{points:i,sets:a}=s(!0);let c;return{ne:i,sets:a,supportTies:()=>c??=s(!1)}}const xc=[0,1,"both"];function _c(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),a=s(r);if(i&&a)return[0,1];if(t===r)return;const c=t===0?0:r===0?1:t/(t-r);if(i)return[0,c];if(a)return[c,1];if(n==="both"&&t<0!=r<0)return[c,c]}function gg(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function yg(e,n,t){const r=[];for(const o of xc)for(const s of xc){const i=_c(o,s,e[1],n[1],t),a=_c(s,o,e[0],n[0],t);!i||!a||r.push([i,a])}return r}const Bs=e=>String(Number(e.toPrecision(8)));function bg(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,a=e.map(([u,l],f)=>{const p=f?"y":"x";return u===l?p+" = "+Bs(u):Bs(u)+" ≤ "+p+" ≤ "+Bs(l)}).join(", "),c=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:a,at:c,points:i?[c(0,0),c(1,0),c(1,1),c(0,1)]:[c(0),c(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function vg(e,n){return hs(t=>yg(e,n,t),gg,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,bg)}const wg=[0,1,"both"],di=[0,1,2],kg=[[1,0],[0,1],[0,0]];function xg(e,n,t,r){const o=[];for(let s=1;s<8;s++){const i=di.filter(l=>s&1<<l),a=i[0];let c=0,u=1;for(const l of di){if(l===a)continue;const f=i.includes(l);if(!f&&!r)continue;const p=e[a]-e[l],d=n[a]-n[l];if(p===0&&d===0)continue;if(p<0&&d<0||f&&p>0&&d>0){c=2;break}if(!f&&p>=0&&d>=0)continue;const m=p===0?0:d===0?1:p/(p-d);(f||p<0)&&(c=Math.max(c,m)),(f||d<0)&&(u=Math.min(u,m))}if(!(c>u))for(const l of wg){const f=l==="both"?c:Math.max(c,l),p=l==="both"?u:Math.min(u,l);if(f>p)continue;const d=h=>l==="both"?h===0:!r||(l===1?h>=0:h<=0),m=[];for(const h of i)if(d(t[h])&&m.push({xy:kg[h],support:1<<h,gain:t[h]}),!(!r&&l!=="both"))for(const y of i){if(y<=h||!(t[h]<0&&t[y]>0||t[y]<0&&t[h]>0))continue;const g=t[y]/(t[y]-t[h]);m.push({xy:[h===0?g:0,h===1?g:y===1?1-g:0],support:1<<h|1<<y,gain:0})}m.length&&o.push({vertices:m,lo:f,hi:p,mask:s,accepts:d})}}return o}function _g(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function zg(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:a}=e,c=r.map(x=>x.xy),u=c.length,l=u===3&&o<s,f=u>=3||u===2&&o<s;if(u>=3&&!l){const x=[0,1].map(_=>c.reduce((P,E)=>P+E[_],0)/u),w=([_,P])=>Math.atan2(P-x[1],_-x[0]);c.sort((_,P)=>w(_)-w(P))}const p=(x,w=x,_=w)=>{let P=c[0];u>1&&(P=mn(P,c[1],x)),u>2&&(P=mn(P,u===3?c[2]:mn(c[3],c[2],x),w));const[E,A]=P,N=u===1?x:l?_:w;return[E,i&4?Math.min(1-E,A):1-E,o+(s-o)*N]},d=c.map(x=>[...x,o]),m=c.map(x=>[...x,s]),h=o===s?d:[...d,...l?m:m.reverse()],y=x=>String(Number(x.toPrecision(8))),g=x=>"("+x.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let k;l?k="All strategy profiles":u===1?k="(p, q) = "+g(c[0])+", "+b:u===2&&f?k="(p, q) on "+g(c[0])+" – "+g(c[1])+", "+b:u===2?k=g(h[0])+" – "+g(h[1]):(k="y = "+y(o),t&&n.some(x=>x!==0)&&(k+=o?", Right is optimal":", Left is optimal"));const S=di.filter(x=>r.some(w=>w.support&1<<x));let z;return S.length===1?z=[2*S[0],2*S[0]+1]:S.length===2&&o===s&&(o===0||o===1)&&(z=[2*S[0]+o,2*S[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(f?" surface":" segment"),formula:k,at:p,points:h,area:f,region:l?"prism":f?"polygon":void 0,edge:z,contains:([x,w,_])=>o<=_&&_<=s&&x>=0&&w>=0&&x+w<=1&&(x===0||!!(i&1))&&(w===0||!!(i&2))&&(x+w===1||!!(i&4))&&a(pi(x,w,n))}}function Sg(e,n,t){return hs(r=>xg(e,n,t,r),_g,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>zg(r,t,o))}const st={n:0n,d:1n},gs={n:1n,d:1n},Cn=[st,gs],Xi={num:[0n,1n],den:[1n,0n]},vt=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),jt=e=>al(e.n,e.d),qn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),vo=(e,[n,t]=Cn)=>qn(n,e)<=0&&qn(e,t)<=0;function cl(e,n){const t=qn(e[0],n[0])>0?e[0]:n[0],r=qn(e[1],n[1])<0?e[1]:n[1];if(qn(t,r)<=0)return[t,r]}const Qi=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function ul(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function _t(e,n){const t=ul(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function mi(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=bo([t,1]);return _t((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const ll=([e,n,t,r])=>[e,t,n,r],Mt=([e,n],t)=>e*t.d+n*t.n,Zn=([e,n,t,r],o)=>[Mt([e,n],o),Mt([t,r],o)],Mg=([e,n])=>n?_t(-e,n):void 0;function gt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Cn:void 0;const r=_t(-e,n);if(!t&&e>=0n&&e+n>=0n)return Cn;if(vo(r))return t?[r,r]:n>0n?[r,gs]:[st,r]}function ea(e){const n=Cn.slice();for(const t of e){const r=Mg(t);r&&vo(r)&&!n.some(o=>!qn(r,o))&&n.push(r)}return n.sort(qn)}function hi([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return vt(t?_t(-e,t):_t(-n,r));const o=[e,n,t,r].reduce(ul)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function On(e,n){return _t(Mt(e.num,n),Mt(e.den,n))}function zc(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=bo([r?t+o:t-o,1]),a=Mt(n.den,e[0])>0n===r?1n:-1n,c=gt([a*(s*n.den[0]-i*n.num[0]),a*(s*n.den[1]-i*n.num[1])],!1);return c&&cl(e,c)}const gi=(e,n)=>!!Mt(e.den,n)&&vo(On(e,n));function fl({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function Pg(e,n,t){const r=[0n,0n,0n];function o(s,[i,a],[c,u]){r[0]+=s*i*c,r[1]+=s*(i*u+a*c),r[2]+=s*a*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function Sc(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function Og([e,n,t],r){if(!t)return n?[_t(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[_t(-n,2n*t)];let s=Sc(o),i=1n;if(s*s!==o){const a=u=>u.toString(2).length,c=64+2*Math.max(...r.flat().map(a))+Math.max(a(t),a(n));i<<=BigInt(c),s=Sc(o*i*i)}return[-s,s].map(a=>_t(-n*i+a,2n*t*i))}const Do="xyz",yi=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(jt(e));function Mc(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+Do[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?yi({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function Eg(e,n,t){const o=we(97).map(s=>mi(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,a],den:[c,u]}=s,l={num:[-i,c],den:[a,-u]},f=On(s,n),p=On(s,t);for(let d=1;d<96;d++)o.push(On(l,mi(f,p,d/96)))}return o.sort(qn).filter((s,i)=>!i||qn(s,o[i-1]))}function Ig({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],a=i.some(b=>b.some(k=>k.den[1])),c=!!o,u=(b,k)=>b.map(S=>jt(On(S,k))),l=(b,k=b)=>{const S=mi(n,t,b),z=u(r,S);return o?z.map((x,w)=>r[w]===o[w]?x:x*(1-k)+jt(On(o[w],S))*k):z},f=[yi(n)+" ≤ "+Do[e]+" ≤ "+yi(t)],p=[];for(const[b,k]of r.entries()){if(b===e)continue;const S=o?.[b]??k,z=Mc(k,e),x=S===k?Do[b]+" = "+z:z+" ≤ "+Do[b]+" ≤ "+Mc(S,e);k.num[1]||k.den[1]||S.num[1]||S.den[1]?p.push(x):f.push(x)}const d=a?Eg(i.flat(),n,t):[n,t],m=d.map(b=>u(r,b));o&&m.push(...d.reverse().map(b=>u(o,b)));const h=([b,k,S])=>4*b+2*k+S,y=!c&&m[0].every((b,k)=>k===e||(b===0||b===1)&&m.at(-1)[k]===b),g=o&&r.some((b,k)=>b===o[k]&&b.den[1]);return{name:(s?"Nash":"Rest")+(c?" surface":a?" curve":" segment"),formula:f.join(", "),equations:p,area:c,region:c?g?"ruled":"polygon":void 0,at:l,points:m,edge:y?[h(m[0].map((b,k)=>k===e?0:b)),h(m[0].map((b,k)=>k===e?1:b))]:void 0,contains:b=>{if(b[e]<jt(n)||b[e]>jt(t))return!1;let k=[n,t];for(let S=0;S<3;S++){if(!(b[S]>=0&&b[S]<=1))return!1;const z=r[S],x=o?.[S]??z;if(!z.num[1]&&!z.den[1]&&!x.num[1]&&!x.den[1]){if(b[S]<jt(On(z,n))||b[S]>jt(On(x,n)))return!1;continue}if(k=zc(k,z,b[S],!0),k&&(k=zc(k,x,b[S],!1)),!k)return!1}return!0}}}function $g(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:we(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const ar=[0,1,2],rs=e=>ar.filter(n=>n!==e),Nr=(e,n,t)=>n<t?e:ll(e),os=e=>!e.some(Boolean),Ng=[0n,0n,0n,0n],Qn=([e,n])=>!qn(e,n);function ys(e){return{axis:0,range:[e[0],e[0]],lower:e.map(vt)}}function nr(e,n,t){const r=t.map(vt);return r[e]=Xi,{axis:e,range:n,lower:r}}function bi(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function Tg(e,n){const t=n[e.axis];return vo(t,e.range)?e.lower.every((r,o)=>{const s=qn(On(r,t),n[o]);return e.upper?s<=0&&qn(n[o],On(e.upper[o],t))<=0:!s}):!1}function Ag(e,n){const[t,r]=n.range,o=Qn(n.range)?[t]:[t,r,Qi(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(a=>Tg(e,i.map(c=>On(c,a)))))}function jg(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):Ng;for(const o of Cn)for(const s of Cn)for(const i of Cn){const a=[o,s,i];ar.every(c=>{const[u,l]=rs(c);return Mt(Zn(r(c,a[c]),a[u]),a[l])>=0n})&&t.push(ys(a))}for(const o of ar){const[s,i]=rs(o);for(const a of Cn)for(const c of Cn){if(Mt(Zn(e[o],a),c))continue;const u=Zn(Nr(r(s,a),i,o),c),l=Zn(Nr(r(i,c),s,o),a);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const f=gt(u,!1),p=gt(l,!1);if(!f||!p)continue;const d=cl(f,p);if(d){const m=[st,st,st];m[s]=a,m[i]=c,t.push(nr(o,d,m))}}}for(const o of ar)for(const s of Cn)t.push(...vi(e,o,s,r(o,s),!1));for(const o of Fg(e))o.lower.some((i,a)=>(!o.upper||i===o.upper[a])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*pl(e,n){const t=ea(n.flatMap(fl)),r=o=>n.every(s=>gi(s,o));for(const[o,s]of t.entries())r(s)&&(yield ys(n.map(i=>On(i,s)))),o&&r(Qi(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*vi(e,n,t,r,o){const[s,i]=rs(n),a=gt(Zn(Nr(e[i],n,s),t),!0),c=gt(Zn(Nr(e[s],n,i),t),!0);if(!a||!c)return;const u=[st,st,st];if(u[n]=t,u[s]=a[0],u[i]=c[0],Qn(a)&&Qn(c)){const g=Mt(Zn(r,u[s]),u[i]);(o?!g:g>=0n)&&(yield ys(u));return}if(Qn(a)||Qn(c)){const g=gt(Qn(a)?Zn(r,u[s]):Zn(ll(r),u[i]),o);g&&(yield nr(Qn(a)?i:s,g,u));return}const[l,f,p,d]=r,m=g=>bi(nr(s,g,u),i,vt(st),vt(gs));if(os(r)||!o&&[l,l+f,l+p,l+f+p+d].every(g=>g>=0n)){yield m(Cn);return}const h=hi(r);if(!h){const g=gt([l,f],o);if(!g)return;u[s]=g[0],yield Qn(g)?nr(i,Cn,u):m(g);return}const y=ea([[l,f],[l+p,f+d]]);if(o){const g=u.map(vt);g[s]=Xi,g[i]=h,yield*pl(s,g)}for(const[g,b]of y.entries()){const k=Zn(r,b);if(o?!k.some(Boolean):g===0||g===y.length-1){const _=gt(k,o);u[s]=b,_&&(yield nr(i,_,u))}if(!g||o)continue;const S=[y[g-1],b],z=gt(Zn(r,Qi(...S)),!1);if(!z)continue;const x=_=>!_.n||_.n===_.d?vt(_):h,w=nr(s,S,u);Qn(z)?(w.lower[i]=x(z[0]),yield w):yield bi(w,i,x(z[0]),x(z[1]))}}function*Fg(e){const n=ar.filter(p=>!os(e[p]));if(n.length===1){const p=n[0];for(const d of vi(e,p,st,e[p],!0))yield Qn(d.range)?nr(p,Cn,d.lower.map(m=>On(m,d.range[0]))):bi(d,p,vt(st),vt(gs));return}const t=ar.find(p=>os(e[p]))??1,[r,o]=rs(t),s=Nr(e[o],t,r),i=Nr(e[r],t,o),a=([p,d,m,h])=>[[p,d],[m,h]];for(const p of ea([...a(s),...a(i)]))(!Zn(s,p).some(Boolean)||!Zn(i,p).some(Boolean))&&(yield*vi(e,t,p,e[t],!0));const c=hi(s),u=hi(i);if(!c||!u)return;const l=ar.map(p=>p===t?Xi:p===r?c:u),f=Pg(e[t],c,u);if(!f.some(Boolean))yield*pl(t,l);else for(const p of Og(f,l.flatMap(fl)))vo(p)&&gi(c,p)&&gi(u,p)&&(yield ys(l.map(d=>On(d,p))))}function Zg(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every(os)?$g():hs(t=>jg(n,t),Ag,t=>Qn(t.range)?t.lower.map(r=>jt(On(r,t.range[0]))):void 0,Ig)}const Ct=[0,1,2],Cg=Ct.map(e=>Ct.map(n=>BigInt(e===n))),Yr=([e,n,t])=>e+n+t,dl=e=>e.map(n=>al(n,Yr(e)));function Lg(e,n){const t=[];for(let r=1;r<8;r++){const o=l=>!!(r&1<<l),s=Ct.find(o),i=Ct.map(l=>({row:Ct.map(f=>e[3*s+f]-e[3*l+f]),tie:o(l)})).filter(({row:l,tie:f})=>(n||f)&&l.some(Boolean)),a=l=>l.every((f,p)=>f===0n||f>0n&&o(p))&&i.every(({row:f,tie:p})=>{const d=f[0]*l[0]+f[1]*l[1]+f[2]*l[2];return p?d===0n:d>=0n}),c=[...Cg,...i.map(l=>l.row)],u=[];for(const[l,[f,p,d]]of c.entries())for(const[m,h,y]of c.slice(0,l)){let g=[p*y-d*h,d*m-f*y,f*h-p*m];Yr(g)!==0n&&(Yr(g)<0n&&(g=g.map(b=>-b)),a(g)&&(u.some(b=>g.every((k,S)=>k*Yr(b)===b[S]*Yr(g)))||u.push(g)))}u.length&&t.push({vertices:u,accepts:a})}return t}function Rg({vertices:e},n){const t=e.map(dl),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,f=l)=>mn(mn(r,o,l),s,f),contains:l=>l.every(f=>f>=0&&f<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(f=>Number(f.toPrecision(8))).join(", ")+")"),a=l=>mn(r,o,l),c=r.map((l,f)=>Math.abs(l-o[f])),u=c.indexOf(Math.max(...c));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:a,contains:l=>{const f=(l[u]-r[u])/(o[u]-r[u]);return f>=0&&f<=1&&a(f).every((p,d)=>Math.abs(p-l[d])<=1e-14)}}}function Dg(e){const{scaled:n,exponent:t}=Yi(e),r=(s,i,a)=>n[3*s+a]-n[3*i+a],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,differences:Ct.map(s=>Ct.map(i=>Ct.map(a=>o(r(s,i,a))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,...hs(s=>Lg(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?dl(s[0]):void 0,Rg)}}function Ug({kind:e,payoffs:n}){const t=n.map(_=>_.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:a,slots:c}=pt(e),u=we(c()).map(i),l=(_,P,E)=>_[2*P]*(1-E)+_[2*P+1]*E;function f(_){const[P,E,A]=_,[N,F]=t;if(s())return[[N[0]*P+N[1]*E+N[2]*A,N[3]*P+N[4]*E+N[5]*A,N[6]*P+N[7]*E+N[8]*A]];if(r())return[[l(N,0,E),l(N,1,E)],[F[0]*(1-P)+F[2]*P,F[1]*(1-P)+F[3]*P]];if(o()){const R=Math.max(0,1-(P+E));return[[l(N,0,A),l(N,1,A),l(N,2,A)],[F[0]*P+F[2]*E+F[4]*R,F[1]*P+F[3]*E+F[5]*R]]}const U=_.map(()=>[0,0]),K=_.length;for(let R=0;R<2**K;R++){const j=u[R];for(let Z=0;Z<K;Z++){let ie=t[Z][R];for(let Q=0;Q<K;Q++)Z!==Q&&(ie*=j[Q]?_[Q]:1-_[Q]);U[Z][j[Z]]+=ie}}return U}const p=e==="cube"?Yi(t.flat()):void 0,d=[[],[],[]];function m(_,P,E){if(!p)return t[_][E]-t[_][P];const{scaled:A,exponent:N}=p,F=A[8*_+E]-A[8*_+P];return d[_].push(F),N?+(F+"e"+N):Number(F)}const h=e==="simplex"?Dg(t[0]):void 0;function y(){const _=[];for(let P=0;P<c();P++)for(let E=P+1;E<c();E++){if(h){_.push([P,E,h.midpoint(P,E),0]);continue}const A=u[P],N=u[E],F=we(A.length).filter(U=>A[U]!==N[U]);if(F.length===1){const U=F[0];_.push([P,E,m(U,P,E),U])}}return _}const g=we(c()).map(a),b=y(),k=_=>String(fe(_,3)||Number(_.toPrecision(3))),S=g.map((_,P)=>s()?k(t[0][4*P]):"("+t.map(E=>k(E[P])).join(", ")+")"),z=b.map(([_,P,E])=>({from:E<0?P:_,to:E<0?_:P,strict:E!==0,weight:k(Math.abs(E))})),x=e==="square"||e==="cube"?t.map((_,P)=>b.filter(([,,,E])=>E===P).map(([,,E])=>E)):[],w={matrices:t,payoffs:f,corners:g,edges:b,payoffLabels:S,preferences:z,binaryGains:x};if(e==="square"){const _=x.map(E=>E[0]),P=x.map(E=>E[1]);return{...w,kind:e,low:_,high:P,...vg(_,P)}}if(e==="prism"){const _=hg(t);return{...w,kind:e,gains:_,...Sg(_.left,_.right,_.g)}}return e==="cube"?{...w,kind:e,exactGains:()=>d,...Zg(d)}:{...w,kind:e,...h}}const yt=e=>Math.log(e)-Math.log1p(-e),Ao=7200,ml=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function je(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function hl(e,n){return(t,r,o,s=0)=>{const i=e(r,s),a=n(t,s),c=e(r+o*a/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),f=n(t+o*c/2,s+o/2),p=e(r+o*f,s+o),d=n(t+o*l,s+o);return[t+o*(i+2*c+2*l+p)/6,r+o*(a+2*u+2*f+d)/6]}}function na(e,n,t,r,o=1/64){const[s,i]=e,a=Rn(i,t[0],r[0]),c=Rn(s,t[1],r[1]),u=s===0||s===1||t[0]===0&&r[0]===0,l=i===0||i===1||t[1]===0&&r[1]===0;if((u||a===0)&&(l||c===0))return()=>e;if(u||l||t[0]===r[0]&&t[1]===r[1]){const y=yt(s),g=yt(i);return b=>{if(b<=0)return e;const k=Math.min(b,n);return[u?s:je(y+k*a),l?i:je(g+k*c)]}}const f=(i===1-s||s===1-i)&&t[0]===-r[1]&&r[0]===-t[1],p=y=>Rn(je(y),t[0],r[0]),d=y=>f?-p(-y):Rn(je(y),t[1],r[1]),m=ml(t,r),h=m>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return gl(e,n,o,m,[yt(s),f?-yt(s):yt(i)],p,d,(y,g)=>[je(y),je(g)],h)}function gl(e,n,t,r,o,s,i,a,c=!1){const u=hl(s,i),l=s(o[1],0),f=i(o[0],0),p=Math.abs(l)>=Math.abs(f)?d=>(d[0]-o[0])*Math.sign(l):d=>(d[1]-o[1])*Math.sign(f);return fo(e,n,t,r,o,(d,m,h)=>u(d[0],d[1],m,h),(d,m)=>a(d[0],d[1],m),c?p:void 0)}function ss(e){return(n,t)=>{const r=(c,u)=>n.map((l,f)=>l+u*c[f]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),a=e(r(i,t));return n.map((c,u)=>c+t*(o[u]+2*s[u]+2*i[u]+a[u])/6)}}function fo(e,n,t,r,o,s,i,a){a&&(t=Math.min(t,1/r));const c=a?1e-13:1e-10;function u(l,f,p){const d=s(l,f,p);if(f*r<=(a?1/256:1/32))return d;const m=f/2,h=s(l,m,p),y=s(h,m,p+m);if(d.every((b,k)=>Math.abs(b-y[k])<=c))return y;const g=u(l,m,p);return u(g,m,p+m)}return yl(e,n,t,o,u,i,a)}function yl(e,n,t,r,o,s,i){const a=Math.floor(n/t),c=[r];let u;for(let f=0;f<a;f++){if(c.push(o(c[f],t,f*t)),!i||i(c[f])>=0||i(c[f+1])<0)continue;let p=0,d=t;for(let m=0;m<48;m++){const h=(p+d)/2;i(o(c[f],h,f*t))<0?p=h:d=h}u=f*t+d;break}const l=f=>{if(f<=0)return e;let p=Math.min(f,n);u&&p>u&&(p%=u);const d=Math.floor(p/t),m=p-d*t;return s(m?o(c[d],m,d*t):c[d],p)};return l.period=u,l}function qg([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function Gg(e,n,t,r,o){return dt(e,n,s=>na(s,e,t,r),Math.max(18,9*ml(t,r)),o)}function dt(e,n,t,r=18,o=!1){const s=r*e>Ao,i=Math.ceil(Math.min(Ao,r*e)/n),a=n*i,c=new WeakMap;function u(p){const d=t(p),m=Array.from({length:n+1},(h,y)=>d(e*(y/n)));return c.set(m,{at:d}),m}function l(p){const d=c.get(p);return!d||i===1?p:d.line??=Array.from({length:a+1},(m,h)=>h%i===0?p[h/i]:d.at(e*(h/a)))}function f(p){const d=c.get(p);if(!d)return p;if(d.lap)return d.lap;if(s&&d.at.period){const m=d.at.period,h=Math.min(Ao,Math.ceil(r*m));d.lap=Array.from({length:h+1},(y,g)=>d.at(m*(g/h)))}else{const m=o?qg(p[0]):1/0,h=l(p);d.lap=m<e?[...h.slice(0,Math.ceil(m*a/e)),d.at(m)]:h}return d.lap}return{drawingLimited:s,drawingLimitedFor(p,d){if(!s||p.every(h=>h===p[0]))return!1;const m=!d&&c.get(p)?.at.period;return m?r*m>Ao:r*e>a},sample:u,line:l,portrait:f,position:(p,d)=>c.get(p)?.at(d)??p[0]}}function Js(e,n,t){return Rn(n,Rn(t,e[0],e[1]),Rn(t,e[2],e[3]))}const bl=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function bs(e){const n=e.exactGains();return bl.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(a=>a?a>0?r:2n-r:o),i=n.map(([a,c,u,l],f)=>{const[p,d]=s.filter((m,h)=>h!==f);return BigInt(t[f])*((2n-p)*((2n-d)*a+d*c)+p*((2n-d)*u+d*l))});if(i.some((a,c)=>t[c]&&a!==i[t.indexOf(1)]))return!1}return!0})}function po(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function vl(e,n){const t=po(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function Bg(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(m,h,y)=>[Js(t,h,y),Js(r,m,y),Js(o,m,h)],a=([m,h,y])=>i(m,h,y);function c(m,h){if(m.every((g,b)=>g===0||g===1||h[b]===0))return!0;if(m.some((g,b)=>g!==0&&g!==1&&Math.abs(h[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(g=>g.every((b,k)=>b===m[k]))||y.sets.some(g=>g.contains?.(m))}function u(m){const h=a(m);return c(m,h)?[0,0,0]:m.map((y,g)=>y===0||y===1?0:y*(1-y)*h[g])}function l(m,h,y,g){const[b,k]=[0,1,2].filter(w=>w!==h);function S(w){const _=[w,w,w];_[h]=m[h];const P=a(_);return[P[b],P[k]]}const z=na([m[b],m[k]],y,S(0),S(1),g),x=w=>{if(w<=0)return m;const _=m.slice();return[_[b],_[k]]=z(w),_};return x.period=z.period,x}const f=m=>m.map(je);let p;function d(m,h,y=1/128){const g=a(m);if(c(m,g))return()=>m;const b=m.findIndex((w,_)=>w===0||w===1||n[_].every(P=>P===0));if(b>=0)return l(m,b,h,y);const k=m.map(yt);if(n.every(w=>w.every(_=>_===w[0])))return w=>w<=0?m:k.map((_,P)=>je(_+Math.min(w,h)*g[P]));const S=vl(p??=bs(e),m),z=(w,_,P)=>S(i(je(w),je(_),je(P)));function x(w,_){const P=w[0],E=w[1],A=w[2],N=_/2,F=z(P,E,A),U=z(P+N*F[0],E+N*F[1],A+N*F[2]),K=z(P+N*U[0],E+N*U[1],A+N*U[2]),R=z(P+_*K[0],E+_*K[1],A+_*K[2]),j=[0,0,0];for(let Z=0;Z<3;Z++)j[Z]=w[Z]+_*(F[Z]+2*U[Z]+2*K[Z]+R[Z])/6;return j}return fo(m,h,y,s,S(k),x,f)}return{differences:a,field:u,solve:d,speed:s}}function Jg(e,n,t){const{field:r,solve:o,speed:s}=Bg(e);return{field:r,...dt(n,t,i=>o(i,n),Math.max(18,9*s))}}const ta=[0,1,2],Br=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function wl({delta:e},n){const t=bo(n);for(const r of ta){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function Vs([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function Vg({delta:e}){const n=ta.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function Kg(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&Vg(e);function o(u){const l=u.indexOf(Math.max(...u));let f=!1;for(const d of ta){if(!u[d]||d===l)continue;const m=n[d][l],h=Br(m,u);if(h!==0){if(Math.abs(h)>8*Number.EPSILON*Br(m.map(Math.abs),u))return!1;f=!0}}if(!f)return!0;const p=e.supportTies();return p.points.some(d=>d.every((m,h)=>m===u[h]))||p.sets.some(d=>d.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(m,h)=>u[m]*u[h]*Br(n[m][h],u),f=l(0,1),p=l(0,2),d=l(1,2);return[u[0]?f+p:0,u[1]?d-f:0,u[2]?-p-d:0]}const i=u=>{const l=Vs(u);return[Br(n[0][2],l),Br(n[1][2],l)]},a=ss(i);function c(u,l,f=1/128){if(o(u))return()=>u;const p=wl(e,u);if(p){let h=function([A]){const N=[0,0,0],F=je(A);return N[y]=S*F,N[g]=z*F,N[b]=je(-A),N};const{i:y,j:g,k:b,mass:k,a:S,b:z}=p,x=n[u[y]?y:g][b],w=S*x[y]+z*x[g],_=x[b],P=Math.log(k)-Math.log(u[b]);if(_===w)return A=>A<=0?u:h([P+Math.min(A,l)*_]);const E=ss(([A])=>[w*je(A)+_*je(-A)]);return fo(u,l,f,Math.max(Math.abs(w),Math.abs(_)),[P],E,h)}const d=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(h=>h.every(y=>y===h[0])))return h=>h<=0?u:Vs(d.map((y,g)=>y+Math.min(h,l)*n[g][2][0]));let m;if(r){const h=i(d),y=Math.abs(h[0])>Math.abs(h[1])?0:1;m=g=>(g[y]-d[y])*Math.sign(h[y])}return fo(u,l,f,t,d,a,Vs,m)}return{field:s,solve:c,speed:t}}function Wg(e,n,t){const{field:r,solve:o,speed:s}=Kg(e);return{field:r,...dt(n,t,i=>o(i,n),Math.max(18,9*s))}}function Hg([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function Yg(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(Hg(e).every(h=>h===0))return()=>e;const a=h=>o+i*Math.exp(-h),c=h=>i*Math.exp(-h)/a(h),u=h=>Math.min(n,h),l=yt(s);if(r===1)return h=>h<=0?e:[1,0,je(l-2*u(h))];if(r===0)return h=>{if(h<=0)return e;const y=a(u(h));return[0,o/y,je(l-3*Math.log(y))]};if(s===0||s===1)return h=>{if(h<=0)return e;const y=u(h),g=r*Math.exp((2-4*s)*y),b=g+a(y),k=g/b;return[k,i===0?1-k:Math.min(1-k,o/b),s]};const f=hl((h,y)=>2-4*je(h)+c(y),(h,y)=>3*c(y)*je(-h)-2*je(h)),p=Math.floor(n/t),d=new Float64Array(p+1),m=new Float64Array(p+1);d[0]=yt(r),m[0]=l;for(let h=0;h<p;h++)[d[h+1],m[h+1]]=f(d[h],m[h],t,h*t);return h=>{if(h<=0)return e;const y=u(h),g=Math.floor(y/t),b=y-g*t,[k,S]=b?f(d[g],m[g],b,g*t):[d[g],m[g]],z=je(k);return[z,(1-z)*(o/a(y)),je(S)]}}const Xg=[0,1,2];function Qg({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>(Math.max(...u)-Math.min(...u))/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function a([u,l,f]){const p=Math.max(0,1-(u+l)),d=u*l*o(0,1,f);return[d+u*p*o(0,2,f),-d+l*p*o(1,2,f),f*(1-f)*pi(u,l,r)]}function c(u,l,f=1/128){if(a(u).every(j=>j===0))return()=>u;const[p,d,m]=u,h=[p,d,Math.max(0,1-(p+d))],y=Xg.filter(j=>h[j]>0),g=yt(m),b=[];for(const j of y){const Z=b.find(([ie])=>e[j]===e[ie]&&n[j]===n[ie]);Z?Z.push(j):b.push([j])}if(b.length===1){const j=pi(p,d,r);return Z=>Z<=0?u:[p,d,je(g+Math.min(Z,l)*j)]}if(b.length===2){const[[j],[Z]]=b,ie=b.map(Le=>Le.reduce((tn,En)=>tn+h[En],0)),Q=b.map((Le,tn)=>Le.reduce((En,Ye)=>En+r[Ye]*(h[Ye]/ie[tn]),0)),_e=na([ie[0],m],l,[o(j,Z,0),Q[1]],[o(j,Z,1),Q[0]],f),Ge=Le=>{if(Le<=0)return u;const[tn,En]=_e(Le),Ye=[0,0,0];for(const[ln,Bn]of b.entries())for(const gn of Bn)Ye[gn]=(ln?1-tn:tn)*(h[gn]/ie[ln]);return[Ye[0],h[2]?Math.min(1-Ye[0],Ye[1]):1-Ye[0],En]};return Ge.period=_e.period,Ge}const k=(j,Z)=>n[j]-n[Z]-(e[j]-e[Z]),[S,z,x]=y.sort(k),w=e[x]-e[S],_=n[x]-n[S],P=_===w?0:k(z,S)/(_-w),E=(e[z]-e[S]-P*w)/t,A=h.map(Math.log);function N(j,Z){const ie=A[S],Q=A[z]+P*j+E*Z,_e=A[x]+j,Ge=Math.max(ie,Q,_e),Le=Math.exp(ie-Ge),tn=Math.exp(Q-Ge),En=Math.exp(_e-Ge),Ye=[0,0,0];return Ye[S]=Le,Ye[z]=tn,Ye[x]=En,Ye}const F=(j,Z,ie)=>{const[Q,_e,Ge]=N(j,ie),Le=Q+_e+Ge,tn=Q/Le;return[tn,Math.min(1-tn,_e/Le),je(Z)]};if(m===0||m===1||r.every(j=>j===0)){const j=o(x,S,m);return Z=>{if(Z<=0)return u;const ie=Math.min(Z,l),[Q,_e]=F(j*ie,g,ie);return[Q,_e,m]}}const U=j=>o(x,S,je(j)),K=(j,Z)=>{const[ie,Q,_e]=N(j,Z);return(ie*r[0]+Q*r[1]+_e*r[2])/(ie+Q+_e)},R=i>8&&E===0&&w<0&&_>0&&r[S]>0&&r[x]<0&&r[S]>=r[z]&&r[z]>=r[x];return gl(u,l,f,i,[0,g],U,K,F,R)}return{field:a,solve:c,speed:i}}function e1(e,n,t,r){const{field:o,solve:s,speed:i}=Qg(e);return{field:o,...dt(n,t,a=>r?Yg(a,n):s(a,n),r?18:Math.max(18,9*i))}}const Pc=e=>[1-e,e];function cn(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],Pc(n[2])]:n.map(Pc)}const Kt=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]),Jr=(e,n,t)=>e[0]*n+e[1]*t,Oc=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function kl(e,{player:n,action:t,base:r},o=1){const s=p=>o===1?p:p.map(d=>d*o);if(e.kind==="simplex"){const p=s(e.differences[t][r]);return d=>Oc(d[0],p)}if(e.kind==="prism"){const{difference:p,g:d}=e.gains;if(n===1){const y=s(d);return g=>Oc(g[0],y)}const m=o*p(t,r,0),h=o*p(t,r,1);return y=>Jr(y[1],m,h)}const[i,a,c,u]=s(e.binaryGains[n]);if(e.kind==="square")return p=>Jr(p[1-n],i,a);const[l,f]=[0,1,2].filter(p=>p!==n);return p=>Jr(p[l],Jr(p[f],i,a),Jr(p[f],c,u))}const nt=e=>Math.max(0,...e.map(Math.abs));function ra(e){const n=e.length,t=e.map((r,o)=>[...r,...we(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const a=t[i][r];t[i]=t[i].map((c,u)=>c-a*t[r][u])}}return t.map(r=>r.slice(n))}function vs(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:a,action:c})=>t[a][c]),s=e.axes.map(({player:a,action:c})=>{const u=t.slice();return u[a]=t[a].map((l,f)=>+(f===c)),e.gains(u)}),i=r.map((a,c)=>o.map((u,l)=>u*(s[l][c]-a)-(c===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function xl(e,{lo:n,hi:t}){const r=we(1<<n.length).map(c=>vs(e,n.map((u,l)=>c&1<<l?t[l]:u))),o=c=>{const u=r.map(c);return[Math.min(...u),Math.max(...u)]},s=n.map((c,u)=>o(l=>l.weights[u])),i=n.map((c,u)=>o(l=>l.gain[u])),a=i.map(([c,u],l)=>s.map(([f,p],d)=>{const[m,h]=o(g=>g.conditional[d][l]),y=l===d?e.lambda:0;return[Math.min(f*(m-u),p*(m-u))-y,Math.max(f*(h-c),p*(h-c))-y]}));return{gains:i,jac:a}}function _l(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function n1(e,n,t){const r=vs(e,n).jac,o=ra(r)?.map(f=>f.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(nt(e.low),nt(e.high),e.lambda),i=e.rate(n).map(f=>Math.abs(f)+s),a=2*nt(o.map(f=>bt(f,i)));if(!n.some((f,p)=>Math.abs(f-t[p])>a))return!1;const c={lo:n.map(f=>f-a),hi:n.map(f=>f+a)},l=_l(xl(e,c).jac,r).map(f=>f.reduce((p,d)=>p+d,0));return o.every(f=>bt(f,l)<.5)}function Ec(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(c=>c===0))return r;const i=ra(vs(e,r).jac);if(!i)return;const a=i.map(c=>bt(c,s));if(r=r.map((c,u)=>c-a[u]),nt(a)<2e-13*(1+nt(r))&&nt(e.rate(r))<=t)return r}}function zl(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(nt(n),nt(t),r);function a(p){if(!p.every(Number.isFinite)||nt(e.rate(p))>i){s=!0;return}const d=e.decode(p);o.some(m=>m.every((h,y)=>Math.abs(h-d[y])<1e-12))||o.push(d)}if(e.constant)return a(n.map(p=>p/r)),{points:o,incomplete:s};const c=n.map(()=>0);if(e.centered){a(c);const p=c.length===2&&e.axes[0].player!==e.axes[1].player;if(c.length===1||p){const[d,m]=e.vertices[e.vertices.length-1];if(p?d/r*(m/r)>4:d>2*r){const h=k=>p?m*Math.tanh(k/2)/r:k;let y=0,g=Math.min(746,Math.abs(d)/r);for(let k=0;k<80;k++){const S=(y+g)/2;d*Math.tanh(h(S)/2)>r*S?y=S:g=S}const b=p?[g,h(g)]:[g];a(b),a(b.map(k=>-k))}return{points:o,incomplete:s}}}const u=p=>(Math.abs(p)>746&&(s=!0),Math.max(-746,Math.min(746,p))),l=[{lo:n.map(p=>u(p/r)),hi:t.map(p=>u(p/r))}];let f=0;for(;f<l.length&&f<1800;){const{lo:p,hi:d}=l[f++],m=p.map((E,A)=>(E+d[A])/2),h=p.map((E,A)=>(d[A]-E)/2),y=xl(e,{lo:p,hi:d}),g=i/r;for(const[E,[A,N]]of y.gains.entries())p[E]=Math.max(p[E],A/r-g),d[E]=Math.min(d[E],N/r+g);if(p.some((E,A)=>E>d[A]))continue;const b=vs(e,m),k=ra(b.jac);if(k){const E=e.rate(m),A=m.map((R,j)=>R-bt(k[j],E)),N=_l(y.jac,b.jac),F=N.map(R=>bt(R,h)+i),U=N.map(R=>R.reduce((j,Z)=>j+Z,0));let K=!0;for(const[R,j]of k.entries()){const Z=j.map(Math.abs),ie=bt(Z,F);bt(Z,U)>=.95&&(K=!1),p[R]=Math.max(p[R],A[R]-ie),d[R]=Math.min(d[R],A[R]+ie)}if(p.some((R,j)=>R>d[j]))continue;if(K){const R=Ec(e,A,i);if(R&&R.every((j,Z)=>j>=p[Z]-1e-11&&j<=d[Z]+1e-11)){a(R);continue}}}const S=p.map((E,A)=>d[A]-E),z=Math.max(...S);if(z<1e-9&&nt(h)<1e-9){const E=Ec(e,m,i);E&&E.every((A,N)=>A>=p[N]-1e-9&&A<=d[N]+1e-9)&&a(E),s=!0;continue}if(z<nt(h)){l.push({lo:p,hi:d});continue}const x=S.indexOf(z),w=(p[x]+d[x])/2,_=d.slice(),P=p.slice();_[x]=P[x]=w,l.push({lo:p,hi:_},{lo:P,hi:d})}return{points:o,incomplete:s||f<l.length}}function oa(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function t1(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=bo(e.matrices[r]),a=c=>oa(n.map((u,l)=>l===r?[c]:u)).reduce((u,l)=>u+i[l.reduce((f,p)=>2*f+p,0)],0n);return a(o)===a(s)})}function r1(e,n,t,r){const o=t.flatMap(([g,...b],k)=>b.map(S=>({player:k,action:S,base:g}))),s=o.map(g=>kl(e,g)),i=g=>s.map(b=>b(g)),a=t.map((g,b)=>g.map(k=>we(n[b]).map(S=>+(k===S)))),c=oa(a).map(i),u=o.map((g,b)=>Math.min(...c.map(k=>k[b]))),l=o.map((g,b)=>Math.max(...c.map(k=>k[b]))),f=u.every((g,b)=>g===l[b]),p=g=>o.map(({player:b,action:k,base:S})=>Math.log(g[b][k])-Math.log(g[b][S]));function d(g){let b=0;return t.map((k,S)=>{const[z,x]=k;if(k.length===1)return a[S][0];const w=g[b++];if(k.length===2){const U=n[S]===2?[0,0]:[0,0,0];return U[z]=je(-w),U[x]=je(w),U}const _=g[b++],P=Math.max(0,w,_),E=Math.exp(-P),A=Math.exp(w-P),N=Math.exp(_-P),F=E+A+N;return[E/F,A/F,N/F]})}function m(g){const b=d(g),k=Kt(e,b);return e.kind==="prism"&&(k[1]=t[0].includes(2)?Math.min(k[1],1-k[0]):1-k[0]),k}function h(g){const b=d(g);return s.map((k,S)=>k(b)-r*g[S])}const y=!f&&t1(e,t,o);return{axes:o,vertices:c,low:u,high:l,constant:f,centered:y,lambda:r,gains:i,encode:p,shares:d,decode:m,rate:h}}function sa(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),f=r.get(l);if(f)return f;const p=r1(e,t,u,n);return r.set(l,p),p}const s=o(t.map(we)),i=u=>u.map(l=>we(l.length).filter(f=>l[f]>0)),a=new Map;function c(u){const l=a.get(u);if(l)return l;const f=zl(u);return f.points=f.points.filter(p=>o(i(cn(e,p)))===u?!0:(f.incomplete=!0,!1)),f.points.length||(f.incomplete=!0),a.set(u,f),f}return{sizes:t,full:s,on:o,support:i,restOn:c}}function o1(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=sa(e,n),a=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function c(){const m=t.map(y=>we(2**y-1).map(g=>we(y).filter(b=>g+1&1<<b))),h=oa(m).map(y=>i(o(y)));return{rest:h.flatMap(y=>y.points),restIncomplete:h.some(y=>y.incomplete)}}function u(m){const h=cn(e,m),y=o(s(h)),g=y.encode(h),b=y.gains(h).map((w,_)=>w-n*g[_]),k=t.map(w=>Array(w).fill(0));y.axes.forEach(({player:w,action:_},P)=>{k[w][_]=b[P]});const S=k.map((w,_)=>{const P=w.map(()=>0);for(let E=0;E<w.length;E++)for(let A=0;A<E;A++){const N=h[_][E]*h[_][A]*(w[E]-w[A]);P[E]+=N,P[A]-=N}return P}),z=Kt(e,S),x=b.every(w=>w===0)||z.every(w=>Math.abs(w)<=1e-12*a)&&i(y).points.some(w=>w.every((_,P)=>_===m[P]));return{model:y,u:g,fixed:x,velocity:z}}function l(m){const{velocity:h,fixed:y}=u(m);return y?m.map(()=>0):h}let f;function p(m,h){if(e.kind==="cube"&&m.axes.length===3)return vl(f??=bs(e),h);if(m.axes.length===2&&m.axes[0].player!==m.axes[1].player){const y=cn(e,h),[g,b]=m.axes.map(({player:z,action:x})=>y[z][x]),[,k,S]=m.vertices;if((g===1-b||b===1-g)&&k[0]===-k[1]&&S[0]===-S[1])return z=>[z[0],-z[0]]}if(e.kind==="simplex"&&m.axes.length===2){const{delta:y}=e;for(const[g,b,k]of[[0,1,2],[0,2,1],[1,2,0]])if(h[g]===h[b]&&y(g,b,k)===0n&&y(g,b,g)===-y(g,b,b))return S=>(S[b-1]=g===0?0:S[g-1],S)}return y=>y}function d(m,h,y=1/128){const{model:g,u:b,fixed:k}=u(m);if(k)return()=>m;if(g.constant)return z=>{if(z<=0)return m;const x=Math.min(h,z),w=Math.exp(-n*x),_=n*x<Number.EPSILON?x:-Math.expm1(-n*x)/n;return g.decode(b.map((P,E)=>w*P+_*g.low[E]))};const S=p(g,m);return fo(m,h,y,Math.max(a,4*n),S(b),ss(z=>S(g.rate(z))),g.decode)}return{field:l,solve:d,speed:a,stationary:c}}function s1(e,n,t,r,o){const s=o1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...dt(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Sl(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function Ml(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=bs(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=po(n,t);return r&&Sl(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([a])=>{const c=a.slice();return c[o]=c[s]=(a[o]+a[s])/2,c}}}}function Pl(e,n){const t=wl(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([a])=>{const c=a[r]+a[o],u=a.slice();return u[r]=s*c,u[o]=i*c,u}}function ia(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function wo(e,n=1,t=1){const r=e.corners.map(m=>cn(e,m));let o=0,s=0;const i=r[0].map((m,h)=>{const y=o;o+=m.length;const g=we(m.length).flatMap(b=>we(b).map(k=>{const S=kl(e,{player:h,base:k,action:b},t),z=Math.max(...r.map(x=>Math.abs(S(x))));return s=Math.max(s,z/n),{base:k,action:b,gain:S,scale:z}}));return{start:y,end:o,pairs:g}}),a=m=>i.map(({start:h,end:y})=>m.slice(h,y));function c(m,h){let y=!1;for(const[b,{pairs:k}]of i.entries())for(const{base:S,action:z,gain:x,scale:w}of k){if(!h[b][S]||!h[b][z])continue;const _=x(h);if(_!==0){if(Math.abs(_)>32*Number.EPSILON*w)return!1;y=!0}}if(!y)return!0;const g=e.supportTies();return g.points.some(b=>b.every((k,S)=>k===m[S]))||g.sets.some(b=>b.contains?.(m))}function u(m,h){const y=i.flatMap(({pairs:x},w)=>x.filter(({base:_,action:P})=>h(w,_)&&h(w,P)).map(_=>({..._,player:w})));if(y.length!==2)return;const[g,b]=y,k=r.filter(x=>x.every((w,_)=>h(_,w.indexOf(1)))),S=[[1,1],[1,-1]].filter(([,x])=>k.every(w=>w[g.player][g.action]===w[b.player][b.action]!==(x===1)||g.gain(w)===x*b.gain(w))),z=po(S,y.map(({player:x,action:w})=>m[x][w]));if(z)return x=>{const w=x[g.player],_=x[b.player];return _[b.base]=w[z[1]>0?g.base:g.action],_[b.action]=w[z[1]>0?g.action:g.base],x.flat()}}let l;function f(m,h){if(e.kind==="simplex")return Pl(e,m);if(e.kind==="cube"&&m.every(y=>y>0&&y<1)){const y=po(l??=bs(e),m);return y&&Sl(y)}return u(h,(y,g)=>h[y][g]>0)}function p(m){const h=Kt(e,m);return e.kind==="prism"&&(!m[0][2]||h[0]+h[1]>1)&&(h[0]<h[1]?h[1]=1-h[0]:h[0]=1-h[1]),h}function d(m,h,y,g,b,{maxStep:k=1/0,tolerance:S=2e-10,minScale:z=1e-300}={}){const x=ss(_=>b(a(_)));function w(_,P){const E=P/2;if(P>k)return w(w(_,E),E);const A=x(_,P),N=x(x(_,E),E);if(P>1e-13&&N.some((F,U)=>Math.abs(F-A[U])>S*Math.max(F,_[U],z))){const F=w(_,E);return w(F,E)}for(let F=0;F<N.length;F++){const U=N[F]+(N[F]-A[F])/15;U>0&&(N[F]=U)}for(const{start:F,end:U}of i){let K=0;for(let R=F;R<U;R++)K+=N[R];if(K!==1)for(let R=F;R<U;R++)N[R]/=K}return N}return yl(m,h,y,g,w,_=>p(a(_)))}return{pure:r,groups:i,speed:s,coordinates:p,integrate:d,faceAlignment:u,supportStationary:c,supportAlignment:f,split:a}}function Uo(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function i1([e,n,t],r,o,s){if(!t){const g=Uo(e,n,r);return[-g,g,0]}if(!n){const g=Uo(e,t,o);return[-g,0,g]}if(!e){const g=Uo(n,t,s);return[0,-g,g]}const[i,a,c]=ia(r,o,s),u=e*i,l=n*a,f=t*c,p=u+l+f,d=(g,b,k,S,z)=>g>0?b*(z/p)*-Math.expm1(-g):k*(S/p)*Math.expm1(g),m=d(r,e,n,u,l),h=d(o,e,t,u,f),y=d(s,n,t,l,f);return[-m-h,m-y,h+y]}function a1(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=wo(e,n);function a(l){return t.map(({pairs:f},p)=>{const[d,m,h]=f,y=d.gain(l)/n;if(m)return i1(l[p],y,m.gain(l)/n,h.gain(l)/n);const g=Uo(l[p][0],l[p][1],y);return[-g,g]})}function c(l){const f=cn(e,l);return i(l,f)?l.map(()=>0):Kt(e,a(f)).map(p=>p===0?0:p)}function u(l,f,p=1/64){const d=cn(e,l);if(i(l,d))return()=>l;const m=s(l,d)??(h=>h.flat());return o(l,f,p,m(d),h=>m(a(h)))}return{field:c,solve:u,speed:r}}function c1(e,n,t,r){const{field:o,solve:s,speed:i}=a1(e,n);return{field:o,...dt(t,r,a=>s(a,t),Math.max(18,9*i))}}function jo(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function u1(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=wo(e,n),{full:i,restOn:a}=sa(e,n);function c(){const{points:m,incomplete:h}=a(i),y=m.filter(g=>!g.includes(1));return{rest:y,restIncomplete:h||y.length!==m.length}}function u(m){return t.map(({pairs:h},y)=>{const[g,b,k]=m[y],[S,z,x]=h,w=S.gain(m)/n;if(!z){const j=Math.exp(Math.min(0,-w)),Z=Math.exp(Math.min(0,w)),ie=jo(g,b,j,Z,w)/(j+Z);return[-ie,ie]}const _=z.gain(m)/n,P=x.gain(m)/n,[E,A,N]=ia(w,_,P),F=E+A+N,U=jo(g,b,E,A,w)/F,K=jo(g,k,E,N,_)/F,R=jo(b,k,A,N,P)/F;return[-U-K,U-R,K+R]})}function l(m){const h=Kt(e,u(cn(e,m))).map(y=>y===0?0:y);return h.every(y=>y===0)?h:h.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&c().rest.some(y=>y.every((g,b)=>g===m[b]))?m.map(()=>0):h}const f=Ml(e),p=i.constant?i.shares(i.low.map(m=>m/n)):void 0;function d(m,h,y=1/64){if(l(m).every(k=>k===0))return()=>m;const g=cn(e,m);if(p)return k=>{if(k<=0)return m;const S=Math.min(h,k),z=Math.exp(-S),x=-Math.expm1(-S);return o(g.map((w,_)=>w.map((P,E)=>z*P+x*p[_][E])))};const b=f(m)??(k=>k.flat());return r(m,h,y,b(g),k=>b(u(k)))}return{field:l,solve:d,speed:p?0:s,stationary:c}}function l1(e,n,t,r,o){const s=u1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...dt(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Ol(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,faceAlignment:a,coordinates:c}=wo(e),u=Ml(e),l=y=>o.map(({pairs:g},b)=>n(y[b],g,y));function f(y){const g=cn(e,y),b=Kt(e,l(g));if(b.every(k=>k===0))return b;if(b.every(k=>Math.abs(k)<=32*Number.EPSILON*i)&&(e.ne.some(k=>k.every((S,z)=>S===y[z]))||e.sets.some(k=>k.contains?.(y)))){for(const[k,{pairs:S}]of o.entries())for(const{base:z,action:x,gain:w,scale:_}of S){const P=w(g);if(g[k][P>0?z:x]>0&&Math.abs(P)>32*Number.EPSILON*_)return b}return y.map(()=>0)}return b}function p(y){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[g,{pairs:b}]of o.entries())for(const[k,S]of y[g].entries()){if(S)continue;if(b.every(({base:x,action:w,gain:_})=>k===w?r.every(P=>_(P)<=0):k===x?r.every(P=>_(P)>=0):!0)){const x=a(y,(w,_)=>w!==g||_!==k);if(x)return x}}}const m=o.every(({pairs:y})=>y.every(({gain:g})=>r.every(b=>g(b)===g(r[0]))))&&o.map(({pairs:y,start:g,end:b})=>{const k=b-g,S=we(k).map(()=>Array(k).fill(0));for(const{base:x,action:w,gain:_}of y)S[x][w]=_(r[0]),S[w][x]=-S[x][w];const z=we(k).sort((x,w)=>S[w][x]);return(x,w)=>{const _=t(x,w,z,S),P=Pr(_);return P===1?_:_.map(E=>E/P)}});function h(y,g,b=1/64){if(f(y).every(z=>z===0))return()=>y;const k=cn(e,y);if(m)return z=>z<=0?y:c(m.map((x,w)=>x(k[w],Math.min(z,g))));const S=u(y)??p(k)??(z=>z.flat());return s(y,g,b,S(k),z=>S(l(z)),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:f,solve:h,speed:i}}const f1=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const a=i(t),c=(a>0?e[o]:e[s])*a;r[o]-=c,r[s]+=c}return r},p1=(e,n,[t,r,o],s)=>{const i=s[t][r],a=e.slice();if(e.length===2)a[t]=e[t]*Math.exp(-i*n),a[r]-=e[t]*Math.expm1(-i*n);else{const c=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);a[t]=e[t]*Math.exp(-(2*i+c)*n),a[r]=(e[r]+u)*Math.exp(-c*n),a[o]+=u-(e[t]+e[r]-u)*Math.expm1(-c*n)}return a};function d1(e){return Ol(e,f1,p1)}function m1(e,n,t){const{field:r,solve:o,speed:s}=d1(e);return{field:r,...dt(n,t,i=>o(i,n),Math.max(18,9*s))}}const h1=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],a=s*i*i;return a?[-a,a]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:a}of n){const c=a(t);r[s]-=e[i]*c,r[i]+=e[s]*c}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const a=e[s]*r[i]-e[i]*r[s];o[s]-=a,o[i]+=a}return o},g1=(e,n,[t,r,o],s)=>{const i=e.slice(),a=s[t][r];if(e.length===2)return i[r]+=n*a*e[t],i;const c=s[r][o],u=a*e[t]-c*e[o],l=s[t][o]*e[t]+c*e[r];if(u<=0)return i[o]+=n*l,i;const f=c?Math.atan2(u,l)/c:1/0,p=Math.min(n,f),d=c?Math.sin(c*p)/c:p,m=c?2*Math.sin(c*p/2)**2/c:0;return i[r]+=u*d-l*m,i[o]+=l*d+u*m,n>f&&(i[o]+=(n-f)*c*Pr(i)),i};function y1(e){return Ol(e,h1,g1)}function b1(e,n,t){const{field:r,solve:o,speed:s}=y1(e);return{field:r,...dt(n,t,i=>o(i,n),Math.max(18,9*s))}}function v1(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const a of t){let c=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];c+=u*l}s+=a*c}return s}function w1(e,n){const t=n.map(i=>we(i.length).filter(a=>i[a]>0)),r=we(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?bl:[[1,1],[1,-1]];for(const i of s){if(!po([i],o))continue;const a=t.map(f=>f.slice());for(const[f,p]of r.entries())i[f]<0&&a[p].reverse();const c=r.filter((f,p)=>i[p]);if(!k1(e,a,c))continue;const[u,...l]=c;return f=>{for(const p of l){const[d,m]=a[p];f[p][d]=f[u][a[u][0]],f[p][m]=f[u][a[u][1]]}return f.flat()}}}function k1(e,n,t){const r=e.matrices.map(bo),o=we(e.corners.length).map(pt(e.kind).actions),s=n.some((i,a)=>i.length===2&&!t.includes(a));for(const i of[0n,1n,2n,3n,4n])for(const a of s?[0n,2n,4n]:[0n]){const c=t.map(f=>{const p=[0n,0n];for(const[d,m]of o.entries()){const h=n[f].indexOf(m[f]);if(h<0)continue;let y=r[f][d];for(let g=0;g<m.length;g++){if(g===f)continue;const b=t.includes(g)?i:a;m[g]===n[g][0]?y*=n[g].length===1?4n:4n-b:m[g]===n[g][1]?y*=b:y=0n}p[h]+=y}return p}),[u,l]=c[0];if(c.some(([f,p])=>u*p!==l*f))return!1}return!0}function x1(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(f=>f.map(p=>p*t)),{groups:o,integrate:s,supportStationary:i}=wo(e,1,t),a=Math.max(...e.matrices.map(f=>Math.max(...f)/Math.min(...f)-1));function c(f){return o.map(({pairs:p},d)=>{const m=f[d],h=m.map(()=>0),y=v1(r[d],f);for(const{base:g,action:b,gain:k}of p){if(!m[g]||!m[b])continue;const S=k(f),z=S>0?m[g]*(m[b]*S/y):m[b]*(m[g]*S/y);h[g]-=z,h[b]+=z}return h})}function u(f){const p=cn(e,f);return i(f,p)?f.map(()=>0):Kt(e,c(p))}function l(f,p,d=1/64){const m=cn(e,f);if(i(f,m))return()=>f;const y=(e.kind==="simplex"?Pl(e,f):w1(e,m))??(g=>g.flat());return s(f,p,d,y(m),g=>y(c(g)),{tolerance:2e-11})}return{field:u,solve:l,speed:a}}function _1(e,n,t){const{field:r,solve:o,speed:s}=x1(e);return{field:r,...dt(n,t,i=>o(i,n),Math.max(18,9*s))}}function z1(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,a)=>{const c=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-c+i:i-c+o);return a&&(o=c,s=u),r+t*(c+u)}}function S1(e,n){return El(e,n,"ftrl")}function El(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:a,coordinates:c,supportStationary:u,supportAlignment:l,split:f}=wo(e);function p(h){const y=cn(e,h);if(u(h,y))return h.map(()=>0);const g=a.map(({pairs:b},k)=>{const S=y[k],z=S.map(()=>0);for(const{base:x,action:w,gain:_}of b){const P=S[x]*S[w]*_(y);z[x]-=P,z[w]+=P}return z});return Kt(e,g)}function d(h){const y=cn(e,h);if(!r&&u(h,y))return Array(t+1).fill(h);const g=r?void 0:l(h,y),b=Zc(o),k=a.map(({pairs:w},_)=>{const P=y[_],E=w.filter(({base:N,action:F})=>P[N]>0&&P[F]>0),A=E.map(({base:N,action:F})=>z1(P[N],P[F],n));return(N,F,U)=>{const K=U&&r?P.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!E.length)return P;let R=!1;const j=E.map(({base:Q,action:_e,gain:Ge},Le)=>{const tn=Ge(F)+(K?K[_e]-K[Q]:0);return tn!==0&&(R=!0),A[Le](tn,U)});if(!R)return g?N.slice():N;if(E.length===1){const{base:Q,action:_e}=E[0],Ge=P.map(()=>0);return Ge[Q]=je(-j[0]),Ge[_e]=je(j[0]),Ge}const Z=ia(j[0],j[1],j[2]),ie=Pr(Z);return Z.map(Q=>Q/ie)}}),S=[h];let z=g?f(g(y)):y;function x(w,_){const P=k.map((E,A)=>E(z[A],w,_));return g?f(g(P)):P}for(let w=0;w<t;w++){const _=s==="prox"?x(z,!1):z;z=x(_,!0);const P=c(z);if(w===0&&!r&&i&&P.every((E,A)=>Math.abs(E-h[A])<1e-9)&&i(h))return Array(t+1).fill(h);S.push(P)}return S}const m=h=>h;return{field:p,sample:d,line:m,portrait:m}}function M1(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(a=>t||a.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function P1(e,n,t){const r=i=>i.map((a,c)=>n[c]-t*a),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((a,c)=>a-i[c]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function Il(e,n,t){const r=cn(e,t).flat();return cn(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function O1(e,n){const t=e.supportTies(),{on:r,support:o}=sa(e,1),s=l=>r(o(cn(e,l))),i=l=>M1(l,n,e.kind==="simplex"),a=[];let c=!1;function u(l){const f=s(l);if(i(f))return;const p=f.encode(cn(e,l)),d=P1(f,p,n),{points:m,incomplete:h}=zl(d);(h||!m.length)&&(c=!0);for(const y of m){if(s(y)!==f){c=!0;continue}const g=cn(e,y),b=f.encode(g);if(b.every((S,z)=>Math.abs(S-p[z])<1e-11))continue;const k=f.gains(g).map((S,z)=>b[z]+n*S);if(!n1(d,b,p)||!k.every((S,z)=>Math.abs(S-p[z])<=1e-10)||!f.gains(f.shares(k)).every(S=>Math.abs(n*S)<=1e-10)){c=!0;continue}a.some(S=>Il(e,y,S))||a.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const f=s(l.at(.5,.5));i(f)||(c=!0);for(const p of l.points)s(p)!==f&&u(p)}return{extra:a,rest:[...t.points,...a],restSets:t.sets,restIncomplete:c}}function E1(e,n){let t;const r=()=>t??=O1(e,n.step),o=c=>r().extra.some(u=>Il(e,c,u)),{rest:s,restSets:i,restIncomplete:a}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:a,...El(e,n,"prox",o)}}function I1(e,n){if(!e.rest)return{rest:[],restSets:[]};if(e.method==="flow"&&(e.flow==="smith"||e.flow==="bnn"))return{rest:n.ne,restSets:n.sets};const{points:r,sets:o}=n.supportTies();return{rest:r,restSets:o}}const $1=(e,n)=>{if(e.engine===Ui)return l1(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===Ri)return s1(n,e.lambda,e.horizon,e.resolution,e.rest);const t=e.method==="flow"&&e.flow==="custom"?"Custom expressions are saved as text only. Dynamics are unavailable.":e.method==="flow"&&e.flow==="may"&&e.engine!==Qo?"Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.":e.engine===uo?"Dynamics are unavailable.":"",r=a=>a;if(t)return{diagnostic:t,field:()=>[],sample:()=>[],line:r,portrait:r,rest:[],restSets:[]};if(e.engine===Ji)return E1(n,e);const o=I1(e,n);if(e.engine===Bi)return{diagnostic:t,...o,...S1(n,e)};if(e.engine===Qo)return{diagnostic:t,...o,..._1(n,e.horizon,e.resolution)};if(e.engine===Gi)return{diagnostic:t,...o,...b1(n,e.horizon,e.resolution)};if(e.engine===qi)return{diagnostic:t,...o,...m1(n,e.horizon,e.resolution)};if(e.engine===Di)return{diagnostic:t,...o,...c1(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...o,...Wg(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...o,...Jg(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...o,...e1(n.gains,e.horizon,e.resolution,e.engine===Li)};const{low:s,high:i}=n;return{diagnostic:t,...o,field:([a,c])=>[a*(1-a)*Rn(c,s[0],i[0]),c*(1-c)*Rn(a,s[1],i[1])],...Gg(e.horizon,e.resolution,s,i,e.engine===Ci)}};function N1(){let e="",n="",t,r;return o=>{const{game:s,method:i,flow:a,expr:c,lambda:u,temp:l,horizon:f,resolution:p,rule:d,step:m,iterations:h,noise:y,randomSeed:g,rest:b}=o,k=JSON.stringify([s.kind,s.payoffs]);e!==k&&(t=Ug(s),e=k,n="");const S={engine:Vi(s,o),method:i,flow:a,expr:c,lambda:u,temp:l,horizon:f,resolution:p,rule:d,step:m,iterations:h,noise:y,randomSeed:g,rest:b},z=JSON.stringify([S,o.orbits,o.starts]);if(n!==z){const w=$1(S,t),_=o.orbits&&!w.diagnostic;r={...w,...t,active:_,seeds:o.starts,paths:_?o.starts.map(w.sample):[],track:[],at:""},n=z}const x=o.p.join(",");return r.at!==x&&(r={...r,at:x,track:r.active?r.sample(o.p):[o.p]}),r}}const T1=tg()??Wu(),v={...T1,...rg(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:wt,discrete:De,end:kt,history:zt,currentRule:A1,ink:aa,atTime:j1}=yo(v),$l=N1();let Y=$l(v);function Nl(){Y=$l(v)}const Qe=()=>v.game.kind,Tl=()=>Qe()==="square",_r=()=>Qe()==="prism",vn=()=>Qe()==="simplex",mo=()=>Tl()||vn(),wn=()=>xt[Qe()][2],Al=()=>v.game.payoffs,F1=()=>Al().length,Vr=e=>"("+e.map(n=>fe(n,v.precision)).join(", ")+")",Z1=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[v.mode],ca=()=>v.mode==="experiment"?"Animation":v[v.mode];let Ic=0;function hn(){clearTimeout(Ic),Ic=window.setTimeout(()=>rl(v),120)}window.addEventListener("pagehide",()=>rl(v));function jl(e){const[n,t]=e.split(".");if(t===void 0)return[v,n];if(n==="style")return[v.styles[v.layer],t];if(n==="p"||n==="axes"||n==="expr")return[v[n],t];throw new Error("Unknown control "+e)}function Nn(e){const[n,t]=jl(e);return Reflect.get(n,t)}function Mr(e,n){const[t,r]=jl(e);e==="group"&&v.group==="custom"&&(v.customList=v.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&v.group==="custom"&&(v.starts=v.customList??[v.p.slice()]),v.group==="interior"&&(v.dz=Math.min(v.dz,.49)),v.starts=ns(v),v.highlight=0)}function Gt(e){e.style.setProperty("--amount",ci(ze((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function C1({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,k,S=e){return Ce("gs-segs",Object.entries(k).map(([z,x])=>sn(Ze(x,()=>S(b,typeof Nn(b)=="number"?+z:z),""),String(Nn(b))===z)))}function a(b,k,S){const z=sn(Ze(b,S,"gs-switch"),k);return z.append(B("i")),z}function c(b,k,S=e){return a(k,!!Nn(b),()=>S(b,!Nn(b)))}function u(b,k=Tr(b)){return a(k,wt(b),()=>n(b))}const l=(b,k)=>b?B("label","ga-field",B("span","ga-label",b),k):k;function f(b,k,S,z=e,x=""){const w=B("select","cursor-interaction");w.dataset.key=b,We(w,k||x);for(const[_,P]of Object.entries(S)){const E=B("option","",P);E.value=_,w.append(E)}return w.value=String(Nn(b)),w.onchange=()=>z(b,typeof Nn(b)=="number"?+w.value:w.value),l(k,B("span","ga-select",w,Dt("chevron")))}function p(b,k,S,z,x,w,_="any"){const P=B("input");return P.type=S,P.value=String(k),We(P,b),S==="number"?(P.min=String(x),P.max=String(w),P.step=String(_),P.required=!0):P.maxLength=80,P.onchange=()=>{if(S==="number"&&!P.checkValidity()){P.reportValidity(),P.value=String(k);return}S==="number"&&z(P.valueAsNumber)},P}function d(b,k,S,z,x="any",w=e){const _=p(k,Nn(b),"number",P=>w(b,P),S,z,x);return _.dataset.key=b,_.onchange=()=>{if(!_.checkValidity()){tt(k+" must be between "+S+" and "+z+(x===1?" in whole numbers.":".")),_.value=String(Nn(b));return}const P=_.valueAsNumber,E=()=>as.contains(document.activeElement)?document.activeElement:null;P!==Nn(b)&&(w===e&&!["height","width"].includes(b)?(Mr(b,P),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),hn(),tt(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const A=E(),N=A?.dataset.key;A?.tagName!=="BUTTON"&&_.isConnected&&(s(),N&&He('[data-key="'+N+'"]')?.focus({preventScroll:!0}))})):w(b,P))},l(k,_)}function m(b,k,S="",z){const x=p(k,Nn(b),"text",()=>{});return x.placeholder=S,x.dataset.key=b,x.oninput=()=>{Mr(b,x.value),z?z():t(),hn()},l(k,x)}function h(b,k,S,z,x,w){const _=We(B("input"),k);return _.type="range",_.min=String(S),_.max=String(z),_.step=String(x),_.value=String(Nn(b)),Gt(_),_.dataset.key=b,_.oninput=()=>{Gt(_),w(_.valueAsNumber)},_}function y(b,k,S,z,x=1,w="",_){const P=B("output","",Nn(b)+w);P.dataset.read=b;const E=h(b,k,S,z,x,A=>{Mr(b,A),P.textContent=A+w,_?_():t(),hn()});return B("label","ga-setting",Se(B("span","ga-label",k),P),E)}function g(b,k=Tr(b)){return sn(Ze("",()=>n(b),"gs-action gs-plain",wt(b)?"eye":"off",(wt(b)?"Hide ":"Show ")+k.toLowerCase()),wt(b))}return{segments:i,toggle:c,layerToggle:u,label:l,dropdown:f,input:p,num:d,textField:m,range:h,slide:y,eye:g}}const Xr=e=>Object.fromEntries(e.map(n=>[n,n]));function Fl(e){const n=B("i","ga-marker");return n.dataset.marker=v.styles[e].marker,n.style.color=aa(e),n}function Tr(e){return De()&&e==="field"?"Replicator drift":De()&&e==="rest"?"Fixed points":go[e][0]}function Zl(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function L1(e,n,t=!1){if(n.diagnostic)return n.diagnostic;const{history:r,discrete:o,show:s}=yo(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.active&&n.drawingLimited){const a=c=>n.drawingLimitedFor?.(c,r()||t)??!0;(s("trace")&&a(n.track)||!r()&&s("orbits")&&n.paths.some(a))&&i.push("Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function R1(e,n){const{discrete:t}=yo(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash equilibria are included. "+n.diagnostic:n.restIncomplete?Zl(t()):t()?"Includes Nash equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria and rest points of the selected dynamics.":"Nash equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function qo(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function D1(){return Y.binaryGains.map((e,n)=>{const t=wn().filter((a,c)=>n!==c),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return qo([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function U1(){const e=Ce("ga-eq"),n=De()?v.rule:v.flow;function t(a,c=!1){const u=Ce("ga-block"+(c?" ga-subblock":""));for(const[l,f]of a)u.append(fi(B("i"),l+" ="),fi(B("span","ga-math"),f));e.append(u)}const r=a=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[a];function o(a,c,u){const l=a+"(1 − "+a+")",f="ℓ("+a+")";switch(n){case"rep":return l+" "+c;case"may":return l+" "+c+" / "+u;case"entropy":return l+" ["+c+" − λ "+f+"]";case"imit":return"σ("+f+" + "+c+"/T) − "+a;case"logit":return"σ("+c+"/T) − "+a;case"smith":return"(1 − "+a+") ["+c+"]₊ − "+a+" [−"+c+"]₊";case"bnn":return"(1 − "+a+")² ["+c+"]₊ − "+a+"² [−"+c+"]₊";case"ftrl":return f+" + η "+c;case"prox":return f+" + η "+c+"^+";default:return""}}function s(a,c,u){return[De()?"ℓ("+a+"⁺)":r(a),o(a,c,"ū"+["₁","₂","₃"][u])]}if(!_r()&&!vn()){const a=D1(),c=wn().map(u=>"Δv_"+u);t(wn().map((u,l)=>s(u,c[l],l))),t(a.map((u,l)=>[c[l],u]),!0)}else{const[a]=Y.matrices,c=vn()?we(3).map(m=>qo(wn().map((h,y)=>[a[3*m+y],h]))):we(3).map(m=>qo([[a[2*m+1]-a[2*m],"y"],[a[2*m],""]])),u=vn()?wn():["p","q","(1 − p − q)"],l=["₁","₂","₃"],f=u.map((m,h)=>m+"u"+l[h]).join(" + "),p=wn().slice(0,vn()?3:2).map((m,h)=>{const y=l[h],g=De()?m+"⁺":r(m);switch(n){case"rep":case"may":return[g,m+" (u"+y+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[g,m+" (v"+y+" − v̄)"];case"bnn":return[g,"g"+y+" − "+m+" Σⱼ gⱼ"];case"smith":return[g,"Σⱼ (mⱼ g"+y+"ⱼ − "+m+" gⱼ"+y+")"];default:return[g,"w"+y+" / Σⱼ wⱼ"+(De()?"":" − "+m)]}});_r()&&p.push(s("y","Δv_y",1)),t(p);const d=l.map((m,h)=>["u"+m,c[h]]);if(["rep","may","bnn"].includes(n)&&d.push(["ū",f]),n==="entropy"&&d.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",f.replaceAll("u","v")]),(n==="imit"||n==="logit")&&d.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&d.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&d.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),De()&&d.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),Y.kind==="prism"){const[m,h,y]=Y.gains.g;d.push(["Δv_y",qo([[m-y,"p"],[h-y,"q"],[y,""]])])}t(d,!0),(["entropy","imit","smith"].includes(n)||De())&&e.append(Ee(vn()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const i=v.game.coordinates.split(",");return e.append(Ee(wn().map((a,c)=>a+" = Pr("+i[c][0].toUpperCase()+i[c].slice(1)+")").join("  ·  "))),(!vn()&&["entropy","imit"].includes(n)||De()&&!vn())&&e.append(Ee("ℓ(t) = log(t / (1 − t))")),n==="entropy"&&e.append(Ee("Setting λ to 0 recovers the replicator dynamics.")),!vn()&&["logit","imit"].includes(n)&&e.append(Ee("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(Ee("[a]₊ = max(a, 0)")),e}function q1(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:a,num:c,textField:u,toggle:l,layerToggle:f}=e,{open:p,toTab:d,toggleFly:m,change:h,update:y,inspector:g,resetTime:b,repaint:k}=n;let S=Qe(),z=[],x="",w=null,_={adjT:6};const P=()=>w?.kind??Qe();let E=0,A=0;const N=()=>v.game.preset??v.game,F=new Map;function U(T=!1){T?F.clear():F.set(N(),{game:v.game,heading:v.heading,axes:v.axes,expr:v.expr,p:v.p,file:v.file}),w=null,E=0,z=[],v.customList=void 0}function K(T){if(w=null,T==="games")S=Qe();else{if(T==="new"){const L="Untitled "+xt[S][0],H=new Set([v.game.name,...Array.from(F.values(),J=>J.game.name)]);let C=L;for(let J=2;H.has(C);J++)C=L+" ("+J+")";w=U0(S,C)}x=(w??v.game).name,z=structuredClone((w??v.game).payoffs),A=w?0:E,_={adjT:v.game.kind==="cube"?v.game.adjT??6:6}}}const R=(T=Qe())=>({R:T==="square"||T==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:T==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function j(T){const L=v.mode;Z(T),d(L==="explore"?"Game":ca())}function Z(T){if(T===N())return;b(),U();const L=F.get(T);v.horizon===oi(v.game.preset)&&(v.horizon=oi(typeof T=="string"?T:T.preset)),v.game=L?.game??(typeof T=="string"?ii(T):T),v.file=L?.file??Sr(v.game.name),v.axes=L?.axes??[...wn()],v.heading=L?.heading??"",v.expr=L?.expr??wn().map(()=>""),v.p=L?.p??(typeof T=="string"?et[T].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[T.kind]),Object.assign(v,{group:"sample",highlight:0,...Zi(Qe()),eqIndex:60,view:"phase"}),v.starts=ns(v)}function ie(){const T=Ce("ga-games");for(const[C,[J,se,,pe]]of Object.entries(xt)){const $e=ke(null,"svg",{viewBox:C==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});ke($e,"path",{d:pe,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const Xe=Ze("",()=>{S=C,g()},"");Xe.append($e,B("span","",J)),be(Xe,"data-tooltip",se),T.append(sn(Xe,S===C))}ne(Pe("Game type"),T,ft("New game",()=>p("new"),"edit"));const L=new Set;for(const{game:C}of F.values())!C.preset&&C.kind===S&&L.add(C);if(!v.game.preset&&Qe()===S&&L.add(v.game),L.size){const C=Ce("ga-list");for(const J of L){const se=Ze(J.name,()=>j(J),"");se.append(Dt(J===v.game?"check":"caret")),C.append(sn(se,J===v.game))}ne(Pe("Your games"),C,Ee("Save each game to reopen it in another session."))}const H=Ce("ga-list");for(const C of Object.keys(et))if(et[C].shape===S){const J=et[C],se=C===v.game.preset?v.game:F.get(C)?.game,pe=Ze((se?.name??J.name)+(se&&$r(se)?" · edited":""),()=>j(C),"");pe.append(Dt(C===v.game.preset?"check":"caret")),H.append(sn(pe,C===v.game.preset))}ne(Se(Pe("Examples"),Ee(xt[S][1])),H),S===Qe()&&ne(Ze("Edit current game",()=>p("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function Q(T){return(T<0?"−":T>0?"+":"")+Math.abs(T)}function _e(T,L){L?A=T:E=T,Ts(".ga-faces button").forEach((H,C)=>sn(H,C===T));for(const H of Ts(".ga-matrices table"))H.inert=Number(H.dataset.face)!==T}function Ge(T=!1){if((T?P():Qe())!=="cube")return null;const L=We(Ce("gs-segs ga-faces"),"Player 3 action");return be(L,"role","group"),R("cube").T.forEach((H,C)=>{L.append(sn(Ze(H,()=>_e(C,T),""),C===(T?A:E)))}),L}function Le(T=-1,L=0){const H=T>=0,C=H?P():Qe(),J=C==="cube",se=H?z:Al(),{payoffIndex:pe}=pt(C),{R:$e,C:Xe,T:fn}=R(C),It=J?fn[L]:"",Sn=H?"Player "+(T+1)+" payoffs":"Payoffs",In=We(B("table","gs-pay"+(H?" ga-editgrid":"")),Sn+(J?" · "+It:""));J&&(In.dataset.face=String(L),In.inert=L!==(H?A:E));const de=B("th");be(de,"aria-hidden",!0);const Kn=($n,Ht)=>{const Wn=B("th","",$n);return Wn.scope=Ht,Wn},Un=B("tbody");In.append(B("thead","",B("tr","",de,Xe.map($n=>Kn($n,"col")))),Un);for(let $n=0;$n<$e.length;$n++){const Ht=B("tr","",Kn($e[$n],"row"));for(let Wn=0;Wn<Xe.length;Wn++){const Hn=pe($n,Wn,L),An=B("td");if(H){const yn="Player "+(T+1)+", "+$e[$n]+", "+Xe[Wn]+(J?", "+It:""),pn=t(yn,se[T][Hn],"number",()=>{},-999,999);pn.onchange=null,pn.oninput=()=>{z[T][Hn]=pn.checkValidity()?pn.valueAsNumber:NaN},An.append(pn)}else if(vn())An.append(Q(se[0][Hn]));else if(J)An.className="ga-triple",An.append("("),se.forEach((yn,pn)=>{pn&&An.append(", "),An.append(B("span","",String(yn[Hn]).replace("-","−")))}),An.append(")");else{const yn=Q(se[0][Hn]),pn=Q(se[1][Hn]);An.append(B("b","",yn),", ",B("em","",pn)),yn.length+pn.length>8&&(An.style.fontSize=".86em")}Ht.append(An)}Un.append(Ht)}return In}function tn(T=-1){return(T>=0?P():Qe())!=="cube"?Le(T):Ce("ga-matrices",Le(T,0),Le(T,1))}function En(){if(w||v.game.preset!=="adjacent")return;const T=s("t",t("Parameter t",_.adjT,"number",H=>{_.adjT=H},-100,100)),L=Ze("Fill from parameter",()=>{z=structuredClone(et.adjacent.a),z[2][6]=_.adjT,g()},"ga-soft","matrix");ne(Pe("Game parameter"),dn(T,L))}function Ye(T){const L=B("i","ga-player");return L.dataset.player=String(T+1),be(L,"aria-hidden",!0),L}function ln(){const T=t("Game name",x,"text",()=>{});T.required=!0,T.oninput=()=>{x=T.value},ne(s("Game name",T),Ge(!0)),En();for(let L=0;L<z.length;L++){const H=Pe(z.length===1?"Payoff matrix":"Player "+(L+1)+" payoffs");z.length!==1&&H.prepend(Ye(L)),ne(H,tn(L))}ne(dn(Ze(w?"Zero payoffs":v.game.preset?"Preset":"Revert",()=>{const L=w??(v.game.preset?ii(v.game.preset):v.game);z=structuredClone(L.payoffs),w||(x=L.name),_={adjT:6},g()}),Ze("Randomize",()=>{z=z.map(L=>L.map(()=>Math.floor(Math.random()*9)-4)),g()},"ga-soft","dice")),dn(Ze("Cancel",()=>p(w?"new":"edit")),ft(w?"Create game":"Apply",Bn)),Ee("Save applies these edits and downloads the experiment as JSON."))}function Bn(){const T=x.trim()||w?.name||"";if(!Gu.safeParse(T).success)return tt("Enter a game name of 1–80 characters."),!1;if(z.flat().some(J=>!Number.isFinite(J))){tt("Complete every payoff field with a number between −999 and 999.");const J=He(".ga-editgrid input:invalid"),se=J?.closest("table");return se?.inert&&_e(Number(se.dataset.face),!0),J?.focus(),!1}const L=!!w,H=structuredClone(z),C=L||JSON.stringify(v.game.payoffs)!==JSON.stringify(H);return w&&Z(w),E=A,(L||T!==v.game.name&&[Sr(v.game.name),"gameseer",v.game.name,""].includes(v.file))&&(v.file=Sr(T)),v.game.name=T,v.game.payoffs=H,v.game.kind==="cube"&&v.game.preset==="adjacent"&&(v.game.adjT=_.adjT),C&&(v.group==="sample"&&(v.starts=ns(v)),b()),d("Game"),!0}function gn(T){b(),v.p=T.slice(),Et(),k(),hn()}function Et(){for(const H of Ts("[data-coordinate]")){const C=Number(H.dataset.coordinate),J=v.p[C];H!==document.activeElement&&H.valueAsNumber!==J&&(H.value=H.type==="number"?fe(J,5).toFixed(Math.max(2,String(fe(J,5)).split(".")[1]?.length||0)):String(J)),H.type==="range"&&Gt(H)}const T=He("[data-third]");T&&(T.textContent=String(fe(1-v.p[0]-v.p[1],4)));const L=He("[data-live-result]");L&&(L.textContent=Vr(v.p))}function fr(T=!1){const L=Ce("gs-sliders"),H=Pe("Initial point");H.prepend(B("i","gs-point")),wn().forEach((pe,$e)=>{const Xe=B("span","",pe,B("sub","","0")),fn=In=>{const de=v.p.slice();if(de[$e]=In,_r()&&$e<2&&de[0]+de[1]>1&&(de[1-$e]=1-In),vn()){const Kn=($e+1)%3,Un=($e+2)%3,$n=de[Kn]+de[Un];de[Kn]=ze(fe((1-In)*($n>0?de[Kn]/$n:.5),6),0,1-In),de[Un]=Math.max(0,1-In-de[Kn])}gn(de)},It=a("p."+$e,"Initial "+pe,0,1,.001,fn),Sn=t("Initial "+pe+" value",v.p[$e].toFixed(2),"number",fn,0,1);Sn.oninput=()=>{Sn.checkValidity()&&fn(Sn.valueAsNumber)},Sn.onblur=()=>{Sn.value=String(fe(v.p[$e],5))},Sn.onchange=()=>{Sn.checkValidity()||(Sn.value=String(v.p[$e]))},It.dataset.coordinate=String($e),Sn.dataset.coordinate=String($e),L.append(Ce("gs-start",Xe,It,Sn))});const C=B("output");C.dataset.third="";const J=_r()?Ee(["Pr("+R().R[2]+") = 1 − p",B("sub","","0")," − q",B("sub","","0")," = ",C]):null,se=Se(H,T?We(en("Settings",()=>d("Points"),"settings"),"Settings for initial points"):en("Random",()=>{const pe=wn().map(()=>fe(Math.random(),2));_r()&&pe[0]+pe[1]>1&&(pe[0]=fe(1-pe[0],2),pe[1]=fe(1-pe[1],2)),gn(vn()?pt(Qe()).safe(pe):pe)},"dice"));ne(se,L,J),Et()}const ht=()=>v.flow==="may"?Fi:ju;function pr(){const T=vn()?null:Ce("ga-players",we(F1()).map(J=>B("span","",Ye(J),"Player "+(J+1))));ne(Se(Pe("Payoff matrix"),en("Edit",()=>p("edit"),"edit")),Ce("ga-paywrap",Ge(),tn(),T)),ne(Se(Pe("Dynamics"),We(en("Settings",()=>d("Dynamics"),"settings"),"Settings for dynamics")),De()?r("rule","",Yo,h,"Learning rule"):r("flow","",ht(),h,"Dynamics")),fr(!0);const L=Ze(Y.ne.length===1&&!Y.sets.length?"Nash equilibrium":"Nash equilibria",()=>d("Analysis"),"");L.prepend(Fl("ne"));const H=Y.sets.find(J=>J.region===Y.kind),C=H?H.name:Y.sets.length?Y.ne.length?Y.ne.length===1&&Y.sets.length===1&&!Y.sets[0].area?Y.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":Y.ne.length+" isolated + continuum":"Continuum":Y.ne.length===1&&mo()?vn()&&Y.ne[0].every(J=>J===1/3)?"(⅓, ⅓, ⅓)":Vr(Y.ne[0]):Y.ne.length?Y.ne.length+" shown":"None found";ne(Ce("ga-nash",L,B("span",Y.sets.length?"ga-count":"",C),o("ne"))).classList.add("ga-bottom")}function Jn(){const T=De(),L=!T&&v.flow==="custom";ne(Ce("ga-mode",B("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),T?r("rule","Learning rule",Yo):r("flow","Dynamics",ht())),T?ne(dn(c("step","Step size η",1e-4,2),c("iterations","Iterations",1,1e3,1)),dn(c("noise","Noise amplitude",0,10),c("randomSeed","Seed",1,9999,1))):(L&&ne(Pe("Vector field"),...wn().map((H,C)=>u("expr."+C,"V"+H,v.game.preset==="pennies"&&!$r(v.game)?C===0?"x (1−x) (4y−2)":"y (1−y) (2−4x)":"Component "+H)),Ft("Expression editor only. Inputs stay unevaluated.")),ne(v.flow==="entropy"?c("lambda","Regularization weight λ",0,100):["logit","imit"].includes(v.flow)?c("temp","Temperature T",.01,100):null,dn(c("horizon","Time horizon",.1,100),c("resolution","Samples",50,mo()?Ju:es,1)))),L||ne(Pe(T?"Update rule":"Equations of motion"),U1()),ne(Se(en("Calculation options",()=>d("Analysis"),"settings"),ft("Update graph",()=>{b(),y(),tt(L?"Custom field stored for this experiment.":"Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function Wt(T){return T.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(H=>H.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(H=>H.split(/[,\s]+/).map(Number))}function Vn(){fr();const T={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},L=ne(Se(Pe("Additional initial points"),o("start")),r("group","",T,h,"Initial point generator"));if(v.group==="random"&&L.append(dn(c("number","Count",1,40,1),c("seed","Seed",1,9999,1)),en("Resample",()=>h("seed",v.seed%9999+1),"dice")),["grid","interior"].includes(v.group)){const C=v.group==="interior",J=wn().slice(0,vn()?2:3).map((se,pe)=>c((C?["ix","iy","dz"]:["dx","dy","dz"])[pe],"d"+se,.025,C?.49:1));L.append(dn(...J.slice(0,2))),J.length>2&&L.append(dn(...J.slice(2))),C&&L.append(Ee("Half-step offsets · spacing 2d"))}if(v.group==="custom"){const C=We(B("textarea"),"Custom initial points");C.rows=3,C.maxLength=4e3,C.value=v.starts.map(J=>J.join(", ")).join(`
`),L.append(Ee("One point per line · "+wn().join(", ")),C,dn(Ze("Add current",()=>{C.value+=(C.value.trim()?`
`:"")+v.p.join(", ")}),ft("Apply list",()=>{const J=Wt(C.value);if(J.length>40||!J.every(pt(Qe()).validPoint))return tt("Use up to 40 valid points in "+wn().length+" coordinates"+(_r()?" with p + q ≤ 1.":vn()?" with p + q + r = 1.":"."));v.starts=J,v.highlight=0,y()})))}const H=Math.min(Y.seeds.length,48);if(H){v.highlight=ze(v.highlight,0,H-1);const C=Object.fromEntries(Y.seeds.slice(0,H).map((J,se)=>[se,se+1+"   "+Vr(J)]));ne(Se(Pe("Highlight a point"),Ee(H+(Y.seeds.length>48?" sampled":" points"))),dn(r("highlight","",C,(J,se)=>{v.highlight=Number(se),gn(Y.seeds[v.highlight]),g()},"Point index"),Ze("Use point",()=>{gn(Y.seeds[v.highlight]),g()})),v.group!=="custom"?en("Edit as a list",()=>{v.group="custom",v.starts=Y.seeds.slice(0,40),v.highlight=0,y()},"edit"):null,Y.seeds.length>40?Ee("Up to 48 comparison orbits and 40 editable points."):null)}ne(Se(en("Orbit settings",()=>d("Dynamics"),"settings"),en("Show layers",()=>m("layers"),"layers"))).classList.add("ga-bottom")}function dr(T){if(!T.length)return Ee("No points found.");const L=Ce("ga-coords"),H=C=>Ze(Vr(C),()=>gn(C),"ga-soft","target","Use as initial point");if(L.append(...T.slice(0,12).map(H)),T.length>12){const C=Ze("Show "+(T.length-12)+" more",()=>{const J=T.slice(12).map(H);C.replaceWith(...J),J[0].focus()});L.append(C)}return L}function mr(T,L=!1){const H=L&&De(),C=Xu(T.name,H);if(T.region===Y.kind)return Ce("ga-point-set",Se(B("h3","",C),Ee(T.formula)));let J=v.eqIndex,se=J;const pe=()=>T.at(J/100,T.area?se/100:void 0),$e=a("eqIndex",T.area?C+" first coordinate":H?"Point on fixed set":L?"Point on rest segment":"Point on equilibrium curve",0,100,1,fn=>{J=fn,v.eqIndex=fn,gn(pe())}),Xe=T.area?a("eqIndex",C+" second coordinate",0,100,1,fn=>{se=fn,gn(pe())}):null;return Ce("ga-point-set",Se(B("h3","",C),Ee(T.formula)),...(T.equations??[]).map(fn=>Ce("ga-formula",fn)),$e,Xe)}function hr(){ne(Pe("Calculate"),Ce("ga-border",l("orbits","Orbits"),f("field"),l("rest",De()?"Deterministic fixed points":"Rest points")),l("live","Live coordinates")),ne(Se(Pe("Nash equilibria"),o("ne")),Y.ne.length||!Y.sets.length?dr(Y.ne):null,...Y.sets.map(L=>mr(L))),v.rest&&ne(Se(Pe(Tr("rest")),o("rest")),Y.restIncomplete?Ft(Zl(De())):null,Y.diagnostic?Ee("Unavailable for this choice of dynamics."):Y.rest.length||!Y.restSets.length&&!Y.restIncomplete?dr(Y.rest):null,...Y.restSets.map(L=>Y.sets.includes(L)?L.region===Y.kind?Ee(De()?"Every point is fixed.":"Every point is at rest."):Ee("Includes the "+L.name+" · "+L.formula):mr(L,!0))),Y.sets.some(L=>L.region===Y.kind)&&fr();const T=B("output","",Vr(v.p));T.dataset.liveResult="",ne(Ce("ga-line ga-numbers","Initial point",T,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),en("View data",()=>{v.exportTab="Data",p("export")},"export")).classList.add("ga-bottom")}return{startEditor:K,editorKind:P,applyEditor:Bn,leaveGame:U,shapeChoice:ie,payoffEditor:ln,gamePage:pr,dynamicsPage:Jn,pointsPage:Vn,analysisPage:hr,movePoint:gn}}function G1(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:a}=n,{segments:c,toggle:u,layerToggle:l,label:f,dropdown:p,input:d,num:m,textField:h,slide:y,eye:g}=e;function b(){const x=Ce("ga-layout"),w=v.width/v.height,_=()=>v.width>=v.height?fe(v.width/v.height,2)+" ∶ 1":"1 ∶ "+fe(v.height/v.width,2),P=u("locked","Lock aspect ratio"),E=B("output","",_());P.classList.add("ga-locked"),We(P,"Lock aspect ratio"),P.insertBefore(E,P.lastChild);const A=co[v.format],N=A[1]===v.width&&A[2]===v.height?v.format:"custom";for(const[K,[R,j,Z]]of Object.entries(co)){const ie=Ze("",()=>{if(K!=="custom"){const Q=v.locked?fe(j/w,3):Z;if(Q<30||Q>500)return tt("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");v.width=j,v.height=Q}v.format=K,i()},"");ie.dataset.layout=K,ie.append(B("i"),B("span","",R,B("small","",K==="custom"?"Set size":j+" × "+Z))),x.append(sn(ie,K===N))}const F=d("Width (mm)",v.width,"number",()=>{},30,500),U=d("Height (mm)",v.height,"number",()=>{},30,500);for(const K of[F,U])K.oninput=()=>{if(!K.checkValidity())return;const R=K===F?K.valueAsNumber:v.locked?fe(K.valueAsNumber*w,3):v.width,j=K===U?K.valueAsNumber:v.locked?fe(K.valueAsNumber/w,3):v.height;if(Math.min(R,j)<30||Math.max(R,j)>500)return tt("Both dimensions must be between 30 and 500 mm.");tt(),v.width=R,v.height=j,v.format="custom";for(const Z of x.querySelectorAll("button"))sn(Z,Z.dataset.layout===v.format);F!==K&&F.valueAsNumber!==R&&(F.value=String(R)),U!==K&&U.valueAsNumber!==j&&(U.value=String(j)),E.textContent=_(),hn()},K.onchange=()=>{const R=K===F?v.width:v.height;K.valueAsNumber!==R&&(K.value=String(R),tt("Both dimensions must be between 30 and 500 mm."))};ne(Pe("Canvas size"),x,dn(f("Width (mm)",F),f("Height (mm)",U)),P,y("padding","Margins",0,18,1,"%")),ne(Pe("Appearance"),p("background","",Xr(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),en("Use figure defaults",()=>{Object.assign(v,Ku(v.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),ne(Se(en("Plot layers",()=>o("layers"),"layers"),ft("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function k(){const x=u("labels","Show title");ne(Pe("Plot text"),h("heading","Title","Untitled plot",()=>{v.heading.trim()&&(v.labels=!0,sn(x,!0)),a()}),Ee("Use _ for subscripts and ^ for superscripts, as in x_0 or p^{12}."),x),zt()?ne(u("axisLabels","Axis labels"),dn(h("timeAxis","X axis",De()?"Iteration":"Time"),h("probAxis","Y axis","Probability")),u("ticks","Tick labels"),m("ytick","Grid spacing y",.05,1)):Tl()?ne(u("axisLabels","Axis labels"),dn(h("axes.0","X axis","x"),h("axes.1","Y axis","y")),u("ticks","Tick labels"),dn(m("xtick","Grid spacing x",.05,1),m("ytick","Grid spacing y",.05,1))):ne(m("xtick","Grid spacing",.05,1),Pe("Strategy history"),Ee("Variable names"),dn(...wn().map((w,_)=>h("axes."+_,w,w)))),zt()||ne(l("payoffLabels")),ne(y("points","Type size",8,20,.5," pt"))}function S(){const x=v.layer,w=v.styles[x],_=["ne","rest","start","tracker"].includes(x),P=["payoffLabels","weight"].includes(x),E=Object.fromEntries(Object.keys(go).map(R=>[R,Tr(R)])),A=Y.diagnostic&&["trace","orbits","field","rest","tracker"].includes(x)?"Unavailable for this choice of dynamics.":!v.orbits&&["orbits","trace","tracker"].includes(x)||!v.rest&&x==="rest"?"Calculation disabled in Plot → Data":"";ne(Se(Pe("Plot element"),g(x,E[x])),p("layer","",E,s,"Plot element"),A?Ee(A):x==="tracker"&&wt(x)?Ee("The marker shows the current position."):null,x==="trace"&&!zt()?u("style.initial","Show initial point"):null);const N=Ce("gs-palette"),F=["nbRed","nbGreen","nbBlue","purple","black","custom"];F.includes(w.ink)||F.unshift(w.ink);for(const R of F){const j=Ze("",()=>{v.mono=!1,w.scheme="Flat",s("style.ink",R)},"","check",si[R]);j.dataset.paint=R,j.style.setProperty("--sw",R==="custom"?w.custom:Ae(R)),N.append(sn(j,R===w.ink))}let U=null;if(w.ink==="custom"){const R=We(B("input","cursor-interaction"),"Custom color");R.type="color",R.value=w.custom;const j=We(B("input"),"Hex color");j.type="text",j.maxLength=7,j.value=w.custom.toUpperCase(),j.spellcheck=!1;const Z=N.lastElementChild,ie=Q=>{w.custom=Q,v.mono=!1,w.scheme="Flat",Z.style.setProperty("--sw",Q),a(),hn()};R.oninput=()=>{j.value=R.value.toUpperCase(),ie(R.value)},j.oninput=()=>{const Q="#"+j.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(Q)&&(R.value=Q,ie(Q))},j.onblur=()=>{j.value=w.custom.toUpperCase()},U=Ce("ga-line ga-swatch-row",Ee("Custom"),R,j)}const K=x==="response";ne(Se(Pe(P?"Text color":"Color"),Ee(v.mono?"Monochrome":w.scheme==="Flat"?si[w.ink]:w.scheme+" · time")),N,U,["trace","orbits"].includes(x)?c("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),K?y("style.size","Head size",5,26,1," pt"):y("style.size",_?"Marker size":P?"Text size":"Line weight",_?1:P?9:.25,_?13:P?20:5,_||P?.5:.25," pt"),_?p("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):P||K?null:c("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),ne(u("mono","Monochrome"),Se(en("Restore style",()=>{Object.assign(v.styles[x],Zu()[x],{show:wt(x)}),i()},"rewind"),en("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function z(){ne(Se(Pe("Orbit arrows"),en("Line styles",()=>{v.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),ne(Se(Pe(Tr("field")),g("field")),c("origin",{grid:"Uniform grid",seeds:"Initial points"}),v.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const x=ne(Se(Pe("Preference arrows"),g("response"))),w=We(B("input"),"Preference arrow size"),_=B("output","",v.styles.response.size+" pt");w.type="range",w.min="5",w.max="26",w.value=String(v.styles.response.size),Gt(w),w.oninput=()=>{v.styles.response.size=w.valueAsNumber,_.textContent=w.value+" pt",Gt(w),a(),hn()},x.append(B("label","ga-setting",Se(B("span","ga-label","Head size"),_),w),Se("Payoff differences",g("weight"))),vn()&&x.append(Ee("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:k,stylePage:S,arrowsPage:z}}let xe="",an="",it=!1,ko=!1,Dn=!1,to=0,ro=0,kn=null,Oe=null,Qr=0,Ks=0,Zt=null,lt=null;const ua=C1({change:rr,layerSwitch:fa,repaint:lr,resetTime:ws,transport:ks,inspector:mt}),{segments:Fo,toggle:wi,dropdown:tr,input:B1,num:J1,textField:V1,range:K1,slide:W1}=ua,Cl={update:Ot,inspector:mt,repaint:lr,resetTime:ws,change:rr,open:Rt,toTab:Lt,toggleFly:jr},{startEditor:H1,applyEditor:Y1,editorKind:X1,leaveGame:Ll,shapeChoice:Q1,payoffEditor:$c,gamePage:ey,dynamicsPage:ny,pointsPage:ty,analysisPage:ry,movePoint:Nc}=q1(ua,Cl),{layoutPage:oy,labelsPage:sy,stylePage:iy,arrowsPage:ay}=G1(ua,Cl),Go=He("#experiment-file"),Tc=He("#file-error");function ho(e){Tc.hidden=!e,Tc.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const oo=()=>v.file.trim()||Sr(v.game.name);function Rl(){if(!((xe==="edit"||xe==="new")&&!Y1()))try{Dn&&(ct(),Pt()),hn(),ol(Ki(v),oo()+".json","application/json"),ho()}catch(e){ho(e)}}Go.onchange=async()=>{const e=Go.files?.[0];if(!e)return;Go.value="";let n;try{n=await og(e)}catch(t){ho(t);return}ct(),ho(),lt=null,kn=null,Ll(),Object.assign(v,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),Lt(ca())};function la(){Oe=dg(v,Y,{panel:xe,focus:it,movieMode:ur,activeEdit:kr,editCaption:cy})}let kr=null;function cy(e,n,t,r,o){if(kr&&kr.blur(),t?.isConnected||(t=Zo.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=We(B("input"),n);s.type="text",s.maxLength=80,s.value=String(Nn(e)),s.dataset.plotKey=e,ye.querySelector('[data-label="'+e+'"]')?.remove();const i=sr.clientWidth,a=sr.clientHeight,c=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=c+"px",s.style.left=ze(r-c/2,8,i-c-8)+"px",s.style.top=ze(o-17,4,a-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(kr===s){if(kr=null,!u){const l=s.value.trim();Mr(e,l);const f=as.querySelector('input[data-key="'+e+'"]');f&&(f.value=String(Nn(e))),hn()}la(),Pt()}},kr=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function ws(){ct(),v.time=0}function rr(e,n){Mr(e,n),["flow","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&ws(),e==="layer"&&zt()&&!["trace","tracker","border","grid"].includes(String(n))&&(v.view="phase"),Ot()}function Lt(e){xe="",an="",it=!1,ko=!1,e==="Animation"?v.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(v.mode="figure",v.figure=e):(v.mode="explore",v.explore=e),Ot()}function Rt(e){xe=xe===e?"":e,an="",it=!1,ko=!1,(xe==="games"||xe==="edit"||xe==="new")&&H1(xe),xe==="export"&&(ct(),Ar()&&Oe&&(lt={W:Oe.W,H:Oe.H,key:Dl(),scene:Cc(v)})),Ot()}function fa(e){v.styles[e].show=!wt(e),Ot()}const Ar=()=>xe==="export"&&v.exportTab==="Plot",or=()=>v.outputLayout==="view",is=()=>or()?v.imageType:v.filetype,uy=()=>oo()+"."+is().toLowerCase(),Dl=()=>JSON.stringify([v.game,v.view,v.p,v.time,v.theta,v.phi,v.scale,v.depthCue,v.styles]);function Ul(){const e=++Ks;if(cancelAnimationFrame(Qr),Qr=0,Zt&&(Zt.preview.remove(),URL.revokeObjectURL(Zt.url),Zt=null),!Ar()){lt=null;return}lt&&(Dn||Dl()!==lt.key)&&(lt=null);const n=He("[data-image-action]"),t=He("[data-image-status]"),r=He("[data-image-size]"),o=He("[data-image-bytes]"),s=lt??Oe;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=tf(v,s);if(r.textContent=i.label,Dn||kn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",Qr=requestAnimationFrame(async()=>{Qr=0;try{const a=is();if(a==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const c=or()&&lt?lt.scene:Cc(v),u=await rf(c,i,a);if(e!==Ks||!Ar()){URL.revokeObjectURL(u.url);return}sr.append(u.preview),Zt=u,n.disabled=!1,o.textContent=u.bytes<1e6?fe(u.bytes/1e3,1)+" KB":fe(u.bytes/1e6,2)+" MB",t.textContent=""}catch(a){e===Ks&&(t.textContent=a instanceof of?a.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function ly(){if(!Zt)return;const e=B("a");e.href=Zt.url,e.download=uy(),e.click()}function fy(){const e=v.exportTab==="Data",n=v.exportTab==="Movie",t=n?"mov":e?v.data==="Trajectory"?"csv":"json":is().toLowerCase(),r=B("span","ga-minor",oo()+"."+t);if(!e&&!n&&ne(Pe("Source"),Fo("outputLayout",{view:"Current view",paper:"Print layout"})),ne(V1("file","File name",Sr(v.game.name),()=>{r.textContent=oo()+"."+t;const s=cs.querySelector("textarea");e&&s&&(s.value=Ro(v,Y))})),e){const s=We(B("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=Ro(v,Y),ne(tr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),Se(Pe("Data preview"),en("Select all",()=>{s.focus(),s.select()})),s,r);const i=v.data==="Experiment"?ft("Save experiment",Rl,"save"):ft("Download "+t.toUpperCase(),()=>ol(Ro(v,Y),oo()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=v.data==="Trajectory"&&!Y.active,ne(i,Ft(R1(v,Y)));return}if(n)ne(tr("movie","QuickTime codec",Xr(["H.264","ProRes 422"])),dn(J1("seconds","Duration (s)",1,120,1),tr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),tr("trail","Other orbits",Xr(["Full orbit","Reveal over time"])));else{const s=is(),i=s==="PNG"?or()?Fo("multiplier",{1:"1×",2:"2×",4:"4×"}):tr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;ne(Pe("Format"),or()?Fo("imageType",Xr(["PNG","SVG"])):Fo("filetype",Xr(["PDF","SVG","PNG"])),i,s==="PDF"?Ft("Vector artwork with embedded fonts."):null);const a=B("output","ga-export-size"),c=Ft("Preparing image…"),u=We(B("output","ga-minor"),"File size");u.dataset.imageBytes="",a.dataset.imageSize="",c.dataset.imageStatus="",be(c,"role","status");const l=ft("Download "+s,ly,"export");l.dataset.imageAction="",l.disabled=!0,ne(Se(Pe(or()?"Current view":"Print layout"),a),Se(u,Ee(v.background)));const f=il(v).points;ne(l,c,!or()&&f<v.points?Ft("Base type reduced to "+fe(f,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=v.width+" × "+fe(v.height,2)+" mm";ne(Se(Pe("Output preview"),en("Layout",()=>Lt("Layout"),"photo")),Ce("ga-values",Se("Size",B("output","",o)),Se("Background",B("output","",v.background)),Se("Color",B("output","",v.mono?"Monochrome":"Full color")),Se("Frames",B("output","",v.seconds*v.fps))),r),ne(ft(Dn?"Pause preview":"Play preview",()=>{Gl(),mt()},Dn?"pause":"play"),Ft("Movie preview only.")).classList.add("ga-bottom")}function py(){ne(Pe("Playback"),tr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),wi("loop","Loop playback"),wi("live","Live coordinates")),ne(Pe("Game and data"),Ze("Choose a game",()=>Rt("games"),"ga-soft","book"),Ze("Inspect data",()=>{v.exportTab="Data",Rt("export")},"ga-soft","matrix"))}function dy(){ne(Ft("Clear edited games, points and formatting?"),dn(Ze("Cancel",()=>{ko=!1,mt()}),ft("Reset all",()=>{ct(),Ll(!0),Object.assign(v,Wu(),el,{highlight:0,exportTab:"Plot",data:"Experiment"}),Lt("Game")})))}function my(){const e=xe==="new"?X1():Qe(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=xt[e][0].split(" "),r=sf(n);r.append(B("span",""," "+t));const o=Se(r),s=!xe&&v.mode==="explore";xe?o.append(en("Back",()=>Rt(xe),"back")):(s&&o.append(en("Reset",()=>{ko=!0,mt(),cs.scrollTop=0},"rewind")),(s||v.mode==="figure")&&o.append(en("Games",()=>Rt("games"),"book")));const i=xe==="new"?"New game":v.game.name+($r(v.game)?" *":""),a=s?Ze(i,()=>Rt("games"),"ga-name"):B("span","ga-name",i);if(s&&a.append(Dt("chevron")),Mo.replaceChildren(o,B("h1","ga-game-title",a)),xe==="edit"&&Mo.append(Ee("Edit payoffs")),!xe&&!s&&Mo.append(Ee(A1())),!xe&&v.mode==="figure"&&!mo()&&!zt()){const c=tr("depthCue","Depth cue",Cu,(u,l)=>{Mr(u,l),lr(),hn()});c.classList.add("ga-depth"),Mo.append(c)}as.classList.toggle("ga-sym",e==="simplex")}function mt(){cs.replaceChildren(),As.replaceChildren(),tt();const e=v.mode==="figure",n=v.mode==="experiment";as.setAttribute("aria-label",xe||Z1()+" settings"),my();const t=xe==="export"?["Plot","Data","Movie"]:xe||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];As.hidden=!t.length;const r=xe==="export"?v.exportTab:ca();for(const s of t){const i=s==="Analysis"?"Data":s,a=()=>xe==="export"?rr("exportTab",s):Lt(s);As.append(sn(Ze(i,a,""),r===s))}const o=xe?{games:Q1,edit:$c,new:$c,export:fy}[xe]:{Game:ey,Animation:py,Dynamics:ny,Points:ty,Analysis:ry,Layout:oy,Labels:sy,Style:iy,Arrows:ay}[r];ko?dy():o()}function jr(e){an=an===e?"":e,pa()}function Ac(e,n,t){let r=v[e];const o=c=>{c!==v[e]&&(v[e]=c,ma(),lr(),hn())},s=B1(n+" in degrees",v[e],"number",o,0,t);s.dataset.angle=e,s.inputMode="decimal";const i=B("span","ga-angle-error","Use 0° to "+t+"°.");be(i,"role","alert"),i.hidden=!0,s.onfocus=()=>{r=v[e],s.select()},s.oninput=()=>{i.hidden=s.validity.valid,s.validity.valid&&o(s.valueAsNumber)},s.onchange=()=>{s.validity.valid&&o(s.valueAsNumber)},s.onblur=()=>{s.validity.valid||(s.value=String(r),o(r)),i.hidden=!0},s.onkeydown=c=>{if(!(c.key!=="Enter"&&c.key!=="Escape")){if(c.preventDefault(),c.stopPropagation(),c.key==="Escape")s.value=String(r),o(r);else if(!s.validity.valid){i.hidden=!1;return}s.blur()}};const a=K1(e,n,0,t,"any",c=>{a.value=String(Math.round(c)),Gt(a),o(a.valueAsNumber)});return a.onkeydown=c=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[c.key];u&&(c.preventDefault(),o(ze(fe(v[e]+u*(c.shiftKey?10:1),12),0,t)))},Ce("ga-setting",Se(B("span","ga-label",n),B("label","ga-degrees",s,"°")),i,a)}function pa(){const e=an==="camera";ut.hidden=!an;for(const t of["layers","camera"])be(on(t),"aria-expanded",an===t);if(ut.replaceChildren(),!an)return;if(ut.classList.toggle("ga-camera",e),ut.append(Se(Pe(e?"Projection":"Layers"),Ze("",()=>jr(an),"gs-action gs-plain","close","Close"))),e){ut.append(Ee(xt[Qe()][1]),Ac("theta","θ · Polar angle",180),Ac("phi","φ · Azimuthal angle",360),W1("scale","Zoom",.6,1.4,.05,"×"),wi("signpost","Show signpost")),ut.append(Ze("Reset view",()=>{Object.assign(v,Zi(Qe())),Ot()},"ga-soft","rewind"));return}const n=zt()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","field","start","tracker"],["ne","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=Ce("gs-layers");for(const o of t){const s=wt(o),[,i]=go[o],a=sn(Ze(zt()&&o==="trace"?"Strategies":Tr(o),()=>fa(o),""),s),c=B("span","gs-sign");o==="ne"||o==="rest"?c.append(Fl(o)):(c.style.color=o==="grid"&&v.styles.grid.ink==="mesh"?"var(--quiet)":aa(o),c.append(Dt(i))),a.prepend(c),a.append(Dt(s?"eye":"off")),a.dataset.layer=o,r.append(a)}ut.append(r)}}function ur(){return xe==="export"&&v.exportTab==="Movie"}function ks(){const e=on("play");e.replaceChildren(Dt(Dn?"pause":"play")),We(e,Dn?"Pause trajectory":"Play trajectory");const n=on("speed");n.textContent=v.speed+"×",We(n,"Playback speed, "+v.speed+"×"),sn(on("loop"),v.loop);const t=He('[data-var="time"]');t.max=String(kt()),t.step=De()?"1":".01",He(".gs-end").textContent=String(kt()),He(".gs-time i").textContent=De()?"n":"t";for(const r of[e,on("rewind"),t,on("speed"),on("loop")])r.disabled=!Y.active}function Pt(){const e=De()?Math.round(v.time):v.time,n=He('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),Gt(n),He('[data-read="time"]').textContent=De()?String(e):e.toFixed(2),Oe?.playMarker(),xe==="export"&&v.exportTab==="Data"&&v.data==="Experiment"&&!Dn&&!kn){const r=cs.querySelector("textarea");r&&(r.value=Ro(v,Y))}(Ar()||Qr||Zt||lt)&&Ul();const t=He(".ga-live");if(!t.hidden){const r=j1(Y);t.replaceChildren(...wn().map((o,s)=>fi(B("span"),(v.axes[s]||o)+" = "+r[s].toFixed(v.precision))))}}function ct(){De()&&(v.time=Math.round(v.time)),Dn=!1,to=0,ro&&cancelAnimationFrame(ro),ro=0,ks()}function ql(e){if(!Dn)return;const n=to?Math.min(.1,(e-to)/1e3):0;to=e;const t=ur()?kt()/v.seconds:v.speed*(De()?6:1);v.time+=n*t,v.time>=kt()&&(v.loop?v.time%=kt():(v.time=kt(),ct(),hn(),ur()&&mt())),Pt(),Dn&&(ro=requestAnimationFrame(ql))}function Gl(){Y.active&&(Dn?ct():(v.time>=kt()&&(v.time=0),Dn=!0,to=0,ro=requestAnimationFrame(ql)),ks(),Pt(),hn())}function lr(){Nl(),xi.style.setProperty("--trace",aa("trace"));const e=ur()||Ar()&&!or();He(".gs-main").classList.toggle("ga-paper-grid",e),sr.style.setProperty("--ratio",String(v.width/v.height)),sr.classList.toggle("ga-flat",v.background==="Ivory"),sr.classList.toggle("ga-transparent",v.background==="Transparent");const n=He(".ga-warning");n.textContent=L1(v,Y,ur()),n.hidden=!n.textContent,He(".ga-live").hidden=!v.live||!Y.active,la(),Pt()}function Ot(e=!0){v.time=ze(v.time,0,kt()),De()&&(v.time=Math.round(v.time)),mo()||(v.resolution=Math.min(es,v.resolution)),mo()||zt()?(on("camera").hidden=!0,an==="camera"&&(an="")):on("camera").hidden=!1,xi.classList.toggle("is-focus",it);const n=xe==="export"?"export":v.mode;for(const t of["explore","experiment","figure","export"])sn(on(t),n===t);for(const t of["phase","history"])sn(on(t),v.view===t);sn(on("grid"),wt("grid")),sn(on("focus"),it),on("focus").replaceChildren(Dt(it?"contract":"focus")),We(on("focus"),it?"Show inspector":"Focus on plot"),on("focus").dataset.tooltip=on("focus").getAttribute("aria-label"),Nl(),Y.active||ct(),mt(),pa(),ks(),lr(),e&&hn()}const hy={save:Rl,load:()=>Go.click(),explore:()=>Lt(v.explore),experiment:()=>Lt("Animation"),figure:()=>Lt(v.figure),export:()=>{xe!=="export"&&(v.exportTab="Plot"),Rt("export")},phase:()=>{an="",rr("view","phase")},history:()=>{an="",rr("view","history")},layers:()=>jr("layers"),camera:()=>jr("camera"),grid:()=>fa("grid"),focus:()=>{it=!it,an="",Ot()},play:Gl,rewind:()=>{ws(),Pt(),ur()&&mt(),hn()},loop:()=>rr("loop",!v.loop),speed:()=>{const e=[.25,.5,1,2,4,8];rr("speed",e[(e.indexOf(v.speed)+1)%e.length])}};for(const[e,n]of Object.entries(hy)){const t=on(e);t.classList.add("cursor-interaction"),t.onclick=n}const jc=He('[data-var="time"]');jc.oninput=()=>{ct(),v.time=jc.valueAsNumber,Pt(),ur()&&mt(),hn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(an){const n=an;jr(n),on(n).focus()}else it?(it=!1,Ot()):xe&&Rt(xe)});ef.addEventListener("pointerdown",e=>{an&&e.target instanceof Element&&!ut.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(an="",pa())});function da(e){if(e.currentTarget===Pn)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(ye.getScreenCTM().inverse());return[n.x,n.y]}function Bl(e){if(!kn||!Oe||kn.id!==e.pointerId||kn.source!==e.currentTarget)return;const[n,t]=da(e);if(zt())v.time=ze((n-Oe.left)/Oe.span)*kt(),De()&&(v.time=Math.round(v.time)),Pt();else if(Oe.triangle){const r=pt(Qe()).safe(Oe.fromTriangle(n,t));Nc(r)}else if(Oe.planar)Nc([fe(ze((n-Oe.left)/Oe.span),3),fe(ze(1-(t-Oe.yt)/Oe.rise),3)]);else{const[r,o]=kn.rotate(n-kn.x,t-kn.y);v.theta=fe(r,3),v.phi=fe(o,3),lr(),ma()}}ye.addEventListener("pointerdown",e=>{if(e.button!==0||!Oe||kn)return;const[n,t]=da(e);Oe.planar&&(n<Oe.left-6||n>Oe.left+Oe.span+6||t<Oe.yt-6||t>Oe.yt+Oe.rise+6)||Oe.triangle&&Oe.fromTriangle(n,t).some(r=>r<-.03)||(ye.setPointerCapture(e.pointerId),e.preventDefault(),ct(),kn={x:n,y:t,id:e.pointerId,source:ye,rotate:Oe.planar?null:sg(Oe.cameraFrame,n,t)},Oe.planar&&Bl(e))});let ki=!1;function ma(){if(an==="camera")for(const e of["theta","phi"]){const n=ut.querySelector('[data-key="'+e+'"]'),t=ut.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(v[e]),Gt(n)),t&&t.valueAsNumber!==v[e]&&(t.value=String(v[e]))}}Pn.addEventListener("pointerdown",e=>{if(e.button!==0||!e.isPrimary||kn||!Oe?.cameraFrame)return;const[n,t]=da(e),{theta:r,phi:o}=v;ki=!1,Pn.setPointerCapture(e.pointerId),e.preventDefault(),ct(),kn={x:n,y:t,source:Pn,id:e.pointerId,rotate:(s,i)=>(Math.hypot(s,i)>2&&(ki=!0),[ze(r-.9*i,0,180),Wi(o-.9*s)])}});Pn.onclick=e=>{(!e.detail||!ki)&&jr("camera")};Pn.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key];if(!n)return;e.preventDefault();const t=e.shiftKey?10:1;n[0]&&(v.phi=fe(Wi(v.phi-n[0]*t),12)),n[1]&&(v.theta=ze(fe(v.theta+n[1]*t,12),0,180)),lr(),ma(),hn()};for(const e of[ye,Pn]){e.addEventListener("pointermove",n=>{n instanceof PointerEvent&&Bl(n)});for(const n of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(n,t=>{!(t instanceof PointerEvent)||!kn||kn.id!==t.pointerId||kn.source!==e||(kn=null,xe==="export"&&(mt(),Ar()&&Ul()),hn())})}xi.style.setProperty("--accent",Fu);try{await nf()}catch{ho(new Error("Could not load Gentium. The plot is using a fallback font."))}Ot(!1);let Fc=0;new ResizeObserver(()=>{cancelAnimationFrame(Fc),Fc=requestAnimationFrame(()=>{const{width:e,height:n}=ye.getBoundingClientRect();e===Oe?.W&&n===Oe.H||(la(),Pt())})}).observe(sr);
