import{s as xe,n as xf,a as qt,c as Ze,r as le,g as Li,b as be,x as ln,e as J,d as _e,f as En,h as ve,$ as Qe,i as Xe,j as Wo,k as Fe,l as kt,p as Wa,m as _f,o as fn,q as Se,t as Jn,u as Gt,v as Le,w as vs,y as Ee,z as te,A as Oe,B as Zt,C as Ye,D as hn,E as mt,F as Vs,G as un,H as Ri,I as zf,J as ft,K as Mf,L as ur,M as ws,N as Ks,O as nu,P as Sf,Q as Pf,R as Of,S as Ef,T as Zo}from"./figures-BtUWs031.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function fi(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function Ha(e,n="|"){return e.map(t=>iu(t)).join(n)}function pi(e,n){return typeof n=="bigint"?n.toString():n}class If{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function ks(e){return new If(e)}function $f(e){return e==null}function Di(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function Nf(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function Kt(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function Ui(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function Ot(e){return Ui(e._zod.def)??e._zod.def.shape}function tu(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return Kt(this,n,r),r},enumerable:!0,configurable:!0})}function ru(e,n,t){n in e?Kt(e,n,t):e[n]=t}function dr(e,n,t,r){const o=Ot(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?tu(e,s,()=>{const a=n._zod.def.shape[s];return r?r(a,s):a}):ru(e,s,r?r(i.value,s):i.value))}}function jf(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?tu(e,t,()=>n[t]):ru(e,t,r.value))}}function Dn(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function Tf(e){return JSON.stringify(e)}function Af(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const ou="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function lo(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const Ff=ks(()=>{if(ct.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function fo(e){if(lo(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(lo(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function su(e){return fo(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const Cf=new Set(["string","number","symbol"]);function $r(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Wt(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function ee(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function iu(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function Zf(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const au={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},Lf={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function Rf(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return dr(s,e,xs(e,n)),Wt(e,Dn(t,{shape:s,checks:[]}))}function xs(e,n){const t=Ot(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function Df(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(xs(e,n)),i={};return dr(i,e,Reflect.ownKeys(Ot(e)).filter(a=>!s.has(a))),Wt(e,Dn(t,{shape:i,checks:[]}))}function Uf(e,n){if(!fo(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=Ot(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Wt(e,Dn(e._zod.def,{shape:cu(e,n)}))}function cu(e,n){const t={};return dr(t,e,Reflect.ownKeys(Ot(e))),jf(t,n),t}function qf(e,n){if(!fo(n))throw new Error("Invalid input to safeExtend: expected a plain object");return Wt(e,Dn(e._zod.def,{shape:cu(e,n)}))}function Gf(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};dr(t,e,Reflect.ownKeys(Ot(e))),dr(t,n,Reflect.ownKeys(Ot(n)));const r=Dn(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return Wt(e,r)}function Ya(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const a=t?new Set(xs(n,t)):void 0,c={};return dr(c,n,Reflect.ownKeys(Ot(n)),e&&((u,l)=>a&&!a.has(l)?u:new e({type:"optional",innerType:u}))),Wt(n,Dn(n._zod.def,{shape:c,checks:[]}))}function Bf(e,n,t){const r=t?new Set(xs(n,t)):void 0,o={};return dr(o,n,Reflect.ownKeys(Ot(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),Wt(n,Dn(n._zod.def,{shape:o}))}function ot(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function Jf(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function _s(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function Wr(e){return typeof e=="string"?e:e?.message}function Xa(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function di(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function Lr(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:Wr(e.inst?._zod.def?.error?.(e))??Wr(s?.(e))??Wr(n?.error?.(e))??Wr(t.customError?.(e))??Wr(t.localeError?.(e))??"Invalid input",a={};for(const c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(a[c]=e[c]);return a.path??(a.path=[]),a.message=i,n?.reportInput&&(a.input=e.input),a}const Vf=/[\uD800-\uDBFF]/;function qi(e){const n=e.length;if(!Vf.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function Gi(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function Kf(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function po(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function Wf(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):Hf(e,t,r.value)}}function Bt(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function uu(e,n,t){return Bt(e,n,t,!1)}function lu(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return Bt(this,t,r(this))},set(o){Bt(this,t,o)}})}return n}function Hf(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:Bt(this,n,t.bind(this))},set(r){Bt(this,n,r)}})}function Yf(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let Ws,At=!1;const Xf={configurable:!0,get(){At=!0}};function Ne(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&Ws!==e._zod){Ws=void 0;return}Ws=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,Xf);const o=At;At=!1;try{const s=t(this);return At?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),At=At||o,s}catch(s){throw delete this[n],At=At||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function Qf(e,n,t,r){const o=Yf(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const ep="~constantCatch";function np(e){const n=()=>e;return n[ep]=!0,n}var Qa;const Hs={value:void 0,enumerable:!1};let ec="captureStackTrace"in Error?Error:null;function tp(e){const n=ec;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return ec=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function $(e,n,t,r){const o={};function s(f){this.def=f,this.constr=p,this.traits=new Set}s.prototype=o;const i=t,a=i&&new WeakSet;function c(f,m){if(f._zod){if(f._zod.traits.has(e))return}else{Hs.value=new s(m);try{Object.defineProperty(f,"_zod",Hs)}finally{Hs.value=void 0}}if(f._zod.traits.add(e),n(f,m),a){const h=Object.getPrototypeOf(f),y=f._zod.constr.prototype;let g=h;for(;g&&g!==y;)g=Object.getPrototypeOf(g);const b=g??h;a.has(b)||(a.add(b),Wf(b,i))}const d=p.prototype;for(const h in d)Object.prototype.hasOwnProperty.call(d,h)&&(h in f||(f[h]=d[h].bind(f)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function p(f){const m=r?.Parent?tp(l):this;c(m,f);const d=m._zod.deferred;if(d){for(const y of d)y();m._zod.deferred=void 0}const h=globalThis.__zod_globalConfig?.postProcessor;return h&&h(m),m}return Object.defineProperty(p,"init",{value:c}),Object.defineProperty(p,Symbol.hasInstance,{value:f=>r?.Parent&&f instanceof r.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(p,"name",{value:e}),p}class lr extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class fu extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(Qa=globalThis).__zod_globalConfig??(Qa.__zod_globalConfig={});const ct=globalThis.__zod_globalConfig;function Ht(e){return e&&Object.assign(ct,e),ct}function rp(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,pi,2)),e.message}function op(e){this._zod.message=e}const sp={get:rp,set:op,enumerable:!0,configurable:!0},Ys={value:void 0,enumerable:!1},nc=new WeakSet([Object.prototype,Error.prototype]),ip=(e,n)=>{e.name="$ZodError",Ys.value=n,Object.defineProperty(e,"issues",Ys),Ys.value=void 0,Object.defineProperty(e,"message",sp);const t=Object.getPrototypeOf(e);nc.has(t)||(nc.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},ap=$("$ZodError",ip);function cp(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function up(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?cp(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function lp(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(a=>r({issues:a},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const a=[...s,...i.path];if(a.length===0)t._errors.push(n(i));else{let c=t,u=0;for(;u<a.length;){const l=a[u],p=u===a.length-1;if(l==="_errors"){p&&c._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(c,l)||Object.defineProperty(c,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const f=c[l];p&&f._errors.push(n(i)),c=f,u++}}}};return r(e),t}function zs(e,n){return{callee:n?.callee??e,Err:n?.Err}}const Bi=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise)throw new lr;if(a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Lr(u,i,Ht())));throw ou(c,s?.callee??n),c}return a.value};return n},Ji=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise&&(a=await a),a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Lr(u,i,Ht())));throw ou(c,s?.callee??n),c}return a.value};return n},Vi=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new lr;return s.issues.length?pu(e,s.issues,o):{success:!0,data:s.value}};function pu(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>Lr(o,t,Ht()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const Ki=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?pu(e,s.issues,o):{success:!0,data:s.value}},fp=Symbol.for("zod.compile.invalid"),pp=Symbol.for("zod.compile.fallback"),dp=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==fp)return!0;if(r.definite===!0&&t===void 0)return!1}return mp(e,n,t)});function mp(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[pp]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new lr;return s.issues.length===0}const hp=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},gp=e=>{const n=Bi(e),t=(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,a,zs(t,i))};return t},yp=e=>{const n=Bi(e),t=(r,o,s,i)=>n(r,o,s,zs(t,i));return t},bp=e=>{const n=Ji(e),t=async(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,a,zs(t,i))};return t},vp=e=>{const n=Ji(e),t=async(r,o,s,i)=>await n(r,o,s,zs(t,i));return t},wp=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Vi(e)(n,t,o)},kp=e=>(n,t,r)=>Vi(e)(n,t,r),xp=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return Ki(e)(n,t,o)},_p=e=>async(n,t,r)=>Ki(e)(n,t,r),zp=/^[cC][0-9a-z]{6,}$/,Mp=/^[0-9a-z]+$/,Sp=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,Pp=/^[0-9a-vA-V]{20}$/,Op=/^[A-Za-z0-9]{27}$/,Ep=/^[a-zA-Z0-9_-]{21}$/;function Ip(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const $p=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,Np=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,tc=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,jp=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,Tp="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function Ap(){return new RegExp(Tp,"u")}const Fp=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Cp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,Zp=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Lp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Rp=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Dp=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Up=/^https?$/,qp=/^\+[1-9]\d{6,14}$/,du="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function Gp(e){return new RegExp(`^${e}$`)}const Bp=Gp(du);function mi(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Jp(e){return new RegExp(`^${mi(e)}$`)}function Vp(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${mi({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${mi({precision:e.precision})}`:t;return new RegExp(`^${du}T(?:${r})$`)}const Kp=/^[\s\S]{0,}$/,Wp=/^-?\d+(?:\.\d+)?$/,Hp=/^(?:true|false)$/i,Yp=/^[^A-Z]*$/,Xp=/^[^a-z]*$/,jn=$("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),Wi=e=>{const n=e.value;return!$f(n)&&n.length!==void 0},os={number:"number",bigint:"bigint",object:"date"},mu=$("$ZodCheckLessThan",(e,n)=>{jn.init(e,n);const t=os[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:os[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),hu=$("$ZodCheckGreaterThan",(e,n)=>{jn.init(e,n);const t=os[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:os[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Qp=$("$ZodCheckMultipleOf",(e,n)=>{jn.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):Nf(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),ed=$("$ZodCheckNumberFormat",(e,n)=>{jn.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=au[n.format];e._zod.check=i=>{const a=i.value;if(t){if(!Number.isInteger(a)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:a,inst:e});return}if(!Number.isSafeInteger(a)){a>0?i.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}a<o&&i.issues.push({origin:"number",input:a,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),a>s&&i.issues.push({origin:"number",input:a,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),nd=$("$ZodCheckMaxLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=Wi),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?qi(o):s)<=n.maximum)return;const a=Gi(o);r.issues.push({origin:a,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),td=$("$ZodCheckMinLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=Wi),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?qi(o):s)>=n.minimum)return;const a=Gi(o);r.issues.push({origin:a,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),rd=$("$ZodCheckLengthEquals",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=Wi),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?qi(o):s;if(i===n.length)return;const a=Gi(o),c=i>n.length;r.issues.push({origin:a,...c?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),Ms=$("$ZodCheckStringFormat",(e,n)=>{var t,r;jn.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),od=$("$ZodCheckRegex",(e,n)=>{Ms.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),sd=$("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=Yp),Ms.init(e,n)}),id=$("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=Xp),Ms.init(e,n)}),ad=$("$ZodCheckIncludes",(e,n)=>{jn.init(e,n);const t=$r(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),cd=$("$ZodCheckStartsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`^${$r(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),ud=$("$ZodCheckEndsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`.*${$r(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),ld=$("$ZodCheckOverwrite",(e,n)=>{jn.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class fd{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const pd={major:4,minor:6,patch:7},De=$("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=pd;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(a,c,u)=>{if(a.memo)return a;let l=ot(a),p;for(const f of c){if(f._zod.def.when){if(Jf(a)||!f._zod.def.when(a))continue}else if(l)continue;const m=a.issues.length,d=f._zod.check(a);if(d instanceof Promise&&u?.async===!1)throw new lr;if(p||d instanceof Promise)p=(p??Promise.resolve()).then(async()=>{await d,a.issues.length!==m&&(di(a.issues,m,e),l||(l=ot(a,m)))});else{if(a.issues.length===m)continue;di(a.issues,m,e),l||(l=ot(a,m))}}return p?p.then(()=>a):a},i=(a,c,u)=>{if(ot(a))return a.aborted=!0,a;const l=s(c,o,u);if(l instanceof Promise){if(u.async===!1)throw new lr;return l.then(p=>e._zod.parse(p,u))}return e._zod.parse(l,u)};e._zod.run=(a,c)=>{if(c.skipChecks)return e._zod.parse(a,c);if(c.direction==="backward"){const l=e._zod.parse({value:a.value,issues:[]},{...c,skipChecks:!0});return l instanceof Promise?l.then(p=>i(p,a,c)):i(l,a,c)}const u=e._zod.parse(a,c);if(u instanceof Promise){if(c.async===!1)throw new lr;return u.then(l=>s(l,o,c))}return s(u,o,c)}}},{get"~standard"(){return uu(this,"~standard",yu(this))},set"~standard"(e){Bt(this,"~standard",e)}}),gu=(e,n)=>e.issues.length?{issues:e.issues.map(t=>Lr(t,n,Ht()))}:{value:e.value};async function dd(e,n){const t={async:!0};return gu(await e._zod.run({value:n,issues:[]},t),t)}function yu(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return gu(r,t)}catch{}return dd(e,n)},vendor:"zod",version:1}}const Hi=$("$ZodString",(e,n)=>{De.init(e,n),e._zod.pattern=n.pattern??Kp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),Ue=$("$ZodStringFormat",(e,n)=>{Ms.init(e,n),Hi.init(e,n)}),md=$("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=Np),Ue.init(e,n)}),hd=$("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=tc(r))}else n.pattern??(n.pattern=tc());Ue.init(e,n)}),gd=$("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=jp),Ue.init(e,n)}),bu=1,ss=2;function vu(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function yd(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?vu(e)||ss:bd(e,n)}function bd(e,n){if(!n.normalize&&n.protocol?.source===Up.source&&!/^https?:\/\//i.test(e))return bu;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??ss}return new URL(e)}catch{return ss}}const vd=/[\t\n\r]/g;function rc(e){return e.replace(vd,"")}function wd(e,n){return n.lastIndex=0,n.test(e.hostname)}function kd(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const xd=$("$ZodURL",(e,n)=>{Ue.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=yd(r,n);if(o===bu){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===ss){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=rc(r);return}n.hostname&&!wd(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!kd(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:rc(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),_d=$("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=Ap()),Ue.init(e,n)}),zd=$("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?Ep:Ip(n.length)),Ue.init(e,n)}),Md=$("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=zp),Ue.init(e,n)}),Sd=$("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=Mp),Ue.init(e,n)}),Pd=$("$ZodULID",(e,n)=>{n.pattern??(n.pattern=Sp),Ue.init(e,n)}),Od=$("$ZodXID",(e,n)=>{n.pattern??(n.pattern=Pp),Ue.init(e,n)}),Ed=$("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=Op),Ue.init(e,n)}),Id=$("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=Vp(n)),Ue.init(e,n)}),$d=$("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=Bp),Ue.init(e,n)}),Nd=$("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=Jp(n)),Ue.init(e,n)}),jd=$("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=$p),Ue.init(e,n)}),Td=$("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=Fp),Ue.init(e,n)}),Ad=/^[0-9a-fA-F:.]+$/;function wu(e){return Ad.test(e)?vu(`http://[${e}]`):!1}const Fd=$("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=Cp),Ue.init(e,n),e._zod.check=t=>{wu(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),Cd=$("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=Zp),Ue.init(e,n)});function Zd(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:wu(t)}const Ld=$("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=Lp),Ue.init(e,n),e._zod.check=t=>{Zd(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function ku(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const xu=/^[0-9a-zA-Z+/]*={0,2}$/,Rd=$("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=xu),Ue.init(e,n),e._zod.check=t=>{ku(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),Yi=/^[A-Za-z0-9_-]*$/;function Dd(e){if(!Yi.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return ku(t)}const Ud=$("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=Yi),Ue.init(e,n),e._zod.check=t=>{Dd(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),qd=$("$ZodE164",(e,n)=>{n.pattern??(n.pattern=qp),Ue.init(e,n)});function Gd(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const Bd=$("$ZodJWT",(e,n)=>{Ue.init(e,n),e._zod.check=t=>{Gd(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),_u=$("$ZodNumber",(e,n)=>{De.init(e,n),e._zod.pattern=Wp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),Jd=$("$ZodNumberFormat",(e,n)=>{ed.init(e,n),_u.init(e,n)}),Vd=$("$ZodBoolean",(e,n)=>{De.init(e,n),e._zod.pattern=Hp,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),Kd=$("$ZodUnknown",(e,n)=>{De.init(e,n),e._zod.parse=t=>t}),Wd=$("$ZodNever",(e,n)=>{De.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function Hd(e,n){const t=Xa(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const a=n(s.value);if(a>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[c,u]of Xa(e._zod.def.checks))if(a>c&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,di(s.issues,l,e),s}}return o(s,i)}}const Yd=e=>Array.isArray(e)?e.length:-1;function oc(e,n,t){e.issues.length&&n.issues.push(..._s(t,e.issues)),n.value[t]=e.value}const Xd=$("$ZodArray",(e,n)=>{De.init(e,n);const t=ct.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],a=o?.abortEarly;for(let c=0;c<s.length;c++){const u=s[c],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(p=>oc(p,r,c)));else if(oc(l,r,c),a&&l.issues.length!==0&&ot(l))break}return i.length?Promise.all(i).then(()=>r):r},Hd(e,Yd)});function is(e,n,t,r,o,s){const i=t in r,a=s==="optional";if(!(!i&&a&&o==="optional")){if(e.issues.length){if(o!==void 0&&a&&!i)return;n.issues.push(..._s(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!a)&&(n.value[t]=void 0):n.value[t]=e.value}}const Qd=[];function zu(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:Qd,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=Zf(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function Mu(e,n,t,r,o,s,i){const a=[],c=o.keySet,u=o.catchall._zod,l=u.def.type,p=u.optin,f=u.optout;let m=0;for(const d in n){if(i&&t.issues.length!==m){if(ot(t,m))break;m=t.issues.length}if(c.has(d))continue;if(d==="__proto__"){l==="never"&&a.push(d);continue}if(l==="never"){a.push(d);continue}const h=u.run({value:n[d],issues:[]},r);h instanceof Promise?e.push(h.then(y=>is(y,t,d,n,p,f))):is(h,t,d,n,p,f)}return a.length&&t.issues.push({code:"unrecognized_keys",keys:a,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const em=$("$ZodObject",(e,n)=>{De.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=ks(()=>zu(n));Ne(e,"propValues",u=>{const l=u.def.shape,p={};for(const f in l){const m=l[f]._zod;if(m.values){Object.prototype.hasOwnProperty.call(p,f)||Kt(p,f,new Set);for(const d of m.values)p[f].add(d);m.optin!==void 0&&p[f].add(void 0)}}return p});const s=lo,i=n.catchall;let a;const c=ct.memoizer;c?.attach(e),e._zod.parse=(u,l)=>{a??(a=o.value);const p=u.value;if(!s(p))return u.issues.push({expected:"object",code:"invalid_type",input:p,inst:e}),u;u.value=c?c.alloc(e,u,{},l):{};const f=[],m=a.shape,d=l?.abortEarly;let h=u.issues.length;for(const y of a.allKeys){if(d&&u.issues.length!==h){if(ot(u,h))break;h=u.issues.length}if(y==="__proto__")continue;const g=m[y],b=g._zod.optin,w=g._zod.optout,k=g._zod.run({value:p[y],issues:[]},l);k instanceof Promise?f.push(k.then(z=>is(z,u,y,p,b,w))):is(k,u,y,p,b,w)}return i?Mu(f,p,u,l,o.value,e,d===!0):f.length?Promise.all(f).then(()=>u):u}}),nm=$("$ZodObjectJIT",(e,n)=>{em.init(e,n);const t=e._zod.parse,r=ks(()=>zu(n)),o=ct.memoizer,s=m=>{const d=r.value,h=d.symbolKeys,y=new fd(["payload","ctx"],{shape:m,inst:e,memo:o,syms:h}),g=z=>`shape[${z}]._zod.run({ value: input[${z}], issues: [] }, ctx)`,b=(z,_)=>`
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
          }`;y.write("const input = payload.value;");const w=Object.create(null);let k=0;for(const z of d.allKeys)w[z]=`key_${k++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const z of d.allKeys){if(z==="__proto__")continue;const _=w[z],x=typeof z=="symbol"?`syms[${h.indexOf(z)}]`:Tf(z),P=`${x} in input`,S=m[z],I=S?._zod?.optin,E=I!==void 0,F=S?._zod?.optout==="optional";if(y.write(`const ${_} = ${g(x)};`),E&&F){const j=I==="optional"?`${_}_present`:`${_}.value !== undefined || ${_}_present`;y.write(`
        const ${_}_present = ${P};
        if (!${_}.issues.length || ${_}_present) {
          if (${_}.issues.length) {${b(_,x)}
          }

          if (${j}) {
            newResult[${x}] = ${_}.value;
          }
        }

      `)}else E?(y.write(`
        if (${_}.issues.length) {${b(_,x)}
        }
      `),I==="defaulted"?y.write(`newResult[${x}] = ${_}.value;`):y.write(`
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

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const a=lo,c=!ct.jitless,l=c&&Ff.value,p=n.catchall;let f;e._zod.parse=(m,d)=>{f??(f=r.value);const h=m.value;return a(h)?c&&l&&d?.async===!1&&d.jitless!==!0?(i||(i=s(n.shape)),m=i(m,d),p?Mu([],h,m,d,f,e,d?.abortEarly===!0):m):t(m,d):(m.issues.push({expected:"object",code:"invalid_type",input:h,inst:e}),m)}});function sc(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!ot(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>Lr(i,r,Ht())))}),n)}const Su=$("$ZodUnion",(e,n)=>{De.init(e,n),Ne(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),Ne(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),Ne(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),Ne(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>Di(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const a of n.options){const c=a._zod.run({value:r.value,issues:[]},o);if(c instanceof Promise)i.push(c),s=!0;else{if(c.issues.length===0)return c;i.push(c)}}return s?Promise.all(i).then(a=>sc(a,r,e,o)):sc(i,r,e,o)}});function tm(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const rm=$("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,Su.init(e,n);const t=e._zod.parse;Ne(e,"propValues",o=>{const s={};let i=0;for(const a of o.def.options){const c=a._zod.propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);c[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(c)){Object.prototype.hasOwnProperty.call(s,u)||Kt(s,u,new Set);for(const p of l)s[u].add(p)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=Ui(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=ks(()=>tm(n));e._zod.parse=(o,s)=>{const i=o.value;if(!lo(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const a=i?.[n.discriminator],c=r.value.get(a);return c&&(a!==void 0||s.direction!=="backward")?c._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),om=$("$ZodIntersection",(e,n)=>{De.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([c,u])=>ic(t,c,u)):ic(t,s,i)}});function hi(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(fo(e)&&fo(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=hi(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=hi(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function ic(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let p;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),p=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const f=String(u.path[0]);s.has(f)||s.set(f,u),p=[f]}else return!1;for(const f of p)r.has(f)||r.set(f,{}),r.get(f)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const a=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(a.length){const u=o?a.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of a)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const c=hi(n.value,t.value);if(!c.valid){if(ot(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}const sm=$("$ZodTuple",(e,n)=>{De.init(e,n);const t=n.items,r=ct.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const a=[],c=ac(t,"optin"),u=ac(t,"optout");if(!n.rest){if(i.length<c)return o.issues.push({code:"too_small",minimum:c,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),p=n.rest?s?.abortEarly:void 0;let f=!1;for(let m=0;m<t.length;m++){const d=t[m]._zod.run({value:i[m],issues:[]},s);d instanceof Promise?a.push(d.then(h=>{l[m]=h})):(l[m]=d,p&&!f&&d.issues.length&&(f=ot(d)))}if(n.rest&&!f){let m=t.length-1;const d=i.slice(t.length);let h=o.issues.length;for(const y of d){if(p&&o.issues.length!==h){if(ot(o,h))break;h=o.issues.length}m++;const g=n.rest._zod.run({value:y,issues:[]},s);g instanceof Promise?a.push(g.then(b=>cc(b,o,m))):cc(g,o,m)}}return a.length?Promise.all(a).then(()=>uc(l,o,t,i,u)):uc(l,o,t,i,u)}});function ac(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function cc(e,n,t){e.issues.length&&n.issues.push(..._s(t,e.issues)),n.value[t]=e.value}function uc(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],a=s<r.length;if(!a&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!a&&s>=o){n.value.length=s;break}n.issues.push(..._s(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const im=$("$ZodEnum",(e,n)=>{De.init(e,n);const t=fi(n.entries),r=new Set(t);e._zod.values=r,Ne(e,"pattern",o=>{const s=fi(o.def.entries).filter(i=>Cf.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>$r(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),am=$("$ZodLiteral",(e,n)=>{De.init(e,n);const t=new Set(n.values);e._zod.values=t,Ne(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?$r(s):s?$r(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),cm=$("$ZodTransform",(e,n)=>{De.init(e,n),e._zod.optin="optional",ct.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new fu(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new lr;return t.value=o,t}});function lc(e,n){return e.value=n.issues.length?void 0:n.value,e}const Pu=$("$ZodOptional",(e,n)=>{De.init(e,n),Ne(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",Ne(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),Ne(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Di(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>lc(t,s)):lc(t,o)}return n.innerType._zod.run(t,r)}}),um=$("$ZodExactOptional",(e,n)=>{Pu.init(e,n),Ne(e,"values",t=>t.def.innerType._zod.values),Ne(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),lm=$("$ZodNullable",(e,n)=>{De.init(e,n),Ne(e,"optin",t=>t.def.innerType._zod.optin),Ne(e,"optout",t=>t.def.innerType._zod.optout),Ne(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${Di(r.source)}|null)$`):void 0}),Ne(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),fm=$("$ZodDefault",(e,n)=>{De.init(e,n),e._zod.optin="defaulted",Ne(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>fc(s,n)):fc(o,n)}});function fc(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const pm=$("$ZodPrefault",(e,n)=>{De.init(e,n),e._zod.optin="defaulted",Ne(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),dm=$("$ZodNonOptional",(e,n)=>{De.init(e,n),Ne(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>pc(s,e)):pc(o,e)}});function pc(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function dc(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>Lr(o,r,Ht()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const mm=$("$ZodCatch",(e,n)=>{De.init(e,n),Ne(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),Ne(e,"optout",t=>t.def.innerType._zod.optout),Ne(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>dc(t,s,n,r)):dc(t,o,n,r)}}),hm=$("$ZodPipe",(e,n)=>{De.init(e,n),Ne(e,"values",t=>t.def.in._zod.values),Ne(e,"optin",t=>t.def.in._zod.optin),Ne(e,"optout",t=>t.def.out._zod.optout),Ne(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>Lo(i,n.in,r)):Lo(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>Lo(s,n.out,r)):Lo(o,n.out,r)}});function Lo(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const gm=$("$ZodReadonly",(e,n)=>{De.init(e,n),Ne(e,"propValues",t=>t.def.innerType._zod.propValues),Ne(e,"values",t=>t.def.innerType._zod.values),Ne(e,"optin",t=>t.def.innerType?._zod?.optin),Ne(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(mc):mc(o)}});function mc(e){return e.memo||(e.value=Object.freeze(e.value)),e}const ym=$("$ZodCustom",(e,n)=>{jn.init(e,n),De.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>hc(s,t,r,e));hc(o,t,r,e)}});function hc(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(po(o))}}class bm extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const gi="~memo",gc=[];function Ou(e){return e!==null&&typeof e=="object"}function Xs(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const Eu=new WeakMap,Qr=0,Ho=1,so=2;function Yo(e,n,t){const r=Eu.get(e);if(r!==void 0)return r?so:Qr;if(n.has(e))return so;n.add(e);let o=Qr;const s=l=>{if(o!==so&&l?._zod){const p=Yo(l,n);p>o&&(o=p)}},i=(l,p)=>{let f=Qr;for(const m of Reflect.ownKeys(l)){const d=Object.getOwnPropertyDescriptor(l,m);if(!d.enumerable)continue;const h=d.get?Ho:d.value?._zod?Yo(d.value,n):Qr;h>f&&(f=h)}return f},a=l=>{l>o&&(o=l)},c=e._zod.def;switch(c.type){case"object":{const l=Ui(c);a(l?i(l):Ho),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const l of c.items)s(l);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const l of c.options)s(l);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const l=c._cachedInner??void 0;a(l?Yo(l,n):Ho);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in c){const p=Object.getOwnPropertyDescriptor(c,l);if(!p||p.get)continue;const f=p.value;if(!(!f||typeof f!="object")){if(f._zod)s(f);else if(Array.isArray(f))for(const m of f)s(m)}}}return n.delete(e),vm(e,o)}function vm(e,n){return n!==Ho&&Eu.set(e,n===so),n}function wm(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let Ro;const Do=[],km={alloc(e,n,t){const r=Ro;if(!r)return t;Ro=void 0;const o={value:t,issues:null};return r.set(n.value,o),Do.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&_m(s,o.value))throw new bm;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,a=(c,u)=>{if(t===void 0){const g=Yo(e,new Set);if(g===Qr)return e._zod.parse=i,e._zod.run===a&&(e._zod.run=i),i(c,u);g===so||r?t=!0:r=!0}const l=c.value;if(!Ou(l))return i(c,u);let p=u[gi];p||(p={buckets:new WeakMap,backEdges:void 0},u[gi]=p);let f;o===u?f=s:(f=wm(p,e),o=u,s=f);const m=f.get(l);if(m)return c.value=m.value,m.issues?m.issues.length&&c.issues.push(...Xs(m.issues)):(c.memo=!0,p.backEdges??(p.backEdges=new WeakSet),p.backEdges.add(m.value)),c;Ro=f;const d=Do.length,h=i(c,u);Ro=void 0;const y=Do.length>d?Do.pop():void 0;return h instanceof Promise?h.then(g=>(y&&(y.issues=g.issues.length?Xs(g.issues):gc),g)):(y&&(y.issues=h.issues.length?Xs(h.issues):gc),h)};e._zod.parse=a,e._zod.run===i&&(e._zod.run=a)})}};function xm(){return km}function _m(e,n){const t=e[gi]?.backEdges;return t!==void 0&&Ou(n)&&t.has(n)}const zm=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),a=Kf(s.input),c=o(a,s.input);return`Invalid input: expected ${i}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${iu(s.values[0])}`:`Invalid option: expected one of ${Ha(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",a=n(s.origin);return a?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${a.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",a=n(s.origin);return a?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${a.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${Ha(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(a=>`'${a}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function Mm(){return{localeError:zm()}}var yc;class Sm{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function Pm(){return new Sm}(yc=globalThis).__zod_globalRegistry??(yc.__zod_globalRegistry=Pm());const eo=globalThis.__zod_globalRegistry;function Iu(e){return e.checks&&(e.checks=[...e.checks]),e}function Om(e,n){return new e(Iu({type:"string",...ee(n)}))}function Em(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...ee(n)})}function Im(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...ee(n)})}function $m(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...ee(n)})}function Nm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...ee(n)})}function jm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...ee(n)})}function Tm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...ee(n)})}function Am(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...ee(n)})}function Fm(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...ee(n)})}function Cm(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...ee(n)})}function Zm(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...ee(n)})}function Lm(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...ee(n)})}function Rm(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...ee(n)})}function Dm(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...ee(n)})}function Um(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...ee(n)})}function qm(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...ee(n)})}function Gm(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...ee(n)})}function Bm(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...ee(n)})}function Jm(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...ee(n)})}function Vm(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...ee(n)})}function Km(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...ee(n)})}function Wm(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...ee(n)})}function Hm(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...ee(n)})}function Ym(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...ee(n)})}function Xm(e,n){return new e({type:"string",format:"date",check:"string_format",...ee(n)})}function Qm(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...ee(n)})}function eh(e,n){return new e({type:"string",format:"duration",check:"string_format",...ee(n)})}function nh(e,n){return new e(Iu({type:"number",checks:[],...ee(n)}))}function th(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...ee(n)})}function rh(e,n){return new e({type:"boolean",...ee(n)})}function oh(e){return new e({type:"unknown"})}function sh(e,n){return new e({type:"never",...ee(n)})}function bc(e,n){return new mu({check:"less_than",...ee(n),value:e,inclusive:!1})}function Qs(e,n){return new mu({check:"less_than",...ee(n),value:e,inclusive:!0})}function vc(e,n){return new hu({check:"greater_than",...ee(n),value:e,inclusive:!1})}function ei(e,n){return new hu({check:"greater_than",...ee(n),value:e,inclusive:!0})}function wc(e,n){return new Qp({check:"multiple_of",...ee(n),value:e})}function $u(e,n){return new nd({check:"max_length",...ee(n),maximum:e})}function as(e,n){return new td({check:"min_length",...ee(n),minimum:e})}function Nu(e,n){return new rd({check:"length_equals",...ee(n),length:e})}function ih(e,n){return new od({check:"string_format",format:"regex",...ee(n),pattern:e})}function ah(e){return new sd({check:"string_format",format:"lowercase",...ee(e)})}function ch(e){return new id({check:"string_format",format:"uppercase",...ee(e)})}function uh(e,n){return new ad({check:"string_format",format:"includes",...ee(n),includes:e})}function lh(e,n){return new cd({check:"string_format",format:"starts_with",...ee(n),prefix:e})}function fh(e,n){return new ud({check:"string_format",format:"ends_with",...ee(n),suffix:e})}function Rr(e){return new ld({check:"overwrite",tx:e})}function ph(e){return Rr(n=>n.normalize(e))}function dh(){return Rr(e=>e.trim())}function mh(){return Rr(e=>e.toLowerCase())}function hh(){return Rr(e=>e.toUpperCase())}function gh(){return Rr(e=>Af(e))}function yh(e,n,t){return new e({type:"array",element:n,...ee(t)})}function bh(e,n,t){return new e({type:"custom",check:"custom",fn:n,...ee(t)})}function vh(e,n){const t=wh(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(po(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(po(s))}},e(r.value,r)),n);return t}function wh(e,n){const t=new jn({check:"custom",...ee(n)});return t._zod.check=e,t}function io(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&Kt(e,r,t[r]);return e}function ju(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??eo,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function Jt(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function dn(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const a=e._zod.toJSONSchema?.();if(a)i.schema=a;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const f=i.schema,m=n.processors[o.type];if(!m)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);m(e,n,f,l)}const p=e._zod.parent;p&&(i.ref||(i.ref=p),dn(p,n,l),n.seen.get(p).isParent=!0)}const c=n.metadataRegistry.get(e);return c&&io(i.schema,c),n.io==="input"&&On(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function kc(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function Tu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const a=e.metadataRegistry.get(i[0])?.id;if(a){const c=r.get(a);if(c&&c!==i[0])throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(a,i[0])}}const o=i=>{const a=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const p=e.external.registry.get(i[0])?.id,f=e.external.uri??(d=>d);if(p)return{ref:f(p)};const m=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=m,{defId:m,ref:`${f("__shared")}#/${a}/${kc(m)}`}}const c="#",u=`${c}/${a}/`;if(i[1]===t&&!i[1].schema.id)return{ref:c};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+kc(l)}},s=i=>{if(i[1].schema.$ref)return;const a=i[1],{ref:c,defId:u}=o(i);a.def={...a.schema},u&&(a.defId=u);const l=a.schema;for(const p in l)delete l[p];l.$ref=c};if(e.cycles==="throw")for(const i of e.seen.entries()){const a=i[1];if(a.cycle)throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const a=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(a.cycle){s(i);continue}a.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function Au(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;Au(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const Fu=new Set(["type","properties","required","additionalProperties"]),xc=["oneOf","anyOf"];function _c(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function yi(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!Fu.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const a=[];for(const u of n){const l=u.properties?.[i]??_c(u);l!=null&&(a.some(p=>JSON.stringify(p)===JSON.stringify(l))||a.push(l))}const c=a.length===1?a[0]:yi(a)??{allOf:a};Kt(t,i,c)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const a=_c(i);a&&!s.some(c=>JSON.stringify(c)===JSON.stringify(a))&&s.push(a)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function kh(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of Fu)if(o in e)return;const t=n.filter(o=>xc.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=yi(n);else{const o=t[0],s=xc.find(c=>Array.isArray(o[c]));if(Object.keys(o).length!==1)return;const i=n.filter(c=>c!==o),a=o[s].map(c=>yi([...i,c]));if(a.some(c=>!c))return;r={[s]:a}}r&&(delete e.allOf,io(e,r))}function Cu(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=a=>{const c=e.seen.get(a);if(c.ref===null)return;const u=c.def??c.schema,l={...u},p=c.ref;if(c.ref=null,p){r(p);const m=e.seen.get(p),d=m.schema;if(d.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(d)):io(u,d),io(u,l),a._zod.parent===p)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(d.$ref&&m.def)for(const y in u)y==="$ref"||y==="allOf"||y in m.def&&JSON.stringify(u[y])===JSON.stringify(m.def[y])&&delete u[y]}const f=a._zod.parent;if(f&&f!==p){r(f);const m=e.seen.get(f);if(m?.schema.$ref&&(u.$ref=m.schema.$ref,m.def))for(const d in u)d==="$ref"||d==="allOf"||d in m.def&&JSON.stringify(u[d])===JSON.stringify(m.def[d])&&delete u[d]}e.override({zodSchema:a,jsonSchema:u,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const a of[...e.seen.entries()].reverse())r(a[0]);if(e.target!=="openapi-3.0")for(const a of e.seen.entries())Au(a[1].def??a[1].schema);for(const a of e.deferred)a();if(e.intersections.length){const a=new Map;for(const c of e.seen.values())for(const u of[c.schema,c.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const p=a.get(l);p?p.push(u):a.set(l,[u])}for(const c of e.intersections)for(const u of a.get(c)??[])kh(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const a=e.external.registry.get(n)?.id;if(!a)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(a)}io(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const a of e.seen.entries()){const c=a[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,Kt(i,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const a=JSON.parse(JSON.stringify(o));return Object.defineProperty(a,"~standard",{value:{...n["~standard"],jsonSchema:{input:cs(n,"input",e.processors),output:cs(n,"output",e.processors)}},enumerable:!1,writable:!1}),a}catch{throw new Error("Error converting schema to JSON.")}}function On(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return On(r.element,t);if(r.type==="set")return On(r.valueType,t);if(r.type==="lazy")return On(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return On(r.innerType,t);if(r.type==="intersection")return On(r.left,t)||On(r.right,t);if(r.type==="record"||r.type==="map")return On(r.keyType,t)||On(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:On(r.in,t)||On(r.out,t);if(r.type==="object"){for(const o in r.shape)if(On(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(On(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(On(o,t))return!0;return!!(r.rest&&On(r.rest,t))}return!1}const xh=(e,n={})=>t=>{const r=ju({...t,processors:n});return dn(e,r),Tu(r,e),Cu(r,e)},cs=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=ju({...o??{},target:s,io:n,processors:t});return dn(e,i),Tu(i,e),Cu(i,e)},Nr=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},jr=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},zc=(e,n)=>{Nr(e,"minimum",n),jr(e,"maximum",n)},Zu=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},Lu=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},Ru=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},Du=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},Mc=(e,n)=>Nr(e,"minimum",n.minimum),Sc=(e,n)=>jr(e,"maximum",n.maximum),Pc=e=>(n,t)=>{Du(n,t.format);const[r,o]=e[t.format];Nr(n,"minimum",r),jr(n,"maximum",o)},_h={greater_than:(e,n)=>Nr(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>jr(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>Zu(e,n.value),number_format:Pc(au),bigint_format:Pc(Lf),min_length:Mc,max_length:Sc,length_equals:(e,n)=>zc(e,n.length),min_size:Mc,max_size:Sc,size_equals:(e,n)=>zc(e,n.size),string_format:(e,n)=>{Du(e,n.format),n.pattern&&Lu(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>Ru(e,n.mime)};function st(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)_h[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&Nr(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&Nr(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&jr(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&jr(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&Zu(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&Ru(n,o.mime);for(const s of o.patterns??[])Lu(n,s);return n}const zh={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},Mh=new Map([[xu,Rp],[Yi,Dp]]),Sh=e=>Mh.get(e)??e,Ph=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:a,patterns:c,contentEncoding:u,laxFormat:l}=st(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),a&&(o.format=zh[a]??a,o.format===""&&delete o.format,(a==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),c&&c.size>0){const p=[...c].map(Sh);p.length===1?o.pattern=p[0].source:p.length>1&&(o.allOf=[...p.map(f=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:f.source}))])}},Oh=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:a,exclusiveMaximum:c,exclusiveMinimum:u,isInt:l}=st(e);o.type=l?"integer":"number";const p=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),f=typeof c=="number"&&c<=(i??Number.POSITIVE_INFINITY),m=n.target==="draft-04"||n.target==="openapi-3.0";if(p?m?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),f?m?(o.maximum=c,o.exclusiveMaximum=!0):o.exclusiveMaximum=c:typeof i=="number"&&(o.maximum=i),a){const d=new Set;for(const g of a)Number.isFinite(g)&&g!==0?d.add(Math.abs(g)):Jt(e,n,o,r,`A multipleOf divisor of ${g} cannot be represented in JSON Schema`);const[h,...y]=d;h!==void 0&&(o.multipleOf=h),y.length&&(o.allOf=[...o.allOf??[],...y.map(g=>({multipleOf:g}))])}},Eh=(e,n,t,r)=>{t.type="boolean"},Ih=(e,n,t,r)=>{t.not={}},$h=(e,n,t,r)=>{},Nh=(e,n,t,r)=>{const o=e._zod.def,s=fi(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},jh=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(Jt(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(Jt(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},Th=(e,n,t,r)=>{Jt(e,n,t,r,"Custom types cannot be represented in JSON Schema")},Ah=(e,n,t,r)=>{Jt(e,n,t,r,"Transforms cannot be represented in JSON Schema")},Fh=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:a}=st(e);typeof i=="number"&&(o.minItems=i),typeof a=="number"&&(o.maxItems=a),o.type="array",o.items=dn(s.element,n,{...r,path:[...r.path,"items"]})};function us(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?us(n.out):n.type==="catch"?us(n.innerType):e._zod.optin}const Ch=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&Jt(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)Kt(o.properties,u,dn(i[u],n,{...r,path:[...r.path,"properties",u]}));const c=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?us(l)===void 0:l._zod.optout===void 0)&&c.push(u)}c.length>0&&(o.required=c),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=dn(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},Zh=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((a,c)=>dn(a,n,{...r,path:[...r.path,s?"oneOf":"anyOf",c]}));s?t.oneOf=i:t.anyOf=i},Lh=(e,n,t,r)=>{const o=e._zod.def,s=dn(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=dn(o.right,n,{...r,path:[...r.path,"allOf",1]}),a=u=>"allOf"in u&&Object.keys(u).length===1,c=[...a(s)?s.allOf:[s],...a(i)?i.allOf:[i]];t.allOf=c,n.intersections.push(c)},Rh=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",a=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",c=s.items.map((h,y)=>dn(h,n,{...r,path:[...r.path,i,y]})),u=s.rest?dn(s.rest,n,{...r,path:[...r.path,a,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const h=s.items[l-1];if(!(n.io==="input"?us(h)!==void 0:h._zod.optout==="optional"))break;l--}const p=s.items.length,f=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=c,f?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):n.target==="openapi-3.0"?(o.items={anyOf:c},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):(o.items=c,f?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),f&&(o.maxItems=p));const{minimum:m,maximum:d}=st(e);typeof m=="number"&&(o.minItems=m),typeof d=="number"&&(o.maxItems=d)},Dh=(e,n,t,r)=>{const o=e._zod.def,s=dn(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},Uh=(e,n,t,r)=>{const o=e._zod.def;dn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},Xi=Symbol();function Uu(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(a,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(Jt(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),Xi):JSON.parse(i)}const qh=(e,n,t,r)=>{const o=e._zod.def;dn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=Uu(o.defaultValue,e,n,t,r);i!==Xi&&(t.default=i)},Gh=(e,n,t,r)=>{const o=e._zod.def;dn(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=Uu(o.defaultValue,e,n,t,r);i!==Xi&&(t._prefault=i)},Bh=(e,n,t,r)=>{const o=e._zod.def;dn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{Jt(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},Jh=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;dn(i,n,r);const a=n.seen.get(e);a.ref=i},Vh=(e,n,t,r)=>{const o=e._zod.def;dn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},qu=(e,n,t,r)=>{const o=e._zod.def;dn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},Oc=new WeakSet([Object.prototype,Error.prototype]);function Uo(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const Kh=(e,n)=>{ap.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);Oc.has(t)||(Oc.add(t),Uo(t,"format",r=>o=>lp(r,o)),Uo(t,"flatten",r=>o=>up(r,o)),Uo(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,pi,2)}),Uo(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,pi,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Kn=$("ZodError",Kh,void 0,{Parent:Error}),Wh=Bi(Kn),Hh=Ji(Kn),Yh=Vi(Kn),Xh=Ki(Kn),Qh=gp(Kn),e0=yp(Kn),n0=bp(Kn),t0=vp(Kn),r0=wp(Kn),o0=kp(Kn),s0=xp(Kn),i0=_p(Kn);function a0(){ct.localeError||Ht(Mm())}function Ss(){ct.memoizer||Ht({memoizer:xm()})}const Ge=$("ZodType",(e,n)=>(a0(),De.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(Dn(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return Wt(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(ag(e,n))},superRefine(e,n){return this.check(cg(e,n))},overwrite(e){return this.check(Rr(e))},optional(){return Ic(this)},exactOptional(){return K0(this)},nullable(){return $c(this)},nullish(){return Ic($c(this))},nonoptional(e){return eg(this,e)},array(){return Sr(this)},or(e){return L0([this,e])},and(e){return q0(this,e)},transform(e){return Nc(this,V0(e))},default(e){return Y0(this,e)},prefault(e){return Q0(this,e)},catch(e){return tg(this,e)},pipe(e){return Nc(this,e)},readonly(){return sg(this)},describe(e){const n=this.clone();return eo.add(n,{description:e}),n},meta(...e){if(e.length===0)return eo.get(this);const n=this.clone();return eo.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return uu(this,"~standard",{...yu(this),jsonSchema:{input:cs(this,"input"),output:cs(this,"output")}})},set"~standard"(e){Bt(this,"~standard",e)},parse:function e(n,t){return Wh(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await Hh(this,n,t,{callee:e})},safeParse(e,n){return Yh(this,e,n)},async safeParseAsync(e,n){return Xh(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){Bt(this,"spa",e)},validate(e,n){return dp(this,e,n)},validateAsync(e,n){return hp(this,e,n)},encode:function e(n,t){return Qh(this,n,t,{callee:e})},decode:function e(n,t){return e0(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await n0(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await t0(this,n,t,{callee:e})},safeEncode(e,n){return r0(this,e,n)},safeDecode(e,n){return o0(this,e,n)},async safeEncodeAsync(e,n){return s0(this,e,n)},async safeDecodeAsync(e,n){return i0(this,e,n)},toJSONSchema(e){return xh(this,{})(e)},get description(){return eo.get(this)?.description},get _def(){return this._zod.def}}),Gu=$("_ZodString",(e,n)=>{Hi.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ph(e,t,r)},lu({format:e=>st(e).format??null,minLength:e=>st(e).minimum??null,maxLength:e=>st(e).maximum??null},{regex(...e){return this.check(ih(...e))},includes(...e){return this.check(uh(...e))},startsWith(...e){return this.check(lh(...e))},endsWith(...e){return this.check(fh(...e))},min(...e){return this.check(as(...e))},max(...e){return this.check($u(...e))},length(...e){return this.check(Nu(...e))},nonempty(...e){return this.check(as(1,...e))},lowercase(e){return this.check(ah(e))},uppercase(e){return this.check(ch(e))},trim(){return this.check(dh())},normalize(...e){return this.check(ph(...e))},toLowerCase(){return this.check(mh())},toUpperCase(){return this.check(hh())},slugify(){return this.check(gh())}})),c0=$("ZodString",(e,n)=>{Hi.init(e,n),Gu.init(e,n)},{email(e){return this.check(Em(d0,e))},url(e){return this.check(Am(h0,e))},jwt(e){return this.check(Hm(I0,e))},emoji(e){return this.check(Fm(g0,e))},guid(e){return this.check(Im(m0,e))},uuid(e){return this.check($m(qo,e))},uuidv4(e){return this.check(Nm(qo,e))},uuidv6(e){return this.check(jm(qo,e))},uuidv7(e){return this.check(Tm(qo,e))},nanoid(e){return this.check(Cm(y0,e))},cuid(e){return this.check(Zm(b0,e))},cuid2(e){return this.check(Lm(v0,e))},ulid(e){return this.check(Rm(w0,e))},base64(e){return this.check(Vm(P0,e))},base64url(e){return this.check(Km(O0,e))},xid(e){return this.check(Dm(k0,e))},ksuid(e){return this.check(Um(x0,e))},ipv4(e){return this.check(qm(_0,e))},ipv6(e){return this.check(Gm(z0,e))},cidrv4(e){return this.check(Bm(M0,e))},cidrv6(e){return this.check(Jm(S0,e))},e164(e){return this.check(Wm(E0,e))},datetime(e){return this.check(Ym(u0,e))},date(e){return this.check(Xm(l0,e))},time(e){return this.check(Qm(f0,e))},duration(e){return this.check(eh(p0,e))}});function Bu(e){return Om(c0,e)}const Be=$("ZodStringFormat",(e,n)=>{Ue.init(e,n),Gu.init(e,n)}),u0=$("ZodISODateTime",(e,n)=>{Id.init(e,n),Be.init(e,n)}),l0=$("ZodISODate",(e,n)=>{$d.init(e,n),Be.init(e,n)}),f0=$("ZodISOTime",(e,n)=>{Nd.init(e,n),Be.init(e,n)}),p0=$("ZodISODuration",(e,n)=>{jd.init(e,n),Be.init(e,n)}),d0=$("ZodEmail",(e,n)=>{gd.init(e,n),Be.init(e,n)}),m0=$("ZodGUID",(e,n)=>{md.init(e,n),Be.init(e,n)}),qo=$("ZodUUID",(e,n)=>{hd.init(e,n),Be.init(e,n)}),h0=$("ZodURL",(e,n)=>{xd.init(e,n),Be.init(e,n)}),g0=$("ZodEmoji",(e,n)=>{_d.init(e,n),Be.init(e,n)}),y0=$("ZodNanoID",(e,n)=>{zd.init(e,n),Be.init(e,n)}),b0=$("ZodCUID",(e,n)=>{Md.init(e,n),Be.init(e,n)}),v0=$("ZodCUID2",(e,n)=>{Sd.init(e,n),Be.init(e,n)}),w0=$("ZodULID",(e,n)=>{Pd.init(e,n),Be.init(e,n)}),k0=$("ZodXID",(e,n)=>{Od.init(e,n),Be.init(e,n)}),x0=$("ZodKSUID",(e,n)=>{Ed.init(e,n),Be.init(e,n)}),_0=$("ZodIPv4",(e,n)=>{Td.init(e,n),Be.init(e,n)}),z0=$("ZodIPv6",(e,n)=>{Fd.init(e,n),Be.init(e,n)}),M0=$("ZodCIDRv4",(e,n)=>{Cd.init(e,n),Be.init(e,n)}),S0=$("ZodCIDRv6",(e,n)=>{Ld.init(e,n),Be.init(e,n)}),P0=$("ZodBase64",(e,n)=>{Rd.init(e,n),Be.init(e,n)}),O0=$("ZodBase64URL",(e,n)=>{Ud.init(e,n),Be.init(e,n)}),E0=$("ZodE164",(e,n)=>{qd.init(e,n),Be.init(e,n)}),I0=$("ZodJWT",(e,n)=>{Bd.init(e,n),Be.init(e,n)}),Ju=$("ZodNumber",(e,n)=>{_u.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Oh(e,t,r,o),e.isFinite=!0},lu({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=st(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=st(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=st(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>st(e).format??null},{gt(e,n){return this.check(vc(e,n))},gte(e,n){return this.check(ei(e,n))},min(e,n){return this.check(ei(e,n))},lt(e,n){return this.check(bc(e,n))},lte(e,n){return this.check(Qs(e,n))},max(e,n){return this.check(Qs(e,n))},int(e){return this.check(bi(e))},safe(e){return this.check(bi(e))},positive(e){return this.check(vc(0,e))},nonnegative(e){return this.check(ei(0,e))},negative(e){return this.check(bc(0,e))},nonpositive(e){return this.check(Qs(0,e))},multipleOf(e,n){return this.check(wc(e,n))},step(e,n){return this.check(wc(e,n))},finite(){return this}}));function $0(e){return nh(Ju,e)}const N0=$("ZodNumberFormat",(e,n)=>{Jd.init(e,n),Ju.init(e,n)});function bi(e){return th(N0,e)}const j0=$("ZodBoolean",(e,n)=>{Vd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Eh(e,t,r)});function T0(e){return rh(j0,e)}const A0=$("ZodUnknown",(e,n)=>{Kd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>$h()});function Ec(){return oh(A0)}const F0=$("ZodNever",(e,n)=>{Wd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ih(e,t,r)});function Vu(e){return sh(F0,e)}const C0=$("ZodArray",(e,n)=>{Ss(),Xd.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Fh(e,t,r,o),e.element=n.element},{min(e,n){return this.check(as(e,n))},nonempty(e){return this.check(as(1,e))},max(e,n){return this.check($u(e,n))},length(e,n){return this.check(Nu(e,n))},unwrap(){return this.element}});function Sr(e,n){return yh(C0,e,n)}const Ku=$("ZodObject",(e,n)=>{Ss(),nm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ch(e,t,r,o),Qf(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return rn(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Dn(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Dn(this._zod.def,{catchall:Ec()}))},loose(){return this.clone(Dn(this._zod.def,{catchall:Ec()}))},strict(){return this.clone(Dn(this._zod.def,{catchall:Vu()}))},strip(){return this.clone(Dn(this._zod.def,{catchall:void 0}))},extend(e){return Uf(this,e)},safeExtend(e){return qf(this,e)},merge(e){return Gf(this,e)},pick(e){return Rf(this,e)},omit(e){return Df(this,e)},partial(...e){return Ya(Qi,this,e[0])},exactPartial(...e){return Ya(Hu,this,e[0],"exactPartial")},required(...e){return Bf(Yu,this,e[0])}});function Z0(e,n){const t={type:"object",shape:e??{},...ee(n)};return new Ku(t)}function kn(e,n){return new Ku({type:"object",shape:e,catchall:Vu(),...ee(n)})}const Wu=$("ZodUnion",(e,n)=>{Su.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Zh(e,t,r,o),e.options=n.options});function L0(e,n){return new Wu({type:"union",options:e,...ee(n)})}const R0=$("ZodDiscriminatedUnion",(e,n)=>{Wu.init(e,n),rm.init(e,n)});function D0(e,n,t){return new R0({type:"union",options:n,discriminator:e,...ee(t)})}const U0=$("ZodIntersection",(e,n)=>{om.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Lh(e,t,r,o)});function q0(e,n){return new U0({type:"intersection",left:e,right:n})}const G0=$("ZodTuple",(e,n)=>{Ss(),sm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Rh(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new Qi({type:"optional",innerType:n}))})}});function jt(e,n,t){const r=n instanceof De,o=r?t:n,s=r?n:null;return new G0({type:"tuple",items:e,rest:s,...ee(o)})}const vi=$("ZodEnum",(e,n)=>{im.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(r,o,s)=>Nh(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new vi({...n,checks:[],...ee(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new vi({...n,checks:[],...ee(o),entries:s})}});function rn(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new vi({type:"enum",entries:t,...ee(n)})}const B0=$("ZodLiteral",(e,n)=>{am.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>jh(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function xn(e,n){return new B0({type:"literal",values:Array.isArray(e)?e:[e],...ee(n)})}const J0=$("ZodTransform",(e,n)=>{Ss(),cm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Ah(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new fu(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(po(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(po(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function V0(e){return new J0({type:"transform",transform:e})}const Qi=$("ZodOptional",(e,n)=>{Pu.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>qu(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Ic(e){return new Qi({type:"optional",innerType:e})}const Hu=$("ZodExactOptional",(e,n)=>{um.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>qu(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function K0(e){return new Hu({type:"optional",innerType:e})}const W0=$("ZodNullable",(e,n)=>{lm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Dh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function $c(e){return new W0({type:"nullable",innerType:e})}const H0=$("ZodDefault",(e,n)=>{fm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>qh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function Y0(e,n){return new H0({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():su(n)}})}const X0=$("ZodPrefault",(e,n)=>{pm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Gh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Q0(e,n){return new X0({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():su(n)}})}const Yu=$("ZodNonOptional",(e,n)=>{dm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Uh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function eg(e,n){return new Yu({type:"nonoptional",innerType:e,...ee(n)})}const ng=$("ZodCatch",(e,n)=>{mm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Bh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function tg(e,n){return new ng({type:"catch",innerType:e,catchValue:typeof n=="function"?n:np(n)})}const rg=$("ZodPipe",(e,n)=>{hm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Jh(e,t,r,o),e.in=n.in,e.out=n.out});function Nc(e,n){return new rg({type:"pipe",in:e,out:n})}const og=$("ZodReadonly",(e,n)=>{gm.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Vh(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function sg(e){return new og({type:"readonly",innerType:e})}const ig=$("ZodCustom",(e,n)=>{ym.init(e,n),Ge.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Th(e,t,r,o)});function ag(e,n={}){return bh(ig,e,n)}function cg(e,n){return vh(e,n)}const Mt={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},rt={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.36,.75,.65],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:xe(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:ni("Rock–Paper–Scissors",1),good:ni("Good RPS",.5),bad:ni("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},wi=e=>e==="costlySignaling"?60:20;function ni(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const Xu={rep:"Replicator",entropy:"Regularized Replicator",logit:"Logit",imit:"Imitative Logit",bnn:"BNN",smith:"Smith",projection:"Projection",custom:"Custom"},ea={...Xu,may:"Maynard Smith"},ls={ftrl:"FTRL",prox:"Mirror-Prox",pg:"Projected Gradient"};function ht(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>Mt[e][2],i=()=>r()?1:e==="cube"?3:2,a=()=>r()?3:t()?6:2**i();function c(g){return g.length===s().length&&g.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||g[0]+g[1]<=1+1e-12)&&(!r()||Math.abs(qt(g)-1)<=1e-12)}function u(g){return g.every(b=>b>0&&b<1)&&(!t()||g[0]+g[1]<.9999999)}function l(g){return r()?[g]:t()?[g>>1,g%2]:xe(i()).map(b=>g>>i()-1-b&1)}function p(g){const b=l(g);return r()?xe(3).map(w=>+(g===w)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const f=g=>[1-g,g],m=g=>r()?[g]:t()?[[g[0],g[1],Math.max(0,1-g[0]-g[1])],f(g[2])]:g.map(f),d=g=>r()?g[0]:t()?[g[0][0],g[0][1],g[1][1]]:g.map(b=>b[1]);function h(g){if(r()){const w=xf(g);return qt(w)>0?w:[1/3,1/3,1/3]}const b=g.map(w=>Ze(w));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(g,b,w=0){const k=g*(r()?3:2)+b;return i()===3?2*k+w:k}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:a,actions:l,vertex:p,probs:m,flatten:d,validPoint:c,interior:u,safe:h,payoffIndex:y}}const Qu="#155ed0",ug={field:"#aaaaaa",rest:Qu},ki={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},_o={trace:["Highlighted orbit","orbit","purple",1.25,100],orbits:["Other orbits","wave","nbBlue",.75,100],field:["Vector field","vector","custom",1,100],start:["Initial points","target","nbBlue",3,95],tracker:["Playback marker","play","purple",5.5,100],ne:["Nash equilibria","marker","nbRed",3.5,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",13,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",12,100]},el=()=>Object.fromEntries(Object.entries(_o).map(([e,n])=>[e,{show:!["start","field"].includes(e),ink:n[2],custom:ug[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),mo={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},nl={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},na=e=>({...e==="cube"?{theta:75.736,phi:58.522}:{theta:75,phi:30},roll:0,scale:1}),fs=1,ho="hybrid-preview-1",ta="matching-pennies-rk4-1",tl="square-replicator-rk4-1",ra="outside-option-rk4-1",rl="prism-replicator-rk4-1",ol="cube-replicator-rk4-1",sl="simplex-replicator-rk4-1",oa="regularized-replicator-rk4-1",sa="imitative-logit-rk4-1",ia="logit-rk4-1",Ps="smith-rk4-1",Os="bnn-rk4-1",Es="projection-rk4-1",ps="maynard-smith-rk4-1",aa="ftrl-entropy-1",ca="mirror-prox-entropy-1",Is="projected-gradient-1",il=[ho,ta,tl,ra,rl,ol,sl,oa,sa,ia,Ps,Os,Es,ps,aa,ca,Is],Ie=(e,n)=>$0().min(e).max(n),nt=(e,n)=>bi().min(e).max(n),bn=T0(),rr=Bu().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),Mr=e=>rn(Object.keys(e)),lg=Ie(-999,999),Tt=e=>Sr(lg).length(e),al=rr.refine(e=>e.trim().length>0,"Missing game name"),Go={preset:Mr(rt).optional(),name:al},_r=xn(2),ti=xn(3),no=D0("kind",[kn({...Go,kind:xn("square"),dimensions:jt([_r,_r]),coordinates:xn("bottom,right"),payoffs:jt([Tt(4),Tt(4)])}),kn({...Go,kind:xn("prism"),dimensions:jt([ti,_r]),coordinates:xn("top,middle,right"),payoffs:jt([Tt(6),Tt(6)])}),kn({...Go,kind:xn("cube"),dimensions:jt([_r,_r,_r]),coordinates:xn("bottom,right,back"),payoffs:jt([Tt(8),Tt(8),Tt(8)]),adjT:Ie(-100,100).optional()}),kn({...Go,kind:xn("simplex"),dimensions:jt([ti,ti]),coordinates:xn("top,middle,bottom"),payoffs:jt([Tt(9)])})]).superRefine((e,n)=>{e.preset&&rt[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function xi(e){const{name:n,shape:t,a:r}=rt[e];return cl(t,{preset:e,name:n,payoffs:r})}function fg(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return cl(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function cl(e,n){switch(e){case"square":return no.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return no.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return no.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return no.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function Tr(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(rt[e.preset].a)}function pg(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0)}function ua(e,n){return n.method==="steps"&&n.rule==="ftrl"?aa:n.method==="steps"&&n.rule==="prox"?ca:n.method==="steps"&&n.rule==="pg"?Is:n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?ps:ho:n.method==="flow"&&n.flow==="bnn"?Os:n.method==="flow"&&n.flow==="smith"?Ps:n.method==="flow"&&n.flow==="projection"?Es:n.method==="flow"&&n.flow==="logit"?ia:n.method==="flow"&&n.flow==="imit"?sa:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?oa:pg(n)?e.kind==="simplex"?sl:e.kind==="cube"?ol:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(rt.outside.a)?ra:rl:e.preset==="pennies"&&!Tr(e)?ta:tl:ho}const jc=nt(1,9999),Tc=Sr(Ie(0,1)).min(2).max(3),Ft=kn({show:bn,ink:Mr(ki),custom:Bu().regex(/^#[0-9a-f]{6}$/i),alpha:nt(0,100),size:Ie(.25,5),dash:rn(["solid","dashed","dotted"]),marker:rn(["ring","disc","diamond","square"]),scheme:rn(["Flat","Ocean","Solar"])}),Bo=Ft.extend({size:Ie(1,13)}),Ac=Ft.extend({size:Ie(9,20)}),dg=kn({trace:Ft.extend({initial:bn}),orbits:Ft,field:Ft,start:Bo,tracker:Bo,ne:Bo,rest:Bo,response:Ft.extend({size:Ie(5,26)}),weight:Ac,border:Ft,grid:Ft,payoffLabels:Ac}),ul=1e3,pt=128,ll={dynamics:kn({method:rn(["flow","steps"]),flow:Mr(ea),expr:Sr(rr).min(2).max(3),lambda:Ie(0,100),temp:Ie(.01,100),horizon:Ie(.1,100),resolution:nt(50,ul),rule:Mr(ls),step:Ie(1e-4,2),iterations:nt(1,1e3),noise:Ie(0,10),randomSeed:jc}),initial:kn({p:Tc,group:rn(["single","sample","grid","interior","random","custom"]),dx:Ie(.025,1),dy:Ie(.025,1),dz:Ie(.025,1),ix:Ie(.025,.49),iy:Ie(.025,.49),number:nt(1,pt),seed:jc,starts:Sr(Tc).max(pt)}),analysis:kn({orbits:bn,rest:bn,eqIndex:nt(0,100),precision:nt(2,6)}),view:kn({view:rn(["phase","history"]),theta:Ie(0,360),phi:Ie(0,360),roll:Ie(0,360).optional(),scale:Ie(.6,1.4),signpost:bn,depthCue:Mr(nl)}),playback:kn({time:Ie(0,1e3),speed:xn([.25,.5,1,2,4,8]),loop:bn,live:bn}),layout:kn({preview:bn,format:Mr(mo),width:Ie(30,500),height:Ie(30,500),locked:bn,padding:nt(0,18),background:rn(["Paper","Ivory","Transparent"]),mono:bn,caption:bn}),text:kn({points:Ie(8,20),labels:bn,axisLabels:bn.optional(),ticks:bn,heading:rr,axes:Sr(rr).min(2).max(3),xtick:Ie(.05,1),ytick:Ie(.05,1),timeAxis:rr,probAxis:rr}),arrows:kn({heads:nt(0,6),tip:Ie(3,18),position:Ie(.05,.95),stagger:bn,density:nt(5,23),length:Ie(4,32),normalize:bn,vectorTip:Ie(2,18),origin:rn(["grid","seeds"])}),output:kn({outputLayout:rn(["view","paper"]),imageType:rn(["PNG","SVG"]),multiplier:xn([1,2,4]),file:rr,filetype:rn(["PDF","SVG","PNG"]),dpi:xn([150,300,600,1200]),embed:bn,fps:xn([24,30,60]),seconds:nt(1,120),movie:rn(["H.264","ProRes 422"]),trail:rn(["Full orbit","Reveal over time"])})},mg=kn({format:xn("GameSeer"),version:xn(fs),engine:rn(il),game:no,...ll,layers:dg}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:a,coords:c}=ht(n.kind),u=(f,m)=>i.addIssue({code:"custom",path:f,message:m}),l=c().length;t.expr.length!==l&&u(["dynamics","expr"],"Expected "+l+" field components"),o.axes.length!==l&&u(["text","axes"],"Expected "+l+" axis labels");const p="Expected "+l+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");a(r.p)||u(["initial","p"],p),r.starts.forEach((f,m)=>{a(f)||u(["initial","starts",m],p)}),(r.group==="single"&&r.starts.length||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&u(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&u(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&u(["playback","time"],"Position outside the trajectory or invalid iteration"),e!==ho&&e!==ua(n,t)&&u(["engine"],"The selected solver is incompatible with this game and dynamics.")}),Fc=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:le(1-t,14));function ds(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:a}=ht(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!Tr(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(p=>[.5-p,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(p=>Fc(n(),p));if(e.group==="sample"&&o()){const p=e.game.preset==="rps"&&!Tr(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return p.flatMap(f=>{const m=[f,(1-f)/2,(1-f)/2];return p.length===3?[m,[m[1],m[0],m[2]],[m[2],m[1],m[0]]]:[m]})}if(["sample","random"].includes(e.group)){const p=Li(e.seed);return xe(e.group==="sample"?8:e.number).map(()=>{const f=s().map(()=>le(.03+.94*p(),4));return(r()||o())&&f[0]+f[1]>1&&(f[0]=le(1-f[0],4),f[1]=le(1-f[1],4)),o()&&(f[2]=le(1-f[0]-f[1],4)||0),Fc(n(),f)})}const c=e.group==="interior",u=[],l=p=>{if(o()&&p.length===2&&(p=[...p,le(1-p[0]-p[1],6)||0]),p.length===s().length){i(p)&&(!c||a(p))&&u.push(p);return}const f=p.length,m=c?[e.ix,e.iy,e.dz][f]:[e.dx,e.dy,e.dz][f];for(let d=c?m:0;d<=1-(c?m:0)+1e-7&&u.length<pt;d+=c?m*2:m)l([...p,le(d,5)])};return l([]),u}function fl(e){return{...na(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:mo.column[1],height:mo.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:el(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"SVG",dpi:150}}function Pr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function pl(){return{...hg("jordan"),time:0}}function hg(e="pennies"){const n=xi(e),t=Mt[n.kind][2],r={game:n,view:"phase",p:rt[e].p.slice(),method:"flow",flow:"rep",lambda:.15,temp:1,horizon:wi(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",expr:t.map(()=>""),orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...fl(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:Pr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=ds(r),r}const dl=256*1024;function ml(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==fs)throw new Error("Unsupported experiment version. Expected version "+fs+".");if(!("engine"in e)||!il.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=mg.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function gg(e){const n=Object.fromEntries(Object.entries(ll).map(([t,r])=>[t,Object.fromEntries(Object.keys(r.shape).map(o=>[o,e[o]]))]));return e.axisLabels===e.labels&&delete n.text.axisLabels,e.roll===0&&delete n.view.roll,ml({format:"GameSeer",version:fs,engine:ua(e.game,e),game:e.game,...n,layers:e.styles})}function la(e){return JSON.stringify(gg(e),null,2)+`
`}function _i(e){if(new TextEncoder().encode(e).length>dl)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:a,layout:c,text:u,arrows:l,output:p,layers:f}=ml(n);return{game:t,...r,...o,...s,...i,roll:i.roll??0,...a,...c,...u,axisLabels:u.axisLabels??u.labels,...l,...p,styles:f}}const zi=e=>le(e*100,1)+"%",Ae=e=>"var(--"+e+")",hl=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function zo(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history",s=()=>t()?ls[e.rule]:ea[e.flow];function i(u){if(e.mono)return Ae(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const p=e.styles.trace.scheme;return p==="Flat"?i("trace"):Ae(p==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:Ae(l.ink)}function a(){const u=t()?Math.round(e.time):e.time;return Ze(u/r())}function c(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,p=l*a(),f=Math.floor(p),m=u.track[f],d=u.track[Math.min(f+1,l)];return t()?u.track[Math.round(p)]:m.map((h,y)=>h+(p-f)*(d[y]-h))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:a,atTime:c}}function Xo(e,n){if(e.data==="Experiment")return la(e);const{discrete:t,end:r}=zo(e),{coords:o}=ht(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const c=n.track,u=[[t()?"iteration":"t",...o()]];return c.forEach((l,p)=>u.push([le(r()*p/(c.length-1),6),...l.map(f=>le(f,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(c,u=!1)=>c.map(l=>({name:hl(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,a={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((c,u)=>[o()[u],c])),nash:n.ne,nashComponents:s(n.sets),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds};return e.data==="Points"?JSON.stringify(a,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const yg=`{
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
`,bg=`{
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
`,vg=`{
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
`,wg=`{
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
`,kg=`{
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
`,xg=`{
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
`,_g=`{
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
`,gl=Z0({mode:rn(["explore","experiment","figure"]),explore:rn(["Game","Dynamics","Points","Analysis"]),figure:rn(["Layout","Labels","Style","Arrows"]),layer:rn(Object.keys(_o))}),Qo={mode:"explore",explore:"Game",figure:"Layout",layer:"trace"},yl=new URLSearchParams(location.search).get("portrait")??"",go=new Map([["matching-pennies",yg],["costly-signaling",bg],["jordans-matching-pennies",vg],["good-rps",wg],["outside-option",kg],["harmonic-game",xg],["rock-paper-scissors",_g]]).get(yl),zg=new URL(".",location.href).pathname,ms="gameseer:"+zg+(go?"portrait:"+yl+":":""),Mg=performance.getEntriesByType("navigation")[0],bl=Mg?.type==="reload";function vl(e){return go?bl?sessionStorage.getItem(ms+e):null:localStorage.getItem(ms+e)}function Sg(){try{const e=vl("experiment");if(e)return _i(e)}catch{}if(go)return _i(go)}function Pg(){try{const e=gl.parse(JSON.parse(vl("preferences")??"null"));return bl?e:{...e,mode:Qo.mode,explore:Qo.explore}}catch{return Qo}}function wl(e){try{const n=go?sessionStorage:localStorage;n.setItem(ms+"experiment",la(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(ms+"preferences",JSON.stringify(gl.parse(e)))}catch{}}function kl(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function Og(e){if(e.size>dl)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return _i(t)}const fr=Math.PI/180;function Eg(e,n,t=0){const r=e*fr,o=n*fr,s=t*fr,i=Math.sin(r),a=Math.cos(r),c=Math.sin(o),u=Math.cos(o),l=Math.sin(s),p=Math.cos(s),f=[[-c,a*u,i*u],[u,a*c,i*c],[0,-i,a]].map(([b,w,k])=>[p*b-l*w,l*b+p*w,k]),[m,d,h]=f,y=([b,w,k])=>(b-=.5,w-=.5,k-=.5,[m[0]*b+d[0]*w+h[0]*k,m[1]*b+d[1]*w+h[1]*k,m[2]*b+d[2]*w+h[2]*k]),g=f.reduce((b,w,k)=>w[2]>1e-10?b|4>>k:b,0);return{theta:e,phi:n,roll:t,axes:f,project:y,nearest:g}}function Ig(e,n,t,r,o){const s=n.length===6,[i,a]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),c=s?2/Math.sqrt(3):Math.SQRT2,u=b=>Math.abs(b)+c*Math.sqrt(Math.max(0,1-b*b)),l=Math.cos(Math.PI/8)+c*Math.sin(Math.PI/8),p=Math.max(c,u(e.axes[2][0])),f=Math.max(l,u(e.axes[2][1])),m=Math.max(1,Math.min(r/p,o/f)),d=Math.max(1,Math.min(r/c,o/l)),h=t[0]-i*m,y=t[1]-a*m;return{map:b=>{const[w,k,z]=e.project(b);return[h+m*w,y+m*k,z]},size:m,maxSize:d,ox:h,oy:y,cam:e,vertices:n,center:t,width:r,height:o}}const Mi=new WeakMap;function xl(e,n,t){if(e.length<3)return e;const r=Mi.get(e);if(r?.pixels===t)return r.points;const o=e.map(n),s=(.5/t)**2,i=[e[0]],a=[e.length-1];let c=0;for(;a.length;){const u=a.pop(),[l,p,f]=o[c],m=o[u][0]-l,d=o[u][1]-p,h=o[u][2]-f,y=m*m+d*d+h*h;let g=s,b=-1;for(let w=c+1;w<u;w++){const k=o[w][0]-l,z=o[w][1]-p,_=o[w][2]-f,x=y?Ze((k*m+z*d+_*h)/y):0,P=(k-x*m)**2+(z-x*d)**2+(_-x*h)**2;P>g&&(g=P,b=w)}b<0?(i.push(e[u]),c=u):(Math.min(b-c,u-b)<(u-c)/16&&(b=c+u>>1),a.push(u,b))}return Mi.set(e,{pixels:t,points:i}),i}function $g(e,n,t){const r=e.filter(u=>u.length>2&&Mi.get(u)?.pixels!==t);if(!r.length)return;let o,s;function i(){typeof requestIdleCallback=="function"?o=requestIdleCallback(a):s=window.setTimeout(a,0)}function a(u){const l=performance.now()+4;for(;r.length&&performance.now()<l&&(!u||u.timeRemaining()>1);)xl(r.pop(),n,t);r.length&&i()}const c=requestAnimationFrame(i);return()=>{cancelAnimationFrame(c),o!==void 0&&cancelIdleCallback(o),s!==void 0&&clearTimeout(s)}}const _l=e=>(e%360+360)%360;function Ng([e,n,t],r){const o=l=>le(_l(l/fr),12)%360,s=Math.hypot(t[0],t[1]),i=t[0]*Math.sin(r)-t[1]*Math.cos(r)<0?-1:1,a=s<1e-12?r:Math.atan2(i*t[0],-i*t[1]),c=([l,p])=>Math.cos(a)*l+Math.sin(a)*p,u=Math.atan2(-c(e),c(n));return[o(Math.atan2(i*s,t[2])),o(u),o(a)]}function jg({cam:e,size:n},t=1){return fa(e,1/(.78*n*t*fr))}function fa(e,n){let t=e.axes,r=[e.theta,e.phi,e.roll],o=0,s=0;return(i,a)=>{const c=i-o,u=a-s,l=Math.hypot(c,u);if(!l)return r;o=i,s=a;const p=c/l,f=u/l,m=l*n*fr,d=Math.cos(m),h=Math.sin(m);return t=t.map(([y,g,b])=>{const w=p*y+f*g,k=(d-1)*w+h*b;return[y+p*k,g+f*k,d*b-h*w]}),r=Ng(t,r[2]*fr),r}}function Tg(e,n){const[t,r,o]=e.axes.map(s=>s[2]);return n?[[[0,2,4],-o,.12],[[1,3,5],o,.12],[[2,3,5,4],(Math.sqrt(3)*t+r)/2,.095],[[0,1,5,4],-r,.07],[[0,1,3,2],(-Math.sqrt(3)*t+r)/2,.055]]:[[[0,1,3,2],-t,.095],[[4,5,7,6],t,.095],[[0,1,5,4],-r,.055],[[2,3,7,6],r,.055],[[0,2,6,4],-o,.125],[[1,3,7,5],o,.125]]}function ri(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Zn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function Ag(e,n,t=1){const r=[],o=e.length-1;let s=0,i,a=e[0],c=0;for(let u=1;u<=o;u++){const l=e[u-1],p=e[u],f=Math.floor((u-1)*t/o),m=n?Math.max(1,Math.ceil(Math.abs(p[2]-l[2])*n)):1;for(let d=1;d<=m;d++){const h=d===m?p:ln(l,p,d/m),y=(u-1+d/m)/o,g=n?Math.round((a[2]+h[2])*n/2):0;(!i||g!==i.z||f!==i.tone)&&(i={z:g,tone:f,offset:s,points:[a],times:[c]},r.push(i)),i.points.push(h),i.times.push(y),s+=Zn(a,h),a=h,c=y}}return r}const cn=e=>le(e[0],3)+" "+le(e[1],3);function hs({points:e,times:n}){let t="M"+cn(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+cn(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const a=i+s>>1;n[a]<=o?s=a:i=a}return t.slice(0,r[s])+"L"+cn(ln(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function Fg(e){const n=[],t=[],r=1.25*e;function o(a,c,u=!1,l="solid"){const p={width:c,reveal:u,dash:l,cuts:[],runs:[],heads:[],length:0};n.push(p);for(let f=1;f<a.length;f++){const m=a[f-1],d=a[f],h=Zn(m,d),y=p.length;p.length+=h,!(h<.002)&&t.push({p:m,q:d,len:h,path:p,start:y,i:f,count:a.length-1,dx:d[0]-m[0],dy:d[1]-m[1],left:Math.min(m[0],d[0]),right:Math.max(m[0],d[0]),top:Math.min(m[1],d[1]),bottom:Math.max(m[1],d[1])})}return p}function s(a,c){return a.dash==="solid"||(a.dash==="dashed"?c%10<=6:c%5<=1)}function i(){t.sort((a,c)=>a.left-c.left);for(let a=0;a<t.length;a++){const c=t[a];for(let u=a+1;u<t.length;u++){const l=t[u];if(l.left>c.right)break;if(l.top>c.bottom||l.bottom<c.top||c.path===l.path&&Math.abs(c.i-l.i)<2)continue;const p=c.dx*l.dy-l.dx*c.dy;if(Math.abs(p)<1e-6)continue;const f=l.p[0]-c.p[0],m=l.p[1]-c.p[1],d=(f*l.dy-m*l.dx)/p,h=(f*c.dy-m*c.dx)/p;if(d<0||d>1||h<0||h>1)continue;const y=c.start+c.len*d,g=l.start+l.len*h;if(c.path===l.path&&Math.abs(y-g)<16*e)continue;const b=c.p[2]+d*(c.q[2]-c.p[2])-l.p[2]-h*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const w=b>0?c:l,k=b>0?l:c,z=b>0?g:y;if(!s(w.path,b>0?y:g))continue;const _=Math.abs(p)/(c.len*l.len),x=Math.min(4*e+r,(r+w.path.width*.5)/Math.max(_,.44))+k.path.width*.45,P=w.path.reveal?(w.i-1+(b>0?d:h))/w.count:0;k.path.cuts.push({lo:z-x,hi:z+x,time:P})}}for(const a of n){a.cuts.sort((u,l)=>u.lo-l.lo);const c=[];for(const u of a.cuts){const l=c.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):c.push(u)}a.cuts=c}return n}return{add:o,compute:i}}function Cg(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,a=0;for(let c=1;c<t.length;c++){const u=t[c-1],l=t[c],p=Zn(u,l),f=i+p;if(!p)continue;let m=i;for(;m<f;){for(;a<n.length&&n[a].hi<=m;)a++;const d=n[a];if(d&&d.lo<=m){s=null,m=Math.min(f,d.hi);continue}const h=Math.min(f,d?d.lo:1/0);if(!s){const g=(m-i)/p;s={offset:m,points:[m===i?u:ln(u,l,g)],times:[r[c-1]+g*(r[c]-r[c-1])]},o.push(s)}const y=(h-i)/p;s.points.push(h===f?l:ln(u,l,y)),s.times.push(r[c-1]+y*(r[c]-r[c-1])),m=h}i=f}return o}function Zg(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let a=0;for(let c=0;c<r.length;c++){let u=function(k){const z=y?m.filter(x=>x.time<=k):m,_=i?Ze(k,l.times[0],l.times.at(-1)):1;if(!(g===z.length&&w===_)){if(w=_,g!==z.length){g=z.length;const x=Cg(l,z);if(b=x.map(hs),d){for(;h.length<b.length;){const P=p.cloneNode(!1);h.at(-1).after(P),h.push(P)}x.forEach((P,S)=>be(h[S],"stroke-dashoffset",-P.offset))}}d?h.forEach((x,P)=>be(x,"d",b[P]?.(_)||"")):be(p,"d",b.map(x=>x(_)).join(""))}};const{run:l,node:p}=r[c],f=r[c+1]?.run.offset??t.length;for(;a<o.length&&o[a].hi<=l.offset;)a++;const m=[];for(let k=a;k<o.length&&o[k].lo<f;k++)o[k].hi>l.offset&&m.push(o[k]);if(!m.length&&!i){be(p,"d",hs(l)(1));continue}const d=t.dash!=="solid",h=[p],y=m.some(k=>k.time>0);let g=-1,b=[],w;y||i?n.push(u):u(1)}for(const{node:c,pos:u,time:l}of s){const p=o.filter(m=>m.lo-2<u&&u<m.hi+2),f=m=>be(c,"visibility",m>=l&&!p.some(d=>d.time<=m)?"visible":"hidden");i||p.some(m=>m.time>0)?n.push(f):p.length&&f(1)}}}function pa(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function a(c){c&&((o.sub!=null||o.sup!=null)&&i(),o.base+=c)}for(const c of t.matchAll(r)){if(a(t.slice(s,c.index)),c[1])a(c[1]);else{const u=c[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=c[3]??c[4]}s=c.index+c[0].length}return a(t.slice(s)),n}function Si(e,n){for(const{base:t,sub:r,sup:o}of pa(n))e.append(t),(r||o)&&e.append(J("span","ga-scripts",r?J("sub","",r):null,o?J("sup","",o):null));return e}function Lg(e,n,t){const r=pa(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,a,c)=>i?_e(e,"tspan",{x:o,y:a*t,"font-size":t*c},i).getComputedTextLength():0;for(const{base:i,sub:a,sup:c}of r)o+=s(i,0,1),o+=Math.max(s(a,.28,.72),s(c,-.42,.72));return o}function Cc(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(le(t,4));return[...n,1]}const Zc=new WeakMap;function Rg({corners:e,edges:n,kind:t},r,o,s){const i=Zc.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const a=Cc(s?.25:r),c=Cc(o),u=a.slice(1,-1),l=[];if(s||t==="square"){for(const f of u)l.push([[f,0],[f,1]]);for(const f of c.slice(1,-1))l.push([[0,f],[1,f]])}else if(t==="simplex")for(let f=0;f<3;f++){const m=e[f],d=e[(f+1)%3],h=e[(f+2)%3];for(const y of u)l.push([ln(d,m,y),ln(h,m,y)])}else for(const[f,m,,d]of n){const h=e[f],y=e[m];if(t==="prism"){if(d!==0||h[2]!==0)continue;for(const g of u){const b=ln(h,y,g);l.push([[h[0],h[1],g],[y[0],y[1],g]],[b,[b[0],b[1],1]])}}else for(let g=0;g<h.length;g++)if(!(g===d||h[g]!==0))for(const b of u){const w=h.slice(),k=y.slice();w[g]=b,k[g]=b,l.push([w,k])}}const p={tx:a,ty:c,lines:l};return Zc.set(e,{dx:r,dy:o,history:s,grid:p}),p}function zl(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function Dg(e,n,{panel:t,focus:r,rotating:o,movieMode:s,activeEdit:i,editCaption:a}){const{sq:c,prism:u,sym:l,flat:p,coords:f,validPoint:m}=ht(e.game.kind),{show:d,discrete:h,end:y,history:g,currentRule:b,ink:w,progressAtTime:k,atTime:z}=zo(e);function _(M){return u()?[1-M[0]-.5*M[1],Math.sqrt(3)/2*M[1],M[2]]:M}function x(M){const{project:O}=M;return N=>O(_(N))}function P(M,O,N,K){const B=e.origin==="grid",W=O?Ze(Math.floor(N/13),1,e.density):Ze(Math.round(e.density/4),2,6),oe=xe(W).map(re=>(re+.5)/W);let ae;B?l()?ae=xe(W).flatMap(re=>xe(W-re).map(ge=>[(re+1/3)/W,(ge+1/3)/W,(W-re-ge-2/3)/W])):O?ae=oe.flatMap(re=>oe.map(ge=>[re,ge])):ae=oe.flatMap(re=>oe.flatMap(ge=>oe.map(Ce=>[re,ge,Ce]))).filter(m):ae=[e.p,...n.seeds.filter(re=>re.join(",")!==n.at)];const H=ae.map(re=>{const ge=n.field(re),Ce=M(re),Je=M(re.map((Q,Te)=>Q+.01*ge[Te]));return[Ce,Je,Zn(Ce,Je)]}),D=Math.max(1e-8,...H.map(re=>re[2])),ne=K*Math.min(e.length,O&&B?N/W*.81:45);let ce="",he="";for(const[[re,ge],[Ce,Je],Q]of H){if(Q<D*1e-5)continue;const Te=ne*(e.normalize?1:Q/D),Me=(Ce-re)/Q,pe=(Je-ge)/Q,Re=Math.min(Te*.87,e.vectorTip*K),an=B?.48:0,Pn=re+(1-an)*Te*Me,se=ge+(1-an)*Te*pe,ye=Pn-Re*Me,ke=se-Re*pe,qe=[ye+.2*Re*Me,ke+.2*Re*pe];ce+="M"+cn([re-an*Te*Me,ge-an*Te*pe])+"L"+cn(qe),he+="M"+cn(qe)+"L"+cn([ye+pe*Re*.2,ke-Me*Re*.2])+"L"+cn([Pn,se])+"L"+cn([ye-pe*Re*.2,ke+Me*Re*.2])+"Z"}return{shafts:ce,heads:he}}const S=En.querySelector("svg");function I(M,O,N){const K=!!M&&e.signpost&&t!=="export";if(En.hidden=!K,!K)return;const B=En.parentElement.getBoundingClientRect(),W=B.width<450?4:10,oe=O.left+(O.width-j*ue)/2-B.left-W,ae=B.bottom-3-O.top-(O.height-R*ue)/2,H=se=>[oe+se[0]*ue,ae-se[1]*ue];let D=B.width<415?82:B.width<530?98:112;for(const[se,ye]of N){const ke=H(se),qe=H(ye),Cn=(ke[1]-ke[0])/(qe[0]-ke[0]-qe[1]+ke[1]),et=Math.min(Math.max(...ke),Math.max(...qe),Cn>0&&Cn<1?Math.max(...ln(ke,qe,Cn)):1/0);D=Math.min(D,et+2)}for(const se of ve.querySelectorAll("[data-pay-label]")){const ye=se.getBoundingClientRect();D=Math.min(D,Math.max(ye.left-B.left-W,B.bottom-ye.bottom-3))}const ne=Math.max(62,Math.floor(D)),ce=ne/2,he=ce-(ne<80?15:19),re=[e.game.kind,e.theta,e.phi,e.roll,ne,W].join(",");if(En.dataset.view===re)return;En.dataset.view=re,Object.assign(En.style,{width:ne+"px",height:ne+"px",left:W+"px"}),be(S,"viewBox","0 0 "+ne+" "+ne),S.replaceChildren();const ge=M.cam.axes,Ce=_([0,0,0]),Je=f().map((se,ye)=>{const qe=_(xe(3).map(et=>+(ye===et))).map((et,xr)=>et-Ce[xr]),Cn=xe(3).map(et=>qt(qe.map((xr,Bs)=>xr*ge[Bs][et])));return{name:se,v:Cn,color:Ae(["x","y","gold"][ye])}}).sort((se,ye)=>se.v[2]-ye.v[2]);Xe(En,"Rotate "+f().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const Q=(se,ye)=>[ce+ye*se[0],ce+ye*se[1]],Te=(se,ye,ke,qe,Cn=1,et="none")=>_e(S,"line",{x1:se[0],y1:se[1],x2:ye[0],y2:ye[1],stroke:ke,"stroke-linecap":"round","stroke-width":qe,opacity:Cn,"stroke-dasharray":et}),Me=(se,ye,ke,qe="none")=>_e(S,"circle",{cx:se[0],cy:se[1],r:ye,fill:ke,stroke:qe,"stroke-width":1.2}),pe=[ce,ce],Re=xe(49).map(se=>{const ye=2*Math.PI*se/48;return ge[0].map((ke,qe)=>ke*Math.cos(ye)+ge[1][qe]*Math.sin(ye))}),an=Re.map(se=>Q(se,he*.92));_e(S,"polygon",{points:an.map(cn).join(" "),fill:Ae("accent"),"fill-opacity":.06});for(const se of[!1,!0]){let ye="";for(let ke=1;ke<an.length;ke++)Re[ke][2]+Re[ke-1][2]>0===se&&(ye+="M"+cn(an[ke-1])+"L"+cn(an[ke]));_e(S,"path",{d:ye,fill:"none",stroke:Ae("axis"),"stroke-width":se?1.1:.85,opacity:se?.48:.23})}for(const{v:se,color:ye}of Je){const ke=Q(se,-he*.91);Te(pe,ke,ye,1.25,.52,"2 3.5"),Zn(ke,pe)>8&&Me(ke,2.1,Ae("paper"),ye)}const Pn=[];for(const{name:se,v:ye,color:ke}of Je){const qe=Math.hypot(ye[0],ye[1]),Cn=qe>.001?[ye[0]/qe,ye[1]/qe]:[.74,.68],et=Q(ye,he),xr=Math.min(8,he*qe*.62);he*qe>=7?(Te(pe,Q(Cn,he*qe-xr*.65),ke,ne<80?1.65:2),_e(S,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:ke,transform:"translate("+cn(et)+") rotate("+Math.atan2(Cn[1],Cn[0])*180/Math.PI+") scale("+xr/8+")"})):Me(pe,5.6,Ae("paper"),ke);const Bs=Math.max(14,he*qe+(ne<80?8:10));let Ga=[],Ba=1/0;for(const Ja of[0,.45,-.45,.85,-.85,1.3,-1.3]){const Va=Math.atan2(Cn[1],Cn[0])+Ja,Js=Q([Math.cos(Va),Math.sin(Va)],Bs),Ka=Math.abs(Ja)+10*Pn.filter(Co=>Zn(Js,Co.p)<14).length+4*Je.filter(Co=>Co.name!==se&&Zn(Js,Q(Co.v,he))<10).length;Ka<Ba&&(Ga=Js,Ba=Ka)}Pn.push({name:se,color:ke,p:Ga})}Me(pe,3.3,Ae("ink"),Ae("paper"));for(const{p:se,name:ye,color:ke}of Pn)_e(S,"text",{x:se[0],y:se[1]+.5,fill:ke,"font-size":ne<80?13:16,"font-weight":600,"font-style":"italic","font-family":Ae("serif"),"text-anchor":"middle","dominant-baseline":"central"},ye)}const E=ve.getBoundingClientRect(),F=Qe(".gs-main").classList.contains("ga-paper-grid")?zl(e):null,j=F?.W??E.width,R=F?.H??E.height;if(j<40||R<40||!E.width||!E.height)return null;ve.replaceChildren(),be(ve,"viewBox","0 0 "+j+" "+R),F?be(ve,"text-rendering","geometricPrecision"):ve.removeAttribute("text-rendering"),Xe(ve,e.game.name+" · "+b()+" · "+(g()?"Strategy history":Mt[e.game.kind][1]+" phase portrait"));const C=g()||p();C&&(En.hidden=!0);const q=F?Math.min(R,j)*e.padding/100:8,A=!F&&(j<398||R<338),L=A?.92:1,V=F?.font??Ze(e.points*1.1*L,11,A?14:20),ie=Ae("serif"),ue=Math.min(E.width/j,E.height/R),je=e.labels,on=je?e.heading.trim():"",nn=e.caption?e.game.name+" · "+b():"",Tn=t!=="export"&&!r;i?Wo.querySelectorAll("button").forEach(M=>M.remove()):Wo.replaceChildren();const _n=je?Math.max(25,V*2.15):Math.max(0,V+4-q),Yt=F&&je?Math.max(q,V*.7):q,sn=Yt+_n+3,zn=q+6;function $t(M,O,N,K,B,W,oe,ae=!1,H={}){if(i?.dataset.plotKey===N)return;const D=String(N.startsWith("axes.")?e.axes[Number(N.slice(5))]:e[N]).trim(),ne=!D&&N==="heading";if(ne&&!Tn)return;const ce=D||B;let he=0;if(!ne){const ge=H.italic??(!g()&&N.startsWith("axes.")),Ce=bt(0,0,"",W,H.fill||Ae("ink"),"start",{"data-label":N,opacity:H.opacity??1,"font-weight":N==="heading"?600:H.weight||400,"font-style":ge?"italic":"normal","xml:space":"preserve"}),Je=Lg(Ce,ce,W),Q=Math.min(1,Math.max(12,oe)/Math.max(1,Je));he=Je*Q,H.anchor==="end"&&(M-=he/2),H.anchor==="start"&&(M+=he/2),ae||(M=Ze(M,he/2+3,j-he/2-3)),be(Ce,"transform","translate("+M+" "+O+")"+(ae?" rotate(-90)":"")+" scale("+Q+" "+Math.max(.82,Q)+") translate("+-Je/2+" 0)")}if(t==="export")return;M=M*ue+(E.width-j*ue)/2,O=O*ue+(E.height-R*ue)/2;const re=Fe(ne?ce:"",()=>a(N,K,re,M,O),"ga-editable"+(ne?" ga-placeholder":""),ne?"edit":"");Xe(re,"Edit "+K.toLowerCase()),re.dataset.plotKey=N,re.onpointerdown=ge=>{i&&ge.preventDefault()},re.style.left=M+"px",re.style.top=O+"px",ne||(re.style.width=he*ue+10+"px",re.style.height=W*1.3*ue+3+"px"),re.style.transform="translate(-50%,-50%)"+(ae?" rotate(-90deg)":""),Wo.append(re)}function bt(M,O,N,K=V,B=Ae("ink"),W="middle",oe={}){return _e(ve,"text",{x:M,y:O,fill:B,"font-family":ie,"font-size":K,"text-anchor":W,"dominant-baseline":"central",...oe},N)}function Dr(M,O,N,K){const B=bt(M,O,nn,K,Ae(on?"quiet":"ink")),W=B.getComputedTextLength();W>N&&(be(B,"font-size",Math.max(10,K*N/W)),B.getComputedTextLength()>N&&(be(B,"textLength",N),be(B,"lengthAdjust","spacingAndGlyphs")));const oe=Math.min(W,N),ae=Ze(M,(j-N+oe)/2,(j+N-oe)/2);return be(B,"x",ae),ae+oe/2}const Nt=l()&&!g(),yr=(e.axisLabels??je)&&C&&!Nt,qn=!g()&&d("payoffLabels"),Xt=yr&&e.ticks,Gn=Ze(e.styles.payoffLabels.size*L,9,A?15:20),br=A?Math.min(V,11.5):V,Ur=.7*Gn+Math.max(8,Xt?.7*br:0)+2,T=qn&&c()?Ur+.4*Gn:0,Z=V*1.29,Y=(Xt?V*1.56:0)+(yr?V*1.76:0),G=Xt?V*(e.ytick.toString().length>4?3.25:2.6)+12:0;let U=q+G+(yr?Z*1.33:12),fe=j-q-12,me=R-zn-Y-T,we=sn+7+T;if(g()&&(we+=V*2.2,fe-=8),c()&&!g()){const M=Math.max(24,Math.min(fe-U,me-we));U+=(fe-U-M)/2,fe=U+M,we+=(me-we-M)/2,me=we+M}if(Nt){const M=qn?Gn*1.75:8,O=Math.min(j-2*q-2*(qn?Math.max(30,Gn*2.2):11),(R-sn-zn-2*M-14)*2/Math.sqrt(3));U=(j-O)/2,fe=U+O,we=sn+(R-sn-zn-O*Math.sqrt(3)/2)/2,me=we+O*Math.sqrt(3)/2}const Ke=fe-U,We=me-we,Hn=C&&!F?(U+fe)/2:j/2,Mn=2*Math.min(Hn,j-Hn)-2*q-12,An=Yt+_n/2;if(nn&&!on){const M=je?An:(q+_n)/2,O=Dr(Hn,M,Math.max(30,j-2*q-(je?64:12)),V);je&&$t(O+16,M,"heading","Plot title","",V,30)}else je&&$t(Hn,An-(nn?V*.46:0),"heading","Plot title","Add title",V*1.3,Mn),nn&&Dr(Hn,Yt+_n*.86,Math.max(30,Mn),Math.max(11,V*.91));const mn=M=>[U+M[0]*Ke,me-M[1]*We];let Pe=Nt?M=>mn([M[1]+M[0]/2,M[0]]):mn,vt=()=>0,He=null;if(!C){const M=qn?Math.max(108,Gn*9.1):38,O=qn?Math.max(78,Gn*4.8):45,N=Eg(e.theta,e.phi,e.roll),K=[j/2,sn+(R-sn-zn)/2];He=Ig(N,n.corners.map(_),K,e.scale*(j-2*q-M),e.scale*(R-sn-zn-O)),Pe=W=>He.map(_(W)).slice(0,2);const B=x(N);vt=W=>B(W)[2]}const vr=(M,O)=>{const N=(me-O)/We,K=(M-U)/Ke-N/2;return[N,K,1-N-K]},lt=s()?n.line:n.portrait,Yn=[];!g()&&d("orbits")&&n.paths.forEach((M,O)=>{M.length>=2&&(n.at!==M[0].join(",")||!d("trace"))&&Yn.push({path:lt(M),index:O})});const Sn=He&&!F&&t!=="export"&&(e.mono||e.styles.orbits.scheme==="Flat")&&Yn.reduce((M,O)=>M+O.path.length,0)>5e3?He.maxSize*ue:0,Xn=o&&Sn>0,Fn={W:E.width,H:E.height,zoom:ue,left:U,yt:we,span:Ke,rise:We,planar:C,preview:Xn,cancelPreparation:!o&&Sn>0?$g(Yn.map(M=>M.path),_,Sn):void 0,project:Pe,triangle:Nt,fromTriangle:vr,cameraFrame:He},Cs=[],Io=new Set,Na=[],Qn=!C&&e.depthCue==="gaps"?Fg(L):null,Qt=!C&&e.depthCue==="shade",wr=C?[]:Tg(He.cam,u()),qr=M=>n.corners[M],Gr=C?[]:n.corners.map(M=>He.map(_(M))),er=Gr.map(M=>M[2]),ja=C?1:Math.max(...er),Ta=C?-1:Math.min(...er),$o=M=>Ze(.65+.92*(2*M-ja-Ta)/(ja-Ta)),Aa=(M,O,N)=>Qt?.25+.75*$o((er[M]+er[O])/2):Qn&&N<0?.31:1;function Fa(M,O){e.background==="Transparent"?M["stroke-opacity"]*=O:M.stroke="color-mix(in srgb,"+M.stroke+" "+zi(O)+","+Ae("paper")+")"}const nr=(M,O=e.styles[M].size,N=w(M))=>({fill:"none",stroke:N,"stroke-width":Math.max(.35,O*L),"stroke-opacity":e.styles[M].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[M].dash]||"none"});function Ca(M,O,N,K,B){return _e(ve,"line",{x1:M[0],y1:M[1],x2:O[0],y2:O[1],...nr(N,K,B)})}function Za(M,O,N,K,B=w(N),W=ve){const oe=K*L/5,ae=Math.atan2(O[1]-M[1],O[0]-M[0])*180/Math.PI;return _e(W,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+cn(O)+") rotate("+ae+") scale("+oe+")",fill:B,opacity:e.styles[N].alpha/100})}function tr(M,O,N={},K=ve,B=1){const W=e.styles[O==="lead"?"start":O],oe=W.size*L*B,ae=w(O),H=_e(K,"g",{transform:"translate("+cn(M)+")",opacity:W.alpha/100,...N});Io.size&&["rest","ne","border"].includes(O)&&[...Io].some(ne=>Zn(M,Pe(n.corners[ne]))<.01)&&Na.push(H);const D={fill:W.marker==="ring"?Ae("paper"):ae,stroke:W.marker==="ring"?ae:Ae("paper"),"stroke-width":Math.max(1.25,1.55*L)};return["diamond","square"].includes(W.marker)?_e(H,"rect",{x:-oe*.74,y:-oe*.74,width:oe*1.48,height:oe*1.48,rx:.7,transform:W.marker==="diamond"?"rotate(45)":"",...D}):_e(H,"circle",{r:oe,...D}),H}const{tx:gf,ty:yf,lines:bf}=Rg(n,e.xtick,e.ytick,g());function Zs(){if(d("grid"))for(const[M,O]of bf)Ca(Pe(M),Pe(O),"grid")}if(Nt){const M=n.corners.map(Pe);_e(ve,"polygon",{points:M.map(O=>O.join(",")).join(" "),fill:"transparent","data-plane":"true"}),Zs(),d("border")&&_e(ve,"polygon",{points:M.map(O=>O.join(",")).join(" "),...nr("border")})}else if(C){if(_e(ve,"rect",{x:U,y:we,width:Ke,height:We,fill:"transparent","data-plane":"true"}),Zs(),Xt){let M=-1/0;for(const O of gf){if(qn&&(O===0||O===1))continue;const N=U+O*Ke;O>0&&O<1&&(N-M<V*2.65||fe-N<V*2.45)||(M=N,bt(N,me+T+V*1.19,""+le(O*(g()?y():1),3),br,Ae("quiet")))}M=1/0;for(const O of yf){if(qn&&(O===0||O===1))continue;const N=me-O*We;O<1&&(M-N<V*1.38||N-we<V*1.28)||(M=N,bt(U-10,N,""+O,br,Ae("quiet"),"end"))}}if(yr){const M=Xt?V*2.64:V*1.1,O=U-G-Z*.48,N=(me+we)/2,K=g()?e.probAxis:e.axes[1];$t((U+fe)/2,me+T+M,g()?"timeAxis":"axes.0","X-axis label",g()?h()?"Iteration":"Time":"x",Z,Ke);const B=g()||pa(K||"").map(W=>W.base).join("").length>1;$t(O,N,g()?"probAxis":"axes.1","Y-axis label",g()?"Probability":"y",Z,B?We:Z*1.7,B)}d("border")&&_e(ve,"rect",{x:U,y:we,width:Ke,height:We,...nr("border")})}else{if(Qt)for(const[M,O,N]of wr)O>=-1e-7||_e(ve,"polygon",{points:M.map(K=>cn(Gr[K])).join(" "),fill:Ae(e.mono?"black":"axis"),"fill-opacity":N,"data-depth-face":M.join("-")});if(Zs(),d("border"))for(const[M,O,N]of n.edges){const K=ri(wr,M,O),B=[Gr[M],Gr[O]],W=nr("border");W["stroke-opacity"]*=Aa(M,O,K);const oe=_e(ve,"path",{...W,"data-edge":K});Qn&&W["stroke-opacity"]?Qn.add(B,W["stroke-width"],!1,e.styles.border.dash).runs.push({node:oe,run:{points:B,times:[0,1],offset:0}}):be(oe,"d","M"+cn(B[0])+"L"+cn(B[1])),K>0&&(N!==0||!e.rest||!d("rest")||!n.restSets.length)&&(Cs.push(oe),Io.add(M),Io.add(O))}}const No=!C&&(Qt||d("ne")&&n.sets.length||e.rest&&d("rest")&&n.restSets.length),jo=No?Qn?12:Qt?32:96:0,Ls=Xn&&No&&!Qn&&e.styles.orbits.dash==="solid"&&e.styles.orbits.alpha===100&&e.background!=="Transparent"?new Map:null,Br=new Map,Jr=[],kr=No?_e(ve,"g",{"data-scene":"depth"}):null,Rs=M=>No?(Br.has(M)||Br.set(M,_e(null,"g",{"data-depth":M})),Br.get(M)):ve,To=M=>[...Pe(M),vt(M)],Vr=M=>Rs(Math.round(vt(M)*jo));function vf(M,O){let N;Jr.push(K=>{const B=K>=O;B!==N&&(be(M,"visibility",B?"visible":"hidden"),N=B)})}function Ao(M,O,{color:N=w(O),width:K,arrows:B=!1,index:W=-1,dash:oe,rear:ae=!1}={}){if(M.length<2)return;const H=O==="orbits"&&s()&&e.trail==="Reveal over time",D=B&&!e.mono&&e.styles[O].scheme!=="Flat",ne=e.styles[O].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ce=D?Math.min(20,M.length-1):1,he=Q=>{if(!D)return N;const Te=Q/(ce-1||1)*2,Me=Math.min(1,Math.floor(Te));return"color-mix(in srgb,"+Ae(ne[Me])+" "+zi(1-(Te-Me))+","+Ae(ne[Me+1])+")"},re=Qn&&e.styles[O].alpha>0?Qn.add(M,nr(O,K)["stroke-width"],H,e.styles[O].dash):null,ge=O==="orbits"?Ls:null;for(const Q of Ag(M,jo,ce)){const Te=ge?.get(Q.z);if(Te){Te.d+=hs(Q)(1);continue}const Me=nr(O,K,he(Q.tone));if(Qt&&B){const Pn=$o(Q.z/jo);Me["stroke-width"]*=.76+.41*Pn,Fa(Me,.25+.75*Pn)}else ae&&Fa(Me,.58);oe&&(Me["stroke-dasharray"]=oe),Me["stroke-dasharray"]!=="none"&&Object.assign(Me,{"stroke-dashoffset":-Q.offset});const pe=_e(Rs(Q.z),"path",{...Me,"data-curve":O});if(re){re.runs.push({run:Q,node:pe});continue}const Re=hs(Q);if(!H){ge?ge.set(Q.z,{node:pe,d:Re(1)}):be(pe,"d",Re(1));continue}let an;Jr.push(Pn=>{const se=Ze(Pn,Q.times[0],Q.times.at(-1));se!==an&&(be(pe,"d",Re(se)),an=se)})}if(!B||!e.heads)return;const Ce=[0];for(let Q=1;Q<M.length;Q++)Ce.push(Ce[Q-1]+Zn(M[Q],M[Q-1]));const Je=Ce.at(-1);if(!(Je<15))for(let Q=0;Q<e.heads;Q++){const Te=e.stagger&&W>=0?W*.381966%1:0,Me=Je*(Q+(e.position+Te)%1)/e.heads,pe=Ce.findIndex(se=>se>=Me);if(pe<=0)continue;const Re=Xn&&O==="orbits",an=Re?ln(M[pe-1],M[pe],(Me-Ce[pe-1])/(Ce[pe]-Ce[pe-1])):M[pe],Pn=Za(M[pe-1],an,O,e.tip*(O==="trace"?1.3:1),he(Math.floor((pe-1)*ce/(M.length-1))),Rs(Math.round(an[2]*jo)));Qt&&be(Pn,"opacity",e.styles[O].alpha/100*(.25+.75*$o(an[2]))),re?re.heads.push({node:Pn,pos:Re?Me:Ce[pe],time:H?pe/(M.length-1):0}):H&&vf(Pn,pe/(M.length-1))}}if(g()){const M=n.line(n.track),O=f().map((H,D)=>e.axes[D]||H),N=u()?[1,3,2]:[1,2,3],K=H=>Ae(e.mono?"ink":"player"+N[H]),B=Math.min(77,(j-2*q)/O.length);O.forEach((H,D)=>{const ne=j/2+B*(D-(O.length-1)/2),ce=Ca([ne-21,sn+9],[ne-8,sn+9],"trace",2,K(D)),he=e.mono?["none","5 3","1 4"][D]:null;if(he&&be(ce,"stroke-dasharray",he),$t(ne-2,sn+9,"axes."+D,f()[D]+" variable label",H,V*1.15,B-26,!1,{italic:!0,anchor:"start",fill:K(D)}),n.active&&d("trace")){const re=M.map((ge,Ce)=>mn([Ce/(M.length-1),ge[D]]));Ao(re,"trace",{color:K(D),dash:he})}});const W=_e(ve,"g",{visibility:n.active&&d("tracker")?"visible":"hidden"});_e(W,"line",{x1:0,x2:0,y1:we,y2:me,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const oe=O.map((H,D)=>_e(W,"circle",{cx:0,r:e.styles.tracker.size*L,fill:K(D),stroke:Ae("paper"),"stroke-width":1.5}));return{...Fn,playMarker:()=>{const H=k();Jr.forEach(D=>D(H)),be(W,"transform","translate("+(U+Ke*H)+" 0)"),z(n).forEach((D,ne)=>be(oe[ne],"cy",me-D*We))}}}if(d("field")&&!n.diagnostic){const{shafts:M,heads:O}=P(Pe,C,Ke,L);_e(ve,"path",{"data-field":"shafts",d:M,...nr("field")}),_e(ve,"path",{"data-field":"heads",d:O,fill:w("field"),opacity:e.styles.field.alpha/100}),kr&&ve.append(kr)}for(const{path:M,index:O}of Yn){const N=Xn?xl(M,_,Sn):M;Ao(N.map(To),"orbits",{arrows:!0,index:O})}if(Ls)for(const{node:M,d:O}of Ls.values())be(M,"d",O);d("trace")&&n.track.length>=2&&Ao(lt(n.track).map(To),"trace",{arrows:!0});const Ds=[];function wf(M,O,N,K){const B=M-j/2,W=O-sn-(R-sn-zn)/2,oe=B<0?-1:1,ae=W<0?-1:1,H=Math.abs(B)>Math.abs(W)*1.3,D=oe*(N/2+7),ne=ae*(K/2+7),ce=ae*(K+1),he=H?[[D,0],[D,ce],[D,-ce],[0,ne]]:[[0,ne],[0,ne+ce],[D,0],[D,ce]];he.push([0,-ne],[-D,0],[-D,ce],[D,-ce],[-D,-ce]);let re=[],ge=1/0;for(const[Ce,Je]of he){const Q=Ze(M+Ce,N/2+3,j-N/2-3),Te=Ze(O+Je,sn+K/2,R-K/2-3);let Me=Math.hypot(Q-M-Ce,Te-O-Je);for(const pe of Ds){const Re=(N+pe.w)/2-Math.abs(Q-pe.x),an=(K+pe.h)/2-Math.abs(Te-pe.y);Re>.01&&an>.01&&(Me+=100+Re*an)}if(Gr.some(([pe,Re])=>Math.abs(Q-pe)<N/2+6&&Math.abs(Te-Re)<K/2+6)&&(Me+=80),Me<ge&&(re=[Q,Te],ge=Me),ge===0)break}return re}function La(M,O,N,K,B,W,oe,ae=.88){const H=bt(M,O,N,K,W,"middle",{"font-family":_f+", Gentium, serif","font-weight":Wa[B].weight,"font-kerning":"none",[Wa[B].attribute]:"",opacity:e.styles[B].alpha/100});let D=H.getBBox();if(D.width>j*.37&&(be(H,"font-size",Math.max(9,K*(j*.37)/D.width)),D=H.getBBox()),B==="payoffLabels"&&!C){const[ce,he]=wf(M,O,D.width+7,D.height+4);be(H,"x",ce),be(H,"y",he),D=H.getBBox()}else(D.x<5||D.x+D.width>j-5)&&(be(H,"x",Ze(M,D.width/2+5,j-D.width/2-5)),D=H.getBBox());const ne=_e(null,"rect",{x:D.x-3.5,y:D.y-1,width:D.width+7,height:D.height+2,rx:3,fill:oe,opacity:ae*e.styles[B].alpha/100});ve.insertBefore(ne,H),Ds.push({x:D.x+D.width/2,y:D.y+D.height/2,w:D.width+7,h:D.height+4})}const kf=M=>n.at===M.join(",");d("start")&&n.seeds.forEach(M=>{(!kf(M)||!d("trace"))&&tr(Pe(M),"start",{},Vr(M))}),d("border")&&n.corners.forEach((M,O)=>{const K=Qn&&wr.every(([B,W])=>!B.includes(O)||W<-1e-7)?.31:Qt?.24+.76*$o(er[O]):1;tr(Pe(M),"border",{"data-corner":O,opacity:K*e.styles.border.alpha/100},Vr(M),2.2)});const Us=.9,Fo=new Map;if(d("ne")){for(const M of n.sets)if(!M.area)for(const O of[M.points[0],M.points.at(-1)])Fo.set(O.join(","),O)}function Ra(M,O){for(const N of M){if(O==="rest"&&d("ne")&&n.sets.includes(N))continue;if(N.area){if(N.region==="ruled"){const H=N.points.map(Pe),D=xe(H.length/2-1).map(ne=>{const ce=H[ne],he=H[ne+1],re=H.at(-ne-2),ge=H.at(-ne-1);return"M"+((he[0]-ce[0])*(ge[1]-ce[1])<(he[1]-ce[1])*(ge[0]-ce[0])?[ce,ge,re,he]:[ce,he,re,ge]).join("L")+"Z"});_e(ve,"path",{d:D.join(""),fill:w(O),opacity:.154*e.styles[O].alpha/100,"pointer-events":"none","data-region":O}),_e(ve,"polygon",{points:H.join(" "),fill:"none",stroke:w(O),"stroke-width":1.5,opacity:.7*e.styles[O].alpha/100,"pointer-events":"none"});continue}const ae=N.region==="prism"||N.region==="cube"?wr.map(([H])=>H.map(qr)):[N.points];for(const H of ae)_e(ve,"polygon",{points:H.map(D=>Pe(D).join(",")).join(" "),fill:w(O),...N.region==="polygon"?{stroke:w(O),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:(N.region==="polygon"?.7:.08)*e.styles[O].alpha/100,"pointer-events":"none","data-region":O});continue}const K=Math.max(2,e.styles[O].size*.69),B=(!C&&N.points.length===2?xe(97).map(ae=>N.at(ae/96)):N.points).map(To),W=(e.styles.ne.size*Us*1.05+K/2)*L+1;for(const ae of Fo.values()){if(ae!==N.points[0]&&ae!==N.points.at(-1)&&!N.contains?.(ae))continue;const H=To(ae);for(let D=1;D<B.length;D++){const ne=B[D-1],ce=B[D];Ua(H,ne,ce)>W||(ne[2]=Math.min(ne[2],H[2]),ce[2]=Math.min(ce[2],H[2]))}}const oe=Qn&&N.edge&&ri(wr,...N.edge)<0;Ao(B,O,{width:K,rear:oe})}}if(e.rest&&d("rest")&&(Ra(n.restSets,"rest"),n.rest.forEach(M=>tr(Pe(M),"rest",{},Vr(M)))),d("ne")){Ra(n.sets,"ne");for(const M of Fo.values())tr(Pe(M),"ne",{"data-equilibrium":"endpoint"},Vr(M),Us);n.ne.forEach(M=>tr(Pe(M),"ne",{},Vr(M)))}if(Qn&&Zg(Qn,Jr),kr)for(const M of[...Br.keys()].sort((O,N)=>O-N))kr.append(Br.get(M));Cs.length&&ve.append(...Cs,...Na);const qs=n.corners.map(M=>Pe(M));function Gs(M,O){const N=Pe(M);qs.push(N);const K=2*(O*L+2);Ds.push({x:N[0],y:N[1],w:K,h:K})}if(d("weight")||qn){if(d("ne")){for(const M of n.ne)Gs(M,e.styles.ne.size);for(const M of Fo.values())Gs(M,e.styles.ne.size*Us)}d("trace")&&e.styles.trace.initial&&Gs(e.p,e.styles.start.size)}const Da=n.edges.map(([M,O])=>[Pe(qr(M)),Pe(qr(O))]);function Ua(M,O,N){const K=[N[0]-O[0],N[1]-O[1]],B=[M[0]-O[0],M[1]-O[1]];return Zn(M,ln(O,N,Ze(kt(K,B)/Math.max(1e-8,kt(K,K)))))}if(d("response")||d("weight"))for(const[M,{from:O,to:N,strict:K,weight:B}]of n.preferences.entries()){const W=Pe(qr(O)),oe=Pe(qr(N)),ae=Zn(W,oe);if(ae<5)continue;const H=Math.min(e.styles.response.size,ae*.34/L);if(d("response")&&K){const D=ln(W,oe,(d("weight")?.36:.5)+H*L*.43/ae),ne=Za(W,D,"response",H);if(be(ne,"data-preference",O+"-"+N),!C){const ce=ri(wr,O,N);be(ne,"opacity",e.styles.response.alpha/100*Aa(O,N,ce)),kr&&ce<0&&ve.insertBefore(ne,kr)}}if(d("weight")){const D=B,ne=Ze(e.styles.weight.size*L,11,20),he=[d("response")&&K?.65:.5,.57,.73,.81,.21,.45,.28].map(Q=>ln(W,oe,Q)),re=Q=>Math.min(...qs.map(Te=>Zn(Q,Te))),ge=he.filter(Q=>re(Q)>ne*(1.15+.46*D.length)),Je=ge.find(Q=>Da.every(([Te,Me],pe)=>M===pe||Ua(Q,Te,Me)>ne*.87)&&(!d("response")||!K||Zn(Q,ln(W,oe,.36))>H*L*.58+ne*.55))??ge[0]??he.reduce((Q,Te)=>re(Q)>=re(Te)?Q:Te);qs.push(Je),La(Je[0],Je[1],D,ne,"weight",w("weight"),Ae("paper"),.86)}}if(qn){const M=xe(n.corners.length);C||M.sort((O,N)=>er[N]-er[O]);for(const O of M){const N=n.corners[O],[K,B]=Pe(N),W=n.payoffLabels[O],oe=c()?Ur*(N[1]?-1:1):Nt?Ur*(O?1:-1):0;La(K,C?Ze(B+oe,Gn,R-Gn):B,W,Gn,"payoffLabels",w("payoffLabels"),Ae("paper"),.84)}}const qa=Pe(e.p);C||I(He,E,Da),d("trace")&&e.styles.trace.initial&&n.active&&tr(qa,"lead",{"data-dot":!0,"data-start":"highlight"});let Kr=null;if(d("tracker")&&n.active&&d("trace")){Kr=tr(qa,"tracker",{"data-dot":!0});const M=_e(null,"circle",{r:e.styles.tracker.size*L*2.1,fill:w("tracker"),opacity:.15});Kr.prepend(M)}return{...Fn,playMarker:()=>{const M=k();Jr.forEach(O=>O(M)),Kr&&(be(Kr,"visibility",M===0?"hidden":"visible"),be(Kr,"transform","translate("+cn(Pe(z(n)))+")"))}}}function yo(e){const n=e.map(s=>{const[i,a="0"]=String(s).split("e"),[c,u=""]=i.split(".");return{mantissa:BigInt(c+u),power:Number(a)-u.length}}),t=Math.min(...n.map(s=>s.power));return{scaled:n.map(({mantissa:s,power:i})=>s*10n**BigInt(i-t)),exponent:t,value:s=>t?+(s+"e"+t):Number(s)}}function Mo(e){return yo(e).scaled}function Ml(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function Nn(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function Pi(e,n,t){if(e===0)return Nn(n,t[2],t[1]);if(n===0)return Nn(e,t[2],t[0]);if(e+n===1)return Nn(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const a=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*a?0:i}const oi=[0,1,2];function Ug([e,n]){const t=yo(e),r=yo(n),o=t.exponent>=-15&&t.scaled.every(l=>Math.abs(Number(l))<=Number.MAX_SAFE_INTEGER/4)?10**-t.exponent:1,s=l=>oi.map(p=>oi.map(f=>{const m=t.scaled[2*p+l]-t.scaled[2*f+l];return o===1?t.value(m):Number(m)})),i=s(0),a=s(1),c=oi.map(l=>r.value(r.scaled[2*l+1]-r.scaled[2*l]));return{left:i,right:a,scale:o,g:c,difference:(l,p,f)=>Nn(f,i[l][p],a[l][p])/o}}function $s(e,n,t,r){const o=[];function s(u){const l=[],p=[],f=[];for(const m of e(u))f.some(d=>n(d,m))||f.push(m);for(const m of f){if(f.some(g=>g!==m&&n(g,m)))continue;const d=t(m);if(d){l.push(d);continue}const y=o.find(g=>n(g.region,m)&&n(m,g.region))?.group??r(m,u);u&&o.push({region:m,group:y}),p.push(y)}return{points:l,sets:p}}const{points:i,sets:a}=s(!0);let c;return{ne:i,sets:a,supportTies:()=>c??=s(!1)}}const Lc=[0,1,"both"];function Rc(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),a=s(r);if(i&&a)return[0,1];if(t===r)return;const c=t===0?0:r===0?1:t/(t-r);if(i)return[0,c];if(a)return[c,1];if(n==="both"&&t<0!=r<0)return[c,c]}function qg(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function Gg(e,n,t){const r=[];for(const o of Lc)for(const s of Lc){const i=Rc(o,s,e[1],n[1],t),a=Rc(s,o,e[0],n[0],t);!i||!a||r.push([i,a])}return r}const si=e=>String(Number(e.toPrecision(8)));function Bg(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,a=e.map(([u,l],p)=>{const f=p?"y":"x";return u===l?f+" = "+si(u):si(u)+" ≤ "+f+" ≤ "+si(l)}).join(", "),c=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:a,at:c,points:i?[c(0,0),c(1,0),c(1,1),c(0,1)]:[c(0),c(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function Jg(e,n){return $s(t=>Gg(e,n,t),qg,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,Bg)}const Vg=[0,1,"both"],Oi=[0,1,2],Kg=[[1,0],[0,1],[0,0]];function Wg(e,n,t,r){const o=[];for(let s=1;s<8;s++){const i=Oi.filter(l=>s&1<<l),a=i[0];let c=0,u=1;for(const l of Oi){if(l===a)continue;const p=i.includes(l);if(!p&&!r)continue;const f=e[a][l],m=n[a][l];if(f===0&&m===0)continue;if(f<0&&m<0||p&&f>0&&m>0){c=2;break}if(!p&&f>=0&&m>=0)continue;const d=f===0?0:m===0?1:f/(f-m);(p||f<0)&&(c=Math.max(c,d)),(p||m<0)&&(u=Math.min(u,d))}if(!(c>u))for(const l of Vg){const p=l==="both"?c:Math.max(c,l),f=l==="both"?u:Math.min(u,l);if(p>f)continue;const m=h=>l==="both"?h===0:!r||(l===1?h>=0:h<=0),d=[];for(const h of i)if(m(t[h])&&d.push({xy:Kg[h],support:1<<h,gain:t[h]}),!(!r&&l!=="both"))for(const y of i){if(y<=h||!(t[h]<0&&t[y]>0||t[y]<0&&t[h]>0))continue;const g=t[y]/(t[y]-t[h]);d.push({xy:[h===0?g:0,h===1?g:y===1?1-g:0],support:1<<h|1<<y,gain:0})}d.length&&o.push({vertices:d,lo:p,hi:f,mask:s,accepts:m})}}return o}function Hg(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function Yg(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:a}=e,c=r.map(_=>_.xy),u=c.length,l=u===3&&o<s,p=u>=3||u===2&&o<s;if(u>=3&&!l){const _=[0,1].map(P=>c.reduce((S,I)=>S+I[P],0)/u),x=([P,S])=>Math.atan2(S-_[1],P-_[0]);c.sort((P,S)=>x(P)-x(S))}const f=(_,x=_,P=x)=>{let S=c[0];u>1&&(S=ln(S,c[1],_)),u>2&&(S=ln(S,u===3?c[2]:ln(c[3],c[2],_),x));const[I,E]=S,F=u===1?_:l?P:x;return[I,i&4?Math.min(1-I,E):1-I,o+(s-o)*F]},m=c.map(_=>[..._,o]),d=c.map(_=>[..._,s]),h=o===s?m:[...m,...l?d:d.reverse()],y=_=>String(Number(_.toPrecision(8))),g=_=>"("+_.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let w;l?w="All strategy profiles":u===1?w="(p, q) = "+g(c[0])+", "+b:u===2&&p?w="(p, q) on "+g(c[0])+" – "+g(c[1])+", "+b:u===2?w=g(h[0])+" – "+g(h[1]):(w="y = "+y(o),t&&n.some(_=>_!==0)&&(w+=o?", Right is optimal":", Left is optimal"));const k=Oi.filter(_=>r.some(x=>x.support&1<<_));let z;return k.length===1?z=[2*k[0],2*k[0]+1]:k.length===2&&o===s&&(o===0||o===1)&&(z=[2*k[0]+o,2*k[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(p?" surface":" segment"),formula:w,at:f,points:h,area:p,region:l?"prism":p?"polygon":void 0,edge:z,contains:([_,x,P])=>o<=P&&P<=s&&_>=0&&x>=0&&_+x<=1&&(_===0||!!(i&1))&&(x===0||!!(i&2))&&(_+x===1||!!(i&4))&&a(Pi(_,x,n))}}function Xg(e,n,t){return $s(r=>Wg(e,n,t,r),Hg,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>Yg(r,t,o))}const it={n:0n,d:1n},Ns={n:1n,d:1n},Rn=[it,Ns],da={num:[0n,1n],den:[1n,0n]},xt=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),Ct=e=>Ml(e.n,e.d),Vn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),So=(e,[n,t]=Rn)=>Vn(n,e)<=0&&Vn(e,t)<=0;function Sl(e,n){const t=Vn(e[0],n[0])>0?e[0]:n[0],r=Vn(e[1],n[1])<0?e[1]:n[1];if(Vn(t,r)<=0)return[t,r]}const ma=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function Pl(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function St(e,n){const t=Pl(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function Ei(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=Mo([t,1]);return St((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const Ol=([e,n,t,r])=>[e,t,n,r],Et=([e,n],t)=>e*t.d+n*t.n,Ln=([e,n,t,r],o)=>[Et([e,n],o),Et([t,r],o)],Qg=([e,n])=>n?St(-e,n):void 0;function wt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Rn:void 0;const r=St(-e,n);if(!t&&e>=0n&&e+n>=0n)return Rn;if(So(r))return t?[r,r]:n>0n?[r,Ns]:[it,r]}function ha(e){const n=Rn.slice();for(const t of e){const r=Qg(t);r&&So(r)&&!n.some(o=>!Vn(r,o))&&n.push(r)}return n.sort(Vn)}function Ii([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return xt(t?St(-e,t):St(-n,r));const o=[e,n,t,r].reduce(Pl)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function In(e,n){return St(Et(e.num,n),Et(e.den,n))}function Dc(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=Mo([r?t+o:t-o,1]),a=Et(n.den,e[0])>0n===r?1n:-1n,c=wt([a*(s*n.den[0]-i*n.num[0]),a*(s*n.den[1]-i*n.num[1])],!1);return c&&Sl(e,c)}const $i=(e,n)=>!!Et(e.den,n)&&So(In(e,n));function El({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function e1(e,n,t){const r=[0n,0n,0n];function o(s,[i,a],[c,u]){r[0]+=s*i*c,r[1]+=s*(i*u+a*c),r[2]+=s*a*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function Uc(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function n1([e,n,t],r){if(!t)return n?[St(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[St(-n,2n*t)];let s=Uc(o),i=1n;if(s*s!==o){const a=u=>u.toString(2).length,c=64+2*Math.max(...r.flat().map(a))+Math.max(a(t),a(n));i<<=BigInt(c),s=Uc(o*i*i)}return[-s,s].map(a=>St(-n*i+a,2n*t*i))}const es="xyz",Ni=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(Ct(e));function qc(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+es[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?Ni({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function t1(e,n,t){const o=xe(97).map(s=>Ei(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,a],den:[c,u]}=s,l={num:[-i,c],den:[a,-u]},p=In(s,n),f=In(s,t);for(let m=1;m<96;m++)o.push(In(l,Ei(p,f,m/96)))}return o.sort(Vn).filter((s,i)=>!i||Vn(s,o[i-1]))}function r1({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],a=i.some(b=>b.some(w=>w.den[1])),c=!!o,u=(b,w)=>b.map(k=>Ct(In(k,w))),l=(b,w=b)=>{const k=Ei(n,t,b),z=u(r,k);return o?z.map((_,x)=>r[x]===o[x]?_:_*(1-w)+Ct(In(o[x],k))*w):z},p=[Ni(n)+" ≤ "+es[e]+" ≤ "+Ni(t)],f=[];for(const[b,w]of r.entries()){if(b===e)continue;const k=o?.[b]??w,z=qc(w,e),_=k===w?es[b]+" = "+z:z+" ≤ "+es[b]+" ≤ "+qc(k,e);w.num[1]||w.den[1]||k.num[1]||k.den[1]?f.push(_):p.push(_)}const m=a?t1(i.flat(),n,t):[n,t],d=m.map(b=>u(r,b));o&&d.push(...m.reverse().map(b=>u(o,b)));const h=([b,w,k])=>4*b+2*w+k,y=!c&&d[0].every((b,w)=>w===e||(b===0||b===1)&&d.at(-1)[w]===b),g=o&&r.some((b,w)=>b===o[w]&&b.den[1]);return{name:(s?"Nash":"Rest")+(c?" surface":a?" curve":" segment"),formula:p.join(", "),equations:f,area:c,region:c?g?"ruled":"polygon":void 0,at:l,points:d,edge:y?[h(d[0].map((b,w)=>w===e?0:b)),h(d[0].map((b,w)=>w===e?1:b))]:void 0,contains:b=>{if(b[e]<Ct(n)||b[e]>Ct(t))return!1;let w=[n,t];for(let k=0;k<3;k++){if(!(b[k]>=0&&b[k]<=1))return!1;const z=r[k],_=o?.[k]??z;if(!z.num[1]&&!z.den[1]&&!_.num[1]&&!_.den[1]){if(b[k]<Ct(In(z,n))||b[k]>Ct(In(_,n)))return!1;continue}if(w=Dc(w,z,b[k],!0),w&&(w=Dc(w,_,b[k],!1)),!w)return!1}return!0}}}function o1(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:xe(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const pr=[0,1,2],gs=e=>pr.filter(n=>n!==e),Ar=(e,n,t)=>n<t?e:Ol(e),ys=e=>!e.some(Boolean),s1=[0n,0n,0n,0n],tt=([e,n])=>!Vn(e,n);function js(e){return{axis:0,range:[e[0],e[0]],lower:e.map(xt)}}function or(e,n,t){const r=t.map(xt);return r[e]=da,{axis:e,range:n,lower:r}}function ji(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function i1(e,n){const t=n[e.axis];return So(t,e.range)?e.lower.every((r,o)=>{const s=Vn(In(r,t),n[o]);return e.upper?s<=0&&Vn(n[o],In(e.upper[o],t))<=0:!s}):!1}function a1(e,n){const[t,r]=n.range,o=tt(n.range)?[t]:[t,r,ma(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(a=>i1(e,i.map(c=>In(c,a)))))}function c1(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):s1;for(const o of Rn)for(const s of Rn)for(const i of Rn){const a=[o,s,i];pr.every(c=>{const[u,l]=gs(c);return Et(Ln(r(c,a[c]),a[u]),a[l])>=0n})&&t.push(js(a))}for(const o of pr){const[s,i]=gs(o);for(const a of Rn)for(const c of Rn){if(Et(Ln(e[o],a),c))continue;const u=Ln(Ar(r(s,a),i,o),c),l=Ln(Ar(r(i,c),s,o),a);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const p=wt(u,!1),f=wt(l,!1);if(!p||!f)continue;const m=Sl(p,f);if(m){const d=[it,it,it];d[s]=a,d[i]=c,t.push(or(o,m,d))}}}for(const o of pr)for(const s of Rn)t.push(...Ti(e,o,s,r(o,s),!1));for(const o of u1(e))o.lower.some((i,a)=>(!o.upper||i===o.upper[a])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*Il(e,n){const t=ha(n.flatMap(El)),r=o=>n.every(s=>$i(s,o));for(const[o,s]of t.entries())r(s)&&(yield js(n.map(i=>In(i,s)))),o&&r(ma(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*Ti(e,n,t,r,o){const[s,i]=gs(n),a=wt(Ln(Ar(e[i],n,s),t),!0),c=wt(Ln(Ar(e[s],n,i),t),!0);if(!a||!c)return;const u=[it,it,it];if(u[n]=t,u[s]=a[0],u[i]=c[0],tt(a)&&tt(c)){const g=Et(Ln(r,u[s]),u[i]);(o?!g:g>=0n)&&(yield js(u));return}if(tt(a)||tt(c)){const g=wt(tt(a)?Ln(r,u[s]):Ln(Ol(r),u[i]),o);g&&(yield or(tt(a)?i:s,g,u));return}const[l,p,f,m]=r,d=g=>ji(or(s,g,u),i,xt(it),xt(Ns));if(ys(r)||!o&&[l,l+p,l+f,l+p+f+m].every(g=>g>=0n)){yield d(Rn);return}const h=Ii(r);if(!h){const g=wt([l,p],o);if(!g)return;u[s]=g[0],yield tt(g)?or(i,Rn,u):d(g);return}const y=ha([[l,p],[l+f,p+m]]);if(o){const g=u.map(xt);g[s]=da,g[i]=h,yield*Il(s,g)}for(const[g,b]of y.entries()){const w=Ln(r,b);if(o?!w.some(Boolean):g===0||g===y.length-1){const P=wt(w,o);u[s]=b,P&&(yield or(i,P,u))}if(!g||o)continue;const k=[y[g-1],b],z=wt(Ln(r,ma(...k)),!1);if(!z)continue;const _=P=>!P.n||P.n===P.d?xt(P):h,x=or(s,k,u);tt(z)?(x.lower[i]=_(z[0]),yield x):yield ji(x,i,_(z[0]),_(z[1]))}}function*u1(e){const n=pr.filter(f=>!ys(e[f]));if(n.length===1){const f=n[0];for(const m of Ti(e,f,it,e[f],!0))yield tt(m.range)?or(f,Rn,m.lower.map(d=>In(d,m.range[0]))):ji(m,f,xt(it),xt(Ns));return}const t=pr.find(f=>ys(e[f]))??1,[r,o]=gs(t),s=Ar(e[o],t,r),i=Ar(e[r],t,o),a=([f,m,d,h])=>[[f,m],[d,h]];for(const f of ha([...a(s),...a(i)]))(!Ln(s,f).some(Boolean)||!Ln(i,f).some(Boolean))&&(yield*Ti(e,t,f,e[t],!0));const c=Ii(s),u=Ii(i);if(!c||!u)return;const l=pr.map(f=>f===t?da:f===r?c:u),p=e1(e[t],c,u);if(!p.some(Boolean))yield*Il(t,l);else for(const f of n1(p,l.flatMap(El)))So(f)&&$i(c,f)&&$i(u,f)&&(yield js(l.map(m=>In(m,f))))}function l1(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every(ys)?o1():$s(t=>c1(n,t),a1,t=>tt(t.range)?t.lower.map(r=>Ct(In(r,t.range[0]))):void 0,r1)}const Rt=[0,1,2],f1=Rt.map(e=>Rt.map(n=>BigInt(e===n))),to=([e,n,t])=>e+n+t,$l=e=>e.map(n=>Ml(n,to(e)));function p1(e,n){const t=[];for(let r=1;r<8;r++){const o=l=>!!(r&1<<l),s=Rt.find(o),i=Rt.map(l=>({row:Rt.map(p=>e[3*s+p]-e[3*l+p]),tie:o(l)})).filter(({row:l,tie:p})=>(n||p)&&l.some(Boolean)),a=l=>l.every((p,f)=>p===0n||p>0n&&o(f))&&i.every(({row:p,tie:f})=>{const m=p[0]*l[0]+p[1]*l[1]+p[2]*l[2];return f?m===0n:m>=0n}),c=[...f1,...i.map(l=>l.row)],u=[];for(const[l,[p,f,m]]of c.entries())for(const[d,h,y]of c.slice(0,l)){let g=[f*y-m*h,m*d-p*y,p*h-f*d];to(g)!==0n&&(to(g)<0n&&(g=g.map(b=>-b)),a(g)&&(u.some(b=>g.every((w,k)=>w*to(b)===b[k]*to(g)))||u.push(g)))}u.length&&t.push({vertices:u,accepts:a})}return t}function d1({vertices:e},n){const t=e.map($l),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,p=l)=>ln(ln(r,o,l),s,p),contains:l=>l.every(p=>p>=0&&p<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(p=>Number(p.toPrecision(8))).join(", ")+")"),a=l=>ln(r,o,l),c=r.map((l,p)=>Math.abs(l-o[p])),u=c.indexOf(Math.max(...c));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:a,contains:l=>{const p=(l[u]-r[u])/(o[u]-r[u]);return p>=0&&p<=1&&a(p).every((f,m)=>Math.abs(f-l[m])<=1e-14)}}}function m1(e){const{scaled:n,exponent:t}=yo(e),r=(s,i,a)=>n[3*s+a]-n[3*i+a],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,differences:Rt.map(s=>Rt.map(i=>Rt.map(a=>o(r(s,i,a))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,...$s(s=>p1(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?$l(s[0]):void 0,d1)}}function h1({kind:e,payoffs:n}){const t=n.map(S=>S.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:a,slots:c}=ht(e),u=xe(c()).map(i),l=(S,I,E)=>S[2*I]*(1-E)+S[2*I+1]*E;function p(S){const[I,E,F]=S,[j,R]=t;if(s())return[[j[0]*I+j[1]*E+j[2]*F,j[3]*I+j[4]*E+j[5]*F,j[6]*I+j[7]*E+j[8]*F]];if(r())return[[l(j,0,E),l(j,1,E)],[R[0]*(1-I)+R[2]*I,R[1]*(1-I)+R[3]*I]];if(o()){const A=Math.max(0,1-(I+E));return[[l(j,0,F),l(j,1,F),l(j,2,F)],[R[0]*I+R[2]*E+R[4]*A,R[1]*I+R[3]*E+R[5]*A]]}const C=S.map(()=>[0,0]),q=S.length;for(let A=0;A<2**q;A++){const L=u[A];for(let V=0;V<q;V++){let ie=t[V][A];for(let ue=0;ue<q;ue++)V!==ue&&(ie*=L[ue]?S[ue]:1-S[ue]);C[V][L[V]]+=ie}}return C}const f=r()||e==="cube"?yo(t.flat()):void 0,m=e==="prism"?Ug(t):void 0,d=[[],[],[]];function h(S,I,E){if(m)return S?m.g[I>>1]:m.difference(E>>1,I>>1,I%2);const{scaled:F,value:j}=f,R=c()*S,C=F[R+E]-F[R+I];return d[S].push(C),j(C)}const y=e==="simplex"?m1(t[0]):void 0;function g(){const S=[];for(let I=0;I<c();I++)for(let E=I+1;E<c();E++){if(y){S.push([I,E,y.midpoint(I,E),0]);continue}const F=u[I],j=u[E],R=xe(F.length).filter(C=>F[C]!==j[C]);if(R.length===1){const C=R[0];S.push([I,E,h(C,I,E),C])}}return S}const b=xe(c()).map(a),w=g(),k=S=>String(le(S,3)||Number(S.toPrecision(3))),z=b.map((S,I)=>s()?k(t[0][4*I]):"("+t.map(E=>k(E[I])).join(", ")+")"),_=w.map(([S,I,E])=>({from:E<0?I:S,to:E<0?S:I,strict:E!==0,weight:k(Math.abs(E))})),x=e==="square"||e==="cube"?t.map((S,I)=>w.filter(([,,,E])=>E===I).map(([,,E])=>E)):[],P={matrices:t,payoffs:p,corners:b,edges:w,payoffLabels:z,preferences:_,binaryGains:x};if(e==="square"){const S=x.map(E=>E[0]),I=x.map(E=>E[1]);return{...P,kind:e,low:S,high:I,...Jg(S,I)}}if(e==="prism"){const S=m;return{...P,kind:e,gains:S,...Xg(S.left,S.right,S.g)}}return e==="cube"?{...P,kind:e,exactGains:()=>d,...l1(d)}:{...P,kind:e,...y}}const Or=e=>Math.log(e)-Math.log1p(-e),Jo=7200,Nl=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function $e(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function jl(e,n){return(t,r,o,s=0)=>{const i=e(r,s),a=n(t,s),c=e(r+o*a/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),p=n(t+o*c/2,s+o/2),f=e(r+o*p,s+o),m=n(t+o*l,s+o);return[t+o*(i+2*c+2*l+f)/6,r+o*(a+2*u+2*p+m)/6]}}function ga(e,n,t,r,o=1/64,s){const[i,a]=s?.mass??[e[0],1-e[0]],c=e.at(-1),u=s?Math.log(i)-Math.log(a):Or(i),l=(k,z)=>s?s.lift($e(k),$e(-k),z):[$e(k),z],p=Nn(c,t[0],r[0]),f=s&&i===1?Nn(a,r[1],t[1]):Nn(i,t[1],r[1]),m=i===0||a===0||t[0]===0&&r[0]===0,d=c===0||c===1||t[1]===0&&r[1]===0;if((m||p===0)&&(d||f===0))return()=>e;if(m||d||t[0]===r[0]&&t[1]===r[1]){const k=Or(c);return z=>{if(z<=0)return e;const _=Math.min(z,n),x=d?c:$e(k+_*f);return m?s?s.lift(i,a,x):[i,x]:l(u+_*p,x)}}const h=(c===a||i<1&&i===1-c)&&t[0]===-r[1]&&r[0]===-t[1],y=k=>Nn($e(k),t[0],r[0]),g=k=>h?-y(-k):Nn($e(k),t[1],r[1]),b=Nl(t,r),w=b>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return Tl(e,n,o,b,[u,h?-u:Or(c)],y,g,(k,z)=>l(k,$e(z)),w)}function Tl(e,n,t,r,o,s,i,a,c=!1){const u=jl(s,i),l=s(o[1],0),p=i(o[0],0),f=Math.abs(l)>=Math.abs(p)?m=>(m[0]-o[0])*Math.sign(l):m=>(m[1]-o[1])*Math.sign(p);return vo(e,n,t,r,o,(m,d,h)=>u(m[0],m[1],d,h),(m,d)=>a(m[0],m[1],d),c?f:void 0)}function bo(e){return(n,t)=>{const r=(c,u)=>n.map((l,p)=>l+u*c[p]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),a=e(r(i,t));return n.map((c,u)=>c+t*(o[u]+2*s[u]+2*i[u]+a[u])/6)}}function vo(e,n,t,r,o,s,i,a){a&&(t=Math.min(t,1/r));const c=a?1e-13:1e-10;function u(l,p,f){const m=s(l,p,f);if(p*r<=(a?1/256:1/32))return m;const d=p/2,h=s(l,d,f),y=s(h,d,f+d);if(m.every((b,w)=>Math.abs(b-y[w])<=c))return y;const g=u(l,d,f);return u(g,d,f+d)}return ya(e,n,t,o,u,i,a)}function Al(e,n,t){for(;e>t&&n/e<=6400;)e/=2;return e}const Fl=Symbol("orbit deadline");let Er;function g1(e,n){const t=Er;try{return Er=e===1/0?void 0:{deadline:performance.now()+e,checks:0},n()}catch(r){if(r!==Fl)throw r}finally{Er=t}}function Gc(){if(Er&&Er.checks++%8===0&&performance.now()>=Er.deadline)throw Fl}function ya(e,n,t,r,o,s,i){const a=Math.floor(n/t),c=[r];let u;for(let p=0;p<a;p++){if(Gc(),c.push(o(c[p],t,p*t)),!i||i(c[p])>=0||i(c[p+1])<0)continue;let f=0,m=t;for(let d=0;d<48;d++){const h=(f+m)/2;i(o(c[p],h,p*t))<0?f=h:m=h}u=p*t+m;break}const l=p=>{if(p<=0)return e;Gc();let f=Math.min(p,n);u&&f>u&&(f%=u);const m=Math.floor(f/t),d=f-m*t;return s(d?o(c[m],d,m*t):c[m],f)};return l.period=u,l}function y1([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function b1(e,n,t,r,o){return ut(e,n,s=>ga(s,e,t,r),Math.max(18,9*Nl(t,r)),o)}function ut(e,n,t,r=18,o=!1){const s=r*e>Jo,i=Math.ceil(Math.min(Jo,r*e)/n),a=n*i,c=new WeakMap;function u(f){const m=t(f),d=Array.from({length:n+1},(h,y)=>m(e*(y/n)));return c.set(d,{at:m}),d}function l(f){const m=c.get(f);return!m||i===1?f:m.line??=Array.from({length:a+1},(d,h)=>h%i===0?f[h/i]:m.at(e*(h/a)))}function p(f){const m=c.get(f);if(!m)return f;if(m.lap)return m.lap;if(s&&m.at.period){const d=m.at.period,h=Math.min(Jo,Math.ceil(r*d));m.lap=Array.from({length:h+1},(y,g)=>m.at(d*(g/h)))}else{const d=o?y1(f[0]):1/0,h=l(f);m.lap=d<e?[...h.slice(0,Math.ceil(d*a/e)),m.at(d)]:h}return m.lap}return{drawingLimited:s,drawingLimitedFor(f,m){if(!s||f.every(h=>h===f[0]))return!1;const d=!m&&c.get(f)?.at.period;return d?r*d>Jo:r*e>a},sample:u,line:l,portrait:p,position:(f,m)=>c.get(f)?.at(m)??f[0]}}function ii(e,n,t){return Nn(n,Nn(t,e[0],e[1]),Nn(t,e[2],e[3]))}const Cl=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function Ts(e){const n=e.exactGains();return Cl.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(a=>a?a>0?r:2n-r:o),i=n.map(([a,c,u,l],p)=>{const[f,m]=s.filter((d,h)=>h!==p);return BigInt(t[p])*((2n-f)*((2n-m)*a+m*c)+f*((2n-m)*u+m*l))});if(i.some((a,c)=>t[c]&&a!==i[t.indexOf(1)]))return!1}return!0})}function wo(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function Zl(e,n){const t=wo(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function v1(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(d,h,y)=>[ii(t,h,y),ii(r,d,y),ii(o,d,h)],a=([d,h,y])=>i(d,h,y);function c(d,h){if(d.every((g,b)=>g===0||g===1||h[b]===0))return!0;if(d.some((g,b)=>g!==0&&g!==1&&Math.abs(h[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(g=>g.every((b,w)=>b===d[w]))||y.sets.some(g=>g.contains?.(d))}function u(d){const h=a(d);return c(d,h)?[0,0,0]:d.map((y,g)=>y===0||y===1?0:y*(1-y)*h[g])}function l(d,h,y,g){const[b,w]=[0,1,2].filter(x=>x!==h);function k(x){const P=[x,x,x];P[h]=d[h];const S=a(P);return[S[b],S[w]]}const z=ga([d[b],d[w]],y,k(0),k(1),g),_=x=>{if(x<=0)return d;const P=d.slice();return[P[b],P[w]]=z(x),P};return _.period=z.period,_}const p=d=>d.map($e);let f;function m(d,h,y=1/128){const g=a(d);if(c(d,g))return()=>d;const b=d.findIndex((x,P)=>x===0||x===1||n[P].every(S=>S===0));if(b>=0)return l(d,b,h,y);const w=d.map(Or);if(n.every(x=>x.every(P=>P===x[0])))return x=>x<=0?d:w.map((P,S)=>$e(P+Math.min(x,h)*g[S]));const k=Zl(f??=Ts(e),d),z=(x,P,S)=>k(i($e(x),$e(P),$e(S)));function _(x,P){const S=x[0],I=x[1],E=x[2],F=P/2,j=z(S,I,E),R=z(S+F*j[0],I+F*j[1],E+F*j[2]),C=z(S+F*R[0],I+F*R[1],E+F*R[2]),q=z(S+P*C[0],I+P*C[1],E+P*C[2]),A=[0,0,0];for(let L=0;L<3;L++)A[L]=x[L]+P*(j[L]+2*R[L]+2*C[L]+q[L])/6;return A}return vo(d,h,y,s,k(w),_,p)}return{differences:a,field:u,solve:m,speed:s}}function w1(e,n,t){const{field:r,solve:o,speed:s}=v1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}const ba=[0,1,2],Hr=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function Ll({delta:e},n){const t=Mo(n);for(const r of ba){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function ai([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function k1({delta:e}){const n=ba.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function x1(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&k1(e);function o(u){const l=u.indexOf(Math.max(...u));let p=!1;for(const m of ba){if(!u[m]||m===l)continue;const d=n[m][l],h=Hr(d,u);if(h!==0){if(Math.abs(h)>8*Number.EPSILON*Hr(d.map(Math.abs),u))return!1;p=!0}}if(!p)return!0;const f=e.supportTies();return f.points.some(m=>m.every((d,h)=>d===u[h]))||f.sets.some(m=>m.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(d,h)=>u[d]*u[h]*Hr(n[d][h],u),p=l(0,1),f=l(0,2),m=l(1,2);return[u[0]?p+f:0,u[1]?m-p:0,u[2]?-f-m:0]}const i=u=>{const l=ai(u);return[Hr(n[0][2],l),Hr(n[1][2],l)]},a=bo(i);function c(u,l,p=1/128){if(o(u))return()=>u;const f=Ll(e,u);if(f){let h=function([E]){const F=[0,0,0],j=$e(E);return F[y]=k*j,F[g]=z*j,F[b]=$e(-E),F};const{i:y,j:g,k:b,mass:w,a:k,b:z}=f,_=n[u[y]?y:g][b],x=k*_[y]+z*_[g],P=_[b],S=Math.log(w)-Math.log(u[b]);if(P===x)return E=>E<=0?u:h([S+Math.min(E,l)*P]);const I=bo(([E])=>[x*$e(E)+P*$e(-E)]);return vo(u,l,p,Math.max(Math.abs(x),Math.abs(P)),[S],I,h)}const m=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(h=>h.every(y=>y===h[0])))return h=>h<=0?u:ai(m.map((y,g)=>y+Math.min(h,l)*n[g][2][0]));let d;if(r){const h=i(m),y=Math.abs(h[0])>Math.abs(h[1])?0:1;d=g=>(g[y]-m[y])*Math.sign(h[y])}return vo(u,l,p,t,m,a,ai,d)}return{field:s,solve:c,speed:t}}function _1(e,n,t){const{field:r,solve:o,speed:s}=x1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}const Bc=e=>[1-e,e];function en(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],Bc(n[2])]:n.map(Bc)}const hr=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]);function ko(e,n,t,r){return(!t||e+n>1)&&(e<n?n=1-e:e=1-n),[e,n,r]}function Ai(e,n){return e.kind==="prism"?ko(n[0][0],n[0][1],n[0][2],n[1][1]):hr(e,n)}const Yr=(e,n,t)=>e[0]*n+e[1]*t,Jc=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function Rl(e,{player:n,action:t,base:r},o=1){const s=f=>o===1?f:f.map(m=>m*o);if(e.kind==="simplex"){const f=s(e.differences[t][r]);return m=>Jc(m[0],f)}if(e.kind==="prism"){const{difference:f,g:m}=e.gains;if(n===1){const y=s(m);return g=>Jc(g[0],y)}const d=o*f(t,r,0),h=o*f(t,r,1);return y=>Yr(y[1],d,h)}const[i,a,c,u]=s(e.binaryGains[n]);if(e.kind==="square")return f=>Yr(f[1-n],i,a);const[l,p]=[0,1,2].filter(f=>f!==n);return f=>Yr(f[l],Yr(f[p],i,a),Yr(f[p],c,u))}function z1([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function M1(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(z1(e).every(h=>h===0))return()=>e;const a=h=>o+i*Math.exp(-h),c=h=>i*Math.exp(-h)/a(h),u=h=>Math.min(n,h),l=Or(s);if(!o&&!i)return h=>h<=0?e:[1,0,$e(l-2*u(h))];if(r===0)return h=>{if(h<=0)return e;const y=a(u(h));return[0,o/y,$e(l-3*Math.log(y))]};if(s===0||s===1)return h=>{if(h<=0)return e;const y=u(h),g=r*Math.exp((2-4*s)*y),b=g+a(y),w=g/b;return ko(w,o/b,i,s)};const p=jl((h,y)=>2-4*$e(h)+c(y),(h,y)=>3*c(y)*$e(-h)-2*$e(h)),f=Math.floor(n/t),m=new Float64Array(f+1),d=new Float64Array(f+1);m[0]=Math.log(r)-Math.log(o+i),d[0]=l;for(let h=0;h<f;h++)[m[h+1],d[h+1]]=p(m[h],d[h],t,h*t);return h=>{if(h<=0)return e;const y=u(h),g=Math.floor(y/t),b=y-g*t,[w,k]=b?p(m[g],d[g],b,g*t):[m[g],d[g]],z=$e(w);return ko(z,$e(-w)*(o/a(y)),i,$e(k))}}const S1=[0,1,2];function P1({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>Math.max(...u.flat())/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function a([u,l,p]){const f=Math.max(0,1-(u+l)),m=u*l*o(0,1,p);return[m+u*f*o(0,2,p),-m+l*f*o(1,2,p),p*(1-p)*Pi(u,l,r)]}function c(u,l,p=1/128){if(a(u).every(A=>A===0))return()=>u;const[f,m,d]=u,h=[f,m,Math.max(0,1-(f+m))],y=S1.filter(A=>h[A]>0),g=Or(d),b=[];for(const A of y){const L=b.find(([V])=>e[A][V]===0&&n[A][V]===0);L?L.push(A):b.push([A])}if(b.length===1){const A=Pi(f,m,r);return L=>L<=0?u:[f,m,$e(g+Math.min(L,l)*A)]}if(b.length===2){let A=function(je,on,nn){const Tn=[0,0,0];for(const[_n,Yt]of b.entries())for(const sn of Yt)Tn[sn]=(_n?on:je)*(h[sn]/ie[_n]);return ko(Tn[0],Tn[1],Tn[2],nn)};const[[L],[V]]=b,ie=b.map(je=>je.reduce((on,nn)=>on+h[nn],0)),ue=b.map((je,on)=>je.reduce((nn,Tn)=>nn+r[Tn]*(h[Tn]/ie[on]),0));return ga(u,l,[o(L,V,0),ue[1]],[o(L,V,1),ue[0]],p,{mass:ie,lift:A})}const w=(A,L)=>n[A][L]-e[A][L],[k,z,_]=y.sort(w),x=e[_][k],P=n[_][k],S=P===x?0:w(z,k)/(P-x),I=(e[z][k]-S*x)/t,E=h.map(Math.log);function F(A,L){const V=E[k],ie=E[z]+S*A+I*L,ue=E[_]+A,je=Math.max(V,ie,ue),on=Math.exp(V-je),nn=Math.exp(ie-je),Tn=Math.exp(ue-je),_n=[0,0,0];return _n[k]=on,_n[z]=nn,_n[_]=Tn,_n}const j=(A,L,V)=>{const[ie,ue,je]=F(A,V),on=ie+ue+je,nn=ie/on;return ko(nn,ue/on,je,$e(L))};if(d===0||d===1||r.every(A=>A===0)){const A=o(_,k,d);return L=>{if(L<=0)return u;const V=Math.min(L,l),[ie,ue]=j(A*V,g,V);return[ie,ue,d]}}const R=A=>o(_,k,$e(A)),C=(A,L)=>{const[V,ie,ue]=F(A,L);return(V*r[0]+ie*r[1]+ue*r[2])/(V+ie+ue)},q=i>8&&I===0&&x<0&&P>0&&r[k]>0&&r[_]<0&&r[k]>=r[z]&&r[z]>=r[_];return Tl(u,l,p,i,[0,g],R,C,j,q)}return{field:a,solve:c,speed:i}}function O1(e,n,t,r){const{field:o,solve:s,speed:i}=P1(e);return{field:o,...ut(n,t,a=>r?M1(a,n):s(a,n),r?18:Math.max(18,9*i))}}const Bn=e=>Math.max(0,...e.map(Math.abs)),ci=-Math.log(Number.EPSILON);function va(e){const n=e.length,t=e.map((r,o)=>[...r,...xe(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const a=t[i][r];t[i]=t[i].map((c,u)=>c-a*t[r][u])}}return t.map(r=>r.slice(n))}function As(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:a,action:c})=>t[a][c]),s=e.axes.map(({player:a,action:c})=>{const u=t.slice();return u[a]=t[a].map((l,p)=>+(p===c)),e.gains(u)}),i=r.map((a,c)=>o.map((u,l)=>u*(s[l][c]-a)-(c===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function Dl(e,{lo:n,hi:t}){const r=xe(1<<n.length).map(c=>As(e,n.map((u,l)=>c&1<<l?t[l]:u))),o=c=>{const u=r.map(c);return[Math.min(...u),Math.max(...u)]},s=n.map((c,u)=>o(l=>l.weights[u])),i=n.map((c,u)=>o(l=>l.gain[u])),a=i.map(([c,u],l)=>s.map(([p,f],m)=>{const[d,h]=o(g=>g.conditional[m][l]),y=l===m?e.lambda:0;return[Math.min(p*(d-u),f*(d-u))-y,Math.max(p*(h-c),f*(h-c))-y]}));return{gains:i,jac:a}}function Ul(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function E1(e,n,t){const r=As(e,n).jac,o=va(r)?.map(p=>p.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(Bn(e.low),Bn(e.high),e.lambda),i=e.rate(n).map(p=>Math.abs(p)+s),a=2*Bn(o.map(p=>kt(p,i)));if(!n.some((p,f)=>Math.abs(p-t[f])>a))return!1;const c={lo:n.map(p=>p-a),hi:n.map(p=>p+a)},l=Ul(Dl(e,c).jac,r).map(p=>p.reduce((f,m)=>f+m,0));return o.every(p=>kt(p,l)<.5)}function Vc(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(c=>c===0))return r;const i=va(As(e,r).jac);if(!i)return;const a=i.map(c=>kt(c,s));if(r=r.map((c,u)=>c-a[u]),Bn(a)<2e-13*(1+Bn(r))&&Bn(e.rate(r))<=t)return r}}function ql(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(Bn(n),Bn(t),r);function a(f){if(!f.every(Number.isFinite)||Bn(f)>746||Bn(e.rate(f))>i){s=!0;return}const m=e.decode(f);o.some(d=>d.every((h,y)=>Math.abs(h-m[y])<1e-12))||o.push(m)}if(e.constant)return a(n.map(f=>f/r)),{points:o,incomplete:s};const c=n.map(()=>0);if(e.centered){if(a(c),e.axes.length===2&&e.axes[0].player===e.axes[1].player){const m=e.vertices.map(h=>[0,...h]),d=[0,1,2].flatMap(h=>{const y=(h+1)%3;return[m[h][y]-m[h][h],m[y][y]-m[y][h]]});if(d.every(h=>h>0)||d.every(h=>h<0))return{points:o,incomplete:s}}const f=c.length===2&&e.axes[0].player!==e.axes[1].player;if(c.length===1||f){const[m,d]=e.vertices[e.vertices.length-1];if(f?m/r*(d/r)>4:m>2*r){const h=w=>f?d*Math.tanh(w/2)/r:w;let y=0,g=Math.min(746,Math.abs(m)/r);for(let w=0;w<80;w++){const k=(y+g)/2;m*Math.tanh(h(k)/2)>r*k?y=k:g=k}const b=f?[g,h(g)]:[g];a(b),a(b.map(w=>-w))}return{points:o,incomplete:s}}}const u=f=>{const m=f/r;return r>i||Math.abs(m)<=746?m:(s=!0,Math.sign(m)*746)},l=[{lo:n.map(u),hi:t.map(u)}];let p=0;for(;p<l.length&&p<1800;){const{lo:f,hi:m}=l[p++],d=f.map((E,F)=>(E+m[F])/2),h=f.map((E,F)=>(m[F]-E)/2),y=Dl(e,{lo:f,hi:m}),g=i/r;for(const[E,[F,j]]of y.gains.entries())f[E]=Math.max(f[E],F/r-g),m[E]=Math.min(m[E],j/r+g);if(f.some((E,F)=>E>m[F]))continue;const b=As(e,d),w=va(b.jac);if(w){const E=e.rate(d),F=d.map((A,L)=>A-kt(w[L],E)),j=Ul(y.jac,b.jac),R=j.map(A=>kt(A,h)+i),C=j.map(A=>A.reduce((L,V)=>L+V,0));let q=!0;for(const[A,L]of w.entries()){const V=L.map(Math.abs),ie=kt(V,R);kt(V,C)>=.95&&(q=!1),f[A]=Math.max(f[A],F[A]-ie),m[A]=Math.min(m[A],F[A]+ie)}if(f.some((A,L)=>A>m[L]))continue;if(q){const A=Vc(e,F,i);if(A&&A.every((L,V)=>L>=f[V]-1e-11&&L<=m[V]+1e-11)){a(A);continue}}}const k=f.map((E,F)=>m[F]-E),z=Math.max(...k);if(z<1e-9&&Bn(h)<1e-9){const E=Vc(e,d,i);E&&E.every((F,j)=>F>=f[j]-1e-9&&F<=m[j]+1e-9)&&a(E),s=!0;continue}if(z<Bn(h)){l.push({lo:f,hi:m});continue}const _=k.indexOf(z),P=(z>ci?[0,-ci,ci].find(E=>f[_]<E&&E<m[_]):void 0)??(f[_]+m[_])/2,S=m.slice(),I=f.slice();S[_]=I[_]=P,l.push({lo:f,hi:S},{lo:I,hi:m})}return{points:o,incomplete:s||p<l.length}}function wa(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function I1(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=Mo(e.matrices[r]),a=c=>wa(n.map((u,l)=>l===r?[c]:u)).reduce((u,l)=>u+i[l.reduce((p,f)=>2*p+f,0)],0n);return a(o)===a(s)})}function $1(e,n,t,r){const o=t.flatMap(([g,...b],w)=>b.map(k=>({player:w,action:k,base:g}))),s=o.map(g=>Rl(e,g)),i=g=>s.map(b=>b(g)),a=t.map((g,b)=>g.map(w=>xe(n[b]).map(k=>+(w===k)))),c=wa(a).map(i),u=o.map((g,b)=>Math.min(...c.map(w=>w[b]))),l=o.map((g,b)=>Math.max(...c.map(w=>w[b]))),p=u.every((g,b)=>g===l[b]),f=g=>o.map(({player:b,action:w,base:k})=>Math.log(g[b][w])-Math.log(g[b][k]));function m(g){let b=0;return t.map((w,k)=>{const[z,_]=w;if(w.length===1)return a[k][0];const x=g[b++];if(w.length===2){const R=n[k]===2?[0,0]:[0,0,0];return R[z]=$e(-x),R[_]=$e(x),R}const P=g[b++],S=Math.max(0,x,P),I=Math.exp(-S),E=Math.exp(x-S),F=Math.exp(P-S),j=I+E+F;return[I/j,E/j,F/j]})}function d(g){return Ai(e,m(g))}function h(g){const b=m(g);return s.map((w,k)=>w(b)-r*g[k])}const y=!p&&I1(e,t,o);return{axes:o,vertices:c,low:u,high:l,constant:p,centered:y,lambda:r,gains:i,encode:f,shares:m,decode:d,rate:h}}function ka(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),p=r.get(l);if(p)return p;const f=$1(e,t,u,n);return r.set(l,f),f}const s=o(t.map(xe)),i=u=>u.map(l=>xe(l.length).filter(p=>l[p]>0)),a=new Map;function c(u){const l=a.get(u);if(l)return l;const p=ql(u);return p.points=p.points.filter(f=>o(i(en(e,f)))===u?!0:(p.incomplete=!0,!1)),p.points.length||(p.incomplete=!0),a.set(u,p),p}return{sizes:t,full:s,on:o,support:i,restOn:c}}function N1(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=ka(e,n),a=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function c(){const d=t.map(y=>xe(2**y-1).map(g=>xe(y).filter(b=>g+1&1<<b))),h=wa(d).map(y=>i(o(y)));return{rest:h.flatMap(y=>y.points),restIncomplete:h.some(y=>y.incomplete)}}function u(d){const h=en(e,d),y=o(s(h)),g=y.encode(h),b=y.gains(h).map((x,P)=>x-n*g[P]),w=t.map(x=>Array(x).fill(0));y.axes.forEach(({player:x,action:P},S)=>{w[x][P]=b[S]});const k=w.map((x,P)=>{const S=x.map(()=>0);for(let I=0;I<x.length;I++)for(let E=0;E<I;E++){const F=h[P][I]*h[P][E]*(x[I]-x[E]);S[I]+=F,S[E]-=F}return S}),z=hr(e,k),_=b.every(x=>x===0)||z.every(x=>Math.abs(x)<=1e-12*a)&&i(y).points.some(x=>x.every((P,S)=>P===d[S]));return{model:y,u:g,fixed:_,velocity:z}}function l(d){const{velocity:h,fixed:y}=u(d);return y?d.map(()=>0):h}let p;function f(d,h){if(e.kind==="cube"&&d.axes.length===3)return Zl(p??=Ts(e),h);if(d.axes.length===2&&d.axes[0].player!==d.axes[1].player){const y=en(e,h),[g,b]=d.axes.map(({player:z,action:_})=>y[z][_]),[,w,k]=d.vertices;if((g===1-b||b===1-g)&&w[0]===-w[1]&&k[0]===-k[1])return z=>[z[0],-z[0]]}if(e.kind==="simplex"&&d.axes.length===2){const{delta:y}=e;for(const[g,b,w]of[[0,1,2],[0,2,1],[1,2,0]])if(h[g]===h[b]&&y(g,b,w)===0n&&y(g,b,g)===-y(g,b,b))return k=>(k[b-1]=g===0?0:k[g-1],k)}return y=>y}function m(d,h,y=1/128){const{model:g,u:b,fixed:w}=u(d);if(w)return()=>d;if(g.constant)return z=>{if(z<=0)return d;const _=Math.min(h,z),x=Math.exp(-n*_),P=n*_<Number.EPSILON?_:-Math.expm1(-n*_)/n;return g.decode(b.map((S,I)=>x*S+P*g.low[I]))};const k=f(g,d);return vo(d,h,y,Math.max(a,4*n),k(b),bo(z=>k(g.rate(z))),g.decode)}return{field:l,solve:m,speed:a,stationary:c}}function j1(e,n,t,r,o){const s=N1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ut(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Gl(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function Bl(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=Ts(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=wo(n,t);return r&&Gl(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([a])=>{const c=a.slice();return c[o]=c[s]=(a[o]+a[s])/2,c}}}}function Jl(e,n){const t=Ll(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([a])=>{const c=a[r]+a[o],u=a.slice();return u[r]=s*c,u[o]=i*c,u}}function xa(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function Po(e,n=1,t=1){const r=e.corners.map(m=>en(e,m));let o=0,s=0;const i=r[0].map((m,d)=>{const h=o;o+=m.length;const y=xe(m.length).flatMap(g=>xe(g).map(b=>{const w=Rl(e,{player:d,base:b,action:g},t),k=Math.max(...r.map(z=>Math.abs(w(z))));return s=Math.max(s,k/n),{base:b,action:g,gain:w,scale:k}}));return{start:h,end:o,pairs:y}}),a=m=>i.map(({start:d,end:h})=>m.slice(d,h));function c(m,d){let h=!1;for(const[g,{pairs:b}]of i.entries())for(const{base:w,action:k,gain:z,scale:_}of b){if(!d[g][w]||!d[g][k])continue;const x=z(d);if(x!==0){if(Math.abs(x)>32*Number.EPSILON*_)return!1;h=!0}}if(!h)return!0;const y=e.supportTies();return y.points.some(g=>g.every((b,w)=>b===m[w]))||y.sets.some(g=>g.contains?.(m))}function u(m,d){const h=i.flatMap(({pairs:z},_)=>z.filter(({base:x,action:P})=>d(_,x)&&d(_,P)).map(x=>({...x,player:_})));if(h.length!==2)return;const[y,g]=h,b=r.filter(z=>z.every((_,x)=>d(x,_.indexOf(1)))),w=[[1,1],[1,-1]].filter(([,z])=>b.every(_=>_[y.player][y.action]===_[g.player][g.action]!==(z===1)||y.gain(_)===z*g.gain(_))),k=wo(w,h.map(({player:z,action:_})=>m[z][_]));if(k)return z=>{const _=z[y.player],x=z[g.player];return x[g.base]=_[k[1]>0?y.base:y.action],x[g.action]=_[k[1]>0?y.action:y.base],z.flat()}}let l;function p(m,d){if(e.kind==="simplex")return Jl(e,m);if(e.kind==="cube"&&m.every(h=>h>0&&h<1)){const h=wo(l??=Ts(e),m);return h&&Gl(h)}return u(d,(h,y)=>d[h][y]>0)}function f(m,d,h,y,g,b,{maxStep:w=1/0,tolerance:k=2e-10,minScale:z=1e-300}={}){const _=b??(I=>I.flat()),x=bo(I=>_(g(a(I))));function P(I,E){const F=E/2;if(E>w)return P(P(I,F),F);const j=x(I,E),R=x(x(I,F),F);if(E>1e-13&&R.some((C,q)=>Math.abs(C-j[q])>k*Math.max(C,I[q],z))){const C=P(I,F);return P(C,F)}for(let C=0;C<R.length;C++){const q=R[C]+(R[C]-j[C])/15;q>0&&(R[C]=q)}for(const{start:C,end:q}of i){let A=0;for(let L=C;L<q;L++)A+=R[L];if(A!==1)for(let L=C;L<q;L++)R[L]/=A}return b?b(a(R)):R}const S=Al(h,d,w);return ya(m,d,S,_(y),P,I=>Ai(e,a(I)))}return{pure:r,groups:i,speed:s,coordinates:m=>Ai(e,m),integrate:f,faceAlignment:u,supportStationary:c,supportAlignment:p,split:a}}function ns(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function T1([e,n,t],r,o,s){if(!t){const g=ns(e,n,r);return[-g,g,0]}if(!n){const g=ns(e,t,o);return[-g,0,g]}if(!e){const g=ns(n,t,s);return[0,-g,g]}const[i,a,c]=xa(r,o,s),u=e*i,l=n*a,p=t*c,f=u+l+p,m=(g,b,w,k,z)=>g>0?b*(z/f)*-Math.expm1(-g):w*(k/f)*Math.expm1(g),d=m(r,e,n,u,l),h=m(o,e,t,u,p),y=m(s,n,t,l,p);return[-d-h,d-y,h+y]}function A1(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=Po(e,n);function a(l){return t.map(({pairs:p},f)=>{const[m,d,h]=p,y=m.gain(l)/n;if(d)return T1(l[f],y,d.gain(l)/n,h.gain(l)/n);const g=ns(l[f][0],l[f][1],y);return[-g,g]})}function c(l){const p=en(e,l);return i(l,p)?l.map(()=>0):hr(e,a(p)).map(f=>f===0?0:f)}function u(l,p,f=1/64){const m=en(e,l);return i(l,m)?()=>l:o(l,p,f,m,a,s(l,m))}return{field:c,solve:u,speed:r}}function F1(e,n,t,r){const{field:o,solve:s,speed:i}=A1(e,n);return{field:o,...ut(t,r,a=>s(a,t),Math.max(18,9*i))}}function Vo(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function C1(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=Po(e,n),{full:i,restOn:a}=ka(e,n);function c(){const{points:d,incomplete:h}=a(i),y=d.filter(g=>!g.includes(1));return{rest:y,restIncomplete:h||y.length!==d.length}}function u(d){return t.map(({pairs:h},y)=>{const[g,b,w]=d[y],[k,z,_]=h,x=k.gain(d)/n;if(!z){const A=Math.exp(Math.min(0,-x)),L=Math.exp(Math.min(0,x)),V=Vo(g,b,A,L,x)/(A+L);return[-V,V]}const P=z.gain(d)/n,S=_.gain(d)/n,[I,E,F]=xa(x,P,S),j=I+E+F,R=Vo(g,b,I,E,x)/j,C=Vo(g,w,I,F,P)/j,q=Vo(b,w,E,F,S)/j;return[-R-C,R-q,C+q]})}function l(d){const h=hr(e,u(en(e,d))).map(y=>y===0?0:y);return h.every(y=>y===0)?h:h.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&c().rest.some(y=>y.every((g,b)=>g===d[b]))?d.map(()=>0):h}const p=Bl(e),f=i.constant?i.shares(i.low.map(d=>d/n)):void 0;function m(d,h,y=1/64){if(l(d).every(b=>b===0))return()=>d;const g=en(e,d);return f?b=>{if(b<=0)return d;const w=Math.min(h,b),k=Math.exp(-w),z=-Math.expm1(-w);return o(g.map((_,x)=>_.map((P,S)=>k*P+z*f[x][S])))}:r(d,h,y,g,u,p(d))}return{field:l,solve:m,speed:f?0:s,stationary:c}}function Z1(e,n,t,r,o){const s=C1(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...ut(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Vl(e,n){const t=Po(e),{pure:r,groups:o,speed:s,faceAlignment:i}=t,a=Bl(e),c=m=>o.map(({pairs:d},h)=>n(m[h],d,m));function u(m){const d=en(e,m),h=hr(e,c(d));if(h.every(y=>y===0))return h;if(h.every(y=>Math.abs(y)<=32*Number.EPSILON*s)&&(e.ne.some(y=>y.every((g,b)=>g===m[b]))||e.sets.some(y=>y.contains?.(m)))){for(const[y,{pairs:g}]of o.entries())for(const{base:b,action:w,gain:k,scale:z}of g){const _=k(d);if(d[y][_>0?b:w]>0&&Math.abs(_)>32*Number.EPSILON*z)return h}return m.map(()=>0)}return h}function l(m){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[d,{pairs:h}]of o.entries())for(const[y,g]of m[d].entries()){if(g)continue;if(h.every(({base:w,action:k,gain:z})=>y===k?r.every(_=>z(_)<=0):y===w?r.every(_=>z(_)>=0):!0)){const w=i(m,(k,z)=>k!==d||z!==y);if(w)return w}}}const p=o.every(({pairs:m})=>m.every(({gain:d})=>r.every(h=>d(h)===d(r[0]))));return{...t,field:u,rates:c,constant:p,alignFor:(m,d)=>a(m)??l(d)}}function Kl(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,coordinates:a,field:c,rates:u,constant:l,alignFor:p}=Vl(e,n),f=l&&o.map(({pairs:d,start:h,end:y})=>{const g=y-h,b=xe(g).map(()=>Array(g).fill(0));for(const{base:k,action:z,gain:_}of d)b[k][z]=_(r[0]),b[z][k]=-b[k][z];const w=xe(g).sort((k,z)=>b[z][k]);return(k,z)=>{const _=t(k,z,w,b),x=qt(_);return x===1?_:_.map(P=>P/x)}});function m(d,h,y=1/64){if(c(d).every(b=>b===0))return()=>d;const g=en(e,d);return f?b=>b<=0?d:a(f.map((w,k)=>w(g[k],Math.min(b,h)))):s(d,h,y,g,u,p(d,g),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:c,solve:m,speed:i}}const L1=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const a=i(t),c=(a>0?e[o]:e[s])*a;r[o]-=c,r[s]+=c}return r},R1=(e,n,[t,r,o],s)=>{const i=s[t][r],a=e.slice();if(e.length===2)a[t]=e[t]*Math.exp(-i*n),a[r]-=e[t]*Math.expm1(-i*n);else{const c=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);a[t]=e[t]*Math.exp(-(2*i+c)*n),a[r]=(e[r]+u)*Math.exp(-c*n),a[o]+=u-(e[t]+e[r]-u)*Math.expm1(-c*n)}return a};function D1(e){return Kl(e,L1,R1)}function U1(e,n,t){const{field:r,solve:o,speed:s}=D1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}const q1=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],a=s*i*i;return a?[-a,a]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:a}of n){const c=a(t);r[s]-=e[i]*c,r[i]+=e[s]*c}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const a=e[s]*r[i]-e[i]*r[s];o[s]-=a,o[i]+=a}return o},G1=(e,n,[t,r,o],s)=>{const i=e.slice(),a=s[t][r];if(e.length===2)return i[r]+=n*a*e[t],i;const c=s[r][o],u=a*e[t]-c*e[o],l=s[t][o]*e[t]+c*e[r];if(u<=0)return i[o]+=n*l,i;const p=c?Math.atan2(u,l)/c:1/0,f=Math.min(n,p),m=c?Math.sin(c*f)/c:f,d=c?2*Math.sin(c*f/2)**2/c:0;return i[r]+=u*m-l*d,i[o]+=l*m+u*d,n>p&&(i[o]+=(n-p)*c*qt(i)),i};function B1(e){return Kl(e,q1,G1)}function J1(e,n,t){const{field:r,solve:o,speed:s}=B1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}function V1(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const a of t){let c=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];c+=u*l}s+=a*c}return s}function K1(e,n){const t=n.map(i=>xe(i.length).filter(a=>i[a]>0)),r=xe(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?Cl:[[1,1],[1,-1]];for(const i of s){if(!wo([i],o))continue;const a=t.map(p=>p.slice());for(const[p,f]of r.entries())i[p]<0&&a[f].reverse();const c=r.filter((p,f)=>i[f]);if(!W1(e,a,c))continue;const[u,...l]=c;return p=>{for(const f of l){const[m,d]=a[f];p[f][m]=p[u][a[u][0]],p[f][d]=p[u][a[u][1]]}return p.flat()}}}function W1(e,n,t){const r=e.matrices.map(Mo),o=xe(e.corners.length).map(ht(e.kind).actions),s=n.some((i,a)=>i.length===2&&!t.includes(a));for(const i of[0n,1n,2n,3n,4n])for(const a of s?[0n,2n,4n]:[0n]){const c=t.map(p=>{const f=[0n,0n];for(const[m,d]of o.entries()){const h=n[p].indexOf(d[p]);if(h<0)continue;let y=r[p][m];for(let g=0;g<d.length;g++){if(g===p)continue;const b=t.includes(g)?i:a;d[g]===n[g][0]?y*=n[g].length===1?4n:4n-b:d[g]===n[g][1]?y*=b:y=0n}f[h]+=y}return f}),[u,l]=c[0];if(c.some(([p,f])=>u*f!==l*p))return!1}return!0}function H1(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(p=>p.map(f=>f*t)),{groups:o,integrate:s,supportStationary:i}=Po(e,1,t),a=Math.max(...e.matrices.map(p=>Math.max(...p)/Math.min(...p)-1));function c(p){return o.map(({pairs:f},m)=>{const d=p[m],h=d.map(()=>0),y=V1(r[m],p);for(const{base:g,action:b,gain:w}of f){if(!d[g]||!d[b])continue;const k=w(p),z=k>0?d[g]*(d[b]*k/y):d[b]*(d[g]*k/y);h[g]-=z,h[b]+=z}return h})}function u(p){const f=en(e,p);return i(p,f)?p.map(()=>0):hr(e,c(f))}function l(p,f,m=1/64){const d=en(e,p);if(i(p,d))return()=>p;const h=e.kind==="simplex"?Jl(e,p):K1(e,d);return s(p,f,m,d,c,h,{tolerance:2e-11})}return{field:u,solve:l,speed:a}}function Y1(e,n,t){const{field:r,solve:o,speed:s}=H1(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}function X1(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,a)=>{const c=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-c+i:i-c+o);return a&&(o=c,s=u),r+t*(c+u)}}function Q1(e,n){return Wl(e,n,"ftrl")}function Wl(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:a,coordinates:c,supportStationary:u,supportAlignment:l,split:p}=Po(e);function f(h){const y=en(e,h);if(u(h,y))return h.map(()=>0);const g=a.map(({pairs:b},w)=>{const k=y[w],z=k.map(()=>0);for(const{base:_,action:x,gain:P}of b){const S=k[_]*k[x]*P(y);z[_]-=S,z[x]+=S}return z});return hr(e,g)}function m(h){const y=en(e,h);if(!r&&u(h,y))return Array(t+1).fill(h);const g=r?void 0:l(h,y),b=Li(o),w=a.map(({pairs:x},P)=>{const S=y[P],I=x.filter(({base:F,action:j})=>S[F]>0&&S[j]>0),E=I.map(({base:F,action:j})=>X1(S[F],S[j],n));return(F,j,R)=>{const C=R&&r?S.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!I.length)return S;let q=!1;const A=I.map(({base:ie,action:ue,gain:je},on)=>{const nn=je(j)+(C?C[ue]-C[ie]:0);return nn!==0&&(q=!0),E[on](nn,R)});if(!q)return g?F.slice():F;if(I.length===1){const{base:ie,action:ue}=I[0],je=S.map(()=>0);return je[ie]=$e(-A[0]),je[ue]=$e(A[0]),je}const L=xa(A[0],A[1],A[2]),V=qt(L);return L.map(ie=>ie/V)}}),k=[h];let z=g?p(g(y)):y;function _(x,P){const S=w.map((I,E)=>I(z[E],x,P));return g?p(g(S)):S}for(let x=0;x<t;x++){const P=s==="prox"?_(z,!1):z;z=_(P,!0);const S=c(z);if(x===0&&!r&&i&&S.every((I,E)=>Math.abs(I-h[E])<1e-9)&&i(h))return Array(t+1).fill(h);k.push(S)}return k}const d=h=>h;return{field:f,sample:m,line:d,portrait:d}}function ey(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(a=>t||a.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function ny(e,n,t){const r=i=>i.map((a,c)=>n[c]-t*a),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((a,c)=>a-i[c]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function Hl(e,n,t){const r=en(e,t).flat();return en(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function ty(e,n){const t=e.supportTies(),{on:r,support:o}=ka(e,1),s=l=>r(o(en(e,l))),i=l=>ey(l,n,e.kind==="simplex"),a=[];let c=!1;function u(l){const p=s(l);if(i(p))return;const f=p.encode(en(e,l)),m=ny(p,f,n),{points:d,incomplete:h}=ql(m);(h||!d.length)&&(c=!0);for(const y of d){if(s(y)!==p){c=!0;continue}const g=en(e,y),b=p.encode(g);if(b.every((k,z)=>Math.abs(k-f[z])<1e-11))continue;const w=p.gains(g).map((k,z)=>b[z]+n*k);if(!E1(m,b,f)||!w.every((k,z)=>Math.abs(k-f[z])<=1e-10)||!p.gains(p.shares(w)).every(k=>Math.abs(n*k)<=1e-10)){c=!0;continue}a.some(k=>Hl(e,y,k))||a.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const p=s(l.at(.5,.5));i(p)||(c=!0);for(const f of l.points)s(f)!==p&&u(f)}return{extra:a,rest:[...t.points,...a],restSets:t.sets,restIncomplete:c}}function ry(e,n){let t;const r=()=>t??=ty(e,n.step),o=c=>r().extra.some(u=>Hl(e,c,u)),{rest:s,restSets:i,restIncomplete:a}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:a,...Wl(e,n,"prox",o)}}function Kc(e,n,t,r,o){function s(f){const{gain:m,action:d,base:h}=n[f];return m(t)+(o?o[d]-o[h]:0)}const i=s(0);let a=0,c=1,u=i,l=0;if(e.length===3){const f=s(1),m=s(2),d=[(0-i-f)/3,(i-m)/3,(f+m)/3],h=r===void 0?d:e.map((g,b)=>g+r*d[b]),y=h.findIndex((g,b)=>g<0&&(r!==void 0||e[b]<=0));if(y<0)return h;a=y===0?1:0,c=y===2?1:2,u=y===0?m:y===1?f:i,l=e[y]/2}const p=e.map(()=>0);if(r===void 0)(u>0&&e[a]>0||u<0&&e[c]>0)&&(p[a]=-u/2,p[c]=u/2);else{const f=r*u/2;p[a]=Math.max(0,e[a]+l-f),p[c]=Math.max(0,e[c]+l+f),p[a]||(p[c]=1),p[c]||(p[a]=1)}return p}function Yl(e){const n=qt(e);return n===1?e:e.map(t=>t/n)}function Xl(e){const n=Vl(e,Kc);function t(r,o,s){return n.groups.map(({pairs:i},a)=>Yl(Kc(r[a],i,r,o,s&&r[a].map(s))))}return{...n,update:t}}function oy(e){if(e.kind==="square"){const[n,t]=e.low;if(n===-t&&e.high[0]===t&&e.high[1]===n)return 2*Math.PI/Math.abs(n)}if(e.kind==="simplex"){const{delta:n,differences:t}=e,r=n(1,0,0);if([0,1,2].every(o=>n((o+1)%3,o,o)===r&&n((o+2)%3,o,o)===-r))return 2*Math.PI/(Math.sqrt(3)*Math.abs(t[1][0][0]))}return 1/0}function sy(e){const{field:n,speed:t,rates:r,constant:o,update:s,alignFor:i,split:a,coordinates:c}=Xl(e),u=oy(e);function l(p,f,m=1/64){if(n(p).every(S=>S===0))return()=>p;const d=en(e,p);if(o)return S=>S<=0?p:c(s(d,Math.min(S,f)));const h=i(p,d)??(S=>S.flat());let y=!1,g;const b=bo(S=>(S.some(I=>I<0)&&(y=!0),h(r(a(S)))));function w(S,I){if(S===g)return S;const E=I/2;if(I*t<=.25){y=!1;const F=b(S,I);if(F.every((j,R)=>j===S[R])&&r(a(S)).every(j=>j.every(R=>R===0)))return g=S;if(!y&&F.every(j=>j>=0)){const j=b(b(S,E),E);if(!y&&j.every((R,C)=>R>=0&&Math.abs(R-F[C])<=2e-12*Math.max(.001,R,S[C]))){const R=j.map((C,q)=>Math.max(0,C+(C-F[q])/15));return h(a(R).map(Yl))}}if(I*t<=1e-8)return h(s(a(S),I))}return w(w(S,E),E)}const k=Math.min(f,2*u),z=ya(p,k,Al(Math.min(m,u/256),k,.25/t),h(d),w,S=>c(a(S)));if(f<=2*u)return z;const _=S=>{const I=Math.min(S,f);return z(I<=2*u?I:u+I%u)},x=e.kind==="square";return qt(p.map(S=>(S-(x?.5:1/3))**2))<=(x?.25:1/6)&&(_.period=u),_}return{field:n,solve:l,speed:t}}function iy(e,n,t){const{field:r,solve:o,speed:s}=sy(e);return{field:r,...ut(n,t,i=>o(i,n),Math.max(18,9*s))}}function ay(e,{step:n,iterations:t,noise:r,randomSeed:o}){const{field:s,update:i,alignFor:a,split:c,coordinates:u}=Xl(e);function l(f){if(!r&&s(f).every(b=>b===0))return Array(t+1).fill(f);const m=Li(o),d=r?()=>r*(m()-.5)*Math.sqrt(12):void 0;let h=en(e,f);const y=!r&&a(f,h);y&&(h=c(y(h)));const g=[f];for(let b=0;b<t;b++)h=i(h,n,d),y&&(h=c(y(h))),g.push(u(h));return g}const p=f=>f;return{field:s,sample:l,line:p,portrait:p}}function cy(e,n){if(!e.rest)return{rest:[],restSets:[]};if([Ps,Os,Es,Is].includes(e.engine))return{rest:n.ne,restSets:n.sets};const{points:t,sets:r}=n.supportTies();return{rest:t,restSets:r}}const uy=(e,n)=>{if(e.engine===ia)return Z1(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===oa)return j1(n,e.lambda,e.horizon,e.resolution,e.rest);const t=e.method==="flow"&&e.flow==="custom"?"Custom expressions are saved as text only. Dynamics are unavailable.":e.method==="flow"&&e.flow==="may"&&e.engine!==ps?"Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.":e.engine===ho?"Dynamics are unavailable.":"",r=a=>a;if(t)return{diagnostic:t,field:()=>[],sample:()=>[],line:r,portrait:r,rest:[],restSets:[]};if(e.engine===ca)return ry(n,e);const o=cy(e,n);if(e.engine===aa)return{diagnostic:t,...o,...Q1(n,e)};if(e.engine===Is)return{diagnostic:t,...o,...ay(n,e)};if(e.engine===Es)return{diagnostic:t,...o,...iy(n,e.horizon,e.resolution)};if(e.engine===ps)return{diagnostic:t,...o,...Y1(n,e.horizon,e.resolution)};if(e.engine===Os)return{diagnostic:t,...o,...J1(n,e.horizon,e.resolution)};if(e.engine===Ps)return{diagnostic:t,...o,...U1(n,e.horizon,e.resolution)};if(e.engine===sa)return{diagnostic:t,...o,...F1(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...o,..._1(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...o,...w1(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...o,...O1(n.gains,e.horizon,e.resolution,e.engine===ra)};const{low:s,high:i}=n;return{diagnostic:t,...o,field:([a,c])=>[a*(1-a)*Nn(c,s[0],i[0]),c*(1-c)*Nn(a,s[1],i[1])],...b1(e.horizon,e.resolution,s,i,e.engine===ta)}};function ly(e=1/0){let n="",t="",r,o;return(s,i=!1)=>{const{game:a,method:c,flow:u,expr:l,lambda:p,temp:f,horizon:m,resolution:d,rule:h,step:y,iterations:g,noise:b,randomSeed:w,rest:k}=s,z=JSON.stringify([a.kind,a.payoffs]);n!==z&&(r=h1(a),n=z,t="");const _={engine:ua(a,s),method:c,flow:u,expr:l,lambda:p,temp:f,horizon:m,resolution:d,rule:h,step:y,iterations:g,noise:b,randomSeed:w,rest:k},x=JSON.stringify([_,s.orbits,s.starts]),P=s.p.join(","),S=t!==x||o.timedOut&&(i||o.at!==P);if(S){const I=uy(_,r),E=s.orbits&&!I.diagnostic;o={...I,...r,active:E,seeds:s.starts,paths:[],track:[],at:""},t=x}if(o.at!==P){const I=F=>{const j=o.sample(F);return e!==1/0&&o.drawingLimited&&o.portrait(j),j},E=g1(i?1/0:e,()=>({paths:S&&o.active?s.starts.map(I):o.paths,track:o.active?I(s.p):[s.p]}));o=E?{...o,at:P,...E}:{...o,at:P,active:!1,timedOut:!0,paths:[],track:[s.p]}}return o}}const fy=Sg()??pl(),v={...fy,...Pg(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:_t,discrete:Ve,end:zt,history:Pt,currentRule:py,ink:_a,atTime:dy}=zo(v),Ql=ly(4e3);let X=Ql(v);function Fi(e=!1){X=Ql(v,e)}const tn=()=>v.game.kind,ef=()=>tn()==="square",ir=()=>tn()==="prism",vn=()=>tn()==="simplex",za=()=>ef()||vn(),wn=()=>Mt[tn()][2],nf=()=>v.game.payoffs,my=()=>nf().length,Xr=e=>"("+e.map(n=>le(n,v.precision)).join(", ")+")",hy=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[v.mode],Ma=()=>v.mode==="experiment"?"Animation":v[v.mode];let Wc=0;function yn(){clearTimeout(Wc),Wc=window.setTimeout(()=>wl(v),120)}window.addEventListener("pagehide",()=>wl(v));function tf(e){const[n,t]=e.split(".");if(t===void 0)return[v,n];if(n==="style")return[v.styles[v.layer],t];if(n==="p"||n==="axes"||n==="expr")return[v[n],t];throw new Error("Unknown control "+e)}function $n(e){const[n,t]=tf(e);return Reflect.get(n,t)}function Ir(e,n){const[t,r]=tf(e);e==="group"&&v.group==="custom"&&(v.customList=v.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&v.group==="custom"&&(v.starts=v.customList??[v.p.slice()]),v.group==="interior"&&(v.dz=Math.min(v.dz,.49)),v.starts=ds(v),v.highlight=0)}function Vt(e){e.style.setProperty("--amount",zi(Ze((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function gy({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,w,k=e){return Le("gs-segs",Object.entries(w).map(([z,_])=>fn(Fe(_,()=>k(b,typeof $n(b)=="number"?+z:z),""),String($n(b))===z)))}function a(b,w,k){const z=fn(Fe(b,k,"gs-switch"),w);return z.append(J("i")),z}function c(b,w,k=e){return a(w,!!$n(b),()=>k(b,!$n(b)))}function u(b,w=Fr(b)){return a(w,_t(b),()=>n(b))}const l=(b,w)=>b?J("label","ga-field",J("span","ga-label",b),w):w;function p(b,w,k,z=e,_=""){const x=J("select","cursor-interaction");x.dataset.key=b,Xe(x,w||_);for(const[P,S]of Object.entries(k)){const I=J("option","",S);I.value=P,x.append(I)}return x.value=String($n(b)),x.onchange=()=>z(b,typeof $n(b)=="number"?+x.value:x.value),l(w,J("span","ga-select",x,Gt("chevron")))}function f(b,w,k,z,_,x,P="any"){const S=J("input");return S.type=k,S.value=String(w),Xe(S,b),k==="number"?(S.min=String(_),S.max=String(x),S.step=String(P),S.required=!0):S.maxLength=80,S.onchange=()=>{if(k==="number"&&!S.checkValidity()){S.reportValidity(),S.value=String(w);return}k==="number"&&z(S.valueAsNumber)},S}function m(b,w,k,z,_="any",x=e){const P=f(w,$n(b),"number",S=>x(b,S),k,z,_);return P.dataset.key=b,P.onchange=()=>{if(!P.checkValidity()){Jn(w+" must be between "+k+" and "+z+(_===1?" in whole numbers.":".")),P.value=String($n(b));return}const S=P.valueAsNumber,I=()=>vs.contains(document.activeElement)?document.activeElement:null;S!==$n(b)&&(x===e&&!["height","width"].includes(b)?(Ir(b,S),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),yn(),Jn(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const E=I(),F=E?.dataset.key;E?.tagName!=="BUTTON"&&P.isConnected&&(s(),F&&Qe('[data-key="'+F+'"]')?.focus({preventScroll:!0}))})):x(b,S))},l(w,P)}function d(b,w,k="",z){const _=f(w,$n(b),"text",()=>{});return _.placeholder=k,_.dataset.key=b,_.oninput=()=>{Ir(b,_.value),z?z():t(),yn()},l(w,_)}function h(b,w,k,z,_,x){const P=Xe(J("input"),w);return P.type="range",P.min=String(k),P.max=String(z),P.step=String(_),P.value=String($n(b)),Vt(P),P.dataset.key=b,P.oninput=()=>{Vt(P),x(P.valueAsNumber)},P}function y(b,w,k,z,_=1,x="",P){const S=J("output","",$n(b)+x);S.dataset.read=b;const I=h(b,w,k,z,_,E=>{Ir(b,E),S.textContent=E+x,P?P():t(),yn()});return J("label","ga-setting",Se(J("span","ga-label",w),S),I)}function g(b,w=Fr(b)){return fn(Fe("",()=>n(b),"gs-action gs-plain",_t(b)?"eye":"off",(_t(b)?"Hide ":"Show ")+w.toLowerCase()),_t(b))}return{segments:i,toggle:c,layerToggle:u,label:l,dropdown:p,input:f,num:m,textField:d,range:h,slide:y,eye:g}}const ro=e=>Object.fromEntries(e.map(n=>[n,n]));function rf(e){const n=J("i","ga-marker");return n.dataset.marker=v.styles[e].marker,n.style.color=_a(e),n}function Fr(e){return Ve()&&e==="field"?v.rule==="pg"?"Projection drift":"Replicator drift":Ve()&&e==="rest"?"Fixed points":_o[e][0]}function of(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function yy(e,n,t=!1){if(n.diagnostic)return n.diagnostic;if(n.timedOut)return"Orbit calculation stopped. Try a shorter horizon or fewer starting points.";const{history:r,discrete:o,show:s}=zo(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.active&&n.drawingLimited){const a=c=>n.drawingLimitedFor?.(c,r()||t)??!0;(s("trace")&&a(n.track)||!r()&&s("orbits")&&n.paths.some(a))&&i.push("Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function by(e,n){const{discrete:t}=zo(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.timedOut?"Calculation stopped. Run again to export the complete trajectory.":n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash equilibria are included. "+n.diagnostic:n.restIncomplete?of(t()):t()?"Includes Nash equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria and rest points of the selected dynamics.":"Nash equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function ts(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function vy(){return X.binaryGains.map((e,n)=>{const t=wn().filter((a,c)=>n!==c),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return ts([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function wy(){const e=Le("ga-eq"),n=Ve()?v.rule:v.flow;function t(a,c=!1){const u=Le("ga-block"+(c?" ga-subblock":""));for(const[l,p]of a)u.append(Si(J("i"),l+" ="),Si(J("span","ga-math"),p));e.append(u)}const r=a=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[a];function o(a,c,u){const l=a+"(1 − "+a+")",p="ℓ("+a+")";switch(n){case"rep":return l+" "+c;case"may":return l+" "+c+" / "+u;case"entropy":return l+" ["+c+" − λ "+p+"]";case"imit":return"σ("+p+" + "+c+"/T) − "+a;case"logit":return"σ("+c+"/T) − "+a;case"smith":return"(1 − "+a+") ["+c+"]₊ − "+a+" [−"+c+"]₊";case"bnn":return"(1 − "+a+")² ["+c+"]₊ − "+a+"² [−"+c+"]₊";case"projection":return"Π_{T("+a+")}("+c+" / 2)";case"pg":return"Π_{[0,1]}("+a+" + η "+c+" / 2)";case"ftrl":return p+" + η "+c;case"prox":return p+" + η "+c+"^+";default:return""}}function s(a,c,u){return[n==="pg"?a+"⁺":Ve()?"ℓ("+a+"⁺)":r(a),o(a,c,"ū"+["₁","₂","₃"][u])]}if(!ir()&&!vn()){const a=vy(),c=wn().map(u=>"Δv_"+u);t(wn().map((u,l)=>s(u,c[l],l))),t(a.map((u,l)=>[c[l],u]),!0)}else{const[a]=X.matrices,c=vn()?xe(3).map(d=>ts(wn().map((h,y)=>[a[3*d+y],h]))):xe(3).map(d=>ts([[a[2*d+1]-a[2*d],"y"],[a[2*d],""]])),u=vn()?wn():["p","q","(1 − p − q)"],l=["₁","₂","₃"],p=u.map((d,h)=>d+"u"+l[h]).join(" + "),f=wn().slice(0,vn()?3:2).map((d,h)=>{const y=l[h],g=Ve()?d+"⁺":r(d);switch(n){case"rep":case"may":return[g,d+" (u"+y+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[g,d+" (v"+y+" − v̄)"];case"bnn":return[g,"g"+y+" − "+d+" Σⱼ gⱼ"];case"smith":return[g,"Σⱼ (mⱼ g"+y+"ⱼ − "+d+" gⱼ"+y+")"];case"projection":return[g,"[Π_{T(m)}(u)]"+y];case"pg":return[g,"[Π_Δ(m + η u)]"+y];default:return[g,"w"+y+" / Σⱼ wⱼ"+(Ve()?"":" − "+d)]}});ir()&&f.push(s("y","Δv_y",1)),t(f);const m=l.map((d,h)=>["u"+d,c[h]]);if(["rep","may","bnn"].includes(n)&&m.push(["ū",p]),n==="entropy"&&m.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",p.replaceAll("u","v")]),(n==="imit"||n==="logit")&&m.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&m.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&m.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),(n==="ftrl"||n==="prox")&&m.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),X.kind==="prism"){const[d,h,y]=X.gains.g;m.push(["Δv_y",ts([[d-y,"p"],[h-y,"q"],[y,""]])])}t(m,!0),(["entropy","imit","smith","projection"].includes(n)||Ve())&&e.append(Ee(vn()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const i=v.game.coordinates.split(",");return e.append(Ee(wn().map((a,c)=>a+" = Pr("+i[c][0].toUpperCase()+i[c].slice(1)+")").join("  ·  "))),!vn()&&["entropy","imit","ftrl","prox"].includes(n)&&e.append(Ee("ℓ(t) = log(t / (1 − t))")),n==="projection"&&e.append(Ee("Π projects onto the tangent cone T. A share at zero can grow but cannot decrease.")),n==="pg"&&e.append(Ee(ir()||vn()?"Π is Euclidean projection. Δ is the probability simplex.":"Π clips each share to [0, 1].")),n==="entropy"&&e.append(Ee("Setting λ to 0 recovers the replicator dynamics.")),!vn()&&["logit","imit"].includes(n)&&e.append(Ee("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(Ee("[a]₊ = max(a, 0)")),e}function ky(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:a,num:c,textField:u,toggle:l,layerToggle:p}=e,{open:f,toTab:m,toggleFly:d,change:h,update:y,inspector:g,resetTime:b,repaint:w}=n;let k=tn(),z=[],_="",x=null,P={adjT:6};const S=()=>x?.kind??tn();let I=0,E=0;const F=()=>v.game.preset??v.game,j=new Map;function R(T=!1){T?j.clear():j.set(F(),{game:v.game,heading:v.heading,axes:v.axes,expr:v.expr,p:v.p,file:v.file}),x=null,I=0,z=[],v.customList=void 0}function C(T){if(x=null,T==="games")k=tn();else{if(T==="new"){const Z="Untitled "+Mt[k][0],Y=new Set([v.game.name,...Array.from(j.values(),U=>U.game.name)]);let G=Z;for(let U=2;Y.has(G);U++)G=Z+" ("+U+")";x=fg(k,G)}_=(x??v.game).name,z=structuredClone((x??v.game).payoffs),E=x?0:I,P={adjT:v.game.kind==="cube"?v.game.adjT??6:6}}}const q=(T=tn())=>({R:T==="square"||T==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:T==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function A(T){const Z=v.mode;L(T),m(Z==="explore"?"Game":Ma())}function L(T){if(T===F())return;b(),R();const Z=j.get(T);v.horizon===wi(v.game.preset)&&(v.horizon=wi(typeof T=="string"?T:T.preset)),v.game=Z?.game??(typeof T=="string"?xi(T):T),v.file=Z?.file??Pr(v.game.name),v.axes=Z?.axes??[...wn()],v.heading=Z?.heading??"",v.expr=Z?.expr??wn().map(()=>""),v.p=Z?.p??(typeof T=="string"?rt[T].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[T.kind]),Object.assign(v,{group:"sample",highlight:0,...na(tn()),eqIndex:60,view:"phase"}),v.starts=ds(v)}function V(){const T=Le("ga-games");for(const[G,[U,fe,,me]]of Object.entries(Mt)){const we=_e(null,"svg",{viewBox:G==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});_e(we,"path",{d:me,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const Ke=Fe("",()=>{k=G,g()},"");Ke.append(we,J("span","",U)),be(Ke,"data-tooltip",fe),T.append(fn(Ke,k===G))}te(Oe("Game type"),T,mt("New game",()=>f("new"),"edit"));const Z=new Set;for(const{game:G}of j.values())!G.preset&&G.kind===k&&Z.add(G);if(!v.game.preset&&tn()===k&&Z.add(v.game),Z.size){const G=Le("ga-list");for(const U of Z){const fe=Fe(U.name,()=>A(U),"");fe.append(Gt(U===v.game?"check":"caret")),G.append(fn(fe,U===v.game))}te(Oe("Your games"),G,Ee("Save each game to reopen it in another session."))}const Y=Le("ga-list");for(const G of Object.keys(rt))if(rt[G].shape===k){const U=rt[G],fe=G===v.game.preset?v.game:j.get(G)?.game,me=Fe((fe?.name??U.name)+(fe&&Tr(fe)?" · edited":""),()=>A(G),"");me.append(Gt(G===v.game.preset?"check":"caret")),Y.append(fn(me,G===v.game.preset))}te(Se(Oe("Examples"),Ee(Mt[k][1])),Y),k===tn()&&te(Fe("Edit current game",()=>f("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function ie(T){return(T<0?"−":T>0?"+":"")+Math.abs(T)}function ue(T,Z){Z?E=T:I=T,Vs(".ga-faces button").forEach((Y,G)=>fn(Y,G===T));for(const Y of Vs(".ga-matrices table"))Y.inert=Number(Y.dataset.face)!==T}function je(T=!1){if((T?S():tn())!=="cube")return null;const Z=Xe(Le("gs-segs ga-faces"),"Player 3 action");return be(Z,"role","group"),q("cube").T.forEach((Y,G)=>{Z.append(fn(Fe(Y,()=>ue(G,T),""),G===(T?E:I)))}),Z}function on(T=-1,Z=0){const Y=T>=0,G=Y?S():tn(),U=G==="cube",fe=Y?z:nf(),{payoffIndex:me}=ht(G),{R:we,C:Ke,T:We}=q(G),Hn=U?We[Z]:"",Mn=Y?"Player "+(T+1)+" payoffs":"Payoffs",An=Xe(J("table","gs-pay"+(Y?" ga-editgrid":"")),Mn+(U?" · "+Hn:""));U&&(An.dataset.face=String(Z),An.inert=Z!==(Y?E:I));const mn=J("th");be(mn,"aria-hidden",!0);const Pe=(He,vr)=>{const lt=J("th","",He);return lt.scope=vr,lt},vt=J("tbody");An.append(J("thead","",J("tr","",mn,Ke.map(He=>Pe(He,"col")))),vt);for(let He=0;He<we.length;He++){const vr=J("tr","",Pe(we[He],"row"));for(let lt=0;lt<Ke.length;lt++){const Yn=me(He,lt,Z),Sn=J("td");if(Y){const Xn="Player "+(T+1)+", "+we[He]+", "+Ke[lt]+(U?", "+Hn:""),Fn=t(Xn,fe[T][Yn],"number",()=>{},-999,999);Fn.onchange=null,Fn.oninput=()=>{z[T][Yn]=Fn.checkValidity()?Fn.valueAsNumber:NaN},Sn.append(Fn)}else if(vn())Sn.append(ie(fe[0][Yn]));else if(U)Sn.className="ga-triple",Sn.append("("),fe.forEach((Xn,Fn)=>{Fn&&Sn.append(", "),Sn.append(J("span","",String(Xn[Yn]).replace("-","−")))}),Sn.append(")");else{const Xn=ie(fe[0][Yn]),Fn=ie(fe[1][Yn]);Sn.append(J("b","",Xn),", ",J("em","",Fn)),Xn.length+Fn.length>8&&(Sn.style.fontSize=".86em")}vr.append(Sn)}vt.append(vr)}return An}function nn(T=-1){return(T>=0?S():tn())!=="cube"?on(T):Le("ga-matrices",on(T,0),on(T,1))}function Tn(){if(x||v.game.preset!=="adjacent")return;const T=s("t",t("Parameter t",P.adjT,"number",Y=>{P.adjT=Y},-100,100)),Z=Fe("Fill from parameter",()=>{z=structuredClone(rt.adjacent.a),z[2][6]=P.adjT,g()},"ga-soft","matrix");te(Oe("Game parameter"),hn(T,Z))}function _n(T){const Z=J("i","ga-player");return Z.dataset.player=String(T+1),be(Z,"aria-hidden",!0),Z}function Yt(){const T=t("Game name",_,"text",()=>{});T.required=!0,T.oninput=()=>{_=T.value},te(s("Game name",T),je(!0)),Tn();for(let Z=0;Z<z.length;Z++){const Y=Oe(z.length===1?"Payoff matrix":"Player "+(Z+1)+" payoffs");z.length!==1&&Y.prepend(_n(Z)),te(Y,nn(Z))}te(hn(Fe(x?"Zero payoffs":v.game.preset?"Preset":"Revert",()=>{const Z=x??(v.game.preset?xi(v.game.preset):v.game);z=structuredClone(Z.payoffs),x||(_=Z.name),P={adjT:6},g()}),Fe("Randomize",()=>{z=z.map(Z=>Z.map(()=>Math.floor(Math.random()*9)-4)),g()},"ga-soft","dice")),hn(Fe("Cancel",()=>f(x?"new":"edit")),mt(x?"Create game":"Apply",sn)),Ee("Save applies these edits and downloads the experiment as JSON."))}function sn(){const T=_.trim()||x?.name||"";if(!al.safeParse(T).success)return Jn("Enter a game name of 1–80 characters."),!1;if(z.flat().some(U=>!Number.isFinite(U))){Jn("Complete every payoff field with a number between −999 and 999.");const U=Qe(".ga-editgrid input:invalid"),fe=U?.closest("table");return fe?.inert&&ue(Number(fe.dataset.face),!0),U?.focus(),!1}const Z=!!x,Y=structuredClone(z),G=Z||JSON.stringify(v.game.payoffs)!==JSON.stringify(Y);return x&&L(x),I=E,(Z||T!==v.game.name&&[Pr(v.game.name),"gameseer",v.game.name,""].includes(v.file))&&(v.file=Pr(T)),v.game.name=T,v.game.payoffs=Y,v.game.kind==="cube"&&v.game.preset==="adjacent"&&(v.game.adjT=P.adjT),G&&(v.group==="sample"&&(v.starts=ds(v)),b()),m("Game"),!0}function zn(T){b(),v.p=T.slice(),$t(),w(),yn()}function $t(){for(const Y of Vs("[data-coordinate]")){const G=Number(Y.dataset.coordinate),U=v.p[G];Y!==document.activeElement&&Y.valueAsNumber!==U&&(Y.value=Y.type==="number"?le(U,5).toFixed(Math.max(2,String(le(U,5)).split(".")[1]?.length||0)):String(U)),Y.type==="range"&&Vt(Y)}const T=Qe("[data-third]");T&&(T.textContent=String(le(1-v.p[0]-v.p[1],4)));const Z=Qe("[data-live-result]");Z&&(Z.textContent=Xr(v.p))}function bt(T=!1){const Z=Le("gs-sliders"),Y=Oe("Initial point");Y.prepend(J("i","gs-point")),wn().forEach((me,we)=>{const Ke=J("span","",me,J("sub","","0")),We=An=>{const mn=v.p.slice();if(mn[we]=An,ir()&&we<2&&mn[0]+mn[1]>1&&(mn[1-we]=1-An),vn()){const Pe=(we+1)%3,vt=(we+2)%3,He=mn[Pe]+mn[vt];mn[Pe]=Ze(le((1-An)*(He>0?mn[Pe]/He:.5),6),0,1-An),mn[vt]=Math.max(0,1-An-mn[Pe])}zn(mn)},Hn=a("p."+we,"Initial "+me,0,1,.001,We),Mn=t("Initial "+me+" value",v.p[we].toFixed(2),"number",We,0,1);Mn.oninput=()=>{Mn.checkValidity()&&We(Mn.valueAsNumber)},Mn.onblur=()=>{Mn.value=String(le(v.p[we],5))},Mn.onchange=()=>{Mn.checkValidity()||(Mn.value=String(v.p[we]))},Hn.dataset.coordinate=String(we),Mn.dataset.coordinate=String(we),Z.append(Le("gs-start",Ke,Hn,Mn))});const G=J("output");G.dataset.third="";const U=ir()?Ee(["Pr("+q().R[2]+") = 1 − p",J("sub","","0")," − q",J("sub","","0")," = ",G]):null,fe=Se(Y,T?Xe(Ye("Settings",()=>m("Points"),"settings"),"Settings for initial points"):Ye("Random",()=>{const me=wn().map(()=>le(Math.random(),2));ir()&&me[0]+me[1]>1&&(me[0]=le(1-me[0],2),me[1]=le(1-me[1],2)),zn(vn()?ht(tn()).safe(me):me)},"dice"));te(fe,Z,U),$t()}const Dr=()=>v.flow==="may"?ea:Xu;function Nt(){const T=vn()?null:Le("ga-players",xe(my()).map(U=>J("span","",_n(U),"Player "+(U+1))));te(Se(Oe("Payoff matrix"),Ye("Edit",()=>f("edit"),"edit")),Le("ga-paywrap",je(),nn(),T)),te(Se(Oe("Dynamics"),Xe(Ye("Settings",()=>m("Dynamics"),"settings"),"Settings for dynamics")),Ve()?r("rule","",ls,h,"Learning rule"):r("flow","",Dr(),h,"Dynamics")),bt(!0);const Z=Fe(X.ne.length===1&&!X.sets.length?"Nash equilibrium":"Nash equilibria",()=>m("Analysis"),"");Z.prepend(rf("ne"));const Y=X.sets.find(U=>U.region===X.kind),G=Y?Y.name:X.sets.length?X.ne.length?X.ne.length===1&&X.sets.length===1&&!X.sets[0].area?X.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":X.ne.length+" isolated + continuum":"Continuum":X.ne.length===1&&za()?vn()&&X.ne[0].every(U=>U===1/3)?"(⅓, ⅓, ⅓)":Xr(X.ne[0]):X.ne.length?X.ne.length+" shown":"None found";te(Le("ga-nash",Z,J("span",X.sets.length?"ga-count":"",G),o("ne"))).classList.add("ga-bottom")}function yr(){const T=Ve(),Z=!T&&v.flow==="custom";te(Le("ga-mode",J("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),T?r("rule","Learning rule",ls):r("flow","Dynamics",Dr())),T?te(hn(c("step","Step size η",1e-4,2),c("iterations","Iterations",1,1e3,1)),hn(c("noise","Noise amplitude",0,10),c("randomSeed","Seed",1,9999,1))):(Z&&te(Oe("Vector field"),...wn().map((Y,G)=>u("expr."+G,"V"+Y,v.game.preset==="pennies"&&!Tr(v.game)?G===0?"x (1−x) (4y−2)":"y (1−y) (2−4x)":"Component "+Y)),Zt("Expression editor only. Inputs stay unevaluated.")),te(v.flow==="entropy"?c("lambda","Regularization weight λ",0,100):["logit","imit"].includes(v.flow)?c("temp","Temperature T",.01,100):null,hn(c("horizon","Time horizon",.1,100),c("resolution","Samples",50,ul,1)))),Z||te(Oe(T?"Update rule":"Equations of motion"),wy()),te(Se(Ye("Calculation options",()=>m("Analysis"),"settings"),mt("Update graph",()=>{b(),y(),Jn(Z?"Custom field stored for this experiment.":"Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function qn(T){return T.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(Y=>Y.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(Y=>Y.split(/[,\s]+/).map(Number))}function Xt(){bt();const T={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},Z=te(Se(Oe("Additional initial points"),o("start")),r("group","",T,h,"Initial point generator"));if(v.group==="random"&&Z.append(hn(c("number","Count",1,pt,1),c("seed","Seed",1,9999,1)),Ye("Resample",()=>h("seed",v.seed%9999+1),"dice")),["grid","interior"].includes(v.group)){const G=v.group==="interior",U=wn().slice(0,vn()?2:3).map((fe,me)=>c((G?["ix","iy","dz"]:["dx","dy","dz"])[me],"d"+fe,.025,G?.49:1));Z.append(hn(...U.slice(0,2))),U.length>2&&Z.append(hn(...U.slice(2))),G&&Z.append(Ee("Half-step offsets · spacing 2d"))}if(v.group==="custom"){const G=Xe(J("textarea"),"Custom initial points");G.rows=3,G.maxLength=pt*100,G.value=v.starts.map(U=>U.join(", ")).join(`
`),Z.append(Ee("One point per line · "+wn().join(", ")),G,hn(Fe("Add current",()=>{if(qn(G.value).length>=pt)return Jn("The list can contain up to "+pt+" points.");G.value+=(G.value.trim()?`
`:"")+v.p.join(", ")}),mt("Apply list",()=>{const U=qn(G.value);if(U.length>pt||!U.every(ht(tn()).validPoint))return Jn("Use up to "+pt+" valid points in "+wn().length+" coordinates"+(ir()?" with p + q ≤ 1.":vn()?" with p + q + r = 1.":"."));v.starts=U,v.highlight=0,y()})))}const Y=X.seeds.length;if(Y){v.highlight=Ze(v.highlight,0,Y-1);const G=Object.fromEntries(X.seeds.map((U,fe)=>[fe,fe+1+"   "+Xr(U)]));te(Se(Oe("Highlight a point"),Ee(Y+(Y===pt?" points (max)":" points"))),hn(r("highlight","",G,(U,fe)=>{v.highlight=Number(fe),zn(X.seeds[v.highlight]),g()},"Point index"),Fe("Use point",()=>{zn(X.seeds[v.highlight]),g()})),v.group!=="custom"?Ye("Edit as a list",()=>{v.group="custom",v.highlight=0,y()},"edit"):null)}te(Se(Ye("Orbit settings",()=>m("Dynamics"),"settings"),Ye("Show layers",()=>d("layers"),"layers"))).classList.add("ga-bottom")}function Gn(T){if(!T.length)return Ee("No points found.");const Z=Le("ga-coords"),Y=G=>Fe(Xr(G),()=>zn(G),"ga-soft","target","Use as initial point");if(Z.append(...T.slice(0,12).map(Y)),T.length>12){const G=Fe("Show "+(T.length-12)+" more",()=>{const U=T.slice(12).map(Y);G.replaceWith(...U),U[0].focus()});Z.append(G)}return Z}function br(T,Z=!1){const Y=Z&&Ve(),G=hl(T.name,Y);if(T.region===X.kind)return Le("ga-point-set",Se(J("h3","",G),Ee(T.formula)));let U=v.eqIndex,fe=U;const me=()=>T.at(U/100,T.area?fe/100:void 0),we=a("eqIndex",T.area?G+" first coordinate":Y?"Point on fixed set":Z?"Point on rest segment":"Point on equilibrium curve",0,100,1,We=>{U=We,v.eqIndex=We,zn(me())}),Ke=T.area?a("eqIndex",G+" second coordinate",0,100,1,We=>{fe=We,zn(me())}):null;return Le("ga-point-set",Se(J("h3","",G),Ee(T.formula)),...(T.equations??[]).map(We=>Le("ga-formula",We)),we,Ke)}function Ur(){te(Oe("Calculate"),Le("ga-border",l("orbits","Orbits"),p("field"),l("rest",Ve()?"Deterministic fixed points":"Rest points")),l("live","Live coordinates")),te(Se(Oe("Nash equilibria"),o("ne")),X.ne.length||!X.sets.length?Gn(X.ne):null,...X.sets.map(Z=>br(Z))),v.rest&&te(Se(Oe(Fr("rest")),o("rest")),X.restIncomplete?Zt(of(Ve())):null,X.diagnostic?Ee("Unavailable for this choice of dynamics."):X.rest.length||!X.restSets.length&&!X.restIncomplete?Gn(X.rest):null,...X.restSets.map(Z=>X.sets.includes(Z)?Z.region===X.kind?Ee(Ve()?"Every point is fixed.":"Every point is at rest."):Ee("Includes the "+Z.name+" · "+Z.formula):br(Z,!0))),X.sets.some(Z=>Z.region===X.kind)&&bt();const T=J("output","",Xr(v.p));T.dataset.liveResult="",te(Le("ga-line ga-numbers","Initial point",T,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),Ye("View data",()=>{v.exportTab="Data",f("export")},"export")).classList.add("ga-bottom")}return{startEditor:C,editorKind:S,applyEditor:sn,leaveGame:R,shapeChoice:V,payoffEditor:Yt,gamePage:Nt,dynamicsPage:yr,pointsPage:Xt,analysisPage:Ur,movePoint:zn}}function xy(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:a}=n,{segments:c,toggle:u,layerToggle:l,label:p,dropdown:f,input:m,num:d,textField:h,slide:y,eye:g}=e;function b(){const _=Le("ga-layout"),x=v.width/v.height,P=()=>v.width>=v.height?le(v.width/v.height,2)+" ∶ 1":"1 ∶ "+le(v.height/v.width,2),S=u("locked","Lock aspect ratio"),I=J("output","",P());S.classList.add("ga-locked"),Xe(S,"Lock aspect ratio"),S.insertBefore(I,S.lastChild);const E=mo[v.format],F=E[1]===v.width&&E[2]===v.height?v.format:"custom";for(const[C,[q,A,L]]of Object.entries(mo)){const V=Fe("",()=>{if(C!=="custom"){const ie=v.locked?le(A/x,3):L;if(ie<30||ie>500)return Jn("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");v.width=A,v.height=ie}v.format=C,i()},"");V.dataset.layout=C,V.append(J("i"),J("span","",q,J("small","",C==="custom"?"Set size":A+" × "+L))),_.append(fn(V,C===F))}const j=m("Width (mm)",v.width,"number",()=>{},30,500),R=m("Height (mm)",v.height,"number",()=>{},30,500);for(const C of[j,R])C.oninput=()=>{if(!C.checkValidity())return;const q=C===j?C.valueAsNumber:v.locked?le(C.valueAsNumber*x,3):v.width,A=C===R?C.valueAsNumber:v.locked?le(C.valueAsNumber/x,3):v.height;if(Math.min(q,A)<30||Math.max(q,A)>500)return Jn("Both dimensions must be between 30 and 500 mm.");Jn(),v.width=q,v.height=A,v.format="custom";for(const L of _.querySelectorAll("button"))fn(L,L.dataset.layout===v.format);j!==C&&j.valueAsNumber!==q&&(j.value=String(q)),R!==C&&R.valueAsNumber!==A&&(R.value=String(A)),I.textContent=P(),yn()},C.onchange=()=>{const q=C===j?v.width:v.height;C.valueAsNumber!==q&&(C.value=String(q),Jn("Both dimensions must be between 30 and 500 mm."))};te(Oe("Canvas size"),_,hn(p("Width (mm)",j),p("Height (mm)",R)),S,y("padding","Margins",0,18,1,"%")),te(Oe("Appearance"),f("background","",ro(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),Ye("Use figure defaults",()=>{Object.assign(v,fl(v.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),te(Se(Ye("Plot layers",()=>o("layers"),"layers"),mt("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function w(){const _=u("labels","Show title");te(Oe("Plot text"),h("heading","Title","Untitled plot",()=>{v.heading.trim()&&(v.labels=!0,fn(_,!0)),a()}),Ee("Use _ for subscripts and ^ for superscripts, as in x_0 or p^{12}."),_),Pt()?te(u("axisLabels","Axis labels"),hn(h("timeAxis","X axis",Ve()?"Iteration":"Time"),h("probAxis","Y axis","Probability")),u("ticks","Tick labels"),d("ytick","Grid spacing y",.05,1)):ef()?te(u("axisLabels","Axis labels"),hn(h("axes.0","X axis","x"),h("axes.1","Y axis","y")),u("ticks","Tick labels"),hn(d("xtick","Grid spacing x",.05,1),d("ytick","Grid spacing y",.05,1))):te(d("xtick","Grid spacing",.05,1),Oe("Strategy history"),Ee("Variable names"),hn(...wn().map((x,P)=>h("axes."+P,x,x)))),Pt()||te(l("payoffLabels")),te(y("points","Type size",8,20,.5," pt"))}function k(){const _=v.layer,x=v.styles[_],P=["ne","rest","start","tracker"].includes(_),S=["payoffLabels","weight"].includes(_),I=Object.fromEntries(Object.keys(_o).map(q=>[q,Fr(q)])),E=X.diagnostic&&["trace","orbits","field","rest","tracker"].includes(_)?"Unavailable for this choice of dynamics.":!v.orbits&&["orbits","trace","tracker"].includes(_)||!v.rest&&_==="rest"?"Calculation disabled in Plot → Data":"";te(Se(Oe("Plot element"),g(_,I[_])),f("layer","",I,s,"Plot element"),E?Ee(E):_==="tracker"&&_t(_)?Ee("The marker shows the current position."):null,_==="trace"&&!Pt()?u("style.initial","Show initial point"):null);const F=Le("gs-palette"),j=["nbRed","nbGreen","nbBlue","purple","black","custom"];j.includes(x.ink)||j.unshift(x.ink);for(const q of j){const A=Fe("",()=>{v.mono=!1,x.scheme="Flat",s("style.ink",q)},"","check",ki[q]);A.dataset.paint=q,A.style.setProperty("--sw",q==="custom"?x.custom:Ae(q)),F.append(fn(A,q===x.ink))}let R=null;if(x.ink==="custom"){const q=Xe(J("input","cursor-interaction"),"Custom color");q.type="color",q.value=x.custom;const A=Xe(J("input"),"Hex color");A.type="text",A.maxLength=7,A.value=x.custom.toUpperCase(),A.spellcheck=!1;const L=F.lastElementChild,V=ie=>{x.custom=ie,v.mono=!1,x.scheme="Flat",L.style.setProperty("--sw",ie),a(),yn()};q.oninput=()=>{A.value=q.value.toUpperCase(),V(q.value)},A.oninput=()=>{const ie="#"+A.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(ie)&&(q.value=ie,V(ie))},A.onblur=()=>{A.value=x.custom.toUpperCase()},R=Le("ga-line ga-swatch-row",Ee("Custom"),q,A)}const C=_==="response";te(Se(Oe(S?"Text color":"Color"),Ee(v.mono?"Monochrome":x.scheme==="Flat"?ki[x.ink]:x.scheme+" · time")),F,R,["trace","orbits"].includes(_)?c("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),C?y("style.size","Head size",5,26,1," pt"):y("style.size",P?"Marker size":S?"Text size":"Line weight",P?1:S?9:.25,P?13:S?20:5,P||S?.5:.25," pt"),P?f("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):S||C?null:c("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),te(u("mono","Monochrome"),Se(Ye("Restore style",()=>{Object.assign(v.styles[_],el()[_],{show:_t(_)}),i()},"rewind"),Ye("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function z(){te(Se(Oe("Orbit arrows"),Ye("Line styles",()=>{v.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),te(Se(Oe(Fr("field")),g("field")),c("origin",{grid:"Uniform grid",seeds:"Initial points"}),v.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const _=te(Se(Oe("Preference arrows"),g("response"))),x=Xe(J("input"),"Preference arrow size"),P=J("output","",v.styles.response.size+" pt");x.type="range",x.min="5",x.max="26",x.value=String(v.styles.response.size),Vt(x),x.oninput=()=>{v.styles.response.size=x.valueAsNumber,P.textContent=x.value+" pt",Vt(x),a(),yn()},_.append(J("label","ga-setting",Se(J("span","ga-label","Head size"),P),x),Se("Payoff differences",g("weight"))),vn()&&_.append(Ee("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:w,stylePage:k,arrowsPage:z}}let ze="",pn="",at=!1,Oo=!1,Un=!1,ao=0,co=0,gn=null,de=null,oo=0,ui=0,Lt=null,dt=null;const Sa=gy({change:ar,layerSwitch:Ea,repaint:gr,resetTime:Fs,transport:Eo,inspector:gt}),{segments:Ko,toggle:Ci,dropdown:sr,input:_y,num:zy,textField:My,range:Sy,slide:Py}=Sa,sf={update:yt,inspector:gt,repaint:gr,resetTime:Fs,change:ar,open:Ut,toTab:Dt,toggleFly:Zr},{startEditor:Oy,applyEditor:Ey,editorKind:Iy,leaveGame:af,shapeChoice:$y,payoffEditor:Hc,gamePage:Ny,dynamicsPage:jy,pointsPage:Ty,analysisPage:Ay,movePoint:Yc}=ky(Sa,sf),{layoutPage:Fy,labelsPage:Cy,stylePage:Zy,arrowsPage:Ly}=xy(Sa,sf),rs=Qe("#experiment-file"),Xc=Qe("#file-error");function xo(e){Xc.hidden=!e,Xc.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const uo=()=>v.file.trim()||Pr(v.game.name);function cf(){if(!((ze==="edit"||ze==="new")&&!Ey()))try{Un&&(Wn(),It()),yn(),kl(la(v),uo()+".json","application/json"),xo()}catch(e){xo(e)}}rs.onchange=async()=>{const e=rs.files?.[0];if(!e)return;rs.value="";let n;try{n=await Og(e)}catch(t){xo(t);return}Wn(),xo(),dt=null,gn=null,af(),Object.assign(v,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),Dt(Ma())};function Pa(e=!1){de?.cancelPreparation?.(),de=Dg(v,X,{panel:ze,focus:at,rotating:e,movieMode:mr,activeEdit:zr,editCaption:Ry})}function Oa(){de?.preview&&gr()}let zr=null;function Ry(e,n,t,r,o){if(zr&&zr.blur(),t?.isConnected||(t=Wo.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=Xe(J("input"),n);s.type="text",s.maxLength=80,s.value=String($n(e)),s.dataset.plotKey=e,ve.querySelector('[data-label="'+e+'"]')?.remove();const i=ur.clientWidth,a=ur.clientHeight,c=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=c+"px",s.style.left=Ze(r-c/2,8,i-c-8)+"px",s.style.top=Ze(o-17,4,a-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(zr===s){if(zr=null,!u){const l=s.value.trim();Ir(e,l);const p=vs.querySelector('input[data-key="'+e+'"]');p&&(p.value=String($n(e))),yn()}Pa(),It()}},zr=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function Fs(){Wn(),v.time=0}function ar(e,n){Ir(e,n),["flow","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&Fs(),e==="layer"&&Pt()&&!["trace","tracker","border","grid"].includes(String(n))&&(v.view="phase"),yt()}function Dt(e){ze="",pn="",at=!1,Oo=!1,e==="Animation"?v.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(v.mode="figure",v.figure=e):(v.mode="explore",v.explore=e),yt()}function Ut(e){e==="export"&&Oa(),ze=ze===e?"":e,pn="",at=!1,Oo=!1,(ze==="games"||ze==="edit"||ze==="new")&&Oy(ze),ze==="export"&&(Wn(),Cr()&&de&&(dt={W:de.W,H:de.H,key:uf(),scene:nu(v)})),yt()}function Ea(e){v.styles[e].show=!_t(e),yt()}const Cr=()=>ze==="export"&&v.exportTab==="Plot",cr=()=>v.outputLayout==="view",bs=()=>cr()?v.imageType:v.filetype,Dy=()=>uo()+"."+bs().toLowerCase(),uf=()=>JSON.stringify([v.game,v.view,v.p,v.time,v.theta,v.phi,v.roll,v.scale,v.depthCue,v.styles]);function lf(){const e=++ui;if(cancelAnimationFrame(oo),oo=0,Lt&&(Lt.preview.remove(),URL.revokeObjectURL(Lt.url),Lt=null),!Cr()){dt=null;return}dt&&(Un||uf()!==dt.key)&&(dt=null);const n=Qe("[data-image-action]"),t=Qe("[data-image-status]"),r=Qe("[data-image-size]"),o=Qe("[data-image-bytes]"),s=dt??de;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=Sf(v,s);if(r.textContent=i.label,Un||gn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",oo=requestAnimationFrame(async()=>{oo=0;try{const a=bs();if(a==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const c=cr()&&dt?dt.scene:nu(v),u=await Pf(c,i,a);if(e!==ui||!Cr()){URL.revokeObjectURL(u.url);return}ur.append(u.preview),Lt=u,n.disabled=!1,o.textContent=u.bytes<1e6?le(u.bytes/1e3,1)+" KB":le(u.bytes/1e6,2)+" MB",t.textContent=""}catch(a){e===ui&&(t.textContent=a instanceof Of?a.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function Uy(){if(!Lt)return;const e=J("a");e.href=Lt.url,e.download=Dy(),e.click()}function qy(){const e=v.exportTab==="Data",n=v.exportTab==="Movie",t=n?"mov":e?v.data==="Trajectory"?"csv":"json":bs().toLowerCase(),r=J("span","ga-minor",uo()+"."+t);if(!e&&!n&&te(Oe("Source"),Ko("outputLayout",{view:"Current view",paper:"Print layout"})),te(My("file","File name",Pr(v.game.name),()=>{r.textContent=uo()+"."+t;const s=ws.querySelector("textarea");e&&s&&(s.value=Xo(v,X))})),e){const s=Xe(J("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=Xo(v,X),te(sr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),Se(Oe("Data preview"),Ye("Select all",()=>{s.focus(),s.select()})),s,r);const i=v.data==="Experiment"?mt("Save experiment",cf,"save"):mt("Download "+t.toUpperCase(),()=>kl(Xo(v,X),uo()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=v.data==="Trajectory"&&!X.active,te(i,Zt(by(v,X)));return}if(n)te(sr("movie","QuickTime codec",ro(["H.264","ProRes 422"])),hn(zy("seconds","Duration (s)",1,120,1),sr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),sr("trail","Other orbits",ro(["Full orbit","Reveal over time"])));else{const s=bs(),i=s==="PNG"?cr()?Ko("multiplier",{1:"1×",2:"2×",4:"4×"}):sr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;te(Oe("Format"),cr()?Ko("imageType",ro(["PNG","SVG"])):Ko("filetype",ro(["PDF","SVG","PNG"])),i,s==="PDF"?Zt("Vector artwork with embedded fonts."):null);const a=J("output","ga-export-size"),c=Zt("Preparing image…"),u=Xe(J("output","ga-minor"),"File size");u.dataset.imageBytes="",a.dataset.imageSize="",c.dataset.imageStatus="",be(c,"role","status");const l=mt("Download "+s,Uy,"export");l.dataset.imageAction="",l.disabled=!0,te(Se(Oe(cr()?"Current view":"Print layout"),a),Se(u,Ee(v.background)));const p=zl(v).points;te(l,c,!cr()&&p<v.points?Zt("Base type reduced to "+le(p,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=v.width+" × "+le(v.height,2)+" mm";te(Se(Oe("Output preview"),Ye("Layout",()=>Dt("Layout"),"photo")),Le("ga-values",Se("Size",J("output","",o)),Se("Background",J("output","",v.background)),Se("Color",J("output","",v.mono?"Monochrome":"Full color")),Se("Frames",J("output","",v.seconds*v.fps))),r),te(mt(Un?"Pause preview":"Play preview",()=>{pf(),gt()},Un?"pause":"play"),Zt("Movie preview only.")).classList.add("ga-bottom")}function Gy(){te(Oe("Playback"),sr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),Ci("loop","Loop playback"),Ci("live","Live coordinates")),te(Oe("Game and data"),Fe("Choose a game",()=>Ut("games"),"ga-soft","book"),Fe("Inspect data",()=>{v.exportTab="Data",Ut("export")},"ga-soft","matrix"))}function By(){te(Zt("Clear edited games, points and formatting?"),hn(Fe("Cancel",()=>{Oo=!1,gt()}),mt("Reset all",()=>{Wn(),af(!0),Object.assign(v,pl(),Qo,{highlight:0,exportTab:"Plot",data:"Experiment"}),Dt("Game")})))}function Jy(){const e=ze==="new"?Iy():tn(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=Mt[e][0].split(" "),r=Ef(n);r.append(J("span",""," "+t));const o=Se(r),s=!ze&&v.mode==="explore";ze?o.append(Ye("Back",()=>Ut(ze),"back")):(s&&o.append(Ye("Reset",()=>{Oo=!0,gt(),ws.scrollTop=0},"rewind")),(s||v.mode==="figure")&&o.append(Ye("Games",()=>Ut("games"),"book")));const i=ze==="new"?"New game":v.game.name+(Tr(v.game)?" *":""),a=s?Fe(i,()=>Ut("games"),"ga-name"):J("span","ga-name",i);if(s&&a.append(Gt("chevron")),Zo.replaceChildren(o,J("h1","ga-game-title",a)),ze==="edit"&&Zo.append(Ee("Edit payoffs")),!ze&&!s&&Zo.append(Ee(py())),!ze&&v.mode==="figure"&&!za()&&!Pt()){const c=sr("depthCue","Depth cue",nl,(u,l)=>{Ir(u,l),gr(),yn()});c.classList.add("ga-depth"),Zo.append(c)}vs.classList.toggle("ga-sym",e==="simplex")}function gt(){ws.replaceChildren(),Ks.replaceChildren(),Jn();const e=v.mode==="figure",n=v.mode==="experiment";vs.setAttribute("aria-label",ze||hy()+" settings"),Jy();const t=ze==="export"?["Plot","Data","Movie"]:ze||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];Ks.hidden=!t.length;const r=ze==="export"?v.exportTab:Ma();for(const s of t){const i=s==="Analysis"?"Data":s,a=()=>ze==="export"?ar("exportTab",s):Dt(s);Ks.append(fn(Fe(i,a,""),r===s))}const o=ze?{games:$y,edit:Hc,new:Hc,export:qy}[ze]:{Game:Ny,Animation:Gy,Dynamics:jy,Points:Ty,Analysis:Ay,Layout:Fy,Labels:Cy,Style:Zy,Arrows:Ly}[r];Oo?By():o()}function Zr(e){pn=pn===e?"":e,Ia()}const Vy=(e,n)=>le(_l(e+n),12);function li(e,n){let t=v[e];const r=(c,u=!1)=>{c!==v[e]&&(v[e]=c,hf(),gr(u),yn())},o=_y(n+" in degrees",v[e],"number",r,0,360);o.dataset.angle=e,o.inputMode="decimal";const s=J("span","ga-angle-error","Use 0° to 360°.");be(s,"role","alert"),s.hidden=!0,o.onfocus=()=>{t=v[e],o.select()},o.oninput=()=>{s.hidden=o.validity.valid,o.validity.valid&&r(o.valueAsNumber)},o.onchange=()=>{o.validity.valid&&r(o.valueAsNumber)},o.onblur=()=>{o.validity.valid||(o.value=String(t),r(t)),s.hidden=!0};const i=(c,u)=>{c.preventDefault(),r(Vy(v[e],u*(c.shiftKey?10:1)))};o.onkeydown=c=>{if(o.validity.valid&&(c.key==="ArrowUp"||c.key==="ArrowDown"))return i(c,c.key==="ArrowUp"?1:-1);if(!(c.key!=="Enter"&&c.key!=="Escape")){if(c.preventDefault(),c.stopPropagation(),c.key==="Escape")o.value=String(t),r(t);else if(!o.validity.valid){s.hidden=!1;return}o.blur()}};const a=Sy(e,n,0,360,"any",c=>{a.value=String(Math.round(c)),Vt(a),r(a.valueAsNumber,a.matches(":active"))});return a.onchange=a.onpointerup=a.onpointercancel=a.onblur=Oa,a.onkeydown=c=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[c.key];u&&i(c,u)},Le("ga-setting",Se(J("span","ga-label",n),J("label","ga-degrees",o,"°")),s,a)}function Ia(){const e=pn==="camera";ft.hidden=!pn;for(const t of["layers","camera"])be(un(t),"aria-expanded",pn===t);if(ft.replaceChildren(),!pn)return;if(ft.classList.toggle("ga-camera",e),ft.append(Se(Oe(e?"Projection":"Layers"),Fe("",()=>Zr(pn),"gs-action gs-plain","close","Close"))),e){ft.append(Ee(Mt[tn()][1]),li("theta","θ · Tilt angle"),li("phi","φ · Azimuthal angle"),li("roll","ψ · Roll angle"),Py("scale","Zoom",.6,1.4,.05,"×"),Ci("signpost","Show signpost")),ft.append(Fe("Reset view",()=>{Object.assign(v,na(tn())),yt()},"ga-soft","rewind"));return}const n=Pt()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","field","start","tracker"],["ne","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=Le("gs-layers");for(const o of t){const s=_t(o),[,i]=_o[o],a=fn(Fe(Pt()&&o==="trace"?"Strategies":Fr(o),()=>Ea(o),""),s),c=J("span","gs-sign");o==="ne"||o==="rest"?c.append(rf(o)):(c.style.color=o==="grid"&&v.styles.grid.ink==="mesh"?"var(--quiet)":_a(o),c.append(Gt(i))),a.prepend(c),a.append(Gt(s?"eye":"off")),a.dataset.layer=o,r.append(a)}ft.append(r)}}function mr(){return ze==="export"&&v.exportTab==="Movie"}function Eo(){const e=un("play");e.replaceChildren(Gt(Un?"pause":"play")),Xe(e,Un?"Pause trajectory":"Play trajectory");const n=un("speed");n.textContent=v.speed+"×",Xe(n,"Playback speed, "+v.speed+"×"),fn(un("loop"),v.loop);const t=Qe('[data-var="time"]');t.max=String(zt()),t.step=Ve()?"1":".01",Qe(".gs-end").textContent=String(zt()),Qe(".gs-time i").textContent=Ve()?"n":"t";for(const r of[e,un("rewind"),t,un("speed"),un("loop")])r.disabled=!X.active}function It(){const e=Ve()?Math.round(v.time):v.time,n=Qe('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),Vt(n),Qe('[data-read="time"]').textContent=Ve()?String(e):e.toFixed(2),de?.playMarker(),ze==="export"&&v.exportTab==="Data"&&v.data==="Experiment"&&!Un&&!gn){const r=ws.querySelector("textarea");r&&(r.value=Xo(v,X))}(Cr()||oo||Lt||dt)&&lf();const t=Qe(".ga-live");if(!t.hidden){const r=dy(X);t.replaceChildren(...wn().map((o,s)=>Si(J("span"),(v.axes[s]||o)+" = "+r[s].toFixed(v.precision))))}}function Wn(){Ve()&&(v.time=Math.round(v.time)),Un=!1,ao=0,co&&cancelAnimationFrame(co),co=0,Eo()}function ff(e){if(!Un)return;const n=ao?Math.min(.1,(e-ao)/1e3):0;ao=e;const t=mr()?zt()/v.seconds:v.speed*(Ve()?6:1);v.time+=n*t,v.time>=zt()&&(v.loop?v.time%=zt():(v.time=zt(),Wn(),yn(),mr()&&gt())),It(),Un&&(co=requestAnimationFrame(ff))}function pf(){X.active&&(Un?Wn():(v.time>=zt()&&(v.time=0),Un=!0,ao=0,co=requestAnimationFrame(ff)),Eo(),It(),yn())}function gr(e=!1){const n=X.active;Fi(),n!==X.active&&(X.active?Eo():Wn()),Ri.style.setProperty("--trace",_a("trace"));const t=mr()||Cr()&&!cr();Qe(".gs-main").classList.toggle("ga-paper-grid",t),ur.style.setProperty("--ratio",String(v.width/v.height)),ur.classList.toggle("ga-flat",v.background==="Ivory"),ur.classList.toggle("ga-transparent",v.background==="Transparent");const r=Qe(".ga-warning");r.textContent=yy(v,X,mr()),X.timedOut&&r.append(" ",Ye("Run anyway",()=>{Fi(!0),yt()},void 0,"Run without a time limit. The tab may be unresponsive until the calculation finishes.")),r.hidden=!r.textContent,Qe(".ga-live").hidden=!v.live||!X.active,Pa(e),It()}function yt(e=!0){v.time=Ze(v.time,0,zt()),Ve()&&(v.time=Math.round(v.time)),za()||Pt()?(un("camera").hidden=!0,pn==="camera"&&(pn="")):un("camera").hidden=!1,Ri.classList.toggle("is-focus",at);const n=ze==="export"?"export":v.mode;for(const t of["explore","experiment","figure","export"])fn(un(t),n===t);for(const t of["phase","history"])fn(un(t),v.view===t);fn(un("grid"),_t("grid")),fn(un("focus"),at),un("focus").replaceChildren(Gt(at?"contract":"focus")),Xe(un("focus"),at?"Show inspector":"Focus on plot"),un("focus").dataset.tooltip=un("focus").getAttribute("aria-label"),Fi(),X.active||Wn(),gt(),Ia(),Eo(),gr(),e&&yn()}const Ky={save:cf,load:()=>rs.click(),explore:()=>Dt(v.explore),experiment:()=>Dt("Animation"),figure:()=>Dt(v.figure),export:()=>{ze!=="export"&&(v.exportTab="Plot"),Ut("export")},phase:()=>{pn="",ar("view","phase")},history:()=>{pn="",ar("view","history")},layers:()=>Zr("layers"),camera:()=>Zr("camera"),grid:()=>Ea("grid"),focus:()=>{at=!at,pn="",yt()},play:pf,rewind:()=>{Fs(),It(),mr()&&gt(),yn()},loop:()=>ar("loop",!v.loop),speed:()=>{const e=[.25,.5,1,2,4,8];ar("speed",e[(e.indexOf(v.speed)+1)%e.length])}};for(const[e,n]of Object.entries(Ky)){const t=un(e);t.classList.add("cursor-interaction"),t.onclick=n}const Qc=Qe('[data-var="time"]');Qc.oninput=()=>{Wn(),v.time=Qc.valueAsNumber,It(),mr()&&gt(),yn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(pn){const n=pn;Zr(n),un(n).focus()}else at?(at=!1,yt()):ze&&Ut(ze)});zf.addEventListener("pointerdown",e=>{pn&&e.target instanceof Element&&!ft.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(pn="",Ia())});function $a(e){if(e.currentTarget===En||de?.cameraFrame)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(ve.getScreenCTM().inverse());return[n.x,n.y]}function df([e,n,t]){v.theta=le(e,3)%360,v.phi=le(n,3)%360,v.roll=le(t,3)%360,gr(!!gn?.rotate),hf()}function mf(e){if(!gn||!de||gn.id!==e.pointerId||gn.source!==e.currentTarget)return;const[n,t]=$a(e);if(Pt())v.time=Ze((n-de.left)/de.span)*zt(),Ve()&&(v.time=Math.round(v.time)),It();else if(de.triangle){const r=ht(tn()).safe(de.fromTriangle(n,t));Yc(r)}else de.planar?Yc([le(Ze((n-de.left)/de.span),3),le(Ze(1-(t-de.yt)/de.rise),3)]):df(gn.rotate(n-gn.x,t-gn.y))}ve.addEventListener("pointerdown",e=>{if(e.button!==0||!de||gn)return;const[n,t]=$a(e);de.planar&&(n<de.left-6||n>de.left+de.span+6||t<de.yt-6||t>de.yt+de.rise+6)||de.triangle&&de.fromTriangle(n,t).some(r=>r<-.03)||(ve.setPointerCapture(e.pointerId),e.preventDefault(),Wn(),gn={x:n,y:t,id:e.pointerId,source:ve,rotate:de.cameraFrame&&jg(de.cameraFrame,de.zoom)},de.planar&&mf(e))});let Zi=!1;function hf(){if(pn==="camera")for(const e of["theta","phi","roll"]){const n=ft.querySelector('[data-key="'+e+'"]'),t=ft.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(v[e]),Vt(n)),t&&t.valueAsNumber!==v[e]&&(t.value=String(v[e]))}}En.addEventListener("pointerdown",e=>{if(e.button!==0||!e.isPrimary||gn||!de?.cameraFrame)return;const[n,t]=$a(e),r=fa(de.cameraFrame.cam,.9);Zi=!1,En.setPointerCapture(e.pointerId),e.preventDefault(),Wn(),gn={x:n,y:t,source:En,id:e.pointerId,rotate:(o,s)=>(Math.hypot(o,s)>2&&(Zi=!0),r(o,s))}});En.onclick=e=>{(!e.detail||!Zi)&&Zr("camera")};En.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!n||!de?.cameraFrame)return;e.preventDefault();const t=fa(de.cameraFrame.cam,e.shiftKey?10:1);df(t(n[0],n[1])),yn()};for(const e of[ve,En]){e.addEventListener("pointermove",n=>{n instanceof PointerEvent&&mf(n)});for(const n of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(n,t=>{!(t instanceof PointerEvent)||!gn||gn.id!==t.pointerId||gn.source!==e||(gn=null,Oa(),ze==="export"&&(gt(),Cr()&&lf()),yn())})}Ri.style.setProperty("--accent",Qu);try{await Mf()}catch{xo(new Error("Could not load Gentium. The plot is using a fallback font."))}yt(!1);let eu=0;new ResizeObserver(()=>{cancelAnimationFrame(eu),eu=requestAnimationFrame(()=>{const{width:e,height:n}=ve.getBoundingClientRect();e===de?.W&&n===de.H||(Pa(),It())})}).observe(ur);
