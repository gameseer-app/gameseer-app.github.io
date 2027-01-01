import{s as ze,n as Kf,a as At,c as xe,r as we,g as ca,b as Hf,d as be,x as fn,e as K,f as Ne,h as jn,i as Oe,$ as an,j as sn,k as us,l as Le,m as Ot,p as kc,o as Yf,q as pn,t as $e,u as Wn,v as tr,w as qe,y as Kt,z as Ie,A as se,B as Te,C as St,D as on,E as wn,F as vt,G as pi,H as hn,I as ua,J as Xf,K as gt,L as Qf,M as _r,N as Fs,O as di,P as Iu,Q as ep,R as np,S as tp,T as rp,U as es}from"./figures-C9BzLKoq.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function $i(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function xc(e,n="|"){return e.map(t=>Tu(t)).join(n)}function ji(e,n){return typeof n=="bigint"?n.toString():n}class op{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function Cs(e){return new op(e)}function sp(e){return e==null}function la(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function ip(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function ar(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function fa(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function Ft(e){return fa(e._zod.def)??e._zod.def.shape}function Eu(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return ar(this,n,r),r},enumerable:!0,configurable:!0})}function Nu(e,n,t){n in e?ar(e,n,t):e[n]=t}function Pr(e,n,t,r){const o=Ft(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?Eu(e,s,()=>{const a=n._zod.def.shape[s];return r?r(a,s):a}):Nu(e,s,r?r(i.value,s):i.value))}}function ap(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?Eu(e,t,()=>n[t]):Nu(e,t,r.value))}}function qn(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function cp(e){return JSON.stringify(e)}function up(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const $u="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function Oo(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const lp=Cs(()=>{if(ft.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function Io(e){if(Oo(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(Oo(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function ju(e){return Io(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const fp=new Set(["string","number","symbol"]);function Wr(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function cr(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function re(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function Tu(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function pp(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const Au={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},dp={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function mp(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return Pr(s,e,Zs(e,n)),cr(e,qn(t,{shape:s,checks:[]}))}function Zs(e,n){const t=Ft(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function hp(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(Zs(e,n)),i={};return Pr(i,e,Reflect.ownKeys(Ft(e)).filter(a=>!s.has(a))),cr(e,qn(t,{shape:i,checks:[]}))}function gp(e,n){if(!Io(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=Ft(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return cr(e,qn(e._zod.def,{shape:Fu(e,n)}))}function Fu(e,n){const t={};return Pr(t,e,Reflect.ownKeys(Ft(e))),ap(t,n),t}function bp(e,n){if(!Io(n))throw new Error("Invalid input to safeExtend: expected a plain object");return cr(e,qn(e._zod.def,{shape:Fu(e,n)}))}function yp(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};Pr(t,e,Reflect.ownKeys(Ft(e))),Pr(t,n,Reflect.ownKeys(Ft(n)));const r=qn(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return cr(e,r)}function _c(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const a=t?new Set(Zs(n,t)):void 0,c={};return Pr(c,n,Reflect.ownKeys(Ft(n)),e&&((u,l)=>a&&!a.has(l)?u:new e({type:"optional",innerType:u}))),cr(n,qn(n._zod.def,{shape:c,checks:[]}))}function vp(e,n,t){const r=t?new Set(Zs(n,t)):void 0,o={};return Pr(o,n,Reflect.ownKeys(Ft(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),cr(n,qn(n._zod.def,{shape:o}))}function it(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function wp(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function Rs(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function po(e){return typeof e=="string"?e:e?.message}function Mc(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function Ti(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function oo(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:po(e.inst?._zod.def?.error?.(e))??po(s?.(e))??po(n?.error?.(e))??po(t.customError?.(e))??po(t.localeError?.(e))??"Invalid input",a={};for(const c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(a[c]=e[c]);return a.path??(a.path=[]),a.message=i,n?.reportInput&&(a.input=e.input),a}const kp=/[\uD800-\uDBFF]/;function pa(e){const n=e.length;if(!kp.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function da(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function xp(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function Eo(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function _p(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):Mp(e,t,r.value)}}function rr(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function Cu(e,n,t){return rr(e,n,t,!1)}function Zu(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return rr(this,t,r(this))},set(o){rr(this,t,o)}})}return n}function Mp(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:rr(this,n,t.bind(this))},set(r){rr(this,n,r)}})}function zp(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let mi,Jt=!1;const Sp={configurable:!0,get(){Jt=!0}};function Re(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&mi!==e._zod){mi=void 0;return}mi=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,Sp);const o=Jt;Jt=!1;try{const s=t(this);return Jt?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),Jt=Jt||o,s}catch(s){throw delete this[n],Jt=Jt||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function Pp(e,n,t,r){const o=zp(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const Op="~constantCatch";function Ip(e){const n=()=>e;return n[Op]=!0,n}var zc;const hi={value:void 0,enumerable:!1};let Sc="captureStackTrace"in Error?Error:null;function Ep(e){const n=Sc;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return Sc=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function L(e,n,t,r){const o={};function s(f){this.def=f,this.constr=p,this.traits=new Set}s.prototype=o;const i=t,a=i&&new WeakSet;function c(f,m){if(f._zod){if(f._zod.traits.has(e))return}else{hi.value=new s(m);try{Object.defineProperty(f,"_zod",hi)}finally{hi.value=void 0}}if(f._zod.traits.add(e),n(f,m),a){const g=Object.getPrototypeOf(f),y=f._zod.constr.prototype;let h=g;for(;h&&h!==y;)h=Object.getPrototypeOf(h);const b=h??g;a.has(b)||(a.add(b),_p(b,i))}const d=p.prototype;for(const g in d)Object.prototype.hasOwnProperty.call(d,g)&&(g in f||(f[g]=d[g].bind(f)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function p(f){const m=r?.Parent?Ep(l):this;c(m,f);const d=m._zod.deferred;if(d){for(const y of d)y();m._zod.deferred=void 0}const g=globalThis.__zod_globalConfig?.postProcessor;return g&&g(m),m}return Object.defineProperty(p,"init",{value:c}),Object.defineProperty(p,Symbol.hasInstance,{value:f=>r?.Parent&&f instanceof r.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(p,"name",{value:e}),p}class Mr extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Ru extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(zc=globalThis).__zod_globalConfig??(zc.__zod_globalConfig={});const ft=globalThis.__zod_globalConfig;function ur(e){return e&&Object.assign(ft,e),ft}function Np(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,ji,2)),e.message}function $p(e){this._zod.message=e}const jp={get:Np,set:$p,enumerable:!0,configurable:!0},gi={value:void 0,enumerable:!1},Pc=new WeakSet([Object.prototype,Error.prototype]),Tp=(e,n)=>{e.name="$ZodError",gi.value=n,Object.defineProperty(e,"issues",gi),gi.value=void 0,Object.defineProperty(e,"message",jp);const t=Object.getPrototypeOf(e);Pc.has(t)||(Pc.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},Ap=L("$ZodError",Tp);function Fp(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function Cp(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?Fp(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function Zp(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(a=>r({issues:a},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const a=[...s,...i.path];if(a.length===0)t._errors.push(n(i));else{let c=t,u=0;for(;u<a.length;){const l=a[u],p=u===a.length-1;if(l==="_errors"){p&&c._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(c,l)||Object.defineProperty(c,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const f=c[l];p&&f._errors.push(n(i)),c=f,u++}}}};return r(e),t}function Ls(e,n){return{callee:n?.callee??e,Err:n?.Err}}const ma=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise)throw new Mr;if(a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>oo(u,i,ur())));throw $u(c,s?.callee??n),c}return a.value};return n},ha=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise&&(a=await a),a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>oo(u,i,ur())));throw $u(c,s?.callee??n),c}return a.value};return n},ga=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new Mr;return s.issues.length?Lu(e,s.issues,o):{success:!0,data:s.value}};function Lu(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>oo(o,t,ur()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const ba=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?Lu(e,s.issues,o):{success:!0,data:s.value}},Rp=Symbol.for("zod.compile.invalid"),Lp=Symbol.for("zod.compile.fallback"),Dp=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==Rp)return!0;if(r.definite===!0&&t===void 0)return!1}return qp(e,n,t)});function qp(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[Lp]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new Mr;return s.issues.length===0}const Up=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},Gp=e=>{const n=ma(e),t=(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,a,Ls(t,i))};return t},Bp=e=>{const n=ma(e),t=(r,o,s,i)=>n(r,o,s,Ls(t,i));return t},Jp=e=>{const n=ha(e),t=async(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,a,Ls(t,i))};return t},Vp=e=>{const n=ha(e),t=async(r,o,s,i)=>await n(r,o,s,Ls(t,i));return t},Wp=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return ga(e)(n,t,o)},Kp=e=>(n,t,r)=>ga(e)(n,t,r),Hp=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return ba(e)(n,t,o)},Yp=e=>async(n,t,r)=>ba(e)(n,t,r),Xp=/^[cC][0-9a-z]{6,}$/,Qp=/^[0-9a-z]+$/,ed=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,nd=/^[0-9a-vA-V]{20}$/,td=/^[A-Za-z0-9]{27}$/,rd=/^[a-zA-Z0-9_-]{21}$/;function od(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const sd=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,id=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Oc=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,ad=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,cd="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function ud(){return new RegExp(cd,"u")}const ld=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,fd=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,pd=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,dd=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,md=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,hd=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,gd=/^https?$/,bd=/^\+[1-9]\d{6,14}$/,Du="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function yd(e){return new RegExp(`^${e}$`)}const vd=yd(Du);function Ai(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function wd(e){return new RegExp(`^${Ai(e)}$`)}function kd(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${Ai({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${Ai({precision:e.precision})}`:t;return new RegExp(`^${Du}T(?:${r})$`)}const xd=/^[\s\S]{0,}$/,_d=/^-?\d+(?:\.\d+)?$/,Md=/^(?:true|false)$/i,zd=/^[^A-Z]*$/,Sd=/^[^a-z]*$/,Tn=L("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),ya=e=>{const n=e.value;return!sp(n)&&n.length!==void 0},ws={number:"number",bigint:"bigint",object:"date"},qu=L("$ZodCheckLessThan",(e,n)=>{Tn.init(e,n);const t=ws[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:ws[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Uu=L("$ZodCheckGreaterThan",(e,n)=>{Tn.init(e,n);const t=ws[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:ws[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Pd=L("$ZodCheckMultipleOf",(e,n)=>{Tn.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):ip(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),Od=L("$ZodCheckNumberFormat",(e,n)=>{Tn.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=Au[n.format];e._zod.check=i=>{const a=i.value;if(t){if(!Number.isInteger(a)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:a,inst:e});return}if(!Number.isSafeInteger(a)){a>0?i.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}a<o&&i.issues.push({origin:"number",input:a,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),a>s&&i.issues.push({origin:"number",input:a,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),Id=L("$ZodCheckMaxLength",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=ya),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?pa(o):s)<=n.maximum)return;const a=da(o);r.issues.push({origin:a,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Ed=L("$ZodCheckMinLength",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=ya),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?pa(o):s)>=n.minimum)return;const a=da(o);r.issues.push({origin:a,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Nd=L("$ZodCheckLengthEquals",(e,n)=>{var t;Tn.init(e,n),(t=e._zod.def).when??(t.when=ya),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?pa(o):s;if(i===n.length)return;const a=da(o),c=i>n.length;r.issues.push({origin:a,...c?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),Ds=L("$ZodCheckStringFormat",(e,n)=>{var t,r;Tn.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),$d=L("$ZodCheckRegex",(e,n)=>{Ds.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),jd=L("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=zd),Ds.init(e,n)}),Td=L("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=Sd),Ds.init(e,n)}),Ad=L("$ZodCheckIncludes",(e,n)=>{Tn.init(e,n);const t=Wr(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),Fd=L("$ZodCheckStartsWith",(e,n)=>{Tn.init(e,n);const t=new RegExp(`^${Wr(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),Cd=L("$ZodCheckEndsWith",(e,n)=>{Tn.init(e,n);const t=new RegExp(`.*${Wr(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),Zd=L("$ZodCheckOverwrite",(e,n)=>{Tn.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class Rd{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const Ld={major:4,minor:6,patch:7},Ke=L("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=Ld;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(a,c,u)=>{if(a.memo)return a;let l=it(a),p;for(const f of c){if(f._zod.def.when){if(wp(a)||!f._zod.def.when(a))continue}else if(l)continue;const m=a.issues.length,d=f._zod.check(a);if(d instanceof Promise&&u?.async===!1)throw new Mr;if(p||d instanceof Promise)p=(p??Promise.resolve()).then(async()=>{await d,a.issues.length!==m&&(Ti(a.issues,m,e),l||(l=it(a,m)))});else{if(a.issues.length===m)continue;Ti(a.issues,m,e),l||(l=it(a,m))}}return p?p.then(()=>a):a},i=(a,c,u)=>{if(it(a))return a.aborted=!0,a;const l=s(c,o,u);if(l instanceof Promise){if(u.async===!1)throw new Mr;return l.then(p=>e._zod.parse(p,u))}return e._zod.parse(l,u)};e._zod.run=(a,c)=>{if(c.skipChecks)return e._zod.parse(a,c);if(c.direction==="backward"){const l=e._zod.parse({value:a.value,issues:[]},{...c,skipChecks:!0});return l instanceof Promise?l.then(p=>i(p,a,c)):i(l,a,c)}const u=e._zod.parse(a,c);if(u instanceof Promise){if(c.async===!1)throw new Mr;return u.then(l=>s(l,o,c))}return s(u,o,c)}}},{get"~standard"(){return Cu(this,"~standard",Bu(this))},set"~standard"(e){rr(this,"~standard",e)}}),Gu=(e,n)=>e.issues.length?{issues:e.issues.map(t=>oo(t,n,ur()))}:{value:e.value};async function Dd(e,n){const t={async:!0};return Gu(await e._zod.run({value:n,issues:[]},t),t)}function Bu(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return Gu(r,t)}catch{}return Dd(e,n)},vendor:"zod",version:1}}const va=L("$ZodString",(e,n)=>{Ke.init(e,n),e._zod.pattern=n.pattern??xd,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),He=L("$ZodStringFormat",(e,n)=>{Ds.init(e,n),va.init(e,n)}),qd=L("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=id),He.init(e,n)}),Ud=L("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=Oc(r))}else n.pattern??(n.pattern=Oc());He.init(e,n)}),Gd=L("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=ad),He.init(e,n)}),Ju=1,ks=2;function Vu(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function Bd(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?Vu(e)||ks:Jd(e,n)}function Jd(e,n){if(!n.normalize&&n.protocol?.source===gd.source&&!/^https?:\/\//i.test(e))return Ju;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??ks}return new URL(e)}catch{return ks}}const Vd=/[\t\n\r]/g;function Ic(e){return e.replace(Vd,"")}function Wd(e,n){return n.lastIndex=0,n.test(e.hostname)}function Kd(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const Hd=L("$ZodURL",(e,n)=>{He.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=Bd(r,n);if(o===Ju){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===ks){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=Ic(r);return}n.hostname&&!Wd(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!Kd(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:Ic(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),Yd=L("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=ud()),He.init(e,n)}),Xd=L("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?rd:od(n.length)),He.init(e,n)}),Qd=L("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=Xp),He.init(e,n)}),em=L("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=Qp),He.init(e,n)}),nm=L("$ZodULID",(e,n)=>{n.pattern??(n.pattern=ed),He.init(e,n)}),tm=L("$ZodXID",(e,n)=>{n.pattern??(n.pattern=nd),He.init(e,n)}),rm=L("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=td),He.init(e,n)}),om=L("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=kd(n)),He.init(e,n)}),sm=L("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=vd),He.init(e,n)}),im=L("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=wd(n)),He.init(e,n)}),am=L("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=sd),He.init(e,n)}),cm=L("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=ld),He.init(e,n)}),um=/^[0-9a-fA-F:.]+$/;function Wu(e){return um.test(e)?Vu(`http://[${e}]`):!1}const lm=L("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=fd),He.init(e,n),e._zod.check=t=>{Wu(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),fm=L("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=pd),He.init(e,n)});function pm(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:Wu(t)}const dm=L("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=dd),He.init(e,n),e._zod.check=t=>{pm(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function Ku(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const Hu=/^[0-9a-zA-Z+/]*={0,2}$/,mm=L("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=Hu),He.init(e,n),e._zod.check=t=>{Ku(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),wa=/^[A-Za-z0-9_-]*$/;function hm(e){if(!wa.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return Ku(t)}const gm=L("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=wa),He.init(e,n),e._zod.check=t=>{hm(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),bm=L("$ZodE164",(e,n)=>{n.pattern??(n.pattern=bd),He.init(e,n)});function ym(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const vm=L("$ZodJWT",(e,n)=>{He.init(e,n),e._zod.check=t=>{ym(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),Yu=L("$ZodNumber",(e,n)=>{Ke.init(e,n),e._zod.pattern=_d,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),wm=L("$ZodNumberFormat",(e,n)=>{Od.init(e,n),Yu.init(e,n)}),km=L("$ZodBoolean",(e,n)=>{Ke.init(e,n),e._zod.pattern=Md,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),xm=L("$ZodUnknown",(e,n)=>{Ke.init(e,n),e._zod.parse=t=>t}),_m=L("$ZodNever",(e,n)=>{Ke.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function Mm(e,n){const t=Mc(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const a=n(s.value);if(a>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[c,u]of Mc(e._zod.def.checks))if(a>c&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,Ti(s.issues,l,e),s}}return o(s,i)}}const zm=e=>Array.isArray(e)?e.length:-1;function Ec(e,n,t){e.issues.length&&n.issues.push(...Rs(t,e.issues)),n.value[t]=e.value}const Sm=L("$ZodArray",(e,n)=>{Ke.init(e,n);const t=ft.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],a=o?.abortEarly;for(let c=0;c<s.length;c++){const u=s[c],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(p=>Ec(p,r,c)));else if(Ec(l,r,c),a&&l.issues.length!==0&&it(l))break}return i.length?Promise.all(i).then(()=>r):r},Mm(e,zm)});function xs(e,n,t,r,o,s){const i=t in r,a=s==="optional";if(!(!i&&a&&o==="optional")){if(e.issues.length){if(o!==void 0&&a&&!i)return;n.issues.push(...Rs(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!a)&&(n.value[t]=void 0):n.value[t]=e.value}}const Pm=[];function Xu(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:Pm,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=pp(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function Qu(e,n,t,r,o,s,i){const a=[],c=o.keySet,u=o.catchall._zod,l=u.def.type,p=u.optin,f=u.optout;let m=0;for(const d in n){if(i&&t.issues.length!==m){if(it(t,m))break;m=t.issues.length}if(c.has(d))continue;if(d==="__proto__"){l==="never"&&a.push(d);continue}if(l==="never"){a.push(d);continue}const g=u.run({value:n[d],issues:[]},r);g instanceof Promise?e.push(g.then(y=>xs(y,t,d,n,p,f))):xs(g,t,d,n,p,f)}return a.length&&t.issues.push({code:"unrecognized_keys",keys:a,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const Om=L("$ZodObject",(e,n)=>{Ke.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=Cs(()=>Xu(n));Re(e,"propValues",u=>{const l=u.def.shape,p={};for(const f in l){const m=l[f]._zod;if(m.values){Object.prototype.hasOwnProperty.call(p,f)||ar(p,f,new Set);for(const d of m.values)p[f].add(d);m.optin!==void 0&&p[f].add(void 0)}}return p});const s=Oo,i=n.catchall;let a;const c=ft.memoizer;c?.attach(e),e._zod.parse=(u,l)=>{a??(a=o.value);const p=u.value;if(!s(p))return u.issues.push({expected:"object",code:"invalid_type",input:p,inst:e}),u;u.value=c?c.alloc(e,u,{},l):{};const f=[],m=a.shape,d=l?.abortEarly;let g=u.issues.length;for(const y of a.allKeys){if(d&&u.issues.length!==g){if(it(u,g))break;g=u.issues.length}if(y==="__proto__")continue;const h=m[y],b=h._zod.optin,k=h._zod.optout,_=h._zod.run({value:p[y],issues:[]},l);_ instanceof Promise?f.push(_.then(x=>xs(x,u,y,p,b,k))):xs(_,u,y,p,b,k)}return i?Qu(f,p,u,l,o.value,e,d===!0):f.length?Promise.all(f).then(()=>u):u}}),Im=L("$ZodObjectJIT",(e,n)=>{Om.init(e,n);const t=e._zod.parse,r=Cs(()=>Xu(n)),o=ft.memoizer,s=m=>{const d=r.value,g=d.symbolKeys,y=new Rd(["payload","ctx"],{shape:m,inst:e,memo:o,syms:g}),h=x=>`shape[${x}]._zod.run({ value: input[${x}], issues: [] }, ctx)`,b=(x,w)=>`
          let ${x}_ab = false;
          for (let i = 0; i < ${x}.issues.length; i++) {
            const iss = ${x}.issues[i];
            iss.path = iss.path ? [${w}, ...iss.path] : [${w}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${x}_ab = true;
          }
          if (${x}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;y.write("const input = payload.value;");const k=Object.create(null);let _=0;for(const x of d.allKeys)k[x]=`key_${_++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const x of d.allKeys){if(x==="__proto__")continue;const w=k[x],v=typeof x=="symbol"?`syms[${g.indexOf(x)}]`:cp(x),z=`${v} in input`,S=m[x],I=S?._zod?.optin,P=I!==void 0,E=S?._zod?.optout==="optional";if(y.write(`const ${w} = ${h(v)};`),P&&E){const j=I==="optional"?`${w}_present`:`${w}.value !== undefined || ${w}_present`;y.write(`
        const ${w}_present = ${z};
        if (!${w}.issues.length || ${w}_present) {
          if (${w}.issues.length) {${b(w,v)}
          }

          if (${j}) {
            newResult[${v}] = ${w}.value;
          }
        }

      `)}else P?(y.write(`
        if (${w}.issues.length) {${b(w,v)}
        }
      `),I==="defaulted"?y.write(`newResult[${v}] = ${w}.value;`):y.write(`
        if (${w}.value !== undefined || ${z}) {
          newResult[${v}] = ${w}.value;
        }
      `)):y.write(`
        const ${w}_present = ${z};
        if (${w}.issues.length) {${b(w,v)}
        }
        if (!${w}_present && !${w}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${v}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${w}_present) {
          newResult[${v}] = ${w}.value;
        }

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const a=Oo,c=!ft.jitless,l=c&&lp.value,p=n.catchall;let f;e._zod.parse=(m,d)=>{f??(f=r.value);const g=m.value;return a(g)?c&&l&&d?.async===!1&&d.jitless!==!0?(i||(i=s(n.shape)),m=i(m,d),p?Qu([],g,m,d,f,e,d?.abortEarly===!0):m):t(m,d):(m.issues.push({expected:"object",code:"invalid_type",input:g,inst:e}),m)}});function Nc(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!it(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>oo(i,r,ur())))}),n)}const el=L("$ZodUnion",(e,n)=>{Ke.init(e,n),Re(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),Re(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),Re(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),Re(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>la(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const a of n.options){const c=a._zod.run({value:r.value,issues:[]},o);if(c instanceof Promise)i.push(c),s=!0;else{if(c.issues.length===0)return c;i.push(c)}}return s?Promise.all(i).then(a=>Nc(a,r,e,o)):Nc(i,r,e,o)}});function Em(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const Nm=L("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,el.init(e,n);const t=e._zod.parse;Re(e,"propValues",o=>{const s={};let i=0;for(const a of o.def.options){const c=a._zod.propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);c[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(c)){Object.prototype.hasOwnProperty.call(s,u)||ar(s,u,new Set);for(const p of l)s[u].add(p)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=fa(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=Cs(()=>Em(n));e._zod.parse=(o,s)=>{const i=o.value;if(!Oo(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const a=i?.[n.discriminator],c=r.value.get(a);return c&&(a!==void 0||s.direction!=="backward")?c._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),$m=L("$ZodIntersection",(e,n)=>{Ke.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([c,u])=>$c(t,c,u)):$c(t,s,i)}});function Fi(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(Io(e)&&Io(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=Fi(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=Fi(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function $c(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let p;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),p=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const f=String(u.path[0]);s.has(f)||s.set(f,u),p=[f]}else return!1;for(const f of p)r.has(f)||r.set(f,{}),r.get(f)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const a=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(a.length){const u=o?a.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of a)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const c=Fi(n.value,t.value);if(!c.valid){if(it(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}const jm=L("$ZodTuple",(e,n)=>{Ke.init(e,n);const t=n.items,r=ft.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const a=[],c=jc(t,"optin"),u=jc(t,"optout");if(!n.rest){if(i.length<c)return o.issues.push({code:"too_small",minimum:c,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),p=n.rest?s?.abortEarly:void 0;let f=!1;for(let m=0;m<t.length;m++){const d=t[m]._zod.run({value:i[m],issues:[]},s);d instanceof Promise?a.push(d.then(g=>{l[m]=g})):(l[m]=d,p&&!f&&d.issues.length&&(f=it(d)))}if(n.rest&&!f){let m=t.length-1;const d=i.slice(t.length);let g=o.issues.length;for(const y of d){if(p&&o.issues.length!==g){if(it(o,g))break;g=o.issues.length}m++;const h=n.rest._zod.run({value:y,issues:[]},s);h instanceof Promise?a.push(h.then(b=>Tc(b,o,m))):Tc(h,o,m)}}return a.length?Promise.all(a).then(()=>Ac(l,o,t,i,u)):Ac(l,o,t,i,u)}});function jc(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function Tc(e,n,t){e.issues.length&&n.issues.push(...Rs(t,e.issues)),n.value[t]=e.value}function Ac(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],a=s<r.length;if(!a&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!a&&s>=o){n.value.length=s;break}n.issues.push(...Rs(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const Tm=L("$ZodEnum",(e,n)=>{Ke.init(e,n);const t=$i(n.entries),r=new Set(t);e._zod.values=r,Re(e,"pattern",o=>{const s=$i(o.def.entries).filter(i=>fp.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>Wr(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),Am=L("$ZodLiteral",(e,n)=>{Ke.init(e,n);const t=new Set(n.values);e._zod.values=t,Re(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?Wr(s):s?Wr(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),Fm=L("$ZodTransform",(e,n)=>{Ke.init(e,n),e._zod.optin="optional",ft.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Ru(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new Mr;return t.value=o,t}});function Fc(e,n){return e.value=n.issues.length?void 0:n.value,e}const nl=L("$ZodOptional",(e,n)=>{Ke.init(e,n),Re(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",Re(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),Re(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${la(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Fc(t,s)):Fc(t,o)}return n.innerType._zod.run(t,r)}}),Cm=L("$ZodExactOptional",(e,n)=>{nl.init(e,n),Re(e,"values",t=>t.def.innerType._zod.values),Re(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),Zm=L("$ZodNullable",(e,n)=>{Ke.init(e,n),Re(e,"optin",t=>t.def.innerType._zod.optin),Re(e,"optout",t=>t.def.innerType._zod.optout),Re(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${la(r.source)}|null)$`):void 0}),Re(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),Rm=L("$ZodDefault",(e,n)=>{Ke.init(e,n),e._zod.optin="defaulted",Re(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Cc(s,n)):Cc(o,n)}});function Cc(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const Lm=L("$ZodPrefault",(e,n)=>{Ke.init(e,n),e._zod.optin="defaulted",Re(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),Dm=L("$ZodNonOptional",(e,n)=>{Ke.init(e,n),Re(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Zc(s,e)):Zc(o,e)}});function Zc(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function Rc(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>oo(o,r,ur()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const qm=L("$ZodCatch",(e,n)=>{Ke.init(e,n),Re(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),Re(e,"optout",t=>t.def.innerType._zod.optout),Re(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Rc(t,s,n,r)):Rc(t,o,n,r)}}),Um=L("$ZodPipe",(e,n)=>{Ke.init(e,n),Re(e,"values",t=>t.def.in._zod.values),Re(e,"optin",t=>t.def.in._zod.optin),Re(e,"optout",t=>t.def.out._zod.optout),Re(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>ns(i,n.in,r)):ns(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>ns(s,n.out,r)):ns(o,n.out,r)}});function ns(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const Gm=L("$ZodReadonly",(e,n)=>{Ke.init(e,n),Re(e,"propValues",t=>t.def.innerType._zod.propValues),Re(e,"values",t=>t.def.innerType._zod.values),Re(e,"optin",t=>t.def.innerType?._zod?.optin),Re(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(Lc):Lc(o)}});function Lc(e){return e.memo||(e.value=Object.freeze(e.value)),e}const Bm=L("$ZodCustom",(e,n)=>{Tn.init(e,n),Ke.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>Dc(s,t,r,e));Dc(o,t,r,e)}});function Dc(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(Eo(o))}}class Jm extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const Ci="~memo",qc=[];function tl(e){return e!==null&&typeof e=="object"}function bi(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const rl=new WeakMap,bo=0,ls=1,_o=2;function fs(e,n,t){const r=rl.get(e);if(r!==void 0)return r?_o:bo;if(n.has(e))return _o;n.add(e);let o=bo;const s=l=>{if(o!==_o&&l?._zod){const p=fs(l,n);p>o&&(o=p)}},i=(l,p)=>{let f=bo;for(const m of Reflect.ownKeys(l)){const d=Object.getOwnPropertyDescriptor(l,m);if(!d.enumerable)continue;const g=d.get?ls:d.value?._zod?fs(d.value,n):bo;g>f&&(f=g)}return f},a=l=>{l>o&&(o=l)},c=e._zod.def;switch(c.type){case"object":{const l=fa(c);a(l?i(l):ls),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const l of c.items)s(l);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const l of c.options)s(l);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const l=c._cachedInner??void 0;a(l?fs(l,n):ls);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in c){const p=Object.getOwnPropertyDescriptor(c,l);if(!p||p.get)continue;const f=p.value;if(!(!f||typeof f!="object")){if(f._zod)s(f);else if(Array.isArray(f))for(const m of f)s(m)}}}return n.delete(e),Vm(e,o)}function Vm(e,n){return n!==ls&&rl.set(e,n===_o),n}function Wm(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let ts;const rs=[],Km={alloc(e,n,t){const r=ts;if(!r)return t;ts=void 0;const o={value:t,issues:null};return r.set(n.value,o),rs.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&Ym(s,o.value))throw new Jm;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,a=(c,u)=>{if(t===void 0){const h=fs(e,new Set);if(h===bo)return e._zod.parse=i,e._zod.run===a&&(e._zod.run=i),i(c,u);h===_o||r?t=!0:r=!0}const l=c.value;if(!tl(l))return i(c,u);let p=u[Ci];p||(p={buckets:new WeakMap,backEdges:void 0},u[Ci]=p);let f;o===u?f=s:(f=Wm(p,e),o=u,s=f);const m=f.get(l);if(m)return c.value=m.value,m.issues?m.issues.length&&c.issues.push(...bi(m.issues)):(c.memo=!0,p.backEdges??(p.backEdges=new WeakSet),p.backEdges.add(m.value)),c;ts=f;const d=rs.length,g=i(c,u);ts=void 0;const y=rs.length>d?rs.pop():void 0;return g instanceof Promise?g.then(h=>(y&&(y.issues=h.issues.length?bi(h.issues):qc),h)):(y&&(y.issues=g.issues.length?bi(g.issues):qc),g)};e._zod.parse=a,e._zod.run===i&&(e._zod.run=a)})}};function Hm(){return Km}function Ym(e,n){const t=e[Ci]?.backEdges;return t!==void 0&&tl(n)&&t.has(n)}const Xm=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),a=xp(s.input),c=o(a,s.input);return`Invalid input: expected ${i}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Tu(s.values[0])}`:`Invalid option: expected one of ${xc(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",a=n(s.origin);return a?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${a.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",a=n(s.origin);return a?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${a.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${xc(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(a=>`'${a}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function Qm(){return{localeError:Xm()}}var Uc;class eh{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function nh(){return new eh}(Uc=globalThis).__zod_globalRegistry??(Uc.__zod_globalRegistry=nh());const yo=globalThis.__zod_globalRegistry;function ol(e){return e.checks&&(e.checks=[...e.checks]),e}function th(e,n){return new e(ol({type:"string",...re(n)}))}function rh(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...re(n)})}function oh(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...re(n)})}function sh(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...re(n)})}function ih(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...re(n)})}function ah(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...re(n)})}function ch(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...re(n)})}function uh(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...re(n)})}function lh(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...re(n)})}function fh(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...re(n)})}function ph(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...re(n)})}function dh(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...re(n)})}function mh(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...re(n)})}function hh(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...re(n)})}function gh(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...re(n)})}function bh(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...re(n)})}function yh(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...re(n)})}function vh(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...re(n)})}function wh(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...re(n)})}function kh(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...re(n)})}function xh(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...re(n)})}function _h(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...re(n)})}function Mh(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...re(n)})}function zh(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...re(n)})}function Sh(e,n){return new e({type:"string",format:"date",check:"string_format",...re(n)})}function Ph(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...re(n)})}function Oh(e,n){return new e({type:"string",format:"duration",check:"string_format",...re(n)})}function Ih(e,n){return new e(ol({type:"number",checks:[],...re(n)}))}function Eh(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...re(n)})}function Nh(e,n){return new e({type:"boolean",...re(n)})}function $h(e){return new e({type:"unknown"})}function jh(e,n){return new e({type:"never",...re(n)})}function Gc(e,n){return new qu({check:"less_than",...re(n),value:e,inclusive:!1})}function yi(e,n){return new qu({check:"less_than",...re(n),value:e,inclusive:!0})}function Bc(e,n){return new Uu({check:"greater_than",...re(n),value:e,inclusive:!1})}function vi(e,n){return new Uu({check:"greater_than",...re(n),value:e,inclusive:!0})}function Jc(e,n){return new Pd({check:"multiple_of",...re(n),value:e})}function sl(e,n){return new Id({check:"max_length",...re(n),maximum:e})}function _s(e,n){return new Ed({check:"min_length",...re(n),minimum:e})}function il(e,n){return new Nd({check:"length_equals",...re(n),length:e})}function Th(e,n){return new $d({check:"string_format",format:"regex",...re(n),pattern:e})}function Ah(e){return new jd({check:"string_format",format:"lowercase",...re(e)})}function Fh(e){return new Td({check:"string_format",format:"uppercase",...re(e)})}function Ch(e,n){return new Ad({check:"string_format",format:"includes",...re(n),includes:e})}function Zh(e,n){return new Fd({check:"string_format",format:"starts_with",...re(n),prefix:e})}function Rh(e,n){return new Cd({check:"string_format",format:"ends_with",...re(n),suffix:e})}function so(e){return new Zd({check:"overwrite",tx:e})}function Lh(e){return so(n=>n.normalize(e))}function Dh(){return so(e=>e.trim())}function qh(){return so(e=>e.toLowerCase())}function Uh(){return so(e=>e.toUpperCase())}function Gh(){return so(e=>up(e))}function Bh(e,n,t){return new e({type:"array",element:n,...re(t)})}function Jh(e,n,t){return new e({type:"custom",check:"custom",fn:n,...re(t)})}function Vh(e,n){const t=Wh(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(Eo(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(Eo(s))}},e(r.value,r)),n);return t}function Wh(e,n){const t=new Tn({check:"custom",...re(n)});return t._zod.check=e,t}function Mo(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&ar(e,r,t[r]);return e}function al(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??yo,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function or(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function yn(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const a=e._zod.toJSONSchema?.();if(a)i.schema=a;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const f=i.schema,m=n.processors[o.type];if(!m)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);m(e,n,f,l)}const p=e._zod.parent;p&&(i.ref||(i.ref=p),yn(p,n,l),n.seen.get(p).isParent=!0)}const c=n.metadataRegistry.get(e);return c&&Mo(i.schema,c),n.io==="input"&&En(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function Vc(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function cl(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const a=e.metadataRegistry.get(i[0])?.id;if(a){const c=r.get(a);if(c&&c!==i[0])throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(a,i[0])}}const o=i=>{const a=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const p=e.external.registry.get(i[0])?.id,f=e.external.uri??(d=>d);if(p)return{ref:f(p)};const m=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=m,{defId:m,ref:`${f("__shared")}#/${a}/${Vc(m)}`}}const c="#",u=`${c}/${a}/`;if(i[1]===t&&!i[1].schema.id)return{ref:c};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+Vc(l)}},s=i=>{if(i[1].schema.$ref)return;const a=i[1],{ref:c,defId:u}=o(i);a.def={...a.schema},u&&(a.defId=u);const l=a.schema;for(const p in l)delete l[p];l.$ref=c};if(e.cycles==="throw")for(const i of e.seen.entries()){const a=i[1];if(a.cycle)throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const a=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(a.cycle){s(i);continue}a.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function ul(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;ul(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const ll=new Set(["type","properties","required","additionalProperties"]),Wc=["oneOf","anyOf"];function Kc(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function Zi(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!ll.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const a=[];for(const u of n){const l=u.properties?.[i]??Kc(u);l!=null&&(a.some(p=>JSON.stringify(p)===JSON.stringify(l))||a.push(l))}const c=a.length===1?a[0]:Zi(a)??{allOf:a};ar(t,i,c)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const a=Kc(i);a&&!s.some(c=>JSON.stringify(c)===JSON.stringify(a))&&s.push(a)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function Kh(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of ll)if(o in e)return;const t=n.filter(o=>Wc.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=Zi(n);else{const o=t[0],s=Wc.find(c=>Array.isArray(o[c]));if(Object.keys(o).length!==1)return;const i=n.filter(c=>c!==o),a=o[s].map(c=>Zi([...i,c]));if(a.some(c=>!c))return;r={[s]:a}}r&&(delete e.allOf,Mo(e,r))}function fl(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=a=>{const c=e.seen.get(a);if(c.ref===null)return;const u=c.def??c.schema,l={...u},p=c.ref;if(c.ref=null,p){r(p);const m=e.seen.get(p),d=m.schema;if(d.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(d)):Mo(u,d),Mo(u,l),a._zod.parent===p)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(d.$ref&&m.def)for(const y in u)y==="$ref"||y==="allOf"||y in m.def&&JSON.stringify(u[y])===JSON.stringify(m.def[y])&&delete u[y]}const f=a._zod.parent;if(f&&f!==p){r(f);const m=e.seen.get(f);if(m?.schema.$ref&&(u.$ref=m.schema.$ref,m.def))for(const d in u)d==="$ref"||d==="allOf"||d in m.def&&JSON.stringify(u[d])===JSON.stringify(m.def[d])&&delete u[d]}e.override({zodSchema:a,jsonSchema:u,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const a of[...e.seen.entries()].reverse())r(a[0]);if(e.target!=="openapi-3.0")for(const a of e.seen.entries())ul(a[1].def??a[1].schema);for(const a of e.deferred)a();if(e.intersections.length){const a=new Map;for(const c of e.seen.values())for(const u of[c.schema,c.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const p=a.get(l);p?p.push(u):a.set(l,[u])}for(const c of e.intersections)for(const u of a.get(c)??[])Kh(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const a=e.external.registry.get(n)?.id;if(!a)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(a)}Mo(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const a of e.seen.entries()){const c=a[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,ar(i,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const a=JSON.parse(JSON.stringify(o));return Object.defineProperty(a,"~standard",{value:{...n["~standard"],jsonSchema:{input:Ms(n,"input",e.processors),output:Ms(n,"output",e.processors)}},enumerable:!1,writable:!1}),a}catch{throw new Error("Error converting schema to JSON.")}}function En(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return En(r.element,t);if(r.type==="set")return En(r.valueType,t);if(r.type==="lazy")return En(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return En(r.innerType,t);if(r.type==="intersection")return En(r.left,t)||En(r.right,t);if(r.type==="record"||r.type==="map")return En(r.keyType,t)||En(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:En(r.in,t)||En(r.out,t);if(r.type==="object"){for(const o in r.shape)if(En(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(En(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(En(o,t))return!0;return!!(r.rest&&En(r.rest,t))}return!1}const Hh=(e,n={})=>t=>{const r=al({...t,processors:n});return yn(e,r),cl(r,e),fl(r,e)},Ms=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=al({...o??{},target:s,io:n,processors:t});return yn(e,i),cl(i,e),fl(i,e)},Kr=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},Hr=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},Hc=(e,n)=>{Kr(e,"minimum",n),Hr(e,"maximum",n)},pl=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},dl=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},ml=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},hl=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},Yc=(e,n)=>Kr(e,"minimum",n.minimum),Xc=(e,n)=>Hr(e,"maximum",n.maximum),Qc=e=>(n,t)=>{hl(n,t.format);const[r,o]=e[t.format];Kr(n,"minimum",r),Hr(n,"maximum",o)},Yh={greater_than:(e,n)=>Kr(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>Hr(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>pl(e,n.value),number_format:Qc(Au),bigint_format:Qc(dp),min_length:Yc,max_length:Xc,length_equals:(e,n)=>Hc(e,n.length),min_size:Yc,max_size:Xc,size_equals:(e,n)=>Hc(e,n.size),string_format:(e,n)=>{hl(e,n.format),n.pattern&&dl(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>ml(e,n.mime)};function at(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)Yh[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&Kr(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&Kr(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&Hr(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&Hr(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&pl(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&ml(n,o.mime);for(const s of o.patterns??[])dl(n,s);return n}const Xh={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},Qh=new Map([[Hu,md],[wa,hd]]),e0=e=>Qh.get(e)??e,n0=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:a,patterns:c,contentEncoding:u,laxFormat:l}=at(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),a&&(o.format=Xh[a]??a,o.format===""&&delete o.format,(a==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),c&&c.size>0){const p=[...c].map(e0);p.length===1?o.pattern=p[0].source:p.length>1&&(o.allOf=[...p.map(f=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:f.source}))])}},t0=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:a,exclusiveMaximum:c,exclusiveMinimum:u,isInt:l}=at(e);o.type=l?"integer":"number";const p=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),f=typeof c=="number"&&c<=(i??Number.POSITIVE_INFINITY),m=n.target==="draft-04"||n.target==="openapi-3.0";if(p?m?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),f?m?(o.maximum=c,o.exclusiveMaximum=!0):o.exclusiveMaximum=c:typeof i=="number"&&(o.maximum=i),a){const d=new Set;for(const h of a)Number.isFinite(h)&&h!==0?d.add(Math.abs(h)):or(e,n,o,r,`A multipleOf divisor of ${h} cannot be represented in JSON Schema`);const[g,...y]=d;g!==void 0&&(o.multipleOf=g),y.length&&(o.allOf=[...o.allOf??[],...y.map(h=>({multipleOf:h}))])}},r0=(e,n,t,r)=>{t.type="boolean"},o0=(e,n,t,r)=>{t.not={}},s0=(e,n,t,r)=>{},i0=(e,n,t,r)=>{const o=e._zod.def,s=$i(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},a0=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(or(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(or(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},c0=(e,n,t,r)=>{or(e,n,t,r,"Custom types cannot be represented in JSON Schema")},u0=(e,n,t,r)=>{or(e,n,t,r,"Transforms cannot be represented in JSON Schema")},l0=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:a}=at(e);typeof i=="number"&&(o.minItems=i),typeof a=="number"&&(o.maxItems=a),o.type="array",o.items=yn(s.element,n,{...r,path:[...r.path,"items"]})};function zs(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?zs(n.out):n.type==="catch"?zs(n.innerType):e._zod.optin}const f0=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&or(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)ar(o.properties,u,yn(i[u],n,{...r,path:[...r.path,"properties",u]}));const c=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?zs(l)===void 0:l._zod.optout===void 0)&&c.push(u)}c.length>0&&(o.required=c),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=yn(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},p0=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((a,c)=>yn(a,n,{...r,path:[...r.path,s?"oneOf":"anyOf",c]}));s?t.oneOf=i:t.anyOf=i},d0=(e,n,t,r)=>{const o=e._zod.def,s=yn(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=yn(o.right,n,{...r,path:[...r.path,"allOf",1]}),a=u=>"allOf"in u&&Object.keys(u).length===1,c=[...a(s)?s.allOf:[s],...a(i)?i.allOf:[i]];t.allOf=c,n.intersections.push(c)},m0=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",a=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",c=s.items.map((g,y)=>yn(g,n,{...r,path:[...r.path,i,y]})),u=s.rest?yn(s.rest,n,{...r,path:[...r.path,a,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const g=s.items[l-1];if(!(n.io==="input"?zs(g)!==void 0:g._zod.optout==="optional"))break;l--}const p=s.items.length,f=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=c,f?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):n.target==="openapi-3.0"?(o.items={anyOf:c},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):(o.items=c,f?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),f&&(o.maxItems=p));const{minimum:m,maximum:d}=at(e);typeof m=="number"&&(o.minItems=m),typeof d=="number"&&(o.maxItems=d)},h0=(e,n,t,r)=>{const o=e._zod.def,s=yn(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},g0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},ka=Symbol();function gl(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(a,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(or(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),ka):JSON.parse(i)}const b0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=gl(o.defaultValue,e,n,t,r);i!==ka&&(t.default=i)},y0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=gl(o.defaultValue,e,n,t,r);i!==ka&&(t._prefault=i)},v0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{or(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},w0=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;yn(i,n,r);const a=n.seen.get(e);a.ref=i},k0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},bl=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},eu=new WeakSet([Object.prototype,Error.prototype]);function os(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const x0=(e,n)=>{Ap.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);eu.has(t)||(eu.add(t),os(t,"format",r=>o=>Zp(r,o)),os(t,"flatten",r=>o=>Cp(r,o)),os(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,ji,2)}),os(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,ji,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Hn=L("ZodError",x0,void 0,{Parent:Error}),_0=ma(Hn),M0=ha(Hn),z0=ga(Hn),S0=ba(Hn),P0=Gp(Hn),O0=Bp(Hn),I0=Jp(Hn),E0=Vp(Hn),N0=Wp(Hn),$0=Kp(Hn),j0=Hp(Hn),T0=Yp(Hn);function A0(){ft.localeError||ur(Qm())}function qs(){ft.memoizer||ur({memoizer:Hm()})}const Xe=L("ZodType",(e,n)=>(A0(),Ke.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(qn(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return cr(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(Ag(e,n))},superRefine(e,n){return this.check(Fg(e,n))},overwrite(e){return this.check(so(e))},optional(){return tu(this)},exactOptional(){return xg(this)},nullable(){return ru(this)},nullish(){return tu(ru(this))},nonoptional(e){return Og(this,e)},array(){return Ur(this)},or(e){return dg([this,e])},and(e){return bg(this,e)},transform(e){return ou(this,kg(e))},default(e){return zg(this,e)},prefault(e){return Pg(this,e)},catch(e){return Eg(this,e)},pipe(e){return ou(this,e)},readonly(){return jg(this)},describe(e){const n=this.clone();return yo.add(n,{description:e}),n},meta(...e){if(e.length===0)return yo.get(this);const n=this.clone();return yo.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return Cu(this,"~standard",{...Bu(this),jsonSchema:{input:Ms(this,"input"),output:Ms(this,"output")}})},set"~standard"(e){rr(this,"~standard",e)},parse:function e(n,t){return _0(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await M0(this,n,t,{callee:e})},safeParse(e,n){return z0(this,e,n)},async safeParseAsync(e,n){return S0(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){rr(this,"spa",e)},validate(e,n){return Dp(this,e,n)},validateAsync(e,n){return Up(this,e,n)},encode:function e(n,t){return P0(this,n,t,{callee:e})},decode:function e(n,t){return O0(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await I0(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await E0(this,n,t,{callee:e})},safeEncode(e,n){return N0(this,e,n)},safeDecode(e,n){return $0(this,e,n)},async safeEncodeAsync(e,n){return j0(this,e,n)},async safeDecodeAsync(e,n){return T0(this,e,n)},toJSONSchema(e){return Hh(this,{})(e)},get description(){return yo.get(this)?.description},get _def(){return this._zod.def}}),yl=L("_ZodString",(e,n)=>{va.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>n0(e,t,r)},Zu({format:e=>at(e).format??null,minLength:e=>at(e).minimum??null,maxLength:e=>at(e).maximum??null},{regex(...e){return this.check(Th(...e))},includes(...e){return this.check(Ch(...e))},startsWith(...e){return this.check(Zh(...e))},endsWith(...e){return this.check(Rh(...e))},min(...e){return this.check(_s(...e))},max(...e){return this.check(sl(...e))},length(...e){return this.check(il(...e))},nonempty(...e){return this.check(_s(1,...e))},lowercase(e){return this.check(Ah(e))},uppercase(e){return this.check(Fh(e))},trim(){return this.check(Dh())},normalize(...e){return this.check(Lh(...e))},toLowerCase(){return this.check(qh())},toUpperCase(){return this.check(Uh())},slugify(){return this.check(Gh())}})),F0=L("ZodString",(e,n)=>{va.init(e,n),yl.init(e,n)},{email(e){return this.check(rh(D0,e))},url(e){return this.check(uh(U0,e))},jwt(e){return this.check(Mh(og,e))},emoji(e){return this.check(lh(G0,e))},guid(e){return this.check(oh(q0,e))},uuid(e){return this.check(sh(ss,e))},uuidv4(e){return this.check(ih(ss,e))},uuidv6(e){return this.check(ah(ss,e))},uuidv7(e){return this.check(ch(ss,e))},nanoid(e){return this.check(fh(B0,e))},cuid(e){return this.check(ph(J0,e))},cuid2(e){return this.check(dh(V0,e))},ulid(e){return this.check(mh(W0,e))},base64(e){return this.check(kh(ng,e))},base64url(e){return this.check(xh(tg,e))},xid(e){return this.check(hh(K0,e))},ksuid(e){return this.check(gh(H0,e))},ipv4(e){return this.check(bh(Y0,e))},ipv6(e){return this.check(yh(X0,e))},cidrv4(e){return this.check(vh(Q0,e))},cidrv6(e){return this.check(wh(eg,e))},e164(e){return this.check(_h(rg,e))},datetime(e){return this.check(zh(C0,e))},date(e){return this.check(Sh(Z0,e))},time(e){return this.check(Ph(R0,e))},duration(e){return this.check(Oh(L0,e))}});function vl(e){return th(F0,e)}const Qe=L("ZodStringFormat",(e,n)=>{He.init(e,n),yl.init(e,n)}),C0=L("ZodISODateTime",(e,n)=>{om.init(e,n),Qe.init(e,n)}),Z0=L("ZodISODate",(e,n)=>{sm.init(e,n),Qe.init(e,n)}),R0=L("ZodISOTime",(e,n)=>{im.init(e,n),Qe.init(e,n)}),L0=L("ZodISODuration",(e,n)=>{am.init(e,n),Qe.init(e,n)}),D0=L("ZodEmail",(e,n)=>{Gd.init(e,n),Qe.init(e,n)}),q0=L("ZodGUID",(e,n)=>{qd.init(e,n),Qe.init(e,n)}),ss=L("ZodUUID",(e,n)=>{Ud.init(e,n),Qe.init(e,n)}),U0=L("ZodURL",(e,n)=>{Hd.init(e,n),Qe.init(e,n)}),G0=L("ZodEmoji",(e,n)=>{Yd.init(e,n),Qe.init(e,n)}),B0=L("ZodNanoID",(e,n)=>{Xd.init(e,n),Qe.init(e,n)}),J0=L("ZodCUID",(e,n)=>{Qd.init(e,n),Qe.init(e,n)}),V0=L("ZodCUID2",(e,n)=>{em.init(e,n),Qe.init(e,n)}),W0=L("ZodULID",(e,n)=>{nm.init(e,n),Qe.init(e,n)}),K0=L("ZodXID",(e,n)=>{tm.init(e,n),Qe.init(e,n)}),H0=L("ZodKSUID",(e,n)=>{rm.init(e,n),Qe.init(e,n)}),Y0=L("ZodIPv4",(e,n)=>{cm.init(e,n),Qe.init(e,n)}),X0=L("ZodIPv6",(e,n)=>{lm.init(e,n),Qe.init(e,n)}),Q0=L("ZodCIDRv4",(e,n)=>{fm.init(e,n),Qe.init(e,n)}),eg=L("ZodCIDRv6",(e,n)=>{dm.init(e,n),Qe.init(e,n)}),ng=L("ZodBase64",(e,n)=>{mm.init(e,n),Qe.init(e,n)}),tg=L("ZodBase64URL",(e,n)=>{gm.init(e,n),Qe.init(e,n)}),rg=L("ZodE164",(e,n)=>{bm.init(e,n),Qe.init(e,n)}),og=L("ZodJWT",(e,n)=>{vm.init(e,n),Qe.init(e,n)}),wl=L("ZodNumber",(e,n)=>{Yu.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>t0(e,t,r,o),e.isFinite=!0},Zu({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=at(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=at(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=at(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>at(e).format??null},{gt(e,n){return this.check(Bc(e,n))},gte(e,n){return this.check(vi(e,n))},min(e,n){return this.check(vi(e,n))},lt(e,n){return this.check(Gc(e,n))},lte(e,n){return this.check(yi(e,n))},max(e,n){return this.check(yi(e,n))},int(e){return this.check(Ri(e))},safe(e){return this.check(Ri(e))},positive(e){return this.check(Bc(0,e))},nonnegative(e){return this.check(vi(0,e))},negative(e){return this.check(Gc(0,e))},nonpositive(e){return this.check(yi(0,e))},multipleOf(e,n){return this.check(Jc(e,n))},step(e,n){return this.check(Jc(e,n))},finite(){return this}}));function sg(e){return Ih(wl,e)}const ig=L("ZodNumberFormat",(e,n)=>{wm.init(e,n),wl.init(e,n)});function Ri(e){return Eh(ig,e)}const ag=L("ZodBoolean",(e,n)=>{km.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>r0(e,t,r)});function cg(e){return Nh(ag,e)}const ug=L("ZodUnknown",(e,n)=>{xm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>s0()});function nu(){return $h(ug)}const lg=L("ZodNever",(e,n)=>{_m.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>o0(e,t,r)});function kl(e){return jh(lg,e)}const fg=L("ZodArray",(e,n)=>{qs(),Sm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>l0(e,t,r,o),e.element=n.element},{min(e,n){return this.check(_s(e,n))},nonempty(e){return this.check(_s(1,e))},max(e,n){return this.check(sl(e,n))},length(e,n){return this.check(il(e,n))},unwrap(){return this.element}});function Ur(e,n){return Bh(fg,e,n)}const xl=L("ZodObject",(e,n)=>{qs(),Im.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>f0(e,t,r,o),Pp(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return ln(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(qn(this._zod.def,{catchall:e}))},passthrough(){return this.clone(qn(this._zod.def,{catchall:nu()}))},loose(){return this.clone(qn(this._zod.def,{catchall:nu()}))},strict(){return this.clone(qn(this._zod.def,{catchall:kl()}))},strip(){return this.clone(qn(this._zod.def,{catchall:void 0}))},extend(e){return gp(this,e)},safeExtend(e){return bp(this,e)},merge(e){return yp(this,e)},pick(e){return mp(this,e)},omit(e){return hp(this,e)},partial(...e){return _c(xa,this,e[0])},exactPartial(...e){return _c(Ml,this,e[0],"exactPartial")},required(...e){return vp(zl,this,e[0])}});function pg(e,n){const t={type:"object",shape:e??{},...re(n)};return new xl(t)}function Sn(e,n){return new xl({type:"object",shape:e,catchall:kl(),...re(n)})}const _l=L("ZodUnion",(e,n)=>{el.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>p0(e,t,r,o),e.options=n.options});function dg(e,n){return new _l({type:"union",options:e,...re(n)})}const mg=L("ZodDiscriminatedUnion",(e,n)=>{_l.init(e,n),Nm.init(e,n)});function hg(e,n,t){return new mg({type:"union",options:n,discriminator:e,...re(t)})}const gg=L("ZodIntersection",(e,n)=>{$m.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>d0(e,t,r,o)});function bg(e,n){return new gg({type:"intersection",left:e,right:n})}const yg=L("ZodTuple",(e,n)=>{qs(),jm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>m0(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new xa({type:"optional",innerType:n}))})}});function qt(e,n,t){const r=n instanceof Ke,o=r?t:n,s=r?n:null;return new yg({type:"tuple",items:e,rest:s,...re(o)})}const Li=L("ZodEnum",(e,n)=>{Tm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(r,o,s)=>i0(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new Li({...n,checks:[],...re(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new Li({...n,checks:[],...re(o),entries:s})}});function ln(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new Li({type:"enum",entries:t,...re(n)})}const vg=L("ZodLiteral",(e,n)=>{Am.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>a0(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function Pn(e,n){return new vg({type:"literal",values:Array.isArray(e)?e:[e],...re(n)})}const wg=L("ZodTransform",(e,n)=>{qs(),Fm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>u0(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Ru(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(Eo(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(Eo(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function kg(e){return new wg({type:"transform",transform:e})}const xa=L("ZodOptional",(e,n)=>{nl.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>bl(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function tu(e){return new xa({type:"optional",innerType:e})}const Ml=L("ZodExactOptional",(e,n)=>{Cm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>bl(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function xg(e){return new Ml({type:"optional",innerType:e})}const _g=L("ZodNullable",(e,n)=>{Zm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>h0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function ru(e){return new _g({type:"nullable",innerType:e})}const Mg=L("ZodDefault",(e,n)=>{Rm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>b0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function zg(e,n){return new Mg({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():ju(n)}})}const Sg=L("ZodPrefault",(e,n)=>{Lm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>y0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Pg(e,n){return new Sg({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():ju(n)}})}const zl=L("ZodNonOptional",(e,n)=>{Dm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>g0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Og(e,n){return new zl({type:"nonoptional",innerType:e,...re(n)})}const Ig=L("ZodCatch",(e,n)=>{qm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>v0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function Eg(e,n){return new Ig({type:"catch",innerType:e,catchValue:typeof n=="function"?n:Ip(n)})}const Ng=L("ZodPipe",(e,n)=>{Um.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>w0(e,t,r,o),e.in=n.in,e.out=n.out});function ou(e,n){return new Ng({type:"pipe",in:e,out:n})}const $g=L("ZodReadonly",(e,n)=>{Gm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>k0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function jg(e){return new $g({type:"readonly",innerType:e})}const Tg=L("ZodCustom",(e,n)=>{Bm.init(e,n),Xe.init(e,n),e._zod.processJSONSchema=(t,r,o)=>c0(e,t,r,o)});function Ag(e,n={}){return Jh(Tg,e,n)}function Fg(e,n){return Vh(e,n)}const $t={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},st={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.36,.75,.65],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:ze(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:wi("Rock–Paper–Scissors",1),good:wi("Good RPS",.5),bad:wi("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},Di=e=>e==="costlySignaling"?60:20;function wi(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const Sl={rep:"Replicator",entropy:"Regularized Replicator",logit:"Logit",imit:"Imitative Logit",bnn:"BNN",smith:"Smith",projection:"Projection",br:"Best Response",custom:"Custom"},_a={...Sl,may:"Maynard Smith"},Ss={ftrl:"FTRL",prox:"Mirror-Prox",pg:"Projected Gradient"},qi={square:[[0,1,3,2]],simplex:[[0,1,2]],prism:[[0,2,4],[1,3,5],[2,3,5,4],[0,1,5,4],[0,1,3,2]],cube:[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]]};function lt(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>$t[e][2],i=()=>r()?1:e==="cube"?3:2,a=()=>r()?3:t()?6:2**i();function c(h){return h.length===s().length&&h.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||h[0]+h[1]<=1+1e-12)&&(!r()||Math.abs(At(h)-1)<=1e-12)}function u(h){return h.every(b=>b>0&&b<1)&&(!t()||h[0]+h[1]<.9999999)}function l(h){return r()?[h]:t()?[h>>1,h%2]:ze(i()).map(b=>h>>i()-1-b&1)}function p(h){const b=l(h);return r()?ze(3).map(k=>+(h===k)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const f=h=>[1-h,h],m=h=>r()?[h]:t()?[[h[0],h[1],Math.max(0,1-h[0]-h[1])],f(h[2])]:h.map(f),d=h=>r()?h[0]:t()?[h[0][0],h[0][1],h[1][1]]:h.map(b=>b[1]);function g(h){if(r()){const k=Kf(h);return At(k)>0?k:[1/3,1/3,1/3]}const b=h.map(k=>xe(k));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(h,b,k=0){const _=h*(r()?3:2)+b;return i()===3?2*_+k:_}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:a,actions:l,vertex:p,probs:m,flatten:d,validPoint:c,interior:u,safe:g,payoffIndex:y}}const Pl="#155ed0",Cg={field:"#aaaaaa",sink:"#00845f",rest:Pl},Ui={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},Do={trace:["Highlighted orbit","orbit","purple",1.25,100],orbits:["Other orbits","wave","nbBlue",.75,100],field:["Vector field","vector","custom",1,100],start:["Initial points","target","nbBlue",3,95],tracker:["Playback marker","play","purple",5.5,100],ne:["Nash equilibria","marker","nbRed",3.5,100],sink:["Sink equilibria","marker","custom",6,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",13,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",12,100]},Ma=()=>Object.fromEntries(Object.entries(Do).map(([e,n])=>[e,{show:!["start","field","sink"].includes(e),ink:n[2],custom:Cg[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),No={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},Ol={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},za=e=>({...e==="cube"?{theta:75.736,phi:58.522}:{theta:75,phi:30},roll:0,scale:1}),Ps=1,$o="hybrid-preview-1",Sa="matching-pennies-rk4-1",Il="square-replicator-rk4-1",Pa="outside-option-rk4-1",El="prism-replicator-rk4-1",Nl="cube-replicator-rk4-1",$l="simplex-replicator-rk4-1",Oa="regularized-replicator-rk4-1",Ia="imitative-logit-rk4-1",Ea="logit-rk4-1",Us="smith-rk4-1",Gs="bnn-rk4-1",Bs="projection-rk4-1",Js="best-response-events-1",Os="maynard-smith-rk4-1",Na="ftrl-entropy-1",$a="mirror-prox-entropy-1",Vs="projected-gradient-1",jl=[$o,Sa,Il,Pa,El,Nl,$l,Oa,Ia,Ea,Us,Gs,Bs,Js,Os,Na,$a,Vs],Ce=(e,n)=>sg().min(e).max(n),rt=(e,n)=>Ri().min(e).max(n),_n=cg(),gr=vl().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),Dr=e=>ln(Object.keys(e)),Zg=Ce(-999,999),Ut=e=>Ur(Zg).length(e),Tl=gr.refine(e=>e.trim().length>0,"Missing game name"),is={preset:Dr(st).optional(),name:Tl},Zr=Pn(2),ki=Pn(3),vo=hg("kind",[Sn({...is,kind:Pn("square"),dimensions:qt([Zr,Zr]),coordinates:Pn("bottom,right"),payoffs:qt([Ut(4),Ut(4)])}),Sn({...is,kind:Pn("prism"),dimensions:qt([ki,Zr]),coordinates:Pn("top,middle,right"),payoffs:qt([Ut(6),Ut(6)])}),Sn({...is,kind:Pn("cube"),dimensions:qt([Zr,Zr,Zr]),coordinates:Pn("bottom,right,back"),payoffs:qt([Ut(8),Ut(8),Ut(8)]),adjT:Ce(-100,100).optional()}),Sn({...is,kind:Pn("simplex"),dimensions:qt([ki,ki]),coordinates:Pn("top,middle,bottom"),payoffs:qt([Ut(9)])})]).superRefine((e,n)=>{e.preset&&st[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function Gi(e){const{name:n,shape:t,a:r}=st[e];return Al(t,{preset:e,name:n,payoffs:r})}function Rg(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return Al(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function Al(e,n){switch(e){case"square":return vo.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return vo.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return vo.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return vo.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function Yr(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(st[e.preset].a)}function Lg(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0)}function ja(e,n){return n.method==="steps"&&n.rule==="ftrl"?Na:n.method==="steps"&&n.rule==="prox"?$a:n.method==="steps"&&n.rule==="pg"?Vs:n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?Os:$o:n.method==="flow"&&n.flow==="bnn"?Gs:n.method==="flow"&&n.flow==="smith"?Us:n.method==="flow"&&n.flow==="projection"?Bs:n.method==="flow"&&n.flow==="br"?Js:n.method==="flow"&&n.flow==="logit"?Ea:n.method==="flow"&&n.flow==="imit"?Ia:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?Oa:Lg(n)?e.kind==="simplex"?$l:e.kind==="cube"?Nl:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(st.outside.a)?Pa:El:e.preset==="pennies"&&!Yr(e)?Sa:Il:$o}const su=rt(1,9999),iu=Ur(Ce(0,1)).min(2).max(3),Vt=Sn({show:_n,ink:Dr(Ui),custom:vl().regex(/^#[0-9a-f]{6}$/i),alpha:rt(0,100),size:Ce(.25,5),dash:ln(["solid","dashed","dotted"]),marker:ln(["ring","disc","diamond","square"]),scheme:ln(["Flat","Ocean","Solar"])}),mo=Vt.extend({size:Ce(1,13)}),au=Vt.extend({size:Ce(9,20)}),Dg=Sn({trace:Vt.extend({initial:_n}),orbits:Vt,field:Vt,start:mo,tracker:mo,ne:mo,sink:mo.optional(),rest:mo,response:Vt.extend({size:Ce(5,26)}),weight:au,border:Vt,grid:Vt,payoffLabels:au}),Fl=1e3,bt=128,Cl={dynamics:Sn({method:ln(["flow","steps"]),flow:Dr(_a),expr:Ur(gr).min(2).max(3),lambda:Ce(0,100),temp:Ce(.01,100),horizon:Ce(.1,100),resolution:rt(50,Fl),rule:Dr(Ss),step:Ce(1e-4,2),iterations:rt(1,1e3),noise:Ce(0,10),randomSeed:su}),initial:Sn({p:iu,group:ln(["single","sample","grid","interior","random","custom"]),dx:Ce(.025,1),dy:Ce(.025,1),dz:Ce(.025,1),ix:Ce(.025,.49),iy:Ce(.025,.49),number:rt(1,bt),seed:su,starts:Ur(iu).max(bt)}),analysis:Sn({orbits:_n,rest:_n,eqIndex:rt(0,100),precision:rt(2,6)}),view:Sn({view:ln(["phase","history"]),theta:Ce(0,360),phi:Ce(0,360),roll:Ce(0,360).optional(),scale:Ce(.6,1.4),signpost:_n,depthCue:Dr(Ol)}),playback:Sn({time:Ce(0,1e3),speed:Pn([.25,.5,1,2,4,8]),loop:_n,live:_n}),layout:Sn({preview:_n,format:Dr(No),width:Ce(30,500),height:Ce(30,500),locked:_n,padding:rt(0,18),background:ln(["Paper","Ivory","Transparent"]),mono:_n,caption:_n}),text:Sn({points:Ce(8,20),labels:_n,axisLabels:_n.optional(),ticks:_n,heading:gr,axes:Ur(gr).min(2).max(3),xtick:Ce(.05,1),ytick:Ce(.05,1),timeAxis:gr,probAxis:gr}),arrows:Sn({heads:rt(0,6),tip:Ce(3,18),position:Ce(.05,.95),stagger:_n,density:rt(5,23),length:Ce(4,32),normalize:_n,vectorTip:Ce(2,18),origin:ln(["grid","seeds"])}),output:Sn({outputLayout:ln(["view","paper"]),imageType:ln(["PNG","SVG"]),multiplier:Pn([1,2,4]),file:gr,filetype:ln(["PDF","SVG","PNG"]),dpi:Pn([150,300,600,1200]),embed:_n,fps:Pn([24,30,60]),seconds:rt(1,120),movie:ln(["H.264","ProRes 422"]),trail:ln(["Full orbit","Reveal over time"])})},qg=Sn({format:Pn("GameSeer"),version:Pn(Ps),engine:ln(jl),game:vo,...Cl,layers:Dg}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:a,coords:c}=lt(n.kind),u=(f,m)=>i.addIssue({code:"custom",path:f,message:m}),l=c().length;t.expr.length!==l&&u(["dynamics","expr"],"Expected "+l+" field components"),o.axes.length!==l&&u(["text","axes"],"Expected "+l+" axis labels");const p="Expected "+l+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");a(r.p)||u(["initial","p"],p),r.starts.forEach((f,m)=>{a(f)||u(["initial","starts",m],p)}),(r.group==="single"&&r.starts.length||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&u(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&u(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&u(["playback","time"],"Position outside the trajectory or invalid iteration"),e!==$o&&e!==ja(n,t)&&u(["engine"],"The selected solver is incompatible with this game and dynamics.")}),cu=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:we(1-t,14));function Is(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:a}=lt(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!Yr(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(p=>[.5-p,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(p=>cu(n(),p));if(e.group==="sample"&&o()){const p=e.game.preset==="rps"&&!Yr(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return p.flatMap(f=>{const m=[f,(1-f)/2,(1-f)/2];return p.length===3?[m,[m[1],m[0],m[2]],[m[2],m[1],m[0]]]:[m]})}if(["sample","random"].includes(e.group)){const p=ca(e.seed);return ze(e.group==="sample"?8:e.number).map(()=>{const f=s().map(()=>we(.03+.94*p(),4));return(r()||o())&&f[0]+f[1]>1&&(f[0]=we(1-f[0],4),f[1]=we(1-f[1],4)),o()&&(f[2]=we(1-f[0]-f[1],4)||0),cu(n(),f)})}const c=e.group==="interior",u=[],l=p=>{if(o()&&p.length===2&&(p=[...p,we(1-p[0]-p[1],6)||0]),p.length===s().length){i(p)&&(!c||a(p))&&u.push(p);return}const f=p.length,m=c?[e.ix,e.iy,e.dz][f]:[e.dx,e.dy,e.dz][f];for(let d=c?m:0;d<=1-(c?m:0)+1e-7&&u.length<bt;d+=c?m*2:m)l([...p,we(d,5)])};return l([]),u}function Zl(e){return{...za(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:No.column[1],height:No.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:Ma(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"SVG",dpi:150}}function Gr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function Rl(){return{...Ug("jordan"),time:0}}function Ug(e="pennies"){const n=Gi(e),t=$t[n.kind][2],r={game:n,view:"phase",p:st[e].p.slice(),method:"flow",flow:"rep",lambda:.15,temp:1,horizon:Di(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",expr:t.map(()=>""),orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...Zl(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:Gr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=Is(r),r}const Ll=256*1024,Dl=Ma().sink;function ql(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==Ps)throw new Error("Unsupported experiment version. Expected version "+Ps+".");if(!("engine"in e)||!jl.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=qg.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function Gg(e){const n=Object.fromEntries(Object.entries(Cl).map(([r,o])=>[r,Object.fromEntries(Object.keys(o.shape).map(s=>[s,e[s]]))]));e.axisLabels===e.labels&&delete n.text.axisLabels,e.roll===0&&delete n.view.roll;const t=ql({format:"GameSeer",version:Ps,engine:ja(e.game,e),game:e.game,...n,layers:e.styles});return Object.entries(Dl).every(([r,o])=>e.styles.sink[r]===o)&&delete t.layers.sink,t}function Ta(e){return JSON.stringify(Gg(e),null,2)+`
`}function Bi(e){if(new TextEncoder().encode(e).length>Ll)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:a,layout:c,text:u,arrows:l,output:p,layers:f}=ql(n);return{game:t,...r,...o,...s,...i,roll:i.roll??0,...a,...c,...u,axisLabels:u.axisLabels??u.labels,...l,...p,styles:{...f,sink:f.sink??{...Dl}}}}const Ji=e=>we(e*100,1)+"%",De=e=>"var(--"+e+")",Ul=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function qo(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history",s=()=>t()?Ss[e.rule]:_a[e.flow];function i(u){if(e.mono)return De(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const p=e.styles.trace.scheme;return p==="Flat"?i("trace"):De(p==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:De(l.ink)}function a(){const u=t()?Math.round(e.time):e.time;return xe(u/r())}function c(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,p=l*a(),f=Math.floor(p),m=u.track[f],d=u.track[Math.min(f+1,l)];return t()?u.track[Math.round(p)]:m.map((g,y)=>g+(p-f)*(d[y]-g))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:a,atTime:c}}function ps(e,n){if(e.data==="Experiment")return Ta(e);const{discrete:t,end:r}=qo(e),{coords:o}=lt(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const c=n.track,u=[[t()?"iteration":"t",...o()]];return c.forEach((l,p)=>u.push([we(r()*p/(c.length-1),6),...l.map(f=>we(f,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(c,u=!1)=>c.map(l=>({name:Ul(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,a={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((c,u)=>[o()[u],c])),nash:n.ne,nashComponents:s(n.sets),sinkEquilibria:n.sinks.map(({profiles:c,vertices:u,edges:l,faces:p,whole:f})=>({pureProfiles:c.map(m=>m.map(d=>d+1)),span:{wholeDomain:f,vertices:u.map(m=>n.corners[m]),edges:l.map(m=>m.map(d=>n.corners[d])),faces:p.map(m=>m.map(d=>n.corners[d]))}})),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds};return e.data==="Points"?JSON.stringify(a,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const Bg=`{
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
`,Jg=`{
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
`,Vg=`{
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
`,Wg=`{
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
`,Kg=`{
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
`,Hg=`{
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
`,Yg=`{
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
`,Gl=pg({mode:ln(["explore","experiment","figure"]),explore:ln(["Game","Dynamics","Points","Analysis"]),figure:ln(["Layout","Labels","Style","Arrows"]),layer:ln(Object.keys(Do))}),ds={mode:"explore",explore:"Game",figure:"Layout",layer:"trace"},Bl=new URLSearchParams(location.search).get("portrait")??"",jo=new Map([["matching-pennies",Bg],["costly-signaling",Jg],["jordans-matching-pennies",Vg],["good-rps",Wg],["outside-option",Kg],["harmonic-game",Hg],["rock-paper-scissors",Yg]]).get(Bl),Xg=new URL(".",location.href).pathname,Es="gameseer:"+Xg+(jo?"portrait:"+Bl+":":""),Qg=performance.getEntriesByType("navigation")[0],Jl=Qg?.type==="reload";function Vl(e){return jo?Jl?sessionStorage.getItem(Es+e):null:localStorage.getItem(Es+e)}function e1(){try{const e=Vl("experiment");if(e)return Bi(e)}catch{}if(jo)return Bi(jo)}function n1(){try{const e=Gl.parse(JSON.parse(Vl("preferences")??"null"));return Jl?e:{...e,mode:ds.mode,explore:ds.explore}}catch{return ds}}function Wl(e){try{const n=jo?sessionStorage:localStorage;n.setItem(Es+"experiment",Ta(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(Es+"preferences",JSON.stringify(Gl.parse(e)))}catch{}}function Kl(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function t1(e){if(e.size>Ll)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return Bi(t)}const zr=Math.PI/180;function r1(e,n,t=0){const r=e*zr,o=n*zr,s=t*zr,i=Math.sin(r),a=Math.cos(r),c=Math.sin(o),u=Math.cos(o),l=Math.sin(s),p=Math.cos(s),f=[[-c,a*u,i*u],[u,a*c,i*c],[0,-i,a]].map(([b,k,_])=>[p*b-l*k,l*b+p*k,_]),[m,d,g]=f,y=([b,k,_])=>(b-=.5,k-=.5,_-=.5,[m[0]*b+d[0]*k+g[0]*_,m[1]*b+d[1]*k+g[1]*_,m[2]*b+d[2]*k+g[2]*_]),h=f.reduce((b,k,_)=>k[2]>1e-10?b|4>>_:b,0);return{theta:e,phi:n,roll:t,axes:f,project:y,nearest:h}}function o1(e,n,t,r,o){const s=n.length===6,[i,a]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),c=s?2/Math.sqrt(3):Math.SQRT2,u=b=>Math.abs(b)+c*Math.sqrt(Math.max(0,1-b*b)),l=Math.cos(Math.PI/8)+c*Math.sin(Math.PI/8),p=Math.max(c,u(e.axes[2][0])),f=Math.max(l,u(e.axes[2][1])),m=Math.max(1,Math.min(r/p,o/f)),d=Math.max(1,Math.min(r/c,o/l)),g=t[0]-i*m,y=t[1]-a*m;return{map:b=>{const[k,_,x]=e.project(b);return[g+m*k,y+m*_,x]},size:m,maxSize:d,ox:g,oy:y,cam:e,vertices:n,center:t,width:r,height:o}}const Vi=new WeakMap;function Hl(e,n,t){if(e.length<3)return e;const r=Vi.get(e);if(r?.pixels===t)return r.points;const o=Hf(e,n,.5/t);return Vi.set(e,{pixels:t,points:o}),o}function s1(e,n,t){const r=e.filter(u=>u.length>2&&Vi.get(u)?.pixels!==t);if(!r.length)return;let o,s;function i(){typeof requestIdleCallback=="function"?o=requestIdleCallback(a):s=window.setTimeout(a,0)}function a(u){const l=performance.now()+4;for(;r.length&&performance.now()<l&&(!u||u.timeRemaining()>1);)Hl(r.pop(),n,t);r.length&&i()}const c=requestAnimationFrame(i);return()=>{cancelAnimationFrame(c),o!==void 0&&cancelIdleCallback(o),s!==void 0&&clearTimeout(s)}}const Yl=e=>(e%360+360)%360;function i1([e,n,t],r){const o=l=>we(Yl(l/zr),12)%360,s=Math.hypot(t[0],t[1]),i=t[0]*Math.sin(r)-t[1]*Math.cos(r)<0?-1:1,a=s<1e-12?r:Math.atan2(i*t[0],-i*t[1]),c=([l,p])=>Math.cos(a)*l+Math.sin(a)*p,u=Math.atan2(-c(e),c(n));return[o(Math.atan2(i*s,t[2])),o(u),o(a)]}function a1({cam:e,size:n},t=1){return Aa(e,1/(.78*n*t*zr))}function Aa(e,n){let t=e.axes,r=[e.theta,e.phi,e.roll],o=0,s=0;return(i,a)=>{const c=i-o,u=a-s,l=Math.hypot(c,u);if(!l)return r;o=i,s=a;const p=c/l,f=u/l,m=l*n*zr,d=Math.cos(m),g=Math.sin(m);return t=t.map(([y,h,b])=>{const k=p*y+f*h,_=(d-1)*k+g*b;return[y+p*_,h+f*_,d*b-g*k]}),r=i1(t,r[2]*zr),r}}function c1(e,n){const[t,r,o]=e.axes.map(i=>i[2]),s=n?qi.prism:qi.cube;return n?[[s[0],-o,.12],[s[1],o,.12],[s[2],(Math.sqrt(3)*t+r)/2,.095],[s[3],-r,.07],[s[4],(-Math.sqrt(3)*t+r)/2,.055]]:[[s[0],-t,.095],[s[1],t,.095],[s[2],-r,.055],[s[3],r,.055],[s[4],-o,.125],[s[5],o,.125]]}function xi(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Rn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function Xl(e,n,t,r){return e?t===1?e[n]:e[n-1]+t*(e[n]-e[n-1]):(n-1+t)/r}function u1(e,n,t=1,r){const o=[],s=e.length-1;let i=0,a,c=e[0],u=0;for(let l=1;l<=s;l++){const p=e[l-1],f=e[l],m=r?Math.min(t-1,Math.floor(r[l-1]*t)):Math.floor((l-1)*t/s),d=n?Math.max(1,Math.ceil(Math.abs(f[2]-p[2])*n)):1;for(let g=1;g<=d;g++){const y=g===d?f:fn(p,f,g/d),h=Xl(r,l,g/d,s),b=n?Math.round((c[2]+y[2])*n/2):0;(!a||b!==a.z||m!==a.tone)&&(a={z:b,tone:m,offset:i,points:[c],times:[u]},o.push(a)),a.points.push(y),a.times.push(h),i+=Rn(c,y),c=y,u=h}}return o}const un=e=>we(e[0],3)+" "+we(e[1],3);function Ns({points:e,times:n}){let t="M"+un(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+un(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const a=i+s>>1;n[a]<=o?s=a:i=a}return t.slice(0,r[s])+"L"+un(fn(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function l1(e){const n=[],t=[],r=1.25*e;function o(a,c,u=!1,l="solid",p){const f={width:c,reveal:u,dash:l,fractions:p,cuts:[],runs:[],heads:[],length:0};n.push(f);for(let m=1;m<a.length;m++){const d=a[m-1],g=a[m],y=Rn(d,g),h=f.length;f.length+=y,!(y<.002)&&t.push({p:d,q:g,len:y,path:f,start:h,i:m,count:a.length-1,dx:g[0]-d[0],dy:g[1]-d[1],left:Math.min(d[0],g[0]),right:Math.max(d[0],g[0]),top:Math.min(d[1],g[1]),bottom:Math.max(d[1],g[1])})}return f}function s(a,c){return a.dash==="solid"||(a.dash==="dashed"?c%10<=6:c%5<=1)}function i(){t.sort((a,c)=>a.left-c.left);for(let a=0;a<t.length;a++){const c=t[a];for(let u=a+1;u<t.length;u++){const l=t[u];if(l.left>c.right)break;if(l.top>c.bottom||l.bottom<c.top||c.path===l.path&&Math.abs(c.i-l.i)<2)continue;const p=c.dx*l.dy-l.dx*c.dy;if(Math.abs(p)<1e-6)continue;const f=l.p[0]-c.p[0],m=l.p[1]-c.p[1],d=(f*l.dy-m*l.dx)/p,g=(f*c.dy-m*c.dx)/p;if(d<0||d>1||g<0||g>1)continue;const y=c.start+c.len*d,h=l.start+l.len*g;if(c.path===l.path&&Math.abs(y-h)<16*e)continue;const b=c.p[2]+d*(c.q[2]-c.p[2])-l.p[2]-g*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const k=b>0?c:l,_=b>0?l:c,x=b>0?h:y;if(!s(k.path,b>0?y:h))continue;const w=Math.abs(p)/(c.len*l.len),v=Math.min(4*e+r,(r+k.path.width*.5)/Math.max(w,.44))+_.path.width*.45,z=k.path.reveal?Xl(k.path.fractions,k.i,b>0?d:g,k.count):0;_.path.cuts.push({lo:x-v,hi:x+v,time:z})}}for(const a of n){a.cuts.sort((u,l)=>u.lo-l.lo);const c=[];for(const u of a.cuts){const l=c.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):c.push(u)}a.cuts=c}return n}return{add:o,compute:i}}function f1(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,a=0;for(let c=1;c<t.length;c++){const u=t[c-1],l=t[c],p=Rn(u,l),f=i+p;if(!p)continue;let m=i;for(;m<f;){for(;a<n.length&&n[a].hi<=m;)a++;const d=n[a];if(d&&d.lo<=m){s=null,m=Math.min(f,d.hi);continue}const g=Math.min(f,d?d.lo:1/0);if(!s){const h=(m-i)/p;s={offset:m,points:[m===i?u:fn(u,l,h)],times:[r[c-1]+h*(r[c]-r[c-1])]},o.push(s)}const y=(g-i)/p;s.points.push(g===f?l:fn(u,l,y)),s.times.push(r[c-1]+y*(r[c]-r[c-1])),m=g}i=f}return o}function p1(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let a=0;for(let c=0;c<r.length;c++){let u=function(_){const x=y?m.filter(v=>v.time<=_):m,w=i?xe(_,l.times[0],l.times.at(-1)):1;if(!(h===x.length&&k===w)){if(k=w,h!==x.length){h=x.length;const v=f1(l,x);if(b=v.map(Ns),d){for(;g.length<b.length;){const z=p.cloneNode(!1);g.at(-1).after(z),g.push(z)}v.forEach((z,S)=>be(g[S],"stroke-dashoffset",-z.offset))}}d?g.forEach((v,z)=>be(v,"d",b[z]?.(w)||"")):be(p,"d",b.map(v=>v(w)).join(""))}};const{run:l,node:p}=r[c],f=r[c+1]?.run.offset??t.length;for(;a<o.length&&o[a].hi<=l.offset;)a++;const m=[];for(let _=a;_<o.length&&o[_].lo<f;_++)o[_].hi>l.offset&&m.push(o[_]);if(!m.length&&!i){be(p,"d",Ns(l)(1));continue}const d=t.dash!=="solid",g=[p],y=m.some(_=>_.time>0);let h=-1,b=[],k;y||i?n.push(u):u(1)}for(const{node:c,pos:u,time:l}of s){const p=o.filter(m=>m.lo-2<u&&u<m.hi+2),f=m=>be(c,"visibility",m>=l&&!p.some(d=>d.time<=m)?"visible":"hidden");i||p.some(m=>m.time>0)?n.push(f):p.length&&f(1)}}}function Fa(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function a(c){c&&((o.sub!=null||o.sup!=null)&&i(),o.base+=c)}for(const c of t.matchAll(r)){if(a(t.slice(s,c.index)),c[1])a(c[1]);else{const u=c[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=c[3]??c[4]}s=c.index+c[0].length}return a(t.slice(s)),n}function Wi(e,n){for(const{base:t,sub:r,sup:o}of Fa(n))e.append(t),(r||o)&&e.append(K("span","ga-scripts",r?K("sub","",r):null,o?K("sup","",o):null));return e}function d1(e,n,t){const r=Fa(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,a,c)=>i?Ne(e,"tspan",{x:o,y:a*t,"font-size":t*c},i).getComputedTextLength():0;for(const{base:i,sub:a,sup:c}of r)o+=s(i,0,1),o+=Math.max(s(a,.28,.72),s(c,-.42,.72));return o}function uu(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(we(t,4));return[...n,1]}const lu=new WeakMap;function m1({corners:e,edges:n,kind:t},r,o,s){const i=lu.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const a=uu(s?.25:r),c=uu(o),u=a.slice(1,-1),l=[];if(s||t==="square"){for(const f of u)l.push([[f,0],[f,1]]);for(const f of c.slice(1,-1))l.push([[0,f],[1,f]])}else if(t==="simplex")for(let f=0;f<3;f++){const m=e[f],d=e[(f+1)%3],g=e[(f+2)%3];for(const y of u)l.push([fn(d,m,y),fn(g,m,y)])}else for(const[f,m,,d]of n){const g=e[f],y=e[m];if(t==="prism"){if(d!==0||g[2]!==0)continue;for(const h of u){const b=fn(g,y,h);l.push([[g[0],g[1],h],[y[0],y[1],h]],[b,[b[0],b[1],1]])}}else for(let h=0;h<g.length;h++)if(!(h===d||g[h]!==0))for(const b of u){const k=g.slice(),_=y.slice();k[h]=b,_[h]=b,l.push([k,_])}}const p={tx:a,ty:c,lines:l};return lu.set(e,{dx:r,dy:o,history:s,grid:p}),p}function Ql(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function h1(e,n,{panel:t,focus:r,rotating:o,movieMode:s,activeEdit:i,editCaption:a}){const{sq:c,prism:u,sym:l,flat:p,coords:f,validPoint:m}=lt(e.game.kind),{show:d,discrete:g,end:y,history:h,currentRule:b,ink:k,progressAtTime:_,atTime:x}=qo(e);function w(O){return u()?[1-O[0]-.5*O[1],Math.sqrt(3)/2*O[1],O[2]]:O}function v(O){const{project:N}=O;return C=>N(w(C))}function z(O,N,C,X){const W=e.origin==="grid",Q=N?xe(Math.floor(C/13),1,e.density):xe(Math.round(e.density/4),2,6),ue=ze(Q).map(oe=>(oe+.5)/Q);let ce;W?l()?ce=ze(Q).flatMap(oe=>ze(Q-oe).map(ke=>[(oe+1/3)/Q,(ke+1/3)/Q,(Q-oe-ke-2/3)/Q])):N?ce=ue.flatMap(oe=>ue.map(ke=>[oe,ke])):ce=ue.flatMap(oe=>ue.flatMap(ke=>ue.map(nn=>[oe,ke,nn]))).filter(m):ce=[e.p,...n.seeds.filter(oe=>oe.join(",")!==n.at)];const ie=ce.map(oe=>{const ke=n.field(oe),nn=O(oe),Fe=O(oe.map((Se,de)=>Se+.01*ke[de]));return[nn,Fe,Rn(nn,Fe)]}),V=Math.max(1e-8,...ie.map(oe=>oe[2])),ee=X*Math.min(e.length,N&&W?C/Q*.81:45);let le="",ve="";for(const[[oe,ke],[nn,Fe],Se]of ie){if(Se<V*1e-5)continue;const de=ee*(e.normalize?1:Se/V),Be=(nn-oe)/Se,Pe=(Fe-ke)/Se,Me=Math.min(de*.87,e.vectorTip*X),mn=W?.48:0,Cn=oe+(1-mn)*de*Be,fe=ke+(1-mn)*de*Pe,he=Cn-Me*Be,Ee=fe-Me*Pe,Ye=[he+.2*Me*Be,Ee+.2*Me*Pe];le+="M"+un([oe-mn*de*Be,ke-mn*de*Pe])+"L"+un(Ye),ve+="M"+un(Ye)+"L"+un([he+Pe*Me*.2,Ee-Be*Me*.2])+"L"+un([Cn,fe])+"L"+un([he-Pe*Me*.2,Ee+Be*Me*.2])+"Z"}return{shafts:le,heads:ve}}const S=jn.querySelector("svg");function I(O,N,C){const X=!!O&&e.signpost&&t!=="export";if(jn.hidden=!X,!X)return;const W=jn.parentElement.getBoundingClientRect(),Q=W.width<450?4:10,ue=N.left+(N.width-j*J)/2-W.left-Q,ce=W.bottom-3-N.top-(N.height-T*J)/2,ie=fe=>[ue+fe[0]*J,ce-fe[1]*J];let V=W.width<415?82:W.width<530?98:112;for(const[fe,he]of C){const Ee=ie(fe),Ye=ie(he),Zn=(Ee[1]-Ee[0])/(Ye[0]-Ee[0]-Ye[1]+Ee[1]),nt=Math.min(Math.max(...Ee),Math.max(...Ye),Zn>0&&Zn<1?Math.max(...fn(Ee,Ye,Zn)):1/0);V=Math.min(V,nt+2)}for(const fe of Oe.querySelectorAll("[data-pay-label]")){const he=fe.getBoundingClientRect();V=Math.min(V,Math.max(he.left-W.left-Q,W.bottom-he.bottom-3))}const ee=Math.max(62,Math.floor(V)),le=ee/2,ve=le-(ee<80?15:19),oe=[e.game.kind,e.theta,e.phi,e.roll,ee,Q].join(",");if(jn.dataset.view===oe)return;jn.dataset.view=oe,Object.assign(jn.style,{width:ee+"px",height:ee+"px",left:Q+"px"}),be(S,"viewBox","0 0 "+ee+" "+ee),S.replaceChildren();const ke=O.cam.axes,nn=w([0,0,0]),Fe=f().map((fe,he)=>{const Ye=w(ze(3).map(nt=>+(he===nt))).map((nt,Cr)=>nt-nn[Cr]),Zn=ze(3).map(nt=>At(Ye.map((Cr,li)=>Cr*ke[li][nt])));return{name:fe,v:Zn,color:De(["x","y","gold"][he])}}).sort((fe,he)=>fe.v[2]-he.v[2]);sn(jn,"Rotate "+f().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const Se=(fe,he)=>[le+he*fe[0],le+he*fe[1]],de=(fe,he,Ee,Ye,Zn=1,nt="none")=>Ne(S,"line",{x1:fe[0],y1:fe[1],x2:he[0],y2:he[1],stroke:Ee,"stroke-linecap":"round","stroke-width":Ye,opacity:Zn,"stroke-dasharray":nt}),Be=(fe,he,Ee,Ye="none")=>Ne(S,"circle",{cx:fe[0],cy:fe[1],r:he,fill:Ee,stroke:Ye,"stroke-width":1.2}),Pe=[le,le],Me=ze(49).map(fe=>{const he=2*Math.PI*fe/48;return ke[0].map((Ee,Ye)=>Ee*Math.cos(he)+ke[1][Ye]*Math.sin(he))}),mn=Me.map(fe=>Se(fe,ve*.92));Ne(S,"polygon",{points:mn.map(un).join(" "),fill:De("accent"),"fill-opacity":.06});for(const fe of[!1,!0]){let he="";for(let Ee=1;Ee<mn.length;Ee++)Me[Ee][2]+Me[Ee-1][2]>0===fe&&(he+="M"+un(mn[Ee-1])+"L"+un(mn[Ee]));Ne(S,"path",{d:he,fill:"none",stroke:De("axis"),"stroke-width":fe?1.1:.85,opacity:fe?.48:.23})}for(const{v:fe,color:he}of Fe){const Ee=Se(fe,-ve*.91);de(Pe,Ee,he,1.25,.52,"2 3.5"),Rn(Ee,Pe)>8&&Be(Ee,2.1,De("paper"),he)}const Cn=[];for(const{name:fe,v:he,color:Ee}of Fe){const Ye=Math.hypot(he[0],he[1]),Zn=Ye>.001?[he[0]/Ye,he[1]/Ye]:[.74,.68],nt=Se(he,ve),Cr=Math.min(8,ve*Ye*.62);ve*Ye>=7?(de(Pe,Se(Zn,ve*Ye-Cr*.65),Ee,ee<80?1.65:2),Ne(S,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:Ee,transform:"translate("+un(nt)+") rotate("+Math.atan2(Zn[1],Zn[0])*180/Math.PI+") scale("+Cr/8+")"})):Be(Pe,5.6,De("paper"),Ee);const li=Math.max(14,ve*Ye+(ee<80?8:10));let gc=[],bc=1/0;for(const yc of[0,.45,-.45,.85,-.85,1.3,-1.3]){const vc=Math.atan2(Zn[1],Zn[0])+yc,fi=Se([Math.cos(vc),Math.sin(vc)],li),wc=Math.abs(yc)+10*Cn.filter(Qo=>Rn(fi,Qo.p)<14).length+4*Fe.filter(Qo=>Qo.name!==fe&&Rn(fi,Se(Qo.v,ve))<10).length;wc<bc&&(gc=fi,bc=wc)}Cn.push({name:fe,color:Ee,p:gc})}Be(Pe,3.3,De("ink"),De("paper"));for(const{p:fe,name:he,color:Ee}of Cn)Ne(S,"text",{x:fe[0],y:fe[1]+.5,fill:Ee,"font-size":ee<80?13:16,"font-weight":600,"font-style":"italic","font-family":De("serif"),"text-anchor":"middle","dominant-baseline":"central"},he)}const P=Oe.getBoundingClientRect(),E=an(".gs-main").classList.contains("ga-paper-grid")?Ql(e):null,j=E?.W??P.width,T=E?.H??P.height;if(j<40||T<40||!P.width||!P.height)return null;Oe.replaceChildren(),be(Oe,"viewBox","0 0 "+j+" "+T),E?be(Oe,"text-rendering","geometricPrecision"):Oe.removeAttribute("text-rendering"),sn(Oe,e.game.name+" · "+b()+" · "+(h()?"Strategy history":$t[e.game.kind][1]+" phase portrait"));const $=h()||p();$&&(jn.hidden=!0);const Z=E?Math.min(T,j)*e.padding/100:8,F=!E&&(j<398||T<338),A=F?.92:1,R=E?.font??xe(e.points*1.1*A,11,F?14:20),q=De("serif"),J=Math.min(P.width/j,P.height/T),H=e.labels,te=H?e.heading.trim():"",me=e.caption?e.game.name+" · "+b():"",Ae=t!=="export"&&!r;i?us.querySelectorAll("button").forEach(O=>O.remove()):us.replaceChildren();const Ue=H?Math.max(25,R*2.15):Math.max(0,R+4-Z),dt=E&&H?Math.max(Z,R*.7):Z,Ge=dt+Ue+3,zn=Z+6;function Rt(O,N,C,X,W,Q,ue,ce=!1,ie={}){if(i?.dataset.plotKey===C)return;const V=String(C.startsWith("axes.")?e.axes[Number(C.slice(5))]:e[C]).trim(),ee=!V&&C==="heading";if(ee&&!Ae)return;const le=V||W;let ve=0;if(!ee){const ke=ie.italic??(!h()&&C.startsWith("axes.")),nn=xt(0,0,"",Q,ie.fill||De("ink"),"start",{"data-label":C,opacity:ie.opacity??1,"font-weight":C==="heading"?600:ie.weight||400,"font-style":ke?"italic":"normal","xml:space":"preserve"}),Fe=d1(nn,le,Q),Se=Math.min(1,Math.max(12,ue)/Math.max(1,Fe));ve=Fe*Se,ie.anchor==="end"&&(O-=ve/2),ie.anchor==="start"&&(O+=ve/2),ce||(O=xe(O,ve/2+3,j-ve/2-3)),be(nn,"transform","translate("+O+" "+N+")"+(ce?" rotate(-90)":"")+" scale("+Se+" "+Math.max(.82,Se)+") translate("+-Fe/2+" 0)")}if(t==="export")return;O=O*J+(P.width-j*J)/2,N=N*J+(P.height-T*J)/2;const oe=Le(ee?le:"",()=>a(C,X,oe,O,N),"ga-editable"+(ee?" ga-placeholder":""),ee?"edit":"");sn(oe,"Edit "+X.toLowerCase()),oe.dataset.plotKey=C,oe.onpointerdown=ke=>{i&&ke.preventDefault()},oe.style.left=O+"px",oe.style.top=N+"px",ee||(oe.style.width=ve*J+10+"px",oe.style.height=Q*1.3*J+3+"px"),oe.style.transform="translate(-50%,-50%)"+(ce?" rotate(-90deg)":""),us.append(oe)}function xt(O,N,C,X=R,W=De("ink"),Q="middle",ue={}){return Ne(Oe,"text",{x:O,y:N,fill:W,"font-family":q,"font-size":X,"text-anchor":Q,"dominant-baseline":"central",...ue},C)}function ao(O,N,C,X){const W=xt(O,N,me,X,De(te?"quiet":"ink")),Q=W.getComputedTextLength();Q>C&&(be(W,"font-size",Math.max(10,X*C/Q)),W.getComputedTextLength()>C&&(be(W,"textLength",C),be(W,"lengthAdjust","spacingAndGlyphs")));const ue=Math.min(Q,C),ce=xe(O,(j-C+ue)/2,(j+C-ue)/2);return be(W,"x",ce),ce+ue/2}const Lt=l()&&!h(),Nr=(e.axisLabels??H)&&$&&!Lt,Gn=!h()&&d("payoffLabels"),lr=Nr&&e.ticks,Bn=xe(e.styles.payoffLabels.size*A,9,F?15:20),$r=F?Math.min(R,11.5):R,_t=.7*Bn+Math.max(8,lr?.7*$r:0)+2,jr=Gn&&c()?_t+.4*Bn:0,fr=R*1.29,D=(lr?R*1.56:0)+(Nr?R*1.76:0),U=lr?R*(e.ytick.toString().length>4?3.25:2.6)+12:0;let B=Z+U+(Nr?fr*1.33:12),G=j-Z-12,Y=T-zn-D-jr,ae=Ge+7+jr;if(h()&&(ae+=R*2.2,G-=8),c()&&!h()){const O=Math.max(24,Math.min(G-B,Y-ae));B+=(G-B-O)/2,G=B+O,ae+=(Y-ae-O)/2,Y=ae+O}if(Lt){const O=Gn?Bn*1.75:8,N=Math.min(j-2*Z-2*(Gn?Math.max(30,Bn*2.2):11),(T-Ge-zn-2*O-14)*2/Math.sqrt(3));B=(j-N)/2,G=B+N,ae=Ge+(T-Ge-zn-N*Math.sqrt(3)/2)/2,Y=ae+N*Math.sqrt(3)/2}const ge=G-B,ye=Y-ae,dn=$&&!E?(B+G)/2:j/2,xn=2*Math.min(dn,j-dn)-2*Z-12,Xn=dt+Ue/2;if(me&&!te){const O=H?Xn:(Z+Ue)/2,N=ao(dn,O,Math.max(30,j-2*Z-(H?64:12)),R);H&&Rt(N+16,O,"heading","Plot title","",R,30)}else H&&Rt(dn,Xn-(me?R*.46:0),"heading","Plot title","Add title",R*1.3,xn),me&&ao(dn,dt+Ue*.86,Math.max(30,xn),Math.max(11,R*.91));const Ve=O=>[B+O[0]*ge,Y-O[1]*ye];let pe=Lt?O=>Ve([O[1]+O[0]/2,O[0]]):Ve,We=()=>0,en=null;if(!$){const O=Gn?Math.max(108,Bn*9.1):38,N=Gn?Math.max(78,Bn*4.8):45,C=r1(e.theta,e.phi,e.roll),X=[j/2,Ge+(T-Ge-zn)/2];en=o1(C,n.corners.map(w),X,e.scale*(j-2*Z-O),e.scale*(T-Ge-zn-N)),pe=Q=>en.map(w(Q)).slice(0,2);const W=v(C);We=Q=>W(Q)[2]}const An=(O,N)=>{const C=(Y-N)/ye,X=(O-B)/ge-C/2;return[C,X,1-C-X]},vn=s()?n.line:n.portrait,Mt=[];!h()&&d("orbits")&&n.paths.forEach((O,N)=>{O.length>=2&&(n.at!==O[0].join(",")||!d("trace"))&&Mt.push({path:vn(O),index:N})});const Jn=en&&!E&&t!=="export"&&(e.mono||e.styles.orbits.scheme==="Flat")&&Mt.reduce((O,N)=>O+N.path.length,0)>5e3?en.maxSize*J:0,Qn=o&&Jn>0,Fn={W:P.width,H:P.height,zoom:J,left:B,yt:ae,span:ge,rise:ye,planar:$,preview:Qn,cancelPreparation:!o&&Jn>0?s1(Mt.map(O=>O.path),w,Jn):void 0,project:pe,triangle:Lt,fromTriangle:An,cameraFrame:en},mt=[],In=new Set,tc=[],et=!$&&e.depthCue==="gaps"?l1(A):null,pr=!$&&e.depthCue==="shade",Tr=$?[]:c1(en.cam,u()),zt=O=>n.corners[O],co=$?[]:n.corners.map(O=>en.map(w(O))),dr=co.map(O=>O[2]),rc=$?1:Math.max(...dr),oc=$?-1:Math.min(...dr),Vo=O=>xe(.65+.92*(2*O-rc-oc)/(rc-oc)),ni=(O,N,C)=>pr?.25+.75*Vo((dr[O]+dr[N])/2):et&&C<0?.31:1,sc=(O,N,C)=>.5+.5*ni(O,N,C);function ic(O,N){e.background==="Transparent"?O["stroke-opacity"]*=N:O.stroke="color-mix(in srgb,"+O.stroke+" "+Ji(N)+","+De("paper")+")"}const mr=(O,N=e.styles[O].size,C=k(O))=>({fill:"none",stroke:C,"stroke-width":Math.max(.35,N*A),"stroke-opacity":e.styles[O].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[O].dash]||"none"});function ac(O,N,C,X,W){return Ne(Oe,"line",{x1:O[0],y1:O[1],x2:N[0],y2:N[1],...mr(C,X,W)})}function cc(O,N,C,X,W=k(C),Q=Oe){const ue=X*A/5,ce=Math.atan2(N[1]-O[1],N[0]-O[0])*180/Math.PI;return Ne(Q,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+un(N)+") rotate("+ce+") scale("+ue+")",fill:W,opacity:e.styles[C].alpha/100})}function Dt(O,N,C={},X=Oe,W=1){const Q=e.styles[N==="lead"?"start":N],ue=Q.size*A*W,ce=k(N),ie=Ne(X,"g",{transform:"translate("+un(O)+")",opacity:Q.alpha/100,...C});In.size&&["rest","ne","sink","border"].includes(N)&&[...In].some(ee=>Rn(O,pe(n.corners[ee]))<.01)&&tc.push(ie);const V={fill:Q.marker==="ring"?De("paper"):ce,stroke:Q.marker==="ring"?ce:De("paper"),"stroke-width":Math.max(1.25,1.55*A)};return["diamond","square"].includes(Q.marker)?Ne(ie,"rect",{x:-ue*.74,y:-ue*.74,width:ue*1.48,height:ue*1.48,rx:.7,transform:Q.marker==="diamond"?"rotate(45)":"",...V}):Ne(ie,"circle",{r:ue,...V}),ie}const{tx:Uf,ty:Gf,lines:Bf}=m1(n,e.xtick,e.ytick,h()),ti=!h()&&d("sink")&&e.styles.sink.alpha?n.sinks:[],uc=(O,N)=>ti.some(C=>C.edges.some(([X,W])=>X===Math.min(O,N)&&W===Math.max(O,N)));function ri(){for(const O of ti)for(const N of O.faces)Ne(Oe,"polygon",{points:N.map(C=>un(pe(zt(C)))).join(" "),fill:k("sink"),"fill-opacity":(O.whole&&!$?.035:.07)*e.styles.sink.alpha/100,"pointer-events":"none","data-region":"sink","data-sink-face":N.join("-")});if(d("grid"))for(const[O,N]of Bf)ac(pe(O),pe(N),"grid")}if(Lt){const O=n.corners.map(pe);Ne(Oe,"polygon",{points:O.map(N=>N.join(",")).join(" "),fill:"transparent","data-plane":"true"}),ri(),d("border")&&Ne(Oe,"polygon",{points:O.map(N=>N.join(",")).join(" "),...mr("border")})}else if($){if(Ne(Oe,"rect",{x:B,y:ae,width:ge,height:ye,fill:"transparent","data-plane":"true"}),ri(),lr){let O=-1/0;for(const N of Uf){if(Gn&&(N===0||N===1))continue;const C=B+N*ge;N>0&&N<1&&(C-O<R*2.65||G-C<R*2.45)||(O=C,xt(C,Y+jr+R*1.19,""+we(N*(h()?y():1),3),$r,De("quiet")))}O=1/0;for(const N of Gf){if(Gn&&(N===0||N===1))continue;const C=Y-N*ye;N<1&&(O-C<R*1.38||C-ae<R*1.28)||(O=C,xt(B-10,C,""+N,$r,De("quiet"),"end"))}}if(Nr){const O=lr?R*2.64:R*1.1,N=B-U-fr*.48,C=(Y+ae)/2,X=h()?e.probAxis:e.axes[1];Rt((B+G)/2,Y+jr+O,h()?"timeAxis":"axes.0","X-axis label",h()?g()?"Iteration":"Time":"x",fr,ge);const W=h()||Fa(X||"").map(Q=>Q.base).join("").length>1;Rt(N,C,h()?"probAxis":"axes.1","Y-axis label",h()?"Probability":"y",fr,W?ye:fr*1.7,W)}d("border")&&Ne(Oe,"rect",{x:B,y:ae,width:ge,height:ye,...mr("border")})}else{if(pr)for(const[O,N,C]of Tr)N>=-1e-7||Ne(Oe,"polygon",{points:O.map(X=>un(co[X])).join(" "),fill:De(e.mono?"black":"axis"),"fill-opacity":C,"data-depth-face":O.join("-")});ri()}function lc(O,N,C,X){const W=$?0:xi(Tr,O,N),Q=$?[pe(zt(O)),pe(zt(N))]:[co[O],co[N]],ue=mr(X,X==="sink"?Math.max(1.5,.42*e.styles.sink.size):e.styles.border.size);$||(ue["stroke-opacity"]*=(X==="sink"?sc:ni)(O,N,W));const ce=Ne(Oe,"path",ue);X==="sink"?be(ce,"data-sink-edge",O+"-"+N):be(ce,"data-edge",W),et&&ue["stroke-opacity"]?et.add(Q,ue["stroke-width"],!1,e.styles[X].dash).runs.push({node:ce,run:{points:Q,times:[0,1],offset:0}}):be(ce,"d","M"+un(Q[0])+"L"+un(Q[1])),W>0&&(C!==0||!e.rest||!d("rest")||!n.restSets.length)&&(mt.push(ce),In.add(O),In.add(N))}for(const[O,N,C]of n.edges)!$&&d("border")&&lc(O,N,C,"border"),uc(O,N)&&lc(O,N,C,"sink");const Wo=!$&&(pr||d("ne")&&n.sets.length||e.rest&&d("rest")&&n.restSets.length),Ko=Wo?et?12:pr?32:96:0,oi=Qn&&Wo&&!et&&e.styles.orbits.dash==="solid"&&e.styles.orbits.alpha===100&&e.background!=="Transparent"?new Map:null,uo=new Map,lo=[],Ar=Wo?Ne(Oe,"g",{"data-scene":"depth"}):null,si=O=>Wo?(uo.has(O)||uo.set(O,Ne(null,"g",{"data-depth":O})),uo.get(O)):Oe,Ho=O=>[...pe(O),We(O)],Fr=O=>si(Math.round(We(O)*Ko));function Jf(O,N){let C;lo.push(X=>{const W=X>=N;W!==C&&(be(O,"visibility",W?"visible":"hidden"),C=W)})}function Yo(O,N,{color:C=k(N),width:X,arrows:W=!1,fractions:Q,index:ue=-1,dash:ce,rear:ie=!1}={}){if(O.length<2)return;const V=N==="orbits"&&s()&&e.trail==="Reveal over time",ee=W&&!e.mono&&e.styles[N].scheme!=="Flat",le=e.styles[N].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ve=ee?Math.min(20,O.length-1):1,oe=de=>{if(!ee)return C;const Be=de/(ve-1||1)*2,Pe=Math.min(1,Math.floor(Be));return"color-mix(in srgb,"+De(le[Pe])+" "+Ji(1-(Be-Pe))+","+De(le[Pe+1])+")"},ke=et&&e.styles[N].alpha>0?et.add(O,mr(N,X)["stroke-width"],V,e.styles[N].dash,Q):null,nn=N==="orbits"?oi:null;for(const de of u1(O,Ko,ve,Q)){const Be=nn?.get(de.z);if(Be){Be.d+=Ns(de)(1);continue}const Pe=mr(N,X,oe(de.tone));if(pr&&W){const fe=Vo(de.z/Ko);Pe["stroke-width"]*=.76+.41*fe,ic(Pe,.25+.75*fe)}else ie&&ic(Pe,.58);ce&&(Pe["stroke-dasharray"]=ce),Pe["stroke-dasharray"]!=="none"&&Object.assign(Pe,{"stroke-dashoffset":-de.offset});const Me=Ne(si(de.z),"path",{...Pe,"data-curve":N});if(ke){ke.runs.push({run:de,node:Me});continue}const mn=Ns(de);if(!V){nn?nn.set(de.z,{node:Me,d:mn(1)}):be(Me,"d",mn(1));continue}let Cn;lo.push(fe=>{const he=xe(fe,de.times[0],de.times.at(-1));he!==Cn&&(be(Me,"d",mn(he)),Cn=he)})}if(!W||!e.heads)return;const Fe=[0];for(let de=1;de<O.length;de++)Fe.push(Fe[de-1]+Rn(O[de],O[de-1]));const Se=Fe.at(-1);if(!(Se<15))for(let de=0;de<e.heads;de++){const Be=e.stagger&&ue>=0?ue*.381966%1:0,Pe=Se*(de+(e.position+Be)%1)/e.heads,Me=Fe.findIndex(he=>he>=Pe);if(Me<=0)continue;const mn=Qn&&N==="orbits",Cn=mn?fn(O[Me-1],O[Me],(Pe-Fe[Me-1])/(Fe[Me]-Fe[Me-1])):O[Me],fe=cc(O[Me-1],Cn,N,e.tip*(N==="trace"?1.3:1),oe(Math.floor((Q?.[Me-1]??(Me-1)/(O.length-1))*ve)),si(Math.round(Cn[2]*Ko)));pr&&be(fe,"opacity",e.styles[N].alpha/100*(.25+.75*Vo(Cn[2]))),ke?ke.heads.push({node:fe,pos:mn?Pe:Fe[Me],time:V?Q?.[Me]??Me/(O.length-1):0}):V&&Jf(fe,Q?.[Me]??Me/(O.length-1))}}if(h()){const O=n.line(n.track),N=n.fractions?.(O),C=f().map((V,ee)=>e.axes[ee]||V),X=u()?[1,3,2]:[1,2,3],W=V=>De(e.mono?"ink":"player"+X[V]),Q=Math.min(77,(j-2*Z)/C.length);C.forEach((V,ee)=>{const le=j/2+Q*(ee-(C.length-1)/2),ve=ac([le-21,Ge+9],[le-8,Ge+9],"trace",2,W(ee)),oe=e.mono?["none","5 3","1 4"][ee]:null;if(oe&&be(ve,"stroke-dasharray",oe),Rt(le-2,Ge+9,"axes."+ee,f()[ee]+" variable label",V,R*1.15,Q-26,!1,{italic:!0,anchor:"start",fill:W(ee)}),n.active&&d("trace")){const ke=O.map((nn,Fe)=>Ve([N?.[Fe]??Fe/(O.length-1),nn[ee]]));Yo(ke,"trace",{color:W(ee),dash:oe})}});const ue=Ne(Oe,"g",{visibility:n.active&&d("tracker")?"visible":"hidden"});Ne(ue,"line",{x1:0,x2:0,y1:ae,y2:Y,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const ce=C.map((V,ee)=>Ne(ue,"circle",{cx:0,r:e.styles.tracker.size*A,fill:W(ee),stroke:De("paper"),"stroke-width":1.5}));return{...Fn,playMarker:()=>{const V=_();lo.forEach(ee=>ee(V)),be(ue,"transform","translate("+(B+ge*V)+" 0)"),x(n).forEach((ee,le)=>be(ce[le],"cy",Y-ee*ye))}}}if(d("field")&&!n.diagnostic){const{shafts:O,heads:N}=z(pe,$,ge,A);Ne(Oe,"path",{"data-field":"shafts",d:O,...mr("field")}),Ne(Oe,"path",{"data-field":"heads",d:N,fill:k("field"),opacity:e.styles.field.alpha/100}),Ar&&Oe.append(Ar)}for(const{path:O,index:N}of Mt){const C=Qn?Hl(O,w,Jn):O;Yo(C.map(Ho),"orbits",{arrows:!0,index:N,fractions:n.fractions?.(C)})}if(oi)for(const{node:O,d:N}of oi.values())be(O,"d",N);if(d("trace")&&n.track.length>=2){const O=vn(n.track);Yo(O.map(Ho),"trace",{arrows:!0,fractions:n.fractions?.(O)})}const ii=[];function Vf(O,N,C,X){const W=O-j/2,Q=N-Ge-(T-Ge-zn)/2,ue=W<0?-1:1,ce=Q<0?-1:1,ie=Math.abs(W)>Math.abs(Q)*1.3,V=ue*(C/2+7),ee=ce*(X/2+7),le=ce*(X+1),ve=ie?[[V,0],[V,le],[V,-le],[0,ee]]:[[0,ee],[0,ee+le],[V,0],[V,le]];ve.push([0,-ee],[-V,0],[-V,le],[V,-le],[-V,-le]);let oe=[],ke=1/0;for(const[nn,Fe]of ve){const Se=xe(O+nn,C/2+3,j-C/2-3),de=xe(N+Fe,Ge+X/2,T-X/2-3);let Be=Math.hypot(Se-O-nn,de-N-Fe);for(const Pe of ii){const Me=(C+Pe.w)/2-Math.abs(Se-Pe.x),mn=(X+Pe.h)/2-Math.abs(de-Pe.y);Me>.01&&mn>.01&&(Be+=100+Me*mn)}if(co.some(([Pe,Me])=>Math.abs(Se-Pe)<C/2+6&&Math.abs(de-Me)<X/2+6)&&(Be+=80),Be<ke&&(oe=[Se,de],ke=Be),ke===0)break}return oe}function fc(O,N,C,X,W,Q,ue,ce=.88){const ie=xt(O,N,C,X,Q,"middle",{"font-family":Yf+", Gentium, serif","font-weight":kc[W].weight,"font-kerning":"none",[kc[W].attribute]:"",opacity:e.styles[W].alpha/100});let V=ie.getBBox();if(V.width>j*.37&&(be(ie,"font-size",Math.max(9,X*(j*.37)/V.width)),V=ie.getBBox()),W==="payoffLabels"&&!$){const[le,ve]=Vf(O,N,V.width+7,V.height+4);be(ie,"x",le),be(ie,"y",ve),V=ie.getBBox()}else(V.x<5||V.x+V.width>j-5)&&(be(ie,"x",xe(O,V.width/2+5,j-V.width/2-5)),V=ie.getBBox());const ee=Ne(null,"rect",{x:V.x-3.5,y:V.y-1,width:V.width+7,height:V.height+2,rx:3,fill:ue,opacity:ce*e.styles[W].alpha/100});Oe.insertBefore(ee,ie),ii.push({x:V.x+V.width/2,y:V.y+V.height/2,w:V.width+7,h:V.height+4})}const Wf=O=>n.at===O.join(",");d("start")&&n.seeds.forEach(O=>{(!Wf(O)||!d("trace"))&&Dt(pe(O),"start",{},Fr(O))}),d("border")&&n.corners.forEach((O,N)=>{const X=et&&Tr.every(([W,Q])=>!W.includes(N)||Q<-1e-7)?.31:pr?.24+.76*Vo(dr[N]):1;Dt(pe(O),"border",{"data-corner":N,opacity:X*e.styles.border.alpha/100},Fr(O),2.2)});for(const O of ti)for(const N of O.vertices){const C=zt(N);Dt(pe(C),"sink",{"data-sink-vertex":N},Fr(C))}const ai=.9,Xo=new Map;if(d("ne")){for(const O of n.sets)if(!O.area)for(const N of[O.points[0],O.points.at(-1)])Xo.set(N.join(","),N)}function pc(O,N){for(const C of O){if(N==="rest"&&d("ne")&&n.sets.includes(C))continue;if(C.area){if(C.region==="ruled"){const ie=C.points.map(pe),V=ze(ie.length/2-1).map(ee=>{const le=ie[ee],ve=ie[ee+1],oe=ie.at(-ee-2),ke=ie.at(-ee-1);return"M"+((ve[0]-le[0])*(ke[1]-le[1])<(ve[1]-le[1])*(ke[0]-le[0])?[le,ke,oe,ve]:[le,ve,oe,ke]).join("L")+"Z"});Ne(Oe,"path",{d:V.join(""),fill:k(N),opacity:.154*e.styles[N].alpha/100,"pointer-events":"none","data-region":N}),Ne(Oe,"polygon",{points:ie.join(" "),fill:"none",stroke:k(N),"stroke-width":1.5,opacity:.7*e.styles[N].alpha/100,"pointer-events":"none"});continue}const ce=C.region==="prism"||C.region==="cube"?Tr.map(([ie])=>ie.map(zt)):[C.points];for(const ie of ce)Ne(Oe,"polygon",{points:ie.map(V=>pe(V).join(",")).join(" "),fill:k(N),...C.region==="polygon"?{stroke:k(N),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:(C.region==="polygon"?.7:.08)*e.styles[N].alpha/100,"pointer-events":"none","data-region":N});continue}const X=Math.max(2,e.styles[N].size*.69),W=(!$&&C.points.length===2?ze(97).map(ce=>C.at(ce/96)):C.points).map(Ho),Q=(e.styles.ne.size*ai*1.05+X/2)*A+1;for(const ce of Xo.values()){if(ce!==C.points[0]&&ce!==C.points.at(-1)&&!C.contains?.(ce))continue;const ie=Ho(ce);for(let V=1;V<W.length;V++){const ee=W[V-1],le=W[V];mc(ie,ee,le)>Q||(ee[2]=Math.min(ee[2],ie[2]),le[2]=Math.min(le[2],ie[2]))}}const ue=et&&C.edge&&xi(Tr,...C.edge)<0;Yo(W,N,{width:X,rear:ue})}}if(e.rest&&d("rest")&&(pc(n.restSets,"rest"),n.rest.forEach(O=>Dt(pe(O),"rest",{},Fr(O)))),d("ne")){pc(n.sets,"ne");for(const O of Xo.values())Dt(pe(O),"ne",{"data-equilibrium":"endpoint"},Fr(O),ai);n.ne.forEach(O=>Dt(pe(O),"ne",{},Fr(O)))}if(et&&p1(et,lo),Ar)for(const O of[...uo.keys()].sort((N,C)=>N-C))Ar.append(uo.get(O));mt.length&&Oe.append(...mt,...tc);const ci=n.corners.map(O=>pe(O));function ui(O,N){const C=pe(O);ci.push(C);const X=2*(N*A+2);ii.push({x:C[0],y:C[1],w:X,h:X})}if(d("weight")||Gn){if(d("ne")){for(const O of n.ne)ui(O,e.styles.ne.size);for(const O of Xo.values())ui(O,e.styles.ne.size*ai)}d("trace")&&e.styles.trace.initial&&ui(e.p,e.styles.start.size)}const dc=n.edges.map(([O,N])=>[pe(zt(O)),pe(zt(N))]);function mc(O,N,C){const X=[C[0]-N[0],C[1]-N[1]],W=[O[0]-N[0],O[1]-N[1]];return Rn(O,fn(N,C,xe(Ot(X,W)/Math.max(1e-8,Ot(X,X)))))}if(d("response")||d("weight"))for(const[O,{from:N,to:C,strict:X,weight:W}]of n.preferences.entries()){const Q=pe(zt(N)),ue=pe(zt(C)),ce=Rn(Q,ue);if(ce<5)continue;const ie=Math.min(e.styles.response.size,ce*.34/A);if(d("response")&&X){const V=fn(Q,ue,(d("weight")?.36:.5)+ie*A*.43/ce),ee=!l()&&uc(N,C),le=cc(Q,V,"response",ie,k(ee?"sink":"response"));if(be(le,"data-preference",N+"-"+C),ee&&(be(le,"d","M-3.7 0 L-5 1.65 L0 0 L-5 -1.65 Z"),be(le,"data-sink-arrow",N+"-"+C)),!$){const ve=xi(Tr,N,C),oe=ee?sc:ni;be(le,"opacity",e.styles.response.alpha/100*oe(N,C,ve)),Ar&&ve<0&&Oe.insertBefore(le,Ar)}}if(d("weight")){const V=W,ee=xe(e.styles.weight.size*A,11,20),ve=[d("response")&&X?.65:.5,.57,.73,.81,.21,.45,.28].map(Se=>fn(Q,ue,Se)),oe=Se=>Math.min(...ci.map(de=>Rn(Se,de))),ke=ve.filter(Se=>oe(Se)>ee*(1.15+.46*V.length)),Fe=ke.find(Se=>dc.every(([de,Be],Pe)=>O===Pe||mc(Se,de,Be)>ee*.87)&&(!d("response")||!X||Rn(Se,fn(Q,ue,.36))>ie*A*.58+ee*.55))??ke[0]??ve.reduce((Se,de)=>oe(Se)>=oe(de)?Se:de);ci.push(Fe),fc(Fe[0],Fe[1],V,ee,"weight",k("weight"),De("paper"),.86)}}if(Gn){const O=ze(n.corners.length);$||O.sort((N,C)=>dr[C]-dr[N]);for(const N of O){const C=n.corners[N],[X,W]=pe(C),Q=n.payoffLabels[N],ue=c()?_t*(C[1]?-1:1):Lt?_t*(N?1:-1):0;fc(X,$?xe(W+ue,Bn,T-Bn):W,Q,Bn,"payoffLabels",k("payoffLabels"),De("paper"),.84)}}const hc=pe(e.p);$||I(en,P,dc),d("trace")&&e.styles.trace.initial&&n.active&&Dt(hc,"lead",{"data-dot":!0,"data-start":"highlight"});let fo=null;if(d("tracker")&&n.active&&d("trace")){fo=Dt(hc,"tracker",{"data-dot":!0});const O=Ne(null,"circle",{r:e.styles.tracker.size*A*2.1,fill:k("tracker"),opacity:.15});fo.prepend(O)}return{...Fn,playMarker:()=>{const O=_();lo.forEach(N=>N(O)),fo&&(be(fo,"visibility",O===0?"hidden":"visible"),be(fo,"transform","translate("+un(pe(x(n)))+")"))}}}function To(e){const n=e.map(s=>{const[i,a="0"]=String(s).split("e"),[c,u=""]=i.split(".");return{mantissa:BigInt(c+u),power:Number(a)-u.length}}),t=Math.min(...n.map(s=>s.power));return{scaled:n.map(({mantissa:s,power:i})=>s*10n**BigInt(i-t)),exponent:t,value:s=>t?+(s+"e"+t):Number(s)}}function io(e){return To(e).scaled}function Ao(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function On(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function Fo(e,n,t){if(e===0)return On(n,t[2],t[1]);if(n===0)return On(e,t[2],t[0]);if(e+n===1)return On(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const a=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*a?0:i}const _i=[0,1,2];function g1([e,n]){const t=To(e),r=To(n),o=t.exponent>=-15&&t.scaled.every(l=>Math.abs(Number(l))<=Number.MAX_SAFE_INTEGER/4)?10**-t.exponent:1,s=l=>_i.map(p=>_i.map(f=>{const m=t.scaled[2*p+l]-t.scaled[2*f+l];return o===1?t.value(m):Number(m)})),i=s(0),a=s(1),c=_i.map(l=>r.value(r.scaled[2*l+1]-r.scaled[2*l]));return{left:i,right:a,scale:o,g:c,difference:(l,p,f)=>On(f,i[l][p],a[l][p])/o}}function Ws(e,n,t,r){const o=[];function s(u){const l=[],p=[],f=[];for(const m of e(u))f.some(d=>n(d,m))||f.push(m);for(const m of f){if(f.some(h=>h!==m&&n(h,m)))continue;const d=t(m);if(d){l.push(d);continue}const y=o.find(h=>n(h.region,m)&&n(m,h.region))?.group??r(m,u);u&&o.push({region:m,group:y}),p.push(y)}return{points:l,sets:p}}const{points:i,sets:a}=s(!0);let c;return{ne:i,sets:a,supportTies:()=>c??=s(!1)}}const fu=[0,1,"both"];function pu(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),a=s(r);if(i&&a)return[0,1];if(t===r)return;const c=t===0?0:r===0?1:t/(t-r);if(i)return[0,c];if(a)return[c,1];if(n==="both"&&t<0!=r<0)return[c,c]}function b1(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function y1(e,n,t){const r=[];for(const o of fu)for(const s of fu){const i=pu(o,s,e[1],n[1],t),a=pu(s,o,e[0],n[0],t);!i||!a||r.push([i,a])}return r}const Mi=e=>String(Number(e.toPrecision(8)));function v1(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,a=e.map(([u,l],p)=>{const f=p?"y":"x";return u===l?f+" = "+Mi(u):Mi(u)+" ≤ "+f+" ≤ "+Mi(l)}).join(", "),c=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:a,at:c,points:i?[c(0,0),c(1,0),c(1,1),c(0,1)]:[c(0),c(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function w1(e,n){return Ws(t=>y1(e,n,t),b1,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,v1)}const k1=[0,1,"both"],Ki=[0,1,2],x1=[[1,0],[0,1],[0,0]];function ef(e,n,t,r,o=7,s=3){const i=[];for(let a=1;a<8;a++){if(a&~o)continue;const c=Ki.filter(f=>a&1<<f),u=c[0];let l=0,p=1;for(const f of Ki){if(f===u||!(o&1<<f))continue;const m=c.includes(f);if(!m&&!r)continue;const d=e[u][f],g=n[u][f];if(d===0&&g===0)continue;if(d<0&&g<0||m&&d>0&&g>0){l=2;break}if(!m&&d>=0&&g>=0)continue;const y=d===0?0:g===0?1:d/(d-g);(m||d<0)&&(l=Math.max(l,y)),(m||g<0)&&(p=Math.min(p,y))}if(!(l>p))for(const f of k1){if(s!==3&&(f==="both"||!(s&1<<f)))continue;const m=f==="both"?l:Math.max(l,f),d=f==="both"?p:Math.min(p,f);if(m>d)continue;const g=h=>f==="both"?h===0:!r||s!==3||(f===1?h>=0:h<=0),y=[];for(const h of c)if(g(t[h])&&y.push({xy:x1[h],support:1<<h,gain:t[h]}),!(s!==3||!r&&f!=="both"))for(const b of c){if(b<=h||!(t[h]<0&&t[b]>0||t[b]<0&&t[h]>0))continue;const k=t[b]/(t[b]-t[h]);y.push({xy:[h===0?k:0,h===1?k:b===1?1-k:0],support:1<<h|1<<b,gain:0})}y.length&&i.push({vertices:y,lo:m,hi:d,mask:a,accepts:g})}}return i}function _1(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function M1(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:a}=e,c=r.map(w=>w.xy),u=c.length,l=u===3&&o<s,p=u>=3||u===2&&o<s;if(u>=3&&!l){const w=[0,1].map(z=>c.reduce((S,I)=>S+I[z],0)/u),v=([z,S])=>Math.atan2(S-w[1],z-w[0]);c.sort((z,S)=>v(z)-v(S))}const f=(w,v=w,z=v)=>{let S=c[0];u>1&&(S=fn(S,c[1],w)),u>2&&(S=fn(S,u===3?c[2]:fn(c[3],c[2],w),v));const[I,P]=S,E=u===1?w:l?z:v;return[I,i&4?Math.min(1-I,P):1-I,o+(s-o)*E]},m=c.map(w=>[...w,o]),d=c.map(w=>[...w,s]),g=o===s?m:[...m,...l?d:d.reverse()],y=w=>String(Number(w.toPrecision(8))),h=w=>"("+w.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let k;l?k="All strategy profiles":u===1?k="(p, q) = "+h(c[0])+", "+b:u===2&&p?k="(p, q) on "+h(c[0])+" – "+h(c[1])+", "+b:u===2?k=h(g[0])+" – "+h(g[1]):(k="y = "+y(o),t&&n.some(w=>w!==0)&&(k+=o?", Right is optimal":", Left is optimal"));const _=Ki.filter(w=>r.some(v=>v.support&1<<w));let x;return _.length===1?x=[2*_[0],2*_[0]+1]:_.length===2&&o===s&&(o===0||o===1)&&(x=[2*_[0]+o,2*_[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(p?" surface":" segment"),formula:k,at:f,points:g,area:p,region:l?"prism":p?"polygon":void 0,edge:x,contains:([w,v,z])=>o<=z&&z<=s&&w>=0&&v>=0&&w+v<=1&&(w===0||!!(i&1))&&(v===0||!!(i&2))&&(w+v===1||!!(i&4))&&a(Fo(w,v,n))}}function z1(e,n,t){return Ws(r=>ef(e,n,t,r),_1,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>M1(r,t,o))}const ct={n:0n,d:1n},Ks={n:1n,d:1n},Dn=[ct,Ks],Ca={num:[0n,1n],den:[1n,0n]},It=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),Wt=e=>Ao(e.n,e.d),Kn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),Uo=(e,[n,t]=Dn)=>Kn(n,e)<=0&&Kn(e,t)<=0;function nf(e,n){const t=Kn(e[0],n[0])>0?e[0]:n[0],r=Kn(e[1],n[1])<0?e[1]:n[1];if(Kn(t,r)<=0)return[t,r]}const Za=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function tf(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function jt(e,n){const t=tf(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function Hi(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=io([t,1]);return jt((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const rf=([e,n,t,r])=>[e,t,n,r],Ct=([e,n],t)=>e*t.d+n*t.n,Ln=([e,n,t,r],o)=>[Ct([e,n],o),Ct([t,r],o)],S1=([e,n])=>n?jt(-e,n):void 0;function Pt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Dn:void 0;const r=jt(-e,n);if(!t&&e>=0n&&e+n>=0n)return Dn;if(Uo(r))return t?[r,r]:n>0n?[r,Ks]:[ct,r]}function Ra(e){const n=Dn.slice();for(const t of e){const r=S1(t);r&&Uo(r)&&!n.some(o=>!Kn(r,o))&&n.push(r)}return n.sort(Kn)}function Yi([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return It(t?jt(-e,t):jt(-n,r));const o=[e,n,t,r].reduce(tf)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function Nn(e,n){return jt(Ct(e.num,n),Ct(e.den,n))}function du(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=io([r?t+o:t-o,1]),a=Ct(n.den,e[0])>0n===r?1n:-1n,c=Pt([a*(s*n.den[0]-i*n.num[0]),a*(s*n.den[1]-i*n.num[1])],!1);return c&&nf(e,c)}const Xi=(e,n)=>!!Ct(e.den,n)&&Uo(Nn(e,n));function of({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function P1(e,n,t){const r=[0n,0n,0n];function o(s,[i,a],[c,u]){r[0]+=s*i*c,r[1]+=s*(i*u+a*c),r[2]+=s*a*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function mu(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function O1([e,n,t],r){if(!t)return n?[jt(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[jt(-n,2n*t)];let s=mu(o),i=1n;if(s*s!==o){const a=u=>u.toString(2).length,c=64+2*Math.max(...r.flat().map(a))+Math.max(a(t),a(n));i<<=BigInt(c),s=mu(o*i*i)}return[-s,s].map(a=>jt(-n*i+a,2n*t*i))}const ms="xyz",Qi=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(Wt(e));function hu(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+ms[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?Qi({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function I1(e,n,t){const o=ze(97).map(s=>Hi(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,a],den:[c,u]}=s,l={num:[-i,c],den:[a,-u]},p=Nn(s,n),f=Nn(s,t);for(let m=1;m<96;m++)o.push(Nn(l,Hi(p,f,m/96)))}return o.sort(Kn).filter((s,i)=>!i||Kn(s,o[i-1]))}function E1({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],a=i.some(b=>b.some(k=>k.den[1])),c=!!o,u=(b,k)=>b.map(_=>Wt(Nn(_,k))),l=(b,k=b)=>{const _=Hi(n,t,b),x=u(r,_);return o?x.map((w,v)=>r[v]===o[v]?w:w*(1-k)+Wt(Nn(o[v],_))*k):x},p=[Qi(n)+" ≤ "+ms[e]+" ≤ "+Qi(t)],f=[];for(const[b,k]of r.entries()){if(b===e)continue;const _=o?.[b]??k,x=hu(k,e),w=_===k?ms[b]+" = "+x:x+" ≤ "+ms[b]+" ≤ "+hu(_,e);k.num[1]||k.den[1]||_.num[1]||_.den[1]?f.push(w):p.push(w)}const m=a?I1(i.flat(),n,t):[n,t],d=m.map(b=>u(r,b));o&&d.push(...m.reverse().map(b=>u(o,b)));const g=([b,k,_])=>4*b+2*k+_,y=!c&&d[0].every((b,k)=>k===e||(b===0||b===1)&&d.at(-1)[k]===b),h=o&&r.some((b,k)=>b===o[k]&&b.den[1]);return{name:(s?"Nash":"Rest")+(c?" surface":a?" curve":" segment"),formula:p.join(", "),equations:f,area:c,region:c?h?"ruled":"polygon":void 0,at:l,points:d,edge:y?[g(d[0].map((b,k)=>k===e?0:b)),g(d[0].map((b,k)=>k===e?1:b))]:void 0,contains:b=>{if(b[e]<Wt(n)||b[e]>Wt(t))return!1;let k=[n,t];for(let _=0;_<3;_++){if(!(b[_]>=0&&b[_]<=1))return!1;const x=r[_],w=o?.[_]??x;if(!x.num[1]&&!x.den[1]&&!w.num[1]&&!w.den[1]){if(b[_]<Wt(Nn(x,n))||b[_]>Wt(Nn(w,n)))return!1;continue}if(k=du(k,x,b[_],!0),k&&(k=du(k,w,b[_],!1)),!k)return!1}return!0}}}function N1(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:ze(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const Sr=[0,1,2],$s=e=>Sr.filter(n=>n!==e),Xr=(e,n,t)=>n<t?e:rf(e),js=e=>!e.some(Boolean),$1=[0n,0n,0n,0n],ot=([e,n])=>!Kn(e,n);function Hs(e){return{axis:0,range:[e[0],e[0]],lower:e.map(It)}}function br(e,n,t){const r=t.map(It);return r[e]=Ca,{axis:e,range:n,lower:r}}function ea(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function j1(e,n){const t=n[e.axis];return Uo(t,e.range)?e.lower.every((r,o)=>{const s=Kn(Nn(r,t),n[o]);return e.upper?s<=0&&Kn(n[o],Nn(e.upper[o],t))<=0:!s}):!1}function T1(e,n){const[t,r]=n.range,o=ot(n.range)?[t]:[t,r,Za(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(a=>j1(e,i.map(c=>Nn(c,a)))))}function A1(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):$1;for(const o of Dn)for(const s of Dn)for(const i of Dn){const a=[o,s,i];Sr.every(c=>{const[u,l]=$s(c);return Ct(Ln(r(c,a[c]),a[u]),a[l])>=0n})&&t.push(Hs(a))}for(const o of Sr){const[s,i]=$s(o);for(const a of Dn)for(const c of Dn){if(Ct(Ln(e[o],a),c))continue;const u=Ln(Xr(r(s,a),i,o),c),l=Ln(Xr(r(i,c),s,o),a);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const p=Pt(u,!1),f=Pt(l,!1);if(!p||!f)continue;const m=nf(p,f);if(m){const d=[ct,ct,ct];d[s]=a,d[i]=c,t.push(br(o,m,d))}}}for(const o of Sr)for(const s of Dn)t.push(...na(e,o,s,r(o,s),!1));for(const o of F1(e))o.lower.some((i,a)=>(!o.upper||i===o.upper[a])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*sf(e,n){const t=Ra(n.flatMap(of)),r=o=>n.every(s=>Xi(s,o));for(const[o,s]of t.entries())r(s)&&(yield Hs(n.map(i=>Nn(i,s)))),o&&r(Za(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*na(e,n,t,r,o){const[s,i]=$s(n),a=Pt(Ln(Xr(e[i],n,s),t),!0),c=Pt(Ln(Xr(e[s],n,i),t),!0);if(!a||!c)return;const u=[ct,ct,ct];if(u[n]=t,u[s]=a[0],u[i]=c[0],ot(a)&&ot(c)){const h=Ct(Ln(r,u[s]),u[i]);(o?!h:h>=0n)&&(yield Hs(u));return}if(ot(a)||ot(c)){const h=Pt(ot(a)?Ln(r,u[s]):Ln(rf(r),u[i]),o);h&&(yield br(ot(a)?i:s,h,u));return}const[l,p,f,m]=r,d=h=>ea(br(s,h,u),i,It(ct),It(Ks));if(js(r)||!o&&[l,l+p,l+f,l+p+f+m].every(h=>h>=0n)){yield d(Dn);return}const g=Yi(r);if(!g){const h=Pt([l,p],o);if(!h)return;u[s]=h[0],yield ot(h)?br(i,Dn,u):d(h);return}const y=Ra([[l,p],[l+f,p+m]]);if(o){const h=u.map(It);h[s]=Ca,h[i]=g,yield*sf(s,h)}for(const[h,b]of y.entries()){const k=Ln(r,b);if(o?!k.some(Boolean):h===0||h===y.length-1){const z=Pt(k,o);u[s]=b,z&&(yield br(i,z,u))}if(!h||o)continue;const _=[y[h-1],b],x=Pt(Ln(r,Za(..._)),!1);if(!x)continue;const w=z=>!z.n||z.n===z.d?It(z):g,v=br(s,_,u);ot(x)?(v.lower[i]=w(x[0]),yield v):yield ea(v,i,w(x[0]),w(x[1]))}}function*F1(e){const n=Sr.filter(f=>!js(e[f]));if(n.length===1){const f=n[0];for(const m of na(e,f,ct,e[f],!0))yield ot(m.range)?br(f,Dn,m.lower.map(d=>Nn(d,m.range[0]))):ea(m,f,It(ct),It(Ks));return}const t=Sr.find(f=>js(e[f]))??1,[r,o]=$s(t),s=Xr(e[o],t,r),i=Xr(e[r],t,o),a=([f,m,d,g])=>[[f,m],[d,g]];for(const f of Ra([...a(s),...a(i)]))(!Ln(s,f).some(Boolean)||!Ln(i,f).some(Boolean))&&(yield*na(e,t,f,e[t],!0));const c=Yi(s),u=Yi(i);if(!c||!u)return;const l=Sr.map(f=>f===t?Ca:f===r?c:u),p=P1(e[t],c,u);if(!p.some(Boolean))yield*sf(t,l);else for(const f of O1(p,l.flatMap(of)))Uo(f)&&Xi(c,f)&&Xi(u,f)&&(yield Hs(l.map(m=>Nn(m,f))))}function C1(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every(js)?N1():Ws(t=>A1(n,t),T1,t=>ot(t.range)?t.lower.map(r=>Wt(Nn(r,t.range[0]))):void 0,E1)}const Qt=[0,1,2],Z1=Qt.map(e=>Qt.map(n=>BigInt(e===n))),wo=([e,n,t])=>e+n+t,ta=e=>e.map(n=>Ao(n,wo(e)));function gu(e,n,t=7){const r=[];for(let o=1;o<8;o++){if(o&~t)continue;const s=p=>!!(o&1<<p),i=Qt.find(s),a=Qt.filter(p=>t&1<<p).map(p=>({row:Qt.map(f=>e[3*i+f]-e[3*p+f]),tie:s(p)})).filter(({row:p,tie:f})=>(n||f)&&p.some(Boolean)),c=p=>p.every((f,m)=>f===0n||f>0n&&s(m))&&a.every(({row:f,tie:m})=>{const d=f[0]*p[0]+f[1]*p[1]+f[2]*p[2];return m?d===0n:d>=0n}),u=[...Z1,...a.map(p=>p.row)],l=[];for(const[p,[f,m,d]]of u.entries())for(const[g,y,h]of u.slice(0,p)){let b=[m*h-d*y,d*g-f*h,f*y-m*g];wo(b)!==0n&&(wo(b)<0n&&(b=b.map(k=>-k)),c(b)&&(l.some(k=>b.every((_,x)=>_*wo(k)===k[x]*wo(b)))||l.push(b)))}l.length&&r.push({vertices:l,accepts:c})}return r}function R1({vertices:e},n){const t=e.map(ta),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,p=l)=>fn(fn(r,o,l),s,p),contains:l=>l.every(p=>p>=0&&p<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(p=>Number(p.toPrecision(8))).join(", ")+")"),a=l=>fn(r,o,l),c=r.map((l,p)=>Math.abs(l-o[p])),u=c.indexOf(Math.max(...c));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:a,contains:l=>{const p=(l[u]-r[u])/(o[u]-r[u]);return p>=0&&p<=1&&a(p).every((f,m)=>Math.abs(f-l[m])<=1e-14)}}}function L1(e){const{scaled:n,exponent:t}=To(e),r=(s,i,a)=>n[3*s+a]-n[3*i+a],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,restrictedNash:s=>gu(n,!0,s).map(i=>i.vertices.map(ta)),differences:Qt.map(s=>Qt.map(i=>Qt.map(a=>o(r(s,i,a))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,...Ws(s=>gu(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?ta(s[0]):void 0,R1)}}function D1(e,n,t){const{actions:r,slots:o}=lt(e),s=e==="simplex",i=ze(s?9:o()),a=i.map(l=>1<<l);function c(l,p,f){f>=0&&(a[l]|=1<<p),f<=0&&(a[p]|=1<<l)}if(s){const[l]=n;for(let p=0;p<3;p++)for(let f=p+1;f<3;f++)for(let m=0;m<3;m++){const d=l[3*f+m]-l[3*p+m];c(3*p+m,3*f+m,d),c(3*m+p,3*m+f,d)}}else for(const[l,p,f]of t)c(l,p,f);for(const l of i)for(const p of i)a[p]&1<<l&&(a[p]|=a[l]);const u=[];for(const l of new Set(a)){const p=i.filter(h=>l&1<<h);if(p.some(h=>a[h]!==l))continue;const f=p.map(h=>s?[Math.floor(h/3),h%3]:r(h)),m=p.length===i.length,d=s?ze(3).filter(h=>p.includes(4*h)):p,g=[];for(const[h,b]of t)!d.includes(h)||!d.includes(b)||s&&!(p.includes(3*h+b)&&p.includes(3*b+h))||g.push([h,b]);const y=qi[e].filter(h=>s?m:h.every(b=>d.includes(b)));u.push({profiles:f,vertices:d,edges:g,faces:y,whole:m})}return u}function q1({kind:e,payoffs:n}){const t=n.map(I=>I.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:a,slots:c}=lt(e),u=ze(c()).map(i),l=(I,P,E)=>I[2*P]*(1-E)+I[2*P+1]*E;function p(I){const[P,E,j]=I,[T,$]=t;if(s())return[[T[0]*P+T[1]*E+T[2]*j,T[3]*P+T[4]*E+T[5]*j,T[6]*P+T[7]*E+T[8]*j]];if(r())return[[l(T,0,E),l(T,1,E)],[$[0]*(1-P)+$[2]*P,$[1]*(1-P)+$[3]*P]];if(o()){const A=Math.max(0,1-(P+E));return[[l(T,0,j),l(T,1,j),l(T,2,j)],[$[0]*P+$[2]*E+$[4]*A,$[1]*P+$[3]*E+$[5]*A]]}const Z=I.map(()=>[0,0]),F=I.length;for(let A=0;A<2**F;A++){const R=u[A];for(let q=0;q<F;q++){let J=t[q][A];for(let H=0;H<F;H++)q!==H&&(J*=R[H]?I[H]:1-I[H]);Z[q][R[q]]+=J}}return Z}const f=r()||e==="cube"?To(t.flat()):void 0,m=e==="prism"?g1(t):void 0,d=[[],[],[]];function g(I,P,E){if(m)return I?m.g[P>>1]:m.difference(E>>1,P>>1,P%2);const{scaled:j,value:T}=f,$=c()*I,Z=j[$+E]-j[$+P];return d[I].push(Z),T(Z)}const y=e==="simplex"?L1(t[0]):void 0;function h(){const I=[];for(let P=0;P<c();P++)for(let E=P+1;E<c();E++){if(y){I.push([P,E,y.midpoint(P,E),0]);continue}const j=u[P],T=u[E],$=ze(j.length).filter(Z=>j[Z]!==T[Z]);if($.length===1){const Z=$[0];I.push([P,E,g(Z,P,E),Z])}}return I}const b=ze(c()).map(a),k=h(),_=I=>String(we(I,3)||Number(I.toPrecision(3))),x=b.map((I,P)=>s()?_(t[0][4*P]):"("+t.map(E=>_(E[P])).join(", ")+")"),w=k.map(([I,P,E])=>({from:E<0?P:I,to:E<0?I:P,strict:E!==0,weight:_(Math.abs(E))})),v=e==="square"||e==="cube"?t.map((I,P)=>k.filter(([,,,E])=>E===P).map(([,,E])=>E)):[],z=D1(e,t,k),S={matrices:t,payoffs:p,corners:b,edges:k,payoffLabels:x,preferences:w,binaryGains:v,sinks:z};if(e==="square"){const I=v.map(E=>E[0]),P=v.map(E=>E[1]);return{...S,kind:e,low:I,high:P,...w1(I,P)}}if(e==="prism"){const I=m;return{...S,kind:e,gains:I,...z1(I.left,I.right,I.g)}}return e==="cube"?{...S,kind:e,exactGains:()=>d,...C1(d)}:{...S,kind:e,...y}}const Br=e=>Math.log(e)-Math.log1p(-e),wr=7200,af=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function Ze(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function cf(e,n){return(t,r,o,s=0)=>{const i=e(r,s),a=n(t,s),c=e(r+o*a/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),p=n(t+o*c/2,s+o/2),f=e(r+o*p,s+o),m=n(t+o*l,s+o);return[t+o*(i+2*c+2*l+f)/6,r+o*(a+2*u+2*p+m)/6]}}function La(e,n,t,r,o=1/64,s){const[i,a]=s?.mass??[e[0],1-e[0]],c=e.at(-1),u=s?Math.log(i)-Math.log(a):Br(i),l=(_,x)=>s?s.lift(Ze(_),Ze(-_),x):[Ze(_),x],p=On(c,t[0],r[0]),f=s&&i===1?On(a,r[1],t[1]):On(i,t[1],r[1]),m=i===0||a===0||t[0]===0&&r[0]===0,d=c===0||c===1||t[1]===0&&r[1]===0;if((m||p===0)&&(d||f===0))return()=>e;if(m||d||t[0]===r[0]&&t[1]===r[1]){const _=Br(c);return x=>{if(x<=0)return e;const w=Math.min(x,n),v=d?c:Ze(_+w*f);return m?s?s.lift(i,a,v):[i,v]:l(u+w*p,v)}}const g=(c===a||i<1&&i===1-c)&&t[0]===-r[1]&&r[0]===-t[1],y=_=>On(Ze(_),t[0],r[0]),h=_=>g?-y(-_):On(Ze(_),t[1],r[1]),b=af(t,r),k=b>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return uf(e,n,o,b,[u,g?-u:Br(c)],y,h,(_,x)=>l(_,Ze(x)),k)}function uf(e,n,t,r,o,s,i,a,c=!1){const u=cf(s,i),l=s(o[1],0),p=i(o[0],0),f=Math.abs(l)>=Math.abs(p)?m=>(m[0]-o[0])*Math.sign(l):m=>(m[1]-o[1])*Math.sign(p);return Zo(e,n,t,r,o,(m,d,g)=>u(m[0],m[1],d,g),(m,d)=>a(m[0],m[1],d),c?f:void 0)}function Co(e){return(n,t)=>{const r=(c,u)=>n.map((l,p)=>l+u*c[p]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),a=e(r(i,t));return n.map((c,u)=>c+t*(o[u]+2*s[u]+2*i[u]+a[u])/6)}}function Zo(e,n,t,r,o,s,i,a){a&&(t=Math.min(t,1/r));const c=a?1e-13:1e-10;function u(l,p,f){const m=s(l,p,f);if(p*r<=(a?1/256:1/32))return m;const d=p/2,g=s(l,d,f),y=s(g,d,f+d);if(m.every((b,k)=>Math.abs(b-y[k])<=c))return y;const h=u(l,d,f);return u(h,d,f+d)}return Da(e,n,t,o,u,i,a)}function lf(e,n,t){for(;e>t&&n/e<=6400;)e/=2;return e}const ff=Symbol("orbit deadline");let Jr;function U1(e,n){const t=Jr;try{return Jr=e===1/0?void 0:{deadline:performance.now()+e,checks:0},n()}catch(r){if(r!==ff)throw r}finally{Jr=t}}function sr(){if(Jr&&Jr.checks++%8===0&&performance.now()>=Jr.deadline)throw ff}function Da(e,n,t,r,o,s,i){const a=Math.floor(n/t),c=[r];let u;for(let p=0;p<a;p++){if(sr(),c.push(o(c[p],t,p*t)),!i||i(c[p])>=0||i(c[p+1])<0)continue;let f=0,m=t;for(let d=0;d<48;d++){const g=(f+m)/2;i(o(c[p],g,p*t))<0?f=g:m=g}u=p*t+m;break}const l=p=>{if(p<=0)return e;sr();let f=Math.min(p,n);u&&f>u&&(f%=u);const m=Math.floor(f/t),d=f-m*t;return s(d?o(c[m],d,m*t):c[m],f)};return l.period=u,l}function G1([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function B1(e,n,t,r,o){return pt(e,n,s=>La(s,e,t,r),Math.max(18,9*af(t,r)),o)}function pt(e,n,t,r=18,o=!1){const s=r*e>wr,i=Math.ceil(Math.min(wr,r*e)/n),a=n*i,c=new WeakMap;function u(f){const m=t(f),d=Array.from({length:n+1},(g,y)=>m(e*(y/n)));return c.set(d,{at:m}),d}function l(f){const m=c.get(f);return!m||i===1?f:m.line??=Array.from({length:a+1},(d,g)=>g%i===0?f[g/i]:m.at(e*(g/a)))}function p(f){const m=c.get(f);if(!m)return f;if(m.lap)return m.lap;if(s&&m.at.period){const d=m.at.period,g=Math.min(wr,Math.ceil(r*d));m.lap=Array.from({length:g+1},(y,h)=>m.at(d*(h/g)))}else{const d=o?G1(f[0]):1/0,g=l(f);m.lap=d<e?[...g.slice(0,Math.ceil(d*a/e)),m.at(d)]:g}return m.lap}return{drawingLimited:s,drawingLimitedFor(f,m){if(!s||f.every(g=>g===f[0]))return!1;const d=!m&&c.get(f)?.at.period;return d?r*d>wr:r*e>a},sample:u,line:l,portrait:p,position:(f,m)=>c.get(f)?.at(m)??f[0]}}function zi(e,n,t){return On(n,On(t,e[0],e[1]),On(t,e[2],e[3]))}const pf=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function Ys(e){const n=e.exactGains();return pf.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(a=>a?a>0?r:2n-r:o),i=n.map(([a,c,u,l],p)=>{const[f,m]=s.filter((d,g)=>g!==p);return BigInt(t[p])*((2n-f)*((2n-m)*a+m*c)+f*((2n-m)*u+m*l))});if(i.some((a,c)=>t[c]&&a!==i[t.indexOf(1)]))return!1}return!0})}function Ro(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function df(e,n){const t=Ro(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function J1(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(d,g,y)=>[zi(t,g,y),zi(r,d,y),zi(o,d,g)],a=([d,g,y])=>i(d,g,y);function c(d,g){if(d.every((h,b)=>h===0||h===1||g[b]===0))return!0;if(d.some((h,b)=>h!==0&&h!==1&&Math.abs(g[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(h=>h.every((b,k)=>b===d[k]))||y.sets.some(h=>h.contains?.(d))}function u(d){const g=a(d);return c(d,g)?[0,0,0]:d.map((y,h)=>y===0||y===1?0:y*(1-y)*g[h])}function l(d,g,y,h){const[b,k]=[0,1,2].filter(v=>v!==g);function _(v){const z=[v,v,v];z[g]=d[g];const S=a(z);return[S[b],S[k]]}const x=La([d[b],d[k]],y,_(0),_(1),h),w=v=>{if(v<=0)return d;const z=d.slice();return[z[b],z[k]]=x(v),z};return w.period=x.period,w}const p=d=>d.map(Ze);let f;function m(d,g,y=1/128){const h=a(d);if(c(d,h))return()=>d;const b=d.findIndex((v,z)=>v===0||v===1||n[z].every(S=>S===0));if(b>=0)return l(d,b,g,y);const k=d.map(Br);if(n.every(v=>v.every(z=>z===v[0])))return v=>v<=0?d:k.map((z,S)=>Ze(z+Math.min(v,g)*h[S]));const _=df(f??=Ys(e),d),x=(v,z,S)=>_(i(Ze(v),Ze(z),Ze(S)));function w(v,z){const S=v[0],I=v[1],P=v[2],E=z/2,j=x(S,I,P),T=x(S+E*j[0],I+E*j[1],P+E*j[2]),$=x(S+E*T[0],I+E*T[1],P+E*T[2]),Z=x(S+z*$[0],I+z*$[1],P+z*$[2]),F=[0,0,0];for(let A=0;A<3;A++)F[A]=v[A]+z*(j[A]+2*T[A]+2*$[A]+Z[A])/6;return F}return Zo(d,g,y,s,_(k),w,p)}return{differences:a,field:u,solve:m,speed:s}}function V1(e,n,t){const{field:r,solve:o,speed:s}=J1(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}const qa=[0,1,2],ho=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function mf({delta:e},n){const t=io(n);for(const r of qa){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function Si([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function W1({delta:e}){const n=qa.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function K1(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&W1(e);function o(u){const l=u.indexOf(Math.max(...u));let p=!1;for(const m of qa){if(!u[m]||m===l)continue;const d=n[m][l],g=ho(d,u);if(g!==0){if(Math.abs(g)>8*Number.EPSILON*ho(d.map(Math.abs),u))return!1;p=!0}}if(!p)return!0;const f=e.supportTies();return f.points.some(m=>m.every((d,g)=>d===u[g]))||f.sets.some(m=>m.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(d,g)=>u[d]*u[g]*ho(n[d][g],u),p=l(0,1),f=l(0,2),m=l(1,2);return[u[0]?p+f:0,u[1]?m-p:0,u[2]?-f-m:0]}const i=u=>{const l=Si(u);return[ho(n[0][2],l),ho(n[1][2],l)]},a=Co(i);function c(u,l,p=1/128){if(o(u))return()=>u;const f=mf(e,u);if(f){let g=function([P]){const E=[0,0,0],j=Ze(P);return E[y]=_*j,E[h]=x*j,E[b]=Ze(-P),E};const{i:y,j:h,k:b,mass:k,a:_,b:x}=f,w=n[u[y]?y:h][b],v=_*w[y]+x*w[h],z=w[b],S=Math.log(k)-Math.log(u[b]);if(z===v)return P=>P<=0?u:g([S+Math.min(P,l)*z]);const I=Co(([P])=>[v*Ze(P)+z*Ze(-P)]);return Zo(u,l,p,Math.max(Math.abs(v),Math.abs(z)),[S],I,g)}const m=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(g=>g.every(y=>y===g[0])))return g=>g<=0?u:Si(m.map((y,h)=>y+Math.min(g,l)*n[h][2][0]));let d;if(r){const g=i(m),y=Math.abs(g[0])>Math.abs(g[1])?0:1;d=h=>(h[y]-m[y])*Math.sign(g[y])}return Zo(u,l,p,t,m,a,Si,d)}return{field:s,solve:c,speed:t}}function H1(e,n,t){const{field:r,solve:o,speed:s}=K1(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}const bu=e=>[1-e,e];function cn(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],bu(n[2])]:n.map(bu)}const Ir=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]);function Qr(e,n,t,r){return(!t||e+n>1)&&(e<n?n=1-e:e=1-n),[e,n,r]}function ra(e,n){return e.kind==="prism"?Qr(n[0][0],n[0][1],n[0][2],n[1][1]):Ir(e,n)}const go=(e,n,t)=>e[0]*n+e[1]*t,yu=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function hf(e,{player:n,action:t,base:r},o=1){const s=f=>o===1?f:f.map(m=>m*o);if(e.kind==="simplex"){const f=s(e.differences[t][r]);return m=>yu(m[0],f)}if(e.kind==="prism"){const{difference:f,g:m}=e.gains;if(n===1){const y=s(m);return h=>yu(h[0],y)}const d=o*f(t,r,0),g=o*f(t,r,1);return y=>go(y[1],d,g)}const[i,a,c,u]=s(e.binaryGains[n]);if(e.kind==="square")return f=>go(f[1-n],i,a);const[l,p]=[0,1,2].filter(f=>f!==n);return f=>go(f[l],go(f[p],i,a),go(f[p],c,u))}function Y1([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function X1(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(Y1(e).every(g=>g===0))return()=>e;const a=g=>o+i*Math.exp(-g),c=g=>i*Math.exp(-g)/a(g),u=g=>Math.min(n,g),l=Br(s);if(!o&&!i)return g=>g<=0?e:[1,0,Ze(l-2*u(g))];if(r===0)return g=>{if(g<=0)return e;const y=a(u(g));return[0,o/y,Ze(l-3*Math.log(y))]};if(s===0||s===1)return g=>{if(g<=0)return e;const y=u(g),h=r*Math.exp((2-4*s)*y),b=h+a(y),k=h/b;return Qr(k,o/b,i,s)};const p=cf((g,y)=>2-4*Ze(g)+c(y),(g,y)=>3*c(y)*Ze(-g)-2*Ze(g)),f=Math.floor(n/t),m=new Float64Array(f+1),d=new Float64Array(f+1);m[0]=Math.log(r)-Math.log(o+i),d[0]=l;for(let g=0;g<f;g++)[m[g+1],d[g+1]]=p(m[g],d[g],t,g*t);return g=>{if(g<=0)return e;const y=u(g),h=Math.floor(y/t),b=y-h*t,[k,_]=b?p(m[h],d[h],b,h*t):[m[h],d[h]],x=Ze(k);return Qr(x,Ze(-k)*(o/a(y)),i,Ze(_))}}const Q1=[0,1,2];function eb({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>Math.max(...u.flat())/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function a([u,l,p]){const f=Math.max(0,1-(u+l)),m=u*l*o(0,1,p);return[m+u*f*o(0,2,p),-m+l*f*o(1,2,p),p*(1-p)*Fo(u,l,r)]}function c(u,l,p=1/128){if(a(u).every(F=>F===0))return()=>u;const[f,m,d]=u,g=[f,m,Math.max(0,1-(f+m))],y=Q1.filter(F=>g[F]>0),h=Br(d),b=[];for(const F of y){const A=b.find(([R])=>e[F][R]===0&&n[F][R]===0);A?A.push(F):b.push([F])}if(b.length===1){const F=Fo(f,m,r);return A=>A<=0?u:[f,m,Ze(h+Math.min(A,l)*F)]}if(b.length===2){let F=function(H,te,me){const Ae=[0,0,0];for(const[Ue,dt]of b.entries())for(const Ge of dt)Ae[Ge]=(Ue?te:H)*(g[Ge]/q[Ue]);return Qr(Ae[0],Ae[1],Ae[2],me)};const[[A],[R]]=b,q=b.map(H=>H.reduce((te,me)=>te+g[me],0)),J=b.map((H,te)=>H.reduce((me,Ae)=>me+r[Ae]*(g[Ae]/q[te]),0));return La(u,l,[o(A,R,0),J[1]],[o(A,R,1),J[0]],p,{mass:q,lift:F})}const k=(F,A)=>n[F][A]-e[F][A],[_,x,w]=y.sort(k),v=e[w][_],z=n[w][_],S=z===v?0:k(x,_)/(z-v),I=(e[x][_]-S*v)/t,P=g.map(Math.log);function E(F,A){const R=P[_],q=P[x]+S*F+I*A,J=P[w]+F,H=Math.max(R,q,J),te=Math.exp(R-H),me=Math.exp(q-H),Ae=Math.exp(J-H),Ue=[0,0,0];return Ue[_]=te,Ue[x]=me,Ue[w]=Ae,Ue}const j=(F,A,R)=>{const[q,J,H]=E(F,R),te=q+J+H,me=q/te;return Qr(me,J/te,H,Ze(A))};if(d===0||d===1||r.every(F=>F===0)){const F=o(w,_,d);return A=>{if(A<=0)return u;const R=Math.min(A,l),[q,J]=j(F*R,h,R);return[q,J,d]}}const T=F=>o(w,_,Ze(F)),$=(F,A)=>{const[R,q,J]=E(F,A);return(R*r[0]+q*r[1]+J*r[2])/(R+q+J)},Z=i>8&&I===0&&v<0&&z>0&&r[_]>0&&r[w]<0&&r[_]>=r[x]&&r[x]>=r[w];return uf(u,l,p,i,[0,h],T,$,j,Z)}return{field:a,solve:c,speed:i}}function nb(e,n,t,r){const{field:o,solve:s,speed:i}=eb(e);return{field:o,...pt(n,t,a=>r?X1(a,n):s(a,n),r?18:Math.max(18,9*i))}}const Vn=e=>Math.max(0,...e.map(Math.abs)),Pi=-Math.log(Number.EPSILON);function Ua(e){const n=e.length,t=e.map((r,o)=>[...r,...ze(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const a=t[i][r];t[i]=t[i].map((c,u)=>c-a*t[r][u])}}return t.map(r=>r.slice(n))}function Xs(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:a,action:c})=>t[a][c]),s=e.axes.map(({player:a,action:c})=>{const u=t.slice();return u[a]=t[a].map((l,p)=>+(p===c)),e.gains(u)}),i=r.map((a,c)=>o.map((u,l)=>u*(s[l][c]-a)-(c===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function gf(e,{lo:n,hi:t}){const r=ze(1<<n.length).map(c=>Xs(e,n.map((u,l)=>c&1<<l?t[l]:u))),o=c=>{const u=r.map(c);return[Math.min(...u),Math.max(...u)]},s=n.map((c,u)=>o(l=>l.weights[u])),i=n.map((c,u)=>o(l=>l.gain[u])),a=i.map(([c,u],l)=>s.map(([p,f],m)=>{const[d,g]=o(h=>h.conditional[m][l]),y=l===m?e.lambda:0;return[Math.min(p*(d-u),f*(d-u))-y,Math.max(p*(g-c),f*(g-c))-y]}));return{gains:i,jac:a}}function bf(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function tb(e,n,t){const r=Xs(e,n).jac,o=Ua(r)?.map(p=>p.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(Vn(e.low),Vn(e.high),e.lambda),i=e.rate(n).map(p=>Math.abs(p)+s),a=2*Vn(o.map(p=>Ot(p,i)));if(!n.some((p,f)=>Math.abs(p-t[f])>a))return!1;const c={lo:n.map(p=>p-a),hi:n.map(p=>p+a)},l=bf(gf(e,c).jac,r).map(p=>p.reduce((f,m)=>f+m,0));return o.every(p=>Ot(p,l)<.5)}function vu(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(c=>c===0))return r;const i=Ua(Xs(e,r).jac);if(!i)return;const a=i.map(c=>Ot(c,s));if(r=r.map((c,u)=>c-a[u]),Vn(a)<2e-13*(1+Vn(r))&&Vn(e.rate(r))<=t)return r}}function yf(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(Vn(n),Vn(t),r);function a(f){if(!f.every(Number.isFinite)||Vn(f)>746||Vn(e.rate(f))>i){s=!0;return}const m=e.decode(f);o.some(d=>d.every((g,y)=>Math.abs(g-m[y])<1e-12))||o.push(m)}if(e.constant)return a(n.map(f=>f/r)),{points:o,incomplete:s};const c=n.map(()=>0);if(e.centered){if(a(c),e.axes.length===2&&e.axes[0].player===e.axes[1].player){const m=e.vertices.map(g=>[0,...g]),d=[0,1,2].flatMap(g=>{const y=(g+1)%3;return[m[g][y]-m[g][g],m[y][y]-m[y][g]]});if(d.every(g=>g>0)||d.every(g=>g<0))return{points:o,incomplete:s}}const f=c.length===2&&e.axes[0].player!==e.axes[1].player;if(c.length===1||f){const[m,d]=e.vertices[e.vertices.length-1];if(f?m/r*(d/r)>4:m>2*r){const g=k=>f?d*Math.tanh(k/2)/r:k;let y=0,h=Math.min(746,Math.abs(m)/r);for(let k=0;k<80;k++){const _=(y+h)/2;m*Math.tanh(g(_)/2)>r*_?y=_:h=_}const b=f?[h,g(h)]:[h];a(b),a(b.map(k=>-k))}return{points:o,incomplete:s}}}const u=f=>{const m=f/r;return r>i||Math.abs(m)<=746?m:(s=!0,Math.sign(m)*746)},l=[{lo:n.map(u),hi:t.map(u)}];let p=0;for(;p<l.length&&p<1800;){const{lo:f,hi:m}=l[p++],d=f.map((P,E)=>(P+m[E])/2),g=f.map((P,E)=>(m[E]-P)/2),y=gf(e,{lo:f,hi:m}),h=i/r;for(const[P,[E,j]]of y.gains.entries())f[P]=Math.max(f[P],E/r-h),m[P]=Math.min(m[P],j/r+h);if(f.some((P,E)=>P>m[E]))continue;const b=Xs(e,d),k=Ua(b.jac);if(k){const P=e.rate(d),E=d.map((F,A)=>F-Ot(k[A],P)),j=bf(y.jac,b.jac),T=j.map(F=>Ot(F,g)+i),$=j.map(F=>F.reduce((A,R)=>A+R,0));let Z=!0;for(const[F,A]of k.entries()){const R=A.map(Math.abs),q=Ot(R,T);Ot(R,$)>=.95&&(Z=!1),f[F]=Math.max(f[F],E[F]-q),m[F]=Math.min(m[F],E[F]+q)}if(f.some((F,A)=>F>m[A]))continue;if(Z){const F=vu(e,E,i);if(F&&F.every((A,R)=>A>=f[R]-1e-11&&A<=m[R]+1e-11)){a(F);continue}}}const _=f.map((P,E)=>m[E]-P),x=Math.max(..._);if(x<1e-9&&Vn(g)<1e-9){const P=vu(e,d,i);P&&P.every((E,j)=>E>=f[j]-1e-9&&E<=m[j]+1e-9)&&a(P),s=!0;continue}if(x<Vn(g)){l.push({lo:f,hi:m});continue}const w=_.indexOf(x),z=(x>Pi?[0,-Pi,Pi].find(P=>f[w]<P&&P<m[w]):void 0)??(f[w]+m[w])/2,S=m.slice(),I=f.slice();S[w]=I[w]=z,l.push({lo:f,hi:S},{lo:I,hi:m})}return{points:o,incomplete:s||p<l.length}}function Ga(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function rb(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=io(e.matrices[r]),a=c=>Ga(n.map((u,l)=>l===r?[c]:u)).reduce((u,l)=>u+i[l.reduce((p,f)=>2*p+f,0)],0n);return a(o)===a(s)})}function ob(e,n,t,r){const o=t.flatMap(([h,...b],k)=>b.map(_=>({player:k,action:_,base:h}))),s=o.map(h=>hf(e,h)),i=h=>s.map(b=>b(h)),a=t.map((h,b)=>h.map(k=>ze(n[b]).map(_=>+(k===_)))),c=Ga(a).map(i),u=o.map((h,b)=>Math.min(...c.map(k=>k[b]))),l=o.map((h,b)=>Math.max(...c.map(k=>k[b]))),p=u.every((h,b)=>h===l[b]),f=h=>o.map(({player:b,action:k,base:_})=>Math.log(h[b][k])-Math.log(h[b][_]));function m(h){let b=0;return t.map((k,_)=>{const[x,w]=k;if(k.length===1)return a[_][0];const v=h[b++];if(k.length===2){const T=n[_]===2?[0,0]:[0,0,0];return T[x]=Ze(-v),T[w]=Ze(v),T}const z=h[b++],S=Math.max(0,v,z),I=Math.exp(-S),P=Math.exp(v-S),E=Math.exp(z-S),j=I+P+E;return[I/j,P/j,E/j]})}function d(h){return ra(e,m(h))}function g(h){const b=m(h);return s.map((k,_)=>k(b)-r*h[_])}const y=!p&&rb(e,t,o);return{axes:o,vertices:c,low:u,high:l,constant:p,centered:y,lambda:r,gains:i,encode:f,shares:m,decode:d,rate:g}}function Ba(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),p=r.get(l);if(p)return p;const f=ob(e,t,u,n);return r.set(l,f),f}const s=o(t.map(ze)),i=u=>u.map(l=>ze(l.length).filter(p=>l[p]>0)),a=new Map;function c(u){const l=a.get(u);if(l)return l;const p=yf(u);return p.points=p.points.filter(f=>o(i(cn(e,f)))===u?!0:(p.incomplete=!0,!1)),p.points.length||(p.incomplete=!0),a.set(u,p),p}return{sizes:t,full:s,on:o,support:i,restOn:c}}function sb(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=Ba(e,n),a=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function c(){const d=t.map(y=>ze(2**y-1).map(h=>ze(y).filter(b=>h+1&1<<b))),g=Ga(d).map(y=>i(o(y)));return{rest:g.flatMap(y=>y.points),restIncomplete:g.some(y=>y.incomplete)}}function u(d){const g=cn(e,d),y=o(s(g)),h=y.encode(g),b=y.gains(g).map((v,z)=>v-n*h[z]),k=t.map(v=>Array(v).fill(0));y.axes.forEach(({player:v,action:z},S)=>{k[v][z]=b[S]});const _=k.map((v,z)=>{const S=v.map(()=>0);for(let I=0;I<v.length;I++)for(let P=0;P<I;P++){const E=g[z][I]*g[z][P]*(v[I]-v[P]);S[I]+=E,S[P]-=E}return S}),x=Ir(e,_),w=b.every(v=>v===0)||x.every(v=>Math.abs(v)<=1e-12*a)&&i(y).points.some(v=>v.every((z,S)=>z===d[S]));return{model:y,u:h,fixed:w,velocity:x}}function l(d){const{velocity:g,fixed:y}=u(d);return y?d.map(()=>0):g}let p;function f(d,g){if(e.kind==="cube"&&d.axes.length===3)return df(p??=Ys(e),g);if(d.axes.length===2&&d.axes[0].player!==d.axes[1].player){const y=cn(e,g),[h,b]=d.axes.map(({player:x,action:w})=>y[x][w]),[,k,_]=d.vertices;if((h===1-b||b===1-h)&&k[0]===-k[1]&&_[0]===-_[1])return x=>[x[0],-x[0]]}if(e.kind==="simplex"&&d.axes.length===2){const{delta:y}=e;for(const[h,b,k]of[[0,1,2],[0,2,1],[1,2,0]])if(g[h]===g[b]&&y(h,b,k)===0n&&y(h,b,h)===-y(h,b,b))return _=>(_[b-1]=h===0?0:_[h-1],_)}return y=>y}function m(d,g,y=1/128){const{model:h,u:b,fixed:k}=u(d);if(k)return()=>d;if(h.constant)return x=>{if(x<=0)return d;const w=Math.min(g,x),v=Math.exp(-n*w),z=n*w<Number.EPSILON?w:-Math.expm1(-n*w)/n;return h.decode(b.map((S,I)=>v*S+z*h.low[I]))};const _=f(h,d);return Zo(d,g,y,Math.max(a,4*n),_(b),Co(x=>_(h.rate(x))),h.decode)}return{field:l,solve:m,speed:a,stationary:c}}function ib(e,n,t,r,o){const s=sb(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...pt(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function vf(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function wf(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=Ys(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=Ro(n,t);return r&&vf(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([a])=>{const c=a.slice();return c[o]=c[s]=(a[o]+a[s])/2,c}}}}function kf(e,n){const t=mf(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([a])=>{const c=a[r]+a[o],u=a.slice();return u[r]=s*c,u[o]=i*c,u}}function Ja(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function Go(e,n=1,t=1){const r=e.corners.map(m=>cn(e,m));let o=0,s=0;const i=r[0].map((m,d)=>{const g=o;o+=m.length;const y=ze(m.length).flatMap(h=>ze(h).map(b=>{const k=hf(e,{player:d,base:b,action:h},t),_=Math.max(...r.map(x=>Math.abs(k(x))));return s=Math.max(s,_/n),{base:b,action:h,gain:k,scale:_}}));return{start:g,end:o,pairs:y}}),a=m=>i.map(({start:d,end:g})=>m.slice(d,g));function c(m,d){let g=!1;for(const[h,{pairs:b}]of i.entries())for(const{base:k,action:_,gain:x,scale:w}of b){if(!d[h][k]||!d[h][_])continue;const v=x(d);if(v!==0){if(Math.abs(v)>32*Number.EPSILON*w)return!1;g=!0}}if(!g)return!0;const y=e.supportTies();return y.points.some(h=>h.every((b,k)=>b===m[k]))||y.sets.some(h=>h.contains?.(m))}function u(m,d){const g=i.flatMap(({pairs:x},w)=>x.filter(({base:v,action:z})=>d(w,v)&&d(w,z)).map(v=>({...v,player:w})));if(g.length!==2)return;const[y,h]=g,b=r.filter(x=>x.every((w,v)=>d(v,w.indexOf(1)))),k=[[1,1],[1,-1]].filter(([,x])=>b.every(w=>w[y.player][y.action]===w[h.player][h.action]!==(x===1)||y.gain(w)===x*h.gain(w))),_=Ro(k,g.map(({player:x,action:w})=>m[x][w]));if(_)return x=>{const w=x[y.player],v=x[h.player];return v[h.base]=w[_[1]>0?y.base:y.action],v[h.action]=w[_[1]>0?y.action:y.base],x.flat()}}let l;function p(m,d){if(e.kind==="simplex")return kf(e,m);if(e.kind==="cube"&&m.every(g=>g>0&&g<1)){const g=Ro(l??=Ys(e),m);return g&&vf(g)}return u(d,(g,y)=>d[g][y]>0)}function f(m,d,g,y,h,b,{maxStep:k=1/0,tolerance:_=2e-10,minScale:x=1e-300}={}){const w=b??(I=>I.flat()),v=Co(I=>w(h(a(I))));function z(I,P){const E=P/2;if(P>k)return z(z(I,E),E);const j=v(I,P),T=v(v(I,E),E);if(P>1e-13&&T.some(($,Z)=>Math.abs($-j[Z])>_*Math.max($,I[Z],x))){const $=z(I,E);return z($,E)}for(let $=0;$<T.length;$++){const Z=T[$]+(T[$]-j[$])/15;Z>0&&(T[$]=Z)}for(const{start:$,end:Z}of i){let F=0;for(let A=$;A<Z;A++)F+=T[A];if(F!==1)for(let A=$;A<Z;A++)T[A]/=F}return b?b(a(T)):T}const S=lf(g,d,k);return Da(m,d,S,w(y),z,I=>ra(e,a(I)))}return{pure:r,groups:i,speed:s,coordinates:m=>ra(e,m),integrate:f,faceAlignment:u,supportStationary:c,supportAlignment:p,split:a}}function hs(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function ab([e,n,t],r,o,s){if(!t){const h=hs(e,n,r);return[-h,h,0]}if(!n){const h=hs(e,t,o);return[-h,0,h]}if(!e){const h=hs(n,t,s);return[0,-h,h]}const[i,a,c]=Ja(r,o,s),u=e*i,l=n*a,p=t*c,f=u+l+p,m=(h,b,k,_,x)=>h>0?b*(x/f)*-Math.expm1(-h):k*(_/f)*Math.expm1(h),d=m(r,e,n,u,l),g=m(o,e,t,u,p),y=m(s,n,t,l,p);return[-d-g,d-y,g+y]}function cb(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=Go(e,n);function a(l){return t.map(({pairs:p},f)=>{const[m,d,g]=p,y=m.gain(l)/n;if(d)return ab(l[f],y,d.gain(l)/n,g.gain(l)/n);const h=hs(l[f][0],l[f][1],y);return[-h,h]})}function c(l){const p=cn(e,l);return i(l,p)?l.map(()=>0):Ir(e,a(p)).map(f=>f===0?0:f)}function u(l,p,f=1/64){const m=cn(e,l);return i(l,m)?()=>l:o(l,p,f,m,a,s(l,m))}return{field:c,solve:u,speed:r}}function ub(e,n,t,r){const{field:o,solve:s,speed:i}=cb(e,n);return{field:o,...pt(t,r,a=>s(a,t),Math.max(18,9*i))}}function as(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function lb(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=Go(e,n),{full:i,restOn:a}=Ba(e,n);function c(){const{points:d,incomplete:g}=a(i),y=d.filter(h=>!h.includes(1));return{rest:y,restIncomplete:g||y.length!==d.length}}function u(d){return t.map(({pairs:g},y)=>{const[h,b,k]=d[y],[_,x,w]=g,v=_.gain(d)/n;if(!x){const F=Math.exp(Math.min(0,-v)),A=Math.exp(Math.min(0,v)),R=as(h,b,F,A,v)/(F+A);return[-R,R]}const z=x.gain(d)/n,S=w.gain(d)/n,[I,P,E]=Ja(v,z,S),j=I+P+E,T=as(h,b,I,P,v)/j,$=as(h,k,I,E,z)/j,Z=as(b,k,P,E,S)/j;return[-T-$,T-Z,$+Z]})}function l(d){const g=Ir(e,u(cn(e,d))).map(y=>y===0?0:y);return g.every(y=>y===0)?g:g.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&c().rest.some(y=>y.every((h,b)=>h===d[b]))?d.map(()=>0):g}const p=wf(e),f=i.constant?i.shares(i.low.map(d=>d/n)):void 0;function m(d,g,y=1/64){if(l(d).every(b=>b===0))return()=>d;const h=cn(e,d);return f?b=>{if(b<=0)return d;const k=Math.min(g,b),_=Math.exp(-k),x=-Math.expm1(-k);return o(h.map((w,v)=>w.map((z,S)=>_*z+x*f[v][S])))}:r(d,g,y,h,u,p(d))}return{field:l,solve:m,speed:f?0:s,stationary:c}}function fb(e,n,t,r,o){const s=lb(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...pt(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function xf(e,n){const t=Go(e),{pure:r,groups:o,speed:s,faceAlignment:i}=t,a=wf(e),c=m=>o.map(({pairs:d},g)=>n(m[g],d,m));function u(m){const d=cn(e,m),g=Ir(e,c(d));if(g.every(y=>y===0))return g;if(g.every(y=>Math.abs(y)<=32*Number.EPSILON*s)&&(e.ne.some(y=>y.every((h,b)=>h===m[b]))||e.sets.some(y=>y.contains?.(m)))){for(const[y,{pairs:h}]of o.entries())for(const{base:b,action:k,gain:_,scale:x}of h){const w=_(d);if(d[y][w>0?b:k]>0&&Math.abs(w)>32*Number.EPSILON*x)return g}return m.map(()=>0)}return g}function l(m){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[d,{pairs:g}]of o.entries())for(const[y,h]of m[d].entries()){if(h)continue;if(g.every(({base:k,action:_,gain:x})=>y===_?r.every(w=>x(w)<=0):y===k?r.every(w=>x(w)>=0):!0)){const k=i(m,(_,x)=>_!==d||x!==y);if(k)return k}}}const p=o.every(({pairs:m})=>m.every(({gain:d})=>r.every(g=>d(g)===d(r[0]))));return{...t,field:u,rates:c,constant:p,alignFor:(m,d)=>a(m)??l(d)}}function _f(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,coordinates:a,field:c,rates:u,constant:l,alignFor:p}=xf(e,n),f=l&&o.map(({pairs:d,start:g,end:y})=>{const h=y-g,b=ze(h).map(()=>Array(h).fill(0));for(const{base:_,action:x,gain:w}of d)b[_][x]=w(r[0]),b[x][_]=-b[_][x];const k=ze(h).sort((_,x)=>b[x][_]);return(_,x)=>{const w=t(_,x,k,b),v=At(w);return v===1?w:w.map(z=>z/v)}});function m(d,g,y=1/64){if(c(d).every(b=>b===0))return()=>d;const h=cn(e,d);return f?b=>b<=0?d:a(f.map((k,_)=>k(h[_],Math.min(b,g)))):s(d,g,y,h,u,p(d,h),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:c,solve:m,speed:i}}const pb=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const a=i(t),c=(a>0?e[o]:e[s])*a;r[o]-=c,r[s]+=c}return r},db=(e,n,[t,r,o],s)=>{const i=s[t][r],a=e.slice();if(e.length===2)a[t]=e[t]*Math.exp(-i*n),a[r]-=e[t]*Math.expm1(-i*n);else{const c=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);a[t]=e[t]*Math.exp(-(2*i+c)*n),a[r]=(e[r]+u)*Math.exp(-c*n),a[o]+=u-(e[t]+e[r]-u)*Math.expm1(-c*n)}return a};function mb(e){return _f(e,pb,db)}function hb(e,n,t){const{field:r,solve:o,speed:s}=mb(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}const gb=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],a=s*i*i;return a?[-a,a]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:a}of n){const c=a(t);r[s]-=e[i]*c,r[i]+=e[s]*c}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const a=e[s]*r[i]-e[i]*r[s];o[s]-=a,o[i]+=a}return o},bb=(e,n,[t,r,o],s)=>{const i=e.slice(),a=s[t][r];if(e.length===2)return i[r]+=n*a*e[t],i;const c=s[r][o],u=a*e[t]-c*e[o],l=s[t][o]*e[t]+c*e[r];if(u<=0)return i[o]+=n*l,i;const p=c?Math.atan2(u,l)/c:1/0,f=Math.min(n,p),m=c?Math.sin(c*f)/c:f,d=c?2*Math.sin(c*f/2)**2/c:0;return i[r]+=u*m-l*d,i[o]+=l*m+u*d,n>p&&(i[o]+=(n-p)*c*At(i)),i};function yb(e){return _f(e,gb,bb)}function vb(e,n,t){const{field:r,solve:o,speed:s}=yb(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}const Gt=e=>1<<e,yr=e=>e!==0&&!(e&e-1),gs=(e,n)=>e.reduce((t,r,o)=>t+(r-n[o])**2,0);function wb(e,{vertices:n,inside:t}){if(t?.(e))return e;let r=n[0];for(const[o,s]of n.entries())for(let i=0;i<o;i++){const a=n[i],c=gs(s,a);if(!c)continue;const u=s.reduce((p,f,m)=>p+(e[m]-f)*(a[m]-f),0)/c,l=fn(s,a,xe(u));gs(e,l)<gs(e,r)&&(r=l)}return r}function kb(e){const n=e.kind==="simplex",t=e.kind==="square",r=ze(t?2:3),o=x=>[[0,-x],[x,0]],{left:s,right:i,g:a}=e.kind==="prism"?e.gains:t?{left:o(e.binaryGains[0][0]),right:o(e.binaryGains[0][1]),g:e.binaryGains[1]}:{left:[],right:[],g:[]},c=x=>t?[1-x[0],x[0]]:n?x:[x[0],x[1],Math.max(0,1-(x[0]+x[1]))],u=x=>n?0:x.at(-1),l=(x,w)=>t?[x[1],w]:n?x:Qr(x[0],x[1],x[2],w),p=(x,w)=>l(r.map(v=>+(v===x)),w),f=x=>n?0:t?On(x[0],a[0],a[1]):Fo(x[0],x[1],a);function m(x,w,v){if(e.kind!=="simplex")return On(u(v),s[x][w],i[x][w]);const z=e.differences[x][w],S=z[0]*v[0],I=z[1]*v[1],P=z[2]*v[2],E=S+I+P;return Math.abs(E)<=8*Number.EPSILON*(Math.abs(S)+Math.abs(I)+Math.abs(P))?0:E}function d(x,w=(1<<r.length)-1){let v=0;for(const z of r)w&Gt(z)&&r.every(S=>!(w&Gt(S))||m(z,S,x)>=0)&&(v|=Gt(z));return v}function g(x){const w=f(x);return{rows:d(x),columns:n||w<0?1:w>0?2:3}}const y=new Map;function h({rows:x,columns:w}){const v=x*4+w;let z=y.get(v);return z||(z=e.kind==="simplex"?e.restrictedNash(x).map(S=>({vertices:S,lo:0,hi:0,inside:()=>S.length===3})):ef(s,i,a,!0,x,w).map(({vertices:S,lo:I,hi:P,accepts:E})=>({vertices:S.map(({xy:[j,T]})=>t?[j,T]:[j,T,Math.max(0,1-(j+T))]),lo:I,hi:P,inside:j=>S.length>=3&&E(Fo(j[0],j[1],a))})),y.set(v,z)),z}function b(x,w){const{rows:v,columns:z}=w;if(yr(v)&&yr(z))return{b:p(Math.log2(v),z-1),multiple:!1};const S=c(x),I=u(x),P=S.every((F,A)=>!F||!!(v&Gt(A)))&&(z===3||I===z-1),E=h(w),j=E[0];let T=1/0,$=x,Z=!1;for(const F of E){const{vertices:A,lo:R,hi:q}=F;if((R!==q||R!==j.lo||A.length>1||A[0].some((me,Ae)=>me!==j.vertices[0][Ae]))&&(Z=!0),P)continue;const J=wb(S,F),H=xe(I,R,q),te=gs(S,J)+2*(I-H)**2;te<T&&(T=te,$=l(J,H))}return{b:$,multiple:Z}}function k(x,w,{rows:v,columns:z}){let S=1/0;const I=Z=>Number.isFinite(S)&&Math.abs(Z-S)<=8*Number.EPSILON*S,P=d(w,v),E=r.find(Z=>P&Gt(Z));let j=P;for(const Z of r){if(v&Gt(Z))continue;const F=m(E,Z,w);if(F>=0)continue;const A=Math.max(0,m(E,Z,x))/-F;I(A)?j|=Gt(Z):A<S&&(S=A,j=P|Gt(Z))}const T=f(w);let $=z;if(z===3)$=T>0?2:T<0?1:3;else if(!n&&(z===1?T>0:T<0)){const Z=Math.abs(f(x)/T);I(Z)?$=3:Z<S&&(S=Z,j=P,$=3)}return{u:S,rows:j,columns:$}}return{ties:g,select:b,field:x=>b(x,g(x)).b.map((w,v)=>w-x[v]),next:k,gap:m,columnGap:f,column:u,pure:p,optimal:d,g:a}}function wu(e,n){let t=0;for(;e<16;)t-=Math.log1p(n/e),e++;const r=o=>(1/12+(-1/360+(1/1260-1/(1680*o*o))/(o*o))/(o*o))/o;return t+n*Math.log(e)+(e+n-.5)*Math.log1p(n/e)-n+r(e+n)-r(e)}function xb(e,n,t,r,o){const{g:s,columnGap:i,column:a}=e,[c,u]=[0,1,2].filter(T=>r&1<<T),l=Math.log2(o),p=2*t-1,f=p*s[l],m=p*i(n),d=t?a(n):1-a(n),g=-p*(s[c]+s[u])/2,y=-p*(s[c]-s[u])/2,h=[n[0],n[1],1-n[0]-n[1]],b=h[c]-h[u],k=g+y*b;if(!(m>0&&f>0&&k>0&&g>0))return;const _=(k*d+m)/(k+m);if(Math.abs(y)>=g&&(k<=2*_*Math.abs(y)||g<2*d*Math.abs(y)||y*b>f&&g<=2*_*Math.abs(y)))return;const x=m/d,w=x/f,v=x+w*g;if(!(w>0&&Number.isFinite(v)))return;const z=k/v,S=x/v,I=wu(z,S);function P(T){const $=k+T*v,Z=b===0?0:b*Math.exp(wu(z+T,S)-I),F=($-y*Z)/g;return{S:$,W:Z,T:F}}function E(T){if(T<=0)return n;const $=Math.exp(T);let Z=0,F=Math.ceil(($-1)/w);for(;F-Z>1;){const Ge=Math.floor((Z+F)/2);if(Ge===Z||Ge===F)break;P(Ge).T<=$?Z=Ge:F=Ge}const{S:A,W:R,T:q}=P(Z),J=x*q/A,H=xe($-q,0,J),te=xe($-q-J,0,w),me=((m+A)/(g+f)+te)/$,Ae=R/q*((q+H)/$),Ue=[0,0,0];Ue[l]=me,Ue[c]=(1-me+Ae)/2,Ue[u]=(1-me-Ae)/2;const dt=(q*d+Math.min(J*d,H)+Math.max(0,te-w*(1-d)))/$;return[xe(Ue[0]),xe(Ue[1]),xe(t?dt:1-dt)]}function j(T,$){let Z=1;for(let F=0;F<wr/4;F++){sr();const A=x*Z/(k+F*v);for(const R of[A*d,A,A+w*(1-d),A+w]){const q=Math.log(Z+R);if(q>=T)return!1;$(q)}Z+=A+w}return!0}return{at:E,corners:j,multiple:!0}}function ku(e,n,t,r){const o=At(t);if(!Number.isFinite(o)||!t.every(f=>f>0)||!Number.isFinite(r))return;const s=e.map((f,m)=>n.reduce((d,g,y)=>d+t[y]*g[m],0)),i=r<0?-o/r:1/0,a=Math.log1p(i),c=r<0?e.map((f,m)=>(s[m]-r*f)/(o-r)):void 0,u=Math.log1p(r);function l(f){if(f<=0)return e;if(c&&f>=a)return c;const m=Math.expm1(f),d=m/o,g=Math.floor(r===0?d:Math.log1p(r*d)/u);if(!Number.isFinite(g))return c??s.map(_=>_/o);const y=g===0||r===0?g:Math.expm1(g*u)/r,h=1+r*y,b=e.map((_,x)=>_+y*s[x]);let k=m-o*y;for(let _=0;_<n.length&&k>0;_++){const x=Math.min(k,t[_]*h);for(let w=0;w<b.length;w++)b[w]+=x*n[_][w];k-=x}return b.map(_=>xe(_/(1+m)))}function p(f,m){let d=0,g=1;for(let y=0;y<wr;y++){sr();const h=y%t.length,b=d+t[h]*g;if(b===d||b>=i)break;d=b;const k=Math.log1p(d);if(k>=f)return!1;m(k),h===t.length-1&&(g*=1+r)}return a<f&&m(a),Math.min(a,f)-Math.log1p(d)>1e-10}return{at:l,corners:p,multiple:!1}}function _b(e){if(e.kind==="simplex")for(const n of[[0,1,2],[0,2,1]]){const t=n.map((a,c)=>e.delta(n[(c+1)%3],a,a)),r=n.map((a,c)=>e.delta(a,n[(c+2)%3],a));if([...t,...r].some(a=>a<=0n))continue;const o=t[0]*t[1]*t[2],s=r[0]*r[1]*r[2]-o,i=s<0n?-Ao(-s,o):Ao(s,o);return{order:n,change:i}}}function Mb(e,n){const{pure:t,column:r,columnGap:o,gap:s,optimal:i,g:a}=n,c=_b(e);function u(l,{rows:p,columns:f}){if(yr(p))return;if(e.kind==="simplex"){if(!c||p===7)return;const v=c.order.findIndex(E=>!(p&1<<E)),z=[c.order[(v+2)%3],c.order[v],c.order[(v+1)%3]],S=z.map(E=>t(E,0));let I=s(z[0],z[1],l);const P=z.map((E,j)=>{const T=I/s(z[(j+1)%3],E,S[j]);return I=T*s(E,z[(j+2)%3],S[j]),T});return ku(l,S,P,c.change)}const m=r(l),d=f-1;if(f===3||m<=0||m>=1)return;const g=i(t(0,d),p),y=i(t(0,1-d),p);if(!yr(g)&&yr(y)&&!(g&y))return xb(n,l,d,g,y);if(!yr(g)||!yr(y)||g===y)return;const h=Math.log2(g),b=Math.log2(y);if(d?a[h]>=0||a[b]<=0:a[h]<=0||a[b]>=0)return;const k=Math.abs(o(l)/a[h]),_=k*(d?(1-m)/m:m/(1-m)),x=_*Math.abs(a[h]/a[b]),w=k*Math.abs(a[h]/a[b]);if(e.kind==="prism"){const v=(m+k*d)/(1+k),z=((1+k+_)*m+x*(1-d))/(1+k+_+x);if(i(t(h,v))!==g||i(t(b,z))!==y)return}return ku(l,[t(h,d),t(h,1-d),t(b,1-d),t(b,d)],[k,_,x,w],0)}return{detect:u,outward:!!c&&c.change>0}}const Yt=6,eo=Array.from({length:Yt},(e,n)=>n/(Yt-1)),zb=eo.map(e=>{let n=[1];for(const t of eo)t!==e&&(n=[...n,0].map((r,o)=>((n[o-1]??0)-r*t)/(e-t)));return n}),Sb=eo.map((e,n)=>{const t=[1];for(let r=1;r<=n+1;r++)t.push(t[r-1]*(n+2-r)/r);return t}),Oi=(e,n)=>n*e.reduceRight((t,r)=>t*n+r,0);function Pb(e,n){return[0,1,2].map(t=>{const r=eo.map((o,s)=>e.reduce((i,a,c)=>i+zb[c][s]*(a[t]-e[0][t]),0));r[0]+=e[0][t];for(let o=Yt-1;o>=0;o--){let s=r[o]*n;for(let i=o+1;i<Yt;i++)s-=r[i]*Sb[i][o]/n**(i-o);r[o]=s/(o+1)}return r})}function Ob(e,n,t,r,o,s,i,a){const c=o[0].tie,[u,l]=[0,1,2].filter(v=>v!==c).sort((v,z)=>Math.abs(t[c][z])-Math.abs(t[c][v])),p=t[c];if(!p[u])return;const f=[0,1,2],m=o.map(({target:v})=>v.map((z,S)=>z-e[S]));function d(v){const z=[0,0,0];return z[c]=v[0],z[l]=v[1],z[u]=-p[l]*v[1]/(p[u]+r[c]*v[1]/(1+v[2])),z}function g(v,z){return e.map((S,I)=>xe(S+v[I]/(1+z)))}function y(v,z=1/0){const S=d(v),I=[0,0,0];let P=v[2];for(let E=0;E<o.length;E++){const{tie:j,target:T}=o[E],$=o[(E+1)%o.length].tie,Z=1+P,F=f.map(J=>{if(J===j)return 0;const H=(J+1)%3,te=(J+2)%3;return n[J]+(t[J][H]*S[H]+t[J][te]*S[te]+r[J]*S[H]*S[te]/Z)/Z}),A=Z*s(g(S,P),j,T,F,$);if(!(A>0&&Number.isFinite(A)))return;const R=Math.min(A,Math.max(0,z-P)),q=m[E];for(const J of f)S[J]+=q[J]*R;if(P+=R,P>=z)return g(S,P);I[0]+=q[c]*R,I[1]+=q[l]*R,I[2]+=R}return z===1/0?I:g(S,P)}const h=y([0,0,0]);if(!h)return;const b=Math.min(1e14,Math.floor(i/h[2]));if(b<8)return;const k=(v,z)=>v.map(S=>Oi(S,z)),_=[1e-13,1e-13,2e-12+4*Number.EPSILON*b],x=(v,z)=>Math.max(...v.map((S,I)=>Math.abs(S-z[I])/_[I]));let w=h.map(v=>[b*v]);for(let v=0;v<16;v++){sr();const z=[h];for(let $=1;$<Yt;$++){const Z=y(k(w,eo[$]));if(!Z)return;z.push(Z)}const S=Pb(z,b),I=Math.max(...eo.map($=>x(k(w,$),k(S,$))));if(w=S,!Number.isFinite(I)||I>1e13)return;if(I>1)continue;for(let $=0;$<Yt-1;$++){const Z=($+.5)/(Yt-1),F=y(k(w,Z));if(!F||F.map((R,q)=>{const J=w[q];let H=0;for(let te=Yt-1;te>=0;te--)H=H*Z+J[te]+Oi(J.slice(te+1),Z+1/b);return H-b*R}).some((R,q)=>Math.abs(R)>8*_[q]))return}const P=k(w,1);if(!(P[2]>0)||!y(P))return;const E=g(d(P),P[2]),j=Math.log1p(P[2]);return{leg:{time:a,at($){if($<=0)return e;if($>=j)return E;const Z=Math.expm1($);let F=0,A=b;for(;A-F>1;){const Ae=Math.floor((F+A)/2);Oi(w[2],Ae/b)<=Z?F=Ae:A=Ae}const R=k(w,F/b),q=y(R,Z);if(q)return q;const J=k(w,A/b),H=xe((Z-R[2])/(J[2]-R[2])),te=g(d(R),R[2]),me=g(d(J),J[2]);return te.map((Ae,Ue)=>Ae+(me[Ue]-Ae)*H)}},point:E,duration:j,turns:b}}}const Bt=[0,1,2],tt=[[1,2],[0,2],[0,1]],Va=16*Number.EPSILON,bs=(e,n)=>Math.abs(e+n)<=Va*(Math.abs(e)+Math.abs(n))?0:e+n;function hr(e,n,t,r=1-n,o=1-t){const s=e[0]*r*o,i=e[1]*r*t,a=e[2]*n*o,c=e[3]*n*t,u=s+i+(a+c);return Math.abs(u)<=Va*(Math.abs(s)+Math.abs(i)+Math.abs(a)+Math.abs(c))?0:u}function Ii(e,n,t){if(!e||!t){const s=e?-e/n:-n/t;return s>0&&Number.isFinite(s)?s:1/0}const r=bs(n*n,-4*e*t);if(r<0)return 1/0;const o=-.5*(n+(n<0?-1:1)*Math.sqrt(r));return Math.min(o/t>0?o/t:1/0,e/o>0?e/o:1/0)}const ht=e=>({b:e,r:e,c:1});function Ib(e,n,t){return n.b===e?e:xe((e+t*n.r)/(1+t*n.c))}function Eb(e,n){const t=e.binaryGains.flatMap((s,i)=>[2,1].flatMap((a,c)=>[0,1].filter(u=>!s.every(l=>!l)&&s.every((l,p)=>!!(p&a)!=!!u||!l)).map(u=>({i,j:tt[i][c],bit:a,s:u})))),r=new Map;function o(s){let i=0;t.forEach(({j:c,s:u},l)=>{s[c]!==u&&(i|=1<<l)});let a=r.get(i);if(!a){let c=function(l){const p=l.map(f=>f.slice());return t.forEach(({i:f,s:m,bit:d},g)=>{i&1<<g&&(p[f]=p[f].map((y,h)=>!!(h&d)==!!m?p[f][h^d]:y))}),p};const u=c(e.binaryGains).map(l=>{const p=Math.max(...l.map(Math.abs));return p&&p<1e-100?l.map(f=>f/p):l});a=Nb(u,c(e.exactGains()),n,e.ne),r.set(i,a)}return a}return{field:s=>o(s).field(s),plan:s=>o(s).plan(s)}}function Nb(e,n,t,r){const o=e.map(y=>y.every(h=>!h)),s=e.map(([y,h,b,k])=>y-h-b+k);function i(y,h,b){const[k,_]=tt[h];return hr(e[h],y[k],y[_],b?.[k],b?.[_])}function a(y,h,b,k){const[_,x]=tt[b],w=h[_],v=h[x],z=e[b];return w.holds===b||v.holds===b?[0,0]:[bs(hr(z,w.r,y[x],w.c-w.r,k?.[x]),hr(z,y[_],v.r,k?.[_],v.c-v.r)),hr(z,w.r,v.r,w.c-w.r,v.c-v.r)]}function c(y,h,b,k,_){const x=[ht(0),ht(1)];y[b]>0&&y[b]<1&&x.push(ht(y[b])),h[b]=ht(0);const[w,v]=a(y,h,k,_);h[b]=ht(1);const[z,S]=a(y,h,k,_);if(Math.sign(w||v)*Math.sign(z||S)>=0)return x;const I=w||z?w/(w-z):v/(v-S),P=w||z?(v-S)/(w-z):1,E=bs(I,(P-1)*y[b]);return I!==y[b]&&x.push({b:I,r:E,c:P,holds:k}),x}function u(y,h,b){const k=Bt.filter(I=>!h[I]),_=h.map(I=>ht(+(I>0)));if(!k.length)return{moves:_,multiple:!1};if(k.length===1){const I=k[0],[P,E]=a(y,_,I,b);return _[I]=ht(P||E?+((P||E)>0):y[I]),{moves:_,multiple:!P&&!E}}const x=k.map(I=>k.length===2?c(y,_,I,k[0]===I?k[1]:k[0],b):[ht(0),ht(1),ht(y[I])]);let w,v=1/0,z=!1;function S(I){if(I<k.length){for(const E of x[I])_[k[I]]=E,S(I+1);return}for(const E of k){const[j,T]=a(y,_,E,b),$=j||T;if($&&(_[E].b!==+($>0)||_[E].c!==1))return}w&&_.some(({b:E,c:j},T)=>E!==w[T].b||E!==y[T]&&j!==w[T].c)&&(z=!0);const P=_.reduce((E,{b:j},T)=>E+(j-y[T])**2,0);P<v&&(w=_.slice(),v=P)}if(S(0),k.length===3&&!z&&y.every(I=>I>0&&I<1)){const I=e.map(([P,E,j,T],$)=>P===E&&j===T&&P!==j?tt[$][0]:P===j&&E===T&&P!==E?tt[$][1]:-1);z=!I.includes(-1)&&new Set(I).size===3}if(w)return{moves:w,multiple:z}}function l(y){return Bt.map(h=>i(y,h))}const p=(y,h,b,k,_)=>{let x=1/0,w=1/0;for(const v of Bt){if(o[v])continue;const[z,S]=tt[v],I=e[v],P=bs(hr(I,b[z],y[S]),hr(I,y[z],b[S])),E=hr(I,b[z],b[S]),j=v===h?P||E:k[v];if(!j||Math.sign(j)!==(b[v]?1:-1))return NaN;const T=Ii(k[v],P,E);v===_?x=T:w=Math.min(w,T)}return x<w?x:NaN};function f(y,h,b){const[k,_,x,w]=io([...y,1]),v=[k,_,x].map(P=>[w-P,P]);function z(P){const[E,j]=tt[P],[T,$,Z,F]=n[P],[A,R]=v[E],[q,J]=v[j];return A*(q*T+J*$)+R*(q*Z+J*F)}v[b]=[1n,0n];const S=z(h);v[b]=[0n,1n];const I=z(h);if(S!==I)return v[b]=[-I,S],Bt.map(P=>{const[E,j]=tt[P],[T,$]=v[E],[Z,F]=v[j],A=e[P].map(Math.abs).indexOf(Math.max(...e[P].map(Math.abs)));if(P===h||o[P])return 0;const R=(T+$)*(Z+F)*n[P][A],q=z(P);return Math.sign(Number(q))*Math.sign(Number(R))*e[P][A]*Ao(q<0n?-q:q,R<0n?-R:R)})}function m(y,h,b){const k=e.map(([z,S,I,P],E)=>{const[j,T]=tt[E],$=[0,0,0];return $[j]=(1-y[T])*(I-z)+y[T]*(P-S),$[T]=(1-y[j])*(S-z)+y[j]*(P-I),$}),_=h[0].tie,[x,w]=tt[_],v=f(y,_,Math.abs(k[_][x])>=Math.abs(k[_][w])?x:w);if(v)for(let z=.16;z>=.001;z/=2){const S=Ob(y,v,k,s,h,p,z,b);if(S)return S}}function d(y){const h=l(y),b=u(y,h);return y.map((k,_)=>(b?.moves[_].b??(h[_]?+(h[_]>0):k))-k)}function g(y){const h=[],b=[];let k=!1,_=0,x=0,w=y,v=y.map(I=>1-I),z=l(w),S=!1;for(;;){if(sr(),h.length>=65536)return;const I=u(w,z,v);if(!I)return;S||=I.multiple;const P=I.moves,E=w;if(h.length>=wr){if(k&&h.length%128===0&&x-h[h.length-128].time<1e-6){const R=h.slice(-128),q=r.find(J=>{const H=te=>J.every((me,Ae)=>Math.abs(me-te[Ae])<=1e-9);return H(w)&&R.every(te=>H(te.at(0)))});if(q){h.push({time:x,at:()=>q});break}}const A=Bt.filter(R=>!z[R]&&!o[R]);if(A.length===1&&P.every((R,q)=>o[q]?R.b===w[q]:R.b===0||R.b===1)){const R=P.map(H=>H.b),q=A[0],J=b.findLastIndex(H=>H.tie===q&&H.target.every((te,me)=>te===R[me]));if(J>=0&&h.length>=_){const H=b.slice(J),te=m(w,H,x);if(te&&x+te.duration>x){if(k=!0,h.push(te.leg),x+=te.duration,x>=t)break;if(w=te.point,v=w.map(me=>1-me),te.duration/te.turns<1e-11&&w.every((me,Ae)=>Math.abs(me-E[Ae])<1e-11*te.duration)&&w.every((me,Ae)=>{const Ue=i(w,Ae);return Ue*(+(Ue>0)-me)<=1e-10*Math.max(...e[Ae].map(Math.abs))})){h.push({time:x,at:()=>te.point});break}z=l(w),z[q]=0;continue}_=h.length+31}b.push({tie:q,target:R}),b.length>12&&b.shift()}else b.length=0}const j=A=>{if(A<=0)return E;const R=Math.expm1(A);return E.map((q,J)=>Ib(q,P[J],R))};if(h.push({time:x,at:j}),P.every(({b:A},R)=>A===w[R]))break;let T=1/0;const $=Bt.map(A=>a(w,P,A,v)),Z=Bt.map(A=>{const[R,q]=$[A],J=Ii(z[A],R,q);T=Math.min(T,J);const H=P[A];if(H.c!==1)for(const te of[0,1]){const me=H.r-te*H.c;T=Math.min(T,Ii(H.b-te,2*me,H.c*me))}return!z[A]&&!R&&!q?0:J}),F=Math.log1p(T);if(x+F>t)break;if(!(F>0))return;w=j(F),v=v.map((A,R)=>{const q=P[R];return w[R]>.99?xe((A+T*(q.c-q.r))/(1+T*q.c)):1-w[R]}),x+=F,z=Bt.map(A=>{if(Z[A]===0||Math.abs(Z[A]-T)<=Va*T)return 0;const[R,q]=$[A],[J,H]=tt[A],te=(z[A]+T*(R+q*T))/((1+P[J].c*T)*(1+P[H].c*T)),me=i(w,A,v);return(!z[A]||!me)&&Number.isFinite(te)?te:me})}return{legs:h,multiple:S,limited:k}}return{field:d,plan:g}}function $b(e,n){return e===n?()=>e:t=>{if(t<=0)return e;const r=Math.exp(-t),o=-Math.expm1(-t);return e.map((s,i)=>s===n[i]?s:xe(r*s+o*n[i]))}}function jb(e,n){const t=kb(e),{detect:r,outward:o}=Mb(e,t);function s(i){const a=[];let c=0,u=i,l=t.ties(i),p=!1,f;for(;;){if(sr(),f=r(u,l),f){p||=f.multiple,a.push({time:c,at:f.at});break}const m=t.select(u,l);p||=m.multiple||o&&l.rows===7;const d=$b(u,m.b);if(a.push({time:c,at:d}),m.b===u)break;const g=t.next(u,m.b,l),y=Math.log1p(g.u);if(c+y>n)break;if(!(y>0)||a.length>=65536)return;u=d(y),c+=y,l=g}return{legs:a,multiple:p,repeat:f}}return{plan:s,field:t.field}}function Tb(e,n,t){const r=e.kind==="cube"?Eb(e,n):jb(e,n);function o(u){const l=r.plan(u);if(!l)return;const{legs:p}=l;function f(m){if(m<=0)return u;const d=Math.min(m,n);let g=0,y=p.length;for(;y-g>1;){const h=g+y>>1;p[h].time<=d?g=h:y=h}return p[g].at(d-p[g].time)}return{at:f,...l}}const s=new WeakMap,i=new WeakMap;function a(u){const l=o(u);if(!l)return[];const p=Array.from({length:t+1},(f,m)=>l.at(n*(m/t)));return s.set(p,l),p}function c(u){const l=s.get(u);if(!l)return u;if(l.line)return l.line;const p=l.legs.map(b=>b.time),f=p.at(-1);l.limited||=l.repeat?.corners(n-f,b=>p.push(f+b));const m=t*Math.ceil(18*n/t),d=[],g=[],y=b=>{g.length&&g[g.length-1]>=b||(g.push(b),d.push(l.at(b*n)))};let h=0;for(let b=0;b<=m;b++){for(b%128===0&&sr();h<p.length&&p[h]<=n*(b/m);)y(p[h++]/n);y(b/m)}return i.set(d,g),l.line=d}return{field:r.field,sample:a,line:c,portrait:c,position:(u,l)=>s.get(u)?.at(l)??u[0],fractions:u=>i.get(u),nonuniqueFor:u=>!!s.get(u)?.multiple,drawingLimited:!0,drawingLimitedFor(u){return c(u),!!s.get(u)?.limited}}}function Ab(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const a of t){let c=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];c+=u*l}s+=a*c}return s}function Fb(e,n){const t=n.map(i=>ze(i.length).filter(a=>i[a]>0)),r=ze(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?pf:[[1,1],[1,-1]];for(const i of s){if(!Ro([i],o))continue;const a=t.map(p=>p.slice());for(const[p,f]of r.entries())i[p]<0&&a[f].reverse();const c=r.filter((p,f)=>i[f]);if(!Cb(e,a,c))continue;const[u,...l]=c;return p=>{for(const f of l){const[m,d]=a[f];p[f][m]=p[u][a[u][0]],p[f][d]=p[u][a[u][1]]}return p.flat()}}}function Cb(e,n,t){const r=e.matrices.map(io),o=ze(e.corners.length).map(lt(e.kind).actions),s=n.some((i,a)=>i.length===2&&!t.includes(a));for(const i of[0n,1n,2n,3n,4n])for(const a of s?[0n,2n,4n]:[0n]){const c=t.map(p=>{const f=[0n,0n];for(const[m,d]of o.entries()){const g=n[p].indexOf(d[p]);if(g<0)continue;let y=r[p][m];for(let h=0;h<d.length;h++){if(h===p)continue;const b=t.includes(h)?i:a;d[h]===n[h][0]?y*=n[h].length===1?4n:4n-b:d[h]===n[h][1]?y*=b:y=0n}f[g]+=y}return f}),[u,l]=c[0];if(c.some(([p,f])=>u*f!==l*p))return!1}return!0}function Zb(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(p=>p.map(f=>f*t)),{groups:o,integrate:s,supportStationary:i}=Go(e,1,t),a=Math.max(...e.matrices.map(p=>Math.max(...p)/Math.min(...p)-1));function c(p){return o.map(({pairs:f},m)=>{const d=p[m],g=d.map(()=>0),y=Ab(r[m],p);for(const{base:h,action:b,gain:k}of f){if(!d[h]||!d[b])continue;const _=k(p),x=_>0?d[h]*(d[b]*_/y):d[b]*(d[h]*_/y);g[h]-=x,g[b]+=x}return g})}function u(p){const f=cn(e,p);return i(p,f)?p.map(()=>0):Ir(e,c(f))}function l(p,f,m=1/64){const d=cn(e,p);if(i(p,d))return()=>p;const g=e.kind==="simplex"?kf(e,p):Fb(e,d);return s(p,f,m,d,c,g,{tolerance:2e-11})}return{field:u,solve:l,speed:a}}function Rb(e,n,t){const{field:r,solve:o,speed:s}=Zb(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}function Lb(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,a)=>{const c=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-c+i:i-c+o);return a&&(o=c,s=u),r+t*(c+u)}}function Db(e,n){return Mf(e,n,"ftrl")}function Mf(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:a,coordinates:c,supportStationary:u,supportAlignment:l,split:p}=Go(e);function f(g){const y=cn(e,g);if(u(g,y))return g.map(()=>0);const h=a.map(({pairs:b},k)=>{const _=y[k],x=_.map(()=>0);for(const{base:w,action:v,gain:z}of b){const S=_[w]*_[v]*z(y);x[w]-=S,x[v]+=S}return x});return Ir(e,h)}function m(g){const y=cn(e,g);if(!r&&u(g,y))return Array(t+1).fill(g);const h=r?void 0:l(g,y),b=ca(o),k=a.map(({pairs:v},z)=>{const S=y[z],I=v.filter(({base:E,action:j})=>S[E]>0&&S[j]>0),P=I.map(({base:E,action:j})=>Lb(S[E],S[j],n));return(E,j,T)=>{const $=T&&r?S.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!I.length)return S;let Z=!1;const F=I.map(({base:q,action:J,gain:H},te)=>{const me=H(j)+($?$[J]-$[q]:0);return me!==0&&(Z=!0),P[te](me,T)});if(!Z)return h?E.slice():E;if(I.length===1){const{base:q,action:J}=I[0],H=S.map(()=>0);return H[q]=Ze(-F[0]),H[J]=Ze(F[0]),H}const A=Ja(F[0],F[1],F[2]),R=At(A);return A.map(q=>q/R)}}),_=[g];let x=h?p(h(y)):y;function w(v,z){const S=k.map((I,P)=>I(x[P],v,z));return h?p(h(S)):S}for(let v=0;v<t;v++){const z=s==="prox"?w(x,!1):x;x=w(z,!0);const S=c(x);if(v===0&&!r&&i&&S.every((I,P)=>Math.abs(I-g[P])<1e-9)&&i(g))return Array(t+1).fill(g);_.push(S)}return _}const d=g=>g;return{field:f,sample:m,line:d,portrait:d}}function qb(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(a=>t||a.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function Ub(e,n,t){const r=i=>i.map((a,c)=>n[c]-t*a),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((a,c)=>a-i[c]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function zf(e,n,t){const r=cn(e,t).flat();return cn(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function Gb(e,n){const t=e.supportTies(),{on:r,support:o}=Ba(e,1),s=l=>r(o(cn(e,l))),i=l=>qb(l,n,e.kind==="simplex"),a=[];let c=!1;function u(l){const p=s(l);if(i(p))return;const f=p.encode(cn(e,l)),m=Ub(p,f,n),{points:d,incomplete:g}=yf(m);(g||!d.length)&&(c=!0);for(const y of d){if(s(y)!==p){c=!0;continue}const h=cn(e,y),b=p.encode(h);if(b.every((_,x)=>Math.abs(_-f[x])<1e-11))continue;const k=p.gains(h).map((_,x)=>b[x]+n*_);if(!tb(m,b,f)||!k.every((_,x)=>Math.abs(_-f[x])<=1e-10)||!p.gains(p.shares(k)).every(_=>Math.abs(n*_)<=1e-10)){c=!0;continue}a.some(_=>zf(e,y,_))||a.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const p=s(l.at(.5,.5));i(p)||(c=!0);for(const f of l.points)s(f)!==p&&u(f)}return{extra:a,rest:[...t.points,...a],restSets:t.sets,restIncomplete:c}}function Bb(e,n){let t;const r=()=>t??=Gb(e,n.step),o=c=>r().extra.some(u=>zf(e,c,u)),{rest:s,restSets:i,restIncomplete:a}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:a,...Mf(e,n,"prox",o)}}function xu(e,n,t,r,o){function s(f){const{gain:m,action:d,base:g}=n[f];return m(t)+(o?o[d]-o[g]:0)}const i=s(0);let a=0,c=1,u=i,l=0;if(e.length===3){const f=s(1),m=s(2),d=[(0-i-f)/3,(i-m)/3,(f+m)/3],g=r===void 0?d:e.map((h,b)=>h+r*d[b]),y=g.findIndex((h,b)=>h<0&&(r!==void 0||e[b]<=0));if(y<0)return g;a=y===0?1:0,c=y===2?1:2,u=y===0?m:y===1?f:i,l=e[y]/2}const p=e.map(()=>0);if(r===void 0)(u>0&&e[a]>0||u<0&&e[c]>0)&&(p[a]=-u/2,p[c]=u/2);else{const f=r*u/2;p[a]=Math.max(0,e[a]+l-f),p[c]=Math.max(0,e[c]+l+f),p[a]||(p[c]=1),p[c]||(p[a]=1)}return p}function Sf(e){const n=At(e);return n===1?e:e.map(t=>t/n)}function Pf(e){const n=xf(e,xu);function t(r,o,s){return n.groups.map(({pairs:i},a)=>Sf(xu(r[a],i,r,o,s&&r[a].map(s))))}return{...n,update:t}}function Jb(e){if(e.kind==="square"){const[n,t]=e.low;if(n===-t&&e.high[0]===t&&e.high[1]===n)return 2*Math.PI/Math.abs(n)}if(e.kind==="simplex"){const{delta:n,differences:t}=e,r=n(1,0,0);if([0,1,2].every(o=>n((o+1)%3,o,o)===r&&n((o+2)%3,o,o)===-r))return 2*Math.PI/(Math.sqrt(3)*Math.abs(t[1][0][0]))}return 1/0}function Vb(e){const{field:n,speed:t,rates:r,constant:o,update:s,alignFor:i,split:a,coordinates:c}=Pf(e),u=Jb(e);function l(p,f,m=1/64){if(n(p).every(S=>S===0))return()=>p;const d=cn(e,p);if(o)return S=>S<=0?p:c(s(d,Math.min(S,f)));const g=i(p,d)??(S=>S.flat());let y=!1,h;const b=Co(S=>(S.some(I=>I<0)&&(y=!0),g(r(a(S)))));function k(S,I){if(S===h)return S;const P=I/2;if(I*t<=.25){y=!1;const E=b(S,I);if(E.every((j,T)=>j===S[T])&&r(a(S)).every(j=>j.every(T=>T===0)))return h=S;if(!y&&E.every(j=>j>=0)){const j=b(b(S,P),P);if(!y&&j.every((T,$)=>T>=0&&Math.abs(T-E[$])<=2e-12*Math.max(.001,T,S[$]))){const T=j.map(($,Z)=>Math.max(0,$+($-E[Z])/15));return g(a(T).map(Sf))}}if(I*t<=1e-8)return g(s(a(S),I))}return k(k(S,P),P)}const _=Math.min(f,2*u),x=Da(p,_,lf(Math.min(m,u/256),_,.25/t),g(d),k,S=>c(a(S)));if(f<=2*u)return x;const w=S=>{const I=Math.min(S,f);return x(I<=2*u?I:u+I%u)},v=e.kind==="square";return At(p.map(S=>(S-(v?.5:1/3))**2))<=(v?.25:1/6)&&(w.period=u),w}return{field:n,solve:l,speed:t}}function Wb(e,n,t){const{field:r,solve:o,speed:s}=Vb(e);return{field:r,...pt(n,t,i=>o(i,n),Math.max(18,9*s))}}function Kb(e,{step:n,iterations:t,noise:r,randomSeed:o}){const{field:s,update:i,alignFor:a,split:c,coordinates:u}=Pf(e);function l(f){if(!r&&s(f).every(b=>b===0))return Array(t+1).fill(f);const m=ca(o),d=r?()=>r*(m()-.5)*Math.sqrt(12):void 0;let g=cn(e,f);const y=!r&&a(f,g);y&&(g=c(y(g)));const h=[f];for(let b=0;b<t;b++)g=i(g,n,d),y&&(g=c(y(g))),h.push(u(g));return h}const p=f=>f;return{field:s,sample:l,line:p,portrait:p}}function Hb(e,n){if(!e.rest)return{rest:[],restSets:[]};if([Us,Gs,Bs,Vs,Js].includes(e.engine))return{rest:n.ne,restSets:n.sets};const{points:t,sets:r}=n.supportTies();return{rest:t,restSets:r}}const Yb=(e,n)=>{if(e.engine===Ea)return fb(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===Oa)return ib(n,e.lambda,e.horizon,e.resolution,e.rest);const t=e.method==="flow"&&e.flow==="custom"?"Custom expressions are saved as text only. Dynamics are unavailable.":e.method==="flow"&&e.flow==="may"&&e.engine!==Os?"Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.":e.engine===$o?"Dynamics are unavailable.":"",r=a=>a;if(t)return{diagnostic:t,field:()=>[],sample:()=>[],line:r,portrait:r,rest:[],restSets:[]};if(e.engine===$a)return Bb(n,e);const o=Hb(e,n);if(e.engine===Js)return{diagnostic:t,...o,...Tb(n,e.horizon,e.resolution)};if(e.engine===Na)return{diagnostic:t,...o,...Db(n,e)};if(e.engine===Vs)return{diagnostic:t,...o,...Kb(n,e)};if(e.engine===Bs)return{diagnostic:t,...o,...Wb(n,e.horizon,e.resolution)};if(e.engine===Os)return{diagnostic:t,...o,...Rb(n,e.horizon,e.resolution)};if(e.engine===Gs)return{diagnostic:t,...o,...vb(n,e.horizon,e.resolution)};if(e.engine===Us)return{diagnostic:t,...o,...hb(n,e.horizon,e.resolution)};if(e.engine===Ia)return{diagnostic:t,...o,...ub(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...o,...H1(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...o,...V1(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...o,...nb(n.gains,e.horizon,e.resolution,e.engine===Pa)};const{low:s,high:i}=n;return{diagnostic:t,...o,field:([a,c])=>[a*(1-a)*On(c,s[0],i[0]),c*(1-c)*On(a,s[1],i[1])],...B1(e.horizon,e.resolution,s,i,e.engine===Sa)}};function Xb(e=1/0){let n="",t="",r,o;return(s,i=!1)=>{const{game:a,method:c,flow:u,expr:l,lambda:p,temp:f,horizon:m,resolution:d,rule:g,step:y,iterations:h,noise:b,randomSeed:k,rest:_}=s,x=JSON.stringify([a.kind,a.payoffs]);n!==x&&(r=q1(a),n=x,t="");const w={engine:ja(a,s),method:c,flow:u,expr:l,lambda:p,temp:f,horizon:m,resolution:d,rule:g,step:y,iterations:h,noise:b,randomSeed:k,rest:_},v=JSON.stringify([w,s.orbits,s.starts]),z=s.p.join(","),S=t!==v||o.timedOut&&(i||o.at!==z)||o.unresolved&&o.at!==z;if(S){const I=Yb(w,r),P=s.orbits&&!I.diagnostic;o={...I,...r,active:P,seeds:s.starts,paths:[],track:[],at:""},t=v}if(o.at!==z){let I=!1;const P=j=>{if(I)return[];const T=o.sample(j);return T.length||(I=!0),e!==1/0&&o.drawingLimited&&o.portrait(T),T},E=U1(i?1/0:e,()=>({paths:S&&o.active?s.starts.map(P):o.paths,track:o.active?P(s.p):[s.p]}));o=I?{...o,at:z,active:!1,unresolved:!0,paths:[],track:[s.p],nonunique:!1}:E?{...o,at:z,...E,nonunique:!!o.nonuniqueFor&&(o.nonuniqueFor(E.track)||E.paths.some(o.nonuniqueFor))}:{...o,at:z,active:!1,timedOut:!0,paths:[],track:[s.p],nonunique:!1}}return o}}const Qb=e1()??Rl(),M={...Qb,...n1(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:Et,discrete:rn,end:Nt,history:Tt,currentRule:ey,ink:Ts,atTime:ny}=qo(M),Of=Xb(4e3);let ne=Of(M);function oa(e=!1){ne=Of(M,e)}const tn=()=>M.game.kind,If=()=>tn()==="square",Xt=()=>tn()==="prism",Je=()=>tn()==="simplex",Wa=()=>If()||Je(),Mn=()=>$t[tn()][2],Ef=()=>M.game.payoffs,ty=()=>Ef().length,Rr=e=>"("+e.map(n=>we(n,M.precision)).join(", ")+")",ry=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[M.mode],Ka=()=>M.mode==="experiment"?"Animation":M[M.mode];let _u=0;function kn(){clearTimeout(_u),_u=window.setTimeout(()=>Wl(M),120)}window.addEventListener("pagehide",()=>Wl(M));function Nf(e){const[n,t]=e.split(".");if(t===void 0)return[M,n];if(n==="style")return[M.styles[M.layer],t];if(n==="p"||n==="axes"||n==="expr")return[M[n],t];throw new Error("Unknown control "+e)}function $n(e){const[n,t]=Nf(e);return Reflect.get(n,t)}function Vr(e,n){const[t,r]=Nf(e);e==="group"&&M.group==="custom"&&(M.customList=M.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&M.group==="custom"&&(M.starts=M.customList??[M.p.slice()]),M.group==="interior"&&(M.dz=Math.min(M.dz,.49)),M.starts=Is(M),M.highlight=0)}function ir(e){e.style.setProperty("--amount",Ji(xe((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function oy({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,k,_=e){return qe("gs-segs",Object.entries(k).map(([x,w])=>pn(Le(w,()=>_(b,typeof $n(b)=="number"?+x:x),""),String($n(b))===x)))}function a(b,k,_){const x=pn(Le(b,_,"gs-switch"),k);return x.append(K("i")),x}function c(b,k,_=e){return a(k,!!$n(b),()=>_(b,!$n(b)))}function u(b,k=no(b)){return a(k,Et(b),()=>n(b))}const l=(b,k)=>b?K("label","ga-field",K("span","ga-label",b),k):k;function p(b,k,_,x=e,w=""){const v=K("select","cursor-interaction");v.dataset.key=b,sn(v,k||w);for(const[z,S]of Object.entries(_)){const I=K("option","",S);I.value=z,v.append(I)}return v.value=String($n(b)),v.onchange=()=>x(b,typeof $n(b)=="number"?+v.value:v.value),l(k,K("span","ga-select",v,tr("chevron")))}function f(b,k,_,x,w,v,z="any"){const S=K("input");return S.type=_,S.value=String(k),sn(S,b),_==="number"?(S.min=String(w),S.max=String(v),S.step=String(z),S.required=!0):S.maxLength=80,S.onchange=()=>{if(_==="number"&&!S.checkValidity()){S.reportValidity(),S.value=String(k);return}_==="number"&&x(S.valueAsNumber)},S}function m(b,k,_,x,w="any",v=e){const z=f(k,$n(b),"number",S=>v(b,S),_,x,w);return z.dataset.key=b,z.onchange=()=>{if(!z.checkValidity()){Wn(k+" must be between "+_+" and "+x+(w===1?" in whole numbers.":".")),z.value=String($n(b));return}const S=z.valueAsNumber,I=()=>Kt.contains(document.activeElement)?document.activeElement:null;S!==$n(b)&&(v===e&&!["height","width"].includes(b)?(Vr(b,S),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),kn(),Wn(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const P=I(),E=P?.dataset.key;P?.tagName!=="BUTTON"&&z.isConnected&&(s(),E&&an('[data-key="'+E+'"]')?.focus({preventScroll:!0}))})):v(b,S))},l(k,z)}function d(b,k,_="",x){const w=f(k,$n(b),"text",()=>{});return w.placeholder=_,w.dataset.key=b,w.oninput=()=>{Vr(b,w.value),x?x():t(),kn()},l(k,w)}function g(b,k,_,x,w,v){const z=sn(K("input"),k);return z.type="range",z.min=String(_),z.max=String(x),z.step=String(w),z.value=String($n(b)),ir(z),z.dataset.key=b,z.oninput=()=>{ir(z),v(z.valueAsNumber)},z}function y(b,k,_,x,w=1,v="",z){const S=K("output","",$n(b)+v);S.dataset.read=b;const I=g(b,k,_,x,w,P=>{Vr(b,P),S.textContent=P+v,z?z():t(),kn()});return K("label","ga-setting",$e(K("span","ga-label",k),S),I)}function h(b,k=no(b)){return pn(Le("",()=>n(b),"gs-action gs-plain",Et(b)?"eye":"off",(Et(b)?"Hide ":"Show ")+k.toLowerCase()),Et(b))}return{segments:i,switchButton:a,toggle:c,layerToggle:u,label:l,dropdown:p,input:f,num:m,textField:d,range:g,slide:y,eye:h}}const ko=e=>Object.fromEntries(e.map(n=>[n,n]));function sa(e){const n=K("i","ga-marker");if(n.dataset.marker=M.styles[e].marker,n.style.color=Ts(e),e==="sink"){const t=K("i","ga-pair",n,n.cloneNode());return t.style.color=Ts(e),t}return n}function no(e){return rn()&&e==="field"?M.rule==="pg"?"Projection drift":"Replicator drift":rn()&&e==="rest"?"Fixed points":Do[e][0]}function $f(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function jf(e,n,t=!1){if(n.diagnostic)return n.diagnostic;if(n.unresolved)return"Best Response could not resolve the sequence of switches. Try a shorter horizon or a different starting point.";if(n.timedOut)return"Orbit calculation stopped. Try a shorter horizon or fewer starting points.";const{history:r,discrete:o,show:s}=qo(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.nonunique&&i.push("Nonunique solutions. GameSeer shows one reproducible trajectory per starting point."),n.active&&n.drawingLimited){const a=c=>n.drawingLimitedFor?.(c,r()||t)??!0;(s("trace")&&a(n.track)||!r()&&s("orbits")&&n.paths.some(a))&&i.push(e.method==="flow"&&e.flow==="br"?e.game.kind==="cube"?"GameSeer approximates very rapid cycles and omits some turns from the drawing. Shorten the time horizon for more detail.":"Some rapid switches may be missing from the drawing. Playback positions and CSV samples use the full solution.":"Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function sy(e,n){const{discrete:t}=qo(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.unresolved?jf(e,n):n.timedOut?"Calculation stopped. Run again to export the complete trajectory.":n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash and sink equilibria are included. "+n.diagnostic:n.restIncomplete?$f(t()):t()?"Includes Nash equilibria, sink equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria, sink equilibria and rest points of the selected dynamics.":"Nash and sink equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function ys(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function iy(){return ne.binaryGains.map((e,n)=>{const t=Mn().filter((a,c)=>n!==c),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return ys([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function ay(){const e=qe("ga-eq"),n=rn()?M.rule:M.flow;function t(a,c=!1){const u=qe("ga-block"+(c?" ga-subblock":""));for(const[l,p]of a)u.append(Wi(K("i"),l+(n==="br"&&!c?" ∈":" =")),Wi(K("span","ga-math"),p));e.append(u)}const r=a=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[a];function o(a,c,u){const l=a+"(1 − "+a+")",p="ℓ("+a+")";switch(n){case"rep":return l+" "+c;case"may":return l+" "+c+" / "+u;case"entropy":return l+" ["+c+" − λ "+p+"]";case"imit":return"σ("+p+" + "+c+"/T) − "+a;case"logit":return"σ("+c+"/T) − "+a;case"br":return"B("+c+") − "+a;case"smith":return"(1 − "+a+") ["+c+"]₊ − "+a+" [−"+c+"]₊";case"bnn":return"(1 − "+a+")² ["+c+"]₊ − "+a+"² [−"+c+"]₊";case"projection":return"Π_{T("+a+")}("+c+" / 2)";case"pg":return"Π_{[0,1]}("+a+" + η "+c+" / 2)";case"ftrl":return p+" + η "+c;case"prox":return p+" + η "+c+"^+";default:return""}}function s(a,c,u){return[n==="pg"?a+"⁺":rn()?"ℓ("+a+"⁺)":r(a),o(a,c,"ū"+["₁","₂","₃"][u])]}if(!Xt()&&!Je()){const a=iy(),c=Mn().map(u=>"Δv_"+u);t(Mn().map((u,l)=>s(u,c[l],l))),t(a.map((u,l)=>[c[l],u]),!0)}else{const[a]=ne.matrices,c=Je()?ze(3).map(d=>ys(Mn().map((g,y)=>[a[3*d+y],g]))):ze(3).map(d=>ys([[a[2*d+1]-a[2*d],"y"],[a[2*d],""]])),u=Je()?Mn():["p","q","(1 − p − q)"],l=["₁","₂","₃"],p=u.map((d,g)=>d+"u"+l[g]).join(" + "),f=Mn().slice(0,Je()?3:2).map((d,g)=>{const y=l[g],h=rn()?d+"⁺":r(d);switch(n){case"rep":case"may":return[h,d+" (u"+y+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[h,d+" (v"+y+" − v̄)"];case"bnn":return[h,"g"+y+" − "+d+" Σⱼ gⱼ"];case"smith":return[h,"Σⱼ (mⱼ g"+y+"ⱼ − "+d+" gⱼ"+y+")"];case"br":return[h,"BR(u)"+y+" − "+d];case"projection":return[h,"[Π_{T(m)}(u)]"+y];case"pg":return[h,"[Π_Δ(m + η u)]"+y];default:return[h,"w"+y+" / Σⱼ wⱼ"+(rn()?"":" − "+d)]}});Xt()&&f.push(s("y","Δv_y",1)),t(f);const m=l.map((d,g)=>["u"+d,c[g]]);if(["rep","may","bnn"].includes(n)&&m.push(["ū",p]),n==="entropy"&&m.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",p.replaceAll("u","v")]),(n==="imit"||n==="logit")&&m.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&m.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&m.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),(n==="ftrl"||n==="prox")&&m.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),ne.kind==="prism"){const[d,g,y]=ne.gains.g;m.push(["Δv_y",ys([[d-y,"p"],[g-y,"q"],[y,""]])])}t(m,!0),(["entropy","imit","smith","projection"].includes(n)||rn())&&e.append(Ie(Je()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const i=M.game.coordinates.split(",");return e.append(Ie(Mn().map((a,c)=>a+" = Pr("+i[c][0].toUpperCase()+i[c].slice(1)+")").join("  ·  "))),!Je()&&["entropy","imit","ftrl","prox"].includes(n)&&e.append(Ie("ℓ(t) = log(t / (1 − t))")),n==="projection"&&e.append(Ie("Π projects onto the tangent cone T. A share at zero can grow but cannot decrease.")),n==="br"&&(Je()||e.append(Ie("B(d) is {0} for d < 0, [0, 1] for d = 0 and {1} for d > 0.")),(Je()||Xt())&&e.append(Ie("BR(u) contains all mixtures over actions with maximal payoff. Its components use the same mixture.")),e.append(Ie("At ties, GameSeer chooses the closest admissible target in full strategy shares. Nash equilibria stay fixed."))),n==="pg"&&e.append(Ie(Xt()||Je()?"Π is Euclidean projection. Δ is the probability simplex.":"Π clips each share to [0, 1].")),n==="entropy"&&e.append(Ie("Setting λ to 0 recovers the replicator dynamics.")),!Je()&&["logit","imit"].includes(n)&&e.append(Ie("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(Ie("[a]₊ = max(a, 0)")),e}function cy(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:a,num:c,textField:u,toggle:l,layerToggle:p}=e,{open:f,toTab:m,toggleFly:d,change:g,update:y,inspector:h,resetTime:b,repaint:k}=n;let _=tn(),x=[],w="",v=null,z={adjT:6};const S=()=>v?.kind??tn();let I=0,P=0;const E=()=>M.game.preset??M.game,j=new Map;function T(D=!1){D?j.clear():j.set(E(),{game:M.game,heading:M.heading,axes:M.axes,expr:M.expr,p:M.p,file:M.file}),v=null,I=0,x=[],M.customList=void 0}function $(D){if(v=null,D==="games")_=tn();else{if(D==="new"){const U="Untitled "+$t[_][0],B=new Set([M.game.name,...Array.from(j.values(),Y=>Y.game.name)]);let G=U;for(let Y=2;B.has(G);Y++)G=U+" ("+Y+")";v=Rg(_,G)}w=(v??M.game).name,x=structuredClone((v??M.game).payoffs),P=v?0:I,z={adjT:M.game.kind==="cube"?M.game.adjT??6:6}}}const Z=(D=tn())=>({R:D==="square"||D==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:D==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function F(D){const U=M.mode;A(D),m(U==="explore"?"Game":Ka())}function A(D){if(D===E())return;b(),T();const U=j.get(D);M.horizon===Di(M.game.preset)&&(M.horizon=Di(typeof D=="string"?D:D.preset)),M.game=U?.game??(typeof D=="string"?Gi(D):D),M.file=U?.file??Gr(M.game.name),M.axes=U?.axes??[...Mn()],M.heading=U?.heading??"",M.expr=U?.expr??Mn().map(()=>""),M.p=U?.p??(typeof D=="string"?st[D].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[D.kind]),Object.assign(M,{group:"sample",highlight:0,...za(tn()),eqIndex:60,view:"phase"}),M.starts=Is(M)}function R(){const D=qe("ga-games");for(const[G,[Y,ae,,ge]]of Object.entries($t)){const ye=Ne(null,"svg",{viewBox:G==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});Ne(ye,"path",{d:ge,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const dn=Le("",()=>{_=G,h()},"");dn.append(ye,K("span","",Y)),be(dn,"data-tooltip",ae),D.append(pn(dn,_===G))}se(Te("Game type"),D,vt("New game",()=>f("new"),"edit"));const U=new Set;for(const{game:G}of j.values())!G.preset&&G.kind===_&&U.add(G);if(!M.game.preset&&tn()===_&&U.add(M.game),U.size){const G=qe("ga-list");for(const Y of U){const ae=Le(Y.name,()=>F(Y),"");ae.append(tr(Y===M.game?"check":"caret")),G.append(pn(ae,Y===M.game))}se(Te("Your games"),G,Ie("Save each game to reopen it in another session."))}const B=qe("ga-list");for(const G of Object.keys(st))if(st[G].shape===_){const Y=st[G],ae=G===M.game.preset?M.game:j.get(G)?.game,ge=Le((ae?.name??Y.name)+(ae&&Yr(ae)?" · edited":""),()=>F(G),"");ge.append(tr(G===M.game.preset?"check":"caret")),B.append(pn(ge,G===M.game.preset))}se($e(Te("Examples"),Ie($t[_][1])),B),_===tn()&&se(Le("Edit current game",()=>f("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function q(D){return(D<0?"−":D>0?"+":"")+Math.abs(D)}function J(D,U){U?P=D:I=D,pi(".ga-faces button").forEach((B,G)=>pn(B,G===D));for(const B of pi(".ga-matrices table"))B.inert=Number(B.dataset.face)!==D}function H(D=!1){if((D?S():tn())!=="cube")return null;const U=sn(qe("gs-segs ga-faces"),"Player 3 action");return be(U,"role","group"),Z("cube").T.forEach((B,G)=>{U.append(pn(Le(B,()=>J(G,D),""),G===(D?P:I)))}),U}function te(D=-1,U=0){const B=D>=0,G=B?S():tn(),Y=G==="cube",ae=B?x:Ef(),{payoffIndex:ge}=lt(G),{R:ye,C:dn,T:xn}=Z(G),Xn=Y?xn[U]:"",Ve=B?"Player "+(D+1)+" payoffs":"Payoffs",pe=sn(K("table","gs-pay"+(B?" ga-editgrid":"")),Ve+(Y?" · "+Xn:""));Y&&(pe.dataset.face=String(U),pe.inert=U!==(B?P:I));const We=K("th");be(We,"aria-hidden",!0);const en=(vn,Mt)=>{const Jn=K("th","",vn);return Jn.scope=Mt,Jn},An=K("tbody");pe.append(K("thead","",K("tr","",We,dn.map(vn=>en(vn,"col")))),An);for(let vn=0;vn<ye.length;vn++){const Mt=K("tr","",en(ye[vn],"row"));for(let Jn=0;Jn<dn.length;Jn++){const Qn=ge(vn,Jn,U),Fn=K("td");if(B){const mt="Player "+(D+1)+", "+ye[vn]+", "+dn[Jn]+(Y?", "+Xn:""),In=t(mt,ae[D][Qn],"number",()=>{},-999,999);In.onchange=null,In.oninput=()=>{x[D][Qn]=In.checkValidity()?In.valueAsNumber:NaN},Fn.append(In)}else if(Je())Fn.append(q(ae[0][Qn]));else if(Y)Fn.className="ga-triple",Fn.append("("),ae.forEach((mt,In)=>{In&&Fn.append(", "),Fn.append(K("span","",String(mt[Qn]).replace("-","−")))}),Fn.append(")");else{const mt=q(ae[0][Qn]),In=q(ae[1][Qn]);Fn.append(K("b","",mt),", ",K("em","",In)),mt.length+In.length>8&&(Fn.style.fontSize=".86em")}Mt.append(Fn)}An.append(Mt)}return pe}function me(D=-1){return(D>=0?S():tn())!=="cube"?te(D):qe("ga-matrices",te(D,0),te(D,1))}function Ae(){if(v||M.game.preset!=="adjacent")return;const D=s("t",t("Parameter t",z.adjT,"number",B=>{z.adjT=B},-100,100)),U=Le("Fill from parameter",()=>{x=structuredClone(st.adjacent.a),x[2][6]=z.adjT,h()},"ga-soft","matrix");se(Te("Game parameter"),wn(D,U))}function Ue(D){const U=K("i","ga-player");return U.dataset.player=String(D+1),be(U,"aria-hidden",!0),U}function dt(){const D=t("Game name",w,"text",()=>{});D.required=!0,D.oninput=()=>{w=D.value},se(s("Game name",D),H(!0)),Ae();for(let U=0;U<x.length;U++){const B=Te(x.length===1?"Payoff matrix":"Player "+(U+1)+" payoffs");x.length!==1&&B.prepend(Ue(U)),se(B,me(U))}se(wn(Le(v?"Zero payoffs":M.game.preset?"Preset":"Revert",()=>{const U=v??(M.game.preset?Gi(M.game.preset):M.game);x=structuredClone(U.payoffs),v||(w=U.name),z={adjT:6},h()}),Le("Randomize",()=>{x=x.map(U=>U.map(()=>Math.floor(Math.random()*9)-4)),h()},"ga-soft","dice")),wn(Le("Cancel",()=>f(v?"new":"edit")),vt(v?"Create game":"Apply",Ge)),Ie("Save applies these edits and downloads the experiment as JSON."))}function Ge(){const D=w.trim()||v?.name||"";if(!Tl.safeParse(D).success)return Wn("Enter a game name of 1–80 characters."),!1;if(x.flat().some(Y=>!Number.isFinite(Y))){Wn("Complete every payoff field with a number between −999 and 999.");const Y=an(".ga-editgrid input:invalid"),ae=Y?.closest("table");return ae?.inert&&J(Number(ae.dataset.face),!0),Y?.focus(),!1}const U=!!v,B=structuredClone(x),G=U||JSON.stringify(M.game.payoffs)!==JSON.stringify(B);return v&&A(v),I=P,(U||D!==M.game.name&&[Gr(M.game.name),"gameseer",M.game.name,""].includes(M.file))&&(M.file=Gr(D)),M.game.name=D,M.game.payoffs=B,M.game.kind==="cube"&&M.game.preset==="adjacent"&&(M.game.adjT=z.adjT),G&&(M.group==="sample"&&(M.starts=Is(M)),b()),m("Game"),!0}function zn(D){b(),M.p=D.slice(),Rt(),k(),kn()}function Rt(){for(const B of pi("[data-coordinate]")){const G=Number(B.dataset.coordinate),Y=M.p[G];B!==document.activeElement&&B.valueAsNumber!==Y&&(B.value=B.type==="number"?we(Y,5).toFixed(Math.max(2,String(we(Y,5)).split(".")[1]?.length||0)):String(Y)),B.type==="range"&&ir(B)}const D=an("[data-third]");D&&(D.textContent=String(we(1-M.p[0]-M.p[1],4)));const U=an("[data-live-result]");U&&(U.textContent=Rr(M.p))}function xt(D=!1){const U=qe("gs-sliders"),B=Te("Initial point");B.prepend(K("i","gs-point")),Mn().forEach((ge,ye)=>{const dn=K("span","",ge,K("sub","","0")),xn=pe=>{const We=M.p.slice();if(We[ye]=pe,Xt()&&ye<2&&We[0]+We[1]>1&&(We[1-ye]=1-pe),Je()){const en=(ye+1)%3,An=(ye+2)%3,vn=We[en]+We[An];We[en]=xe(we((1-pe)*(vn>0?We[en]/vn:.5),6),0,1-pe),We[An]=Math.max(0,1-pe-We[en])}zn(We)},Xn=a("p."+ye,"Initial "+ge,0,1,.001,xn),Ve=t("Initial "+ge+" value",M.p[ye].toFixed(2),"number",xn,0,1);Ve.oninput=()=>{Ve.checkValidity()&&xn(Ve.valueAsNumber)},Ve.onblur=()=>{Ve.value=String(we(M.p[ye],5))},Ve.onchange=()=>{Ve.checkValidity()||(Ve.value=String(M.p[ye]))},Xn.dataset.coordinate=String(ye),Ve.dataset.coordinate=String(ye),U.append(qe("gs-start",dn,Xn,Ve))});const G=K("output");G.dataset.third="";const Y=Xt()?Ie(["Pr("+Z().R[2]+") = 1 − p",K("sub","","0")," − q",K("sub","","0")," = ",G]):null,ae=$e(B,D?sn(on("Settings",()=>m("Points"),"settings"),"Settings for initial points"):on("Random",()=>{const ge=Mn().map(()=>we(Math.random(),2));Xt()&&ge[0]+ge[1]>1&&(ge[0]=we(1-ge[0],2),ge[1]=we(1-ge[1],2)),zn(Je()?lt(tn()).safe(ge):ge)},"dice"));se(ae,U,Y),Rt()}const ao=()=>M.flow==="may"?_a:Sl;function Lt(){const D=Je()?null:qe("ga-players",ze(ty()).map(ye=>K("span","",Ue(ye),"Player "+(ye+1))));se($e(Te("Payoff matrix"),on("Edit",()=>f("edit"),"edit")),qe("ga-paywrap",H(),me(),D)),se($e(Te("Dynamics"),sn(on("Settings",()=>m("Dynamics"),"settings"),"Settings for dynamics")),rn()?r("rule","",Ss,g,"Learning rule"):r("flow","",ao(),g,"Dynamics")),xt(!0);const U=Le(ne.ne.length===1&&!ne.sets.length?"Nash equilibrium":"Nash equilibria",()=>m("Analysis"),"");U.prepend(sa("ne"));const B=ne.sets.find(ye=>ye.region===ne.kind),G=B?B.name:ne.sets.length?ne.ne.length?ne.ne.length===1&&ne.sets.length===1&&!ne.sets[0].area?ne.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":ne.ne.length+" isolated + continuum":"Continuum":ne.ne.length===1&&Wa()?Je()&&ne.ne[0].every(ye=>ye===1/3)?"(⅓, ⅓, ⅓)":Rr(ne.ne[0]):ne.ne.length?ne.ne.length+" shown":"None found",Y=ne.sinks.length,ae=Le(Y===1?"Sink equilibrium":"Sink equilibria",()=>m("Analysis"),"");ae.prepend(sa("sink"));const ge=ne.sinks.every(ye=>!ye.vertices.length)?"Off triangle":Y===1?_t(ne.sinks[0].profiles.length,"profile"):Y+" sets";se(qe("ga-nash",U,K("span",ne.sets.length?"ga-count":"",G),o("ne")),qe("ga-sink",ae,K("span","ga-count",ge),o("sink"))).classList.add("ga-bottom")}function Nr(){const D=rn(),U=!D&&M.flow==="custom";se(qe("ga-mode",K("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),D?r("rule","Learning rule",Ss):r("flow","Dynamics",ao())),D?se(wn(c("step","Step size η",1e-4,2),c("iterations","Iterations",1,1e3,1)),wn(c("noise","Noise amplitude",0,10),c("randomSeed","Seed",1,9999,1))):(U&&se(Te("Vector field"),...Mn().map((B,G)=>u("expr."+G,"V"+B,M.game.preset==="pennies"&&!Yr(M.game)?G===0?"x (1−x) (4y−2)":"y (1−y) (2−4x)":"Component "+B)),St("Expression editor only. Inputs stay unevaluated.")),se(M.flow==="entropy"?c("lambda","Regularization weight λ",0,100):["logit","imit"].includes(M.flow)?c("temp","Temperature T",.01,100):null,wn(c("horizon","Time horizon",.1,100),c("resolution","Samples",50,Fl,1)))),U||se(Te(D?"Update rule":"Equations of motion"),ay()),se($e(on("Calculation options",()=>m("Analysis"),"settings"),vt("Update graph",()=>{b(),y(),Wn(U?"Custom field stored for this experiment.":"Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function Gn(D){return D.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(B=>B.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(B=>B.split(/[,\s]+/).map(Number))}function lr(){xt();const D={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},U=se($e(Te("Additional initial points"),o("start")),r("group","",D,g,"Initial point generator"));if(M.group==="random"&&U.append(wn(c("number","Count",1,bt,1),c("seed","Seed",1,9999,1)),on("Resample",()=>g("seed",M.seed%9999+1),"dice")),["grid","interior"].includes(M.group)){const G=M.group==="interior",Y=Mn().slice(0,Je()?2:3).map((ae,ge)=>c((G?["ix","iy","dz"]:["dx","dy","dz"])[ge],"d"+ae,.025,G?.49:1));U.append(wn(...Y.slice(0,2))),Y.length>2&&U.append(wn(...Y.slice(2))),G&&U.append(Ie("Half-step offsets · spacing 2d"))}if(M.group==="custom"){const G=sn(K("textarea"),"Custom initial points");G.rows=3,G.maxLength=bt*100,G.value=M.starts.map(Y=>Y.join(", ")).join(`
`),U.append(Ie("One point per line · "+Mn().join(", ")),G,wn(Le("Add current",()=>{if(Gn(G.value).length>=bt)return Wn("The list can contain up to "+bt+" points.");G.value+=(G.value.trim()?`
`:"")+M.p.join(", ")}),vt("Apply list",()=>{const Y=Gn(G.value);if(Y.length>bt||!Y.every(lt(tn()).validPoint))return Wn("Use up to "+bt+" valid points in "+Mn().length+" coordinates"+(Xt()?" with p + q ≤ 1.":Je()?" with p + q + r = 1.":"."));M.starts=Y,M.highlight=0,y()})))}const B=ne.seeds.length;if(B){M.highlight=xe(M.highlight,0,B-1);const G=Object.fromEntries(ne.seeds.map((Y,ae)=>[ae,ae+1+"   "+Rr(Y)]));se($e(Te("Highlight a point"),Ie(B+(B===bt?" points (max)":" points"))),wn(r("highlight","",G,(Y,ae)=>{M.highlight=Number(ae),zn(ne.seeds[M.highlight]),h()},"Point index"),Le("Use point",()=>{zn(ne.seeds[M.highlight]),h()})),M.group!=="custom"?on("Edit as a list",()=>{M.group="custom",M.highlight=0,y()},"edit"):null)}se($e(on("Orbit settings",()=>m("Dynamics"),"settings"),on("Show layers",()=>d("layers"),"layers"))).classList.add("ga-bottom")}function Bn(D){if(!D.length)return Ie("No points found.");const U=qe("ga-coords"),B=G=>Le(Rr(G),()=>zn(G),"ga-soft","target","Use as initial point");if(U.append(...D.slice(0,12).map(B)),D.length>12){const G=Le("Show "+(D.length-12)+" more",()=>{const Y=D.slice(12).map(B);G.replaceWith(...Y),Y[0].focus()});U.append(G)}return U}function $r(D,U=!1){const B=U&&rn(),G=Ul(D.name,B);if(D.region===ne.kind)return qe("ga-point-set",$e(K("h3","",G),Ie(D.formula)));let Y=M.eqIndex,ae=Y;const ge=()=>D.at(Y/100,D.area?ae/100:void 0),ye=a("eqIndex",D.area?G+" first coordinate":B?"Point on fixed set":U?"Point on rest segment":"Point on equilibrium curve",0,100,1,xn=>{Y=xn,M.eqIndex=xn,zn(ge())}),dn=D.area?a("eqIndex",G+" second coordinate",0,100,1,xn=>{ae=xn,zn(ge())}):null;return qe("ga-point-set",$e(K("h3","",G),Ie(D.formula)),...(D.equations??[]).map(xn=>qe("ga-formula",xn)),ye,dn)}function _t(D,U){return D+" "+U+(D===1?"":"s")}function jr({profiles:D,vertices:U,edges:B,faces:G,whole:Y},ae){const ge=[_t(D.length,"profile")];if(Y)ge.push("whole "+(Je()?"triangle":tn()));else if(!U.length)ge.push("no symmetric span");else{const Ve=B.filter(([We,en])=>!G.some(An=>An.includes(We)&&An.includes(en))),pe=U.filter(We=>!B.some(en=>en.includes(We)));G.length&&ge.push(_t(G.length,"face")),Ve.length&&ge.push(_t(Ve.length,"edge")),pe.length&&Je()&&ge.push(_t(pe.length,"point"))}const{R:ye,C:dn,T:xn}=Z(),Xn=D.map(([Ve,pe,We],en)=>{const An=Je()?"("+(Ve+1)+", "+(pe+1)+")":[ye[Ve],dn[pe],xn[We]].filter(Boolean).join(", ");if(Je()&&Ve!==pe)return K("span","",An);const vn=ne.corners[Je()?Ve:U[en]];return Le(An,()=>zn(vn),"ga-soft","","Use "+Rr(vn)+" as initial point")});return qe("ga-point-set",$e(K("h3","","Sink "+(ae+1)),Ie(ge.join(" · "))),qe(tn()==="cube"&&Xn.length>2?"ga-profiles ga-pairs":"ga-profiles",Xn))}function fr(){se(Te("Calculate"),qe("ga-border",l("orbits","Orbits"),p("field"),l("rest",rn()?"Deterministic fixed points":"Rest points")),l("live","Live coordinates")),se($e(Te("Nash equilibria"),o("ne")),ne.ne.length||!ne.sets.length?Bn(ne.ne):null,...ne.sets.map(U=>$r(U))),se($e(Te("Sink equilibria"),o("sink")),...ne.sinks.map(jr),Ie(Je()?"Pairs give the two players’ actions. Only symmetric mixtures appear on the triangle.":"Each sink is a minimal set closed under better replies. Ties count in both directions.")),M.rest&&se($e(Te(no("rest")),o("rest")),ne.restIncomplete?St($f(rn())):null,ne.diagnostic?Ie("Unavailable for this choice of dynamics."):ne.rest.length||!ne.restSets.length&&!ne.restIncomplete?Bn(ne.rest):null,...ne.restSets.map(U=>ne.sets.includes(U)?U.region===ne.kind?Ie(rn()?"Every point is fixed.":"Every point is at rest."):Ie("Includes the "+U.name+" · "+U.formula):$r(U,!0))),ne.sets.some(U=>U.region===ne.kind)&&xt();const D=K("output","",Rr(M.p));D.dataset.liveResult="",se(qe("ga-line ga-numbers","Initial point",D,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),on("View data",()=>{M.exportTab="Data",f("export")},"export")).classList.add("ga-bottom")}return{startEditor:$,editorKind:S,applyEditor:Ge,leaveGame:T,shapeChoice:R,payoffEditor:dt,gamePage:Lt,dynamicsPage:Nr,pointsPage:lr,analysisPage:fr,movePoint:zn}}function uy(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:a}=n,{segments:c,toggle:u,layerToggle:l,label:p,dropdown:f,input:m,num:d,textField:g,slide:y,eye:h}=e;function b(){const w=qe("ga-layout"),v=M.width/M.height,z=()=>M.width>=M.height?we(M.width/M.height,2)+" ∶ 1":"1 ∶ "+we(M.height/M.width,2),S=u("locked","Lock aspect ratio"),I=K("output","",z());S.classList.add("ga-locked"),sn(S,"Lock aspect ratio"),S.insertBefore(I,S.lastChild);const P=No[M.format],E=P[1]===M.width&&P[2]===M.height?M.format:"custom";for(const[$,[Z,F,A]]of Object.entries(No)){const R=Le("",()=>{if($!=="custom"){const q=M.locked?we(F/v,3):A;if(q<30||q>500)return Wn("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");M.width=F,M.height=q}M.format=$,i()},"");R.dataset.layout=$,R.append(K("i"),K("span","",Z,K("small","",$==="custom"?"Set size":F+" × "+A))),w.append(pn(R,$===E))}const j=m("Width (mm)",M.width,"number",()=>{},30,500),T=m("Height (mm)",M.height,"number",()=>{},30,500);for(const $ of[j,T])$.oninput=()=>{if(!$.checkValidity())return;const Z=$===j?$.valueAsNumber:M.locked?we($.valueAsNumber*v,3):M.width,F=$===T?$.valueAsNumber:M.locked?we($.valueAsNumber/v,3):M.height;if(Math.min(Z,F)<30||Math.max(Z,F)>500)return Wn("Both dimensions must be between 30 and 500 mm.");Wn(),M.width=Z,M.height=F,M.format="custom";for(const A of w.querySelectorAll("button"))pn(A,A.dataset.layout===M.format);j!==$&&j.valueAsNumber!==Z&&(j.value=String(Z)),T!==$&&T.valueAsNumber!==F&&(T.value=String(F)),I.textContent=z(),kn()},$.onchange=()=>{const Z=$===j?M.width:M.height;$.valueAsNumber!==Z&&($.value=String(Z),Wn("Both dimensions must be between 30 and 500 mm."))};se(Te("Canvas size"),w,wn(p("Width (mm)",j),p("Height (mm)",T)),S,y("padding","Margins",0,18,1,"%")),se(Te("Appearance"),f("background","",ko(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),on("Use figure defaults",()=>{Object.assign(M,Zl(M.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),se($e(on("Plot layers",()=>o("layers"),"layers"),vt("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function k(){const w=u("labels","Show title");se(Te("Plot text"),g("heading","Title","Untitled plot",()=>{M.heading.trim()&&(M.labels=!0,pn(w,!0)),a()}),Ie("Use _ for subscripts and ^ for superscripts, as in x_0 or p^{12}."),w),Tt()?se(u("axisLabels","Axis labels"),wn(g("timeAxis","X axis",rn()?"Iteration":"Time"),g("probAxis","Y axis","Probability")),u("ticks","Tick labels"),d("ytick","Grid spacing y",.05,1)):If()?se(u("axisLabels","Axis labels"),wn(g("axes.0","X axis","x"),g("axes.1","Y axis","y")),u("ticks","Tick labels"),wn(d("xtick","Grid spacing x",.05,1),d("ytick","Grid spacing y",.05,1))):se(d("xtick","Grid spacing",.05,1),Te("Strategy history"),Ie("Variable names"),wn(...Mn().map((v,z)=>g("axes."+z,v,v)))),Tt()||se(l("payoffLabels")),se(y("points","Type size",8,20,.5," pt"))}function _(){const w=M.layer,v=M.styles[w],z=["ne","sink","rest","start","tracker"].includes(w),S=["payoffLabels","weight"].includes(w),I=Object.fromEntries(Object.keys(Do).map(Z=>[Z,no(Z)])),P=ne.diagnostic&&["trace","orbits","field","rest","tracker"].includes(w)?"Unavailable for this choice of dynamics.":!M.orbits&&["orbits","trace","tracker"].includes(w)||!M.rest&&w==="rest"?"Calculation disabled in Plot → Data":"";se($e(Te("Plot element"),h(w,I[w])),f("layer","",I,s,"Plot element"),P?Ie(P):w==="tracker"&&Et(w)?Ie("The marker shows the current position."):null,w==="trace"&&!Tt()?u("style.initial","Show initial point"):null);const E=qe("gs-palette"),j=["nbRed","nbGreen","nbBlue","purple","black","custom"];j.includes(v.ink)||j.unshift(v.ink);for(const Z of j){const F=Le("",()=>{M.mono=!1,v.scheme="Flat",s("style.ink",Z)},"","check",Ui[Z]);F.dataset.paint=Z,F.style.setProperty("--sw",Z==="custom"?v.custom:De(Z)),E.append(pn(F,Z===v.ink))}let T=null;if(v.ink==="custom"){const Z=sn(K("input","cursor-interaction"),"Custom color");Z.type="color",Z.value=v.custom;const F=sn(K("input"),"Hex color");F.type="text",F.maxLength=7,F.value=v.custom.toUpperCase(),F.spellcheck=!1;const A=E.lastElementChild,R=q=>{v.custom=q,M.mono=!1,v.scheme="Flat",A.style.setProperty("--sw",q),a(),kn()};Z.oninput=()=>{F.value=Z.value.toUpperCase(),R(Z.value)},F.oninput=()=>{const q="#"+F.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(q)&&(Z.value=q,R(q))},F.onblur=()=>{F.value=v.custom.toUpperCase()},T=qe("ga-line ga-swatch-row",Ie("Custom"),Z,F)}const $=w==="response";se($e(Te(S?"Text color":"Color"),Ie(M.mono?"Monochrome":v.scheme==="Flat"?Ui[v.ink]:v.scheme+" · time")),E,T,["trace","orbits"].includes(w)?c("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),$?y("style.size","Head size",5,26,1," pt"):y("style.size",z?"Marker size":S?"Text size":"Line weight",z?1:S?9:.25,z?13:S?20:5,z||S?.5:.25," pt"),z?f("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):S||$?null:c("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),se(u("mono","Monochrome"),$e(on("Restore style",()=>{Object.assign(M.styles[w],Ma()[w],{show:Et(w)}),i()},"rewind"),on("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function x(){se($e(Te("Orbit arrows"),on("Line styles",()=>{M.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),se($e(Te(no("field")),h("field")),c("origin",{grid:"Uniform grid",seeds:"Initial points"}),M.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const w=se($e(Te("Preference arrows"),h("response"))),v=sn(K("input"),"Preference arrow size"),z=K("output","",M.styles.response.size+" pt");v.type="range",v.min="5",v.max="26",v.value=String(M.styles.response.size),ir(v),v.oninput=()=>{M.styles.response.size=v.valueAsNumber,z.textContent=v.value+" pt",ir(v),a(),kn()},w.append(K("label","ga-setting",$e(K("span","ga-label","Head size"),z),v),$e("Payoff differences",h("weight"))),Je()&&w.append(Ie("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:k,stylePage:_,arrowsPage:x}}let je="",bn="",ut=!1,Bo=!1,Un=!1,zo=0,So=0,gn=null,_e=null,xo=0,Ei=0,qr=!0,Ht=null,yt=null;const Qs=oy({change:kr,layerSwitch:Xa,repaint:Er,resetTime:ei,transport:Jo,inspector:wt}),{segments:cs,toggle:ia,dropdown:vr,input:ly,num:fy,textField:py,range:dy,slide:my}=Qs,Tf={update:kt,inspector:wt,repaint:Er,resetTime:ei,change:kr,open:nr,toTab:er,toggleFly:ro},{startEditor:hy,applyEditor:gy,editorKind:by,leaveGame:Af,shapeChoice:yy,payoffEditor:Mu,gamePage:vy,dynamicsPage:wy,pointsPage:ky,analysisPage:xy,movePoint:zu}=cy(Qs,Tf),{layoutPage:_y,labelsPage:My,stylePage:zy,arrowsPage:Sy}=uy(Qs,Tf),vs=an("#experiment-file"),Su=an("#file-error");function Lo(e){Su.hidden=!e,Su.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const Po=()=>M.file.trim()||Gr(M.game.name);function Ff(){if(!((je==="edit"||je==="new")&&!gy()))try{Un&&(Yn(),Zt()),kn(),Kl(Ta(M),Po()+".json","application/json"),Lo()}catch(e){Lo(e)}}vs.onchange=async()=>{const e=vs.files?.[0];if(!e)return;vs.value="";let n;try{n=await t1(e)}catch(t){Lo(t);return}Yn(),Lo(),yt=null,gn=null,Af(),Object.assign(M,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),er(Ka())};function Ha(e=!1){_e?.cancelPreparation?.(),_e=h1(M,ne,{panel:je,focus:ut,rotating:e,movieMode:Or,activeEdit:Lr,editCaption:Py})}function Ya(){_e?.preview&&Er()}let Lr=null;function Py(e,n,t,r,o){if(Lr&&Lr.blur(),t?.isConnected||(t=us.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=sn(K("input"),n);s.type="text",s.maxLength=80,s.value=String($n(e)),s.dataset.plotKey=e,Oe.querySelector('[data-label="'+e+'"]')?.remove();const i=_r.clientWidth,a=_r.clientHeight,c=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=c+"px",s.style.left=xe(r-c/2,8,i-c-8)+"px",s.style.top=xe(o-17,4,a-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(Lr===s){if(Lr=null,!u){const l=s.value.trim();Vr(e,l);const p=Kt.querySelector('input[data-key="'+e+'"]');p&&(p.value=String($n(e))),kn()}Ha(),Zt()}},Lr=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function ei(){Yn(),M.time=0}function kr(e,n){Vr(e,n),["flow","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&ei(),e==="layer"&&Tt()&&!["trace","tracker","border","grid"].includes(String(n))&&(M.view="phase"),kt()}function er(e){je="",bn="",ut=!1,Bo=!1,e==="Animation"?M.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(M.mode="figure",M.figure=e):(M.mode="explore",M.explore=e),kt()}function nr(e){e==="export"&&Ya(),je=je===e?"":e,bn="",ut=!1,Bo=!1,(je==="games"||je==="edit"||je==="new")&&hy(je),je==="export"&&(Yn(),qr=!0,to()&&_e&&(yt={W:_e.W,H:_e.H,key:Cf(),scene:Iu(M)})),kt()}function Xa(e){M.styles[e].show=!Et(e),kt()}const to=()=>je==="export"&&M.exportTab==="Plot",xr=()=>M.outputLayout==="view",As=()=>xr()?M.imageType:M.filetype,Oy=()=>Po()+"."+As().toLowerCase(),Cf=()=>JSON.stringify([M.game,M.view,M.p,M.time,M.theta,M.phi,M.roll,M.scale,M.depthCue,M.styles]);function Qa(){const e=++Ei;if(cancelAnimationFrame(xo),xo=0,Ht&&(Ht.preview.remove(),URL.revokeObjectURL(Ht.url),Ht=null),!to()){yt=null;return}yt&&(Un||Cf()!==yt.key)&&(yt=null);const n=an("[data-image-action]"),t=an("[data-image-status]"),r=an("[data-image-size]"),o=an("[data-image-bytes]"),s=yt??_e;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=ep(M,s);if(r.textContent=i.label,Un||gn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",xo=requestAnimationFrame(async()=>{xo=0;try{const a=As();if(a==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const c=xr()&&yt?yt.scene.cloneNode(!0):Iu(M),u=await np(c,i,a,qr);if(e!==Ei||!to()){URL.revokeObjectURL(u.url);return}_r.append(u.preview),Ht=u,n.disabled=!1,o.textContent=u.bytes<1e6?we(u.bytes/1e3,1)+" KB":we(u.bytes/1e6,2)+" MB",t.textContent=""}catch(a){e===Ei&&(t.textContent=a instanceof tp?a.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function Iy(){if(!Ht)return;const e=K("a");e.href=Ht.url,e.download=Oy(),e.click()}function Ey(){const e=M.exportTab==="Data",n=M.exportTab==="Movie",t=n?"mov":e?M.data==="Trajectory"?"csv":"json":As().toLowerCase(),r=K("span","ga-minor",Po()+"."+t);if(!e&&!n&&se(Te("Source"),cs("outputLayout",{view:"Current view",paper:"Print layout"})),se(py("file","File name",Gr(M.game.name),()=>{r.textContent=Po()+"."+t;const s=Fs.querySelector("textarea");e&&s&&(s.value=ps(M,ne))})),e){const s=sn(K("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=ps(M,ne),se(vr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),$e(Te("Data preview"),on("Select all",()=>{s.focus(),s.select()})),s,r);const i=M.data==="Experiment"?vt("Save experiment",Ff,"save"):vt("Download "+t.toUpperCase(),()=>Kl(ps(M,ne),Po()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=M.data==="Trajectory"&&!ne.active,se(i,St(sy(M,ne)));return}if(n)se(vr("movie","QuickTime codec",ko(["H.264","ProRes 422"])),wn(fy("seconds","Duration (s)",1,120,1),vr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),vr("trail","Other orbits",ko(["Full orbit","Reveal over time"])));else{const s=As(),i=Qs.switchButton("Compact vector export",qr,()=>{qr=!qr,pn(i,qr),Qa()}),a=s==="PNG"?xr()?cs("multiplier",{1:"1×",2:"2×",4:"4×"}):vr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;se(Te("Format"),xr()?cs("imageType",ko(["PNG","SVG"])):cs("filetype",ko(["PDF","SVG","PNG"])),a,s==="PDF"?St("Vector artwork with embedded fonts."):null,s!=="PNG"?i:null,s!=="PNG"?St("Simplify solid curves to within 0.001 pt. Off keeps every point."):null);const c=K("output","ga-export-size"),u=St("Preparing image…"),l=sn(K("output","ga-minor"),"File size");l.dataset.imageBytes="",c.dataset.imageSize="",u.dataset.imageStatus="",be(u,"role","status");const p=vt("Download "+s,Iy,"export");p.dataset.imageAction="",p.disabled=!0,se($e(Te(xr()?"Current view":"Print layout"),c),$e(l,Ie(M.background)));const f=Ql(M).points;se(p,u,!xr()&&f<M.points?St("Base type reduced to "+we(f,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=M.width+" × "+we(M.height,2)+" mm";se($e(Te("Output preview"),on("Layout",()=>er("Layout"),"photo")),qe("ga-values",$e("Size",K("output","",o)),$e("Background",K("output","",M.background)),$e("Color",K("output","",M.mono?"Monochrome":"Full color")),$e("Frames",K("output","",M.seconds*M.fps))),r),se(vt(Un?"Pause preview":"Play preview",()=>{Rf(),wt()},Un?"pause":"play"),St("Movie preview only.")).classList.add("ga-bottom")}function Ny(){se(Te("Playback"),vr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),ia("loop","Loop playback"),ia("live","Live coordinates")),se(Te("Game and data"),Le("Choose a game",()=>nr("games"),"ga-soft","book"),Le("Inspect data",()=>{M.exportTab="Data",nr("export")},"ga-soft","matrix"))}function $y(){se(St("Clear edited games, points and formatting?"),wn(Le("Cancel",()=>{Bo=!1,wt()}),vt("Reset all",()=>{Yn(),Af(!0),Object.assign(M,Rl(),ds,{highlight:0,exportTab:"Plot",data:"Experiment"}),er("Game")})))}function jy(){const e=je==="new"?by():tn(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=$t[e][0].split(" "),r=rp(n);r.append(K("span",""," "+t));const o=$e(r),s=!je&&M.mode==="explore";je?o.append(on("Back",()=>nr(je),"back")):(s&&o.append(on("Reset",()=>{Bo=!0,wt(),Fs.scrollTop=0},"rewind")),(s||M.mode==="figure")&&o.append(on("Games",()=>nr("games"),"book")));const i=je==="new"?"New game":M.game.name+(Yr(M.game)?" *":""),a=s?Le(i,()=>nr("games"),"ga-name"):K("span","ga-name",i);if(s&&a.append(tr("chevron")),es.replaceChildren(o,K("h1","ga-game-title",a)),je==="edit"&&es.append(Ie("Edit payoffs")),!je&&!s&&es.append(Ie(ey())),!je&&M.mode==="figure"&&!Wa()&&!Tt()){const c=vr("depthCue","Depth cue",Ol,(u,l)=>{Vr(u,l),Er(),kn()});c.classList.add("ga-depth"),es.append(c)}Kt.classList.toggle("ga-sym",e==="simplex")}function wt(){Kt.style.getPropertyValue("--tab-height")&&window.scrollY<=0&&Kt.style.removeProperty("--tab-height"),Fs.replaceChildren(),di.replaceChildren(),Wn();const e=M.mode==="figure",n=M.mode==="experiment";Kt.setAttribute("aria-label",je||ry()+" settings"),jy();const t=je==="export"?["Plot","Data","Movie"]:je||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];di.hidden=!t.length;const r=je==="export"?M.exportTab:Ka();for(const s of t){const i=s==="Analysis"?"Data":s,a=()=>{if(window.scrollY>0){const{top:c,height:u}=Kt.getBoundingClientRect();Kt.style.setProperty("--tab-height",Math.min(u,window.innerHeight-c)+"px")}je==="export"?kr("exportTab",s):er(s)};di.append(pn(Le(i,a,""),r===s))}const o=je?{games:yy,edit:Mu,new:Mu,export:Ey}[je]:{Game:vy,Animation:Ny,Dynamics:wy,Points:ky,Analysis:xy,Layout:_y,Labels:My,Style:zy,Arrows:Sy}[r];Bo?$y():o()}function ro(e){bn=bn===e?"":e,ec()}const Ty=(e,n)=>we(Yl(e+n),12);function Ni(e,n){let t=M[e];const r=(c,u=!1)=>{c!==M[e]&&(M[e]=c,qf(),Er(u),kn())},o=ly(n+" in degrees",M[e],"number",r,0,360);o.dataset.angle=e,o.inputMode="decimal";const s=K("span","ga-angle-error","Use 0° to 360°.");be(s,"role","alert"),s.hidden=!0,o.onfocus=()=>{t=M[e],o.select()},o.oninput=()=>{s.hidden=o.validity.valid,o.validity.valid&&r(o.valueAsNumber)},o.onchange=()=>{o.validity.valid&&r(o.valueAsNumber)},o.onblur=()=>{o.validity.valid||(o.value=String(t),r(t)),s.hidden=!0};const i=(c,u)=>{c.preventDefault(),r(Ty(M[e],u*(c.shiftKey?10:1)))};o.onkeydown=c=>{if(o.validity.valid&&(c.key==="ArrowUp"||c.key==="ArrowDown"))return i(c,c.key==="ArrowUp"?1:-1);if(!(c.key!=="Enter"&&c.key!=="Escape")){if(c.preventDefault(),c.stopPropagation(),c.key==="Escape")o.value=String(t),r(t);else if(!o.validity.valid){s.hidden=!1;return}o.blur()}};const a=dy(e,n,0,360,"any",c=>{a.value=String(Math.round(c)),ir(a),r(a.valueAsNumber,a.matches(":active"))});return a.onchange=a.onpointerup=a.onpointercancel=a.onblur=Ya,a.onkeydown=c=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[c.key];u&&i(c,u)},qe("ga-setting",$e(K("span","ga-label",n),K("label","ga-degrees",o,"°")),s,a)}function ec(){const e=bn==="camera";gt.hidden=!bn;for(const t of["layers","camera"])be(hn(t),"aria-expanded",bn===t);if(gt.replaceChildren(),!bn)return;if(gt.classList.toggle("ga-camera",e),gt.append($e(Te(e?"Projection":"Layers"),Le("",()=>ro(bn),"gs-action gs-plain","close","Close"))),e){gt.append(Ie($t[tn()][1]),Ni("theta","θ · Tilt angle"),Ni("phi","φ · Azimuthal angle"),Ni("roll","ψ · Roll angle"),my("scale","Zoom",.6,1.4,.05,"×"),ia("signpost","Show signpost")),gt.append(Le("Reset view",()=>{Object.assign(M,za(tn())),kt()},"ga-soft","rewind"));return}const n=Tt()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","field","start","tracker"],["ne","sink","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=qe("gs-layers");for(const o of t){const s=Et(o),[,i]=Do[o],a=pn(Le(Tt()&&o==="trace"?"Strategies":no(o),()=>Xa(o),""),s),c=K("span","gs-sign");o==="ne"||o==="sink"||o==="rest"?c.append(sa(o)):(c.style.color=o==="grid"&&M.styles.grid.ink==="mesh"?"var(--quiet)":Ts(o),c.append(tr(i))),a.prepend(c),a.append(tr(s?"eye":"off")),a.dataset.layer=o,r.append(a)}gt.append(r)}}function Or(){return je==="export"&&M.exportTab==="Movie"}function Jo(){const e=hn("play");e.replaceChildren(tr(Un?"pause":"play")),sn(e,Un?"Pause trajectory":"Play trajectory");const n=hn("speed");n.textContent=M.speed+"×",sn(n,"Playback speed, "+M.speed+"×"),pn(hn("loop"),M.loop);const t=an('[data-var="time"]');t.max=String(Nt()),t.step=rn()?"1":".01",an(".gs-end").textContent=String(Nt()),an(".gs-time i").textContent=rn()?"n":"t";for(const r of[e,hn("rewind"),t,hn("speed"),hn("loop")])r.disabled=!ne.active}function Zt(){const e=rn()?Math.round(M.time):M.time,n=an('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),ir(n),an('[data-read="time"]').textContent=rn()?String(e):e.toFixed(2),_e?.playMarker(),je==="export"&&M.exportTab==="Data"&&M.data==="Experiment"&&!Un&&!gn){const r=Fs.querySelector("textarea");r&&(r.value=ps(M,ne))}(to()||xo||Ht||yt)&&Qa();const t=an(".ga-live");if(!t.hidden){const r=ny(ne);t.replaceChildren(...Mn().map((o,s)=>Wi(K("span"),(M.axes[s]||o)+" = "+r[s].toFixed(M.precision))))}}function Yn(){rn()&&(M.time=Math.round(M.time)),Un=!1,zo=0,So&&cancelAnimationFrame(So),So=0,Jo()}function Zf(e){if(!Un)return;const n=zo?Math.min(.1,(e-zo)/1e3):0;zo=e;const t=Or()?Nt()/M.seconds:M.speed*(rn()?6:1);M.time+=n*t,M.time>=Nt()&&(M.loop?M.time%=Nt():(M.time=Nt(),Yn(),kn(),Or()&&wt())),Zt(),Un&&(So=requestAnimationFrame(Zf))}function Rf(){ne.active&&(Un?Yn():(M.time>=Nt()&&(M.time=0),Un=!0,zo=0,So=requestAnimationFrame(Zf)),Jo(),Zt(),kn())}function Er(e=!1){const n=ne.active;oa(),n!==ne.active&&(ne.active?Jo():Yn()),ua.style.setProperty("--trace",Ts("trace"));const t=Or()||to()&&!xr();an(".gs-main").classList.toggle("ga-paper-grid",t),_r.style.setProperty("--ratio",String(M.width/M.height)),_r.classList.toggle("ga-flat",M.background==="Ivory"),_r.classList.toggle("ga-transparent",M.background==="Transparent");const r=an(".ga-warning");r.textContent=jf(M,ne,Or()),ne.timedOut&&r.append(" ",on("Run anyway",()=>{oa(!0),kt()},void 0,"Run without a time limit. The tab may be unresponsive until the calculation finishes.")),r.hidden=!r.textContent,an(".ga-live").hidden=!M.live||!ne.active,Ha(e),Zt()}function kt(e=!0){M.time=xe(M.time,0,Nt()),rn()&&(M.time=Math.round(M.time)),Wa()||Tt()?(hn("camera").hidden=!0,bn==="camera"&&(bn="")):hn("camera").hidden=!1,ua.classList.toggle("is-focus",ut);const n=je==="export"?"export":M.mode;for(const t of["explore","experiment","figure","export"])pn(hn(t),n===t);for(const t of["phase","history"])pn(hn(t),M.view===t);pn(hn("grid"),Et("grid")),pn(hn("focus"),ut),hn("focus").replaceChildren(tr(ut?"contract":"focus")),sn(hn("focus"),ut?"Show inspector":"Focus on plot"),hn("focus").dataset.tooltip=hn("focus").getAttribute("aria-label"),oa(),ne.active||Yn(),wt(),ec(),Jo(),Er(),e&&kn()}const Ay={save:Ff,load:()=>vs.click(),explore:()=>er(M.explore),experiment:()=>er("Animation"),figure:()=>er(M.figure),export:()=>{je!=="export"&&(M.exportTab="Plot"),nr("export")},phase:()=>{bn="",kr("view","phase")},history:()=>{bn="",kr("view","history")},layers:()=>ro("layers"),camera:()=>ro("camera"),grid:()=>Xa("grid"),focus:()=>{ut=!ut,bn="",kt()},play:Rf,rewind:()=>{ei(),Zt(),Or()&&wt(),kn()},loop:()=>kr("loop",!M.loop),speed:()=>{const e=[.25,.5,1,2,4,8];kr("speed",e[(e.indexOf(M.speed)+1)%e.length])}};for(const[e,n]of Object.entries(Ay)){const t=hn(e);t.classList.add("cursor-interaction"),t.onclick=n}const Pu=an('[data-var="time"]');Pu.oninput=()=>{Yn(),M.time=Pu.valueAsNumber,Zt(),Or()&&wt(),kn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(bn){const n=bn;ro(n),hn(n).focus()}else ut?(ut=!1,kt()):je&&nr(je)});Xf.addEventListener("pointerdown",e=>{bn&&e.target instanceof Element&&!gt.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(bn="",ec())});function nc(e){if(e.currentTarget===jn||_e?.cameraFrame)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(Oe.getScreenCTM().inverse());return[n.x,n.y]}function Lf([e,n,t]){M.theta=we(e,3)%360,M.phi=we(n,3)%360,M.roll=we(t,3)%360,Er(!!gn?.rotate),qf()}function Df(e){if(!gn||!_e||gn.id!==e.pointerId||gn.source!==e.currentTarget)return;const[n,t]=nc(e);if(Tt())M.time=xe((n-_e.left)/_e.span)*Nt(),rn()&&(M.time=Math.round(M.time)),Zt();else if(_e.triangle){const r=lt(tn()).safe(_e.fromTriangle(n,t));zu(r)}else _e.planar?zu([we(xe((n-_e.left)/_e.span),3),we(xe(1-(t-_e.yt)/_e.rise),3)]):Lf(gn.rotate(n-gn.x,t-gn.y))}function Fy(e){if(e.button!==0||!_e||gn)return;const[n,t]=nc(e);_e.planar&&(n<_e.left-6||n>_e.left+_e.span+6||t<_e.yt-6||t>_e.yt+_e.rise+6)||_e.triangle&&_e.fromTriangle(n,t).some(r=>r<-.03)||(Oe.setPointerCapture(e.pointerId),e.preventDefault(),Yn(),gn={x:n,y:t,id:e.pointerId,source:Oe,rotate:_e.cameraFrame&&a1(_e.cameraFrame,_e.zoom)},_e.planar&&Df(e))}let aa=!1;function qf(){if(bn==="camera")for(const e of["theta","phi","roll"]){const n=gt.querySelector('[data-key="'+e+'"]'),t=gt.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(M[e]),ir(n)),t&&t.valueAsNumber!==M[e]&&(t.value=String(M[e]))}}function Cy(e){if(e.button!==0||!e.isPrimary||gn||!_e?.cameraFrame)return;const[n,t]=nc(e),r=Aa(_e.cameraFrame.cam,.9);aa=!1,jn.setPointerCapture(e.pointerId),e.preventDefault(),Yn(),gn={x:n,y:t,source:jn,id:e.pointerId,rotate:(o,s)=>(Math.hypot(o,s)>2&&(aa=!0),r(o,s))}}jn.onclick=e=>{(!e.detail||!aa)&&ro("camera")};jn.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!n||!_e?.cameraFrame)return;e.preventDefault();const t=Aa(_e.cameraFrame.cam,e.shiftKey?10:1);Lf(t(n[0],n[1])),kn()};for(const e of[Oe,jn]){const n=e===Oe?Fy:Cy;e.onpointerdown=n,e.onpointermove=t=>{if(gn)return Df(t);t.pointerType==="mouse"&&t.button===0&&t.buttons===1&&n(t)};for(const t of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(t,r=>{!(r instanceof PointerEvent)||!gn||gn.id!==r.pointerId||gn.source!==e||(gn=null,Ya(),je==="export"&&(wt(),to()&&Qa()),kn())})}ua.style.setProperty("--accent",Pl);try{await Qf()}catch{Lo(new Error("Could not load Gentium. The plot is using a fallback font."))}kt(!1);let Ou=0;new ResizeObserver(()=>{cancelAnimationFrame(Ou),Ou=requestAnimationFrame(()=>{const{width:e,height:n}=Oe.getBoundingClientRect();e===_e?.W&&n===_e.H||(Ha(),Zt())})}).observe(_r);
