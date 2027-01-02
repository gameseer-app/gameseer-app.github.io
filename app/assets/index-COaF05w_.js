import{s as Me,n as Kf,a as jt,c as ke,r as ve,g as ca,b as Hf,d as be,x as dn,e as V,f as Ee,h as Tn,i as Pe,$ as an,j as sn,k as us,l as De,m as St,p as kc,o as Yf,q as mn,t as Ne,u as Jn,v as tr,w as Ue,y as Wt,z as Ie,A as ie,B as Fe,C as Rr,D as on,E as wn,F as bt,G as di,H as gn,I as ua,J as Xf,K as mt,L as Qf,M as _r,N as Cs,O as mi,P as Eu,Q as ep,R as np,S as tp,T as rp,U as es}from"./figures-C9BzLKoq.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function ji(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function xc(e,n="|"){return e.map(t=>Tu(t)).join(n)}function Ti(e,n){return typeof n=="bigint"?n.toString():n}class op{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function Zs(e){return new op(e)}function sp(e){return e==null}function la(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function ip(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function ar(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function fa(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function Tt(e){return fa(e._zod.def)??e._zod.def.shape}function Iu(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return ar(this,n,r),r},enumerable:!0,configurable:!0})}function Nu(e,n,t){n in e?ar(e,n,t):e[n]=t}function Pr(e,n,t,r){const o=Tt(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?Iu(e,s,()=>{const c=n._zod.def.shape[s];return r?r(c,s):c}):Nu(e,s,r?r(i.value,s):i.value))}}function ap(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?Iu(e,t,()=>n[t]):Nu(e,t,r.value))}}function Dn(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function cp(e){return JSON.stringify(e)}function up(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const $u="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function Mo(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const lp=Zs(()=>{if(ft.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function zo(e){if(Mo(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(Mo(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function ju(e){return zo(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const fp=new Set(["string","number","symbol"]);function Jr(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function cr(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function te(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function Tu(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function pp(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const Au={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},dp={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function mp(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return Pr(s,e,Rs(e,n)),cr(e,Dn(t,{shape:s,checks:[]}))}function Rs(e,n){const t=Tt(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function hp(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(Rs(e,n)),i={};return Pr(i,e,Reflect.ownKeys(Tt(e)).filter(c=>!s.has(c))),cr(e,Dn(t,{shape:i,checks:[]}))}function gp(e,n){if(!zo(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=Tt(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return cr(e,Dn(e._zod.def,{shape:Fu(e,n)}))}function Fu(e,n){const t={};return Pr(t,e,Reflect.ownKeys(Tt(e))),ap(t,n),t}function bp(e,n){if(!zo(n))throw new Error("Invalid input to safeExtend: expected a plain object");return cr(e,Dn(e._zod.def,{shape:Fu(e,n)}))}function yp(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};Pr(t,e,Reflect.ownKeys(Tt(e))),Pr(t,n,Reflect.ownKeys(Tt(n)));const r=Dn(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return cr(e,r)}function _c(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const c=t?new Set(Rs(n,t)):void 0,a={};return Pr(a,n,Reflect.ownKeys(Tt(n)),e&&((u,l)=>c&&!c.has(l)?u:new e({type:"optional",innerType:u}))),cr(n,Dn(n._zod.def,{shape:a,checks:[]}))}function vp(e,n,t){const r=t?new Set(Rs(n,t)):void 0,o={};return Pr(o,n,Reflect.ownKeys(Tt(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),cr(n,Dn(n._zod.def,{shape:o}))}function it(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function wp(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function Ls(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function co(e){return typeof e=="string"?e:e?.message}function Mc(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function Ai(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function eo(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:co(e.inst?._zod.def?.error?.(e))??co(s?.(e))??co(n?.error?.(e))??co(t.customError?.(e))??co(t.localeError?.(e))??"Invalid input",c={};for(const a of Object.keys(e))a==="inst"||a==="schema"||a==="continue"||a==="input"||a==="__proto__"||(c[a]=e[a]);return c.path??(c.path=[]),c.message=i,n?.reportInput&&(c.input=e.input),c}const kp=/[\uD800-\uDBFF]/;function pa(e){const n=e.length;if(!kp.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function da(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function xp(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function So(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function _p(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):Mp(e,t,r.value)}}function rr(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function Cu(e,n,t){return rr(e,n,t,!1)}function Zu(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return rr(this,t,r(this))},set(o){rr(this,t,o)}})}return n}function Mp(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:rr(this,n,t.bind(this))},set(r){rr(this,n,r)}})}function zp(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let hi,Bt=!1;const Sp={configurable:!0,get(){Bt=!0}};function Le(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&hi!==e._zod){hi=void 0;return}hi=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,Sp);const o=Bt;Bt=!1;try{const s=t(this);return Bt?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),Bt=Bt||o,s}catch(s){throw delete this[n],Bt=Bt||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function Pp(e,n,t,r){const o=zp(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const Op="~constantCatch";function Ep(e){const n=()=>e;return n[Op]=!0,n}var zc;const gi={value:void 0,enumerable:!1};let Sc="captureStackTrace"in Error?Error:null;function Ip(e){const n=Sc;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return Sc=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function L(e,n,t,r){const o={};function s(f){this.def=f,this.constr=p,this.traits=new Set}s.prototype=o;const i=t,c=i&&new WeakSet;function a(f,m){if(f._zod){if(f._zod.traits.has(e))return}else{gi.value=new s(m);try{Object.defineProperty(f,"_zod",gi)}finally{gi.value=void 0}}if(f._zod.traits.add(e),n(f,m),c){const g=Object.getPrototypeOf(f),y=f._zod.constr.prototype;let h=g;for(;h&&h!==y;)h=Object.getPrototypeOf(h);const b=h??g;c.has(b)||(c.add(b),_p(b,i))}const d=p.prototype;for(const g in d)Object.prototype.hasOwnProperty.call(d,g)&&(g in f||(f[g]=d[g].bind(f)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function p(f){const m=r?.Parent?Ip(l):this;a(m,f);const d=m._zod.deferred;if(d){for(const y of d)y();m._zod.deferred=void 0}const g=globalThis.__zod_globalConfig?.postProcessor;return g&&g(m),m}return Object.defineProperty(p,"init",{value:a}),Object.defineProperty(p,Symbol.hasInstance,{value:f=>r?.Parent&&f instanceof r.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(p,"name",{value:e}),p}class Mr extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Ru extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(zc=globalThis).__zod_globalConfig??(zc.__zod_globalConfig={});const ft=globalThis.__zod_globalConfig;function ur(e){return e&&Object.assign(ft,e),ft}function Np(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,Ti,2)),e.message}function $p(e){this._zod.message=e}const jp={get:Np,set:$p,enumerable:!0,configurable:!0},bi={value:void 0,enumerable:!1},Pc=new WeakSet([Object.prototype,Error.prototype]),Tp=(e,n)=>{e.name="$ZodError",bi.value=n,Object.defineProperty(e,"issues",bi),bi.value=void 0,Object.defineProperty(e,"message",jp);const t=Object.getPrototypeOf(e);Pc.has(t)||(Pc.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},Ap=L("$ZodError",Tp);function Fp(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function Cp(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?Fp(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function Zp(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(c=>r({issues:c},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const c=[...s,...i.path];if(c.length===0)t._errors.push(n(i));else{let a=t,u=0;for(;u<c.length;){const l=c[u],p=u===c.length-1;if(l==="_errors"){p&&a._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(a,l)||Object.defineProperty(a,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const f=a[l];p&&f._errors.push(n(i)),a=f,u++}}}};return r(e),t}function Ds(e,n){return{callee:n?.callee??e,Err:n?.Err}}const ma=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},c=t._zod.run({value:r,issues:[]},i);if(c instanceof Promise)throw new Mr;if(c.issues.length){const a=new(s?.Err??e)(c.issues.map(u=>eo(u,i,ur())));throw $u(a,s?.callee??n),a}return c.value};return n},ha=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let c=t._zod.run({value:r,issues:[]},i);if(c instanceof Promise&&(c=await c),c.issues.length){const a=new(s?.Err??e)(c.issues.map(u=>eo(u,i,ur())));throw $u(a,s?.callee??n),a}return c.value};return n},ga=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new Mr;return s.issues.length?Lu(e,s.issues,o):{success:!0,data:s.value}};function Lu(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>eo(o,t,ur()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const ba=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?Lu(e,s.issues,o):{success:!0,data:s.value}},Rp=Symbol.for("zod.compile.invalid"),Lp=Symbol.for("zod.compile.fallback"),Dp=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==Rp)return!0;if(r.definite===!0&&t===void 0)return!1}return qp(e,n,t)});function qp(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[Lp]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new Mr;return s.issues.length===0}const Up=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},Gp=e=>{const n=ma(e),t=(r,o,s,i)=>{const c=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,c,Ds(t,i))};return t},Bp=e=>{const n=ma(e),t=(r,o,s,i)=>n(r,o,s,Ds(t,i));return t},Jp=e=>{const n=ha(e),t=async(r,o,s,i)=>{const c=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,c,Ds(t,i))};return t},Vp=e=>{const n=ha(e),t=async(r,o,s,i)=>await n(r,o,s,Ds(t,i));return t},Wp=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return ga(e)(n,t,o)},Kp=e=>(n,t,r)=>ga(e)(n,t,r),Hp=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return ba(e)(n,t,o)},Yp=e=>async(n,t,r)=>ba(e)(n,t,r),Xp=/^[cC][0-9a-z]{6,}$/,Qp=/^[0-9a-z]+$/,ed=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,nd=/^[0-9a-vA-V]{20}$/,td=/^[A-Za-z0-9]{27}$/,rd=/^[a-zA-Z0-9_-]{21}$/;function od(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const sd=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,id=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Oc=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,ad=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,cd="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function ud(){return new RegExp(cd,"u")}const ld=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,fd=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,pd=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,dd=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,md=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,hd=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,gd=/^https?$/,bd=/^\+[1-9]\d{6,14}$/,Du="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function yd(e){return new RegExp(`^${e}$`)}const vd=yd(Du);function Fi(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function wd(e){return new RegExp(`^${Fi(e)}$`)}function kd(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${Fi({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${Fi({precision:e.precision})}`:t;return new RegExp(`^${Du}T(?:${r})$`)}const xd=/^[\s\S]{0,}$/,_d=/^-?\d+(?:\.\d+)?$/,Md=/^(?:true|false)$/i,zd=/^[^A-Z]*$/,Sd=/^[^a-z]*$/,An=L("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),ya=e=>{const n=e.value;return!sp(n)&&n.length!==void 0},ks={number:"number",bigint:"bigint",object:"date"},qu=L("$ZodCheckLessThan",(e,n)=>{An.init(e,n);const t=ks[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:ks[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Uu=L("$ZodCheckGreaterThan",(e,n)=>{An.init(e,n);const t=ks[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:ks[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Pd=L("$ZodCheckMultipleOf",(e,n)=>{An.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):ip(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),Od=L("$ZodCheckNumberFormat",(e,n)=>{An.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=Au[n.format];e._zod.check=i=>{const c=i.value;if(t){if(!Number.isInteger(c)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:c,inst:e});return}if(!Number.isSafeInteger(c)){c>0?i.issues.push({input:c,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:c,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}c<o&&i.issues.push({origin:"number",input:c,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),c>s&&i.issues.push({origin:"number",input:c,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),Ed=L("$ZodCheckMaxLength",(e,n)=>{var t;An.init(e,n),(t=e._zod.def).when??(t.when=ya),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?pa(o):s)<=n.maximum)return;const c=da(o);r.issues.push({origin:c,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Id=L("$ZodCheckMinLength",(e,n)=>{var t;An.init(e,n),(t=e._zod.def).when??(t.when=ya),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?pa(o):s)>=n.minimum)return;const c=da(o);r.issues.push({origin:c,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Nd=L("$ZodCheckLengthEquals",(e,n)=>{var t;An.init(e,n),(t=e._zod.def).when??(t.when=ya),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?pa(o):s;if(i===n.length)return;const c=da(o),a=i>n.length;r.issues.push({origin:c,...a?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),qs=L("$ZodCheckStringFormat",(e,n)=>{var t,r;An.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),$d=L("$ZodCheckRegex",(e,n)=>{qs.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),jd=L("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=zd),qs.init(e,n)}),Td=L("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=Sd),qs.init(e,n)}),Ad=L("$ZodCheckIncludes",(e,n)=>{An.init(e,n);const t=Jr(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),Fd=L("$ZodCheckStartsWith",(e,n)=>{An.init(e,n);const t=new RegExp(`^${Jr(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),Cd=L("$ZodCheckEndsWith",(e,n)=>{An.init(e,n);const t=new RegExp(`.*${Jr(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),Zd=L("$ZodCheckOverwrite",(e,n)=>{An.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class Rd{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const Ld={major:4,minor:6,patch:7},Ve=L("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=Ld;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(c,a,u)=>{if(c.memo)return c;let l=it(c),p;for(const f of a){if(f._zod.def.when){if(wp(c)||!f._zod.def.when(c))continue}else if(l)continue;const m=c.issues.length,d=f._zod.check(c);if(d instanceof Promise&&u?.async===!1)throw new Mr;if(p||d instanceof Promise)p=(p??Promise.resolve()).then(async()=>{await d,c.issues.length!==m&&(Ai(c.issues,m,e),l||(l=it(c,m)))});else{if(c.issues.length===m)continue;Ai(c.issues,m,e),l||(l=it(c,m))}}return p?p.then(()=>c):c},i=(c,a,u)=>{if(it(c))return c.aborted=!0,c;const l=s(a,o,u);if(l instanceof Promise){if(u.async===!1)throw new Mr;return l.then(p=>e._zod.parse(p,u))}return e._zod.parse(l,u)};e._zod.run=(c,a)=>{if(a.skipChecks)return e._zod.parse(c,a);if(a.direction==="backward"){const l=e._zod.parse({value:c.value,issues:[]},{...a,skipChecks:!0});return l instanceof Promise?l.then(p=>i(p,c,a)):i(l,c,a)}const u=e._zod.parse(c,a);if(u instanceof Promise){if(a.async===!1)throw new Mr;return u.then(l=>s(l,o,a))}return s(u,o,a)}}},{get"~standard"(){return Cu(this,"~standard",Bu(this))},set"~standard"(e){rr(this,"~standard",e)}}),Gu=(e,n)=>e.issues.length?{issues:e.issues.map(t=>eo(t,n,ur()))}:{value:e.value};async function Dd(e,n){const t={async:!0};return Gu(await e._zod.run({value:n,issues:[]},t),t)}function Bu(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return Gu(r,t)}catch{}return Dd(e,n)},vendor:"zod",version:1}}const va=L("$ZodString",(e,n)=>{Ve.init(e,n),e._zod.pattern=n.pattern??xd,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),We=L("$ZodStringFormat",(e,n)=>{qs.init(e,n),va.init(e,n)}),qd=L("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=id),We.init(e,n)}),Ud=L("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=Oc(r))}else n.pattern??(n.pattern=Oc());We.init(e,n)}),Gd=L("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=ad),We.init(e,n)}),Ju=1,xs=2;function Vu(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function Bd(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?Vu(e)||xs:Jd(e,n)}function Jd(e,n){if(!n.normalize&&n.protocol?.source===gd.source&&!/^https?:\/\//i.test(e))return Ju;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??xs}return new URL(e)}catch{return xs}}const Vd=/[\t\n\r]/g;function Ec(e){return e.replace(Vd,"")}function Wd(e,n){return n.lastIndex=0,n.test(e.hostname)}function Kd(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const Hd=L("$ZodURL",(e,n)=>{We.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=Bd(r,n);if(o===Ju){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===xs){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=Ec(r);return}n.hostname&&!Wd(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!Kd(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:Ec(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),Yd=L("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=ud()),We.init(e,n)}),Xd=L("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?rd:od(n.length)),We.init(e,n)}),Qd=L("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=Xp),We.init(e,n)}),em=L("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=Qp),We.init(e,n)}),nm=L("$ZodULID",(e,n)=>{n.pattern??(n.pattern=ed),We.init(e,n)}),tm=L("$ZodXID",(e,n)=>{n.pattern??(n.pattern=nd),We.init(e,n)}),rm=L("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=td),We.init(e,n)}),om=L("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=kd(n)),We.init(e,n)}),sm=L("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=vd),We.init(e,n)}),im=L("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=wd(n)),We.init(e,n)}),am=L("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=sd),We.init(e,n)}),cm=L("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=ld),We.init(e,n)}),um=/^[0-9a-fA-F:.]+$/;function Wu(e){return um.test(e)?Vu(`http://[${e}]`):!1}const lm=L("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=fd),We.init(e,n),e._zod.check=t=>{Wu(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),fm=L("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=pd),We.init(e,n)});function pm(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:Wu(t)}const dm=L("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=dd),We.init(e,n),e._zod.check=t=>{pm(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function Ku(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const Hu=/^[0-9a-zA-Z+/]*={0,2}$/,mm=L("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=Hu),We.init(e,n),e._zod.check=t=>{Ku(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),wa=/^[A-Za-z0-9_-]*$/;function hm(e){if(!wa.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return Ku(t)}const gm=L("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=wa),We.init(e,n),e._zod.check=t=>{hm(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),bm=L("$ZodE164",(e,n)=>{n.pattern??(n.pattern=bd),We.init(e,n)});function ym(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const vm=L("$ZodJWT",(e,n)=>{We.init(e,n),e._zod.check=t=>{ym(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),Yu=L("$ZodNumber",(e,n)=>{Ve.init(e,n),e._zod.pattern=_d,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),wm=L("$ZodNumberFormat",(e,n)=>{Od.init(e,n),Yu.init(e,n)}),km=L("$ZodBoolean",(e,n)=>{Ve.init(e,n),e._zod.pattern=Md,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),xm=L("$ZodUnknown",(e,n)=>{Ve.init(e,n),e._zod.parse=t=>t}),_m=L("$ZodNever",(e,n)=>{Ve.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function Mm(e,n){const t=Mc(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const c=n(s.value);if(c>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[a,u]of Mc(e._zod.def.checks))if(c>a&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,Ai(s.issues,l,e),s}}return o(s,i)}}const zm=e=>Array.isArray(e)?e.length:-1;function Ic(e,n,t){e.issues.length&&n.issues.push(...Ls(t,e.issues)),n.value[t]=e.value}const Sm=L("$ZodArray",(e,n)=>{Ve.init(e,n);const t=ft.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],c=o?.abortEarly;for(let a=0;a<s.length;a++){const u=s[a],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(p=>Ic(p,r,a)));else if(Ic(l,r,a),c&&l.issues.length!==0&&it(l))break}return i.length?Promise.all(i).then(()=>r):r},Mm(e,zm)});function _s(e,n,t,r,o,s){const i=t in r,c=s==="optional";if(!(!i&&c&&o==="optional")){if(e.issues.length){if(o!==void 0&&c&&!i)return;n.issues.push(...Ls(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!c)&&(n.value[t]=void 0):n.value[t]=e.value}}const Pm=[];function Xu(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:Pm,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=pp(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function Qu(e,n,t,r,o,s,i){const c=[],a=o.keySet,u=o.catchall._zod,l=u.def.type,p=u.optin,f=u.optout;let m=0;for(const d in n){if(i&&t.issues.length!==m){if(it(t,m))break;m=t.issues.length}if(a.has(d))continue;if(d==="__proto__"){l==="never"&&c.push(d);continue}if(l==="never"){c.push(d);continue}const g=u.run({value:n[d],issues:[]},r);g instanceof Promise?e.push(g.then(y=>_s(y,t,d,n,p,f))):_s(g,t,d,n,p,f)}return c.length&&t.issues.push({code:"unrecognized_keys",keys:c,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const Om=L("$ZodObject",(e,n)=>{Ve.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=Zs(()=>Xu(n));Le(e,"propValues",u=>{const l=u.def.shape,p={};for(const f in l){const m=l[f]._zod;if(m.values){Object.prototype.hasOwnProperty.call(p,f)||ar(p,f,new Set);for(const d of m.values)p[f].add(d);m.optin!==void 0&&p[f].add(void 0)}}return p});const s=Mo,i=n.catchall;let c;const a=ft.memoizer;a?.attach(e),e._zod.parse=(u,l)=>{c??(c=o.value);const p=u.value;if(!s(p))return u.issues.push({expected:"object",code:"invalid_type",input:p,inst:e}),u;u.value=a?a.alloc(e,u,{},l):{};const f=[],m=c.shape,d=l?.abortEarly;let g=u.issues.length;for(const y of c.allKeys){if(d&&u.issues.length!==g){if(it(u,g))break;g=u.issues.length}if(y==="__proto__")continue;const h=m[y],b=h._zod.optin,w=h._zod.optout,x=h._zod.run({value:p[y],issues:[]},l);x instanceof Promise?f.push(x.then(_=>_s(_,u,y,p,b,w))):_s(x,u,y,p,b,w)}return i?Qu(f,p,u,l,o.value,e,d===!0):f.length?Promise.all(f).then(()=>u):u}}),Em=L("$ZodObjectJIT",(e,n)=>{Om.init(e,n);const t=e._zod.parse,r=Zs(()=>Xu(n)),o=ft.memoizer,s=m=>{const d=r.value,g=d.symbolKeys,y=new Rd(["payload","ctx"],{shape:m,inst:e,memo:o,syms:g}),h=_=>`shape[${_}]._zod.run({ value: input[${_}], issues: [] }, ctx)`,b=(_,v)=>`
          let ${_}_ab = false;
          for (let i = 0; i < ${_}.issues.length; i++) {
            const iss = ${_}.issues[i];
            iss.path = iss.path ? [${v}, ...iss.path] : [${v}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${_}_ab = true;
          }
          if (${_}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;y.write("const input = payload.value;");const w=Object.create(null);let x=0;for(const _ of d.allKeys)w[_]=`key_${x++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const _ of d.allKeys){if(_==="__proto__")continue;const v=w[_],k=typeof _=="symbol"?`syms[${g.indexOf(_)}]`:cp(_),z=`${k} in input`,S=m[_],E=S?._zod?.optin,O=E!==void 0,I=S?._zod?.optout==="optional";if(y.write(`const ${v} = ${h(k)};`),O&&I){const j=E==="optional"?`${v}_present`:`${v}.value !== undefined || ${v}_present`;y.write(`
        const ${v}_present = ${z};
        if (!${v}.issues.length || ${v}_present) {
          if (${v}.issues.length) {${b(v,k)}
          }

          if (${j}) {
            newResult[${k}] = ${v}.value;
          }
        }

      `)}else O?(y.write(`
        if (${v}.issues.length) {${b(v,k)}
        }
      `),E==="defaulted"?y.write(`newResult[${k}] = ${v}.value;`):y.write(`
        if (${v}.value !== undefined || ${z}) {
          newResult[${k}] = ${v}.value;
        }
      `)):y.write(`
        const ${v}_present = ${z};
        if (${v}.issues.length) {${b(v,k)}
        }
        if (!${v}_present && !${v}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${v}_present) {
          newResult[${k}] = ${v}.value;
        }

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const c=Mo,a=!ft.jitless,l=a&&lp.value,p=n.catchall;let f;e._zod.parse=(m,d)=>{f??(f=r.value);const g=m.value;return c(g)?a&&l&&d?.async===!1&&d.jitless!==!0?(i||(i=s(n.shape)),m=i(m,d),p?Qu([],g,m,d,f,e,d?.abortEarly===!0):m):t(m,d):(m.issues.push({expected:"object",code:"invalid_type",input:g,inst:e}),m)}});function Nc(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!it(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>eo(i,r,ur())))}),n)}const el=L("$ZodUnion",(e,n)=>{Ve.init(e,n),Le(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),Le(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),Le(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),Le(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>la(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const c of n.options){const a=c._zod.run({value:r.value,issues:[]},o);if(a instanceof Promise)i.push(a),s=!0;else{if(a.issues.length===0)return a;i.push(a)}}return s?Promise.all(i).then(c=>Nc(c,r,e,o)):Nc(i,r,e,o)}});function Im(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const Nm=L("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,el.init(e,n);const t=e._zod.parse;Le(e,"propValues",o=>{const s={};let i=0;for(const c of o.def.options){const a=c._zod.propValues;if(!a||Object.keys(a).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(c)}"`);a[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(a)){Object.prototype.hasOwnProperty.call(s,u)||ar(s,u,new Set);for(const p of l)s[u].add(p)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=fa(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=Zs(()=>Im(n));e._zod.parse=(o,s)=>{const i=o.value;if(!Mo(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const c=i?.[n.discriminator],a=r.value.get(c);return a&&(c!==void 0||s.direction!=="backward")?a._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),$m=L("$ZodIntersection",(e,n)=>{Ve.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([a,u])=>$c(t,a,u)):$c(t,s,i)}});function Ci(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(zo(e)&&zo(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=Ci(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=Ci(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function $c(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let p;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),p=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const f=String(u.path[0]);s.has(f)||s.set(f,u),p=[f]}else return!1;for(const f of p)r.has(f)||r.set(f,{}),r.get(f)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const c=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(c.length){const u=o?c.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of c)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const a=Ci(n.value,t.value);if(!a.valid){if(it(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(a.mergeErrorPath)}`)}return e.value=a.data,e}const jm=L("$ZodTuple",(e,n)=>{Ve.init(e,n);const t=n.items,r=ft.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const c=[],a=jc(t,"optin"),u=jc(t,"optout");if(!n.rest){if(i.length<a)return o.issues.push({code:"too_small",minimum:a,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),p=n.rest?s?.abortEarly:void 0;let f=!1;for(let m=0;m<t.length;m++){const d=t[m]._zod.run({value:i[m],issues:[]},s);d instanceof Promise?c.push(d.then(g=>{l[m]=g})):(l[m]=d,p&&!f&&d.issues.length&&(f=it(d)))}if(n.rest&&!f){let m=t.length-1;const d=i.slice(t.length);let g=o.issues.length;for(const y of d){if(p&&o.issues.length!==g){if(it(o,g))break;g=o.issues.length}m++;const h=n.rest._zod.run({value:y,issues:[]},s);h instanceof Promise?c.push(h.then(b=>Tc(b,o,m))):Tc(h,o,m)}}return c.length?Promise.all(c).then(()=>Ac(l,o,t,i,u)):Ac(l,o,t,i,u)}});function jc(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function Tc(e,n,t){e.issues.length&&n.issues.push(...Ls(t,e.issues)),n.value[t]=e.value}function Ac(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],c=s<r.length;if(!c&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!c&&s>=o){n.value.length=s;break}n.issues.push(...Ls(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const Tm=L("$ZodEnum",(e,n)=>{Ve.init(e,n);const t=ji(n.entries),r=new Set(t);e._zod.values=r,Le(e,"pattern",o=>{const s=ji(o.def.entries).filter(i=>fp.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>Jr(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),Am=L("$ZodLiteral",(e,n)=>{Ve.init(e,n);const t=new Set(n.values);e._zod.values=t,Le(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?Jr(s):s?Jr(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),Fm=L("$ZodTransform",(e,n)=>{Ve.init(e,n),e._zod.optin="optional",ft.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Ru(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new Mr;return t.value=o,t}});function Fc(e,n){return e.value=n.issues.length?void 0:n.value,e}const nl=L("$ZodOptional",(e,n)=>{Ve.init(e,n),Le(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",Le(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),Le(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${la(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Fc(t,s)):Fc(t,o)}return n.innerType._zod.run(t,r)}}),Cm=L("$ZodExactOptional",(e,n)=>{nl.init(e,n),Le(e,"values",t=>t.def.innerType._zod.values),Le(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),Zm=L("$ZodNullable",(e,n)=>{Ve.init(e,n),Le(e,"optin",t=>t.def.innerType._zod.optin),Le(e,"optout",t=>t.def.innerType._zod.optout),Le(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${la(r.source)}|null)$`):void 0}),Le(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),Rm=L("$ZodDefault",(e,n)=>{Ve.init(e,n),e._zod.optin="defaulted",Le(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Cc(s,n)):Cc(o,n)}});function Cc(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const Lm=L("$ZodPrefault",(e,n)=>{Ve.init(e,n),e._zod.optin="defaulted",Le(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),Dm=L("$ZodNonOptional",(e,n)=>{Ve.init(e,n),Le(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Zc(s,e)):Zc(o,e)}});function Zc(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function Rc(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>eo(o,r,ur()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const qm=L("$ZodCatch",(e,n)=>{Ve.init(e,n),Le(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),Le(e,"optout",t=>t.def.innerType._zod.optout),Le(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Rc(t,s,n,r)):Rc(t,o,n,r)}}),Um=L("$ZodPipe",(e,n)=>{Ve.init(e,n),Le(e,"values",t=>t.def.in._zod.values),Le(e,"optin",t=>t.def.in._zod.optin),Le(e,"optout",t=>t.def.out._zod.optout),Le(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>ns(i,n.in,r)):ns(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>ns(s,n.out,r)):ns(o,n.out,r)}});function ns(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const Gm=L("$ZodReadonly",(e,n)=>{Ve.init(e,n),Le(e,"propValues",t=>t.def.innerType._zod.propValues),Le(e,"values",t=>t.def.innerType._zod.values),Le(e,"optin",t=>t.def.innerType?._zod?.optin),Le(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(Lc):Lc(o)}});function Lc(e){return e.memo||(e.value=Object.freeze(e.value)),e}const Bm=L("$ZodCustom",(e,n)=>{An.init(e,n),Ve.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>Dc(s,t,r,e));Dc(o,t,r,e)}});function Dc(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(So(o))}}class Jm extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const Zi="~memo",qc=[];function tl(e){return e!==null&&typeof e=="object"}function yi(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const rl=new WeakMap,po=0,ls=1,vo=2;function fs(e,n,t){const r=rl.get(e);if(r!==void 0)return r?vo:po;if(n.has(e))return vo;n.add(e);let o=po;const s=l=>{if(o!==vo&&l?._zod){const p=fs(l,n);p>o&&(o=p)}},i=(l,p)=>{let f=po;for(const m of Reflect.ownKeys(l)){const d=Object.getOwnPropertyDescriptor(l,m);if(!d.enumerable)continue;const g=d.get?ls:d.value?._zod?fs(d.value,n):po;g>f&&(f=g)}return f},c=l=>{l>o&&(o=l)},a=e._zod.def;switch(a.type){case"object":{const l=fa(a);c(l?i(l):ls),s(a.catchall);break}case"array":s(a.element);break;case"tuple":for(const l of a.items)s(l);s(a.rest);break;case"record":case"map":s(a.keyType),s(a.valueType);break;case"set":s(a.valueType);break;case"union":for(const l of a.options)s(l);break;case"intersection":s(a.left),s(a.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(a.innerType);break;case"pipe":s(a.in),s(a.out);break;case"function":s(a.input),s(a.output);break;case"lazy":{const l=a._cachedInner??void 0;c(l?fs(l,n):ls);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in a){const p=Object.getOwnPropertyDescriptor(a,l);if(!p||p.get)continue;const f=p.value;if(!(!f||typeof f!="object")){if(f._zod)s(f);else if(Array.isArray(f))for(const m of f)s(m)}}}return n.delete(e),Vm(e,o)}function Vm(e,n){return n!==ls&&rl.set(e,n===vo),n}function Wm(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let ts;const rs=[],Km={alloc(e,n,t){const r=ts;if(!r)return t;ts=void 0;const o={value:t,issues:null};return r.set(n.value,o),rs.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&Ym(s,o.value))throw new Jm;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,c=(a,u)=>{if(t===void 0){const h=fs(e,new Set);if(h===po)return e._zod.parse=i,e._zod.run===c&&(e._zod.run=i),i(a,u);h===vo||r?t=!0:r=!0}const l=a.value;if(!tl(l))return i(a,u);let p=u[Zi];p||(p={buckets:new WeakMap,backEdges:void 0},u[Zi]=p);let f;o===u?f=s:(f=Wm(p,e),o=u,s=f);const m=f.get(l);if(m)return a.value=m.value,m.issues?m.issues.length&&a.issues.push(...yi(m.issues)):(a.memo=!0,p.backEdges??(p.backEdges=new WeakSet),p.backEdges.add(m.value)),a;ts=f;const d=rs.length,g=i(a,u);ts=void 0;const y=rs.length>d?rs.pop():void 0;return g instanceof Promise?g.then(h=>(y&&(y.issues=h.issues.length?yi(h.issues):qc),h)):(y&&(y.issues=g.issues.length?yi(g.issues):qc),g)};e._zod.parse=c,e._zod.run===i&&(e._zod.run=c)})}};function Hm(){return Km}function Ym(e,n){const t=e[Zi]?.backEdges;return t!==void 0&&tl(n)&&t.has(n)}const Xm=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),c=xp(s.input),a=o(c,s.input);return`Invalid input: expected ${i}, received ${a}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Tu(s.values[0])}`:`Invalid option: expected one of ${xc(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",c=n(s.origin);return c?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${c.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",c=n(s.origin);return c?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${c.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${xc(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(c=>`'${c}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function Qm(){return{localeError:Xm()}}var Uc;class eh{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function nh(){return new eh}(Uc=globalThis).__zod_globalRegistry??(Uc.__zod_globalRegistry=nh());const mo=globalThis.__zod_globalRegistry;function ol(e){return e.checks&&(e.checks=[...e.checks]),e}function th(e,n){return new e(ol({type:"string",...te(n)}))}function rh(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...te(n)})}function oh(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...te(n)})}function sh(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...te(n)})}function ih(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...te(n)})}function ah(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...te(n)})}function ch(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...te(n)})}function uh(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...te(n)})}function lh(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...te(n)})}function fh(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...te(n)})}function ph(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...te(n)})}function dh(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...te(n)})}function mh(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...te(n)})}function hh(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...te(n)})}function gh(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...te(n)})}function bh(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...te(n)})}function yh(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...te(n)})}function vh(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...te(n)})}function wh(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...te(n)})}function kh(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...te(n)})}function xh(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...te(n)})}function _h(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...te(n)})}function Mh(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...te(n)})}function zh(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...te(n)})}function Sh(e,n){return new e({type:"string",format:"date",check:"string_format",...te(n)})}function Ph(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...te(n)})}function Oh(e,n){return new e({type:"string",format:"duration",check:"string_format",...te(n)})}function Eh(e,n){return new e(ol({type:"number",checks:[],...te(n)}))}function Ih(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...te(n)})}function Nh(e,n){return new e({type:"boolean",...te(n)})}function $h(e){return new e({type:"unknown"})}function jh(e,n){return new e({type:"never",...te(n)})}function Gc(e,n){return new qu({check:"less_than",...te(n),value:e,inclusive:!1})}function vi(e,n){return new qu({check:"less_than",...te(n),value:e,inclusive:!0})}function Bc(e,n){return new Uu({check:"greater_than",...te(n),value:e,inclusive:!1})}function wi(e,n){return new Uu({check:"greater_than",...te(n),value:e,inclusive:!0})}function Jc(e,n){return new Pd({check:"multiple_of",...te(n),value:e})}function sl(e,n){return new Ed({check:"max_length",...te(n),maximum:e})}function Ms(e,n){return new Id({check:"min_length",...te(n),minimum:e})}function il(e,n){return new Nd({check:"length_equals",...te(n),length:e})}function Th(e,n){return new $d({check:"string_format",format:"regex",...te(n),pattern:e})}function Ah(e){return new jd({check:"string_format",format:"lowercase",...te(e)})}function Fh(e){return new Td({check:"string_format",format:"uppercase",...te(e)})}function Ch(e,n){return new Ad({check:"string_format",format:"includes",...te(n),includes:e})}function Zh(e,n){return new Fd({check:"string_format",format:"starts_with",...te(n),prefix:e})}function Rh(e,n){return new Cd({check:"string_format",format:"ends_with",...te(n),suffix:e})}function no(e){return new Zd({check:"overwrite",tx:e})}function Lh(e){return no(n=>n.normalize(e))}function Dh(){return no(e=>e.trim())}function qh(){return no(e=>e.toLowerCase())}function Uh(){return no(e=>e.toUpperCase())}function Gh(){return no(e=>up(e))}function Bh(e,n,t){return new e({type:"array",element:n,...te(t)})}function Jh(e,n,t){return new e({type:"custom",check:"custom",fn:n,...te(t)})}function Vh(e,n){const t=Wh(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(So(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(So(s))}},e(r.value,r)),n);return t}function Wh(e,n){const t=new An({check:"custom",...te(n)});return t._zod.check=e,t}function wo(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&ar(e,r,t[r]);return e}function al(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??mo,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function or(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function vn(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const c=e._zod.toJSONSchema?.();if(c)i.schema=c;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const f=i.schema,m=n.processors[o.type];if(!m)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);m(e,n,f,l)}const p=e._zod.parent;p&&(i.ref||(i.ref=p),vn(p,n,l),n.seen.get(p).isParent=!0)}const a=n.metadataRegistry.get(e);return a&&wo(i.schema,a),n.io==="input"&&En(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function Vc(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function cl(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const c=e.metadataRegistry.get(i[0])?.id;if(c){const a=r.get(c);if(a&&a!==i[0])throw new Error(`Duplicate schema id "${c}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(c,i[0])}}const o=i=>{const c=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const p=e.external.registry.get(i[0])?.id,f=e.external.uri??(d=>d);if(p)return{ref:f(p)};const m=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=m,{defId:m,ref:`${f("__shared")}#/${c}/${Vc(m)}`}}const a="#",u=`${a}/${c}/`;if(i[1]===t&&!i[1].schema.id)return{ref:a};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+Vc(l)}},s=i=>{if(i[1].schema.$ref)return;const c=i[1],{ref:a,defId:u}=o(i);c.def={...c.schema},u&&(c.defId=u);const l=c.schema;for(const p in l)delete l[p];l.$ref=a};if(e.cycles==="throw")for(const i of e.seen.entries()){const c=i[1];if(c.cycle)throw new Error(`Cycle detected: #/${c.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const c=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(c.cycle){s(i);continue}c.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function ul(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;ul(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const ll=new Set(["type","properties","required","additionalProperties"]),Wc=["oneOf","anyOf"];function Kc(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function Ri(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!ll.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const c=[];for(const u of n){const l=u.properties?.[i]??Kc(u);l!=null&&(c.some(p=>JSON.stringify(p)===JSON.stringify(l))||c.push(l))}const a=c.length===1?c[0]:Ri(c)??{allOf:c};ar(t,i,a)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const c=Kc(i);c&&!s.some(a=>JSON.stringify(a)===JSON.stringify(c))&&s.push(c)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function Kh(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of ll)if(o in e)return;const t=n.filter(o=>Wc.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=Ri(n);else{const o=t[0],s=Wc.find(a=>Array.isArray(o[a]));if(Object.keys(o).length!==1)return;const i=n.filter(a=>a!==o),c=o[s].map(a=>Ri([...i,a]));if(c.some(a=>!a))return;r={[s]:c}}r&&(delete e.allOf,wo(e,r))}function fl(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=c=>{const a=e.seen.get(c);if(a.ref===null)return;const u=a.def??a.schema,l={...u},p=a.ref;if(a.ref=null,p){r(p);const m=e.seen.get(p),d=m.schema;if(d.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(d)):wo(u,d),wo(u,l),c._zod.parent===p)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(d.$ref&&m.def)for(const y in u)y==="$ref"||y==="allOf"||y in m.def&&JSON.stringify(u[y])===JSON.stringify(m.def[y])&&delete u[y]}const f=c._zod.parent;if(f&&f!==p){r(f);const m=e.seen.get(f);if(m?.schema.$ref&&(u.$ref=m.schema.$ref,m.def))for(const d in u)d==="$ref"||d==="allOf"||d in m.def&&JSON.stringify(u[d])===JSON.stringify(m.def[d])&&delete u[d]}e.override({zodSchema:c,jsonSchema:u,path:a.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const c of[...e.seen.entries()].reverse())r(c[0]);if(e.target!=="openapi-3.0")for(const c of e.seen.entries())ul(c[1].def??c[1].schema);for(const c of e.deferred)c();if(e.intersections.length){const c=new Map;for(const a of e.seen.values())for(const u of[a.schema,a.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const p=c.get(l);p?p.push(u):c.set(l,[u])}for(const a of e.intersections)for(const u of c.get(a)??[])Kh(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const c=e.external.registry.get(n)?.id;if(!c)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(c)}wo(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const c of e.seen.entries()){const a=c[1];a.def&&a.defId&&(a.def.id===a.defId&&delete a.def.id,ar(i,a.defId,a.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const c=JSON.parse(JSON.stringify(o));return Object.defineProperty(c,"~standard",{value:{...n["~standard"],jsonSchema:{input:zs(n,"input",e.processors),output:zs(n,"output",e.processors)}},enumerable:!1,writable:!1}),c}catch{throw new Error("Error converting schema to JSON.")}}function En(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return En(r.element,t);if(r.type==="set")return En(r.valueType,t);if(r.type==="lazy")return En(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return En(r.innerType,t);if(r.type==="intersection")return En(r.left,t)||En(r.right,t);if(r.type==="record"||r.type==="map")return En(r.keyType,t)||En(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:En(r.in,t)||En(r.out,t);if(r.type==="object"){for(const o in r.shape)if(En(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(En(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(En(o,t))return!0;return!!(r.rest&&En(r.rest,t))}return!1}const Hh=(e,n={})=>t=>{const r=al({...t,processors:n});return vn(e,r),cl(r,e),fl(r,e)},zs=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=al({...o??{},target:s,io:n,processors:t});return vn(e,i),cl(i,e),fl(i,e)},Vr=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},Wr=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},Hc=(e,n)=>{Vr(e,"minimum",n),Wr(e,"maximum",n)},pl=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},dl=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},ml=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},hl=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},Yc=(e,n)=>Vr(e,"minimum",n.minimum),Xc=(e,n)=>Wr(e,"maximum",n.maximum),Qc=e=>(n,t)=>{hl(n,t.format);const[r,o]=e[t.format];Vr(n,"minimum",r),Wr(n,"maximum",o)},Yh={greater_than:(e,n)=>Vr(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>Wr(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>pl(e,n.value),number_format:Qc(Au),bigint_format:Qc(dp),min_length:Yc,max_length:Xc,length_equals:(e,n)=>Hc(e,n.length),min_size:Yc,max_size:Xc,size_equals:(e,n)=>Hc(e,n.size),string_format:(e,n)=>{hl(e,n.format),n.pattern&&dl(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>ml(e,n.mime)};function at(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)Yh[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&Vr(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&Vr(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&Wr(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&Wr(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&pl(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&ml(n,o.mime);for(const s of o.patterns??[])dl(n,s);return n}const Xh={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},Qh=new Map([[Hu,md],[wa,hd]]),e0=e=>Qh.get(e)??e,n0=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:c,patterns:a,contentEncoding:u,laxFormat:l}=at(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),c&&(o.format=Xh[c]??c,o.format===""&&delete o.format,(c==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),a&&a.size>0){const p=[...a].map(e0);p.length===1?o.pattern=p[0].source:p.length>1&&(o.allOf=[...p.map(f=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:f.source}))])}},t0=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:c,exclusiveMaximum:a,exclusiveMinimum:u,isInt:l}=at(e);o.type=l?"integer":"number";const p=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),f=typeof a=="number"&&a<=(i??Number.POSITIVE_INFINITY),m=n.target==="draft-04"||n.target==="openapi-3.0";if(p?m?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),f?m?(o.maximum=a,o.exclusiveMaximum=!0):o.exclusiveMaximum=a:typeof i=="number"&&(o.maximum=i),c){const d=new Set;for(const h of c)Number.isFinite(h)&&h!==0?d.add(Math.abs(h)):or(e,n,o,r,`A multipleOf divisor of ${h} cannot be represented in JSON Schema`);const[g,...y]=d;g!==void 0&&(o.multipleOf=g),y.length&&(o.allOf=[...o.allOf??[],...y.map(h=>({multipleOf:h}))])}},r0=(e,n,t,r)=>{t.type="boolean"},o0=(e,n,t,r)=>{t.not={}},s0=(e,n,t,r)=>{},i0=(e,n,t,r)=>{const o=e._zod.def,s=ji(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},a0=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(or(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(or(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},c0=(e,n,t,r)=>{or(e,n,t,r,"Custom types cannot be represented in JSON Schema")},u0=(e,n,t,r)=>{or(e,n,t,r,"Transforms cannot be represented in JSON Schema")},l0=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:c}=at(e);typeof i=="number"&&(o.minItems=i),typeof c=="number"&&(o.maxItems=c),o.type="array",o.items=vn(s.element,n,{...r,path:[...r.path,"items"]})};function Ss(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?Ss(n.out):n.type==="catch"?Ss(n.innerType):e._zod.optin}const f0=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&or(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)ar(o.properties,u,vn(i[u],n,{...r,path:[...r.path,"properties",u]}));const a=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?Ss(l)===void 0:l._zod.optout===void 0)&&a.push(u)}a.length>0&&(o.required=a),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=vn(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},p0=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((c,a)=>vn(c,n,{...r,path:[...r.path,s?"oneOf":"anyOf",a]}));s?t.oneOf=i:t.anyOf=i},d0=(e,n,t,r)=>{const o=e._zod.def,s=vn(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=vn(o.right,n,{...r,path:[...r.path,"allOf",1]}),c=u=>"allOf"in u&&Object.keys(u).length===1,a=[...c(s)?s.allOf:[s],...c(i)?i.allOf:[i]];t.allOf=a,n.intersections.push(a)},m0=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",c=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",a=s.items.map((g,y)=>vn(g,n,{...r,path:[...r.path,i,y]})),u=s.rest?vn(s.rest,n,{...r,path:[...r.path,c,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const g=s.items[l-1];if(!(n.io==="input"?Ss(g)!==void 0:g._zod.optout==="optional"))break;l--}const p=s.items.length,f=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=a,f?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):n.target==="openapi-3.0"?(o.items={anyOf:a},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):(o.items=a,f?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),f&&(o.maxItems=p));const{minimum:m,maximum:d}=at(e);typeof m=="number"&&(o.minItems=m),typeof d=="number"&&(o.maxItems=d)},h0=(e,n,t,r)=>{const o=e._zod.def,s=vn(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},g0=(e,n,t,r)=>{const o=e._zod.def;vn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},ka=Symbol();function gl(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(c,a)=>typeof a!="bigint"?a:(s=!0,null));return s?(or(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),ka):JSON.parse(i)}const b0=(e,n,t,r)=>{const o=e._zod.def;vn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=gl(o.defaultValue,e,n,t,r);i!==ka&&(t.default=i)},y0=(e,n,t,r)=>{const o=e._zod.def;vn(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=gl(o.defaultValue,e,n,t,r);i!==ka&&(t._prefault=i)},v0=(e,n,t,r)=>{const o=e._zod.def;vn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{or(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},w0=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;vn(i,n,r);const c=n.seen.get(e);c.ref=i},k0=(e,n,t,r)=>{const o=e._zod.def;vn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},bl=(e,n,t,r)=>{const o=e._zod.def;vn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},eu=new WeakSet([Object.prototype,Error.prototype]);function os(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const x0=(e,n)=>{Ap.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);eu.has(t)||(eu.add(t),os(t,"format",r=>o=>Zp(r,o)),os(t,"flatten",r=>o=>Cp(r,o)),os(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,Ti,2)}),os(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,Ti,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Wn=L("ZodError",x0,void 0,{Parent:Error}),_0=ma(Wn),M0=ha(Wn),z0=ga(Wn),S0=ba(Wn),P0=Gp(Wn),O0=Bp(Wn),E0=Jp(Wn),I0=Vp(Wn),N0=Wp(Wn),$0=Kp(Wn),j0=Hp(Wn),T0=Yp(Wn);function A0(){ft.localeError||ur(Qm())}function Us(){ft.memoizer||ur({memoizer:Hm()})}const Ye=L("ZodType",(e,n)=>(A0(),Ve.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(Dn(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return cr(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(Ag(e,n))},superRefine(e,n){return this.check(Fg(e,n))},overwrite(e){return this.check(no(e))},optional(){return tu(this)},exactOptional(){return xg(this)},nullable(){return ru(this)},nullish(){return tu(ru(this))},nonoptional(e){return Og(this,e)},array(){return Po(this)},or(e){return dg([this,e])},and(e){return bg(this,e)},transform(e){return ou(this,kg(e))},default(e){return zg(this,e)},prefault(e){return Pg(this,e)},catch(e){return Ig(this,e)},pipe(e){return ou(this,e)},readonly(){return jg(this)},describe(e){const n=this.clone();return mo.add(n,{description:e}),n},meta(...e){if(e.length===0)return mo.get(this);const n=this.clone();return mo.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return Cu(this,"~standard",{...Bu(this),jsonSchema:{input:zs(this,"input"),output:zs(this,"output")}})},set"~standard"(e){rr(this,"~standard",e)},parse:function e(n,t){return _0(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await M0(this,n,t,{callee:e})},safeParse(e,n){return z0(this,e,n)},async safeParseAsync(e,n){return S0(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){rr(this,"spa",e)},validate(e,n){return Dp(this,e,n)},validateAsync(e,n){return Up(this,e,n)},encode:function e(n,t){return P0(this,n,t,{callee:e})},decode:function e(n,t){return O0(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await E0(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await I0(this,n,t,{callee:e})},safeEncode(e,n){return N0(this,e,n)},safeDecode(e,n){return $0(this,e,n)},async safeEncodeAsync(e,n){return j0(this,e,n)},async safeDecodeAsync(e,n){return T0(this,e,n)},toJSONSchema(e){return Hh(this,{})(e)},get description(){return mo.get(this)?.description},get _def(){return this._zod.def}}),yl=L("_ZodString",(e,n)=>{va.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>n0(e,t,r)},Zu({format:e=>at(e).format??null,minLength:e=>at(e).minimum??null,maxLength:e=>at(e).maximum??null},{regex(...e){return this.check(Th(...e))},includes(...e){return this.check(Ch(...e))},startsWith(...e){return this.check(Zh(...e))},endsWith(...e){return this.check(Rh(...e))},min(...e){return this.check(Ms(...e))},max(...e){return this.check(sl(...e))},length(...e){return this.check(il(...e))},nonempty(...e){return this.check(Ms(1,...e))},lowercase(e){return this.check(Ah(e))},uppercase(e){return this.check(Fh(e))},trim(){return this.check(Dh())},normalize(...e){return this.check(Lh(...e))},toLowerCase(){return this.check(qh())},toUpperCase(){return this.check(Uh())},slugify(){return this.check(Gh())}})),F0=L("ZodString",(e,n)=>{va.init(e,n),yl.init(e,n)},{email(e){return this.check(rh(D0,e))},url(e){return this.check(uh(U0,e))},jwt(e){return this.check(Mh(og,e))},emoji(e){return this.check(lh(G0,e))},guid(e){return this.check(oh(q0,e))},uuid(e){return this.check(sh(ss,e))},uuidv4(e){return this.check(ih(ss,e))},uuidv6(e){return this.check(ah(ss,e))},uuidv7(e){return this.check(ch(ss,e))},nanoid(e){return this.check(fh(B0,e))},cuid(e){return this.check(ph(J0,e))},cuid2(e){return this.check(dh(V0,e))},ulid(e){return this.check(mh(W0,e))},base64(e){return this.check(kh(ng,e))},base64url(e){return this.check(xh(tg,e))},xid(e){return this.check(hh(K0,e))},ksuid(e){return this.check(gh(H0,e))},ipv4(e){return this.check(bh(Y0,e))},ipv6(e){return this.check(yh(X0,e))},cidrv4(e){return this.check(vh(Q0,e))},cidrv6(e){return this.check(wh(eg,e))},e164(e){return this.check(_h(rg,e))},datetime(e){return this.check(zh(C0,e))},date(e){return this.check(Sh(Z0,e))},time(e){return this.check(Ph(R0,e))},duration(e){return this.check(Oh(L0,e))}});function vl(e){return th(F0,e)}const Xe=L("ZodStringFormat",(e,n)=>{We.init(e,n),yl.init(e,n)}),C0=L("ZodISODateTime",(e,n)=>{om.init(e,n),Xe.init(e,n)}),Z0=L("ZodISODate",(e,n)=>{sm.init(e,n),Xe.init(e,n)}),R0=L("ZodISOTime",(e,n)=>{im.init(e,n),Xe.init(e,n)}),L0=L("ZodISODuration",(e,n)=>{am.init(e,n),Xe.init(e,n)}),D0=L("ZodEmail",(e,n)=>{Gd.init(e,n),Xe.init(e,n)}),q0=L("ZodGUID",(e,n)=>{qd.init(e,n),Xe.init(e,n)}),ss=L("ZodUUID",(e,n)=>{Ud.init(e,n),Xe.init(e,n)}),U0=L("ZodURL",(e,n)=>{Hd.init(e,n),Xe.init(e,n)}),G0=L("ZodEmoji",(e,n)=>{Yd.init(e,n),Xe.init(e,n)}),B0=L("ZodNanoID",(e,n)=>{Xd.init(e,n),Xe.init(e,n)}),J0=L("ZodCUID",(e,n)=>{Qd.init(e,n),Xe.init(e,n)}),V0=L("ZodCUID2",(e,n)=>{em.init(e,n),Xe.init(e,n)}),W0=L("ZodULID",(e,n)=>{nm.init(e,n),Xe.init(e,n)}),K0=L("ZodXID",(e,n)=>{tm.init(e,n),Xe.init(e,n)}),H0=L("ZodKSUID",(e,n)=>{rm.init(e,n),Xe.init(e,n)}),Y0=L("ZodIPv4",(e,n)=>{cm.init(e,n),Xe.init(e,n)}),X0=L("ZodIPv6",(e,n)=>{lm.init(e,n),Xe.init(e,n)}),Q0=L("ZodCIDRv4",(e,n)=>{fm.init(e,n),Xe.init(e,n)}),eg=L("ZodCIDRv6",(e,n)=>{dm.init(e,n),Xe.init(e,n)}),ng=L("ZodBase64",(e,n)=>{mm.init(e,n),Xe.init(e,n)}),tg=L("ZodBase64URL",(e,n)=>{gm.init(e,n),Xe.init(e,n)}),rg=L("ZodE164",(e,n)=>{bm.init(e,n),Xe.init(e,n)}),og=L("ZodJWT",(e,n)=>{vm.init(e,n),Xe.init(e,n)}),wl=L("ZodNumber",(e,n)=>{Yu.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>t0(e,t,r,o),e.isFinite=!0},Zu({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=at(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=at(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=at(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>at(e).format??null},{gt(e,n){return this.check(Bc(e,n))},gte(e,n){return this.check(wi(e,n))},min(e,n){return this.check(wi(e,n))},lt(e,n){return this.check(Gc(e,n))},lte(e,n){return this.check(vi(e,n))},max(e,n){return this.check(vi(e,n))},int(e){return this.check(Li(e))},safe(e){return this.check(Li(e))},positive(e){return this.check(Bc(0,e))},nonnegative(e){return this.check(wi(0,e))},negative(e){return this.check(Gc(0,e))},nonpositive(e){return this.check(vi(0,e))},multipleOf(e,n){return this.check(Jc(e,n))},step(e,n){return this.check(Jc(e,n))},finite(){return this}}));function sg(e){return Eh(wl,e)}const ig=L("ZodNumberFormat",(e,n)=>{wm.init(e,n),wl.init(e,n)});function Li(e){return Ih(ig,e)}const ag=L("ZodBoolean",(e,n)=>{km.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>r0(e,t,r)});function cg(e){return Nh(ag,e)}const ug=L("ZodUnknown",(e,n)=>{xm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>s0()});function nu(){return $h(ug)}const lg=L("ZodNever",(e,n)=>{_m.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>o0(e,t,r)});function kl(e){return jh(lg,e)}const fg=L("ZodArray",(e,n)=>{Us(),Sm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>l0(e,t,r,o),e.element=n.element},{min(e,n){return this.check(Ms(e,n))},nonempty(e){return this.check(Ms(1,e))},max(e,n){return this.check(sl(e,n))},length(e,n){return this.check(il(e,n))},unwrap(){return this.element}});function Po(e,n){return Bh(fg,e,n)}const xl=L("ZodObject",(e,n)=>{Us(),Em.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>f0(e,t,r,o),Pp(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return pn(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Dn(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Dn(this._zod.def,{catchall:nu()}))},loose(){return this.clone(Dn(this._zod.def,{catchall:nu()}))},strict(){return this.clone(Dn(this._zod.def,{catchall:kl()}))},strip(){return this.clone(Dn(this._zod.def,{catchall:void 0}))},extend(e){return gp(this,e)},safeExtend(e){return bp(this,e)},merge(e){return yp(this,e)},pick(e){return mp(this,e)},omit(e){return hp(this,e)},partial(...e){return _c(xa,this,e[0])},exactPartial(...e){return _c(Ml,this,e[0],"exactPartial")},required(...e){return vp(zl,this,e[0])}});function pg(e,n){const t={type:"object",shape:e??{},...te(n)};return new xl(t)}function zn(e,n){return new xl({type:"object",shape:e,catchall:kl(),...te(n)})}const _l=L("ZodUnion",(e,n)=>{el.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>p0(e,t,r,o),e.options=n.options});function dg(e,n){return new _l({type:"union",options:e,...te(n)})}const mg=L("ZodDiscriminatedUnion",(e,n)=>{_l.init(e,n),Nm.init(e,n)});function hg(e,n,t){return new mg({type:"union",options:n,discriminator:e,...te(t)})}const gg=L("ZodIntersection",(e,n)=>{$m.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>d0(e,t,r,o)});function bg(e,n){return new gg({type:"intersection",left:e,right:n})}const yg=L("ZodTuple",(e,n)=>{Us(),jm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>m0(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new xa({type:"optional",innerType:n}))})}});function Dt(e,n,t){const r=n instanceof Ve,o=r?t:n,s=r?n:null;return new yg({type:"tuple",items:e,rest:s,...te(o)})}const Di=L("ZodEnum",(e,n)=>{Tm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(r,o,s)=>i0(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new Di({...n,checks:[],...te(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new Di({...n,checks:[],...te(o),entries:s})}});function pn(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new Di({type:"enum",entries:t,...te(n)})}const vg=L("ZodLiteral",(e,n)=>{Am.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>a0(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function Sn(e,n){return new vg({type:"literal",values:Array.isArray(e)?e:[e],...te(n)})}const wg=L("ZodTransform",(e,n)=>{Us(),Fm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>u0(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Ru(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(So(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(So(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function kg(e){return new wg({type:"transform",transform:e})}const xa=L("ZodOptional",(e,n)=>{nl.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>bl(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function tu(e){return new xa({type:"optional",innerType:e})}const Ml=L("ZodExactOptional",(e,n)=>{Cm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>bl(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function xg(e){return new Ml({type:"optional",innerType:e})}const _g=L("ZodNullable",(e,n)=>{Zm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>h0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function ru(e){return new _g({type:"nullable",innerType:e})}const Mg=L("ZodDefault",(e,n)=>{Rm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>b0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function zg(e,n){return new Mg({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():ju(n)}})}const Sg=L("ZodPrefault",(e,n)=>{Lm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>y0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Pg(e,n){return new Sg({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():ju(n)}})}const zl=L("ZodNonOptional",(e,n)=>{Dm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>g0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Og(e,n){return new zl({type:"nonoptional",innerType:e,...te(n)})}const Eg=L("ZodCatch",(e,n)=>{qm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>v0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function Ig(e,n){return new Eg({type:"catch",innerType:e,catchValue:typeof n=="function"?n:Ep(n)})}const Ng=L("ZodPipe",(e,n)=>{Um.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>w0(e,t,r,o),e.in=n.in,e.out=n.out});function ou(e,n){return new Ng({type:"pipe",in:e,out:n})}const $g=L("ZodReadonly",(e,n)=>{Gm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>k0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function jg(e){return new $g({type:"readonly",innerType:e})}const Tg=L("ZodCustom",(e,n)=>{Bm.init(e,n),Ye.init(e,n),e._zod.processJSONSchema=(t,r,o)=>c0(e,t,r,o)});function Ag(e,n={}){return Jh(Tg,e,n)}function Fg(e,n){return Vh(e,n)}const It={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},st={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.385,.605,.341],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:Me(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:ki("Rock–Paper–Scissors",1),good:ki("Good RPS",.5),bad:ki("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},qi=e=>e==="costlySignaling"?60:20;function ki(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const Sl={rep:"Replicator",projection:"Projection",br:"Best-Response",logit:"Logit",bnn:"BNN",smith:"Smith",entropy:"Regularized replicator",imit:"Imitative logit"},_a={...Sl,may:"Maynard Smith"},Ps={ftrl:"Hedge (Exponential weights)",prox:"Hedge-Prox (Hedge + Mirror-Prox)",pg:"Projected Gradient"},Ui={square:[[0,1,3,2]],simplex:[[0,1,2]],prism:[[0,2,4],[1,3,5],[2,3,5,4],[0,1,5,4],[0,1,3,2]],cube:[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]]};function lt(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>It[e][2],i=()=>r()?1:e==="cube"?3:2,c=()=>r()?3:t()?6:2**i();function a(h){return h.length===s().length&&h.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||h[0]+h[1]<=1+1e-12)&&(!r()||Math.abs(jt(h)-1)<=1e-12)}function u(h){return h.every(b=>b>0&&b<1)&&(!t()||h[0]+h[1]<.9999999)}function l(h){return r()?[h]:t()?[h>>1,h%2]:Me(i()).map(b=>h>>i()-1-b&1)}function p(h){const b=l(h);return r()?Me(3).map(w=>+(h===w)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const f=h=>[1-h,h],m=h=>r()?[h]:t()?[[h[0],h[1],Math.max(0,1-h[0]-h[1])],f(h[2])]:h.map(f),d=h=>r()?h[0]:t()?[h[0][0],h[0][1],h[1][1]]:h.map(b=>b[1]);function g(h){if(r()){const w=Kf(h);return jt(w)>0?w:[1/3,1/3,1/3]}const b=h.map(w=>ke(w));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(h,b,w=0){const x=h*(r()?3:2)+b;return i()===3?2*x+w:x}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:c,actions:l,vertex:p,probs:m,flatten:d,validPoint:a,interior:u,safe:g,payoffIndex:y}}const Pl="#155ed0",Cg={field:"#aaaaaa",sink:"#00845f",rest:Pl},Gi={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},Ro={trace:["Highlighted orbit","orbit","purple",1.5,100],orbits:["Other orbits","wave","nbBlue",.75,100],tracker:["Playback marker","play","purple",5.5,100],start:["Initial points","target","nbBlue",3,95],field:["Vector field","vector","custom",1,100],ne:["Nash equilibria","marker","nbRed",3.5,100],sink:["Sink equilibria","marker","custom",6,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",14,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",14,100]},Ma=()=>Object.fromEntries(Object.entries(Ro).map(([e,n])=>[e,{show:e!=="field"&&e!=="payoffLabels",ink:n[2],custom:Cg[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),Oo={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},Ol={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},za=e=>({theta:75,phi:e==="cube"?60:30,roll:0,scale:1}),Os=1,Eo="hybrid-preview-1",Sa="matching-pennies-rk4-1",El="square-replicator-rk4-1",Pa="outside-option-rk4-1",Il="prism-replicator-rk4-1",Nl="cube-replicator-rk4-1",$l="simplex-replicator-rk4-1",Oa="regularized-replicator-rk4-1",Ea="imitative-logit-rk4-1",Ia="logit-rk4-1",Gs="smith-rk4-1",Bs="bnn-rk4-1",Js="projection-rk4-1",Vs="best-response-events-1",Es="maynard-smith-rk4-1",Na="ftrl-entropy-1",$a="mirror-prox-entropy-1",Ws="projected-gradient-1",jl=[Eo,Sa,El,Pa,Il,Nl,$l,Oa,Ea,Ia,Gs,Bs,Js,Vs,Es,Na,$a,Ws],Ze=(e,n)=>sg().min(e).max(n),rt=(e,n)=>Li().min(e).max(n),Mn=cg(),gr=vl().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),Lr=e=>pn(Object.keys(e)),Zg=Ze(-999,999),qt=e=>Po(Zg).length(e),Tl=gr.refine(e=>e.trim().length>0,"Missing game name"),is={preset:Lr(st).optional(),name:Tl},Fr=Sn(2),xi=Sn(3),ho=hg("kind",[zn({...is,kind:Sn("square"),dimensions:Dt([Fr,Fr]),coordinates:Sn("bottom,right"),payoffs:Dt([qt(4),qt(4)])}),zn({...is,kind:Sn("prism"),dimensions:Dt([xi,Fr]),coordinates:Sn("top,middle,right"),payoffs:Dt([qt(6),qt(6)])}),zn({...is,kind:Sn("cube"),dimensions:Dt([Fr,Fr,Fr]),coordinates:Sn("bottom,right,back"),payoffs:Dt([qt(8),qt(8),qt(8)]),adjT:Ze(-100,100).optional()}),zn({...is,kind:Sn("simplex"),dimensions:Dt([xi,xi]),coordinates:Sn("top,middle,bottom"),payoffs:Dt([qt(9)])})]).superRefine((e,n)=>{e.preset&&st[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function Bi(e){const{name:n,shape:t,a:r}=st[e];return Al(t,{preset:e,name:n,payoffs:r})}function Rg(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return Al(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function Al(e,n){switch(e){case"square":return ho.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return ho.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return ho.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return ho.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function Io(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(st[e.preset].a)}function Lg(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0)}function ja(e,n){return n.method==="steps"&&n.rule==="ftrl"?Na:n.method==="steps"&&n.rule==="prox"?$a:n.method==="steps"&&n.rule==="pg"?Ws:n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?Es:Eo:n.method==="flow"&&n.flow==="bnn"?Bs:n.method==="flow"&&n.flow==="smith"?Gs:n.method==="flow"&&n.flow==="projection"?Js:n.method==="flow"&&n.flow==="br"?Vs:n.method==="flow"&&n.flow==="logit"?Ia:n.method==="flow"&&n.flow==="imit"?Ea:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?Oa:Lg(n)?e.kind==="simplex"?$l:e.kind==="cube"?Nl:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(st.outside.a)?Pa:Il:e.preset==="pennies"&&!Io(e)?Sa:El:Eo}const su=rt(1,9999),iu=Po(Ze(0,1)).min(2).max(3),Jt=zn({show:Mn,ink:Lr(Gi),custom:vl().regex(/^#[0-9a-f]{6}$/i),alpha:rt(0,100),size:Ze(.25,5),dash:pn(["solid","dashed","dotted"]),marker:pn(["ring","disc","diamond","square"]),scheme:pn(["Flat","Ocean","Solar"])}),uo=Jt.extend({size:Ze(1,13)}),au=Jt.extend({size:Ze(9,20)}),Dg=zn({trace:Jt.extend({initial:Mn}),orbits:Jt,field:Jt,start:uo,tracker:uo,ne:uo,sink:uo.optional(),rest:uo,response:Jt.extend({size:Ze(5,26)}),weight:au,border:Jt,grid:Jt,payoffLabels:au}),Fl=1e3,ht=128,Cl={dynamics:zn({method:pn(["flow","steps"]),flow:Lr(_a),lambda:Ze(0,100),temp:Ze(.01,100),horizon:Ze(.1,100),resolution:rt(50,Fl),rule:Lr(Ps),step:Ze(1e-4,2),iterations:rt(1,1e3),noise:Ze(0,10),randomSeed:su}),initial:zn({p:iu,group:pn(["single","sample","grid","interior","random","custom"]),dx:Ze(.025,1),dy:Ze(.025,1),dz:Ze(.025,1),ix:Ze(.025,.49),iy:Ze(.025,.49),number:rt(1,ht),seed:su,starts:Po(iu).max(ht)}),analysis:zn({orbits:Mn,rest:Mn,eqIndex:rt(0,100),precision:rt(2,6)}),view:zn({view:pn(["phase","history"]),theta:Ze(0,360),phi:Ze(0,360),roll:Ze(0,360).optional(),scale:Ze(.6,1.4),signpost:Mn,depthCue:Lr(Ol)}),playback:zn({time:Ze(0,1e3),speed:Sn([.25,.5,1,2,4,8]),loop:Mn,live:Mn}),layout:zn({preview:Mn,format:Lr(Oo),width:Ze(30,500),height:Ze(30,500),locked:Mn,padding:rt(0,18),background:pn(["Paper","Ivory","Transparent"]),mono:Mn,caption:Mn}),text:zn({points:Ze(8,20),labels:Mn,axisLabels:Mn.optional(),ticks:Mn,heading:gr,axes:Po(gr).min(2).max(3),xtick:Ze(.05,1),ytick:Ze(.05,1),timeAxis:gr,probAxis:gr}),arrows:zn({heads:rt(0,6),tip:Ze(3,18),position:Ze(.05,.95),stagger:Mn,density:rt(5,23),length:Ze(4,32),normalize:Mn,vectorTip:Ze(2,18),origin:pn(["grid","seeds"])}),output:zn({outputLayout:pn(["view","paper"]),imageType:pn(["PNG","SVG"]),multiplier:Sn([1,2,4]),file:gr,filetype:pn(["PDF","SVG","PNG"]),dpi:Sn([150,300,600,1200]),embed:Mn,fps:Sn([24,30,60]),seconds:rt(1,120),movie:pn(["H.264","ProRes 422"]),trail:pn(["Full orbit","Reveal over time"])})},qg=zn({format:Sn("GameSeer"),version:Sn(Os),engine:pn(jl),game:ho,...Cl,layers:Dg}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:c,coords:a}=lt(n.kind),u=(f,m)=>i.addIssue({code:"custom",path:f,message:m}),l=a().length;o.axes.length!==l&&u(["text","axes"],"Expected "+l+" axis labels");const p="Expected "+l+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");c(r.p)||u(["initial","p"],p),r.starts.forEach((f,m)=>{c(f)||u(["initial","starts",m],p)}),(r.group==="single"&&r.starts.length||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&u(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&u(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&u(["playback","time"],"Position outside the trajectory or invalid iteration"),e!==Eo&&e!==ja(n,t)&&u(["engine"],"The selected solver is incompatible with this game and dynamics.")}),cu=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:ve(1-t,14));function Is(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:c}=lt(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!Io(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(p=>[.5-p,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(p=>cu(n(),p));if(e.group==="sample"&&o()){const p=e.game.preset==="rps"&&!Io(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return p.flatMap(f=>{const m=[f,(1-f)/2,(1-f)/2];return p.length===3?[m,[m[1],m[0],m[2]],[m[2],m[1],m[0]]]:[m]})}if(["sample","random"].includes(e.group)){const p=ca(e.seed);return Me(e.group==="sample"?8:e.number).map(()=>{const f=s().map(()=>ve(.03+.94*p(),4));return(r()||o())&&f[0]+f[1]>1&&(f[0]=ve(1-f[0],4),f[1]=ve(1-f[1],4)),o()&&(f[2]=ve(1-f[0]-f[1],4)||0),cu(n(),f)})}const a=e.group==="interior",u=[],l=p=>{if(o()&&p.length===2&&(p=[...p,ve(1-p[0]-p[1],6)||0]),p.length===s().length){i(p)&&(!a||c(p))&&u.push(p);return}const f=p.length,m=a?[e.ix,e.iy,e.dz][f]:[e.dx,e.dy,e.dz][f];for(let d=a?m:0;d<=1-(a?m:0)+1e-7&&u.length<ht;d+=a?m*2:m)l([...p,ve(d,5)])};return l([]),u}function Zl(e){return{...za(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:Oo.column[1],height:Oo.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:Ma(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"PDF",dpi:150}}function qr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function Rl(){return{...Ug("jordan"),time:0}}function Ug(e="pennies"){const n=Bi(e),t=It[n.kind][2],r={game:n,view:"phase",p:st[e].p.slice(),method:"flow",flow:"rep",lambda:.15,temp:1,horizon:qi(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...Zl(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:qr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=Is(r),r}const Ll=256*1024,Dl={...Ma().sink,show:!1};function ps(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==Os)throw new Error("Unsupported experiment version. Expected version "+Os+".");if(!("engine"in e)||!jl.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=qg.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function Gg(e){const n=Object.fromEntries(Object.entries(Cl).map(([r,o])=>[r,Object.fromEntries(Object.keys(o.shape).map(s=>[s,e[s]]))]));e.axisLabels===e.labels&&delete n.text.axisLabels,e.roll===0&&delete n.view.roll;const t=ps({format:"GameSeer",version:Os,engine:ja(e.game,e),game:e.game,...n,layers:e.styles});return Object.entries(Dl).every(([r,o])=>e.styles.sink[r]===o)&&delete t.layers.sink,t}function Ta(e){const n=Gg(e),{method:t,flow:r,...o}=n.dynamics,s={method:t,flow:r,expr:n.initial.p.map(()=>""),...o};return JSON.stringify({...n,dynamics:s},null,2)+`
`}function Bg(e){if(!e||typeof e!="object"||!("dynamics"in e))return ps(e);const n=e.dynamics;if(!n||typeof n!="object"||!("expr"in n))return ps(e);const{expr:t,...r}=n;if("flow"in r&&r.flow==="custom"){if(!("method"in r&&r.method==="steps"))throw new Error("This experiment uses a discontinued continuous rule.");r.flow="rep"}const o=ps({...e,dynamics:r});if(!Array.isArray(t)||t.length!==o.initial.p.length||!t.every(s=>gr.safeParse(s).success))throw new Error("Invalid v1 dynamics settings.");return o}function Ji(e){if(new TextEncoder().encode(e).length>Ll)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:c,layout:a,text:u,arrows:l,output:p,layers:f}=Bg(n);return{game:t,...r,...o,...s,...i,roll:i.roll??0,...c,...a,...u,axisLabels:u.axisLabels??u.labels,...l,...p,styles:{...f,sink:f.sink??{...Dl}}}}const Vi=e=>ve(e*100,1)+"%",qe=e=>"var(--"+e+")",ql=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function Lo(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history",s=()=>t()?Ps[e.rule]:_a[e.flow];function i(u){if(e.mono)return qe(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const p=e.styles.trace.scheme;return p==="Flat"?i("trace"):qe(p==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:qe(l.ink)}function c(){const u=t()?Math.round(e.time):e.time;return ke(u/r())}function a(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,p=l*c(),f=Math.floor(p),m=u.track[f],d=u.track[Math.min(f+1,l)];return t()?u.track[Math.round(p)]:m.map((g,y)=>g+(p-f)*(d[y]-g))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:c,atTime:a}}function ds(e,n){if(e.data==="Experiment")return Ta(e);const{discrete:t,end:r}=Lo(e),{coords:o}=lt(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const a=n.track,u=[[t()?"iteration":"t",...o()]];return a.forEach((l,p)=>u.push([ve(r()*p/(a.length-1),6),...l.map(f=>ve(f,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(a,u=!1)=>a.map(l=>({name:ql(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,c={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((a,u)=>[o()[u],a])),nash:n.ne,nashComponents:s(n.sets),sinkEquilibria:n.sinks.map(({profiles:a,vertices:u,edges:l,faces:p,whole:f})=>({pureProfiles:a.map(m=>m.map(d=>d+1)),span:{wholeDomain:f,vertices:u.map(m=>n.corners[m]),edges:l.map(m=>m.map(d=>n.corners[d])),faces:p.map(m=>m.map(d=>n.corners[d]))}})),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds};return e.data==="Points"?JSON.stringify(c,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const Jg=`{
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
`,Vg=`{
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
`,Wg=`{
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
`,Kg=`{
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
`,Hg=`{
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
`,Yg=`{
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
`,Xg=`{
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
`,Ul=pg({mode:pn(["explore","experiment","figure"]),explore:pn(["Game","Dynamics","Points","Analysis"]),figure:pn(["Layout","Labels","Style","Arrows"]),layer:pn(Object.keys(Ro))}),ms={mode:"explore",explore:"Game",figure:"Layout",layer:"trace"},Gl=new URLSearchParams(location.search).get("portrait")??"",No=new Map([["matching-pennies",Jg],["costly-signaling",Vg],["jordans-matching-pennies",Wg],["good-rps",Kg],["outside-option",Hg],["harmonic-game",Yg],["rock-paper-scissors",Xg]]).get(Gl),Qg=new URL(".",location.href).pathname,Ns="gameseer:"+Qg+(No?"portrait:"+Gl+":":""),e1=performance.getEntriesByType("navigation")[0],Bl=e1?.type==="reload";function Jl(e){return No?Bl?sessionStorage.getItem(Ns+e):null:localStorage.getItem(Ns+e)}function n1(){try{const e=Jl("experiment");if(e)return Ji(e)}catch{}if(No)return Ji(No)}function t1(){try{const e=Ul.parse(JSON.parse(Jl("preferences")??"null"));return Bl?e:{...e,mode:ms.mode,explore:ms.explore}}catch{return ms}}function Vl(e){try{const n=No?sessionStorage:localStorage;n.setItem(Ns+"experiment",Ta(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(Ns+"preferences",JSON.stringify(Ul.parse(e)))}catch{}}function Wl(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function r1(e){if(e.size>Ll)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return Ji(t)}const zr=Math.PI/180;function o1(e,n,t=0){const r=e*zr,o=n*zr,s=t*zr,i=Math.sin(r),c=Math.cos(r),a=Math.sin(o),u=Math.cos(o),l=Math.sin(s),p=Math.cos(s),f=[[-a,c*u,i*u],[u,c*a,i*a],[0,-i,c]].map(([b,w,x])=>[p*b-l*w,l*b+p*w,x]),[m,d,g]=f,y=([b,w,x])=>(b-=.5,w-=.5,x-=.5,[m[0]*b+d[0]*w+g[0]*x,m[1]*b+d[1]*w+g[1]*x,m[2]*b+d[2]*w+g[2]*x]),h=f.reduce((b,w,x)=>w[2]>1e-10?b|4>>x:b,0);return{theta:e,phi:n,roll:t,axes:f,project:y,nearest:h}}function s1(e,n,t,r,o){const s=n.length===6,[i,c]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),a=s?2/Math.sqrt(3):Math.SQRT2,u=b=>Math.abs(b)+a*Math.sqrt(Math.max(0,1-b*b)),l=Math.cos(Math.PI/8)+a*Math.sin(Math.PI/8),p=Math.max(a,u(e.axes[2][0])),f=Math.max(l,u(e.axes[2][1])),m=Math.max(1,Math.min(r/p,o/f)),d=Math.max(1,Math.min(r/a,o/l)),g=t[0]-i*m,y=t[1]-c*m;return{map:b=>{const[w,x,_]=e.project(b);return[g+m*w,y+m*x,_]},size:m,maxSize:d,ox:g,oy:y,cam:e,vertices:n,center:t,width:r,height:o}}const Wi=new WeakMap;function Kl(e,n,t){if(e.length<3)return e;const r=Wi.get(e);if(r?.pixels===t)return r.points;const o=Hf(e,n,.5/t);return Wi.set(e,{pixels:t,points:o}),o}function i1(e,n,t){const r=e.filter(u=>u.length>2&&Wi.get(u)?.pixels!==t);if(!r.length)return;let o,s;function i(){typeof requestIdleCallback=="function"?o=requestIdleCallback(c):s=window.setTimeout(c,0)}function c(u){const l=performance.now()+4;for(;r.length&&performance.now()<l&&(!u||u.timeRemaining()>1);)Kl(r.pop(),n,t);r.length&&i()}const a=requestAnimationFrame(i);return()=>{cancelAnimationFrame(a),o!==void 0&&cancelIdleCallback(o),s!==void 0&&clearTimeout(s)}}const Hl=e=>(e%360+360)%360;function a1([e,n,t],r){const o=l=>ve(Hl(l/zr),12)%360,s=Math.hypot(t[0],t[1]),i=t[0]*Math.sin(r)-t[1]*Math.cos(r)<0?-1:1,c=s<1e-12?r:Math.atan2(i*t[0],-i*t[1]),a=([l,p])=>Math.cos(c)*l+Math.sin(c)*p,u=Math.atan2(-a(e),a(n));return[o(Math.atan2(i*s,t[2])),o(u),o(c)]}function c1({cam:e,size:n},t=1){return Aa(e,1/(.78*n*t*zr))}function Aa(e,n){let t=e.axes,r=[e.theta,e.phi,e.roll],o=0,s=0;return(i,c)=>{const a=i-o,u=c-s,l=Math.hypot(a,u);if(!l)return r;o=i,s=c;const p=a/l,f=u/l,m=l*n*zr,d=Math.cos(m),g=Math.sin(m);return t=t.map(([y,h,b])=>{const w=p*y+f*h,x=(d-1)*w+g*b;return[y+p*x,h+f*x,d*b-g*w]}),r=a1(t,r[2]*zr),r}}function u1(e,n){const[t,r,o]=e.axes.map(i=>i[2]),s=n?Ui.prism:Ui.cube;return n?[[s[0],-o,.12],[s[1],o,.12],[s[2],(Math.sqrt(3)*t+r)/2,.095],[s[3],-r,.07],[s[4],(-Math.sqrt(3)*t+r)/2,.055]]:[[s[0],-t,.095],[s[1],t,.095],[s[2],-r,.055],[s[3],r,.055],[s[4],-o,.125],[s[5],o,.125]]}function _i(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Zn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function Yl(e,n,t,r){return e?t===1?e[n]:e[n-1]+t*(e[n]-e[n-1]):(n-1+t)/r}function l1(e,n,t=1,r){const o=[],s=e.length-1;let i=0,c,a=e[0],u=0;for(let l=1;l<=s;l++){const p=e[l-1],f=e[l],m=r?Math.min(t-1,Math.floor(r[l-1]*t)):Math.floor((l-1)*t/s),d=n?Math.max(1,Math.ceil(Math.abs(f[2]-p[2])*n)):1;for(let g=1;g<=d;g++){const y=g===d?f:dn(p,f,g/d),h=Yl(r,l,g/d,s),b=n?Math.round((a[2]+y[2])*n/2):0;(!c||b!==c.z||m!==c.tone)&&(c={z:b,tone:m,offset:i,points:[a],times:[u]},o.push(c)),c.points.push(y),c.times.push(h),i+=Zn(a,y),a=y,u=h}}return o}const fn=e=>ve(e[0],3)+" "+ve(e[1],3);function $s({points:e,times:n}){let t="M"+fn(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+fn(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const c=i+s>>1;n[c]<=o?s=c:i=c}return t.slice(0,r[s])+"L"+fn(dn(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function f1(e){const n=[],t=[],r=1.25*e;function o(c,a,u=!1,l="solid",p){const f={width:a,reveal:u,dash:l,fractions:p,cuts:[],runs:[],heads:[],length:0};n.push(f);for(let m=1;m<c.length;m++){const d=c[m-1],g=c[m],y=Zn(d,g),h=f.length;f.length+=y,!(y<.002)&&t.push({p:d,q:g,len:y,path:f,start:h,i:m,count:c.length-1,dx:g[0]-d[0],dy:g[1]-d[1],left:Math.min(d[0],g[0]),right:Math.max(d[0],g[0]),top:Math.min(d[1],g[1]),bottom:Math.max(d[1],g[1])})}return f}function s(c,a){return c.dash==="solid"||(c.dash==="dashed"?a%10<=6:a%5<=1)}function i(){t.sort((c,a)=>c.left-a.left);for(let c=0;c<t.length;c++){const a=t[c];for(let u=c+1;u<t.length;u++){const l=t[u];if(l.left>a.right)break;if(l.top>a.bottom||l.bottom<a.top||a.path===l.path&&Math.abs(a.i-l.i)<2)continue;const p=a.dx*l.dy-l.dx*a.dy;if(Math.abs(p)<1e-6)continue;const f=l.p[0]-a.p[0],m=l.p[1]-a.p[1],d=(f*l.dy-m*l.dx)/p,g=(f*a.dy-m*a.dx)/p;if(d<0||d>1||g<0||g>1)continue;const y=a.start+a.len*d,h=l.start+l.len*g;if(a.path===l.path&&Math.abs(y-h)<16*e)continue;const b=a.p[2]+d*(a.q[2]-a.p[2])-l.p[2]-g*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const w=b>0?a:l,x=b>0?l:a,_=b>0?h:y;if(!s(w.path,b>0?y:h))continue;const v=Math.abs(p)/(a.len*l.len),k=Math.min(4*e+r,(r+w.path.width*.5)/Math.max(v,.44))+x.path.width*.45,z=w.path.reveal?Yl(w.path.fractions,w.i,b>0?d:g,w.count):0;x.path.cuts.push({lo:_-k,hi:_+k,time:z})}}for(const c of n){c.cuts.sort((u,l)=>u.lo-l.lo);const a=[];for(const u of c.cuts){const l=a.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):a.push(u)}c.cuts=a}return n}return{add:o,compute:i}}function p1(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,c=0;for(let a=1;a<t.length;a++){const u=t[a-1],l=t[a],p=Zn(u,l),f=i+p;if(!p)continue;let m=i;for(;m<f;){for(;c<n.length&&n[c].hi<=m;)c++;const d=n[c];if(d&&d.lo<=m){s=null,m=Math.min(f,d.hi);continue}const g=Math.min(f,d?d.lo:1/0);if(!s){const h=(m-i)/p;s={offset:m,points:[m===i?u:dn(u,l,h)],times:[r[a-1]+h*(r[a]-r[a-1])]},o.push(s)}const y=(g-i)/p;s.points.push(g===f?l:dn(u,l,y)),s.times.push(r[a-1]+y*(r[a]-r[a-1])),m=g}i=f}return o}function d1(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let c=0;for(let a=0;a<r.length;a++){let u=function(x){const _=y?m.filter(k=>k.time<=x):m,v=i?ke(x,l.times[0],l.times.at(-1)):1;if(!(h===_.length&&w===v)){if(w=v,h!==_.length){h=_.length;const k=p1(l,_);if(b=k.map($s),d){for(;g.length<b.length;){const z=p.cloneNode(!1);g.at(-1).after(z),g.push(z)}k.forEach((z,S)=>be(g[S],"stroke-dashoffset",-z.offset))}}d?g.forEach((k,z)=>be(k,"d",b[z]?.(v)||"")):be(p,"d",b.map(k=>k(v)).join(""))}};const{run:l,node:p}=r[a],f=r[a+1]?.run.offset??t.length;for(;c<o.length&&o[c].hi<=l.offset;)c++;const m=[];for(let x=c;x<o.length&&o[x].lo<f;x++)o[x].hi>l.offset&&m.push(o[x]);if(!m.length&&!i){be(p,"d",$s(l)(1));continue}const d=t.dash!=="solid",g=[p],y=m.some(x=>x.time>0);let h=-1,b=[],w;y||i?n.push(u):u(1)}for(const{node:a,pos:u,time:l}of s){const p=o.filter(m=>m.lo-2<u&&u<m.hi+2),f=m=>be(a,"visibility",m>=l&&!p.some(d=>d.time<=m)?"visible":"hidden");i||p.some(m=>m.time>0)?n.push(f):p.length&&f(1)}}}function Fa(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function c(a){a&&((o.sub!=null||o.sup!=null)&&i(),o.base+=a)}for(const a of t.matchAll(r)){if(c(t.slice(s,a.index)),a[1])c(a[1]);else{const u=a[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=a[3]??a[4]}s=a.index+a[0].length}return c(t.slice(s)),n}function Xl(e,n){for(const{base:t,sub:r,sup:o}of Fa(n))e.append(t),(r||o)&&e.append(V("span","ga-scripts",r?V("sub","",r):null,o?V("sup","",o):null));return e}function m1(e,n,t){const r=Fa(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,c,a)=>i?Ee(e,"tspan",{x:o,y:c*t,"font-size":t*a},i).getComputedTextLength():0;for(const{base:i,sub:c,sup:a}of r)o+=s(i,0,1),o+=Math.max(s(c,.28,.72),s(a,-.42,.72));return o}function uu(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(ve(t,4));return[...n,1]}const lu=new WeakMap;function h1({corners:e,edges:n,kind:t},r,o,s){const i=lu.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const c=uu(s?.25:r),a=uu(o),u=c.slice(1,-1),l=[];if(s||t==="square"){for(const f of u)l.push([[f,0],[f,1]]);for(const f of a.slice(1,-1))l.push([[0,f],[1,f]])}else if(t==="simplex")for(let f=0;f<3;f++){const m=e[f],d=e[(f+1)%3],g=e[(f+2)%3];for(const y of u)l.push([dn(d,m,y),dn(g,m,y)])}else for(const[f,m,,d]of n){const g=e[f],y=e[m];if(t==="prism"){if(d!==0||g[2]!==0)continue;for(const h of u){const b=dn(g,y,h);l.push([[g[0],g[1],h],[y[0],y[1],h]],[b,[b[0],b[1],1]])}}else for(let h=0;h<g.length;h++)if(!(h===d||g[h]!==0))for(const b of u){const w=g.slice(),x=y.slice();w[h]=b,x[h]=b,l.push([w,x])}}const p={tx:c,ty:a,lines:l};return lu.set(e,{dx:r,dy:o,history:s,grid:p}),p}function Ql(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function g1(e,n,{panel:t,focus:r,rotating:o,movieMode:s,activeEdit:i,editCaption:c}){const{sq:a,prism:u,sym:l,flat:p,coords:f,validPoint:m}=lt(e.game.kind),{show:d,discrete:g,end:y,history:h,currentRule:b,ink:w,progressAtTime:x,atTime:_}=Lo(e);function v(P){return u()?[1-P[0]-.5*P[1],Math.sqrt(3)/2*P[1],P[2]]:P}function k(P){const{project:N}=P;return C=>N(v(C))}function z(P,N,C,H){const W=e.origin==="grid",Y=N?ke(Math.floor(C/13),1,e.density):ke(Math.round(e.density/4),2,6),le=Me(Y).map(oe=>(oe+.5)/Y);let ue;W?l()?ue=Me(Y).flatMap(oe=>Me(Y-oe).map(we=>[(oe+1/3)/Y,(we+1/3)/Y,(Y-oe-we-2/3)/Y])):N?ue=le.flatMap(oe=>le.map(we=>[oe,we])):ue=le.flatMap(oe=>le.flatMap(we=>le.map(en=>[oe,we,en]))).filter(m):ue=[e.p,...n.seeds.filter(oe=>oe.join(",")!==n.at)];const ae=ue.map(oe=>{const we=n.field(oe),en=P(oe),Ce=P(oe.map((ze,me)=>ze+.01*we[me]));return[en,Ce,Zn(en,Ce)]}),J=Math.max(1e-8,...ae.map(oe=>oe[2])),Q=H*Math.min(e.length,N&&W?C/Y*.81:45);let fe="",ye="";for(const[[oe,we],[en,Ce],ze]of ae){if(ze<J*1e-5)continue;const me=Q*(e.normalize?1:ze/J),Be=(en-oe)/ze,Se=(Ce-we)/ze,_e=Math.min(me*.87,e.vectorTip*H),hn=W?.48:0,Fn=oe+(1-hn)*me*Be,de=we+(1-hn)*me*Se,he=Fn-_e*Be,Oe=de-_e*Se,He=[he+.2*_e*Be,Oe+.2*_e*Se];fe+="M"+fn([oe-hn*me*Be,we-hn*me*Se])+"L"+fn(He),ye+="M"+fn(He)+"L"+fn([he+Se*_e*.2,Oe-Be*_e*.2])+"L"+fn([Fn,de])+"L"+fn([he-Se*_e*.2,Oe+Be*_e*.2])+"Z"}return{shafts:fe,heads:ye}}const S=Tn.querySelector("svg");function E(P,N,C){const H=!!P&&e.signpost&&t!=="export";if(Tn.hidden=!H,!H)return;const W=Tn.parentElement.getBoundingClientRect(),Y=W.width<450?4:10,le=N.left+(N.width-j*B)/2-W.left-Y,ue=W.bottom-3-N.top-(N.height-T*B)/2,ae=de=>[le+de[0]*B,ue-de[1]*B];let J=W.width<415?82:W.width<530?98:112;for(const[de,he]of C){const Oe=ae(de),He=ae(he),Cn=(Oe[1]-Oe[0])/(He[0]-Oe[0]-He[1]+Oe[1]),nt=Math.min(Math.max(...Oe),Math.max(...He),Cn>0&&Cn<1?Math.max(...dn(Oe,He,Cn)):1/0);J=Math.min(J,nt+2)}for(const de of Pe.querySelectorAll("[data-pay-label]")){const he=de.getBoundingClientRect();J=Math.min(J,Math.max(he.left-W.left-Y,W.bottom-he.bottom-3))}const Q=Math.max(62,Math.floor(J)),fe=Q/2,ye=fe-(Q<80?15:19),oe=[e.game.kind,e.theta,e.phi,e.roll,Q,Y].join(",");if(Tn.dataset.view===oe)return;Tn.dataset.view=oe,Object.assign(Tn.style,{width:Q+"px",height:Q+"px",left:Y+"px"}),be(S,"viewBox","0 0 "+Q+" "+Q),S.replaceChildren();const we=P.cam.axes,en=v([0,0,0]),Ce=f().map((de,he)=>{const He=v(Me(3).map(nt=>+(he===nt))).map((nt,Ar)=>nt-en[Ar]),Cn=Me(3).map(nt=>jt(He.map((Ar,fi)=>Ar*we[fi][nt])));return{name:de,v:Cn,color:qe(["x","y","gold"][he])}}).sort((de,he)=>de.v[2]-he.v[2]);sn(Tn,"Rotate "+f().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const ze=(de,he)=>[fe+he*de[0],fe+he*de[1]],me=(de,he,Oe,He,Cn=1,nt="none")=>Ee(S,"line",{x1:de[0],y1:de[1],x2:he[0],y2:he[1],stroke:Oe,"stroke-linecap":"round","stroke-width":He,opacity:Cn,"stroke-dasharray":nt}),Be=(de,he,Oe,He="none")=>Ee(S,"circle",{cx:de[0],cy:de[1],r:he,fill:Oe,stroke:He,"stroke-width":1.2}),Se=[fe,fe],_e=Me(49).map(de=>{const he=2*Math.PI*de/48;return we[0].map((Oe,He)=>Oe*Math.cos(he)+we[1][He]*Math.sin(he))}),hn=_e.map(de=>ze(de,ye*.92));Ee(S,"polygon",{points:hn.map(fn).join(" "),fill:qe("accent"),"fill-opacity":.06});for(const de of[!1,!0]){let he="";for(let Oe=1;Oe<hn.length;Oe++)_e[Oe][2]+_e[Oe-1][2]>0===de&&(he+="M"+fn(hn[Oe-1])+"L"+fn(hn[Oe]));Ee(S,"path",{d:he,fill:"none",stroke:qe("axis"),"stroke-width":de?1.1:.85,opacity:de?.48:.23})}for(const{v:de,color:he}of Ce){const Oe=ze(de,-ye*.91);me(Se,Oe,he,1.25,.52,"2 3.5"),Zn(Oe,Se)>8&&Be(Oe,2.1,qe("paper"),he)}const Fn=[];for(const{name:de,v:he,color:Oe}of Ce){const He=Math.hypot(he[0],he[1]),Cn=He>.001?[he[0]/He,he[1]/He]:[.74,.68],nt=ze(he,ye),Ar=Math.min(8,ye*He*.62);ye*He>=7?(me(Se,ze(Cn,ye*He-Ar*.65),Oe,Q<80?1.65:2),Ee(S,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:Oe,transform:"translate("+fn(nt)+") rotate("+Math.atan2(Cn[1],Cn[0])*180/Math.PI+") scale("+Ar/8+")"})):Be(Se,5.6,qe("paper"),Oe);const fi=Math.max(14,ye*He+(Q<80?8:10));let gc=[],bc=1/0;for(const yc of[0,.45,-.45,.85,-.85,1.3,-1.3]){const vc=Math.atan2(Cn[1],Cn[0])+yc,pi=ze([Math.cos(vc),Math.sin(vc)],fi),wc=Math.abs(yc)+10*Fn.filter(Qo=>Zn(pi,Qo.p)<14).length+4*Ce.filter(Qo=>Qo.name!==de&&Zn(pi,ze(Qo.v,ye))<10).length;wc<bc&&(gc=pi,bc=wc)}Fn.push({name:de,color:Oe,p:gc})}Be(Se,3.3,qe("ink"),qe("paper"));for(const{p:de,name:he,color:Oe}of Fn)Ee(S,"text",{x:de[0],y:de[1]+.5,fill:Oe,"font-size":Q<80?13:16,"font-weight":600,"font-style":"italic","font-family":qe("serif"),"text-anchor":"middle","dominant-baseline":"central"},he)}const O=Pe.getBoundingClientRect(),I=an(".gs-main").classList.contains("ga-paper-grid")?Ql(e):null,j=I?.W??O.width,T=I?.H??O.height;if(j<40||T<40||!O.width||!O.height)return null;Pe.replaceChildren(),be(Pe,"viewBox","0 0 "+j+" "+T),I?be(Pe,"text-rendering","geometricPrecision"):Pe.removeAttribute("text-rendering"),sn(Pe,e.game.name+" · "+b()+" · "+(h()?"Strategy history":It[e.game.kind][1]+" phase portrait"));const $=h()||p();$&&(Tn.hidden=!0);const Z=I?Math.min(T,j)*e.padding/100:8,F=!I&&(j<398||T<338),A=F?.92:1,R=I?.font??ke(e.points*1.1*A,11,F?14:20),q=qe("serif"),B=Math.min(O.width/j,O.height/T),K=e.labels,re=K?e.heading.trim():"",ge=e.caption?e.game.name+" · "+b():"",je=t!=="export"&&!r;i?us.querySelectorAll("button").forEach(P=>P.remove()):us.replaceChildren();const Ge=K?Math.max(25,R*2.15):Math.max(0,R+4-Z),Hn=I&&K?Math.max(Z,R*.7):Z,Te=Hn+Ge+3,wt=Z+6;function kt(P,N,C,H,W,Y,le,ue=!1,ae={}){if(i?.dataset.plotKey===C)return;const J=String(C.startsWith("axes.")?e.axes[Number(C.slice(5))]:e[C]).trim(),Q=!J&&C==="heading";if(Q&&!je)return;const fe=J||W;let ye=0;if(!Q){const we=ae.italic??(!h()&&C.startsWith("axes.")),en=Ct(0,0,"",Y,ae.fill||qe("ink"),"start",{"data-label":C,opacity:ae.opacity??1,"font-weight":C==="heading"?600:ae.weight||400,"font-style":we?"italic":"normal","xml:space":"preserve"}),Ce=m1(en,fe,Y),ze=Math.min(1,Math.max(12,le)/Math.max(1,Ce));ye=Ce*ze,ae.anchor==="end"&&(P-=ye/2),ae.anchor==="start"&&(P+=ye/2),ue||(P=ke(P,ye/2+3,j-ye/2-3)),be(en,"transform","translate("+P+" "+N+")"+(ue?" rotate(-90)":"")+" scale("+ze+" "+Math.max(.82,ze)+") translate("+-Ce/2+" 0)")}if(t==="export")return;P=P*B+(O.width-j*B)/2,N=N*B+(O.height-T*B)/2;const oe=De(Q?fe:"",()=>c(C,H,oe,P,N),"ga-editable"+(Q?" ga-placeholder":""),Q?"edit":"");sn(oe,"Edit "+H.toLowerCase()),oe.dataset.plotKey=C,oe.onpointerdown=we=>{i&&we.preventDefault()},oe.style.left=P+"px",oe.style.top=N+"px",Q||(oe.style.width=ye*B+10+"px",oe.style.height=Y*1.3*B+3+"px"),oe.style.transform="translate(-50%,-50%)"+(ue?" rotate(-90deg)":""),us.append(oe)}function Ct(P,N,C,H=R,W=qe("ink"),Y="middle",le={}){return Ee(Pe,"text",{x:P,y:N,fill:W,"font-family":q,"font-size":H,"text-anchor":Y,"dominant-baseline":"central",...le},C)}function Bo(P,N,C,H){const W=Ct(P,N,ge,H,qe(re?"quiet":"ink")),Y=W.getComputedTextLength();Y>C&&(be(W,"font-size",Math.max(10,H*C/Y)),W.getComputedTextLength()>C&&(be(W,"textLength",C),be(W,"lengthAdjust","spacingAndGlyphs")));const le=Math.min(Y,C),ue=ke(P,(j-C+le)/2,(j+C-le)/2);return be(W,"x",ue),ue+le/2}const Zt=l()&&!h(),lr=(e.axisLabels??K)&&$&&!Zt,Yn=!h()&&d("payoffLabels"),Rt=lr&&e.ticks,Un=ke(e.styles.payoffLabels.size*A,9,F?15:20),xt=F?Math.min(R,11.5):R,ro=.7*Un+Math.max(8,Rt?.7*xt:0)+2,Nr=Yn&&a()?ro+.4*Un:0,D=R*1.29,G=(Rt?R*1.56:0)+(lr?R*1.76:0),ee=Rt?R*(e.ytick.toString().length>4?3.25:2.6)+12:0;let U=Z+ee+(lr?D*1.33:12),X=j-Z-12,pe=T-wt-G-Nr,se=Te+7+Nr;if(h()&&(se+=R*2.2,X-=8),a()&&!h()){const P=Math.max(24,Math.min(X-U,pe-se));U+=(X-U-P)/2,X=U+P,se+=(pe-se-P)/2,pe=se+P}if(Zt){const P=Yn?Un*1.75:8,N=Math.min(j-2*Z-2*(Yn?Math.max(30,Un*2.2):11),(T-Te-wt-2*P-14)*2/Math.sqrt(3));U=(j-N)/2,X=U+N,se=Te+(T-Te-wt-N*Math.sqrt(3)/2)/2,pe=se+N*Math.sqrt(3)/2}const Ae=X-U,Qe=pe-se,un=$&&!I?(U+X)/2:j/2,Xn=2*Math.min(un,j-un)-2*Z-12,Ke=Hn+Ge/2;if(ge&&!re){const P=K?Ke:(Z+Ge)/2,N=Bo(un,P,Math.max(30,j-2*Z-(K?64:12)),R);K&&kt(N+16,P,"heading","Plot title","",R,30)}else K&&kt(un,Ke-(ge?R*.46:0),"heading","Plot title","Add title",R*1.3,Xn),ge&&Bo(un,Hn+Ge*.86,Math.max(30,Xn),Math.max(11,R*.91));const rn=P=>[U+P[0]*Ae,pe-P[1]*Qe];let ce=Zt?P=>rn([P[1]+P[0]/2,P[0]]):rn,xn=()=>0,ln=null;if(!$){const P=Yn?Math.max(108,Un*9.1):38,N=Yn?Math.max(78,Un*4.8):45,C=o1(e.theta,e.phi,e.roll),H=[j/2,Te+(T-Te-wt)/2];ln=s1(C,n.corners.map(v),H,e.scale*(j-2*Z-P),e.scale*(T-Te-wt-N)),ce=Y=>ln.map(v(Y)).slice(0,2);const W=k(C);xn=Y=>W(Y)[2]}const _n=(P,N)=>{const C=(pe-N)/Qe,H=(P-U)/Ae-C/2;return[C,H,1-C-H]},fr=s()?n.line:n.portrait,Gn=[];!h()&&d("orbits")&&n.paths.forEach((P,N)=>{P.length>=2&&(n.at!==P[0].join(",")||!d("trace"))&&Gn.push({path:fr(P),index:N})});const Qn=ln&&!I&&t!=="export"&&(e.mono||e.styles.orbits.scheme==="Flat")&&Gn.reduce((P,N)=>P+N.path.length,0)>5e3?ln.maxSize*B:0,On=o&&Qn>0,_t={W:O.width,H:O.height,zoom:B,left:U,yt:se,span:Ae,rise:Qe,planar:$,preview:On,cancelPreparation:!o&&Qn>0?i1(Gn.map(P=>P.path),v,Qn):void 0,project:ce,triangle:Zt,fromTriangle:_n,cameraFrame:ln},$n=[],Jo=new Set,tc=[],et=!$&&e.depthCue==="gaps"?f1(A):null,pr=!$&&e.depthCue==="shade",$r=$?[]:u1(ln.cam,u()),Mt=P=>n.corners[P],oo=$?[]:n.corners.map(P=>ln.map(v(P))),dr=oo.map(P=>P[2]),rc=$?1:Math.max(...dr),oc=$?-1:Math.min(...dr),Vo=P=>ke(.65+.92*(2*P-rc-oc)/(rc-oc)),ti=(P,N,C)=>pr?.25+.75*Vo((dr[P]+dr[N])/2):et&&C<0?.31:1,sc=(P,N,C)=>.5+.5*ti(P,N,C);function ic(P,N){e.background==="Transparent"?P["stroke-opacity"]*=N:P.stroke="color-mix(in srgb,"+P.stroke+" "+Vi(N)+","+qe("paper")+")"}const mr=(P,N=e.styles[P].size,C=w(P))=>({fill:"none",stroke:C,"stroke-width":Math.max(.35,N*A),"stroke-opacity":e.styles[P].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[P].dash]||"none"});function ac(P,N,C,H,W){return Ee(Pe,"line",{x1:P[0],y1:P[1],x2:N[0],y2:N[1],...mr(C,H,W)})}function cc(P,N,C,H,W=w(C),Y=Pe){const le=H*A/5,ue=Math.atan2(N[1]-P[1],N[0]-P[0])*180/Math.PI;return Ee(Y,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+fn(N)+") rotate("+ue+") scale("+le+")",fill:W,opacity:e.styles[C].alpha/100})}function Lt(P,N,C={},H=Pe,W=1){const Y=e.styles[N==="lead"?"start":N],le=Y.size*A*W,ue=w(N),ae=Ee(H,"g",{transform:"translate("+fn(P)+")",opacity:Y.alpha/100,...C});Jo.size&&["rest","ne","sink","border"].includes(N)&&[...Jo].some(Q=>Zn(P,ce(n.corners[Q]))<.01)&&tc.push(ae);const J={fill:Y.marker==="ring"?qe("paper"):ue,stroke:Y.marker==="ring"?ue:qe("paper"),"stroke-width":Math.max(1.25,1.55*A)};return["diamond","square"].includes(Y.marker)?Ee(ae,"rect",{x:-le*.74,y:-le*.74,width:le*1.48,height:le*1.48,rx:.7,transform:Y.marker==="diamond"?"rotate(45)":"",...J}):Ee(ae,"circle",{r:le,...J}),ae}const{tx:Uf,ty:Gf,lines:Bf}=h1(n,e.xtick,e.ytick,h()),ri=!h()&&d("sink")&&e.styles.sink.alpha?n.sinks:[],uc=(P,N)=>ri.some(C=>C.edges.some(([H,W])=>H===Math.min(P,N)&&W===Math.max(P,N)));function oi(){for(const P of ri)for(const N of P.faces)Ee(Pe,"polygon",{points:N.map(C=>fn(ce(Mt(C)))).join(" "),fill:w("sink"),"fill-opacity":(P.whole&&!$?.035:.07)*e.styles.sink.alpha/100,"pointer-events":"none","data-region":"sink","data-sink-face":N.join("-")});if(d("grid"))for(const[P,N]of Bf)ac(ce(P),ce(N),"grid")}if(Zt){const P=n.corners.map(ce);Ee(Pe,"polygon",{points:P.map(N=>N.join(",")).join(" "),fill:"transparent","data-plane":"true"}),oi(),d("border")&&Ee(Pe,"polygon",{points:P.map(N=>N.join(",")).join(" "),...mr("border")})}else if($){if(Ee(Pe,"rect",{x:U,y:se,width:Ae,height:Qe,fill:"transparent","data-plane":"true"}),oi(),Rt){let P=-1/0;for(const N of Uf){if(Yn&&(N===0||N===1))continue;const C=U+N*Ae;N>0&&N<1&&(C-P<R*2.65||X-C<R*2.45)||(P=C,Ct(C,pe+Nr+R*1.19,""+ve(N*(h()?y():1),3),xt,qe("quiet")))}P=1/0;for(const N of Gf){if(Yn&&(N===0||N===1))continue;const C=pe-N*Qe;N<1&&(P-C<R*1.38||C-se<R*1.28)||(P=C,Ct(U-10,C,""+N,xt,qe("quiet"),"end"))}}if(lr){const P=Rt?R*2.64:R*1.1,N=U-ee-D*.48,C=(pe+se)/2,H=h()?e.probAxis:e.axes[1];kt((U+X)/2,pe+Nr+P,h()?"timeAxis":"axes.0","X-axis label",h()?g()?"Iteration":"Time":"x",D,Ae);const W=h()||Fa(H||"").map(Y=>Y.base).join("").length>1;kt(N,C,h()?"probAxis":"axes.1","Y-axis label",h()?"Probability":"y",D,W?Qe:D*1.7,W)}d("border")&&Ee(Pe,"rect",{x:U,y:se,width:Ae,height:Qe,...mr("border")})}else{if(pr)for(const[P,N,C]of $r)N>=-1e-7||Ee(Pe,"polygon",{points:P.map(H=>fn(oo[H])).join(" "),fill:qe(e.mono?"black":"axis"),"fill-opacity":C,"data-depth-face":P.join("-")});oi()}function lc(P,N,C,H){const W=$?0:_i($r,P,N),Y=$?[ce(Mt(P)),ce(Mt(N))]:[oo[P],oo[N]],le=mr(H,H==="sink"?Math.max(1.5,.42*e.styles.sink.size):e.styles.border.size);$||(le["stroke-opacity"]*=(H==="sink"?sc:ti)(P,N,W));const ue=Ee(Pe,"path",le);H==="sink"?be(ue,"data-sink-edge",P+"-"+N):be(ue,"data-edge",W),et&&le["stroke-opacity"]?et.add(Y,le["stroke-width"],!1,e.styles[H].dash).runs.push({node:ue,run:{points:Y,times:[0,1],offset:0}}):be(ue,"d","M"+fn(Y[0])+"L"+fn(Y[1])),W>0&&(C!==0||!e.rest||!d("rest")||!n.restSets.length)&&($n.push(ue),Jo.add(P),Jo.add(N))}for(const[P,N,C]of n.edges)!$&&d("border")&&lc(P,N,C,"border"),uc(P,N)&&lc(P,N,C,"sink");const Wo=!$&&(pr||d("ne")&&n.sets.length||e.rest&&d("rest")&&n.restSets.length),Ko=Wo?et?12:pr?32:96:0,si=On&&Wo&&!et&&e.styles.orbits.dash==="solid"&&e.styles.orbits.alpha===100&&e.background!=="Transparent"?new Map:null,so=new Map,io=[],jr=Wo?Ee(Pe,"g",{"data-scene":"depth"}):null,ii=P=>Wo?(so.has(P)||so.set(P,Ee(null,"g",{"data-depth":P})),so.get(P)):Pe,Ho=P=>[...ce(P),xn(P)],Tr=P=>ii(Math.round(xn(P)*Ko));function Jf(P,N){let C;io.push(H=>{const W=H>=N;W!==C&&(be(P,"visibility",W?"visible":"hidden"),C=W)})}function Yo(P,N,{color:C=w(N),width:H,arrows:W=!1,fractions:Y,index:le=-1,dash:ue,rear:ae=!1}={}){if(P.length<2)return;const J=N==="orbits"&&s()&&e.trail==="Reveal over time",Q=W&&!e.mono&&e.styles[N].scheme!=="Flat",fe=e.styles[N].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ye=Q?Math.min(20,P.length-1):1,oe=me=>{if(!Q)return C;const Be=me/(ye-1||1)*2,Se=Math.min(1,Math.floor(Be));return"color-mix(in srgb,"+qe(fe[Se])+" "+Vi(1-(Be-Se))+","+qe(fe[Se+1])+")"},we=et&&e.styles[N].alpha>0?et.add(P,mr(N,H)["stroke-width"],J,e.styles[N].dash,Y):null,en=N==="orbits"?si:null;for(const me of l1(P,Ko,ye,Y)){const Be=en?.get(me.z);if(Be){Be.d+=$s(me)(1);continue}const Se=mr(N,H,oe(me.tone));if(pr&&W){const de=Vo(me.z/Ko);Se["stroke-width"]*=.76+.41*de,ic(Se,.25+.75*de)}else ae&&ic(Se,.58);ue&&(Se["stroke-dasharray"]=ue),Se["stroke-dasharray"]!=="none"&&Object.assign(Se,{"stroke-dashoffset":-me.offset});const _e=Ee(ii(me.z),"path",{...Se,"data-curve":N});if(we){we.runs.push({run:me,node:_e});continue}const hn=$s(me);if(!J){en?en.set(me.z,{node:_e,d:hn(1)}):be(_e,"d",hn(1));continue}let Fn;io.push(de=>{const he=ke(de,me.times[0],me.times.at(-1));he!==Fn&&(be(_e,"d",hn(he)),Fn=he)})}if(!W||!e.heads)return;const Ce=[0];for(let me=1;me<P.length;me++)Ce.push(Ce[me-1]+Zn(P[me],P[me-1]));const ze=Ce.at(-1);if(!(ze<15))for(let me=0;me<e.heads;me++){const Be=e.stagger&&le>=0?le*.381966%1:0,Se=ze*(me+(e.position+Be)%1)/e.heads,_e=Ce.findIndex(he=>he>=Se);if(_e<=0)continue;const hn=On&&N==="orbits",Fn=hn?dn(P[_e-1],P[_e],(Se-Ce[_e-1])/(Ce[_e]-Ce[_e-1])):P[_e],de=cc(P[_e-1],Fn,N,e.tip*(N==="trace"?1.3:1),oe(Math.floor((Y?.[_e-1]??(_e-1)/(P.length-1))*ye)),ii(Math.round(Fn[2]*Ko)));pr&&be(de,"opacity",e.styles[N].alpha/100*(.25+.75*Vo(Fn[2]))),we?we.heads.push({node:de,pos:hn?Se:Ce[_e],time:J?Y?.[_e]??_e/(P.length-1):0}):J&&Jf(de,Y?.[_e]??_e/(P.length-1))}}if(h()){const P=n.line(n.track),N=n.fractions?.(P),C=f().map((J,Q)=>e.axes[Q]||J),H=u()?[1,3,2]:[1,2,3],W=J=>qe(e.mono?"ink":"player"+H[J]),Y=Math.min(77,(j-2*Z)/C.length);C.forEach((J,Q)=>{const fe=j/2+Y*(Q-(C.length-1)/2),ye=ac([fe-21,Te+9],[fe-8,Te+9],"trace",2,W(Q)),oe=e.mono?["none","5 3","1 4"][Q]:null;if(oe&&be(ye,"stroke-dasharray",oe),kt(fe-2,Te+9,"axes."+Q,f()[Q]+" variable label",J,R*1.15,Y-26,!1,{italic:!0,anchor:"start",fill:W(Q)}),n.active&&d("trace")){const we=P.map((en,Ce)=>rn([N?.[Ce]??Ce/(P.length-1),en[Q]]));Yo(we,"trace",{color:W(Q),dash:oe})}});const le=Ee(Pe,"g",{visibility:n.active&&d("tracker")?"visible":"hidden"});Ee(le,"line",{x1:0,x2:0,y1:se,y2:pe,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const ue=C.map((J,Q)=>Ee(le,"circle",{cx:0,r:e.styles.tracker.size*A,fill:W(Q),stroke:qe("paper"),"stroke-width":1.5}));return{..._t,playMarker:()=>{const J=x();io.forEach(Q=>Q(J)),be(le,"transform","translate("+(U+Ae*J)+" 0)"),_(n).forEach((Q,fe)=>be(ue[fe],"cy",pe-Q*Qe))}}}if(d("field")&&!n.diagnostic){const{shafts:P,heads:N}=z(ce,$,Ae,A);Ee(Pe,"path",{"data-field":"shafts",d:P,...mr("field")}),Ee(Pe,"path",{"data-field":"heads",d:N,fill:w("field"),opacity:e.styles.field.alpha/100}),jr&&Pe.append(jr)}for(const{path:P,index:N}of Gn){const C=On?Kl(P,v,Qn):P;Yo(C.map(Ho),"orbits",{arrows:!0,index:N,fractions:n.fractions?.(C)})}if(si)for(const{node:P,d:N}of si.values())be(P,"d",N);if(d("trace")&&n.track.length>=2){const P=fr(n.track);Yo(P.map(Ho),"trace",{arrows:!0,fractions:n.fractions?.(P)})}const ai=[];function Vf(P,N,C,H){const W=P-j/2,Y=N-Te-(T-Te-wt)/2,le=W<0?-1:1,ue=Y<0?-1:1,ae=Math.abs(W)>Math.abs(Y)*1.3,J=le*(C/2+7),Q=ue*(H/2+7),fe=ue*(H+1),ye=ae?[[J,0],[J,fe],[J,-fe],[0,Q]]:[[0,Q],[0,Q+fe],[J,0],[J,fe]];ye.push([0,-Q],[-J,0],[-J,fe],[J,-fe],[-J,-fe]);let oe=[],we=1/0;for(const[en,Ce]of ye){const ze=ke(P+en,C/2+3,j-C/2-3),me=ke(N+Ce,Te+H/2,T-H/2-3);let Be=Math.hypot(ze-P-en,me-N-Ce);for(const Se of ai){const _e=(C+Se.w)/2-Math.abs(ze-Se.x),hn=(H+Se.h)/2-Math.abs(me-Se.y);_e>.01&&hn>.01&&(Be+=100+_e*hn)}if(oo.some(([Se,_e])=>Math.abs(ze-Se)<C/2+6&&Math.abs(me-_e)<H/2+6)&&(Be+=80),Be<we&&(oe=[ze,me],we=Be),we===0)break}return oe}function fc(P,N,C,H,W,Y,le,ue=.88){const ae=Ct(P,N,C,H,Y,"middle",{"font-family":Yf+", Gentium, serif","font-weight":kc[W].weight,"font-kerning":"none",[kc[W].attribute]:"",opacity:e.styles[W].alpha/100});let J=ae.getBBox();if(J.width>j*.37&&(be(ae,"font-size",Math.max(9,H*(j*.37)/J.width)),J=ae.getBBox()),W==="payoffLabels"&&!$){const[fe,ye]=Vf(P,N,J.width+7,J.height+4);be(ae,"x",fe),be(ae,"y",ye),J=ae.getBBox()}else(J.x<5||J.x+J.width>j-5)&&(be(ae,"x",ke(P,J.width/2+5,j-J.width/2-5)),J=ae.getBBox());const Q=Ee(null,"rect",{x:J.x-3.5,y:J.y-1,width:J.width+7,height:J.height+2,rx:3,fill:le,opacity:ue*e.styles[W].alpha/100});Pe.insertBefore(Q,ae),ai.push({x:J.x+J.width/2,y:J.y+J.height/2,w:J.width+7,h:J.height+4})}const Wf=P=>n.at===P.join(",");d("start")&&n.seeds.forEach(P=>{(!Wf(P)||!d("trace"))&&Lt(ce(P),"start",{},Tr(P))}),d("border")&&n.corners.forEach((P,N)=>{const H=et&&$r.every(([W,Y])=>!W.includes(N)||Y<-1e-7)?.31:pr?.24+.76*Vo(dr[N]):1;Lt(ce(P),"border",{"data-corner":N,opacity:H*e.styles.border.alpha/100},Tr(P),2.2)});for(const P of ri)for(const N of P.vertices){const C=Mt(N);Lt(ce(C),"sink",{"data-sink-vertex":N},Tr(C))}const ci=.9,Xo=new Map;if(d("ne")){for(const P of n.sets)if(!P.area)for(const N of[P.points[0],P.points.at(-1)])Xo.set(N.join(","),N)}function pc(P,N){for(const C of P){if(N==="rest"&&d("ne")&&n.sets.includes(C))continue;if(C.area){if(C.region==="ruled"){const ae=C.points.map(ce),J=Me(ae.length/2-1).map(Q=>{const fe=ae[Q],ye=ae[Q+1],oe=ae.at(-Q-2),we=ae.at(-Q-1);return"M"+((ye[0]-fe[0])*(we[1]-fe[1])<(ye[1]-fe[1])*(we[0]-fe[0])?[fe,we,oe,ye]:[fe,ye,oe,we]).join("L")+"Z"});Ee(Pe,"path",{d:J.join(""),fill:w(N),opacity:.154*e.styles[N].alpha/100,"pointer-events":"none","data-region":N}),Ee(Pe,"polygon",{points:ae.join(" "),fill:"none",stroke:w(N),"stroke-width":1.5,opacity:.7*e.styles[N].alpha/100,"pointer-events":"none"});continue}const ue=C.region==="prism"||C.region==="cube"?$r.map(([ae])=>ae.map(Mt)):[C.points];for(const ae of ue)Ee(Pe,"polygon",{points:ae.map(J=>ce(J).join(",")).join(" "),fill:w(N),...C.region==="polygon"?{stroke:w(N),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:(C.region==="polygon"?.7:.08)*e.styles[N].alpha/100,"pointer-events":"none","data-region":N});continue}const H=Math.max(2,e.styles[N].size*.69),W=(!$&&C.points.length===2?Me(97).map(ue=>C.at(ue/96)):C.points).map(Ho),Y=(e.styles.ne.size*ci*1.05+H/2)*A+1;for(const ue of Xo.values()){if(ue!==C.points[0]&&ue!==C.points.at(-1)&&!C.contains?.(ue))continue;const ae=Ho(ue);for(let J=1;J<W.length;J++){const Q=W[J-1],fe=W[J];mc(ae,Q,fe)>Y||(Q[2]=Math.min(Q[2],ae[2]),fe[2]=Math.min(fe[2],ae[2]))}}const le=et&&C.edge&&_i($r,...C.edge)<0;Yo(W,N,{width:H,rear:le})}}if(e.rest&&d("rest")&&(pc(n.restSets,"rest"),n.rest.forEach(P=>Lt(ce(P),"rest",{},Tr(P)))),d("ne")){pc(n.sets,"ne");for(const P of Xo.values())Lt(ce(P),"ne",{"data-equilibrium":"endpoint"},Tr(P),ci);n.ne.forEach(P=>Lt(ce(P),"ne",{},Tr(P)))}if(et&&d1(et,io),jr)for(const P of[...so.keys()].sort((N,C)=>N-C))jr.append(so.get(P));$n.length&&Pe.append(...$n,...tc);const ui=n.corners.map(P=>ce(P));function li(P,N){const C=ce(P);ui.push(C);const H=2*(N*A+2);ai.push({x:C[0],y:C[1],w:H,h:H})}if(d("weight")||Yn){if(d("ne")){for(const P of n.ne)li(P,e.styles.ne.size);for(const P of Xo.values())li(P,e.styles.ne.size*ci)}d("trace")&&e.styles.trace.initial&&li(e.p,e.styles.start.size)}const dc=n.edges.map(([P,N])=>[ce(Mt(P)),ce(Mt(N))]);function mc(P,N,C){const H=[C[0]-N[0],C[1]-N[1]],W=[P[0]-N[0],P[1]-N[1]];return Zn(P,dn(N,C,ke(St(H,W)/Math.max(1e-8,St(H,H)))))}if(d("response")||d("weight"))for(const[P,{from:N,to:C,strict:H,weight:W}]of n.preferences.entries()){const Y=ce(Mt(N)),le=ce(Mt(C)),ue=Zn(Y,le);if(ue<5)continue;const ae=Math.min(e.styles.response.size,ue*.34/A);if(d("response")&&H){const J=dn(Y,le,(d("weight")?.36:.5)+ae*A*.43/ue),Q=!l()&&uc(N,C),fe=cc(Y,J,"response",ae,w(Q?"sink":"response"));if(be(fe,"data-preference",N+"-"+C),Q&&(be(fe,"d","M-3.7 0 L-5 1.65 L0 0 L-5 -1.65 Z"),be(fe,"data-sink-arrow",N+"-"+C)),!$){const ye=_i($r,N,C),oe=Q?sc:ti;be(fe,"opacity",e.styles.response.alpha/100*oe(N,C,ye)),jr&&ye<0&&Pe.insertBefore(fe,jr)}}if(d("weight")){const J=W,Q=ke(e.styles.weight.size*A,11,20),ye=[d("response")&&H?.65:.5,.57,.73,.81,.21,.45,.28].map(ze=>dn(Y,le,ze)),oe=ze=>Math.min(...ui.map(me=>Zn(ze,me))),we=ye.filter(ze=>oe(ze)>Q*(1.15+.46*J.length)),Ce=we.find(ze=>dc.every(([me,Be],Se)=>P===Se||mc(ze,me,Be)>Q*.87)&&(!d("response")||!H||Zn(ze,dn(Y,le,.36))>ae*A*.58+Q*.55))??we[0]??ye.reduce((ze,me)=>oe(ze)>=oe(me)?ze:me);ui.push(Ce),fc(Ce[0],Ce[1],J,Q,"weight",w("weight"),qe("paper"),.86)}}if(Yn){const P=Me(n.corners.length);$||P.sort((N,C)=>dr[C]-dr[N]);for(const N of P){const C=n.corners[N],[H,W]=ce(C),Y=n.payoffLabels[N],le=a()?ro*(C[1]?-1:1):Zt?ro*(N?1:-1):0;fc(H,$?ke(W+le,Un,T-Un):W,Y,Un,"payoffLabels",w("payoffLabels"),qe("paper"),.84)}}const hc=ce(e.p);$||E(ln,O,dc),d("trace")&&e.styles.trace.initial&&n.active&&Lt(hc,"lead",{"data-dot":!0,"data-start":"highlight"});let ao=null;if(d("tracker")&&n.active&&d("trace")){ao=Lt(hc,"tracker",{"data-dot":!0});const P=Ee(null,"circle",{r:e.styles.tracker.size*A*2.1,fill:w("tracker"),opacity:.15});ao.prepend(P)}return{..._t,playMarker:()=>{const P=x();io.forEach(N=>N(P)),ao&&(be(ao,"visibility",P===0?"hidden":"visible"),be(ao,"transform","translate("+fn(ce(_(n)))+")"))}}}function $o(e){const n=e.map(s=>{const[i,c="0"]=String(s).split("e"),[a,u=""]=i.split(".");return{mantissa:BigInt(a+u),power:Number(c)-u.length}}),t=Math.min(...n.map(s=>s.power));return{scaled:n.map(({mantissa:s,power:i})=>s*10n**BigInt(i-t)),exponent:t,value:s=>t?+(s+"e"+t):Number(s)}}function to(e){return $o(e).scaled}function jo(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function Pn(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function To(e,n,t){if(e===0)return Pn(n,t[2],t[1]);if(n===0)return Pn(e,t[2],t[0]);if(e+n===1)return Pn(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const c=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*c?0:i}const Mi=[0,1,2];function b1([e,n]){const t=$o(e),r=$o(n),o=t.exponent>=-15&&t.scaled.every(l=>Math.abs(Number(l))<=Number.MAX_SAFE_INTEGER/4)?10**-t.exponent:1,s=l=>Mi.map(p=>Mi.map(f=>{const m=t.scaled[2*p+l]-t.scaled[2*f+l];return o===1?t.value(m):Number(m)})),i=s(0),c=s(1),a=Mi.map(l=>r.value(r.scaled[2*l+1]-r.scaled[2*l]));return{left:i,right:c,scale:o,g:a,difference:(l,p,f)=>Pn(f,i[l][p],c[l][p])/o}}function Ks(e,n,t,r){const o=[];function s(u){const l=[],p=[],f=[];for(const m of e(u))f.some(d=>n(d,m))||f.push(m);for(const m of f){if(f.some(h=>h!==m&&n(h,m)))continue;const d=t(m);if(d){l.push(d);continue}const y=o.find(h=>n(h.region,m)&&n(m,h.region))?.group??r(m,u);u&&o.push({region:m,group:y}),p.push(y)}return{points:l,sets:p}}const{points:i,sets:c}=s(!0);let a;return{ne:i,sets:c,supportTies:()=>a??=s(!1)}}const fu=[0,1,"both"];function pu(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),c=s(r);if(i&&c)return[0,1];if(t===r)return;const a=t===0?0:r===0?1:t/(t-r);if(i)return[0,a];if(c)return[a,1];if(n==="both"&&t<0!=r<0)return[a,a]}function y1(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function v1(e,n,t){const r=[];for(const o of fu)for(const s of fu){const i=pu(o,s,e[1],n[1],t),c=pu(s,o,e[0],n[0],t);!i||!c||r.push([i,c])}return r}const zi=e=>String(Number(e.toPrecision(8)));function w1(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,c=e.map(([u,l],p)=>{const f=p?"y":"x";return u===l?f+" = "+zi(u):zi(u)+" ≤ "+f+" ≤ "+zi(l)}).join(", "),a=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:c,at:a,points:i?[a(0,0),a(1,0),a(1,1),a(0,1)]:[a(0),a(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function k1(e,n){return Ks(t=>v1(e,n,t),y1,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,w1)}const x1=[0,1,"both"],Ki=[0,1,2],_1=[[1,0],[0,1],[0,0]];function ef(e,n,t,r,o=7,s=3){const i=[];for(let c=1;c<8;c++){if(c&~o)continue;const a=Ki.filter(f=>c&1<<f),u=a[0];let l=0,p=1;for(const f of Ki){if(f===u||!(o&1<<f))continue;const m=a.includes(f);if(!m&&!r)continue;const d=e[u][f],g=n[u][f];if(d===0&&g===0)continue;if(d<0&&g<0||m&&d>0&&g>0){l=2;break}if(!m&&d>=0&&g>=0)continue;const y=d===0?0:g===0?1:d/(d-g);(m||d<0)&&(l=Math.max(l,y)),(m||g<0)&&(p=Math.min(p,y))}if(!(l>p))for(const f of x1){if(s!==3&&(f==="both"||!(s&1<<f)))continue;const m=f==="both"?l:Math.max(l,f),d=f==="both"?p:Math.min(p,f);if(m>d)continue;const g=h=>f==="both"?h===0:!r||s!==3||(f===1?h>=0:h<=0),y=[];for(const h of a)if(g(t[h])&&y.push({xy:_1[h],support:1<<h,gain:t[h]}),!(s!==3||!r&&f!=="both"))for(const b of a){if(b<=h||!(t[h]<0&&t[b]>0||t[b]<0&&t[h]>0))continue;const w=t[b]/(t[b]-t[h]);y.push({xy:[h===0?w:0,h===1?w:b===1?1-w:0],support:1<<h|1<<b,gain:0})}y.length&&i.push({vertices:y,lo:m,hi:d,mask:c,accepts:g})}}return i}function M1(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function z1(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:c}=e,a=r.map(v=>v.xy),u=a.length,l=u===3&&o<s,p=u>=3||u===2&&o<s;if(u>=3&&!l){const v=[0,1].map(z=>a.reduce((S,E)=>S+E[z],0)/u),k=([z,S])=>Math.atan2(S-v[1],z-v[0]);a.sort((z,S)=>k(z)-k(S))}const f=(v,k=v,z=k)=>{let S=a[0];u>1&&(S=dn(S,a[1],v)),u>2&&(S=dn(S,u===3?a[2]:dn(a[3],a[2],v),k));const[E,O]=S,I=u===1?v:l?z:k;return[E,i&4?Math.min(1-E,O):1-E,o+(s-o)*I]},m=a.map(v=>[...v,o]),d=a.map(v=>[...v,s]),g=o===s?m:[...m,...l?d:d.reverse()],y=v=>String(Number(v.toPrecision(8))),h=v=>"("+v.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let w;l?w="All strategy profiles":u===1?w="(p, q) = "+h(a[0])+", "+b:u===2&&p?w="(p, q) on "+h(a[0])+" – "+h(a[1])+", "+b:u===2?w=h(g[0])+" – "+h(g[1]):(w="y = "+y(o),t&&n.some(v=>v!==0)&&(w+=o?", Right is optimal":", Left is optimal"));const x=Ki.filter(v=>r.some(k=>k.support&1<<v));let _;return x.length===1?_=[2*x[0],2*x[0]+1]:x.length===2&&o===s&&(o===0||o===1)&&(_=[2*x[0]+o,2*x[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(p?" surface":" segment"),formula:w,at:f,points:g,area:p,region:l?"prism":p?"polygon":void 0,edge:_,contains:([v,k,z])=>o<=z&&z<=s&&v>=0&&k>=0&&v+k<=1&&(v===0||!!(i&1))&&(k===0||!!(i&2))&&(v+k===1||!!(i&4))&&c(To(v,k,n))}}function S1(e,n,t){return Ks(r=>ef(e,n,t,r),M1,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>z1(r,t,o))}const ct={n:0n,d:1n},Hs={n:1n,d:1n},Ln=[ct,Hs],Ca={num:[0n,1n],den:[1n,0n]},Pt=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),Vt=e=>jo(e.n,e.d),Vn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),Do=(e,[n,t]=Ln)=>Vn(n,e)<=0&&Vn(e,t)<=0;function nf(e,n){const t=Vn(e[0],n[0])>0?e[0]:n[0],r=Vn(e[1],n[1])<0?e[1]:n[1];if(Vn(t,r)<=0)return[t,r]}const Za=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function tf(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function Nt(e,n){const t=tf(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function Hi(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=to([t,1]);return Nt((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const rf=([e,n,t,r])=>[e,t,n,r],At=([e,n],t)=>e*t.d+n*t.n,Rn=([e,n,t,r],o)=>[At([e,n],o),At([t,r],o)],P1=([e,n])=>n?Nt(-e,n):void 0;function zt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Ln:void 0;const r=Nt(-e,n);if(!t&&e>=0n&&e+n>=0n)return Ln;if(Do(r))return t?[r,r]:n>0n?[r,Hs]:[ct,r]}function Ra(e){const n=Ln.slice();for(const t of e){const r=P1(t);r&&Do(r)&&!n.some(o=>!Vn(r,o))&&n.push(r)}return n.sort(Vn)}function Yi([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return Pt(t?Nt(-e,t):Nt(-n,r));const o=[e,n,t,r].reduce(tf)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function Nn(e,n){return Nt(At(e.num,n),At(e.den,n))}function du(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=to([r?t+o:t-o,1]),c=At(n.den,e[0])>0n===r?1n:-1n,a=zt([c*(s*n.den[0]-i*n.num[0]),c*(s*n.den[1]-i*n.num[1])],!1);return a&&nf(e,a)}const Xi=(e,n)=>!!At(e.den,n)&&Do(Nn(e,n));function of({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function O1(e,n,t){const r=[0n,0n,0n];function o(s,[i,c],[a,u]){r[0]+=s*i*a,r[1]+=s*(i*u+c*a),r[2]+=s*c*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function mu(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function E1([e,n,t],r){if(!t)return n?[Nt(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[Nt(-n,2n*t)];let s=mu(o),i=1n;if(s*s!==o){const c=u=>u.toString(2).length,a=64+2*Math.max(...r.flat().map(c))+Math.max(c(t),c(n));i<<=BigInt(a),s=mu(o*i*i)}return[-s,s].map(c=>Nt(-n*i+c,2n*t*i))}const hs="xyz",Qi=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(Vt(e));function hu(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+hs[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?Qi({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function I1(e,n,t){const o=Me(97).map(s=>Hi(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,c],den:[a,u]}=s,l={num:[-i,a],den:[c,-u]},p=Nn(s,n),f=Nn(s,t);for(let m=1;m<96;m++)o.push(Nn(l,Hi(p,f,m/96)))}return o.sort(Vn).filter((s,i)=>!i||Vn(s,o[i-1]))}function N1({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],c=i.some(b=>b.some(w=>w.den[1])),a=!!o,u=(b,w)=>b.map(x=>Vt(Nn(x,w))),l=(b,w=b)=>{const x=Hi(n,t,b),_=u(r,x);return o?_.map((v,k)=>r[k]===o[k]?v:v*(1-w)+Vt(Nn(o[k],x))*w):_},p=[Qi(n)+" ≤ "+hs[e]+" ≤ "+Qi(t)],f=[];for(const[b,w]of r.entries()){if(b===e)continue;const x=o?.[b]??w,_=hu(w,e),v=x===w?hs[b]+" = "+_:_+" ≤ "+hs[b]+" ≤ "+hu(x,e);w.num[1]||w.den[1]||x.num[1]||x.den[1]?f.push(v):p.push(v)}const m=c?I1(i.flat(),n,t):[n,t],d=m.map(b=>u(r,b));o&&d.push(...m.reverse().map(b=>u(o,b)));const g=([b,w,x])=>4*b+2*w+x,y=!a&&d[0].every((b,w)=>w===e||(b===0||b===1)&&d.at(-1)[w]===b),h=o&&r.some((b,w)=>b===o[w]&&b.den[1]);return{name:(s?"Nash":"Rest")+(a?" surface":c?" curve":" segment"),formula:p.join(", "),equations:f,area:a,region:a?h?"ruled":"polygon":void 0,at:l,points:d,edge:y?[g(d[0].map((b,w)=>w===e?0:b)),g(d[0].map((b,w)=>w===e?1:b))]:void 0,contains:b=>{if(b[e]<Vt(n)||b[e]>Vt(t))return!1;let w=[n,t];for(let x=0;x<3;x++){if(!(b[x]>=0&&b[x]<=1))return!1;const _=r[x],v=o?.[x]??_;if(!_.num[1]&&!_.den[1]&&!v.num[1]&&!v.den[1]){if(b[x]<Vt(Nn(_,n))||b[x]>Vt(Nn(v,n)))return!1;continue}if(w=du(w,_,b[x],!0),w&&(w=du(w,v,b[x],!1)),!w)return!1}return!0}}}function $1(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:Me(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const Sr=[0,1,2],js=e=>Sr.filter(n=>n!==e),Kr=(e,n,t)=>n<t?e:rf(e),Ts=e=>!e.some(Boolean),j1=[0n,0n,0n,0n],ot=([e,n])=>!Vn(e,n);function Ys(e){return{axis:0,range:[e[0],e[0]],lower:e.map(Pt)}}function br(e,n,t){const r=t.map(Pt);return r[e]=Ca,{axis:e,range:n,lower:r}}function ea(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function T1(e,n){const t=n[e.axis];return Do(t,e.range)?e.lower.every((r,o)=>{const s=Vn(Nn(r,t),n[o]);return e.upper?s<=0&&Vn(n[o],Nn(e.upper[o],t))<=0:!s}):!1}function A1(e,n){const[t,r]=n.range,o=ot(n.range)?[t]:[t,r,Za(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(c=>T1(e,i.map(a=>Nn(a,c)))))}function F1(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):j1;for(const o of Ln)for(const s of Ln)for(const i of Ln){const c=[o,s,i];Sr.every(a=>{const[u,l]=js(a);return At(Rn(r(a,c[a]),c[u]),c[l])>=0n})&&t.push(Ys(c))}for(const o of Sr){const[s,i]=js(o);for(const c of Ln)for(const a of Ln){if(At(Rn(e[o],c),a))continue;const u=Rn(Kr(r(s,c),i,o),a),l=Rn(Kr(r(i,a),s,o),c);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const p=zt(u,!1),f=zt(l,!1);if(!p||!f)continue;const m=nf(p,f);if(m){const d=[ct,ct,ct];d[s]=c,d[i]=a,t.push(br(o,m,d))}}}for(const o of Sr)for(const s of Ln)t.push(...na(e,o,s,r(o,s),!1));for(const o of C1(e))o.lower.some((i,c)=>(!o.upper||i===o.upper[c])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*sf(e,n){const t=Ra(n.flatMap(of)),r=o=>n.every(s=>Xi(s,o));for(const[o,s]of t.entries())r(s)&&(yield Ys(n.map(i=>Nn(i,s)))),o&&r(Za(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*na(e,n,t,r,o){const[s,i]=js(n),c=zt(Rn(Kr(e[i],n,s),t),!0),a=zt(Rn(Kr(e[s],n,i),t),!0);if(!c||!a)return;const u=[ct,ct,ct];if(u[n]=t,u[s]=c[0],u[i]=a[0],ot(c)&&ot(a)){const h=At(Rn(r,u[s]),u[i]);(o?!h:h>=0n)&&(yield Ys(u));return}if(ot(c)||ot(a)){const h=zt(ot(c)?Rn(r,u[s]):Rn(rf(r),u[i]),o);h&&(yield br(ot(c)?i:s,h,u));return}const[l,p,f,m]=r,d=h=>ea(br(s,h,u),i,Pt(ct),Pt(Hs));if(Ts(r)||!o&&[l,l+p,l+f,l+p+f+m].every(h=>h>=0n)){yield d(Ln);return}const g=Yi(r);if(!g){const h=zt([l,p],o);if(!h)return;u[s]=h[0],yield ot(h)?br(i,Ln,u):d(h);return}const y=Ra([[l,p],[l+f,p+m]]);if(o){const h=u.map(Pt);h[s]=Ca,h[i]=g,yield*sf(s,h)}for(const[h,b]of y.entries()){const w=Rn(r,b);if(o?!w.some(Boolean):h===0||h===y.length-1){const z=zt(w,o);u[s]=b,z&&(yield br(i,z,u))}if(!h||o)continue;const x=[y[h-1],b],_=zt(Rn(r,Za(...x)),!1);if(!_)continue;const v=z=>!z.n||z.n===z.d?Pt(z):g,k=br(s,x,u);ot(_)?(k.lower[i]=v(_[0]),yield k):yield ea(k,i,v(_[0]),v(_[1]))}}function*C1(e){const n=Sr.filter(f=>!Ts(e[f]));if(n.length===1){const f=n[0];for(const m of na(e,f,ct,e[f],!0))yield ot(m.range)?br(f,Ln,m.lower.map(d=>Nn(d,m.range[0]))):ea(m,f,Pt(ct),Pt(Hs));return}const t=Sr.find(f=>Ts(e[f]))??1,[r,o]=js(t),s=Kr(e[o],t,r),i=Kr(e[r],t,o),c=([f,m,d,g])=>[[f,m],[d,g]];for(const f of Ra([...c(s),...c(i)]))(!Rn(s,f).some(Boolean)||!Rn(i,f).some(Boolean))&&(yield*na(e,t,f,e[t],!0));const a=Yi(s),u=Yi(i);if(!a||!u)return;const l=Sr.map(f=>f===t?Ca:f===r?a:u),p=O1(e[t],a,u);if(!p.some(Boolean))yield*sf(t,l);else for(const f of E1(p,l.flatMap(of)))Do(f)&&Xi(a,f)&&Xi(u,f)&&(yield Ys(l.map(m=>Nn(m,f))))}function Z1(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every(Ts)?$1():Ks(t=>F1(n,t),A1,t=>ot(t.range)?t.lower.map(r=>Vt(Nn(r,t.range[0]))):void 0,N1)}const Xt=[0,1,2],R1=Xt.map(e=>Xt.map(n=>BigInt(e===n))),go=([e,n,t])=>e+n+t,ta=e=>e.map(n=>jo(n,go(e)));function gu(e,n,t=7){const r=[];for(let o=1;o<8;o++){if(o&~t)continue;const s=p=>!!(o&1<<p),i=Xt.find(s),c=Xt.filter(p=>t&1<<p).map(p=>({row:Xt.map(f=>e[3*i+f]-e[3*p+f]),tie:s(p)})).filter(({row:p,tie:f})=>(n||f)&&p.some(Boolean)),a=p=>p.every((f,m)=>f===0n||f>0n&&s(m))&&c.every(({row:f,tie:m})=>{const d=f[0]*p[0]+f[1]*p[1]+f[2]*p[2];return m?d===0n:d>=0n}),u=[...R1,...c.map(p=>p.row)],l=[];for(const[p,[f,m,d]]of u.entries())for(const[g,y,h]of u.slice(0,p)){let b=[m*h-d*y,d*g-f*h,f*y-m*g];go(b)!==0n&&(go(b)<0n&&(b=b.map(w=>-w)),a(b)&&(l.some(w=>b.every((x,_)=>x*go(w)===w[_]*go(b)))||l.push(b)))}l.length&&r.push({vertices:l,accepts:a})}return r}function L1({vertices:e},n){const t=e.map(ta),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,p=l)=>dn(dn(r,o,l),s,p),contains:l=>l.every(p=>p>=0&&p<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(p=>Number(p.toPrecision(8))).join(", ")+")"),c=l=>dn(r,o,l),a=r.map((l,p)=>Math.abs(l-o[p])),u=a.indexOf(Math.max(...a));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:c,contains:l=>{const p=(l[u]-r[u])/(o[u]-r[u]);return p>=0&&p<=1&&c(p).every((f,m)=>Math.abs(f-l[m])<=1e-14)}}}function D1(e){const{scaled:n,exponent:t}=$o(e),r=(s,i,c)=>n[3*s+c]-n[3*i+c],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,restrictedNash:s=>gu(n,!0,s).map(i=>i.vertices.map(ta)),differences:Xt.map(s=>Xt.map(i=>Xt.map(c=>o(r(s,i,c))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,...Ks(s=>gu(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?ta(s[0]):void 0,L1)}}function q1(e,n,t){const{actions:r,slots:o}=lt(e),s=e==="simplex",i=Me(s?9:o()),c=i.map(l=>1<<l);function a(l,p,f){f>=0&&(c[l]|=1<<p),f<=0&&(c[p]|=1<<l)}if(s){const[l]=n;for(let p=0;p<3;p++)for(let f=p+1;f<3;f++)for(let m=0;m<3;m++){const d=l[3*f+m]-l[3*p+m];a(3*p+m,3*f+m,d),a(3*m+p,3*m+f,d)}}else for(const[l,p,f]of t)a(l,p,f);for(const l of i)for(const p of i)c[p]&1<<l&&(c[p]|=c[l]);const u=[];for(const l of new Set(c)){const p=i.filter(h=>l&1<<h);if(p.some(h=>c[h]!==l))continue;const f=p.map(h=>s?[Math.floor(h/3),h%3]:r(h)),m=p.length===i.length,d=s?Me(3).filter(h=>p.includes(4*h)):p,g=[];for(const[h,b]of t)!d.includes(h)||!d.includes(b)||s&&!(p.includes(3*h+b)&&p.includes(3*b+h))||g.push([h,b]);const y=Ui[e].filter(h=>s?m:h.every(b=>d.includes(b)));u.push({profiles:f,vertices:d,edges:g,faces:y,whole:m})}return u}function U1({kind:e,payoffs:n}){const t=n.map(E=>E.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:c,slots:a}=lt(e),u=Me(a()).map(i),l=(E,O,I)=>E[2*O]*(1-I)+E[2*O+1]*I;function p(E){const[O,I,j]=E,[T,$]=t;if(s())return[[T[0]*O+T[1]*I+T[2]*j,T[3]*O+T[4]*I+T[5]*j,T[6]*O+T[7]*I+T[8]*j]];if(r())return[[l(T,0,I),l(T,1,I)],[$[0]*(1-O)+$[2]*O,$[1]*(1-O)+$[3]*O]];if(o()){const A=Math.max(0,1-(O+I));return[[l(T,0,j),l(T,1,j),l(T,2,j)],[$[0]*O+$[2]*I+$[4]*A,$[1]*O+$[3]*I+$[5]*A]]}const Z=E.map(()=>[0,0]),F=E.length;for(let A=0;A<2**F;A++){const R=u[A];for(let q=0;q<F;q++){let B=t[q][A];for(let K=0;K<F;K++)q!==K&&(B*=R[K]?E[K]:1-E[K]);Z[q][R[q]]+=B}}return Z}const f=r()||e==="cube"?$o(t.flat()):void 0,m=e==="prism"?b1(t):void 0,d=[[],[],[]];function g(E,O,I){if(m)return E?m.g[O>>1]:m.difference(I>>1,O>>1,O%2);const{scaled:j,value:T}=f,$=a()*E,Z=j[$+I]-j[$+O];return d[E].push(Z),T(Z)}const y=e==="simplex"?D1(t[0]):void 0;function h(){const E=[];for(let O=0;O<a();O++)for(let I=O+1;I<a();I++){if(y){E.push([O,I,y.midpoint(O,I),0]);continue}const j=u[O],T=u[I],$=Me(j.length).filter(Z=>j[Z]!==T[Z]);if($.length===1){const Z=$[0];E.push([O,I,g(Z,O,I),Z])}}return E}const b=Me(a()).map(c),w=h(),x=E=>String(ve(E,3)||Number(E.toPrecision(3))),_=b.map((E,O)=>s()?x(t[0][4*O]):"("+t.map(I=>x(I[O])).join(", ")+")"),v=w.map(([E,O,I])=>({from:I<0?O:E,to:I<0?E:O,strict:I!==0,weight:x(Math.abs(I))})),k=e==="square"||e==="cube"?t.map((E,O)=>w.filter(([,,,I])=>I===O).map(([,,I])=>I)):[],z=q1(e,t,w),S={matrices:t,payoffs:p,corners:b,edges:w,payoffLabels:_,preferences:v,binaryGains:k,sinks:z};if(e==="square"){const E=k.map(I=>I[0]),O=k.map(I=>I[1]);return{...S,kind:e,low:E,high:O,...k1(E,O)}}if(e==="prism"){const E=m;return{...S,kind:e,gains:E,...S1(E.left,E.right,E.g)}}return e==="cube"?{...S,kind:e,exactGains:()=>d,...Z1(d)}:{...S,kind:e,...y}}const Ur=e=>Math.log(e)-Math.log1p(-e),wr=7200,af=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function Re(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function cf(e,n){return(t,r,o,s=0)=>{const i=e(r,s),c=n(t,s),a=e(r+o*c/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),p=n(t+o*a/2,s+o/2),f=e(r+o*p,s+o),m=n(t+o*l,s+o);return[t+o*(i+2*a+2*l+f)/6,r+o*(c+2*u+2*p+m)/6]}}function La(e,n,t,r,o=1/64,s){const[i,c]=s?.mass??[e[0],1-e[0]],a=e.at(-1),u=s?Math.log(i)-Math.log(c):Ur(i),l=(x,_)=>s?s.lift(Re(x),Re(-x),_):[Re(x),_],p=Pn(a,t[0],r[0]),f=s&&i===1?Pn(c,r[1],t[1]):Pn(i,t[1],r[1]),m=i===0||c===0||t[0]===0&&r[0]===0,d=a===0||a===1||t[1]===0&&r[1]===0;if((m||p===0)&&(d||f===0))return()=>e;if(m||d||t[0]===r[0]&&t[1]===r[1]){const x=Ur(a);return _=>{if(_<=0)return e;const v=Math.min(_,n),k=d?a:Re(x+v*f);return m?s?s.lift(i,c,k):[i,k]:l(u+v*p,k)}}const g=(a===c||i<1&&i===1-a)&&t[0]===-r[1]&&r[0]===-t[1],y=x=>Pn(Re(x),t[0],r[0]),h=x=>g?-y(-x):Pn(Re(x),t[1],r[1]),b=af(t,r),w=b>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return uf(e,n,o,b,[u,g?-u:Ur(a)],y,h,(x,_)=>l(x,Re(_)),w)}function uf(e,n,t,r,o,s,i,c,a=!1){const u=cf(s,i),l=s(o[1],0),p=i(o[0],0),f=Math.abs(l)>=Math.abs(p)?m=>(m[0]-o[0])*Math.sign(l):m=>(m[1]-o[1])*Math.sign(p);return Fo(e,n,t,r,o,(m,d,g)=>u(m[0],m[1],d,g),(m,d)=>c(m[0],m[1],d),a?f:void 0)}function Ao(e){return(n,t)=>{const r=(a,u)=>n.map((l,p)=>l+u*a[p]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),c=e(r(i,t));return n.map((a,u)=>a+t*(o[u]+2*s[u]+2*i[u]+c[u])/6)}}function Fo(e,n,t,r,o,s,i,c){c&&(t=Math.min(t,1/r));const a=c?1e-13:1e-10;function u(l,p,f){const m=s(l,p,f);if(p*r<=(c?1/256:1/32))return m;const d=p/2,g=s(l,d,f),y=s(g,d,f+d);if(m.every((b,w)=>Math.abs(b-y[w])<=a))return y;const h=u(l,d,f);return u(h,d,f+d)}return Da(e,n,t,o,u,i,c)}function lf(e,n,t){for(;e>t&&n/e<=6400;)e/=2;return e}const ff=Symbol("orbit deadline");let Gr;function G1(e,n){const t=Gr;try{return Gr=e===1/0?void 0:{deadline:performance.now()+e,checks:0},n()}catch(r){if(r!==ff)throw r}finally{Gr=t}}function sr(){if(Gr&&Gr.checks++%8===0&&performance.now()>=Gr.deadline)throw ff}function Da(e,n,t,r,o,s,i){const c=Math.floor(n/t),a=[r];let u;for(let p=0;p<c;p++){if(sr(),a.push(o(a[p],t,p*t)),!i||i(a[p])>=0||i(a[p+1])<0)continue;let f=0,m=t;for(let d=0;d<48;d++){const g=(f+m)/2;i(o(a[p],g,p*t))<0?f=g:m=g}u=p*t+m;break}const l=p=>{if(p<=0)return e;sr();let f=Math.min(p,n);u&&f>u&&(f%=u);const m=Math.floor(f/t),d=f-m*t;return s(d?o(a[m],d,m*t):a[m],f)};return l.period=u,l}function B1([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function J1(e,n,t,r,o){return pt(e,n,s=>La(s,e,t,r),Math.max(18,9*af(t,r)),o)}function pt(e,n,t,r=18,o=!1){const s=r*e>wr,i=Math.ceil(Math.min(wr,r*e)/n),c=n*i,a=new WeakMap;function u(f){const m=t(f),d=Array.from({length:n+1},(g,y)=>m(e*(y/n)));return a.set(d,{at:m}),d}function l(f){const m=a.get(f);return!m||i===1?f:m.line??=Array.from({length:c+1},(d,g)=>g%i===0?f[g/i]:m.at(e*(g/c)))}function p(f){const m=a.get(f);if(!m)return f;if(m.lap)return m.lap;if(s&&m.at.period){const d=m.at.period,g=Math.min(wr,Math.ceil(r*d));m.lap=Array.from({length:g+1},(y,h)=>m.at(d*(h/g)))}else{const d=o?B1(f[0]):1/0,g=l(f);m.lap=d<e?[...g.slice(0,Math.ceil(d*c/e)),m.at(d)]:g}return m.lap}return{drawingLimited:s,drawingLimitedFor(f,m){if(!s||f.every(g=>g===f[0]))return!1;const d=!m&&a.get(f)?.at.period;return d?r*d>wr:r*e>c},sample:u,line:l,portrait:p,position:(f,m)=>a.get(f)?.at(m)??f[0]}}function Si(e,n,t){return Pn(n,Pn(t,e[0],e[1]),Pn(t,e[2],e[3]))}const pf=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function Xs(e){const n=e.exactGains();return pf.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(c=>c?c>0?r:2n-r:o),i=n.map(([c,a,u,l],p)=>{const[f,m]=s.filter((d,g)=>g!==p);return BigInt(t[p])*((2n-f)*((2n-m)*c+m*a)+f*((2n-m)*u+m*l))});if(i.some((c,a)=>t[a]&&c!==i[t.indexOf(1)]))return!1}return!0})}function Co(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function df(e,n){const t=Co(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function V1(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(d,g,y)=>[Si(t,g,y),Si(r,d,y),Si(o,d,g)],c=([d,g,y])=>i(d,g,y);function a(d,g){if(d.every((h,b)=>h===0||h===1||g[b]===0))return!0;if(d.some((h,b)=>h!==0&&h!==1&&Math.abs(g[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(h=>h.every((b,w)=>b===d[w]))||y.sets.some(h=>h.contains?.(d))}function u(d){const g=c(d);return a(d,g)?[0,0,0]:d.map((y,h)=>y===0||y===1?0:y*(1-y)*g[h])}function l(d,g,y,h){const[b,w]=[0,1,2].filter(k=>k!==g);function x(k){const z=[k,k,k];z[g]=d[g];const S=c(z);return[S[b],S[w]]}const _=La([d[b],d[w]],y,x(0),x(1),h),v=k=>{if(k<=0)return d;const z=d.slice();return[z[b],z[w]]=_(k),z};return v.period=_.period,v}const p=d=>d.map(Re);let f;function m(d,g,y=1/128){const h=c(d);if(a(d,h))return()=>d;const b=d.findIndex((k,z)=>k===0||k===1||n[z].every(S=>S===0));if(b>=0)return l(d,b,g,y);const w=d.map(Ur);if(n.every(k=>k.every(z=>z===k[0])))return k=>k<=0?d:w.map((z,S)=>Re(z+Math.min(k,g)*h[S]));const x=df(f??=Xs(e),d),_=(k,z,S)=>x(i(Re(k),Re(z),Re(S)));function v(k,z){const S=k[0],E=k[1],O=k[2],I=z/2,j=_(S,E,O),T=_(S+I*j[0],E+I*j[1],O+I*j[2]),$=_(S+I*T[0],E+I*T[1],O+I*T[2]),Z=_(S+z*$[0],E+z*$[1],O+z*$[2]),F=[0,0,0];for(let A=0;A<3;A++)F[A]=k[A]+z*(j[A]+2*T[A]+2*$[A]+Z[A])/6;return F}return Fo(d,g,y,s,x(w),v,p)}return{differences:c,field:u,solve:m,speed:s}}function W1(e,n,t){const{field:r,solve:o,speed:s}=V1(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}const qa=[0,1,2],lo=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function mf({delta:e},n){const t=to(n);for(const r of qa){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function Pi([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function K1({delta:e}){const n=qa.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function H1(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&K1(e);function o(u){const l=u.indexOf(Math.max(...u));let p=!1;for(const m of qa){if(!u[m]||m===l)continue;const d=n[m][l],g=lo(d,u);if(g!==0){if(Math.abs(g)>8*Number.EPSILON*lo(d.map(Math.abs),u))return!1;p=!0}}if(!p)return!0;const f=e.supportTies();return f.points.some(m=>m.every((d,g)=>d===u[g]))||f.sets.some(m=>m.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(d,g)=>u[d]*u[g]*lo(n[d][g],u),p=l(0,1),f=l(0,2),m=l(1,2);return[u[0]?p+f:0,u[1]?m-p:0,u[2]?-f-m:0]}const i=u=>{const l=Pi(u);return[lo(n[0][2],l),lo(n[1][2],l)]},c=Ao(i);function a(u,l,p=1/128){if(o(u))return()=>u;const f=mf(e,u);if(f){let g=function([O]){const I=[0,0,0],j=Re(O);return I[y]=x*j,I[h]=_*j,I[b]=Re(-O),I};const{i:y,j:h,k:b,mass:w,a:x,b:_}=f,v=n[u[y]?y:h][b],k=x*v[y]+_*v[h],z=v[b],S=Math.log(w)-Math.log(u[b]);if(z===k)return O=>O<=0?u:g([S+Math.min(O,l)*z]);const E=Ao(([O])=>[k*Re(O)+z*Re(-O)]);return Fo(u,l,p,Math.max(Math.abs(k),Math.abs(z)),[S],E,g)}const m=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(g=>g.every(y=>y===g[0])))return g=>g<=0?u:Pi(m.map((y,h)=>y+Math.min(g,l)*n[h][2][0]));let d;if(r){const g=i(m),y=Math.abs(g[0])>Math.abs(g[1])?0:1;d=h=>(h[y]-m[y])*Math.sign(g[y])}return Fo(u,l,p,t,m,c,Pi,d)}return{field:s,solve:a,speed:t}}function Y1(e,n,t){const{field:r,solve:o,speed:s}=H1(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}const bu=e=>[1-e,e];function cn(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],bu(n[2])]:n.map(bu)}const Er=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]);function Hr(e,n,t,r){return(!t||e+n>1)&&(e<n?n=1-e:e=1-n),[e,n,r]}function ra(e,n){return e.kind==="prism"?Hr(n[0][0],n[0][1],n[0][2],n[1][1]):Er(e,n)}const fo=(e,n,t)=>e[0]*n+e[1]*t,yu=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function hf(e,{player:n,action:t,base:r},o=1){const s=f=>o===1?f:f.map(m=>m*o);if(e.kind==="simplex"){const f=s(e.differences[t][r]);return m=>yu(m[0],f)}if(e.kind==="prism"){const{difference:f,g:m}=e.gains;if(n===1){const y=s(m);return h=>yu(h[0],y)}const d=o*f(t,r,0),g=o*f(t,r,1);return y=>fo(y[1],d,g)}const[i,c,a,u]=s(e.binaryGains[n]);if(e.kind==="square")return f=>fo(f[1-n],i,c);const[l,p]=[0,1,2].filter(f=>f!==n);return f=>fo(f[l],fo(f[p],i,c),fo(f[p],a,u))}function X1([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function Q1(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(X1(e).every(g=>g===0))return()=>e;const c=g=>o+i*Math.exp(-g),a=g=>i*Math.exp(-g)/c(g),u=g=>Math.min(n,g),l=Ur(s);if(!o&&!i)return g=>g<=0?e:[1,0,Re(l-2*u(g))];if(r===0)return g=>{if(g<=0)return e;const y=c(u(g));return[0,o/y,Re(l-3*Math.log(y))]};if(s===0||s===1)return g=>{if(g<=0)return e;const y=u(g),h=r*Math.exp((2-4*s)*y),b=h+c(y),w=h/b;return Hr(w,o/b,i,s)};const p=cf((g,y)=>2-4*Re(g)+a(y),(g,y)=>3*a(y)*Re(-g)-2*Re(g)),f=Math.floor(n/t),m=new Float64Array(f+1),d=new Float64Array(f+1);m[0]=Math.log(r)-Math.log(o+i),d[0]=l;for(let g=0;g<f;g++)[m[g+1],d[g+1]]=p(m[g],d[g],t,g*t);return g=>{if(g<=0)return e;const y=u(g),h=Math.floor(y/t),b=y-h*t,[w,x]=b?p(m[h],d[h],b,h*t):[m[h],d[h]],_=Re(w);return Hr(_,Re(-w)*(o/c(y)),i,Re(x))}}const eb=[0,1,2];function nb({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>Math.max(...u.flat())/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function c([u,l,p]){const f=Math.max(0,1-(u+l)),m=u*l*o(0,1,p);return[m+u*f*o(0,2,p),-m+l*f*o(1,2,p),p*(1-p)*To(u,l,r)]}function a(u,l,p=1/128){if(c(u).every(F=>F===0))return()=>u;const[f,m,d]=u,g=[f,m,Math.max(0,1-(f+m))],y=eb.filter(F=>g[F]>0),h=Ur(d),b=[];for(const F of y){const A=b.find(([R])=>e[F][R]===0&&n[F][R]===0);A?A.push(F):b.push([F])}if(b.length===1){const F=To(f,m,r);return A=>A<=0?u:[f,m,Re(h+Math.min(A,l)*F)]}if(b.length===2){let F=function(K,re,ge){const je=[0,0,0];for(const[Ge,Hn]of b.entries())for(const Te of Hn)je[Te]=(Ge?re:K)*(g[Te]/q[Ge]);return Hr(je[0],je[1],je[2],ge)};const[[A],[R]]=b,q=b.map(K=>K.reduce((re,ge)=>re+g[ge],0)),B=b.map((K,re)=>K.reduce((ge,je)=>ge+r[je]*(g[je]/q[re]),0));return La(u,l,[o(A,R,0),B[1]],[o(A,R,1),B[0]],p,{mass:q,lift:F})}const w=(F,A)=>n[F][A]-e[F][A],[x,_,v]=y.sort(w),k=e[v][x],z=n[v][x],S=z===k?0:w(_,x)/(z-k),E=(e[_][x]-S*k)/t,O=g.map(Math.log);function I(F,A){const R=O[x],q=O[_]+S*F+E*A,B=O[v]+F,K=Math.max(R,q,B),re=Math.exp(R-K),ge=Math.exp(q-K),je=Math.exp(B-K),Ge=[0,0,0];return Ge[x]=re,Ge[_]=ge,Ge[v]=je,Ge}const j=(F,A,R)=>{const[q,B,K]=I(F,R),re=q+B+K,ge=q/re;return Hr(ge,B/re,K,Re(A))};if(d===0||d===1||r.every(F=>F===0)){const F=o(v,x,d);return A=>{if(A<=0)return u;const R=Math.min(A,l),[q,B]=j(F*R,h,R);return[q,B,d]}}const T=F=>o(v,x,Re(F)),$=(F,A)=>{const[R,q,B]=I(F,A);return(R*r[0]+q*r[1]+B*r[2])/(R+q+B)},Z=i>8&&E===0&&k<0&&z>0&&r[x]>0&&r[v]<0&&r[x]>=r[_]&&r[_]>=r[v];return uf(u,l,p,i,[0,h],T,$,j,Z)}return{field:c,solve:a,speed:i}}function tb(e,n,t,r){const{field:o,solve:s,speed:i}=nb(e);return{field:o,...pt(n,t,c=>r?Q1(c,n):s(c,n),r?18:Math.max(18,9*i))}}const Bn=e=>Math.max(0,...e.map(Math.abs)),Oi=-Math.log(Number.EPSILON);function Ua(e){const n=e.length,t=e.map((r,o)=>[...r,...Me(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const c=t[i][r];t[i]=t[i].map((a,u)=>a-c*t[r][u])}}return t.map(r=>r.slice(n))}function Qs(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:c,action:a})=>t[c][a]),s=e.axes.map(({player:c,action:a})=>{const u=t.slice();return u[c]=t[c].map((l,p)=>+(p===a)),e.gains(u)}),i=r.map((c,a)=>o.map((u,l)=>u*(s[l][a]-c)-(a===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function gf(e,{lo:n,hi:t}){const r=Me(1<<n.length).map(a=>Qs(e,n.map((u,l)=>a&1<<l?t[l]:u))),o=a=>{const u=r.map(a);return[Math.min(...u),Math.max(...u)]},s=n.map((a,u)=>o(l=>l.weights[u])),i=n.map((a,u)=>o(l=>l.gain[u])),c=i.map(([a,u],l)=>s.map(([p,f],m)=>{const[d,g]=o(h=>h.conditional[m][l]),y=l===m?e.lambda:0;return[Math.min(p*(d-u),f*(d-u))-y,Math.max(p*(g-a),f*(g-a))-y]}));return{gains:i,jac:c}}function bf(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function rb(e,n,t){const r=Qs(e,n).jac,o=Ua(r)?.map(p=>p.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(Bn(e.low),Bn(e.high),e.lambda),i=e.rate(n).map(p=>Math.abs(p)+s),c=2*Bn(o.map(p=>St(p,i)));if(!n.some((p,f)=>Math.abs(p-t[f])>c))return!1;const a={lo:n.map(p=>p-c),hi:n.map(p=>p+c)},l=bf(gf(e,a).jac,r).map(p=>p.reduce((f,m)=>f+m,0));return o.every(p=>St(p,l)<.5)}function vu(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(a=>a===0))return r;const i=Ua(Qs(e,r).jac);if(!i)return;const c=i.map(a=>St(a,s));if(r=r.map((a,u)=>a-c[u]),Bn(c)<2e-13*(1+Bn(r))&&Bn(e.rate(r))<=t)return r}}function yf(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(Bn(n),Bn(t),r);function c(f){if(!f.every(Number.isFinite)||Bn(f)>746||Bn(e.rate(f))>i){s=!0;return}const m=e.decode(f);o.some(d=>d.every((g,y)=>Math.abs(g-m[y])<1e-12))||o.push(m)}if(e.constant)return c(n.map(f=>f/r)),{points:o,incomplete:s};const a=n.map(()=>0);if(e.centered){if(c(a),e.axes.length===2&&e.axes[0].player===e.axes[1].player){const m=e.vertices.map(g=>[0,...g]),d=[0,1,2].flatMap(g=>{const y=(g+1)%3;return[m[g][y]-m[g][g],m[y][y]-m[y][g]]});if(d.every(g=>g>0)||d.every(g=>g<0))return{points:o,incomplete:s}}const f=a.length===2&&e.axes[0].player!==e.axes[1].player;if(a.length===1||f){const[m,d]=e.vertices[e.vertices.length-1];if(f?m/r*(d/r)>4:m>2*r){const g=w=>f?d*Math.tanh(w/2)/r:w;let y=0,h=Math.min(746,Math.abs(m)/r);for(let w=0;w<80;w++){const x=(y+h)/2;m*Math.tanh(g(x)/2)>r*x?y=x:h=x}const b=f?[h,g(h)]:[h];c(b),c(b.map(w=>-w))}return{points:o,incomplete:s}}}const u=f=>{const m=f/r;return r>i||Math.abs(m)<=746?m:(s=!0,Math.sign(m)*746)},l=[{lo:n.map(u),hi:t.map(u)}];let p=0;for(;p<l.length&&p<1800;){const{lo:f,hi:m}=l[p++],d=f.map((O,I)=>(O+m[I])/2),g=f.map((O,I)=>(m[I]-O)/2),y=gf(e,{lo:f,hi:m}),h=i/r;for(const[O,[I,j]]of y.gains.entries())f[O]=Math.max(f[O],I/r-h),m[O]=Math.min(m[O],j/r+h);if(f.some((O,I)=>O>m[I]))continue;const b=Qs(e,d),w=Ua(b.jac);if(w){const O=e.rate(d),I=d.map((F,A)=>F-St(w[A],O)),j=bf(y.jac,b.jac),T=j.map(F=>St(F,g)+i),$=j.map(F=>F.reduce((A,R)=>A+R,0));let Z=!0;for(const[F,A]of w.entries()){const R=A.map(Math.abs),q=St(R,T);St(R,$)>=.95&&(Z=!1),f[F]=Math.max(f[F],I[F]-q),m[F]=Math.min(m[F],I[F]+q)}if(f.some((F,A)=>F>m[A]))continue;if(Z){const F=vu(e,I,i);if(F&&F.every((A,R)=>A>=f[R]-1e-11&&A<=m[R]+1e-11)){c(F);continue}}}const x=f.map((O,I)=>m[I]-O),_=Math.max(...x);if(_<1e-9&&Bn(g)<1e-9){const O=vu(e,d,i);O&&O.every((I,j)=>I>=f[j]-1e-9&&I<=m[j]+1e-9)&&c(O),s=!0;continue}if(_<Bn(g)){l.push({lo:f,hi:m});continue}const v=x.indexOf(_),z=(_>Oi?[0,-Oi,Oi].find(O=>f[v]<O&&O<m[v]):void 0)??(f[v]+m[v])/2,S=m.slice(),E=f.slice();S[v]=E[v]=z,l.push({lo:f,hi:S},{lo:E,hi:m})}return{points:o,incomplete:s||p<l.length}}function Ga(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function ob(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=to(e.matrices[r]),c=a=>Ga(n.map((u,l)=>l===r?[a]:u)).reduce((u,l)=>u+i[l.reduce((p,f)=>2*p+f,0)],0n);return c(o)===c(s)})}function sb(e,n,t,r){const o=t.flatMap(([h,...b],w)=>b.map(x=>({player:w,action:x,base:h}))),s=o.map(h=>hf(e,h)),i=h=>s.map(b=>b(h)),c=t.map((h,b)=>h.map(w=>Me(n[b]).map(x=>+(w===x)))),a=Ga(c).map(i),u=o.map((h,b)=>Math.min(...a.map(w=>w[b]))),l=o.map((h,b)=>Math.max(...a.map(w=>w[b]))),p=u.every((h,b)=>h===l[b]),f=h=>o.map(({player:b,action:w,base:x})=>Math.log(h[b][w])-Math.log(h[b][x]));function m(h){let b=0;return t.map((w,x)=>{const[_,v]=w;if(w.length===1)return c[x][0];const k=h[b++];if(w.length===2){const T=n[x]===2?[0,0]:[0,0,0];return T[_]=Re(-k),T[v]=Re(k),T}const z=h[b++],S=Math.max(0,k,z),E=Math.exp(-S),O=Math.exp(k-S),I=Math.exp(z-S),j=E+O+I;return[E/j,O/j,I/j]})}function d(h){return ra(e,m(h))}function g(h){const b=m(h);return s.map((w,x)=>w(b)-r*h[x])}const y=!p&&ob(e,t,o);return{axes:o,vertices:a,low:u,high:l,constant:p,centered:y,lambda:r,gains:i,encode:f,shares:m,decode:d,rate:g}}function Ba(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),p=r.get(l);if(p)return p;const f=sb(e,t,u,n);return r.set(l,f),f}const s=o(t.map(Me)),i=u=>u.map(l=>Me(l.length).filter(p=>l[p]>0)),c=new Map;function a(u){const l=c.get(u);if(l)return l;const p=yf(u);return p.points=p.points.filter(f=>o(i(cn(e,f)))===u?!0:(p.incomplete=!0,!1)),p.points.length||(p.incomplete=!0),c.set(u,p),p}return{sizes:t,full:s,on:o,support:i,restOn:a}}function ib(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=Ba(e,n),c=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function a(){const d=t.map(y=>Me(2**y-1).map(h=>Me(y).filter(b=>h+1&1<<b))),g=Ga(d).map(y=>i(o(y)));return{rest:g.flatMap(y=>y.points),restIncomplete:g.some(y=>y.incomplete)}}function u(d){const g=cn(e,d),y=o(s(g)),h=y.encode(g),b=y.gains(g).map((k,z)=>k-n*h[z]),w=t.map(k=>Array(k).fill(0));y.axes.forEach(({player:k,action:z},S)=>{w[k][z]=b[S]});const x=w.map((k,z)=>{const S=k.map(()=>0);for(let E=0;E<k.length;E++)for(let O=0;O<E;O++){const I=g[z][E]*g[z][O]*(k[E]-k[O]);S[E]+=I,S[O]-=I}return S}),_=Er(e,x),v=b.every(k=>k===0)||_.every(k=>Math.abs(k)<=1e-12*c)&&i(y).points.some(k=>k.every((z,S)=>z===d[S]));return{model:y,u:h,fixed:v,velocity:_}}function l(d){const{velocity:g,fixed:y}=u(d);return y?d.map(()=>0):g}let p;function f(d,g){if(e.kind==="cube"&&d.axes.length===3)return df(p??=Xs(e),g);if(d.axes.length===2&&d.axes[0].player!==d.axes[1].player){const y=cn(e,g),[h,b]=d.axes.map(({player:_,action:v})=>y[_][v]),[,w,x]=d.vertices;if((h===1-b||b===1-h)&&w[0]===-w[1]&&x[0]===-x[1])return _=>[_[0],-_[0]]}if(e.kind==="simplex"&&d.axes.length===2){const{delta:y}=e;for(const[h,b,w]of[[0,1,2],[0,2,1],[1,2,0]])if(g[h]===g[b]&&y(h,b,w)===0n&&y(h,b,h)===-y(h,b,b))return x=>(x[b-1]=h===0?0:x[h-1],x)}return y=>y}function m(d,g,y=1/128){const{model:h,u:b,fixed:w}=u(d);if(w)return()=>d;if(h.constant)return _=>{if(_<=0)return d;const v=Math.min(g,_),k=Math.exp(-n*v),z=n*v<Number.EPSILON?v:-Math.expm1(-n*v)/n;return h.decode(b.map((S,E)=>k*S+z*h.low[E]))};const x=f(h,d);return Fo(d,g,y,Math.max(c,4*n),x(b),Ao(_=>x(h.rate(_))),h.decode)}return{field:l,solve:m,speed:c,stationary:a}}function ab(e,n,t,r,o){const s=ib(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...pt(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function vf(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function wf(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=Xs(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=Co(n,t);return r&&vf(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([c])=>{const a=c.slice();return a[o]=a[s]=(c[o]+c[s])/2,a}}}}function kf(e,n){const t=mf(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([c])=>{const a=c[r]+c[o],u=c.slice();return u[r]=s*a,u[o]=i*a,u}}function Ja(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function qo(e,n=1,t=1){const r=e.corners.map(m=>cn(e,m));let o=0,s=0;const i=r[0].map((m,d)=>{const g=o;o+=m.length;const y=Me(m.length).flatMap(h=>Me(h).map(b=>{const w=hf(e,{player:d,base:b,action:h},t),x=Math.max(...r.map(_=>Math.abs(w(_))));return s=Math.max(s,x/n),{base:b,action:h,gain:w,scale:x}}));return{start:g,end:o,pairs:y}}),c=m=>i.map(({start:d,end:g})=>m.slice(d,g));function a(m,d){let g=!1;for(const[h,{pairs:b}]of i.entries())for(const{base:w,action:x,gain:_,scale:v}of b){if(!d[h][w]||!d[h][x])continue;const k=_(d);if(k!==0){if(Math.abs(k)>32*Number.EPSILON*v)return!1;g=!0}}if(!g)return!0;const y=e.supportTies();return y.points.some(h=>h.every((b,w)=>b===m[w]))||y.sets.some(h=>h.contains?.(m))}function u(m,d){const g=i.flatMap(({pairs:_},v)=>_.filter(({base:k,action:z})=>d(v,k)&&d(v,z)).map(k=>({...k,player:v})));if(g.length!==2)return;const[y,h]=g,b=r.filter(_=>_.every((v,k)=>d(k,v.indexOf(1)))),w=[[1,1],[1,-1]].filter(([,_])=>b.every(v=>v[y.player][y.action]===v[h.player][h.action]!==(_===1)||y.gain(v)===_*h.gain(v))),x=Co(w,g.map(({player:_,action:v})=>m[_][v]));if(x)return _=>{const v=_[y.player],k=_[h.player];return k[h.base]=v[x[1]>0?y.base:y.action],k[h.action]=v[x[1]>0?y.action:y.base],_.flat()}}let l;function p(m,d){if(e.kind==="simplex")return kf(e,m);if(e.kind==="cube"&&m.every(g=>g>0&&g<1)){const g=Co(l??=Xs(e),m);return g&&vf(g)}return u(d,(g,y)=>d[g][y]>0)}function f(m,d,g,y,h,b,{maxStep:w=1/0,tolerance:x=2e-10,minScale:_=1e-300}={}){const v=b??(E=>E.flat()),k=Ao(E=>v(h(c(E))));function z(E,O){const I=O/2;if(O>w)return z(z(E,I),I);const j=k(E,O),T=k(k(E,I),I);if(O>1e-13&&T.some(($,Z)=>Math.abs($-j[Z])>x*Math.max($,E[Z],_))){const $=z(E,I);return z($,I)}for(let $=0;$<T.length;$++){const Z=T[$]+(T[$]-j[$])/15;Z>0&&(T[$]=Z)}for(const{start:$,end:Z}of i){let F=0;for(let A=$;A<Z;A++)F+=T[A];if(F!==1)for(let A=$;A<Z;A++)T[A]/=F}return b?b(c(T)):T}const S=lf(g,d,w);return Da(m,d,S,v(y),z,E=>ra(e,c(E)))}return{pure:r,groups:i,speed:s,coordinates:m=>ra(e,m),integrate:f,faceAlignment:u,supportStationary:a,supportAlignment:p,split:c}}function gs(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function cb([e,n,t],r,o,s){if(!t){const h=gs(e,n,r);return[-h,h,0]}if(!n){const h=gs(e,t,o);return[-h,0,h]}if(!e){const h=gs(n,t,s);return[0,-h,h]}const[i,c,a]=Ja(r,o,s),u=e*i,l=n*c,p=t*a,f=u+l+p,m=(h,b,w,x,_)=>h>0?b*(_/f)*-Math.expm1(-h):w*(x/f)*Math.expm1(h),d=m(r,e,n,u,l),g=m(o,e,t,u,p),y=m(s,n,t,l,p);return[-d-g,d-y,g+y]}function ub(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=qo(e,n);function c(l){return t.map(({pairs:p},f)=>{const[m,d,g]=p,y=m.gain(l)/n;if(d)return cb(l[f],y,d.gain(l)/n,g.gain(l)/n);const h=gs(l[f][0],l[f][1],y);return[-h,h]})}function a(l){const p=cn(e,l);return i(l,p)?l.map(()=>0):Er(e,c(p)).map(f=>f===0?0:f)}function u(l,p,f=1/64){const m=cn(e,l);return i(l,m)?()=>l:o(l,p,f,m,c,s(l,m))}return{field:a,solve:u,speed:r}}function lb(e,n,t,r){const{field:o,solve:s,speed:i}=ub(e,n);return{field:o,...pt(t,r,c=>s(c,t),Math.max(18,9*i))}}function as(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function fb(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=qo(e,n),{full:i,restOn:c}=Ba(e,n);function a(){const{points:d,incomplete:g}=c(i),y=d.filter(h=>!h.includes(1));return{rest:y,restIncomplete:g||y.length!==d.length}}function u(d){return t.map(({pairs:g},y)=>{const[h,b,w]=d[y],[x,_,v]=g,k=x.gain(d)/n;if(!_){const F=Math.exp(Math.min(0,-k)),A=Math.exp(Math.min(0,k)),R=as(h,b,F,A,k)/(F+A);return[-R,R]}const z=_.gain(d)/n,S=v.gain(d)/n,[E,O,I]=Ja(k,z,S),j=E+O+I,T=as(h,b,E,O,k)/j,$=as(h,w,E,I,z)/j,Z=as(b,w,O,I,S)/j;return[-T-$,T-Z,$+Z]})}function l(d){const g=Er(e,u(cn(e,d))).map(y=>y===0?0:y);return g.every(y=>y===0)?g:g.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&a().rest.some(y=>y.every((h,b)=>h===d[b]))?d.map(()=>0):g}const p=wf(e),f=i.constant?i.shares(i.low.map(d=>d/n)):void 0;function m(d,g,y=1/64){if(l(d).every(b=>b===0))return()=>d;const h=cn(e,d);return f?b=>{if(b<=0)return d;const w=Math.min(g,b),x=Math.exp(-w),_=-Math.expm1(-w);return o(h.map((v,k)=>v.map((z,S)=>x*z+_*f[k][S])))}:r(d,g,y,h,u,p(d))}return{field:l,solve:m,speed:f?0:s,stationary:a}}function pb(e,n,t,r,o){const s=fb(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...pt(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function xf(e,n){const t=qo(e),{pure:r,groups:o,speed:s,faceAlignment:i}=t,c=wf(e),a=m=>o.map(({pairs:d},g)=>n(m[g],d,m));function u(m){const d=cn(e,m),g=Er(e,a(d));if(g.every(y=>y===0))return g;if(g.every(y=>Math.abs(y)<=32*Number.EPSILON*s)&&(e.ne.some(y=>y.every((h,b)=>h===m[b]))||e.sets.some(y=>y.contains?.(m)))){for(const[y,{pairs:h}]of o.entries())for(const{base:b,action:w,gain:x,scale:_}of h){const v=x(d);if(d[y][v>0?b:w]>0&&Math.abs(v)>32*Number.EPSILON*_)return g}return m.map(()=>0)}return g}function l(m){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[d,{pairs:g}]of o.entries())for(const[y,h]of m[d].entries()){if(h)continue;if(g.every(({base:w,action:x,gain:_})=>y===x?r.every(v=>_(v)<=0):y===w?r.every(v=>_(v)>=0):!0)){const w=i(m,(x,_)=>x!==d||_!==y);if(w)return w}}}const p=o.every(({pairs:m})=>m.every(({gain:d})=>r.every(g=>d(g)===d(r[0]))));return{...t,field:u,rates:a,constant:p,alignFor:(m,d)=>c(m)??l(d)}}function _f(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,coordinates:c,field:a,rates:u,constant:l,alignFor:p}=xf(e,n),f=l&&o.map(({pairs:d,start:g,end:y})=>{const h=y-g,b=Me(h).map(()=>Array(h).fill(0));for(const{base:x,action:_,gain:v}of d)b[x][_]=v(r[0]),b[_][x]=-b[x][_];const w=Me(h).sort((x,_)=>b[_][x]);return(x,_)=>{const v=t(x,_,w,b),k=jt(v);return k===1?v:v.map(z=>z/k)}});function m(d,g,y=1/64){if(a(d).every(b=>b===0))return()=>d;const h=cn(e,d);return f?b=>b<=0?d:c(f.map((w,x)=>w(h[x],Math.min(b,g)))):s(d,g,y,h,u,p(d,h),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:a,solve:m,speed:i}}const db=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const c=i(t),a=(c>0?e[o]:e[s])*c;r[o]-=a,r[s]+=a}return r},mb=(e,n,[t,r,o],s)=>{const i=s[t][r],c=e.slice();if(e.length===2)c[t]=e[t]*Math.exp(-i*n),c[r]-=e[t]*Math.expm1(-i*n);else{const a=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);c[t]=e[t]*Math.exp(-(2*i+a)*n),c[r]=(e[r]+u)*Math.exp(-a*n),c[o]+=u-(e[t]+e[r]-u)*Math.expm1(-a*n)}return c};function hb(e){return _f(e,db,mb)}function gb(e,n,t){const{field:r,solve:o,speed:s}=hb(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}const bb=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],c=s*i*i;return c?[-c,c]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:c}of n){const a=c(t);r[s]-=e[i]*a,r[i]+=e[s]*a}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const c=e[s]*r[i]-e[i]*r[s];o[s]-=c,o[i]+=c}return o},yb=(e,n,[t,r,o],s)=>{const i=e.slice(),c=s[t][r];if(e.length===2)return i[r]+=n*c*e[t],i;const a=s[r][o],u=c*e[t]-a*e[o],l=s[t][o]*e[t]+a*e[r];if(u<=0)return i[o]+=n*l,i;const p=a?Math.atan2(u,l)/a:1/0,f=Math.min(n,p),m=a?Math.sin(a*f)/a:f,d=a?2*Math.sin(a*f/2)**2/a:0;return i[r]+=u*m-l*d,i[o]+=l*m+u*d,n>p&&(i[o]+=(n-p)*a*jt(i)),i};function vb(e){return _f(e,bb,yb)}function wb(e,n,t){const{field:r,solve:o,speed:s}=vb(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}const Ut=e=>1<<e,yr=e=>e!==0&&!(e&e-1),bs=(e,n)=>e.reduce((t,r,o)=>t+(r-n[o])**2,0);function kb(e,{vertices:n,inside:t}){if(t?.(e))return e;let r=n[0];for(const[o,s]of n.entries())for(let i=0;i<o;i++){const c=n[i],a=bs(s,c);if(!a)continue;const u=s.reduce((p,f,m)=>p+(e[m]-f)*(c[m]-f),0)/a,l=dn(s,c,ke(u));bs(e,l)<bs(e,r)&&(r=l)}return r}function xb(e){const n=e.kind==="simplex",t=e.kind==="square",r=Me(t?2:3),o=_=>[[0,-_],[_,0]],{left:s,right:i,g:c}=e.kind==="prism"?e.gains:t?{left:o(e.binaryGains[0][0]),right:o(e.binaryGains[0][1]),g:e.binaryGains[1]}:{left:[],right:[],g:[]},a=_=>t?[1-_[0],_[0]]:n?_:[_[0],_[1],Math.max(0,1-(_[0]+_[1]))],u=_=>n?0:_.at(-1),l=(_,v)=>t?[_[1],v]:n?_:Hr(_[0],_[1],_[2],v),p=(_,v)=>l(r.map(k=>+(k===_)),v),f=_=>n?0:t?Pn(_[0],c[0],c[1]):To(_[0],_[1],c);function m(_,v,k){if(e.kind!=="simplex")return Pn(u(k),s[_][v],i[_][v]);const z=e.differences[_][v],S=z[0]*k[0],E=z[1]*k[1],O=z[2]*k[2],I=S+E+O;return Math.abs(I)<=8*Number.EPSILON*(Math.abs(S)+Math.abs(E)+Math.abs(O))?0:I}function d(_,v=(1<<r.length)-1){let k=0;for(const z of r)v&Ut(z)&&r.every(S=>!(v&Ut(S))||m(z,S,_)>=0)&&(k|=Ut(z));return k}function g(_){const v=f(_);return{rows:d(_),columns:n||v<0?1:v>0?2:3}}const y=new Map;function h({rows:_,columns:v}){const k=_*4+v;let z=y.get(k);return z||(z=e.kind==="simplex"?e.restrictedNash(_).map(S=>({vertices:S,lo:0,hi:0,inside:()=>S.length===3})):ef(s,i,c,!0,_,v).map(({vertices:S,lo:E,hi:O,accepts:I})=>({vertices:S.map(({xy:[j,T]})=>t?[j,T]:[j,T,Math.max(0,1-(j+T))]),lo:E,hi:O,inside:j=>S.length>=3&&I(To(j[0],j[1],c))})),y.set(k,z)),z}function b(_,v){const{rows:k,columns:z}=v;if(yr(k)&&yr(z))return{b:p(Math.log2(k),z-1),multiple:!1};const S=a(_),E=u(_),O=S.every((F,A)=>!F||!!(k&Ut(A)))&&(z===3||E===z-1),I=h(v),j=I[0];let T=1/0,$=_,Z=!1;for(const F of I){const{vertices:A,lo:R,hi:q}=F;if((R!==q||R!==j.lo||A.length>1||A[0].some((ge,je)=>ge!==j.vertices[0][je]))&&(Z=!0),O)continue;const B=kb(S,F),K=ke(E,R,q),re=bs(S,B)+2*(E-K)**2;re<T&&(T=re,$=l(B,K))}return{b:$,multiple:Z}}function w(_,v,{rows:k,columns:z}){let S=1/0;const E=Z=>Number.isFinite(S)&&Math.abs(Z-S)<=8*Number.EPSILON*S,O=d(v,k),I=r.find(Z=>O&Ut(Z));let j=O;for(const Z of r){if(k&Ut(Z))continue;const F=m(I,Z,v);if(F>=0)continue;const A=Math.max(0,m(I,Z,_))/-F;E(A)?j|=Ut(Z):A<S&&(S=A,j=O|Ut(Z))}const T=f(v);let $=z;if(z===3)$=T>0?2:T<0?1:3;else if(!n&&(z===1?T>0:T<0)){const Z=Math.abs(f(_)/T);E(Z)?$=3:Z<S&&(S=Z,j=O,$=3)}return{u:S,rows:j,columns:$}}return{ties:g,select:b,field:_=>b(_,g(_)).b.map((v,k)=>v-_[k]),next:w,gap:m,columnGap:f,column:u,pure:p,optimal:d,g:c}}function wu(e,n){let t=0;for(;e<16;)t-=Math.log1p(n/e),e++;const r=o=>(1/12+(-1/360+(1/1260-1/(1680*o*o))/(o*o))/(o*o))/o;return t+n*Math.log(e)+(e+n-.5)*Math.log1p(n/e)-n+r(e+n)-r(e)}function _b(e,n,t,r,o){const{g:s,columnGap:i,column:c}=e,[a,u]=[0,1,2].filter(T=>r&1<<T),l=Math.log2(o),p=2*t-1,f=p*s[l],m=p*i(n),d=t?c(n):1-c(n),g=-p*(s[a]+s[u])/2,y=-p*(s[a]-s[u])/2,h=[n[0],n[1],1-n[0]-n[1]],b=h[a]-h[u],w=g+y*b;if(!(m>0&&f>0&&w>0&&g>0))return;const x=(w*d+m)/(w+m);if(Math.abs(y)>=g&&(w<=2*x*Math.abs(y)||g<2*d*Math.abs(y)||y*b>f&&g<=2*x*Math.abs(y)))return;const _=m/d,v=_/f,k=_+v*g;if(!(v>0&&Number.isFinite(k)))return;const z=w/k,S=_/k,E=wu(z,S);function O(T){const $=w+T*k,Z=b===0?0:b*Math.exp(wu(z+T,S)-E),F=($-y*Z)/g;return{S:$,W:Z,T:F}}function I(T){if(T<=0)return n;const $=Math.exp(T);let Z=0,F=Math.ceil(($-1)/v);for(;F-Z>1;){const Te=Math.floor((Z+F)/2);if(Te===Z||Te===F)break;O(Te).T<=$?Z=Te:F=Te}const{S:A,W:R,T:q}=O(Z),B=_*q/A,K=ke($-q,0,B),re=ke($-q-B,0,v),ge=((m+A)/(g+f)+re)/$,je=R/q*((q+K)/$),Ge=[0,0,0];Ge[l]=ge,Ge[a]=(1-ge+je)/2,Ge[u]=(1-ge-je)/2;const Hn=(q*d+Math.min(B*d,K)+Math.max(0,re-v*(1-d)))/$;return[ke(Ge[0]),ke(Ge[1]),ke(t?Hn:1-Hn)]}function j(T,$){let Z=1;for(let F=0;F<wr/4;F++){sr();const A=_*Z/(w+F*k);for(const R of[A*d,A,A+v*(1-d),A+v]){const q=Math.log(Z+R);if(q>=T)return!1;$(q)}Z+=A+v}return!0}return{at:I,corners:j,multiple:!0}}function ku(e,n,t,r){const o=jt(t);if(!Number.isFinite(o)||!t.every(f=>f>0)||!Number.isFinite(r))return;const s=e.map((f,m)=>n.reduce((d,g,y)=>d+t[y]*g[m],0)),i=r<0?-o/r:1/0,c=Math.log1p(i),a=r<0?e.map((f,m)=>(s[m]-r*f)/(o-r)):void 0,u=Math.log1p(r);function l(f){if(f<=0)return e;if(a&&f>=c)return a;const m=Math.expm1(f),d=m/o,g=Math.floor(r===0?d:Math.log1p(r*d)/u);if(!Number.isFinite(g))return a??s.map(x=>x/o);const y=g===0||r===0?g:Math.expm1(g*u)/r,h=1+r*y,b=e.map((x,_)=>x+y*s[_]);let w=m-o*y;for(let x=0;x<n.length&&w>0;x++){const _=Math.min(w,t[x]*h);for(let v=0;v<b.length;v++)b[v]+=_*n[x][v];w-=_}return b.map(x=>ke(x/(1+m)))}function p(f,m){let d=0,g=1;for(let y=0;y<wr;y++){sr();const h=y%t.length,b=d+t[h]*g;if(b===d||b>=i)break;d=b;const w=Math.log1p(d);if(w>=f)return!1;m(w),h===t.length-1&&(g*=1+r)}return c<f&&m(c),Math.min(c,f)-Math.log1p(d)>1e-10}return{at:l,corners:p,multiple:!1}}function Mb(e){if(e.kind==="simplex")for(const n of[[0,1,2],[0,2,1]]){const t=n.map((c,a)=>e.delta(n[(a+1)%3],c,c)),r=n.map((c,a)=>e.delta(c,n[(a+2)%3],c));if([...t,...r].some(c=>c<=0n))continue;const o=t[0]*t[1]*t[2],s=r[0]*r[1]*r[2]-o,i=s<0n?-jo(-s,o):jo(s,o);return{order:n,change:i}}}function zb(e,n){const{pure:t,column:r,columnGap:o,gap:s,optimal:i,g:c}=n,a=Mb(e);function u(l,{rows:p,columns:f}){if(yr(p))return;if(e.kind==="simplex"){if(!a||p===7)return;const k=a.order.findIndex(I=>!(p&1<<I)),z=[a.order[(k+2)%3],a.order[k],a.order[(k+1)%3]],S=z.map(I=>t(I,0));let E=s(z[0],z[1],l);const O=z.map((I,j)=>{const T=E/s(z[(j+1)%3],I,S[j]);return E=T*s(I,z[(j+2)%3],S[j]),T});return ku(l,S,O,a.change)}const m=r(l),d=f-1;if(f===3||m<=0||m>=1)return;const g=i(t(0,d),p),y=i(t(0,1-d),p);if(!yr(g)&&yr(y)&&!(g&y))return _b(n,l,d,g,y);if(!yr(g)||!yr(y)||g===y)return;const h=Math.log2(g),b=Math.log2(y);if(d?c[h]>=0||c[b]<=0:c[h]<=0||c[b]>=0)return;const w=Math.abs(o(l)/c[h]),x=w*(d?(1-m)/m:m/(1-m)),_=x*Math.abs(c[h]/c[b]),v=w*Math.abs(c[h]/c[b]);if(e.kind==="prism"){const k=(m+w*d)/(1+w),z=((1+w+x)*m+_*(1-d))/(1+w+x+_);if(i(t(h,k))!==g||i(t(b,z))!==y)return}return ku(l,[t(h,d),t(h,1-d),t(b,1-d),t(b,d)],[w,x,_,v],0)}return{detect:u,outward:!!a&&a.change>0}}const Ht=6,Yr=Array.from({length:Ht},(e,n)=>n/(Ht-1)),Sb=Yr.map(e=>{let n=[1];for(const t of Yr)t!==e&&(n=[...n,0].map((r,o)=>((n[o-1]??0)-r*t)/(e-t)));return n}),Pb=Yr.map((e,n)=>{const t=[1];for(let r=1;r<=n+1;r++)t.push(t[r-1]*(n+2-r)/r);return t}),Ei=(e,n)=>n*e.reduceRight((t,r)=>t*n+r,0);function Ob(e,n){return[0,1,2].map(t=>{const r=Yr.map((o,s)=>e.reduce((i,c,a)=>i+Sb[a][s]*(c[t]-e[0][t]),0));r[0]+=e[0][t];for(let o=Ht-1;o>=0;o--){let s=r[o]*n;for(let i=o+1;i<Ht;i++)s-=r[i]*Pb[i][o]/n**(i-o);r[o]=s/(o+1)}return r})}function Eb(e,n,t,r,o,s,i,c){const a=o[0].tie,[u,l]=[0,1,2].filter(k=>k!==a).sort((k,z)=>Math.abs(t[a][z])-Math.abs(t[a][k])),p=t[a];if(!p[u])return;const f=[0,1,2],m=o.map(({target:k})=>k.map((z,S)=>z-e[S]));function d(k){const z=[0,0,0];return z[a]=k[0],z[l]=k[1],z[u]=-p[l]*k[1]/(p[u]+r[a]*k[1]/(1+k[2])),z}function g(k,z){return e.map((S,E)=>ke(S+k[E]/(1+z)))}function y(k,z=1/0){const S=d(k),E=[0,0,0];let O=k[2];for(let I=0;I<o.length;I++){const{tie:j,target:T}=o[I],$=o[(I+1)%o.length].tie,Z=1+O,F=f.map(B=>{if(B===j)return 0;const K=(B+1)%3,re=(B+2)%3;return n[B]+(t[B][K]*S[K]+t[B][re]*S[re]+r[B]*S[K]*S[re]/Z)/Z}),A=Z*s(g(S,O),j,T,F,$);if(!(A>0&&Number.isFinite(A)))return;const R=Math.min(A,Math.max(0,z-O)),q=m[I];for(const B of f)S[B]+=q[B]*R;if(O+=R,O>=z)return g(S,O);E[0]+=q[a]*R,E[1]+=q[l]*R,E[2]+=R}return z===1/0?E:g(S,O)}const h=y([0,0,0]);if(!h)return;const b=Math.min(1e14,Math.floor(i/h[2]));if(b<8)return;const w=(k,z)=>k.map(S=>Ei(S,z)),x=[1e-13,1e-13,2e-12+4*Number.EPSILON*b],_=(k,z)=>Math.max(...k.map((S,E)=>Math.abs(S-z[E])/x[E]));let v=h.map(k=>[b*k]);for(let k=0;k<16;k++){sr();const z=[h];for(let $=1;$<Ht;$++){const Z=y(w(v,Yr[$]));if(!Z)return;z.push(Z)}const S=Ob(z,b),E=Math.max(...Yr.map($=>_(w(v,$),w(S,$))));if(v=S,!Number.isFinite(E)||E>1e13)return;if(E>1)continue;for(let $=0;$<Ht-1;$++){const Z=($+.5)/(Ht-1),F=y(w(v,Z));if(!F||F.map((R,q)=>{const B=v[q];let K=0;for(let re=Ht-1;re>=0;re--)K=K*Z+B[re]+Ei(B.slice(re+1),Z+1/b);return K-b*R}).some((R,q)=>Math.abs(R)>8*x[q]))return}const O=w(v,1);if(!(O[2]>0)||!y(O))return;const I=g(d(O),O[2]),j=Math.log1p(O[2]);return{leg:{time:c,at($){if($<=0)return e;if($>=j)return I;const Z=Math.expm1($);let F=0,A=b;for(;A-F>1;){const je=Math.floor((F+A)/2);Ei(v[2],je/b)<=Z?F=je:A=je}const R=w(v,F/b),q=y(R,Z);if(q)return q;const B=w(v,A/b),K=ke((Z-R[2])/(B[2]-R[2])),re=g(d(R),R[2]),ge=g(d(B),B[2]);return re.map((je,Ge)=>je+(ge[Ge]-je)*K)}},point:I,duration:j,turns:b}}}const Gt=[0,1,2],tt=[[1,2],[0,2],[0,1]],Va=16*Number.EPSILON,ys=(e,n)=>Math.abs(e+n)<=Va*(Math.abs(e)+Math.abs(n))?0:e+n;function hr(e,n,t,r=1-n,o=1-t){const s=e[0]*r*o,i=e[1]*r*t,c=e[2]*n*o,a=e[3]*n*t,u=s+i+(c+a);return Math.abs(u)<=Va*(Math.abs(s)+Math.abs(i)+Math.abs(c)+Math.abs(a))?0:u}function Ii(e,n,t){if(!e||!t){const s=e?-e/n:-n/t;return s>0&&Number.isFinite(s)?s:1/0}const r=ys(n*n,-4*e*t);if(r<0)return 1/0;const o=-.5*(n+(n<0?-1:1)*Math.sqrt(r));return Math.min(o/t>0?o/t:1/0,e/o>0?e/o:1/0)}const dt=e=>({b:e,r:e,c:1});function Ib(e,n,t){return n.b===e?e:ke((e+t*n.r)/(1+t*n.c))}function Nb(e,n){const t=e.binaryGains.flatMap((s,i)=>[2,1].flatMap((c,a)=>[0,1].filter(u=>!s.every(l=>!l)&&s.every((l,p)=>!!(p&c)!=!!u||!l)).map(u=>({i,j:tt[i][a],bit:c,s:u})))),r=new Map;function o(s){let i=0;t.forEach(({j:a,s:u},l)=>{s[a]!==u&&(i|=1<<l)});let c=r.get(i);if(!c){let a=function(l){const p=l.map(f=>f.slice());return t.forEach(({i:f,s:m,bit:d},g)=>{i&1<<g&&(p[f]=p[f].map((y,h)=>!!(h&d)==!!m?p[f][h^d]:y))}),p};const u=a(e.binaryGains).map(l=>{const p=Math.max(...l.map(Math.abs));return p&&p<1e-100?l.map(f=>f/p):l});c=$b(u,a(e.exactGains()),n,e.ne),r.set(i,c)}return c}return{field:s=>o(s).field(s),plan:s=>o(s).plan(s)}}function $b(e,n,t,r){const o=e.map(y=>y.every(h=>!h)),s=e.map(([y,h,b,w])=>y-h-b+w);function i(y,h,b){const[w,x]=tt[h];return hr(e[h],y[w],y[x],b?.[w],b?.[x])}function c(y,h,b,w){const[x,_]=tt[b],v=h[x],k=h[_],z=e[b];return v.holds===b||k.holds===b?[0,0]:[ys(hr(z,v.r,y[_],v.c-v.r,w?.[_]),hr(z,y[x],k.r,w?.[x],k.c-k.r)),hr(z,v.r,k.r,v.c-v.r,k.c-k.r)]}function a(y,h,b,w,x){const _=[dt(0),dt(1)];y[b]>0&&y[b]<1&&_.push(dt(y[b])),h[b]=dt(0);const[v,k]=c(y,h,w,x);h[b]=dt(1);const[z,S]=c(y,h,w,x);if(Math.sign(v||k)*Math.sign(z||S)>=0)return _;const E=v||z?v/(v-z):k/(k-S),O=v||z?(k-S)/(v-z):1,I=ys(E,(O-1)*y[b]);return E!==y[b]&&_.push({b:E,r:I,c:O,holds:w}),_}function u(y,h,b){const w=Gt.filter(E=>!h[E]),x=h.map(E=>dt(+(E>0)));if(!w.length)return{moves:x,multiple:!1};if(w.length===1){const E=w[0],[O,I]=c(y,x,E,b);return x[E]=dt(O||I?+((O||I)>0):y[E]),{moves:x,multiple:!O&&!I}}const _=w.map(E=>w.length===2?a(y,x,E,w[0]===E?w[1]:w[0],b):[dt(0),dt(1),dt(y[E])]);let v,k=1/0,z=!1;function S(E){if(E<w.length){for(const I of _[E])x[w[E]]=I,S(E+1);return}for(const I of w){const[j,T]=c(y,x,I,b),$=j||T;if($&&(x[I].b!==+($>0)||x[I].c!==1))return}v&&x.some(({b:I,c:j},T)=>I!==v[T].b||I!==y[T]&&j!==v[T].c)&&(z=!0);const O=x.reduce((I,{b:j},T)=>I+(j-y[T])**2,0);O<k&&(v=x.slice(),k=O)}if(S(0),w.length===3&&!z&&y.every(E=>E>0&&E<1)){const E=e.map(([O,I,j,T],$)=>O===I&&j===T&&O!==j?tt[$][0]:O===j&&I===T&&O!==I?tt[$][1]:-1);z=!E.includes(-1)&&new Set(E).size===3}if(v)return{moves:v,multiple:z}}function l(y){return Gt.map(h=>i(y,h))}const p=(y,h,b,w,x)=>{let _=1/0,v=1/0;for(const k of Gt){if(o[k])continue;const[z,S]=tt[k],E=e[k],O=ys(hr(E,b[z],y[S]),hr(E,y[z],b[S])),I=hr(E,b[z],b[S]),j=k===h?O||I:w[k];if(!j||Math.sign(j)!==(b[k]?1:-1))return NaN;const T=Ii(w[k],O,I);k===x?_=T:v=Math.min(v,T)}return _<v?_:NaN};function f(y,h,b){const[w,x,_,v]=to([...y,1]),k=[w,x,_].map(O=>[v-O,O]);function z(O){const[I,j]=tt[O],[T,$,Z,F]=n[O],[A,R]=k[I],[q,B]=k[j];return A*(q*T+B*$)+R*(q*Z+B*F)}k[b]=[1n,0n];const S=z(h);k[b]=[0n,1n];const E=z(h);if(S!==E)return k[b]=[-E,S],Gt.map(O=>{const[I,j]=tt[O],[T,$]=k[I],[Z,F]=k[j],A=e[O].map(Math.abs).indexOf(Math.max(...e[O].map(Math.abs)));if(O===h||o[O])return 0;const R=(T+$)*(Z+F)*n[O][A],q=z(O);return Math.sign(Number(q))*Math.sign(Number(R))*e[O][A]*jo(q<0n?-q:q,R<0n?-R:R)})}function m(y,h,b){const w=e.map(([z,S,E,O],I)=>{const[j,T]=tt[I],$=[0,0,0];return $[j]=(1-y[T])*(E-z)+y[T]*(O-S),$[T]=(1-y[j])*(S-z)+y[j]*(O-E),$}),x=h[0].tie,[_,v]=tt[x],k=f(y,x,Math.abs(w[x][_])>=Math.abs(w[x][v])?_:v);if(k)for(let z=.16;z>=.001;z/=2){const S=Eb(y,k,w,s,h,p,z,b);if(S)return S}}function d(y){const h=l(y),b=u(y,h);return y.map((w,x)=>(b?.moves[x].b??(h[x]?+(h[x]>0):w))-w)}function g(y){const h=[],b=[];let w=!1,x=0,_=0,v=y,k=y.map(E=>1-E),z=l(v),S=!1;for(;;){if(sr(),h.length>=65536)return;const E=u(v,z,k);if(!E)return;S||=E.multiple;const O=E.moves,I=v;if(h.length>=wr){if(w&&h.length%128===0&&_-h[h.length-128].time<1e-6){const R=h.slice(-128),q=r.find(B=>{const K=re=>B.every((ge,je)=>Math.abs(ge-re[je])<=1e-9);return K(v)&&R.every(re=>K(re.at(0)))});if(q){h.push({time:_,at:()=>q});break}}const A=Gt.filter(R=>!z[R]&&!o[R]);if(A.length===1&&O.every((R,q)=>o[q]?R.b===v[q]:R.b===0||R.b===1)){const R=O.map(K=>K.b),q=A[0],B=b.findLastIndex(K=>K.tie===q&&K.target.every((re,ge)=>re===R[ge]));if(B>=0&&h.length>=x){const K=b.slice(B),re=m(v,K,_);if(re&&_+re.duration>_){if(w=!0,h.push(re.leg),_+=re.duration,_>=t)break;if(v=re.point,k=v.map(ge=>1-ge),re.duration/re.turns<1e-11&&v.every((ge,je)=>Math.abs(ge-I[je])<1e-11*re.duration)&&v.every((ge,je)=>{const Ge=i(v,je);return Ge*(+(Ge>0)-ge)<=1e-10*Math.max(...e[je].map(Math.abs))})){h.push({time:_,at:()=>re.point});break}z=l(v),z[q]=0;continue}x=h.length+31}b.push({tie:q,target:R}),b.length>12&&b.shift()}else b.length=0}const j=A=>{if(A<=0)return I;const R=Math.expm1(A);return I.map((q,B)=>Ib(q,O[B],R))};if(h.push({time:_,at:j}),O.every(({b:A},R)=>A===v[R]))break;let T=1/0;const $=Gt.map(A=>c(v,O,A,k)),Z=Gt.map(A=>{const[R,q]=$[A],B=Ii(z[A],R,q);T=Math.min(T,B);const K=O[A];if(K.c!==1)for(const re of[0,1]){const ge=K.r-re*K.c;T=Math.min(T,Ii(K.b-re,2*ge,K.c*ge))}return!z[A]&&!R&&!q?0:B}),F=Math.log1p(T);if(_+F>t)break;if(!(F>0))return;v=j(F),k=k.map((A,R)=>{const q=O[R];return v[R]>.99?ke((A+T*(q.c-q.r))/(1+T*q.c)):1-v[R]}),_+=F,z=Gt.map(A=>{if(Z[A]===0||Math.abs(Z[A]-T)<=Va*T)return 0;const[R,q]=$[A],[B,K]=tt[A],re=(z[A]+T*(R+q*T))/((1+O[B].c*T)*(1+O[K].c*T)),ge=i(v,A,k);return(!z[A]||!ge)&&Number.isFinite(re)?re:ge})}return{legs:h,multiple:S,limited:w}}return{field:d,plan:g}}function jb(e,n){return e===n?()=>e:t=>{if(t<=0)return e;const r=Math.exp(-t),o=-Math.expm1(-t);return e.map((s,i)=>s===n[i]?s:ke(r*s+o*n[i]))}}function Tb(e,n){const t=xb(e),{detect:r,outward:o}=zb(e,t);function s(i){const c=[];let a=0,u=i,l=t.ties(i),p=!1,f;for(;;){if(sr(),f=r(u,l),f){p||=f.multiple,c.push({time:a,at:f.at});break}const m=t.select(u,l);p||=m.multiple||o&&l.rows===7;const d=jb(u,m.b);if(c.push({time:a,at:d}),m.b===u)break;const g=t.next(u,m.b,l),y=Math.log1p(g.u);if(a+y>n)break;if(!(y>0)||c.length>=65536)return;u=d(y),a+=y,l=g}return{legs:c,multiple:p,repeat:f}}return{plan:s,field:t.field}}function Ab(e,n,t){const r=e.kind==="cube"?Nb(e,n):Tb(e,n);function o(u){const l=r.plan(u);if(!l)return;const{legs:p}=l;function f(m){if(m<=0)return u;const d=Math.min(m,n);let g=0,y=p.length;for(;y-g>1;){const h=g+y>>1;p[h].time<=d?g=h:y=h}return p[g].at(d-p[g].time)}return{at:f,...l}}const s=new WeakMap,i=new WeakMap;function c(u){const l=o(u);if(!l)return[];const p=Array.from({length:t+1},(f,m)=>l.at(n*(m/t)));return s.set(p,l),p}function a(u){const l=s.get(u);if(!l)return u;if(l.line)return l.line;const p=l.legs.map(b=>b.time),f=p.at(-1);l.limited||=l.repeat?.corners(n-f,b=>p.push(f+b));const m=t*Math.ceil(18*n/t),d=[],g=[],y=b=>{g.length&&g[g.length-1]>=b||(g.push(b),d.push(l.at(b*n)))};let h=0;for(let b=0;b<=m;b++){for(b%128===0&&sr();h<p.length&&p[h]<=n*(b/m);)y(p[h++]/n);y(b/m)}return i.set(d,g),l.line=d}return{field:r.field,sample:c,line:a,portrait:a,position:(u,l)=>s.get(u)?.at(l)??u[0],fractions:u=>i.get(u),nonuniqueFor:u=>!!s.get(u)?.multiple,drawingLimited:!0,drawingLimitedFor(u){return a(u),!!s.get(u)?.limited}}}function Fb(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const c of t){let a=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];a+=u*l}s+=c*a}return s}function Cb(e,n){const t=n.map(i=>Me(i.length).filter(c=>i[c]>0)),r=Me(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?pf:[[1,1],[1,-1]];for(const i of s){if(!Co([i],o))continue;const c=t.map(p=>p.slice());for(const[p,f]of r.entries())i[p]<0&&c[f].reverse();const a=r.filter((p,f)=>i[f]);if(!Zb(e,c,a))continue;const[u,...l]=a;return p=>{for(const f of l){const[m,d]=c[f];p[f][m]=p[u][c[u][0]],p[f][d]=p[u][c[u][1]]}return p.flat()}}}function Zb(e,n,t){const r=e.matrices.map(to),o=Me(e.corners.length).map(lt(e.kind).actions),s=n.some((i,c)=>i.length===2&&!t.includes(c));for(const i of[0n,1n,2n,3n,4n])for(const c of s?[0n,2n,4n]:[0n]){const a=t.map(p=>{const f=[0n,0n];for(const[m,d]of o.entries()){const g=n[p].indexOf(d[p]);if(g<0)continue;let y=r[p][m];for(let h=0;h<d.length;h++){if(h===p)continue;const b=t.includes(h)?i:c;d[h]===n[h][0]?y*=n[h].length===1?4n:4n-b:d[h]===n[h][1]?y*=b:y=0n}f[g]+=y}return f}),[u,l]=a[0];if(a.some(([p,f])=>u*f!==l*p))return!1}return!0}function Rb(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(p=>p.map(f=>f*t)),{groups:o,integrate:s,supportStationary:i}=qo(e,1,t),c=Math.max(...e.matrices.map(p=>Math.max(...p)/Math.min(...p)-1));function a(p){return o.map(({pairs:f},m)=>{const d=p[m],g=d.map(()=>0),y=Fb(r[m],p);for(const{base:h,action:b,gain:w}of f){if(!d[h]||!d[b])continue;const x=w(p),_=x>0?d[h]*(d[b]*x/y):d[b]*(d[h]*x/y);g[h]-=_,g[b]+=_}return g})}function u(p){const f=cn(e,p);return i(p,f)?p.map(()=>0):Er(e,a(f))}function l(p,f,m=1/64){const d=cn(e,p);if(i(p,d))return()=>p;const g=e.kind==="simplex"?kf(e,p):Cb(e,d);return s(p,f,m,d,a,g,{tolerance:2e-11})}return{field:u,solve:l,speed:c}}function Lb(e,n,t){const{field:r,solve:o,speed:s}=Rb(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}function Db(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,c)=>{const a=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-a+i:i-a+o);return c&&(o=a,s=u),r+t*(a+u)}}function qb(e,n){return Mf(e,n,"ftrl")}function Mf(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:c,coordinates:a,supportStationary:u,supportAlignment:l,split:p}=qo(e);function f(g){const y=cn(e,g);if(u(g,y))return g.map(()=>0);const h=c.map(({pairs:b},w)=>{const x=y[w],_=x.map(()=>0);for(const{base:v,action:k,gain:z}of b){const S=x[v]*x[k]*z(y);_[v]-=S,_[k]+=S}return _});return Er(e,h)}function m(g){const y=cn(e,g);if(!r&&u(g,y))return Array(t+1).fill(g);const h=r?void 0:l(g,y),b=ca(o),w=c.map(({pairs:k},z)=>{const S=y[z],E=k.filter(({base:I,action:j})=>S[I]>0&&S[j]>0),O=E.map(({base:I,action:j})=>Db(S[I],S[j],n));return(I,j,T)=>{const $=T&&r?S.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!E.length)return S;let Z=!1;const F=E.map(({base:q,action:B,gain:K},re)=>{const ge=K(j)+($?$[B]-$[q]:0);return ge!==0&&(Z=!0),O[re](ge,T)});if(!Z)return h?I.slice():I;if(E.length===1){const{base:q,action:B}=E[0],K=S.map(()=>0);return K[q]=Re(-F[0]),K[B]=Re(F[0]),K}const A=Ja(F[0],F[1],F[2]),R=jt(A);return A.map(q=>q/R)}}),x=[g];let _=h?p(h(y)):y;function v(k,z){const S=w.map((E,O)=>E(_[O],k,z));return h?p(h(S)):S}for(let k=0;k<t;k++){const z=s==="prox"?v(_,!1):_;_=v(z,!0);const S=a(_);if(k===0&&!r&&i&&S.every((E,O)=>Math.abs(E-g[O])<1e-9)&&i(g))return Array(t+1).fill(g);x.push(S)}return x}const d=g=>g;return{field:f,sample:m,line:d,portrait:d}}function Ub(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(c=>t||c.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function Gb(e,n,t){const r=i=>i.map((c,a)=>n[a]-t*c),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((c,a)=>c-i[a]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function zf(e,n,t){const r=cn(e,t).flat();return cn(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function Bb(e,n){const t=e.supportTies(),{on:r,support:o}=Ba(e,1),s=l=>r(o(cn(e,l))),i=l=>Ub(l,n,e.kind==="simplex"),c=[];let a=!1;function u(l){const p=s(l);if(i(p))return;const f=p.encode(cn(e,l)),m=Gb(p,f,n),{points:d,incomplete:g}=yf(m);(g||!d.length)&&(a=!0);for(const y of d){if(s(y)!==p){a=!0;continue}const h=cn(e,y),b=p.encode(h);if(b.every((x,_)=>Math.abs(x-f[_])<1e-11))continue;const w=p.gains(h).map((x,_)=>b[_]+n*x);if(!rb(m,b,f)||!w.every((x,_)=>Math.abs(x-f[_])<=1e-10)||!p.gains(p.shares(w)).every(x=>Math.abs(n*x)<=1e-10)){a=!0;continue}c.some(x=>zf(e,y,x))||c.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const p=s(l.at(.5,.5));i(p)||(a=!0);for(const f of l.points)s(f)!==p&&u(f)}return{extra:c,rest:[...t.points,...c],restSets:t.sets,restIncomplete:a}}function Jb(e,n){let t;const r=()=>t??=Bb(e,n.step),o=a=>r().extra.some(u=>zf(e,a,u)),{rest:s,restSets:i,restIncomplete:c}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:c,...Mf(e,n,"prox",o)}}function xu(e,n,t,r,o){function s(f){const{gain:m,action:d,base:g}=n[f];return m(t)+(o?o[d]-o[g]:0)}const i=s(0);let c=0,a=1,u=i,l=0;if(e.length===3){const f=s(1),m=s(2),d=[(0-i-f)/3,(i-m)/3,(f+m)/3],g=r===void 0?d:e.map((h,b)=>h+r*d[b]),y=g.findIndex((h,b)=>h<0&&(r!==void 0||e[b]<=0));if(y<0)return g;c=y===0?1:0,a=y===2?1:2,u=y===0?m:y===1?f:i,l=e[y]/2}const p=e.map(()=>0);if(r===void 0)(u>0&&e[c]>0||u<0&&e[a]>0)&&(p[c]=-u/2,p[a]=u/2);else{const f=r*u/2;p[c]=Math.max(0,e[c]+l-f),p[a]=Math.max(0,e[a]+l+f),p[c]||(p[a]=1),p[a]||(p[c]=1)}return p}function Sf(e){const n=jt(e);return n===1?e:e.map(t=>t/n)}function Pf(e){const n=xf(e,xu);function t(r,o,s){return n.groups.map(({pairs:i},c)=>Sf(xu(r[c],i,r,o,s&&r[c].map(s))))}return{...n,update:t}}function Vb(e){if(e.kind==="square"){const[n,t]=e.low;if(n===-t&&e.high[0]===t&&e.high[1]===n)return 2*Math.PI/Math.abs(n)}if(e.kind==="simplex"){const{delta:n,differences:t}=e,r=n(1,0,0);if([0,1,2].every(o=>n((o+1)%3,o,o)===r&&n((o+2)%3,o,o)===-r))return 2*Math.PI/(Math.sqrt(3)*Math.abs(t[1][0][0]))}return 1/0}function Wb(e){const{field:n,speed:t,rates:r,constant:o,update:s,alignFor:i,split:c,coordinates:a}=Pf(e),u=Vb(e);function l(p,f,m=1/64){if(n(p).every(S=>S===0))return()=>p;const d=cn(e,p);if(o)return S=>S<=0?p:a(s(d,Math.min(S,f)));const g=i(p,d)??(S=>S.flat());let y=!1,h;const b=Ao(S=>(S.some(E=>E<0)&&(y=!0),g(r(c(S)))));function w(S,E){if(S===h)return S;const O=E/2;if(E*t<=.25){y=!1;const I=b(S,E);if(I.every((j,T)=>j===S[T])&&r(c(S)).every(j=>j.every(T=>T===0)))return h=S;if(!y&&I.every(j=>j>=0)){const j=b(b(S,O),O);if(!y&&j.every((T,$)=>T>=0&&Math.abs(T-I[$])<=2e-12*Math.max(.001,T,S[$]))){const T=j.map(($,Z)=>Math.max(0,$+($-I[Z])/15));return g(c(T).map(Sf))}}if(E*t<=1e-8)return g(s(c(S),E))}return w(w(S,O),O)}const x=Math.min(f,2*u),_=Da(p,x,lf(Math.min(m,u/256),x,.25/t),g(d),w,S=>a(c(S)));if(f<=2*u)return _;const v=S=>{const E=Math.min(S,f);return _(E<=2*u?E:u+E%u)},k=e.kind==="square";return jt(p.map(S=>(S-(k?.5:1/3))**2))<=(k?.25:1/6)&&(v.period=u),v}return{field:n,solve:l,speed:t}}function Kb(e,n,t){const{field:r,solve:o,speed:s}=Wb(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}function Hb(e,{step:n,iterations:t,noise:r,randomSeed:o}){const{field:s,update:i,alignFor:c,split:a,coordinates:u}=Pf(e);function l(f){if(!r&&s(f).every(b=>b===0))return Array(t+1).fill(f);const m=ca(o),d=r?()=>r*(m()-.5)*Math.sqrt(12):void 0;let g=cn(e,f);const y=!r&&c(f,g);y&&(g=a(y(g)));const h=[f];for(let b=0;b<t;b++)g=i(g,n,d),y&&(g=a(y(g))),h.push(u(g));return h}const p=f=>f;return{field:s,sample:l,line:p,portrait:p}}function Yb(e,n){if(!e.rest)return{rest:[],restSets:[]};if([Gs,Bs,Js,Ws,Vs].includes(e.engine))return{rest:n.ne,restSets:n.sets};const{points:t,sets:r}=n.supportTies();return{rest:t,restSets:r}}const Xb=(e,n)=>{if(e.engine===Ia)return pb(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===Oa)return ab(n,e.lambda,e.horizon,e.resolution,e.rest);const t=e.method==="flow"&&e.flow==="may"&&e.engine!==Es?"Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.":e.engine===Eo?"Dynamics are unavailable.":"",r=c=>c;if(t)return{diagnostic:t,field:()=>[],sample:()=>[],line:r,portrait:r,rest:[],restSets:[]};if(e.engine===$a)return Jb(n,e);const o=Yb(e,n);if(e.engine===Vs)return{diagnostic:t,...o,...Ab(n,e.horizon,e.resolution)};if(e.engine===Na)return{diagnostic:t,...o,...qb(n,e)};if(e.engine===Ws)return{diagnostic:t,...o,...Hb(n,e)};if(e.engine===Js)return{diagnostic:t,...o,...Kb(n,e.horizon,e.resolution)};if(e.engine===Es)return{diagnostic:t,...o,...Lb(n,e.horizon,e.resolution)};if(e.engine===Bs)return{diagnostic:t,...o,...wb(n,e.horizon,e.resolution)};if(e.engine===Gs)return{diagnostic:t,...o,...gb(n,e.horizon,e.resolution)};if(e.engine===Ea)return{diagnostic:t,...o,...lb(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...o,...Y1(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...o,...W1(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...o,...tb(n.gains,e.horizon,e.resolution,e.engine===Pa)};const{low:s,high:i}=n;return{diagnostic:t,...o,field:([c,a])=>[c*(1-c)*Pn(a,s[0],i[0]),a*(1-a)*Pn(c,s[1],i[1])],...J1(e.horizon,e.resolution,s,i,e.engine===Sa)}};function Qb(e=1/0){let n="",t="",r,o;return(s,i=!1)=>{const{game:c,method:a,flow:u,lambda:l,temp:p,horizon:f,resolution:m,rule:d,step:g,iterations:y,noise:h,randomSeed:b,rest:w}=s,x=JSON.stringify([c.kind,c.payoffs]);n!==x&&(r=U1(c),n=x,t="");const _={engine:ja(c,s),method:a,flow:u,lambda:l,temp:p,horizon:f,resolution:m,rule:d,step:g,iterations:y,noise:h,randomSeed:b,rest:w},v=JSON.stringify([_,s.orbits,s.starts]),k=s.p.join(","),z=t!==v||o.timedOut&&(i||o.at!==k)||o.unresolved&&o.at!==k;if(z){const S=Xb(_,r),E=s.orbits&&!S.diagnostic;o={...S,...r,active:E,seeds:s.starts,paths:[],track:[],at:""},t=v}if(o.at!==k){let S=!1;const E=I=>{if(S)return[];const j=o.sample(I);return j.length||(S=!0),e!==1/0&&o.drawingLimited&&o.portrait(j),j},O=G1(i?1/0:e,()=>({paths:z&&o.active?s.starts.map(E):o.paths,track:o.active?E(s.p):[s.p]}));o=S?{...o,at:k,active:!1,unresolved:!0,paths:[],track:[s.p],nonunique:!1}:O?{...o,at:k,...O,nonunique:!!o.nonuniqueFor&&(o.nonuniqueFor(O.track)||O.paths.some(o.nonuniqueFor))}:{...o,at:k,active:!1,timedOut:!0,paths:[],track:[s.p],nonunique:!1}}return o}}const ey=n1()??Rl(),M={...ey,...t1(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:Ot,discrete:tn,end:Et,history:$t,currentRule:ny,ink:As,atTime:ty}=Lo(M),Of=Qb(4e3);let ne=Of(M);function oa(e=!1){ne=Of(M,e)}const nn=()=>M.game.kind,Ef=()=>nn()==="square",Yt=()=>nn()==="prism",Je=()=>nn()==="simplex",Wa=()=>Ef()||Je(),In=()=>It[nn()][2],If=()=>M.game.payoffs,ry=()=>If().length,Cr=e=>"("+e.map(n=>ve(n,M.precision)).join(", ")+")",oy=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[M.mode],Ka=()=>M.mode==="experiment"?"Animation":M[M.mode];let _u=0;function kn(){clearTimeout(_u),_u=window.setTimeout(()=>Vl(M),120)}window.addEventListener("pagehide",()=>Vl(M));function Nf(e){const[n,t]=e.split(".");if(t===void 0)return[M,n];if(n==="style")return[M.styles[M.layer],t];if(n==="p"||n==="axes")return[M[n],t];throw new Error("Unknown control "+e)}function jn(e){const[n,t]=Nf(e);return Reflect.get(n,t)}function Br(e,n){const[t,r]=Nf(e);e==="group"&&M.group==="custom"&&(M.customList=M.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&M.group==="custom"&&(M.starts=M.customList??[M.p.slice()]),M.group==="interior"&&(M.dz=Math.min(M.dz,.49)),M.starts=Is(M),M.highlight=0)}function ir(e){e.style.setProperty("--amount",Vi(ke((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function sy({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,w,x=e){return Ue("gs-segs",Object.entries(w).map(([_,v])=>mn(De(v,()=>x(b,typeof jn(b)=="number"?+_:_),""),String(jn(b))===_)))}function c(b,w,x){const _=mn(De(b,x,"gs-switch"),w);return _.append(V("i")),_}function a(b,w,x=e){return c(w,!!jn(b),()=>x(b,!jn(b)))}function u(b,w=Qt(b)){return c(w,Ot(b),()=>n(b))}const l=(b,w)=>b?V("label","ga-field",V("span","ga-label",b),w):w;function p(b,w,x,_=e,v=""){const k=V("select","cursor-interaction");k.dataset.key=b,sn(k,w||v);for(const[z,S]of Object.entries(x)){const E=V("option","",S);E.value=z,k.append(E)}return k.value=String(jn(b)),k.onchange=()=>_(b,typeof jn(b)=="number"?+k.value:k.value),l(w,V("span","ga-select",k,tr("chevron")))}function f(b,w,x,_,v,k,z="any"){const S=V("input");return S.type=x,S.value=String(w),sn(S,b),x==="number"?(S.min=String(v),S.max=String(k),S.step=String(z),S.required=!0):S.maxLength=80,S.onchange=()=>{if(x==="number"&&!S.checkValidity()){S.reportValidity(),S.value=String(w);return}x==="number"&&_(S.valueAsNumber)},S}function m(b,w,x,_,v="any",k=e){const z=f(w,jn(b),"number",S=>k(b,S),x,_,v);return z.dataset.key=b,z.onchange=()=>{if(!z.checkValidity()){Jn(w+" must be between "+x+" and "+_+(v===1?" in whole numbers.":".")),z.value=String(jn(b));return}const S=z.valueAsNumber,E=()=>Wt.contains(document.activeElement)?document.activeElement:null;S!==jn(b)&&(k===e&&!["height","width"].includes(b)?(Br(b,S),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),kn(),Jn(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const O=E(),I=O?.dataset.key;O?.tagName!=="BUTTON"&&z.isConnected&&(s(),I&&an('[data-key="'+I+'"]')?.focus({preventScroll:!0}))})):k(b,S))},l(w,z)}function d(b,w,x="",_){const v=f(w,jn(b),"text",()=>{});return v.placeholder=x,v.dataset.key=b,v.oninput=()=>{Br(b,v.value),_?_():t(),kn()},l(w,v)}function g(b,w,x,_,v,k){const z=sn(V("input"),w);return z.type="range",z.min=String(x),z.max=String(_),z.step=String(v),z.value=String(jn(b)),ir(z),z.dataset.key=b,z.oninput=()=>{ir(z),k(z.valueAsNumber)},z}function y(b,w,x,_,v=1,k="",z){const S=V("output","",jn(b)+k);S.dataset.read=b;const E=g(b,w,x,_,v,O=>{Br(b,O),S.textContent=O+k,z?z():t(),kn()});return V("label","ga-setting",Ne(V("span","ga-label",w),S),E)}function h(b,w=Qt(b)){return mn(De("",()=>n(b),"gs-action gs-plain",Ot(b)?"eye":"off",(Ot(b)?"Hide ":"Show ")+w.toLowerCase()),Ot(b))}return{segments:i,switchButton:c,toggle:a,layerToggle:u,label:l,dropdown:p,input:f,num:m,textField:d,range:g,slide:y,eye:h}}const bo=e=>Object.fromEntries(e.map(n=>[n,n]));function sa(e){const n=V("i","ga-marker");if(n.dataset.marker=M.styles[e].marker,n.style.color=As(e),e==="sink"){const t=V("i","ga-pair",n,n.cloneNode());return t.style.color=As(e),t}return n}function Qt(e){return tn()&&e==="field"?M.rule==="pg"?"Projection field":"Replicator field":tn()&&e==="rest"?"Fixed points":Ro[e][0]}function $f(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function jf(e,n,t=!1){if(n.diagnostic)return n.diagnostic;if(n.unresolved)return"Best-Response could not resolve the sequence of switches. Try a shorter horizon or a different starting point.";if(n.timedOut)return"Orbit calculation stopped. Try a shorter horizon or fewer starting points.";const{history:r,discrete:o,show:s}=Lo(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.nonunique&&i.push("Nonunique solutions. GameSeer shows one reproducible trajectory per starting point."),n.active&&n.drawingLimited){const c=a=>n.drawingLimitedFor?.(a,r()||t)??!0;(s("trace")&&c(n.track)||!r()&&s("orbits")&&n.paths.some(c))&&i.push(e.method==="flow"&&e.flow==="br"?e.game.kind==="cube"?"GameSeer approximates very rapid cycles and omits some turns from the drawing. Shorten the time horizon for more detail.":"Some rapid switches may be missing from the drawing. Playback positions and CSV samples use the full solution.":"Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function iy(e,n){const{discrete:t}=Lo(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.unresolved?jf(e,n):n.timedOut?"Calculation stopped. Run again to export the complete trajectory.":n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash and sink equilibria are included. "+n.diagnostic:n.restIncomplete?$f(t()):t()?"Includes Nash equilibria, sink equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria, sink equilibria and rest points of the selected dynamics.":"Nash and sink equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function vs(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function ay(){return ne.binaryGains.map((e,n)=>{const t=In().filter((c,a)=>n!==a),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return vs([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function cy(){const e=Ue("ga-eq"),n=tn()?M.rule:M.flow;function t(a,u){for(const l of u.split(/(logit)(?=\()/))l==="logit"?a.append(V("span","ga-operator",l)):Xl(a,l);return a}function r(a,u=!1){const l=Ue("ga-block"+(u?" ga-subblock":""));for(const[p,f]of a)l.append(t(V("i"),p+(n==="br"&&!u?" ∈":" =")),t(V("span","ga-math"),f));e.append(l)}const o=a=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[a];function s(a,u,l){const p=a+"(1 − "+a+")",f="logit("+a+")";switch(n){case"rep":return p+" "+u;case"may":return p+" "+u+" / "+l;case"entropy":return p+" ["+u+" − λ "+f+"]";case"imit":return"σ("+f+" + "+u+"/T) − "+a;case"logit":return"σ("+u+"/T) − "+a;case"br":return"B("+u+") − "+a;case"smith":return"(1 − "+a+") ["+u+"]₊ − "+a+" [−"+u+"]₊";case"bnn":return"(1 − "+a+")² ["+u+"]₊ − "+a+"² [−"+u+"]₊";case"projection":return"Π_{T("+a+")}("+u+" / 2)";case"pg":return"Π_{[0,1]}("+a+" + η "+u+" / 2)";case"ftrl":return f+" + η "+u;case"prox":return f+" + η "+u+"^+";default:return""}}function i(a,u,l){return[n==="pg"?a+"⁺":tn()?"logit("+a+"⁺)":o(a),s(a,u,"ū"+["₁","₂","₃"][l])]}if(!Yt()&&!Je()){const a=ay(),u=In().map(l=>"Δv_"+l);r(In().map((l,p)=>i(l,u[p],p))),r(a.map((l,p)=>[u[p],l]),!0)}else{const[a]=ne.matrices,u=Je()?Me(3).map(g=>vs(In().map((y,h)=>[a[3*g+h],y]))):Me(3).map(g=>vs([[a[2*g+1]-a[2*g],"y"],[a[2*g],""]])),l=Je()?In():["p","q","(1 − p − q)"],p=["₁","₂","₃"],f=l.map((g,y)=>g+"u"+p[y]).join(" + "),m=In().slice(0,Je()?3:2).map((g,y)=>{const h=p[y],b=tn()?g+"⁺":o(g);switch(n){case"rep":case"may":return[b,g+" (u"+h+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[b,g+" (v"+h+" − v̄)"];case"bnn":return[b,"g"+h+" − "+g+" Σⱼ gⱼ"];case"smith":return[b,"Σⱼ (mⱼ g"+h+"ⱼ − "+g+" gⱼ"+h+")"];case"br":return[b,"BR(u)"+h+" − "+g];case"projection":return[b,"[Π_{T(m)}(u)]"+h];case"pg":return[b,"[Π_Δ(m + η u)]"+h];default:return[b,"w"+h+" / Σⱼ wⱼ"+(tn()?"":" − "+g)]}});Yt()&&m.push(i("y","Δv_y",1)),r(m);const d=p.map((g,y)=>["u"+g,u[y]]);if(["rep","may","bnn"].includes(n)&&d.push(["ū",f]),n==="entropy"&&d.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",f.replaceAll("u","v")]),(n==="imit"||n==="logit")&&d.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&d.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&d.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),(n==="ftrl"||n==="prox")&&d.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),ne.kind==="prism"){const[g,y,h]=ne.gains.g;d.push(["Δv_y",vs([[g-h,"p"],[y-h,"q"],[h,""]])])}r(d,!0),(["entropy","imit","smith","projection"].includes(n)||tn())&&e.append(Ie(Je()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const c=M.game.coordinates.split(",");return e.append(Ie(In().map((a,u)=>a+" = Pr("+c[u][0].toUpperCase()+c[u].slice(1)+")").join("  ·  "))),!Je()&&["imit","ftrl","prox"].includes(n)&&e.append(Ie("logit(t) = log(t / (1 − t))")),n==="projection"&&e.append(Ie("Π projects onto the tangent cone T.")),n==="br"&&(Je()||e.append(Ie("B(d) is {0} for d < 0, [0, 1] for d = 0 and {1} for d > 0.")),(Je()||Yt())&&e.append(Ie("BR(u) contains all mixtures over actions with maximal payoff. Its components use the same mixture."))),n==="pg"&&e.append(Ie(Yt()||Je()?"Π is Euclidean projection. Δ is the probability simplex.":"Π clips each share to [0, 1].")),!Je()&&["logit","imit"].includes(n)&&e.append(Ie("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(Ie("[a]₊ = max(a, 0)")),e}function uy(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:c,num:a,toggle:u,layerToggle:l}=e,{open:p,toTab:f,toggleFly:m,change:d,update:g,inspector:y,resetTime:h,repaint:b}=n;let w=nn(),x=[],_="",v=null,k={adjT:6};const z=()=>v?.kind??nn();let S=0,E=0;const O=()=>M.game.preset??M.game,I=new Map;function j(D=!1){D?I.clear():I.set(O(),{game:M.game,heading:M.heading,axes:M.axes,p:M.p,file:M.file}),v=null,S=0,x=[],M.customList=void 0}function T(D){if(v=null,D==="games")w=nn();else{if(D==="new"){const G="Untitled "+It[w][0],ee=new Set([M.game.name,...Array.from(I.values(),X=>X.game.name)]);let U=G;for(let X=2;ee.has(U);X++)U=G+" ("+X+")";v=Rg(w,U)}_=(v??M.game).name,x=structuredClone((v??M.game).payoffs),E=v?0:S,k={adjT:M.game.kind==="cube"?M.game.adjT??6:6}}}const $=(D=nn())=>({R:D==="square"||D==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:D==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function Z(D){const G=M.mode;F(D),f(G==="explore"?"Game":Ka())}function F(D){if(D===O())return;h(),j();const G=I.get(D);M.horizon===qi(M.game.preset)&&(M.horizon=qi(typeof D=="string"?D:D.preset)),M.game=G?.game??(typeof D=="string"?Bi(D):D),M.file=G?.file??qr(M.game.name),M.axes=G?.axes??[...In()],M.heading=G?.heading??"",M.p=G?.p??(typeof D=="string"?st[D].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[D.kind]),Object.assign(M,{group:"sample",highlight:0,...za(nn()),eqIndex:60,view:"phase"}),M.starts=Is(M)}function A(){const D=Ue("ga-games");for(const[U,[X,pe,,se]]of Object.entries(It)){const Ae=Ee(null,"svg",{viewBox:U==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});Ee(Ae,"path",{d:se,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const Qe=De("",()=>{w=U,y()},"");Qe.append(Ae,V("span","",X)),be(Qe,"data-tooltip",pe),D.append(mn(Qe,w===U))}ie(Fe("Game type"),D,bt("New game",()=>p("new"),"edit"));const G=new Set;for(const{game:U}of I.values())!U.preset&&U.kind===w&&G.add(U);if(!M.game.preset&&nn()===w&&G.add(M.game),G.size){const U=Ue("ga-list");for(const X of G){const pe=De(X.name,()=>Z(X),"");pe.append(tr(X===M.game?"check":"caret")),U.append(mn(pe,X===M.game))}ie(Fe("Your games"),U,Ie("Save each game to reopen it in another session."))}const ee=Ue("ga-list");for(const U of Object.keys(st))if(st[U].shape===w){const X=st[U],pe=U===M.game.preset?M.game:I.get(U)?.game,se=De((pe?.name??X.name)+(pe&&Io(pe)?" · edited":""),()=>Z(U),"");se.append(tr(U===M.game.preset?"check":"caret")),ee.append(mn(se,U===M.game.preset))}ie(Ne(Fe("Examples"),Ie(It[w][1])),ee),w===nn()&&ie(De("Edit current game",()=>p("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function R(D){return(D<0?"−":D>0?"+":"")+Math.abs(D)}function q(D,G){G?E=D:S=D,di(".ga-faces button").forEach((ee,U)=>mn(ee,U===D));for(const ee of di(".ga-matrices table"))ee.inert=Number(ee.dataset.face)!==D}function B(D=!1){if((D?z():nn())!=="cube")return null;const G=sn(Ue("gs-segs ga-faces"),"Player 3 action");return be(G,"role","group"),$("cube").T.forEach((ee,U)=>{G.append(mn(De(ee,()=>q(U,D),""),U===(D?E:S)))}),G}function K(D=-1,G=0){const ee=D>=0,U=ee?z():nn(),X=U==="cube",pe=ee?x:If(),{payoffIndex:se}=lt(U),{R:Ae,C:Qe,T:un}=$(U),Xn=X?un[G]:"",Ke=ee?"Player "+(D+1)+" payoffs":"Payoffs",rn=sn(V("table","gs-pay"+(ee?" ga-editgrid":"")),Ke+(X?" · "+Xn:""));X&&(rn.dataset.face=String(G),rn.inert=G!==(ee?E:S));const ce=V("th");be(ce,"aria-hidden",!0);const xn=(_n,fr)=>{const Gn=V("th","",_n);return Gn.scope=fr,Gn},ln=V("tbody");rn.append(V("thead","",V("tr","",ce,Qe.map(_n=>xn(_n,"col")))),ln);for(let _n=0;_n<Ae.length;_n++){const fr=V("tr","",xn(Ae[_n],"row"));for(let Gn=0;Gn<Qe.length;Gn++){const Qn=se(_n,Gn,G),On=V("td");if(ee){const _t="Player "+(D+1)+", "+Ae[_n]+", "+Qe[Gn]+(X?", "+Xn:""),$n=t(_t,pe[D][Qn],"number",()=>{},-999,999);$n.onchange=null,$n.oninput=()=>{x[D][Qn]=$n.checkValidity()?$n.valueAsNumber:NaN},On.append($n)}else if(Je())On.append(R(pe[0][Qn]));else if(X)On.className="ga-triple",On.append("("),pe.forEach((_t,$n)=>{$n&&On.append(", "),On.append(V("span","",String(_t[Qn]).replace("-","−")))}),On.append(")");else{const _t=R(pe[0][Qn]),$n=R(pe[1][Qn]);On.append(V("b","",_t),", ",V("em","",$n)),_t.length+$n.length>8&&(On.style.fontSize=".86em")}fr.append(On)}ln.append(fr)}return rn}function re(D=-1){return(D>=0?z():nn())!=="cube"?K(D):Ue("ga-matrices",K(D,0),K(D,1))}function ge(){if(v||M.game.preset!=="adjacent")return;const D=s("t",t("Parameter t",k.adjT,"number",ee=>{k.adjT=ee},-100,100)),G=De("Fill from parameter",()=>{x=structuredClone(st.adjacent.a),x[2][6]=k.adjT,y()},"ga-soft","matrix");ie(Fe("Game parameter"),wn(D,G))}function je(D){const G=V("i","ga-player");return G.dataset.player=String(D+1),be(G,"aria-hidden",!0),G}function Ge(){const D=t("Game name",_,"text",()=>{});D.required=!0,D.oninput=()=>{_=D.value},ie(s("Game name",D),B(!0)),ge();for(let G=0;G<x.length;G++){const ee=Fe(x.length===1?"Payoff matrix":"Player "+(G+1)+" payoffs");x.length!==1&&ee.prepend(je(G)),ie(ee,re(G))}ie(wn(De(v?"Zero payoffs":M.game.preset?"Preset":"Revert",()=>{const G=v??(M.game.preset?Bi(M.game.preset):M.game);x=structuredClone(G.payoffs),v||(_=G.name),k={adjT:6},y()}),De("Randomize",()=>{x=x.map(G=>G.map(()=>Math.floor(Math.random()*9)-4)),y()},"ga-soft","dice")),wn(De("Cancel",()=>p(v?"new":"edit")),bt(v?"Create game":"Apply",Hn)),Ie("Save applies these edits and downloads the experiment as JSON."))}function Hn(){const D=_.trim()||v?.name||"";if(!Tl.safeParse(D).success)return Jn("Enter a game name of 1–80 characters."),!1;if(x.flat().some(X=>!Number.isFinite(X))){Jn("Complete every payoff field with a number between −999 and 999.");const X=an(".ga-editgrid input:invalid"),pe=X?.closest("table");return pe?.inert&&q(Number(pe.dataset.face),!0),X?.focus(),!1}const G=!!v,ee=structuredClone(x),U=G||JSON.stringify(M.game.payoffs)!==JSON.stringify(ee);return v&&F(v),S=E,(G||D!==M.game.name&&[qr(M.game.name),"gameseer",M.game.name,""].includes(M.file))&&(M.file=qr(D)),M.game.name=D,M.game.payoffs=ee,M.game.kind==="cube"&&M.game.preset==="adjacent"&&(M.game.adjT=k.adjT),U&&(M.group==="sample"&&(M.starts=Is(M)),h()),f("Game"),!0}function Te(D){h(),M.p=D.slice(),wt(),b(),kn()}function wt(){for(const ee of di("[data-coordinate]")){const U=Number(ee.dataset.coordinate),X=M.p[U];ee!==document.activeElement&&ee.valueAsNumber!==X&&(ee.value=ee.type==="number"?ve(X,5).toFixed(Math.max(2,String(ve(X,5)).split(".")[1]?.length||0)):String(X)),ee.type==="range"&&ir(ee)}const D=an("[data-third]");D&&(D.textContent=String(ve(1-M.p[0]-M.p[1],4)));const G=an("[data-live-result]");G&&(G.textContent=Cr(M.p))}function kt(D=!1){const G=Ue("gs-sliders"),ee=Fe("Initial point");ee.prepend(V("i","gs-point")),In().forEach((se,Ae)=>{const Qe=V("span","",se,V("sub","","0")),un=rn=>{const ce=M.p.slice();if(ce[Ae]=rn,Yt()&&Ae<2&&ce[0]+ce[1]>1&&(ce[1-Ae]=1-rn),Je()){const xn=(Ae+1)%3,ln=(Ae+2)%3,_n=ce[xn]+ce[ln];ce[xn]=ke(ve((1-rn)*(_n>0?ce[xn]/_n:.5),6),0,1-rn),ce[ln]=Math.max(0,1-rn-ce[xn])}Te(ce)},Xn=c("p."+Ae,"Initial "+se,0,1,.001,un),Ke=t("Initial "+se+" value",M.p[Ae].toFixed(2),"number",un,0,1);Ke.oninput=()=>{Ke.checkValidity()&&un(Ke.valueAsNumber)},Ke.onblur=()=>{Ke.value=String(ve(M.p[Ae],5))},Ke.onchange=()=>{Ke.checkValidity()||(Ke.value=String(M.p[Ae]))},Xn.dataset.coordinate=String(Ae),Ke.dataset.coordinate=String(Ae),G.append(Ue("gs-start",Qe,Xn,Ke))});const U=V("output");U.dataset.third="";const X=Yt()?Ie(["Pr("+$().R[2]+") = 1 − p",V("sub","","0")," − q",V("sub","","0")," = ",U]):null,pe=Ne(ee,D?sn(on("Settings",()=>f("Points"),"settings"),"Settings for initial points"):on("Random",()=>{const se=In().map(()=>ve(Math.random(),2));Yt()&&se[0]+se[1]>1&&(se[0]=ve(1-se[0],2),se[1]=ve(1-se[1],2)),Te(Je()?lt(nn()).safe(se):se)},"dice"));ie(pe,G,X),wt()}const Ct=()=>M.flow==="may"?_a:Sl;function Bo(){const D=Je()?null:Ue("ga-players",Me(ry()).map(se=>V("span","",je(se),"Player "+(se+1))));ie(Ne(Fe("Payoff matrix"),on("Edit",()=>p("edit"),"edit")),Ue("ga-paywrap",B(),re(),D)),ie(Ne(Fe("Dynamics"),sn(on("Settings",()=>f("Dynamics"),"settings"),"Settings for dynamics")),tn()?r("rule","",Ps,d,"Learning rule"):r("flow","",Ct(),d,"Dynamics")),kt(!0);const G=De(Qt("ne"),()=>f("Analysis"),"");G.prepend(sa("ne"));const ee=ne.sets.find(se=>se.region===ne.kind),U=ee?ee.name:ne.sets.length?ne.ne.length?ne.ne.length===1&&ne.sets.length===1&&!ne.sets[0].area?ne.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":ne.ne.length+" isolated + continuum":"Continuum":ne.ne.length===1&&Wa()?Je()&&ne.ne[0].every(se=>se===1/3)?"(⅓, ⅓, ⅓)":Cr(ne.ne[0]):ne.ne.length?ne.ne.length+" shown":"None found",X=De(Qt("sink"),()=>f("Analysis"),"");X.prepend(sa("sink"));const pe=xt(ne.sinks.length,"component");ie(Ue("ga-nash",G,V("span",ne.sets.length?"ga-count":"",U),o("ne")),Ue("ga-sink",X,V("span","ga-count",pe),o("sink"))).classList.add("ga-bottom")}function Zt(){const D=tn();ie(Ue("ga-mode",V("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),D?r("rule","Learning rule",Ps):r("flow","Dynamics",Ct())),D?ie(wn(a("step","Step size η",1e-4,2),a("iterations","Iterations",1,1e3,1)),wn(a("noise","Noise amplitude",0,10),a("randomSeed","Seed",1,9999,1))):ie(M.flow==="entropy"?a("lambda","Regularization weight λ",0,100):["logit","imit"].includes(M.flow)?a("temp","Temperature T",.01,100):null,wn(a("horizon","Time horizon",.1,100),a("resolution","Samples",50,Fl,1))),ie(Fe(D?"Update rule":"Equations of motion"),cy()),ie(Ne(on("Calculation options",()=>f("Analysis"),"settings"),bt("Update graph",()=>{h(),g(),Jn("Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function lr(D){return D.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(ee=>ee.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(ee=>ee.split(/[,\s]+/).map(Number))}function Yn(){kt();const D={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},G=ie(Ne(Fe("Additional initial points"),o("start")),r("group","",D,d,"Initial point generator"));if(M.group==="random"&&G.append(wn(a("number","Count",1,ht,1),a("seed","Seed",1,9999,1)),on("Resample",()=>d("seed",M.seed%9999+1),"dice")),["grid","interior"].includes(M.group)){const U=M.group==="interior",X=In().slice(0,Je()?2:3).map((pe,se)=>a((U?["ix","iy","dz"]:["dx","dy","dz"])[se],"d"+pe,.025,U?.49:1));G.append(wn(...X.slice(0,2))),X.length>2&&G.append(wn(...X.slice(2))),U&&G.append(Ie("Half-step offsets · spacing 2d"))}if(M.group==="custom"){const U=sn(V("textarea"),"Custom initial points");U.rows=3,U.maxLength=ht*100,U.value=M.starts.map(X=>X.join(", ")).join(`
`),G.append(Ie("One point per line · "+In().join(", ")),U,wn(De("Add current",()=>{if(lr(U.value).length>=ht)return Jn("The list can contain up to "+ht+" points.");U.value+=(U.value.trim()?`
`:"")+M.p.join(", ")}),bt("Apply list",()=>{const X=lr(U.value);if(X.length>ht||!X.every(lt(nn()).validPoint))return Jn("Use up to "+ht+" valid points in "+In().length+" coordinates"+(Yt()?" with p + q ≤ 1.":Je()?" with p + q + r = 1.":"."));M.starts=X,M.highlight=0,g()})))}const ee=ne.seeds.length;if(ee){M.highlight=ke(M.highlight,0,ee-1);const U=Object.fromEntries(ne.seeds.map((X,pe)=>[pe,pe+1+"   "+Cr(X)]));ie(Ne(Fe("Highlight a point"),Ie(ee+(ee===ht?" points (max)":" points"))),wn(r("highlight","",U,(X,pe)=>{M.highlight=Number(pe),Te(ne.seeds[M.highlight]),y()},"Point index"),De("Use point",()=>{Te(ne.seeds[M.highlight]),y()})),M.group!=="custom"?on("Edit as a list",()=>{M.group="custom",M.highlight=0,g()},"edit"):null)}ie(Ne(on("Orbit settings",()=>f("Dynamics"),"settings"),on("Show layers",()=>m("layers"),"layers"))).classList.add("ga-bottom")}function Rt(D){if(!D.length)return Ie("No points found.");const G=Ue("ga-coords"),ee=U=>De(Cr(U),()=>Te(U),"ga-soft","target","Use as initial point");if(G.append(...D.slice(0,12).map(ee)),D.length>12){const U=De("Show "+(D.length-12)+" more",()=>{const X=D.slice(12).map(ee);U.replaceWith(...X),X[0].focus()});G.append(U)}return G}function Un(D,G=!1){const ee=G&&tn(),U=ql(D.name,ee);if(D.region===ne.kind)return Ue("ga-point-set",Ne(V("h3","",U),Ie(D.formula)));let X=M.eqIndex,pe=X;const se=()=>D.at(X/100,D.area?pe/100:void 0),Ae=c("eqIndex",D.area?U+" first coordinate":ee?"Point on fixed set":G?"Point on rest segment":"Point on equilibrium curve",0,100,1,un=>{X=un,M.eqIndex=un,Te(se())}),Qe=D.area?c("eqIndex",U+" second coordinate",0,100,1,un=>{pe=un,Te(se())}):null;return Ue("ga-point-set",Ne(V("h3","",U),Ie(D.formula)),...(D.equations??[]).map(un=>Ue("ga-formula",un)),Ae,Qe)}function xt(D,G){return D+" "+G+(D===1?"":"s")}function ro({profiles:D,vertices:G,edges:ee,faces:U,whole:X},pe){const se=[xt(D.length,"profile")];if(X)se.push("whole "+(Je()?"triangle":nn()));else if(!G.length)se.push("no symmetric span");else{const Ke=ee.filter(([ce,xn])=>!U.some(ln=>ln.includes(ce)&&ln.includes(xn))),rn=G.filter(ce=>!ee.some(xn=>xn.includes(ce)));U.length&&se.push(xt(U.length,"face")),Ke.length&&se.push(xt(Ke.length,"edge")),rn.length&&Je()&&se.push(xt(rn.length,"point"))}const{R:Ae,C:Qe,T:un}=$(),Xn=D.map(([Ke,rn,ce],xn)=>{const ln=Je()?"("+(Ke+1)+", "+(rn+1)+")":[Ae[Ke],Qe[rn],un[ce]].filter(Boolean).join(", ");if(Je()&&Ke!==rn)return V("span","",ln);const _n=ne.corners[Je()?Ke:G[xn]];return De(ln,()=>Te(_n),"ga-soft","","Use "+Cr(_n)+" as initial point")});return Ue("ga-point-set",Ne(V("h3","","Sink "+(pe+1)),Ie(se.join(" · "))),Ue(nn()==="cube"&&Xn.length>2?"ga-profiles ga-pairs":"ga-profiles",Xn))}function Nr(){ie(Fe("Calculate"),Ue("ga-border",u("orbits","Orbits"),l("field"),u("rest",tn()?"Deterministic fixed points":"Rest points")),u("live","Live coordinates")),ie(Ne(Fe("Nash equilibria"),o("ne")),ne.ne.length||!ne.sets.length?Rt(ne.ne):null,...ne.sets.map(G=>Un(G))),ie(Ne(Fe("Sink equilibria"),o("sink")),...ne.sinks.map(ro),Ie(Je()?"Pairs give the two players’ actions. Only symmetric mixtures appear on the triangle.":"Each sink is a minimal set closed under better replies. Ties count in both directions.")),M.rest&&ie(Ne(Fe(Qt("rest")),o("rest")),ne.restIncomplete?Rr($f(tn())):null,ne.diagnostic?Ie("Unavailable for this choice of dynamics."):ne.rest.length||!ne.restSets.length&&!ne.restIncomplete?Rt(ne.rest):null,...ne.restSets.map(G=>ne.sets.includes(G)?G.region===ne.kind?Ie(tn()?"Every point is fixed.":"Every point is at rest."):Ie("Includes the "+G.name+" · "+G.formula):Un(G,!0))),ne.sets.some(G=>G.region===ne.kind)&&kt();const D=V("output","",Cr(M.p));D.dataset.liveResult="",ie(Ue("ga-line ga-numbers","Initial point",D,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),on("View data",()=>{M.exportTab="Data",p("export")},"export")).classList.add("ga-bottom")}return{startEditor:T,editorKind:z,applyEditor:Hn,leaveGame:j,shapeChoice:A,payoffEditor:Ge,gamePage:Bo,dynamicsPage:Zt,pointsPage:Yn,analysisPage:Nr,movePoint:Te}}function ly(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:c}=n,{segments:a,toggle:u,layerToggle:l,label:p,dropdown:f,input:m,num:d,textField:g,slide:y,eye:h}=e;function b(){const v=Ue("ga-layout"),k=M.width/M.height,z=()=>M.width>=M.height?ve(M.width/M.height,2)+" ∶ 1":"1 ∶ "+ve(M.height/M.width,2),S=u("locked","Lock aspect ratio"),E=V("output","",z());S.classList.add("ga-locked"),sn(S,"Lock aspect ratio"),S.insertBefore(E,S.lastChild);const O=Oo[M.format],I=O[1]===M.width&&O[2]===M.height?M.format:"custom";for(const[$,[Z,F,A]]of Object.entries(Oo)){const R=De("",()=>{if($!=="custom"){const q=M.locked?ve(F/k,3):A;if(q<30||q>500)return Jn("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");M.width=F,M.height=q}M.format=$,i()},"");R.dataset.layout=$,R.append(V("i"),V("span","",Z,V("small","",$==="custom"?"Set size":F+" × "+A))),v.append(mn(R,$===I))}const j=m("Width (mm)",M.width,"number",()=>{},30,500),T=m("Height (mm)",M.height,"number",()=>{},30,500);for(const $ of[j,T])$.oninput=()=>{if(!$.checkValidity())return;const Z=$===j?$.valueAsNumber:M.locked?ve($.valueAsNumber*k,3):M.width,F=$===T?$.valueAsNumber:M.locked?ve($.valueAsNumber/k,3):M.height;if(Math.min(Z,F)<30||Math.max(Z,F)>500)return Jn("Both dimensions must be between 30 and 500 mm.");Jn(),M.width=Z,M.height=F,M.format="custom";for(const A of v.querySelectorAll("button"))mn(A,A.dataset.layout===M.format);j!==$&&j.valueAsNumber!==Z&&(j.value=String(Z)),T!==$&&T.valueAsNumber!==F&&(T.value=String(F)),E.textContent=z(),kn()},$.onchange=()=>{const Z=$===j?M.width:M.height;$.valueAsNumber!==Z&&($.value=String(Z),Jn("Both dimensions must be between 30 and 500 mm."))};ie(Fe("Canvas size"),v,wn(p("Width (mm)",j),p("Height (mm)",T)),S,y("padding","Margins",0,18,1,"%")),ie(Fe("Appearance"),f("background","",bo(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),on("Use figure defaults",()=>{Object.assign(M,Zl(M.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),ie(Ne(on("Plot layers",()=>o("layers"),"layers"),bt("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function w(){const v=u("labels","Show title");ie(Fe("Plot text"),g("heading","Title","Untitled plot",()=>{M.heading.trim()&&(M.labels=!0,mn(v,!0)),c()}),Ie("Rudimentary TeX commands supported"),v),$t()?ie(u("axisLabels","Axis labels"),wn(g("timeAxis","X axis",tn()?"Iteration":"Time"),g("probAxis","Y axis","Probability")),u("ticks","Tick labels"),d("ytick","Grid spacing y",.05,1)):Ef()?ie(u("axisLabels","Axis labels"),wn(g("axes.0","X axis","x"),g("axes.1","Y axis","y")),u("ticks","Tick labels"),wn(d("xtick","Grid spacing x",.05,1),d("ytick","Grid spacing y",.05,1))):ie(d("xtick","Grid spacing",.05,1),Fe("Strategy history"),Ie("Variable names"),wn(...In().map((k,z)=>g("axes."+z,k,k)))),$t()||ie(l("payoffLabels")),ie(y("points","Type size",8,20,.5," pt"))}function x(){const v=M.layer,k=M.styles[v],z=["ne","sink","rest","start","tracker"].includes(v),S=["payoffLabels","weight"].includes(v),E=Object.fromEntries(Object.keys(Ro).map(Z=>[Z,Qt(Z)])),O=ne.diagnostic&&["trace","orbits","field","rest","tracker"].includes(v)?"Unavailable for this choice of dynamics.":!M.orbits&&["orbits","trace","tracker"].includes(v)||!M.rest&&v==="rest"?"Calculation disabled in Plot → Data":"";ie(Ne(Fe("Plot element"),h(v,E[v])),f("layer","",E,s,"Plot element"),O?Ie(O):v==="tracker"&&Ot(v)?Ie("The marker shows the current position."):null,v==="trace"&&!$t()?u("style.initial","Show initial point"):null);const I=Ue("gs-palette"),j=["nbRed","nbGreen","nbBlue","purple","black","custom"];j.includes(k.ink)||j.unshift(k.ink);for(const Z of j){const F=De("",()=>{M.mono=!1,k.scheme="Flat",s("style.ink",Z)},"","check",Gi[Z]);F.dataset.paint=Z,F.style.setProperty("--sw",Z==="custom"?k.custom:qe(Z)),I.append(mn(F,Z===k.ink))}let T=null;if(k.ink==="custom"){const Z=sn(V("input","cursor-interaction"),"Custom color");Z.type="color",Z.value=k.custom;const F=sn(V("input"),"Hex color");F.type="text",F.maxLength=7,F.value=k.custom.toUpperCase(),F.spellcheck=!1;const A=I.lastElementChild,R=q=>{k.custom=q,M.mono=!1,k.scheme="Flat",A.style.setProperty("--sw",q),c(),kn()};Z.oninput=()=>{F.value=Z.value.toUpperCase(),R(Z.value)},F.oninput=()=>{const q="#"+F.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(q)&&(Z.value=q,R(q))},F.onblur=()=>{F.value=k.custom.toUpperCase()},T=Ue("ga-line ga-swatch-row",Ie("Custom"),Z,F)}const $=v==="response";ie(Ne(Fe(S?"Text color":"Color"),Ie(M.mono?"Monochrome":k.scheme==="Flat"?Gi[k.ink]:k.scheme+" · time")),I,T,["trace","orbits"].includes(v)?a("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),$?y("style.size","Head size",5,26,1," pt"):y("style.size",z?"Marker size":S?"Text size":"Line weight",z?1:S?9:.25,z?13:S?20:5,z||S?.5:.25," pt"),z?f("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):S||$?null:a("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),ie(u("mono","Monochrome"),Ne(on("Restore style",()=>{Object.assign(M.styles[v],Ma()[v],{show:Ot(v)}),i()},"rewind"),on("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function _(){ie(Ne(Fe("Orbit arrows"),on("Line styles",()=>{M.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),ie(Ne(Fe(Qt("field")),h("field")),a("origin",{grid:"Uniform grid",seeds:"Initial points"}),M.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const v=ie(Ne(Fe("Preference arrows"),h("response"))),k=sn(V("input"),"Preference arrow size"),z=V("output","",M.styles.response.size+" pt");k.type="range",k.min="5",k.max="26",k.value=String(M.styles.response.size),ir(k),k.oninput=()=>{M.styles.response.size=k.valueAsNumber,z.textContent=k.value+" pt",ir(k),c(),kn()},v.append(V("label","ga-setting",Ne(V("span","ga-label","Head size"),z),k),Ne("Payoff differences",h("weight"))),Je()&&v.append(Ie("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:w,stylePage:x,arrowsPage:_}}let $e="",yn="",ut=!1,Uo=!1,qn=!1,ko=0,xo=0,bn=null,xe=null,yo=0,Ni=0,Dr=!0,Kt=null,gt=null;const ei=sy({change:kr,layerSwitch:Xa,repaint:Ir,resetTime:ni,transport:Go,inspector:yt}),{segments:cs,toggle:ia,dropdown:vr,input:fy,num:py,textField:dy,range:my,slide:hy}=ei,Tf={update:vt,inspector:yt,repaint:Ir,resetTime:ni,change:kr,open:nr,toTab:er,toggleFly:Qr},{startEditor:gy,applyEditor:by,editorKind:yy,leaveGame:Af,shapeChoice:vy,payoffEditor:Mu,gamePage:wy,dynamicsPage:ky,pointsPage:xy,analysisPage:_y,movePoint:zu}=uy(ei,Tf),{layoutPage:My,labelsPage:zy,stylePage:Sy,arrowsPage:Py}=ly(ei,Tf),ws=an("#experiment-file"),Su=an("#file-error");function Zo(e){Su.hidden=!e,Su.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const _o=()=>M.file.trim()||qr(M.game.name);function Ff(){if(!(($e==="edit"||$e==="new")&&!by()))try{qn&&(Kn(),Ft()),kn(),Wl(Ta(M),_o()+".json","application/json"),Zo()}catch(e){Zo(e)}}ws.onchange=async()=>{const e=ws.files?.[0];if(!e)return;ws.value="";let n;try{n=await r1(e)}catch(t){Zo(t);return}Kn(),Zo(),gt=null,bn=null,Af(),Object.assign(M,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),er(Ka())};function Ha(e=!1){xe?.cancelPreparation?.(),xe=g1(M,ne,{panel:$e,focus:ut,rotating:e,movieMode:Or,activeEdit:Zr,editCaption:Oy})}function Ya(){xe?.preview&&Ir()}let Zr=null;function Oy(e,n,t,r,o){if(Zr&&Zr.blur(),t?.isConnected||(t=us.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=sn(V("input"),n);s.type="text",s.maxLength=80,s.value=String(jn(e)),s.dataset.plotKey=e,Pe.querySelector('[data-label="'+e+'"]')?.remove();const i=_r.clientWidth,c=_r.clientHeight,a=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=a+"px",s.style.left=ke(r-a/2,8,i-a-8)+"px",s.style.top=ke(o-17,4,c-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(Zr===s){if(Zr=null,!u){const l=s.value.trim();Br(e,l);const p=Wt.querySelector('input[data-key="'+e+'"]');p&&(p.value=String(jn(e))),kn()}Ha(),Ft()}},Zr=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function ni(){Kn(),M.time=0}function kr(e,n){Br(e,n),["flow","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&ni(),e==="layer"&&$t()&&!["trace","tracker","border","grid"].includes(String(n))&&(M.view="phase"),vt()}function er(e){$e="",yn="",ut=!1,Uo=!1,e==="Animation"?M.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(M.mode="figure",M.figure=e):(M.mode="explore",M.explore=e),vt()}function nr(e){e==="export"&&Ya(),$e=$e===e?"":e,yn="",ut=!1,Uo=!1,($e==="games"||$e==="edit"||$e==="new")&&gy($e),$e==="export"&&(Kn(),Dr=!0,Xr()&&xe&&(gt={W:xe.W,H:xe.H,key:Cf(),scene:Eu(M)})),vt()}function Xa(e){M.styles[e].show=!Ot(e),vt()}const Xr=()=>$e==="export"&&M.exportTab==="Plot",xr=()=>M.outputLayout==="view",Fs=()=>xr()?M.imageType:M.filetype,Ey=()=>_o()+"."+Fs().toLowerCase(),Cf=()=>JSON.stringify([M.game,M.view,M.p,M.time,M.theta,M.phi,M.roll,M.scale,M.depthCue,M.styles]);function Qa(){const e=++Ni;if(cancelAnimationFrame(yo),yo=0,Kt&&(Kt.preview.remove(),URL.revokeObjectURL(Kt.url),Kt=null),!Xr()){gt=null;return}gt&&(qn||Cf()!==gt.key)&&(gt=null);const n=an("[data-image-action]"),t=an("[data-image-status]"),r=an("[data-image-size]"),o=an("[data-image-bytes]"),s=gt??xe;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=ep(M,s);if(r.textContent=i.label,qn||bn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",yo=requestAnimationFrame(async()=>{yo=0;try{const c=Fs();if(c==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const a=xr()&&gt?gt.scene.cloneNode(!0):Eu(M),u=await np(a,i,c,Dr);if(e!==Ni||!Xr()){URL.revokeObjectURL(u.url);return}_r.append(u.preview),Kt=u,n.disabled=!1,o.textContent=u.bytes<1e6?ve(u.bytes/1e3,1)+" KB":ve(u.bytes/1e6,2)+" MB",t.textContent=""}catch(c){e===Ni&&(t.textContent=c instanceof tp?c.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function Iy(){if(!Kt)return;const e=V("a");e.href=Kt.url,e.download=Ey(),e.click()}function Ny(){const e=M.exportTab==="Data",n=M.exportTab==="Movie",t=n?"mov":e?M.data==="Trajectory"?"csv":"json":Fs().toLowerCase(),r=V("span","ga-minor",_o()+"."+t);if(!e&&!n&&ie(Fe("Source"),cs("outputLayout",{view:"Current view",paper:"Print layout"})),ie(dy("file","File name",qr(M.game.name),()=>{r.textContent=_o()+"."+t;const s=Cs.querySelector("textarea");e&&s&&(s.value=ds(M,ne))})),e){const s=sn(V("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=ds(M,ne),ie(vr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),Ne(Fe("Data preview"),on("Select all",()=>{s.focus(),s.select()})),s,r);const i=M.data==="Experiment"?bt("Save experiment",Ff,"save"):bt("Download "+t.toUpperCase(),()=>Wl(ds(M,ne),_o()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=M.data==="Trajectory"&&!ne.active,ie(i,Rr(iy(M,ne)));return}if(n)ie(vr("movie","QuickTime codec",bo(["H.264","ProRes 422"])),wn(py("seconds","Duration (s)",1,120,1),vr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),vr("trail","Other orbits",bo(["Full orbit","Reveal over time"])));else{const s=Fs(),i=ei.switchButton("Compact vector export",Dr,()=>{Dr=!Dr,mn(i,Dr),Qa()}),c=s==="PNG"?xr()?cs("multiplier",{1:"1×",2:"2×",4:"4×"}):vr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;ie(Fe("Format"),xr()?cs("imageType",bo(["PNG","SVG"])):cs("filetype",bo(["PDF","SVG","PNG"])),c,s!=="PNG"?i:null);const a=V("output","ga-export-size"),u=Rr("Preparing image…"),l=sn(V("output","ga-minor"),"File size");l.dataset.imageBytes="",a.dataset.imageSize="",u.dataset.imageStatus="",be(u,"role","status");const p=bt("Download "+s,Iy,"export");p.dataset.imageAction="",p.disabled=!0,ie(Ne(Fe(xr()?"Current view":"Print layout"),a),Ne(l,Ie(M.background)));const f=Ql(M).points;ie(p,u,!xr()&&f<M.points?Rr("Base type reduced to "+ve(f,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=M.width+" × "+ve(M.height,2)+" mm";ie(Ne(Fe("Output preview"),on("Layout",()=>er("Layout"),"photo")),Ue("ga-values",Ne("Size",V("output","",o)),Ne("Background",V("output","",M.background)),Ne("Color",V("output","",M.mono?"Monochrome":"Full color")),Ne("Frames",V("output","",M.seconds*M.fps))),r),ie(bt(qn?"Pause preview":"Play preview",()=>{Rf(),yt()},qn?"pause":"play"),Rr("Movie preview only.")).classList.add("ga-bottom")}function $y(){ie(Fe("Playback"),vr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),ia("loop","Loop playback"),ia("live","Live coordinates")),ie(Fe("Game and data"),De("Choose a game",()=>nr("games"),"ga-soft","book"),De("Inspect data",()=>{M.exportTab="Data",nr("export")},"ga-soft","matrix"))}function jy(){ie(Rr("Clear edited games, points and formatting?"),wn(De("Cancel",()=>{Uo=!1,yt()}),bt("Reset all",()=>{Kn(),Af(!0),Object.assign(M,Rl(),ms,{highlight:0,exportTab:"Plot",data:"Experiment"}),er("Game")})))}function Ty(){const e=$e==="new"?yy():nn(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=It[e][0].split(" "),r=rp(n);r.append(V("span",""," "+t));const o=Ne(r),s=!$e&&M.mode==="explore";$e?o.append(on("Back",()=>nr($e),"back")):(s&&o.append(on("Reset",()=>{Uo=!0,yt(),Cs.scrollTop=0},"rewind")),(s||M.mode==="figure")&&o.append(on("Games",()=>nr("games"),"book")));const i=$e==="new"?"New game":M.game.name+(Io(M.game)?" *":""),c=s?De(i,()=>nr("games"),"ga-name"):V("span","ga-name",i);if(s&&c.append(tr("chevron")),es.replaceChildren(o,V("h1","ga-game-title",c)),$e==="edit"&&es.append(Ie("Edit payoffs")),!$e&&!s&&es.append(Ie(ny())),!$e&&M.mode==="figure"&&!Wa()&&!$t()){const a=vr("depthCue","Depth cue",Ol,(u,l)=>{Br(u,l),Ir(),kn()});a.classList.add("ga-depth"),es.append(a)}Wt.classList.toggle("ga-sym",e==="simplex")}function yt(){Wt.style.getPropertyValue("--tab-height")&&window.scrollY<=0&&Wt.style.removeProperty("--tab-height"),Cs.replaceChildren(),mi.replaceChildren(),Jn();const e=M.mode==="figure",n=M.mode==="experiment";Wt.setAttribute("aria-label",$e||oy()+" settings"),Ty();const t=$e==="export"?["Plot","Data","Movie"]:$e||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];mi.hidden=!t.length;const r=$e==="export"?M.exportTab:Ka();for(const s of t){const i=s==="Analysis"?"Data":s,c=()=>{if(window.scrollY>0){const{top:a,height:u}=Wt.getBoundingClientRect();Wt.style.setProperty("--tab-height",Math.min(u,window.innerHeight-a)+"px")}$e==="export"?kr("exportTab",s):er(s)};mi.append(mn(De(i,c,""),r===s))}const o=$e?{games:vy,edit:Mu,new:Mu,export:Ny}[$e]:{Game:wy,Animation:$y,Dynamics:ky,Points:xy,Analysis:_y,Layout:My,Labels:zy,Style:Sy,Arrows:Py}[r];Uo?jy():o()}function Qr(e){yn=yn===e?"":e,ec()}const Ay=(e,n)=>ve(Hl(e+n),12);function $i(e,n){let t=M[e];const r=(a,u=!1)=>{a!==M[e]&&(M[e]=a,qf(),Ir(u),kn())},o=fy(n+" in degrees",M[e],"number",r,0,360);o.dataset.angle=e,o.inputMode="decimal";const s=V("span","ga-angle-error","Use 0° to 360°.");be(s,"role","alert"),s.hidden=!0,o.onfocus=()=>{t=M[e],o.select()},o.oninput=()=>{s.hidden=o.validity.valid,o.validity.valid&&r(o.valueAsNumber)},o.onchange=()=>{o.validity.valid&&r(o.valueAsNumber)},o.onblur=()=>{o.validity.valid||(o.value=String(t),r(t)),s.hidden=!0};const i=(a,u)=>{a.preventDefault(),r(Ay(M[e],u*(a.shiftKey?10:1)))};o.onkeydown=a=>{if(o.validity.valid&&(a.key==="ArrowUp"||a.key==="ArrowDown"))return i(a,a.key==="ArrowUp"?1:-1);if(!(a.key!=="Enter"&&a.key!=="Escape")){if(a.preventDefault(),a.stopPropagation(),a.key==="Escape")o.value=String(t),r(t);else if(!o.validity.valid){s.hidden=!1;return}o.blur()}};const c=my(e,n,0,360,"any",a=>{c.value=String(Math.round(a)),ir(c),r(c.valueAsNumber,c.matches(":active"))});return c.onchange=c.onpointerup=c.onpointercancel=c.onblur=Ya,c.onkeydown=a=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[a.key];u&&i(a,u)},Ue("ga-setting",Ne(V("span","ga-label",n),V("label","ga-degrees",o,"°")),s,c)}function ec(){const e=yn==="camera";mt.hidden=!yn;for(const t of["layers","camera"])be(gn(t),"aria-expanded",yn===t);if(mt.replaceChildren(),!yn)return;if(mt.classList.toggle("ga-camera",e),mt.append(Ne(Fe(e?"Projection":"Layers"),De("",()=>Qr(yn),"gs-action gs-plain","close","Close"))),e){mt.append(Ie(It[nn()][1]),$i("theta","θ · Tilt angle"),$i("phi","φ · Azimuthal angle"),$i("roll","ψ · Roll angle"),hy("scale","Zoom",.6,1.4,.05,"×"),ia("signpost","Show signpost")),mt.append(De("Reset view",()=>{Object.assign(M,za(nn())),vt()},"ga-soft","rewind"));return}const n=$t()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","tracker","start","field"],["ne","sink","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=Ue("gs-layers");for(const o of t){const s=Ot(o),[,i]=Ro[o],c=mn(De($t()&&o==="trace"?"Strategies":Qt(o),()=>Xa(o),""),s),a=V("span","gs-sign");o==="ne"||o==="sink"||o==="rest"?a.append(sa(o)):(a.style.color=o==="grid"&&M.styles.grid.ink==="mesh"?"var(--quiet)":As(o),a.append(tr(i))),c.prepend(a),c.append(tr(s?"eye":"off")),c.dataset.layer=o,r.append(c)}mt.append(r)}}function Or(){return $e==="export"&&M.exportTab==="Movie"}function Go(){const e=gn("play");e.replaceChildren(tr(qn?"pause":"play")),sn(e,qn?"Pause trajectory":"Play trajectory");const n=gn("speed");n.textContent=M.speed+"×",sn(n,"Playback speed, "+M.speed+"×"),mn(gn("loop"),M.loop);const t=an('[data-var="time"]');t.max=String(Et()),t.step=tn()?"1":".01",an(".gs-end").textContent=String(Et()),an(".gs-time i").textContent=tn()?"n":"t";for(const r of[e,gn("rewind"),t,gn("speed"),gn("loop")])r.disabled=!ne.active}function Ft(){const e=tn()?Math.round(M.time):M.time,n=an('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),ir(n),an('[data-read="time"]').textContent=tn()?String(e):e.toFixed(2),xe?.playMarker(),$e==="export"&&M.exportTab==="Data"&&M.data==="Experiment"&&!qn&&!bn){const r=Cs.querySelector("textarea");r&&(r.value=ds(M,ne))}(Xr()||yo||Kt||gt)&&Qa();const t=an(".ga-live");if(!t.hidden){const r=ty(ne);t.replaceChildren(...In().map((o,s)=>Xl(V("span"),(M.axes[s]||o)+" = "+r[s].toFixed(M.precision))))}}function Kn(){tn()&&(M.time=Math.round(M.time)),qn=!1,ko=0,xo&&cancelAnimationFrame(xo),xo=0,Go()}function Zf(e){if(!qn)return;const n=ko?Math.min(.1,(e-ko)/1e3):0;ko=e;const t=Or()?Et()/M.seconds:M.speed*(tn()?6:1);M.time+=n*t,M.time>=Et()&&(M.loop?M.time%=Et():(M.time=Et(),Kn(),kn(),Or()&&yt())),Ft(),qn&&(xo=requestAnimationFrame(Zf))}function Rf(){ne.active&&(qn?Kn():(M.time>=Et()&&(M.time=0),qn=!0,ko=0,xo=requestAnimationFrame(Zf)),Go(),Ft(),kn())}function Ir(e=!1){const n=ne.active;oa(),n!==ne.active&&(ne.active?Go():Kn()),ua.style.setProperty("--trace",As("trace"));const t=Or()||Xr()&&!xr();an(".gs-main").classList.toggle("ga-paper-grid",t),_r.style.setProperty("--ratio",String(M.width/M.height)),_r.classList.toggle("ga-flat",M.background==="Ivory"),_r.classList.toggle("ga-transparent",M.background==="Transparent");const r=an(".ga-warning");r.textContent=jf(M,ne,Or()),ne.timedOut&&r.append(" ",on("Run anyway",()=>{oa(!0),vt()},void 0,"Run without a time limit. The tab may be unresponsive until the calculation finishes.")),r.hidden=!r.textContent,an(".ga-live").hidden=!M.live||!ne.active,Ha(e),Ft()}function vt(e=!0){M.time=ke(M.time,0,Et()),tn()&&(M.time=Math.round(M.time)),Wa()||$t()?(gn("camera").hidden=!0,yn==="camera"&&(yn="")):gn("camera").hidden=!1,ua.classList.toggle("is-focus",ut);const n=$e==="export"?"export":M.mode;for(const t of["explore","experiment","figure","export"])mn(gn(t),n===t);for(const t of["phase","history"])mn(gn(t),M.view===t);mn(gn("grid"),Ot("grid")),mn(gn("focus"),ut),gn("focus").replaceChildren(tr(ut?"contract":"focus")),sn(gn("focus"),ut?"Show inspector":"Focus on plot"),gn("focus").dataset.tooltip=gn("focus").getAttribute("aria-label"),oa(),ne.active||Kn(),yt(),ec(),Go(),Ir(),e&&kn()}const Fy={save:Ff,load:()=>ws.click(),explore:()=>er(M.explore),experiment:()=>er("Animation"),figure:()=>er(M.figure),export:()=>{$e!=="export"&&(M.exportTab="Plot"),nr("export")},phase:()=>{yn="",kr("view","phase")},history:()=>{yn="",kr("view","history")},layers:()=>Qr("layers"),camera:()=>Qr("camera"),grid:()=>Xa("grid"),focus:()=>{ut=!ut,yn="",vt()},play:Rf,rewind:()=>{ni(),Ft(),Or()&&yt(),kn()},loop:()=>kr("loop",!M.loop),speed:()=>{const e=[.25,.5,1,2,4,8];kr("speed",e[(e.indexOf(M.speed)+1)%e.length])}};for(const[e,n]of Object.entries(Fy)){const t=gn(e);t.classList.add("cursor-interaction"),t.onclick=n}const Pu=an('[data-var="time"]');Pu.oninput=()=>{Kn(),M.time=Pu.valueAsNumber,Ft(),Or()&&yt(),kn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(yn){const n=yn;Qr(n),gn(n).focus()}else ut?(ut=!1,vt()):$e&&nr($e)});Xf.addEventListener("pointerdown",e=>{yn&&e.target instanceof Element&&!mt.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(yn="",ec())});function nc(e){if(e.currentTarget===Tn||xe?.cameraFrame)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(Pe.getScreenCTM().inverse());return[n.x,n.y]}function Lf([e,n,t]){M.theta=ve(e,3)%360,M.phi=ve(n,3)%360,M.roll=ve(t,3)%360,Ir(!!bn?.rotate),qf()}function Df(e){if(!bn||!xe||bn.id!==e.pointerId||bn.source!==e.currentTarget)return;const[n,t]=nc(e);if($t())M.time=ke((n-xe.left)/xe.span)*Et(),tn()&&(M.time=Math.round(M.time)),Ft();else if(xe.triangle){const r=lt(nn()).safe(xe.fromTriangle(n,t));zu(r)}else xe.planar?zu([ve(ke((n-xe.left)/xe.span),3),ve(ke(1-(t-xe.yt)/xe.rise),3)]):Lf(bn.rotate(n-bn.x,t-bn.y))}function Cy(e){if(e.button!==0||!xe||bn)return;const[n,t]=nc(e);xe.planar&&(n<xe.left-6||n>xe.left+xe.span+6||t<xe.yt-6||t>xe.yt+xe.rise+6)||xe.triangle&&xe.fromTriangle(n,t).some(r=>r<-.03)||(Pe.setPointerCapture(e.pointerId),e.preventDefault(),Kn(),bn={x:n,y:t,id:e.pointerId,source:Pe,rotate:xe.cameraFrame&&c1(xe.cameraFrame,xe.zoom)},xe.planar&&Df(e))}let aa=!1;function qf(){if(yn==="camera")for(const e of["theta","phi","roll"]){const n=mt.querySelector('[data-key="'+e+'"]'),t=mt.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(M[e]),ir(n)),t&&t.valueAsNumber!==M[e]&&(t.value=String(M[e]))}}function Zy(e){if(e.button!==0||!e.isPrimary||bn||!xe?.cameraFrame)return;const[n,t]=nc(e),r=Aa(xe.cameraFrame.cam,.9);aa=!1,Tn.setPointerCapture(e.pointerId),e.preventDefault(),Kn(),bn={x:n,y:t,source:Tn,id:e.pointerId,rotate:(o,s)=>(Math.hypot(o,s)>2&&(aa=!0),r(o,s))}}Tn.onclick=e=>{(!e.detail||!aa)&&Qr("camera")};Tn.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!n||!xe?.cameraFrame)return;e.preventDefault();const t=Aa(xe.cameraFrame.cam,e.shiftKey?10:1);Lf(t(n[0],n[1])),kn()};for(const e of[Pe,Tn]){const n=e===Pe?Cy:Zy;e.onpointerdown=n,e.onpointermove=t=>{if(bn)return Df(t);t.pointerType==="mouse"&&t.button===0&&t.buttons===1&&n(t)};for(const t of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(t,r=>{!(r instanceof PointerEvent)||!bn||bn.id!==r.pointerId||bn.source!==e||(bn=null,Ya(),$e==="export"&&(yt(),Xr()&&Qa()),kn())})}ua.style.setProperty("--accent",Pl);try{await Qf()}catch{Zo(new Error("Could not load Gentium. The plot is using a fallback font."))}vt(!1);let Ou=0;new ResizeObserver(()=>{cancelAnimationFrame(Ou),Ou=requestAnimationFrame(()=>{const{width:e,height:n}=Pe.getBoundingClientRect();e===xe?.W&&n===xe.H||(Ha(),Ft())})}).observe(_r);
