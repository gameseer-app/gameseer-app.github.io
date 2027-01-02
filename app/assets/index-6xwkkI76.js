import{s as Me,n as cp,a as vt,c as ke,r as we,g as da,b as up,d as ye,x as fn,e as K,f as Ne,h as $n,i as Pe,$ as cn,j as an,k as ls,l as qe,m as Ot,p as Tc,o as lp,q as pn,t as Ie,u as Vn,v as rr,w as Re,y as Wt,z as Oe,A as ie,B as Ae,C as xr,D as sn,E as wn,F as it,G as gi,H as hn,I as ma,J as fp,K as gt,L as pp,M as Sr,N as Rs,O as bi,P as Uu,Q as dp,R as mp,S as hp,T as gp,U as ns}from"./figures-C9BzLKoq.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function Zi(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function Ac(e,n="|"){return e.map(t=>Ku(t)).join(n)}function Ri(e,n){return typeof n=="bigint"?n.toString():n}class bp{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function Ls(e){return new bp(e)}function yp(e){return e==null}function ha(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function vp(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function cr(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function ga(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function At(e){return ga(e._zod.def)??e._zod.def.shape}function Gu(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return cr(this,n,r),r},enumerable:!0,configurable:!0})}function Bu(e,n,t){n in e?cr(e,n,t):e[n]=t}function Nr(e,n,t,r){const o=At(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?Gu(e,s,()=>{const c=n._zod.def.shape[s];return r?r(c,s):c}):Bu(e,s,r?r(i.value,s):i.value))}}function wp(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?Gu(e,t,()=>n[t]):Bu(e,t,r.value))}}function Dn(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function kp(e){return JSON.stringify(e)}function xp(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const Ju="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function Oo(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const _p=Ls(()=>{if(dt.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function Eo(e){if(Oo(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(Oo(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Vu(e){return Eo(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const Mp=new Set(["string","number","symbol"]);function Kr(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ur(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function re(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function Ku(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function zp(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const Wu={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},Sp={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function Pp(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return Nr(s,e,Ds(e,n)),ur(e,Dn(t,{shape:s,checks:[]}))}function Ds(e,n){const t=At(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function Op(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(Ds(e,n)),i={};return Nr(i,e,Reflect.ownKeys(At(e)).filter(c=>!s.has(c))),ur(e,Dn(t,{shape:i,checks:[]}))}function Ep(e,n){if(!Eo(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=At(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return ur(e,Dn(e._zod.def,{shape:Hu(e,n)}))}function Hu(e,n){const t={};return Nr(t,e,Reflect.ownKeys(At(e))),wp(t,n),t}function Np(e,n){if(!Eo(n))throw new Error("Invalid input to safeExtend: expected a plain object");return ur(e,Dn(e._zod.def,{shape:Hu(e,n)}))}function Ip(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};Nr(t,e,Reflect.ownKeys(At(e))),Nr(t,n,Reflect.ownKeys(At(n)));const r=Dn(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return ur(e,r)}function Fc(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const c=t?new Set(Ds(n,t)):void 0,a={};return Nr(a,n,Reflect.ownKeys(At(n)),e&&((u,l)=>c&&!c.has(l)?u:new e({type:"optional",innerType:u}))),ur(n,Dn(n._zod.def,{shape:a,checks:[]}))}function $p(e,n,t){const r=t?new Set(Ds(n,t)):void 0,o={};return Nr(o,n,Reflect.ownKeys(At(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),ur(n,Dn(n._zod.def,{shape:o}))}function ct(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function jp(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function qs(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function po(e){return typeof e=="string"?e:e?.message}function Cc(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function Li(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function ro(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:po(e.inst?._zod.def?.error?.(e))??po(s?.(e))??po(n?.error?.(e))??po(t.customError?.(e))??po(t.localeError?.(e))??"Invalid input",c={};for(const a of Object.keys(e))a==="inst"||a==="schema"||a==="continue"||a==="input"||a==="__proto__"||(c[a]=e[a]);return c.path??(c.path=[]),c.message=i,n?.reportInput&&(c.input=e.input),c}const Tp=/[\uD800-\uDBFF]/;function ba(e){const n=e.length;if(!Tp.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function ya(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function Ap(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function No(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function Fp(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):Cp(e,t,r.value)}}function or(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function Yu(e,n,t){return or(e,n,t,!1)}function Xu(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return or(this,t,r(this))},set(o){or(this,t,o)}})}return n}function Cp(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:or(this,n,t.bind(this))},set(r){or(this,n,r)}})}function Zp(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let yi,Bt=!1;const Rp={configurable:!0,get(){Bt=!0}};function De(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&yi!==e._zod){yi=void 0;return}yi=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,Rp);const o=Bt;Bt=!1;try{const s=t(this);return Bt?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),Bt=Bt||o,s}catch(s){throw delete this[n],Bt=Bt||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function Lp(e,n,t,r){const o=Zp(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const Dp="~constantCatch";function qp(e){const n=()=>e;return n[Dp]=!0,n}var Zc;const vi={value:void 0,enumerable:!1};let Rc="captureStackTrace"in Error?Error:null;function Up(e){const n=Rc;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return Rc=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function L(e,n,t,r){const o={};function s(f){this.def=f,this.constr=p,this.traits=new Set}s.prototype=o;const i=t,c=i&&new WeakSet;function a(f,m){if(f._zod){if(f._zod.traits.has(e))return}else{vi.value=new s(m);try{Object.defineProperty(f,"_zod",vi)}finally{vi.value=void 0}}if(f._zod.traits.add(e),n(f,m),c){const g=Object.getPrototypeOf(f),y=f._zod.constr.prototype;let h=g;for(;h&&h!==y;)h=Object.getPrototypeOf(h);const b=h??g;c.has(b)||(c.add(b),Fp(b,i))}const d=p.prototype;for(const g in d)Object.prototype.hasOwnProperty.call(d,g)&&(g in f||(f[g]=d[g].bind(f)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function p(f){const m=r?.Parent?Up(l):this;a(m,f);const d=m._zod.deferred;if(d){for(const y of d)y();m._zod.deferred=void 0}const g=globalThis.__zod_globalConfig?.postProcessor;return g&&g(m),m}return Object.defineProperty(p,"init",{value:a}),Object.defineProperty(p,Symbol.hasInstance,{value:f=>r?.Parent&&f instanceof r.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(p,"name",{value:e}),p}class Pr extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class Qu extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(Zc=globalThis).__zod_globalConfig??(Zc.__zod_globalConfig={});const dt=globalThis.__zod_globalConfig;function lr(e){return e&&Object.assign(dt,e),dt}function Gp(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,Ri,2)),e.message}function Bp(e){this._zod.message=e}const Jp={get:Gp,set:Bp,enumerable:!0,configurable:!0},wi={value:void 0,enumerable:!1},Lc=new WeakSet([Object.prototype,Error.prototype]),Vp=(e,n)=>{e.name="$ZodError",wi.value=n,Object.defineProperty(e,"issues",wi),wi.value=void 0,Object.defineProperty(e,"message",Jp);const t=Object.getPrototypeOf(e);Lc.has(t)||(Lc.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},Kp=L("$ZodError",Vp);function Wp(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function Hp(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?Wp(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function Yp(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(c=>r({issues:c},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const c=[...s,...i.path];if(c.length===0)t._errors.push(n(i));else{let a=t,u=0;for(;u<c.length;){const l=c[u],p=u===c.length-1;if(l==="_errors"){p&&a._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(a,l)||Object.defineProperty(a,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const f=a[l];p&&f._errors.push(n(i)),a=f,u++}}}};return r(e),t}function Us(e,n){return{callee:n?.callee??e,Err:n?.Err}}const va=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},c=t._zod.run({value:r,issues:[]},i);if(c instanceof Promise)throw new Pr;if(c.issues.length){const a=new(s?.Err??e)(c.issues.map(u=>ro(u,i,lr())));throw Ju(a,s?.callee??n),a}return c.value};return n},wa=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let c=t._zod.run({value:r,issues:[]},i);if(c instanceof Promise&&(c=await c),c.issues.length){const a=new(s?.Err??e)(c.issues.map(u=>ro(u,i,lr())));throw Ju(a,s?.callee??n),a}return c.value};return n},ka=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new Pr;return s.issues.length?el(e,s.issues,o):{success:!0,data:s.value}};function el(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>ro(o,t,lr()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const xa=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?el(e,s.issues,o):{success:!0,data:s.value}},Xp=Symbol.for("zod.compile.invalid"),Qp=Symbol.for("zod.compile.fallback"),ed=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==Xp)return!0;if(r.definite===!0&&t===void 0)return!1}return nd(e,n,t)});function nd(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[Qp]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new Pr;return s.issues.length===0}const td=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},rd=e=>{const n=va(e),t=(r,o,s,i)=>{const c=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,c,Us(t,i))};return t},od=e=>{const n=va(e),t=(r,o,s,i)=>n(r,o,s,Us(t,i));return t},sd=e=>{const n=wa(e),t=async(r,o,s,i)=>{const c=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,c,Us(t,i))};return t},id=e=>{const n=wa(e),t=async(r,o,s,i)=>await n(r,o,s,Us(t,i));return t},ad=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return ka(e)(n,t,o)},cd=e=>(n,t,r)=>ka(e)(n,t,r),ud=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return xa(e)(n,t,o)},ld=e=>async(n,t,r)=>xa(e)(n,t,r),fd=/^[cC][0-9a-z]{6,}$/,pd=/^[0-9a-z]+$/,dd=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,md=/^[0-9a-vA-V]{20}$/,hd=/^[A-Za-z0-9]{27}$/,gd=/^[a-zA-Z0-9_-]{21}$/;function bd(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const yd=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,vd=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,Dc=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,wd=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,kd="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function xd(){return new RegExp(kd,"u")}const _d=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Md=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,zd=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Sd=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Pd=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Od=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Ed=/^https?$/,Nd=/^\+[1-9]\d{6,14}$/,nl="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function Id(e){return new RegExp(`^${e}$`)}const $d=Id(nl);function Di(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function jd(e){return new RegExp(`^${Di(e)}$`)}function Td(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${Di({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${Di({precision:e.precision})}`:t;return new RegExp(`^${nl}T(?:${r})$`)}const Ad=/^[\s\S]{0,}$/,Fd=/^-?\d+(?:\.\d+)?$/,Cd=/^(?:true|false)$/i,Zd=/^[^A-Z]*$/,Rd=/^[^a-z]*$/,jn=L("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),_a=e=>{const n=e.value;return!yp(n)&&n.length!==void 0},xs={number:"number",bigint:"bigint",object:"date"},tl=L("$ZodCheckLessThan",(e,n)=>{jn.init(e,n);const t=xs[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:xs[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),rl=L("$ZodCheckGreaterThan",(e,n)=>{jn.init(e,n);const t=xs[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:xs[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Ld=L("$ZodCheckMultipleOf",(e,n)=>{jn.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):vp(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),Dd=L("$ZodCheckNumberFormat",(e,n)=>{jn.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=Wu[n.format];e._zod.check=i=>{const c=i.value;if(t){if(!Number.isInteger(c)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:c,inst:e});return}if(!Number.isSafeInteger(c)){c>0?i.issues.push({input:c,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:c,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}c<o&&i.issues.push({origin:"number",input:c,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),c>s&&i.issues.push({origin:"number",input:c,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),qd=L("$ZodCheckMaxLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=_a),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?ba(o):s)<=n.maximum)return;const c=ya(o);r.issues.push({origin:c,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Ud=L("$ZodCheckMinLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=_a),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?ba(o):s)>=n.minimum)return;const c=ya(o);r.issues.push({origin:c,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Gd=L("$ZodCheckLengthEquals",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=_a),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?ba(o):s;if(i===n.length)return;const c=ya(o),a=i>n.length;r.issues.push({origin:c,...a?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),Gs=L("$ZodCheckStringFormat",(e,n)=>{var t,r;jn.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),Bd=L("$ZodCheckRegex",(e,n)=>{Gs.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),Jd=L("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=Zd),Gs.init(e,n)}),Vd=L("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=Rd),Gs.init(e,n)}),Kd=L("$ZodCheckIncludes",(e,n)=>{jn.init(e,n);const t=Kr(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),Wd=L("$ZodCheckStartsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`^${Kr(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),Hd=L("$ZodCheckEndsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`.*${Kr(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),Yd=L("$ZodCheckOverwrite",(e,n)=>{jn.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class Xd{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const Qd={major:4,minor:6,patch:7},Ye=L("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=Qd;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(c,a,u)=>{if(c.memo)return c;let l=ct(c),p;for(const f of a){if(f._zod.def.when){if(jp(c)||!f._zod.def.when(c))continue}else if(l)continue;const m=c.issues.length,d=f._zod.check(c);if(d instanceof Promise&&u?.async===!1)throw new Pr;if(p||d instanceof Promise)p=(p??Promise.resolve()).then(async()=>{await d,c.issues.length!==m&&(Li(c.issues,m,e),l||(l=ct(c,m)))});else{if(c.issues.length===m)continue;Li(c.issues,m,e),l||(l=ct(c,m))}}return p?p.then(()=>c):c},i=(c,a,u)=>{if(ct(c))return c.aborted=!0,c;const l=s(a,o,u);if(l instanceof Promise){if(u.async===!1)throw new Pr;return l.then(p=>e._zod.parse(p,u))}return e._zod.parse(l,u)};e._zod.run=(c,a)=>{if(a.skipChecks)return e._zod.parse(c,a);if(a.direction==="backward"){const l=e._zod.parse({value:c.value,issues:[]},{...a,skipChecks:!0});return l instanceof Promise?l.then(p=>i(p,c,a)):i(l,c,a)}const u=e._zod.parse(c,a);if(u instanceof Promise){if(a.async===!1)throw new Pr;return u.then(l=>s(l,o,a))}return s(u,o,a)}}},{get"~standard"(){return Yu(this,"~standard",sl(this))},set"~standard"(e){or(this,"~standard",e)}}),ol=(e,n)=>e.issues.length?{issues:e.issues.map(t=>ro(t,n,lr()))}:{value:e.value};async function em(e,n){const t={async:!0};return ol(await e._zod.run({value:n,issues:[]},t),t)}function sl(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return ol(r,t)}catch{}return em(e,n)},vendor:"zod",version:1}}const Ma=L("$ZodString",(e,n)=>{Ye.init(e,n),e._zod.pattern=n.pattern??Ad,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),Xe=L("$ZodStringFormat",(e,n)=>{Gs.init(e,n),Ma.init(e,n)}),nm=L("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=vd),Xe.init(e,n)}),tm=L("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=Dc(r))}else n.pattern??(n.pattern=Dc());Xe.init(e,n)}),rm=L("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=wd),Xe.init(e,n)}),il=1,_s=2;function al(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function om(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?al(e)||_s:sm(e,n)}function sm(e,n){if(!n.normalize&&n.protocol?.source===Ed.source&&!/^https?:\/\//i.test(e))return il;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??_s}return new URL(e)}catch{return _s}}const im=/[\t\n\r]/g;function qc(e){return e.replace(im,"")}function am(e,n){return n.lastIndex=0,n.test(e.hostname)}function cm(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const um=L("$ZodURL",(e,n)=>{Xe.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=om(r,n);if(o===il){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===_s){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=qc(r);return}n.hostname&&!am(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!cm(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:qc(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),lm=L("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=xd()),Xe.init(e,n)}),fm=L("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?gd:bd(n.length)),Xe.init(e,n)}),pm=L("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=fd),Xe.init(e,n)}),dm=L("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=pd),Xe.init(e,n)}),mm=L("$ZodULID",(e,n)=>{n.pattern??(n.pattern=dd),Xe.init(e,n)}),hm=L("$ZodXID",(e,n)=>{n.pattern??(n.pattern=md),Xe.init(e,n)}),gm=L("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=hd),Xe.init(e,n)}),bm=L("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=Td(n)),Xe.init(e,n)}),ym=L("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=$d),Xe.init(e,n)}),vm=L("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=jd(n)),Xe.init(e,n)}),wm=L("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=yd),Xe.init(e,n)}),km=L("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=_d),Xe.init(e,n)}),xm=/^[0-9a-fA-F:.]+$/;function cl(e){return xm.test(e)?al(`http://[${e}]`):!1}const _m=L("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=Md),Xe.init(e,n),e._zod.check=t=>{cl(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),Mm=L("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=zd),Xe.init(e,n)});function zm(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:cl(t)}const Sm=L("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=Sd),Xe.init(e,n),e._zod.check=t=>{zm(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function ul(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const ll=/^[0-9a-zA-Z+/]*={0,2}$/,Pm=L("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=ll),Xe.init(e,n),e._zod.check=t=>{ul(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),za=/^[A-Za-z0-9_-]*$/;function Om(e){if(!za.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return ul(t)}const Em=L("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=za),Xe.init(e,n),e._zod.check=t=>{Om(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),Nm=L("$ZodE164",(e,n)=>{n.pattern??(n.pattern=Nd),Xe.init(e,n)});function Im(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const $m=L("$ZodJWT",(e,n)=>{Xe.init(e,n),e._zod.check=t=>{Im(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),fl=L("$ZodNumber",(e,n)=>{Ye.init(e,n),e._zod.pattern=Fd,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),jm=L("$ZodNumberFormat",(e,n)=>{Dd.init(e,n),fl.init(e,n)}),Tm=L("$ZodBoolean",(e,n)=>{Ye.init(e,n),e._zod.pattern=Cd,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),Am=L("$ZodUnknown",(e,n)=>{Ye.init(e,n),e._zod.parse=t=>t}),Fm=L("$ZodNever",(e,n)=>{Ye.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function Cm(e,n){const t=Cc(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const c=n(s.value);if(c>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[a,u]of Cc(e._zod.def.checks))if(c>a&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,Li(s.issues,l,e),s}}return o(s,i)}}const Zm=e=>Array.isArray(e)?e.length:-1;function Uc(e,n,t){e.issues.length&&n.issues.push(...qs(t,e.issues)),n.value[t]=e.value}const Rm=L("$ZodArray",(e,n)=>{Ye.init(e,n);const t=dt.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],c=o?.abortEarly;for(let a=0;a<s.length;a++){const u=s[a],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(p=>Uc(p,r,a)));else if(Uc(l,r,a),c&&l.issues.length!==0&&ct(l))break}return i.length?Promise.all(i).then(()=>r):r},Cm(e,Zm)});function Ms(e,n,t,r,o,s){const i=t in r,c=s==="optional";if(!(!i&&c&&o==="optional")){if(e.issues.length){if(o!==void 0&&c&&!i)return;n.issues.push(...qs(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!c)&&(n.value[t]=void 0):n.value[t]=e.value}}const Lm=[];function pl(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:Lm,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=zp(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function dl(e,n,t,r,o,s,i){const c=[],a=o.keySet,u=o.catchall._zod,l=u.def.type,p=u.optin,f=u.optout;let m=0;for(const d in n){if(i&&t.issues.length!==m){if(ct(t,m))break;m=t.issues.length}if(a.has(d))continue;if(d==="__proto__"){l==="never"&&c.push(d);continue}if(l==="never"){c.push(d);continue}const g=u.run({value:n[d],issues:[]},r);g instanceof Promise?e.push(g.then(y=>Ms(y,t,d,n,p,f))):Ms(g,t,d,n,p,f)}return c.length&&t.issues.push({code:"unrecognized_keys",keys:c,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const Dm=L("$ZodObject",(e,n)=>{Ye.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=Ls(()=>pl(n));De(e,"propValues",u=>{const l=u.def.shape,p={};for(const f in l){const m=l[f]._zod;if(m.values){Object.prototype.hasOwnProperty.call(p,f)||cr(p,f,new Set);for(const d of m.values)p[f].add(d);m.optin!==void 0&&p[f].add(void 0)}}return p});const s=Oo,i=n.catchall;let c;const a=dt.memoizer;a?.attach(e),e._zod.parse=(u,l)=>{c??(c=o.value);const p=u.value;if(!s(p))return u.issues.push({expected:"object",code:"invalid_type",input:p,inst:e}),u;u.value=a?a.alloc(e,u,{},l):{};const f=[],m=c.shape,d=l?.abortEarly;let g=u.issues.length;for(const y of c.allKeys){if(d&&u.issues.length!==g){if(ct(u,g))break;g=u.issues.length}if(y==="__proto__")continue;const h=m[y],b=h._zod.optin,v=h._zod.optout,x=h._zod.run({value:p[y],issues:[]},l);x instanceof Promise?f.push(x.then(_=>Ms(_,u,y,p,b,v))):Ms(x,u,y,p,b,v)}return i?dl(f,p,u,l,o.value,e,d===!0):f.length?Promise.all(f).then(()=>u):u}}),qm=L("$ZodObjectJIT",(e,n)=>{Dm.init(e,n);const t=e._zod.parse,r=Ls(()=>pl(n)),o=dt.memoizer,s=m=>{const d=r.value,g=d.symbolKeys,y=new Xd(["payload","ctx"],{shape:m,inst:e,memo:o,syms:g}),h=_=>`shape[${_}]._zod.run({ value: input[${_}], issues: [] }, ctx)`,b=(_,w)=>`
          let ${_}_ab = false;
          for (let i = 0; i < ${_}.issues.length; i++) {
            const iss = ${_}.issues[i];
            iss.path = iss.path ? [${w}, ...iss.path] : [${w}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${_}_ab = true;
          }
          if (${_}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;y.write("const input = payload.value;");const v=Object.create(null);let x=0;for(const _ of d.allKeys)v[_]=`key_${x++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const _ of d.allKeys){if(_==="__proto__")continue;const w=v[_],k=typeof _=="symbol"?`syms[${g.indexOf(_)}]`:kp(_),z=`${k} in input`,S=m[_],E=S?._zod?.optin,P=E!==void 0,N=S?._zod?.optout==="optional";if(y.write(`const ${w} = ${h(k)};`),P&&N){const $=E==="optional"?`${w}_present`:`${w}.value !== undefined || ${w}_present`;y.write(`
        const ${w}_present = ${z};
        if (!${w}.issues.length || ${w}_present) {
          if (${w}.issues.length) {${b(w,k)}
          }

          if (${$}) {
            newResult[${k}] = ${w}.value;
          }
        }

      `)}else P?(y.write(`
        if (${w}.issues.length) {${b(w,k)}
        }
      `),E==="defaulted"?y.write(`newResult[${k}] = ${w}.value;`):y.write(`
        if (${w}.value !== undefined || ${z}) {
          newResult[${k}] = ${w}.value;
        }
      `)):y.write(`
        const ${w}_present = ${z};
        if (${w}.issues.length) {${b(w,k)}
        }
        if (!${w}_present && !${w}.issues.length) {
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

        if (${w}_present) {
          newResult[${k}] = ${w}.value;
        }

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const c=Oo,a=!dt.jitless,l=a&&_p.value,p=n.catchall;let f;e._zod.parse=(m,d)=>{f??(f=r.value);const g=m.value;return c(g)?a&&l&&d?.async===!1&&d.jitless!==!0?(i||(i=s(n.shape)),m=i(m,d),p?dl([],g,m,d,f,e,d?.abortEarly===!0):m):t(m,d):(m.issues.push({expected:"object",code:"invalid_type",input:g,inst:e}),m)}});function Gc(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!ct(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>ro(i,r,lr())))}),n)}const ml=L("$ZodUnion",(e,n)=>{Ye.init(e,n),De(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),De(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),De(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),De(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>ha(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const c of n.options){const a=c._zod.run({value:r.value,issues:[]},o);if(a instanceof Promise)i.push(a),s=!0;else{if(a.issues.length===0)return a;i.push(a)}}return s?Promise.all(i).then(c=>Gc(c,r,e,o)):Gc(i,r,e,o)}});function Um(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const Gm=L("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,ml.init(e,n);const t=e._zod.parse;De(e,"propValues",o=>{const s={};let i=0;for(const c of o.def.options){const a=c._zod.propValues;if(!a||Object.keys(a).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(c)}"`);a[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(a)){Object.prototype.hasOwnProperty.call(s,u)||cr(s,u,new Set);for(const p of l)s[u].add(p)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=ga(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=Ls(()=>Um(n));e._zod.parse=(o,s)=>{const i=o.value;if(!Oo(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const c=i?.[n.discriminator],a=r.value.get(c);return a&&(c!==void 0||s.direction!=="backward")?a._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),Bm=L("$ZodIntersection",(e,n)=>{Ye.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([a,u])=>Bc(t,a,u)):Bc(t,s,i)}});function qi(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(Eo(e)&&Eo(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=qi(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=qi(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function Bc(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let p;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),p=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const f=String(u.path[0]);s.has(f)||s.set(f,u),p=[f]}else return!1;for(const f of p)r.has(f)||r.set(f,{}),r.get(f)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const c=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(c.length){const u=o?c.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of c)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const a=qi(n.value,t.value);if(!a.valid){if(ct(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(a.mergeErrorPath)}`)}return e.value=a.data,e}const Jm=L("$ZodTuple",(e,n)=>{Ye.init(e,n);const t=n.items,r=dt.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const c=[],a=Jc(t,"optin"),u=Jc(t,"optout");if(!n.rest){if(i.length<a)return o.issues.push({code:"too_small",minimum:a,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),p=n.rest?s?.abortEarly:void 0;let f=!1;for(let m=0;m<t.length;m++){const d=t[m]._zod.run({value:i[m],issues:[]},s);d instanceof Promise?c.push(d.then(g=>{l[m]=g})):(l[m]=d,p&&!f&&d.issues.length&&(f=ct(d)))}if(n.rest&&!f){let m=t.length-1;const d=i.slice(t.length);let g=o.issues.length;for(const y of d){if(p&&o.issues.length!==g){if(ct(o,g))break;g=o.issues.length}m++;const h=n.rest._zod.run({value:y,issues:[]},s);h instanceof Promise?c.push(h.then(b=>Vc(b,o,m))):Vc(h,o,m)}}return c.length?Promise.all(c).then(()=>Kc(l,o,t,i,u)):Kc(l,o,t,i,u)}});function Jc(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function Vc(e,n,t){e.issues.length&&n.issues.push(...qs(t,e.issues)),n.value[t]=e.value}function Kc(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],c=s<r.length;if(!c&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!c&&s>=o){n.value.length=s;break}n.issues.push(...qs(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const Vm=L("$ZodEnum",(e,n)=>{Ye.init(e,n);const t=Zi(n.entries),r=new Set(t);e._zod.values=r,De(e,"pattern",o=>{const s=Zi(o.def.entries).filter(i=>Mp.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>Kr(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),Km=L("$ZodLiteral",(e,n)=>{Ye.init(e,n);const t=new Set(n.values);e._zod.values=t,De(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?Kr(s):s?Kr(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),Wm=L("$ZodTransform",(e,n)=>{Ye.init(e,n),e._zod.optin="optional",dt.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Qu(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new Pr;return t.value=o,t}});function Wc(e,n){return e.value=n.issues.length?void 0:n.value,e}const hl=L("$ZodOptional",(e,n)=>{Ye.init(e,n),De(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",De(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),De(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${ha(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Wc(t,s)):Wc(t,o)}return n.innerType._zod.run(t,r)}}),Hm=L("$ZodExactOptional",(e,n)=>{hl.init(e,n),De(e,"values",t=>t.def.innerType._zod.values),De(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),Ym=L("$ZodNullable",(e,n)=>{Ye.init(e,n),De(e,"optin",t=>t.def.innerType._zod.optin),De(e,"optout",t=>t.def.innerType._zod.optout),De(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${ha(r.source)}|null)$`):void 0}),De(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),Xm=L("$ZodDefault",(e,n)=>{Ye.init(e,n),e._zod.optin="defaulted",De(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Hc(s,n)):Hc(o,n)}});function Hc(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const Qm=L("$ZodPrefault",(e,n)=>{Ye.init(e,n),e._zod.optin="defaulted",De(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),eh=L("$ZodNonOptional",(e,n)=>{Ye.init(e,n),De(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Yc(s,e)):Yc(o,e)}});function Yc(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function Xc(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>ro(o,r,lr()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const nh=L("$ZodCatch",(e,n)=>{Ye.init(e,n),De(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),De(e,"optout",t=>t.def.innerType._zod.optout),De(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Xc(t,s,n,r)):Xc(t,o,n,r)}}),th=L("$ZodPipe",(e,n)=>{Ye.init(e,n),De(e,"values",t=>t.def.in._zod.values),De(e,"optin",t=>t.def.in._zod.optin),De(e,"optout",t=>t.def.out._zod.optout),De(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>ts(i,n.in,r)):ts(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>ts(s,n.out,r)):ts(o,n.out,r)}});function ts(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const rh=L("$ZodReadonly",(e,n)=>{Ye.init(e,n),De(e,"propValues",t=>t.def.innerType._zod.propValues),De(e,"values",t=>t.def.innerType._zod.values),De(e,"optin",t=>t.def.innerType?._zod?.optin),De(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(Qc):Qc(o)}});function Qc(e){return e.memo||(e.value=Object.freeze(e.value)),e}const oh=L("$ZodCustom",(e,n)=>{jn.init(e,n),Ye.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>eu(s,t,r,e));eu(o,t,r,e)}});function eu(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(No(o))}}class sh extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const Ui="~memo",nu=[];function gl(e){return e!==null&&typeof e=="object"}function ki(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const bl=new WeakMap,bo=0,fs=1,_o=2;function ps(e,n,t){const r=bl.get(e);if(r!==void 0)return r?_o:bo;if(n.has(e))return _o;n.add(e);let o=bo;const s=l=>{if(o!==_o&&l?._zod){const p=ps(l,n);p>o&&(o=p)}},i=(l,p)=>{let f=bo;for(const m of Reflect.ownKeys(l)){const d=Object.getOwnPropertyDescriptor(l,m);if(!d.enumerable)continue;const g=d.get?fs:d.value?._zod?ps(d.value,n):bo;g>f&&(f=g)}return f},c=l=>{l>o&&(o=l)},a=e._zod.def;switch(a.type){case"object":{const l=ga(a);c(l?i(l):fs),s(a.catchall);break}case"array":s(a.element);break;case"tuple":for(const l of a.items)s(l);s(a.rest);break;case"record":case"map":s(a.keyType),s(a.valueType);break;case"set":s(a.valueType);break;case"union":for(const l of a.options)s(l);break;case"intersection":s(a.left),s(a.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(a.innerType);break;case"pipe":s(a.in),s(a.out);break;case"function":s(a.input),s(a.output);break;case"lazy":{const l=a._cachedInner??void 0;c(l?ps(l,n):fs);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in a){const p=Object.getOwnPropertyDescriptor(a,l);if(!p||p.get)continue;const f=p.value;if(!(!f||typeof f!="object")){if(f._zod)s(f);else if(Array.isArray(f))for(const m of f)s(m)}}}return n.delete(e),ih(e,o)}function ih(e,n){return n!==fs&&bl.set(e,n===_o),n}function ah(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let rs;const os=[],ch={alloc(e,n,t){const r=rs;if(!r)return t;rs=void 0;const o={value:t,issues:null};return r.set(n.value,o),os.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&lh(s,o.value))throw new sh;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,c=(a,u)=>{if(t===void 0){const h=ps(e,new Set);if(h===bo)return e._zod.parse=i,e._zod.run===c&&(e._zod.run=i),i(a,u);h===_o||r?t=!0:r=!0}const l=a.value;if(!gl(l))return i(a,u);let p=u[Ui];p||(p={buckets:new WeakMap,backEdges:void 0},u[Ui]=p);let f;o===u?f=s:(f=ah(p,e),o=u,s=f);const m=f.get(l);if(m)return a.value=m.value,m.issues?m.issues.length&&a.issues.push(...ki(m.issues)):(a.memo=!0,p.backEdges??(p.backEdges=new WeakSet),p.backEdges.add(m.value)),a;rs=f;const d=os.length,g=i(a,u);rs=void 0;const y=os.length>d?os.pop():void 0;return g instanceof Promise?g.then(h=>(y&&(y.issues=h.issues.length?ki(h.issues):nu),h)):(y&&(y.issues=g.issues.length?ki(g.issues):nu),g)};e._zod.parse=c,e._zod.run===i&&(e._zod.run=c)})}};function uh(){return ch}function lh(e,n){const t=e[Ui]?.backEdges;return t!==void 0&&gl(n)&&t.has(n)}const fh=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),c=Ap(s.input),a=o(c,s.input);return`Invalid input: expected ${i}, received ${a}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Ku(s.values[0])}`:`Invalid option: expected one of ${Ac(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",c=n(s.origin);return c?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${c.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",c=n(s.origin);return c?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${c.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${Ac(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(c=>`'${c}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function ph(){return{localeError:fh()}}var tu;class dh{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function mh(){return new dh}(tu=globalThis).__zod_globalRegistry??(tu.__zod_globalRegistry=mh());const yo=globalThis.__zod_globalRegistry;function yl(e){return e.checks&&(e.checks=[...e.checks]),e}function hh(e,n){return new e(yl({type:"string",...re(n)}))}function gh(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...re(n)})}function bh(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...re(n)})}function yh(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...re(n)})}function vh(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...re(n)})}function wh(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...re(n)})}function kh(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...re(n)})}function xh(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...re(n)})}function _h(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...re(n)})}function Mh(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...re(n)})}function zh(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...re(n)})}function Sh(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...re(n)})}function Ph(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...re(n)})}function Oh(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...re(n)})}function Eh(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...re(n)})}function Nh(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...re(n)})}function Ih(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...re(n)})}function $h(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...re(n)})}function jh(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...re(n)})}function Th(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...re(n)})}function Ah(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...re(n)})}function Fh(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...re(n)})}function Ch(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...re(n)})}function Zh(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...re(n)})}function Rh(e,n){return new e({type:"string",format:"date",check:"string_format",...re(n)})}function Lh(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...re(n)})}function Dh(e,n){return new e({type:"string",format:"duration",check:"string_format",...re(n)})}function qh(e,n){return new e(yl({type:"number",checks:[],...re(n)}))}function Uh(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...re(n)})}function Gh(e,n){return new e({type:"boolean",...re(n)})}function Bh(e){return new e({type:"unknown"})}function Jh(e,n){return new e({type:"never",...re(n)})}function ru(e,n){return new tl({check:"less_than",...re(n),value:e,inclusive:!1})}function xi(e,n){return new tl({check:"less_than",...re(n),value:e,inclusive:!0})}function ou(e,n){return new rl({check:"greater_than",...re(n),value:e,inclusive:!1})}function _i(e,n){return new rl({check:"greater_than",...re(n),value:e,inclusive:!0})}function su(e,n){return new Ld({check:"multiple_of",...re(n),value:e})}function vl(e,n){return new qd({check:"max_length",...re(n),maximum:e})}function zs(e,n){return new Ud({check:"min_length",...re(n),minimum:e})}function wl(e,n){return new Gd({check:"length_equals",...re(n),length:e})}function Vh(e,n){return new Bd({check:"string_format",format:"regex",...re(n),pattern:e})}function Kh(e){return new Jd({check:"string_format",format:"lowercase",...re(e)})}function Wh(e){return new Vd({check:"string_format",format:"uppercase",...re(e)})}function Hh(e,n){return new Kd({check:"string_format",format:"includes",...re(n),includes:e})}function Yh(e,n){return new Wd({check:"string_format",format:"starts_with",...re(n),prefix:e})}function Xh(e,n){return new Hd({check:"string_format",format:"ends_with",...re(n),suffix:e})}function oo(e){return new Yd({check:"overwrite",tx:e})}function Qh(e){return oo(n=>n.normalize(e))}function e0(){return oo(e=>e.trim())}function n0(){return oo(e=>e.toLowerCase())}function t0(){return oo(e=>e.toUpperCase())}function r0(){return oo(e=>xp(e))}function o0(e,n,t){return new e({type:"array",element:n,...re(t)})}function s0(e,n,t){return new e({type:"custom",check:"custom",fn:n,...re(t)})}function i0(e,n){const t=a0(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(No(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(No(s))}},e(r.value,r)),n);return t}function a0(e,n){const t=new jn({check:"custom",...re(n)});return t._zod.check=e,t}function Mo(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&cr(e,r,t[r]);return e}function kl(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??yo,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function sr(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function yn(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const c=e._zod.toJSONSchema?.();if(c)i.schema=c;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const f=i.schema,m=n.processors[o.type];if(!m)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);m(e,n,f,l)}const p=e._zod.parent;p&&(i.ref||(i.ref=p),yn(p,n,l),n.seen.get(p).isParent=!0)}const a=n.metadataRegistry.get(e);return a&&Mo(i.schema,a),n.io==="input"&&On(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function iu(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function xl(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const c=e.metadataRegistry.get(i[0])?.id;if(c){const a=r.get(c);if(a&&a!==i[0])throw new Error(`Duplicate schema id "${c}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(c,i[0])}}const o=i=>{const c=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const p=e.external.registry.get(i[0])?.id,f=e.external.uri??(d=>d);if(p)return{ref:f(p)};const m=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=m,{defId:m,ref:`${f("__shared")}#/${c}/${iu(m)}`}}const a="#",u=`${a}/${c}/`;if(i[1]===t&&!i[1].schema.id)return{ref:a};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+iu(l)}},s=i=>{if(i[1].schema.$ref)return;const c=i[1],{ref:a,defId:u}=o(i);c.def={...c.schema},u&&(c.defId=u);const l=c.schema;for(const p in l)delete l[p];l.$ref=a};if(e.cycles==="throw")for(const i of e.seen.entries()){const c=i[1];if(c.cycle)throw new Error(`Cycle detected: #/${c.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const c=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(c.cycle){s(i);continue}c.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function _l(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;_l(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const Ml=new Set(["type","properties","required","additionalProperties"]),au=["oneOf","anyOf"];function cu(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function Gi(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!Ml.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const c=[];for(const u of n){const l=u.properties?.[i]??cu(u);l!=null&&(c.some(p=>JSON.stringify(p)===JSON.stringify(l))||c.push(l))}const a=c.length===1?c[0]:Gi(c)??{allOf:c};cr(t,i,a)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const c=cu(i);c&&!s.some(a=>JSON.stringify(a)===JSON.stringify(c))&&s.push(c)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function c0(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of Ml)if(o in e)return;const t=n.filter(o=>au.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=Gi(n);else{const o=t[0],s=au.find(a=>Array.isArray(o[a]));if(Object.keys(o).length!==1)return;const i=n.filter(a=>a!==o),c=o[s].map(a=>Gi([...i,a]));if(c.some(a=>!a))return;r={[s]:c}}r&&(delete e.allOf,Mo(e,r))}function zl(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=c=>{const a=e.seen.get(c);if(a.ref===null)return;const u=a.def??a.schema,l={...u},p=a.ref;if(a.ref=null,p){r(p);const m=e.seen.get(p),d=m.schema;if(d.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(d)):Mo(u,d),Mo(u,l),c._zod.parent===p)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(d.$ref&&m.def)for(const y in u)y==="$ref"||y==="allOf"||y in m.def&&JSON.stringify(u[y])===JSON.stringify(m.def[y])&&delete u[y]}const f=c._zod.parent;if(f&&f!==p){r(f);const m=e.seen.get(f);if(m?.schema.$ref&&(u.$ref=m.schema.$ref,m.def))for(const d in u)d==="$ref"||d==="allOf"||d in m.def&&JSON.stringify(u[d])===JSON.stringify(m.def[d])&&delete u[d]}e.override({zodSchema:c,jsonSchema:u,path:a.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const c of[...e.seen.entries()].reverse())r(c[0]);if(e.target!=="openapi-3.0")for(const c of e.seen.entries())_l(c[1].def??c[1].schema);for(const c of e.deferred)c();if(e.intersections.length){const c=new Map;for(const a of e.seen.values())for(const u of[a.schema,a.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const p=c.get(l);p?p.push(u):c.set(l,[u])}for(const a of e.intersections)for(const u of c.get(a)??[])c0(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const c=e.external.registry.get(n)?.id;if(!c)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(c)}Mo(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const c of e.seen.entries()){const a=c[1];a.def&&a.defId&&(a.def.id===a.defId&&delete a.def.id,cr(i,a.defId,a.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const c=JSON.parse(JSON.stringify(o));return Object.defineProperty(c,"~standard",{value:{...n["~standard"],jsonSchema:{input:Ss(n,"input",e.processors),output:Ss(n,"output",e.processors)}},enumerable:!1,writable:!1}),c}catch{throw new Error("Error converting schema to JSON.")}}function On(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return On(r.element,t);if(r.type==="set")return On(r.valueType,t);if(r.type==="lazy")return On(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return On(r.innerType,t);if(r.type==="intersection")return On(r.left,t)||On(r.right,t);if(r.type==="record"||r.type==="map")return On(r.keyType,t)||On(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:On(r.in,t)||On(r.out,t);if(r.type==="object"){for(const o in r.shape)if(On(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(On(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(On(o,t))return!0;return!!(r.rest&&On(r.rest,t))}return!1}const u0=(e,n={})=>t=>{const r=kl({...t,processors:n});return yn(e,r),xl(r,e),zl(r,e)},Ss=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=kl({...o??{},target:s,io:n,processors:t});return yn(e,i),xl(i,e),zl(i,e)},Wr=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},Hr=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},uu=(e,n)=>{Wr(e,"minimum",n),Hr(e,"maximum",n)},Sl=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},Pl=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},Ol=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},El=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},lu=(e,n)=>Wr(e,"minimum",n.minimum),fu=(e,n)=>Hr(e,"maximum",n.maximum),pu=e=>(n,t)=>{El(n,t.format);const[r,o]=e[t.format];Wr(n,"minimum",r),Hr(n,"maximum",o)},l0={greater_than:(e,n)=>Wr(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>Hr(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>Sl(e,n.value),number_format:pu(Wu),bigint_format:pu(Sp),min_length:lu,max_length:fu,length_equals:(e,n)=>uu(e,n.length),min_size:lu,max_size:fu,size_equals:(e,n)=>uu(e,n.size),string_format:(e,n)=>{El(e,n.format),n.pattern&&Pl(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>Ol(e,n.mime)};function ut(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)l0[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&Wr(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&Wr(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&Hr(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&Hr(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&Sl(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&Ol(n,o.mime);for(const s of o.patterns??[])Pl(n,s);return n}const f0={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},p0=new Map([[ll,Pd],[za,Od]]),d0=e=>p0.get(e)??e,m0=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:c,patterns:a,contentEncoding:u,laxFormat:l}=ut(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),c&&(o.format=f0[c]??c,o.format===""&&delete o.format,(c==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),a&&a.size>0){const p=[...a].map(d0);p.length===1?o.pattern=p[0].source:p.length>1&&(o.allOf=[...p.map(f=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:f.source}))])}},h0=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:c,exclusiveMaximum:a,exclusiveMinimum:u,isInt:l}=ut(e);o.type=l?"integer":"number";const p=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),f=typeof a=="number"&&a<=(i??Number.POSITIVE_INFINITY),m=n.target==="draft-04"||n.target==="openapi-3.0";if(p?m?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),f?m?(o.maximum=a,o.exclusiveMaximum=!0):o.exclusiveMaximum=a:typeof i=="number"&&(o.maximum=i),c){const d=new Set;for(const h of c)Number.isFinite(h)&&h!==0?d.add(Math.abs(h)):sr(e,n,o,r,`A multipleOf divisor of ${h} cannot be represented in JSON Schema`);const[g,...y]=d;g!==void 0&&(o.multipleOf=g),y.length&&(o.allOf=[...o.allOf??[],...y.map(h=>({multipleOf:h}))])}},g0=(e,n,t,r)=>{t.type="boolean"},b0=(e,n,t,r)=>{t.not={}},y0=(e,n,t,r)=>{},v0=(e,n,t,r)=>{const o=e._zod.def,s=Zi(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},w0=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(sr(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(sr(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},k0=(e,n,t,r)=>{sr(e,n,t,r,"Custom types cannot be represented in JSON Schema")},x0=(e,n,t,r)=>{sr(e,n,t,r,"Transforms cannot be represented in JSON Schema")},_0=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:c}=ut(e);typeof i=="number"&&(o.minItems=i),typeof c=="number"&&(o.maxItems=c),o.type="array",o.items=yn(s.element,n,{...r,path:[...r.path,"items"]})};function Ps(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?Ps(n.out):n.type==="catch"?Ps(n.innerType):e._zod.optin}const M0=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&sr(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)cr(o.properties,u,yn(i[u],n,{...r,path:[...r.path,"properties",u]}));const a=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?Ps(l)===void 0:l._zod.optout===void 0)&&a.push(u)}a.length>0&&(o.required=a),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=yn(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},z0=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((c,a)=>yn(c,n,{...r,path:[...r.path,s?"oneOf":"anyOf",a]}));s?t.oneOf=i:t.anyOf=i},S0=(e,n,t,r)=>{const o=e._zod.def,s=yn(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=yn(o.right,n,{...r,path:[...r.path,"allOf",1]}),c=u=>"allOf"in u&&Object.keys(u).length===1,a=[...c(s)?s.allOf:[s],...c(i)?i.allOf:[i]];t.allOf=a,n.intersections.push(a)},P0=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",c=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",a=s.items.map((g,y)=>yn(g,n,{...r,path:[...r.path,i,y]})),u=s.rest?yn(s.rest,n,{...r,path:[...r.path,c,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const g=s.items[l-1];if(!(n.io==="input"?Ps(g)!==void 0:g._zod.optout==="optional"))break;l--}const p=s.items.length,f=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=a,f?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):n.target==="openapi-3.0"?(o.items={anyOf:a},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),f&&(o.maxItems=p)):(o.items=a,f?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),f&&(o.maxItems=p));const{minimum:m,maximum:d}=ut(e);typeof m=="number"&&(o.minItems=m),typeof d=="number"&&(o.maxItems=d)},O0=(e,n,t,r)=>{const o=e._zod.def,s=yn(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},E0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},Sa=Symbol();function Nl(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(c,a)=>typeof a!="bigint"?a:(s=!0,null));return s?(sr(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),Sa):JSON.parse(i)}const N0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=Nl(o.defaultValue,e,n,t,r);i!==Sa&&(t.default=i)},I0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=Nl(o.defaultValue,e,n,t,r);i!==Sa&&(t._prefault=i)},$0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{sr(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},j0=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;yn(i,n,r);const c=n.seen.get(e);c.ref=i},T0=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},Il=(e,n,t,r)=>{const o=e._zod.def;yn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},du=new WeakSet([Object.prototype,Error.prototype]);function ss(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const A0=(e,n)=>{Kp.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);du.has(t)||(du.add(t),ss(t,"format",r=>o=>Yp(r,o)),ss(t,"flatten",r=>o=>Hp(r,o)),ss(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,Ri,2)}),ss(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,Ri,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Wn=L("ZodError",A0,void 0,{Parent:Error}),F0=va(Wn),C0=wa(Wn),Z0=ka(Wn),R0=xa(Wn),L0=rd(Wn),D0=od(Wn),q0=sd(Wn),U0=id(Wn),G0=ad(Wn),B0=cd(Wn),J0=ud(Wn),V0=ld(Wn);function K0(){dt.localeError||lr(ph())}function Bs(){dt.memoizer||lr({memoizer:uh()})}const en=L("ZodType",(e,n)=>(K0(),Ye.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(Dn(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return ur(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(Kg(e,n))},superRefine(e,n){return this.check(Wg(e,n))},overwrite(e){return this.check(oo(e))},optional(){return hu(this)},exactOptional(){return Ag(this)},nullable(){return gu(this)},nullish(){return hu(gu(this))},nonoptional(e){return Dg(this,e)},array(){return Io(this)},or(e){return Sg([this,e])},and(e){return Ng(this,e)},transform(e){return bu(this,Tg(e))},default(e){return Zg(this,e)},prefault(e){return Lg(this,e)},catch(e){return Ug(this,e)},pipe(e){return bu(this,e)},readonly(){return Jg(this)},describe(e){const n=this.clone();return yo.add(n,{description:e}),n},meta(...e){if(e.length===0)return yo.get(this);const n=this.clone();return yo.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return Yu(this,"~standard",{...sl(this),jsonSchema:{input:Ss(this,"input"),output:Ss(this,"output")}})},set"~standard"(e){or(this,"~standard",e)},parse:function e(n,t){return F0(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await C0(this,n,t,{callee:e})},safeParse(e,n){return Z0(this,e,n)},async safeParseAsync(e,n){return R0(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){or(this,"spa",e)},validate(e,n){return ed(this,e,n)},validateAsync(e,n){return td(this,e,n)},encode:function e(n,t){return L0(this,n,t,{callee:e})},decode:function e(n,t){return D0(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await q0(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await U0(this,n,t,{callee:e})},safeEncode(e,n){return G0(this,e,n)},safeDecode(e,n){return B0(this,e,n)},async safeEncodeAsync(e,n){return J0(this,e,n)},async safeDecodeAsync(e,n){return V0(this,e,n)},toJSONSchema(e){return u0(this,{})(e)},get description(){return yo.get(this)?.description},get _def(){return this._zod.def}}),$l=L("_ZodString",(e,n)=>{Ma.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>m0(e,t,r)},Xu({format:e=>ut(e).format??null,minLength:e=>ut(e).minimum??null,maxLength:e=>ut(e).maximum??null},{regex(...e){return this.check(Vh(...e))},includes(...e){return this.check(Hh(...e))},startsWith(...e){return this.check(Yh(...e))},endsWith(...e){return this.check(Xh(...e))},min(...e){return this.check(zs(...e))},max(...e){return this.check(vl(...e))},length(...e){return this.check(wl(...e))},nonempty(...e){return this.check(zs(1,...e))},lowercase(e){return this.check(Kh(e))},uppercase(e){return this.check(Wh(e))},trim(){return this.check(e0())},normalize(...e){return this.check(Qh(...e))},toLowerCase(){return this.check(n0())},toUpperCase(){return this.check(t0())},slugify(){return this.check(r0())}})),W0=L("ZodString",(e,n)=>{Ma.init(e,n),$l.init(e,n)},{email(e){return this.check(gh(eg,e))},url(e){return this.check(xh(tg,e))},jwt(e){return this.check(Ch(bg,e))},emoji(e){return this.check(_h(rg,e))},guid(e){return this.check(bh(ng,e))},uuid(e){return this.check(yh(is,e))},uuidv4(e){return this.check(vh(is,e))},uuidv6(e){return this.check(wh(is,e))},uuidv7(e){return this.check(kh(is,e))},nanoid(e){return this.check(Mh(og,e))},cuid(e){return this.check(zh(sg,e))},cuid2(e){return this.check(Sh(ig,e))},ulid(e){return this.check(Ph(ag,e))},base64(e){return this.check(Th(mg,e))},base64url(e){return this.check(Ah(hg,e))},xid(e){return this.check(Oh(cg,e))},ksuid(e){return this.check(Eh(ug,e))},ipv4(e){return this.check(Nh(lg,e))},ipv6(e){return this.check(Ih(fg,e))},cidrv4(e){return this.check($h(pg,e))},cidrv6(e){return this.check(jh(dg,e))},e164(e){return this.check(Fh(gg,e))},datetime(e){return this.check(Zh(H0,e))},date(e){return this.check(Rh(Y0,e))},time(e){return this.check(Lh(X0,e))},duration(e){return this.check(Dh(Q0,e))}});function jl(e){return hh(W0,e)}const nn=L("ZodStringFormat",(e,n)=>{Xe.init(e,n),$l.init(e,n)}),H0=L("ZodISODateTime",(e,n)=>{bm.init(e,n),nn.init(e,n)}),Y0=L("ZodISODate",(e,n)=>{ym.init(e,n),nn.init(e,n)}),X0=L("ZodISOTime",(e,n)=>{vm.init(e,n),nn.init(e,n)}),Q0=L("ZodISODuration",(e,n)=>{wm.init(e,n),nn.init(e,n)}),eg=L("ZodEmail",(e,n)=>{rm.init(e,n),nn.init(e,n)}),ng=L("ZodGUID",(e,n)=>{nm.init(e,n),nn.init(e,n)}),is=L("ZodUUID",(e,n)=>{tm.init(e,n),nn.init(e,n)}),tg=L("ZodURL",(e,n)=>{um.init(e,n),nn.init(e,n)}),rg=L("ZodEmoji",(e,n)=>{lm.init(e,n),nn.init(e,n)}),og=L("ZodNanoID",(e,n)=>{fm.init(e,n),nn.init(e,n)}),sg=L("ZodCUID",(e,n)=>{pm.init(e,n),nn.init(e,n)}),ig=L("ZodCUID2",(e,n)=>{dm.init(e,n),nn.init(e,n)}),ag=L("ZodULID",(e,n)=>{mm.init(e,n),nn.init(e,n)}),cg=L("ZodXID",(e,n)=>{hm.init(e,n),nn.init(e,n)}),ug=L("ZodKSUID",(e,n)=>{gm.init(e,n),nn.init(e,n)}),lg=L("ZodIPv4",(e,n)=>{km.init(e,n),nn.init(e,n)}),fg=L("ZodIPv6",(e,n)=>{_m.init(e,n),nn.init(e,n)}),pg=L("ZodCIDRv4",(e,n)=>{Mm.init(e,n),nn.init(e,n)}),dg=L("ZodCIDRv6",(e,n)=>{Sm.init(e,n),nn.init(e,n)}),mg=L("ZodBase64",(e,n)=>{Pm.init(e,n),nn.init(e,n)}),hg=L("ZodBase64URL",(e,n)=>{Em.init(e,n),nn.init(e,n)}),gg=L("ZodE164",(e,n)=>{Nm.init(e,n),nn.init(e,n)}),bg=L("ZodJWT",(e,n)=>{$m.init(e,n),nn.init(e,n)}),Tl=L("ZodNumber",(e,n)=>{fl.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>h0(e,t,r,o),e.isFinite=!0},Xu({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=ut(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=ut(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=ut(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>ut(e).format??null},{gt(e,n){return this.check(ou(e,n))},gte(e,n){return this.check(_i(e,n))},min(e,n){return this.check(_i(e,n))},lt(e,n){return this.check(ru(e,n))},lte(e,n){return this.check(xi(e,n))},max(e,n){return this.check(xi(e,n))},int(e){return this.check(Bi(e))},safe(e){return this.check(Bi(e))},positive(e){return this.check(ou(0,e))},nonnegative(e){return this.check(_i(0,e))},negative(e){return this.check(ru(0,e))},nonpositive(e){return this.check(xi(0,e))},multipleOf(e,n){return this.check(su(e,n))},step(e,n){return this.check(su(e,n))},finite(){return this}}));function yg(e){return qh(Tl,e)}const vg=L("ZodNumberFormat",(e,n)=>{jm.init(e,n),Tl.init(e,n)});function Bi(e){return Uh(vg,e)}const wg=L("ZodBoolean",(e,n)=>{Tm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>g0(e,t,r)});function kg(e){return Gh(wg,e)}const xg=L("ZodUnknown",(e,n)=>{Am.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>y0()});function mu(){return Bh(xg)}const _g=L("ZodNever",(e,n)=>{Fm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>b0(e,t,r)});function Al(e){return Jh(_g,e)}const Mg=L("ZodArray",(e,n)=>{Bs(),Rm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>_0(e,t,r,o),e.element=n.element},{min(e,n){return this.check(zs(e,n))},nonempty(e){return this.check(zs(1,e))},max(e,n){return this.check(vl(e,n))},length(e,n){return this.check(wl(e,n))},unwrap(){return this.element}});function Io(e,n){return o0(Mg,e,n)}const Fl=L("ZodObject",(e,n)=>{Bs(),qm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>M0(e,t,r,o),Lp(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return ln(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Dn(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Dn(this._zod.def,{catchall:mu()}))},loose(){return this.clone(Dn(this._zod.def,{catchall:mu()}))},strict(){return this.clone(Dn(this._zod.def,{catchall:Al()}))},strip(){return this.clone(Dn(this._zod.def,{catchall:void 0}))},extend(e){return Ep(this,e)},safeExtend(e){return Np(this,e)},merge(e){return Ip(this,e)},pick(e){return Pp(this,e)},omit(e){return Op(this,e)},partial(...e){return Fc(Pa,this,e[0])},exactPartial(...e){return Fc(Zl,this,e[0],"exactPartial")},required(...e){return $p(Rl,this,e[0])}});function zg(e,n){const t={type:"object",shape:e??{},...re(n)};return new Fl(t)}function Mn(e,n){return new Fl({type:"object",shape:e,catchall:Al(),...re(n)})}const Cl=L("ZodUnion",(e,n)=>{ml.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>z0(e,t,r,o),e.options=n.options});function Sg(e,n){return new Cl({type:"union",options:e,...re(n)})}const Pg=L("ZodDiscriminatedUnion",(e,n)=>{Cl.init(e,n),Gm.init(e,n)});function Og(e,n,t){return new Pg({type:"union",options:n,discriminator:e,...re(t)})}const Eg=L("ZodIntersection",(e,n)=>{Bm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>S0(e,t,r,o)});function Ng(e,n){return new Eg({type:"intersection",left:e,right:n})}const Ig=L("ZodTuple",(e,n)=>{Bs(),Jm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>P0(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new Pa({type:"optional",innerType:n}))})}});function Dt(e,n,t){const r=n instanceof Ye,o=r?t:n,s=r?n:null;return new Ig({type:"tuple",items:e,rest:s,...re(o)})}const Ji=L("ZodEnum",(e,n)=>{Vm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(r,o,s)=>v0(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new Ji({...n,checks:[],...re(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new Ji({...n,checks:[],...re(o),entries:s})}});function ln(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new Ji({type:"enum",entries:t,...re(n)})}const $g=L("ZodLiteral",(e,n)=>{Km.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>w0(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function zn(e,n){return new $g({type:"literal",values:Array.isArray(e)?e:[e],...re(n)})}const jg=L("ZodTransform",(e,n)=>{Bs(),Wm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>x0(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new Qu(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(No(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(No(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function Tg(e){return new jg({type:"transform",transform:e})}const Pa=L("ZodOptional",(e,n)=>{hl.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Il(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function hu(e){return new Pa({type:"optional",innerType:e})}const Zl=L("ZodExactOptional",(e,n)=>{Hm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Il(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Ag(e){return new Zl({type:"optional",innerType:e})}const Fg=L("ZodNullable",(e,n)=>{Ym.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>O0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function gu(e){return new Fg({type:"nullable",innerType:e})}const Cg=L("ZodDefault",(e,n)=>{Xm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>N0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function Zg(e,n){return new Cg({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():Vu(n)}})}const Rg=L("ZodPrefault",(e,n)=>{Qm.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>I0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Lg(e,n){return new Rg({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():Vu(n)}})}const Rl=L("ZodNonOptional",(e,n)=>{eh.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>E0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Dg(e,n){return new Rl({type:"nonoptional",innerType:e,...re(n)})}const qg=L("ZodCatch",(e,n)=>{nh.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>$0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function Ug(e,n){return new qg({type:"catch",innerType:e,catchValue:typeof n=="function"?n:qp(n)})}const Gg=L("ZodPipe",(e,n)=>{th.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>j0(e,t,r,o),e.in=n.in,e.out=n.out});function bu(e,n){return new Gg({type:"pipe",in:e,out:n})}const Bg=L("ZodReadonly",(e,n)=>{rh.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>T0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Jg(e){return new Bg({type:"readonly",innerType:e})}const Vg=L("ZodCustom",(e,n)=>{oh.init(e,n),en.init(e,n),e._zod.processJSONSchema=(t,r,o)=>k0(e,t,r,o)});function Kg(e,n={}){return s0(Vg,e,n)}function Wg(e,n){return i0(e,n)}const $t={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},at={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.385,.605,.341],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:Me(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:Mi("Rock–Paper–Scissors",1),good:Mi("Good RPS",.5),bad:Mi("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},Vi=e=>e==="costlySignaling"?60:20;function Mi(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const Ll={rep:"Replicator",projection:"Projection",ftrl:"Follow the Regularized Leader (FTRL)",br:"Best-Response",logit:"Logit",bnn:"Brown–von Neumann–Nash (BNN)",smith:"Smith",entropy:"Regularized replicator",imit:"Imitative logit"},Oa={entropic:"Entropic",euclidean:"Euclidean",tsallis:"Tsallis-1/2",barrier:"Log-barrier",custom:"Custom"},Ea={...Ll,may:"Maynard Smith"},Os={ftrl:"Hedge (Exponential weights)",prox:"Entropic Mirror-Prox",pg:"Projected Gradient"},Ki={square:[[0,1,3,2]],simplex:[[0,1,2]],prism:[[0,2,4],[1,3,5],[2,3,5,4],[0,1,5,4],[0,1,3,2]],cube:[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]]};function pt(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>$t[e][2],i=()=>r()?1:e==="cube"?3:2,c=()=>r()?3:t()?6:2**i();function a(h){return h.length===s().length&&h.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||h[0]+h[1]<=1+1e-12)&&(!r()||Math.abs(vt(h)-1)<=1e-12)}function u(h){return h.every(b=>b>0&&b<1)&&(!t()||h[0]+h[1]<.9999999)}function l(h){return r()?[h]:t()?[h>>1,h%2]:Me(i()).map(b=>h>>i()-1-b&1)}function p(h){const b=l(h);return r()?Me(3).map(v=>+(h===v)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const f=h=>[1-h,h],m=h=>r()?[h]:t()?[[h[0],h[1],Math.max(0,1-h[0]-h[1])],f(h[2])]:h.map(f),d=h=>r()?h[0]:t()?[h[0][0],h[0][1],h[1][1]]:h.map(b=>b[1]);function g(h){if(r()){const v=cp(h);return vt(v)>0?v:[1/3,1/3,1/3]}const b=h.map(v=>ke(v));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(h,b,v=0){const x=h*(r()?3:2)+b;return i()===3?2*x+v:x}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:c,actions:l,vertex:p,probs:m,flatten:d,validPoint:a,interior:u,safe:g,payoffIndex:y}}const Dl={weight:e=>e*Math.sqrt(e),maxRate:1},ql={weight:e=>e*e,maxRate:1},Na="z log(z) + 0.5 z^2",zi="Use a sum of terms such as z log(z), −log(z), −sqrt(z) or 0.5 z^2.";function Ia(e){if(e.length>80)return"Use at most 80 characters for θ(z).";if(!e||/[^\x20-\x7e−²]/.test(e)||/[\d.] +[\d.]/.test(e))return zi;const n=e.replaceAll(" ","").replaceAll("−","-").replaceAll("²","^2"),t=n.match(/[+-]?[^+-]+/g);if(!t||t.join("")!==n)return zi;let r=0,o=0,s=0;const i=[];for(const c of t){const[,a,u,l]=/^([+-]?)(\d+(?:\.\d*)?|\.\d+)?(.*)$/.exec(c),p=(a==="-"?-1:1)*Number(u??1);if(Math.abs(p)>1e4)return"Use coefficients of magnitude at most 10,000.";const f=u&&l.startsWith("*")?l.slice(1):l;if(!(!l&&u||f==="z"))if(/^z\*?log(?:\(z\)|z)$/.test(f))r+=p;else if(f==="log(z)"||f==="logz")o-=p;else if(f==="z^2/2"){if(p<0)return"Each power term must be convex on (0, 1].";i.push({exponent:1,curvature:p})}else{const m=/^z\^(\d+(?:\.\d*)?|\.\d+)$/.exec(f),d=f==="sqrt(z)"||f==="z^(1/2)"?.5:Number(m?.[1]);if(!(d>0&&d<=2))return zi;const g=p*d*(d-1);if(g<0)return"Each power term must be convex on (0, 1].";d<1&&(s+=g),g&&i.push({exponent:d-1,curvature:g})}}return r<0||o<0?"Use positive multiples of z log(z) and −log(z).":(s+=r+o,s?s<.01?"Increase the steep terms to keep z θ″(z) at least 0.01.":{maxRate:1/s,weight(c){if(c===0)return 0;let a=r+o/c;for(const{exponent:u,curvature:l}of i)a+=l*c**u;return c/a}}:"Custom kernels must be steep at zero. For a quadratic, choose Euclidean.")}const Ul="#155ed0",Hg={field:"#aaaaaa",sink:"#00845f",rest:Ul},Wi={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},Uo={trace:["Highlighted orbit","orbit","purple",1.5,100],orbits:["Other orbits","wave","nbBlue",.75,100],tracker:["Playback marker","play","purple",5.5,100],start:["Initial points","target","nbBlue",3,95],field:["Vector field","vector","custom",1,100],ne:["Nash equilibria","marker","nbRed",3.5,100],sink:["Sink equilibria","marker","custom",6,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",14,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",14,100]},$a=()=>Object.fromEntries(Object.entries(Uo).map(([e,n])=>[e,{show:e!=="field"&&e!=="payoffLabels",ink:n[2],custom:Hg[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),$o={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},Gl={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},ja=e=>({theta:75,phi:e==="cube"?60:30,roll:0,scale:1}),Es=1,jo="hybrid-preview-1",Ta="matching-pennies-rk4-1",Bl="square-replicator-rk4-1",Aa="outside-option-rk4-1",Jl="prism-replicator-rk4-1",Vl="cube-replicator-rk4-1",Kl="simplex-replicator-rk4-1",Fa="regularized-replicator-rk4-1",Ca="imitative-logit-rk4-1",Za="logit-rk4-1",Js="smith-rk4-1",Vs="bnn-rk4-1",Ks="projection-rk4-1",Ws="best-response-events-1",Ns="maynard-smith-rk4-1",To="ftrl-euclidean-rk4-1",Is="ftrl-tsallis-half-rk4-1",Ra="ftrl-log-barrier-rk4-1",La="ftrl-steep-kernel-rk4-1",Da="ftrl-entropy-1",qa="mirror-prox-entropy-1",Hs="projected-gradient-1",Wl=[jo,Ta,Bl,Aa,Jl,Vl,Kl,Fa,Ca,Za,Js,Vs,Ks,Ws,Ns,To,Is,Ra,La,Da,qa,Hs],Ze=(e,n)=>yg().min(e).max(n),ot=(e,n)=>Bi().min(e).max(n),_n=kg(),Jt=jl().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),yr=e=>ln(Object.keys(e)),Yg=Ze(-999,999),qt=e=>Io(Yg).length(e),Hl=Jt.refine(e=>e.trim().length>0,"Missing game name"),as={preset:yr(at).optional(),name:Hl},Lr=zn(2),Si=zn(3),vo=Og("kind",[Mn({...as,kind:zn("square"),dimensions:Dt([Lr,Lr]),coordinates:zn("bottom,right"),payoffs:Dt([qt(4),qt(4)])}),Mn({...as,kind:zn("prism"),dimensions:Dt([Si,Lr]),coordinates:zn("top,middle,right"),payoffs:Dt([qt(6),qt(6)])}),Mn({...as,kind:zn("cube"),dimensions:Dt([Lr,Lr,Lr]),coordinates:zn("bottom,right,back"),payoffs:Dt([qt(8),qt(8),qt(8)]),adjT:Ze(-100,100).optional()}),Mn({...as,kind:zn("simplex"),dimensions:Dt([Si,Si]),coordinates:zn("top,middle,bottom"),payoffs:Dt([qt(9)])})]).superRefine((e,n)=>{e.preset&&at[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function Hi(e){const{name:n,shape:t,a:r}=at[e];return Yl(t,{preset:e,name:n,payoffs:r})}function Xg(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return Yl(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function Yl(e,n){switch(e){case"square":return vo.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return vo.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return vo.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return vo.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function Ao(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(at[e.preset].a)}function Qg(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0||e.flow==="ftrl"&&e.regularizer==="entropic")}function Ua(e,n){if(n.method==="steps"&&n.rule==="ftrl")return Da;if(n.method==="steps"&&n.rule==="prox")return qa;if(n.method==="steps"&&n.rule==="pg")return Hs;if(n.method==="flow"&&n.flow==="ftrl"){if(n.regularizer==="euclidean")return To;if(n.regularizer==="tsallis")return Is;if(n.regularizer==="barrier")return Ra;if(n.regularizer==="custom")return La}return n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?Ns:jo:n.method==="flow"&&n.flow==="bnn"?Vs:n.method==="flow"&&n.flow==="smith"?Js:n.method==="flow"&&n.flow==="projection"?Ks:n.method==="flow"&&n.flow==="br"?Ws:n.method==="flow"&&n.flow==="logit"?Za:n.method==="flow"&&n.flow==="imit"?Ca:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?Fa:Qg(n)?e.kind==="simplex"?Kl:e.kind==="cube"?Vl:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(at.outside.a)?Aa:Jl:e.preset==="pennies"&&!Ao(e)?Ta:Bl:jo}const yu=ot(1,9999),vu=Io(Ze(0,1)).min(2).max(3),Vt=Mn({show:_n,ink:yr(Wi),custom:jl().regex(/^#[0-9a-f]{6}$/i),alpha:ot(0,100),size:Ze(.25,5),dash:ln(["solid","dashed","dotted"]),marker:ln(["ring","disc","diamond","square"]),scheme:ln(["Flat","Ocean","Solar"])}),mo=Vt.extend({size:Ze(1,13)}),wu=Vt.extend({size:Ze(9,20)}),e1=Mn({trace:Vt.extend({initial:_n}),orbits:Vt,field:Vt,start:mo,tracker:mo,ne:mo,sink:mo.optional(),rest:mo,response:Vt.extend({size:Ze(5,26)}),weight:wu,border:Vt,grid:Vt,payoffLabels:wu}),Xl=1e3,bt=128,Ql={dynamics:Mn({method:ln(["flow","steps"]),flow:yr(Ea),regularizer:yr(Oa).optional(),kernel:Jt.optional(),lambda:Ze(0,100),temp:Ze(.01,100),horizon:Ze(.1,100),resolution:ot(50,Xl),rule:yr(Os),step:Ze(1e-4,2),iterations:ot(1,1e3),noise:Ze(0,10),randomSeed:yu}),initial:Mn({p:vu,group:ln(["single","sample","grid","interior","random","custom"]),dx:Ze(.025,1),dy:Ze(.025,1),dz:Ze(.025,1),ix:Ze(.025,.49),iy:Ze(.025,.49),number:ot(1,bt),seed:yu,starts:Io(vu).max(bt)}),analysis:Mn({orbits:_n,rest:_n,eqIndex:ot(0,100),precision:ot(2,6)}),view:Mn({view:ln(["phase","history"]),theta:Ze(0,360),phi:Ze(0,360),roll:Ze(0,360).optional(),scale:Ze(.6,1.4),signpost:_n,depthCue:yr(Gl)}),playback:Mn({time:Ze(0,1e3),speed:zn([.25,.5,1,2,4,8]),loop:_n,live:_n}),layout:Mn({preview:_n,format:yr($o),width:Ze(30,500),height:Ze(30,500),locked:_n,padding:ot(0,18),background:ln(["Paper","Ivory","Transparent"]),mono:_n,caption:_n}),text:Mn({points:Ze(8,20),labels:_n,axisLabels:_n.optional(),ticks:_n,heading:Jt,axes:Io(Jt).min(2).max(3),xtick:Ze(.05,1),ytick:Ze(.05,1),timeAxis:Jt,probAxis:Jt}),arrows:Mn({heads:ot(0,6),tip:Ze(3,18),position:Ze(.05,.95),stagger:_n,density:ot(5,23),length:Ze(4,32),normalize:_n,vectorTip:Ze(2,18),origin:ln(["grid","seeds"])}),output:Mn({outputLayout:ln(["view","paper"]),imageType:ln(["PNG","SVG"]),multiplier:zn([1,2,4]),file:Jt,filetype:ln(["PDF","SVG","PNG"]),dpi:zn([150,300,600,1200]),embed:_n,fps:zn([24,30,60]),seconds:ot(1,120),movie:ln(["H.264","ProRes 422"]),trail:ln(["Full orbit","Reveal over time"])})},n1=Mn({format:zn("GameSeer"),version:zn(Es),engine:ln(Wl),game:vo,...Ql,layers:e1}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:c,coords:a}=pt(n.kind),u=(f,m)=>i.addIssue({code:"custom",path:f,message:m}),l=a().length;if(t.flow==="ftrl"&&!t.regularizer&&u(["dynamics","regularizer"],"Choose a regularizer for continuous FTRL."),t.kernel!==void 0||t.regularizer==="custom"){const f=Ia(t.kernel??"");typeof f=="string"&&u(["dynamics","kernel"],f)}o.axes.length!==l&&u(["text","axes"],"Expected "+l+" axis labels");const p="Expected "+l+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");c(r.p)||u(["initial","p"],p),r.starts.forEach((f,m)=>{c(f)||u(["initial","starts",m],p)}),(r.group==="single"&&r.starts.length||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&u(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&u(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&u(["playback","time"],"Position outside the trajectory or invalid iteration"),(e!==jo||t.flow==="ftrl")&&e!==Ua(n,t)&&u(["engine"],"The selected solver is incompatible with this game and dynamics.")}),ku=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:we(1-t,14));function $s(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:c}=pt(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!Ao(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(p=>[.5-p,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(p=>ku(n(),p));if(e.group==="sample"&&o()){const p=e.game.preset==="rps"&&!Ao(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return p.flatMap(f=>{const m=[f,(1-f)/2,(1-f)/2];return p.length===3?[m,[m[1],m[0],m[2]],[m[2],m[1],m[0]]]:[m]})}if(["sample","random"].includes(e.group)){const p=da(e.seed);return Me(e.group==="sample"?8:e.number).map(()=>{const f=s().map(()=>we(.03+.94*p(),4));return(r()||o())&&f[0]+f[1]>1&&(f[0]=we(1-f[0],4),f[1]=we(1-f[1],4)),o()&&(f[2]=we(1-f[0]-f[1],4)||0),ku(n(),f)})}const a=e.group==="interior",u=[],l=p=>{if(o()&&p.length===2&&(p=[...p,we(1-p[0]-p[1],6)||0]),p.length===s().length){i(p)&&(!a||c(p))&&u.push(p);return}const f=p.length,m=a?[e.ix,e.iy,e.dz][f]:[e.dx,e.dy,e.dz][f];for(let d=a?m:0;d<=1-(a?m:0)+1e-7&&u.length<bt;d+=a?m*2:m)l([...p,we(d,5)])};return l([]),u}function ef(e){return{...ja(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:$o.column[1],height:$o.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:$a(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"PDF",dpi:150}}function Gr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function nf(){return{...t1("jordan"),time:0}}function t1(e="pennies"){const n=Hi(e),t=$t[n.kind][2],r={game:n,view:"phase",p:at[e].p.slice(),method:"flow",flow:"rep",regularizer:"entropic",kernel:Na,lambda:.15,temp:1,horizon:Vi(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...ef(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:Gr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=$s(r),r}const tf=256*1024,rf={...$a().sink,show:!1};function ds(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==Es)throw new Error("Unsupported experiment version. Expected version "+Es+".");if(!("engine"in e)||!Wl.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=n1.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function r1(e){const n=Object.fromEntries(Object.entries(Ql).map(([r,o])=>[r,Object.fromEntries(Object.keys(o.shape).map(s=>[s,e[s]]))]));e.axisLabels===e.labels&&delete n.text.axisLabels,e.roll===0&&delete n.view.roll,e.flow!=="ftrl"&&e.regularizer==="entropic"&&delete n.dynamics.regularizer,e.regularizer!=="custom"&&e.kernel===Na&&delete n.dynamics.kernel;const t=ds({format:"GameSeer",version:Es,engine:Ua(e.game,e),game:e.game,...n,layers:e.styles});return Object.entries(rf).every(([r,o])=>e.styles.sink[r]===o)&&delete t.layers.sink,t}function Ga(e){const n=r1(e),{method:t,flow:r,...o}=n.dynamics,s={method:t,flow:r,expr:n.initial.p.map(()=>""),...o};return JSON.stringify({...n,dynamics:s},null,2)+`
`}function o1(e){if(!e||typeof e!="object"||!("dynamics"in e))return ds(e);const n=e.dynamics;if(!n||typeof n!="object"||!("expr"in n))return ds(e);const{expr:t,...r}=n;if("flow"in r&&r.flow==="custom"){if(!("method"in r&&r.method==="steps"))throw new Error("This experiment uses a discontinued continuous rule.");r.flow="rep"}const o=ds({...e,dynamics:r});if(!Array.isArray(t)||t.length!==o.initial.p.length||!t.every(s=>Jt.safeParse(s).success))throw new Error("Invalid v1 dynamics settings.");return o}function Yi(e){if(new TextEncoder().encode(e).length>tf)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:c,layout:a,text:u,arrows:l,output:p,layers:f}=o1(n);return{game:t,...r,regularizer:r.regularizer??"entropic",kernel:r.kernel??Na,...o,...s,...i,roll:i.roll??0,...c,...a,...u,axisLabels:u.axisLabels??u.labels,...l,...p,styles:{...f,sink:f.sink??{...rf}}}}const Xi=e=>we(e*100,1)+"%",Ue=e=>"var(--"+e+")",of=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function Go(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history";function s(){return t()?Os[e.rule]:e.flow==="bnn"?"BNN":e.flow==="ftrl"?"FTRL ("+Oa[e.regularizer]+")":Ea[e.flow]}function i(u){if(e.mono)return Ue(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const p=e.styles.trace.scheme;return p==="Flat"?i("trace"):Ue(p==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:Ue(l.ink)}function c(){const u=t()?Math.round(e.time):e.time;return ke(u/r())}function a(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,p=l*c(),f=Math.floor(p),m=u.track[f],d=u.track[Math.min(f+1,l)];return t()?u.track[Math.round(p)]:m.map((g,y)=>g+(p-f)*(d[y]-g))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:c,atTime:a}}function ms(e,n){if(e.data==="Experiment")return Ga(e);const{discrete:t,end:r}=Go(e),{coords:o}=pt(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const a=n.track,u=[[t()?"iteration":"t",...o()]];return a.forEach((l,p)=>u.push([we(r()*p/(a.length-1),6),...l.map(f=>we(f,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(a,u=!1)=>a.map(l=>({name:of(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,c={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((a,u)=>[o()[u],a])),nash:n.ne,nashComponents:s(n.sets),sinkEquilibria:n.sinks.map(({profiles:a,vertices:u,edges:l,faces:p,whole:f})=>({pureProfiles:a.map(m=>m.map(d=>d+1)),span:{wholeDomain:f,vertices:u.map(m=>n.corners[m]),edges:l.map(m=>m.map(d=>n.corners[d])),faces:p.map(m=>m.map(d=>n.corners[d]))}})),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds};return e.data==="Points"?JSON.stringify(c,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const s1=`{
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
`,i1=`{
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
`,a1=`{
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
`,c1=`{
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
`,u1=`{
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
`,l1=`{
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
`,f1=`{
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
`,sf=zg({mode:ln(["explore","experiment","figure"]),explore:ln(["Game","Dynamics","Points","Analysis"]),figure:ln(["Layout","Labels","Style","Arrows"]),layer:ln(Object.keys(Uo))}),hs={mode:"explore",explore:"Game",figure:"Layout",layer:"trace"},af=new URLSearchParams(location.search).get("portrait")??"",Fo=new Map([["matching-pennies",s1],["costly-signaling",i1],["jordans-matching-pennies",a1],["good-rps",c1],["outside-option",u1],["harmonic-game",l1],["rock-paper-scissors",f1]]).get(af),p1=new URL(".",location.href).pathname,js="gameseer:"+p1+(Fo?"portrait:"+af+":":""),d1=performance.getEntriesByType("navigation")[0],cf=d1?.type==="reload";function uf(e){return Fo?cf?sessionStorage.getItem(js+e):null:localStorage.getItem(js+e)}function m1(){try{const e=uf("experiment");if(e)return Yi(e)}catch{}if(Fo)return Yi(Fo)}function h1(){try{const e=sf.parse(JSON.parse(uf("preferences")??"null"));return cf?e:{...e,mode:hs.mode,explore:hs.explore}}catch{return hs}}function lf(e){try{const n=Fo?sessionStorage:localStorage;n.setItem(js+"experiment",Ga(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(js+"preferences",JSON.stringify(sf.parse(e)))}catch{}}function ff(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function g1(e){if(e.size>tf)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return Yi(t)}const Or=Math.PI/180;function b1(e,n,t=0){const r=e*Or,o=n*Or,s=t*Or,i=Math.sin(r),c=Math.cos(r),a=Math.sin(o),u=Math.cos(o),l=Math.sin(s),p=Math.cos(s),f=[[-a,c*u,i*u],[u,c*a,i*a],[0,-i,c]].map(([b,v,x])=>[p*b-l*v,l*b+p*v,x]),[m,d,g]=f,y=([b,v,x])=>(b-=.5,v-=.5,x-=.5,[m[0]*b+d[0]*v+g[0]*x,m[1]*b+d[1]*v+g[1]*x,m[2]*b+d[2]*v+g[2]*x]),h=f.reduce((b,v,x)=>v[2]>1e-10?b|4>>x:b,0);return{theta:e,phi:n,roll:t,axes:f,project:y,nearest:h}}function y1(e,n,t,r,o){const s=n.length===6,[i,c]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),a=s?2/Math.sqrt(3):Math.SQRT2,u=b=>Math.abs(b)+a*Math.sqrt(Math.max(0,1-b*b)),l=Math.cos(Math.PI/8)+a*Math.sin(Math.PI/8),p=Math.max(a,u(e.axes[2][0])),f=Math.max(l,u(e.axes[2][1])),m=Math.max(1,Math.min(r/p,o/f)),d=Math.max(1,Math.min(r/a,o/l)),g=t[0]-i*m,y=t[1]-c*m;return{map:b=>{const[v,x,_]=e.project(b);return[g+m*v,y+m*x,_]},size:m,maxSize:d,ox:g,oy:y,cam:e,vertices:n,center:t,width:r,height:o}}const Qi=new WeakMap;function pf(e,n,t){if(e.length<3)return e;const r=Qi.get(e);if(r?.pixels===t)return r.points;const o=up(e,n,.5/t);return Qi.set(e,{pixels:t,points:o}),o}function v1(e,n,t){const r=e.filter(u=>u.length>2&&Qi.get(u)?.pixels!==t);if(!r.length)return;let o,s;function i(){typeof requestIdleCallback=="function"?o=requestIdleCallback(c):s=window.setTimeout(c,0)}function c(u){const l=performance.now()+4;for(;r.length&&performance.now()<l&&(!u||u.timeRemaining()>1);)pf(r.pop(),n,t);r.length&&i()}const a=requestAnimationFrame(i);return()=>{cancelAnimationFrame(a),o!==void 0&&cancelIdleCallback(o),s!==void 0&&clearTimeout(s)}}const df=e=>(e%360+360)%360;function w1([e,n,t],r){const o=l=>we(df(l/Or),12)%360,s=Math.hypot(t[0],t[1]),i=t[0]*Math.sin(r)-t[1]*Math.cos(r)<0?-1:1,c=s<1e-12?r:Math.atan2(i*t[0],-i*t[1]),a=([l,p])=>Math.cos(c)*l+Math.sin(c)*p,u=Math.atan2(-a(e),a(n));return[o(Math.atan2(i*s,t[2])),o(u),o(c)]}function k1({cam:e,size:n},t=1){return Ba(e,1/(.78*n*t*Or))}function Ba(e,n){let t=e.axes,r=[e.theta,e.phi,e.roll],o=0,s=0;return(i,c)=>{const a=i-o,u=c-s,l=Math.hypot(a,u);if(!l)return r;o=i,s=c;const p=a/l,f=u/l,m=l*n*Or,d=Math.cos(m),g=Math.sin(m);return t=t.map(([y,h,b])=>{const v=p*y+f*h,x=(d-1)*v+g*b;return[y+p*x,h+f*x,d*b-g*v]}),r=w1(t,r[2]*Or),r}}function x1(e,n){const[t,r,o]=e.axes.map(i=>i[2]),s=n?Ki.prism:Ki.cube;return n?[[s[0],-o,.12],[s[1],o,.12],[s[2],(Math.sqrt(3)*t+r)/2,.095],[s[3],-r,.07],[s[4],(-Math.sqrt(3)*t+r)/2,.055]]:[[s[0],-t,.095],[s[1],t,.095],[s[2],-r,.055],[s[3],r,.055],[s[4],-o,.125],[s[5],o,.125]]}function Pi(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Zn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function mf(e,n,t,r){return e?t===1?e[n]:e[n-1]+t*(e[n]-e[n-1]):(n-1+t)/r}function _1(e,n,t=1,r){const o=[],s=e.length-1;let i=0,c,a=e[0],u=0;for(let l=1;l<=s;l++){const p=e[l-1],f=e[l],m=r?Math.min(t-1,Math.floor(r[l-1]*t)):Math.floor((l-1)*t/s),d=n?Math.max(1,Math.ceil(Math.abs(f[2]-p[2])*n)):1;for(let g=1;g<=d;g++){const y=g===d?f:fn(p,f,g/d),h=mf(r,l,g/d,s),b=n?Math.round((a[2]+y[2])*n/2):0;(!c||b!==c.z||m!==c.tone)&&(c={z:b,tone:m,offset:i,points:[a],times:[u]},o.push(c)),c.points.push(y),c.times.push(h),i+=Zn(a,y),a=y,u=h}}return o}const un=e=>we(e[0],3)+" "+we(e[1],3);function Ts({points:e,times:n}){let t="M"+un(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+un(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const c=i+s>>1;n[c]<=o?s=c:i=c}return t.slice(0,r[s])+"L"+un(fn(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function M1(e){const n=[],t=[],r=1.25*e;function o(c,a,u=!1,l="solid",p){const f={width:a,reveal:u,dash:l,fractions:p,cuts:[],runs:[],heads:[],length:0};n.push(f);for(let m=1;m<c.length;m++){const d=c[m-1],g=c[m],y=Zn(d,g),h=f.length;f.length+=y,!(y<.002)&&t.push({p:d,q:g,len:y,path:f,start:h,i:m,count:c.length-1,dx:g[0]-d[0],dy:g[1]-d[1],left:Math.min(d[0],g[0]),right:Math.max(d[0],g[0]),top:Math.min(d[1],g[1]),bottom:Math.max(d[1],g[1])})}return f}function s(c,a){return c.dash==="solid"||(c.dash==="dashed"?a%10<=6:a%5<=1)}function i(){t.sort((c,a)=>c.left-a.left);for(let c=0;c<t.length;c++){const a=t[c];for(let u=c+1;u<t.length;u++){const l=t[u];if(l.left>a.right)break;if(l.top>a.bottom||l.bottom<a.top||a.path===l.path&&Math.abs(a.i-l.i)<2)continue;const p=a.dx*l.dy-l.dx*a.dy;if(Math.abs(p)<1e-6)continue;const f=l.p[0]-a.p[0],m=l.p[1]-a.p[1],d=(f*l.dy-m*l.dx)/p,g=(f*a.dy-m*a.dx)/p;if(d<0||d>1||g<0||g>1)continue;const y=a.start+a.len*d,h=l.start+l.len*g;if(a.path===l.path&&Math.abs(y-h)<16*e)continue;const b=a.p[2]+d*(a.q[2]-a.p[2])-l.p[2]-g*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const v=b>0?a:l,x=b>0?l:a,_=b>0?h:y;if(!s(v.path,b>0?y:h))continue;const w=Math.abs(p)/(a.len*l.len),k=Math.min(4*e+r,(r+v.path.width*.5)/Math.max(w,.44))+x.path.width*.45,z=v.path.reveal?mf(v.path.fractions,v.i,b>0?d:g,v.count):0;x.path.cuts.push({lo:_-k,hi:_+k,time:z})}}for(const c of n){c.cuts.sort((u,l)=>u.lo-l.lo);const a=[];for(const u of c.cuts){const l=a.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):a.push(u)}c.cuts=a}return n}return{add:o,compute:i}}function z1(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,c=0;for(let a=1;a<t.length;a++){const u=t[a-1],l=t[a],p=Zn(u,l),f=i+p;if(!p)continue;let m=i;for(;m<f;){for(;c<n.length&&n[c].hi<=m;)c++;const d=n[c];if(d&&d.lo<=m){s=null,m=Math.min(f,d.hi);continue}const g=Math.min(f,d?d.lo:1/0);if(!s){const h=(m-i)/p;s={offset:m,points:[m===i?u:fn(u,l,h)],times:[r[a-1]+h*(r[a]-r[a-1])]},o.push(s)}const y=(g-i)/p;s.points.push(g===f?l:fn(u,l,y)),s.times.push(r[a-1]+y*(r[a]-r[a-1])),m=g}i=f}return o}function S1(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let c=0;for(let a=0;a<r.length;a++){let u=function(x){const _=y?m.filter(k=>k.time<=x):m,w=i?ke(x,l.times[0],l.times.at(-1)):1;if(!(h===_.length&&v===w)){if(v=w,h!==_.length){h=_.length;const k=z1(l,_);if(b=k.map(Ts),d){for(;g.length<b.length;){const z=p.cloneNode(!1);g.at(-1).after(z),g.push(z)}k.forEach((z,S)=>ye(g[S],"stroke-dashoffset",-z.offset))}}d?g.forEach((k,z)=>ye(k,"d",b[z]?.(w)||"")):ye(p,"d",b.map(k=>k(w)).join(""))}};const{run:l,node:p}=r[a],f=r[a+1]?.run.offset??t.length;for(;c<o.length&&o[c].hi<=l.offset;)c++;const m=[];for(let x=c;x<o.length&&o[x].lo<f;x++)o[x].hi>l.offset&&m.push(o[x]);if(!m.length&&!i){ye(p,"d",Ts(l)(1));continue}const d=t.dash!=="solid",g=[p],y=m.some(x=>x.time>0);let h=-1,b=[],v;y||i?n.push(u):u(1)}for(const{node:a,pos:u,time:l}of s){const p=o.filter(m=>m.lo-2<u&&u<m.hi+2),f=m=>ye(a,"visibility",m>=l&&!p.some(d=>d.time<=m)?"visible":"hidden");i||p.some(m=>m.time>0)?n.push(f):p.length&&f(1)}}}function Ja(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function c(a){a&&((o.sub!=null||o.sup!=null)&&i(),o.base+=a)}for(const a of t.matchAll(r)){if(c(t.slice(s,a.index)),a[1])c(a[1]);else{const u=a[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=a[3]??a[4]}s=a.index+a[0].length}return c(t.slice(s)),n}function hf(e,n){for(const{base:t,sub:r,sup:o}of Ja(n))e.append(t),(r||o)&&e.append(K("span","ga-scripts",r?K("sub","",r):null,o?K("sup","",o):null));return e}function P1(e,n,t){const r=Ja(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,c,a)=>i?Ne(e,"tspan",{x:o,y:c*t,"font-size":t*a},i).getComputedTextLength():0;for(const{base:i,sub:c,sup:a}of r)o+=s(i,0,1),o+=Math.max(s(c,.28,.72),s(a,-.42,.72));return o}function xu(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(we(t,4));return[...n,1]}const _u=new WeakMap;function O1({corners:e,edges:n,kind:t},r,o,s){const i=_u.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const c=xu(s?.25:r),a=xu(o),u=c.slice(1,-1),l=[];if(s||t==="square"){for(const f of u)l.push([[f,0],[f,1]]);for(const f of a.slice(1,-1))l.push([[0,f],[1,f]])}else if(t==="simplex")for(let f=0;f<3;f++){const m=e[f],d=e[(f+1)%3],g=e[(f+2)%3];for(const y of u)l.push([fn(d,m,y),fn(g,m,y)])}else for(const[f,m,,d]of n){const g=e[f],y=e[m];if(t==="prism"){if(d!==0||g[2]!==0)continue;for(const h of u){const b=fn(g,y,h);l.push([[g[0],g[1],h],[y[0],y[1],h]],[b,[b[0],b[1],1]])}}else for(let h=0;h<g.length;h++)if(!(h===d||g[h]!==0))for(const b of u){const v=g.slice(),x=y.slice();v[h]=b,x[h]=b,l.push([v,x])}}const p={tx:c,ty:a,lines:l};return _u.set(e,{dx:r,dy:o,history:s,grid:p}),p}function gf(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function E1(e,n,{panel:t,focus:r,rotating:o,movieMode:s,activeEdit:i,editCaption:c}){const{sq:a,prism:u,sym:l,flat:p,coords:f,validPoint:m}=pt(e.game.kind),{show:d,discrete:g,end:y,history:h,currentRule:b,ink:v,progressAtTime:x,atTime:_}=Go(e);function w(O){return u()?[1-O[0]-.5*O[1],Math.sqrt(3)/2*O[1],O[2]]:O}function k(O){const{project:I}=O;return Z=>I(w(Z))}function z(O,I,Z,X){const W=e.origin==="grid",Q=I?ke(Math.floor(Z/13),1,e.density):ke(Math.round(e.density/4),2,6),le=Me(Q).map(te=>(te+.5)/Q);let ue;W?l()?ue=Me(Q).flatMap(te=>Me(Q-te).map(be=>[(te+1/3)/Q,(be+1/3)/Q,(Q-te-be-2/3)/Q])):I?ue=le.flatMap(te=>le.map(be=>[te,be])):ue=le.flatMap(te=>le.flatMap(be=>le.map(rn=>[te,be,rn]))).filter(m):ue=[e.p,...n.seeds.filter(te=>te.join(",")!==n.at)],!g()&&e.flow==="ftrl"&&e.regularizer==="euclidean"&&(ue=ue.filter(te=>te.every(be=>be>0&&be<1)&&(!u()||te[0]+te[1]<1)));const ae=ue.map(te=>{const be=n.field(te),rn=O(te),Ce=O(te.map((ze,me)=>ze+.01*be[me]));return[rn,Ce,Zn(rn,Ce)]}),V=Math.max(1e-8,...ae.map(te=>te[2])),ee=X*Math.min(e.length,I&&W?Z/Q*.81:45);let fe="",ve="";for(const[[te,be],[rn,Ce],ze]of ae){if(ze<V*1e-5)continue;const me=ee*(e.normalize?1:ze/V),Be=(rn-te)/ze,Se=(Ce-be)/ze,_e=Math.min(me*.87,e.vectorTip*X),mn=W?.48:0,Fn=te+(1-mn)*me*Be,pe=be+(1-mn)*me*Se,he=Fn-_e*Be,Ee=pe-_e*Se,Qe=[he+.2*_e*Be,Ee+.2*_e*Se];fe+="M"+un([te-mn*me*Be,be-mn*me*Se])+"L"+un(Qe),ve+="M"+un(Qe)+"L"+un([he+Se*_e*.2,Ee-Be*_e*.2])+"L"+un([Fn,pe])+"L"+un([he-Se*_e*.2,Ee+Be*_e*.2])+"Z"}return{shafts:fe,heads:ve}}const S=$n.querySelector("svg");function E(O,I,Z){const X=!!O&&e.signpost&&t!=="export";if($n.hidden=!X,!X)return;const W=$n.parentElement.getBoundingClientRect(),Q=W.width<450?4:10,le=I.left+(I.width-$*J)/2-W.left-Q,ue=W.bottom-3-I.top-(I.height-T*J)/2,ae=pe=>[le+pe[0]*J,ue-pe[1]*J];let V=W.width<415?82:W.width<530?98:112;for(const[pe,he]of Z){const Ee=ae(pe),Qe=ae(he),Cn=(Ee[1]-Ee[0])/(Qe[0]-Ee[0]-Qe[1]+Ee[1]),tt=Math.min(Math.max(...Ee),Math.max(...Qe),Cn>0&&Cn<1?Math.max(...fn(Ee,Qe,Cn)):1/0);V=Math.min(V,tt+2)}for(const pe of Pe.querySelectorAll("[data-pay-label]")){const he=pe.getBoundingClientRect();V=Math.min(V,Math.max(he.left-W.left-Q,W.bottom-he.bottom-3))}const ee=Math.max(62,Math.floor(V)),fe=ee/2,ve=fe-(ee<80?15:19),te=[e.game.kind,e.theta,e.phi,e.roll,ee,Q].join(",");if($n.dataset.view===te)return;$n.dataset.view=te,Object.assign($n.style,{width:ee+"px",height:ee+"px",left:Q+"px"}),ye(S,"viewBox","0 0 "+ee+" "+ee),S.replaceChildren();const be=O.cam.axes,rn=w([0,0,0]),Ce=f().map((pe,he)=>{const Qe=w(Me(3).map(tt=>+(he===tt))).map((tt,Rr)=>tt-rn[Rr]),Cn=Me(3).map(tt=>vt(Qe.map((Rr,mi)=>Rr*be[mi][tt])));return{name:pe,v:Cn,color:Ue(["x","y","gold"][he])}}).sort((pe,he)=>pe.v[2]-he.v[2]);an($n,"Rotate "+f().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const ze=(pe,he)=>[fe+he*pe[0],fe+he*pe[1]],me=(pe,he,Ee,Qe,Cn=1,tt="none")=>Ne(S,"line",{x1:pe[0],y1:pe[1],x2:he[0],y2:he[1],stroke:Ee,"stroke-linecap":"round","stroke-width":Qe,opacity:Cn,"stroke-dasharray":tt}),Be=(pe,he,Ee,Qe="none")=>Ne(S,"circle",{cx:pe[0],cy:pe[1],r:he,fill:Ee,stroke:Qe,"stroke-width":1.2}),Se=[fe,fe],_e=Me(49).map(pe=>{const he=2*Math.PI*pe/48;return be[0].map((Ee,Qe)=>Ee*Math.cos(he)+be[1][Qe]*Math.sin(he))}),mn=_e.map(pe=>ze(pe,ve*.92));Ne(S,"polygon",{points:mn.map(un).join(" "),fill:Ue("accent"),"fill-opacity":.06});for(const pe of[!1,!0]){let he="";for(let Ee=1;Ee<mn.length;Ee++)_e[Ee][2]+_e[Ee-1][2]>0===pe&&(he+="M"+un(mn[Ee-1])+"L"+un(mn[Ee]));Ne(S,"path",{d:he,fill:"none",stroke:Ue("axis"),"stroke-width":pe?1.1:.85,opacity:pe?.48:.23})}for(const{v:pe,color:he}of Ce){const Ee=ze(pe,-ve*.91);me(Se,Ee,he,1.25,.52,"2 3.5"),Zn(Ee,Se)>8&&Be(Ee,2.1,Ue("paper"),he)}const Fn=[];for(const{name:pe,v:he,color:Ee}of Ce){const Qe=Math.hypot(he[0],he[1]),Cn=Qe>.001?[he[0]/Qe,he[1]/Qe]:[.74,.68],tt=ze(he,ve),Rr=Math.min(8,ve*Qe*.62);ve*Qe>=7?(me(Se,ze(Cn,ve*Qe-Rr*.65),Ee,ee<80?1.65:2),Ne(S,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:Ee,transform:"translate("+un(tt)+") rotate("+Math.atan2(Cn[1],Cn[0])*180/Math.PI+") scale("+Rr/8+")"})):Be(Se,5.6,Ue("paper"),Ee);const mi=Math.max(14,ve*Qe+(ee<80?8:10));let Ec=[],Nc=1/0;for(const Ic of[0,.45,-.45,.85,-.85,1.3,-1.3]){const $c=Math.atan2(Cn[1],Cn[0])+Ic,hi=ze([Math.cos($c),Math.sin($c)],mi),jc=Math.abs(Ic)+10*Fn.filter(es=>Zn(hi,es.p)<14).length+4*Ce.filter(es=>es.name!==pe&&Zn(hi,ze(es.v,ve))<10).length;jc<Nc&&(Ec=hi,Nc=jc)}Fn.push({name:pe,color:Ee,p:Ec})}Be(Se,3.3,Ue("ink"),Ue("paper"));for(const{p:pe,name:he,color:Ee}of Fn)Ne(S,"text",{x:pe[0],y:pe[1]+.5,fill:Ee,"font-size":ee<80?13:16,"font-weight":600,"font-style":"italic","font-family":Ue("serif"),"text-anchor":"middle","dominant-baseline":"central"},he)}const P=Pe.getBoundingClientRect(),N=cn(".gs-main").classList.contains("ga-paper-grid")?gf(e):null,$=N?.W??P.width,T=N?.H??P.height;if($<40||T<40||!P.width||!P.height)return null;Pe.replaceChildren(),ye(Pe,"viewBox","0 0 "+$+" "+T),N?ye(Pe,"text-rendering","geometricPrecision"):Pe.removeAttribute("text-rendering"),an(Pe,e.game.name+" · "+b()+" · "+(h()?"Strategy history":$t[e.game.kind][1]+" phase portrait"));const j=h()||p();j&&($n.hidden=!0);const C=N?Math.min(T,$)*e.padding/100:8,A=!N&&($<398||T<338),F=A?.92:1,R=N?.font??ke(e.points*1.1*F,11,A?14:20),q=Ue("serif"),J=Math.min(P.width/$,P.height/T),Y=e.labels,oe=Y?e.heading.trim():"",ge=e.caption?e.game.name+" · "+b():"",je=t!=="export"&&!r;i?ls.querySelectorAll("button").forEach(O=>O.remove()):ls.replaceChildren();const Ge=Y?Math.max(25,R*2.15):Math.max(0,R+4-C),Xn=N&&Y?Math.max(C,R*.7):C,Te=Xn+Ge+3,xt=C+6;function _t(O,I,Z,X,W,Q,le,ue=!1,ae={}){if(i?.dataset.plotKey===Z)return;const V=String(Z.startsWith("axes.")?e.axes[Number(Z.slice(5))]:e[Z]).trim(),ee=!V&&Z==="heading";if(ee&&!je)return;const fe=V||W;let ve=0;if(!ee){const be=ae.italic??(!h()&&Z.startsWith("axes.")),rn=Zt(0,0,"",Q,ae.fill||Ue("ink"),"start",{"data-label":Z,opacity:ae.opacity??1,"font-weight":Z==="heading"?600:ae.weight||400,"font-style":be?"italic":"normal","xml:space":"preserve"}),Ce=P1(rn,fe,Q),ze=Math.min(1,Math.max(12,le)/Math.max(1,Ce));ve=Ce*ze,ae.anchor==="end"&&(O-=ve/2),ae.anchor==="start"&&(O+=ve/2),ue||(O=ke(O,ve/2+3,$-ve/2-3)),ye(rn,"transform","translate("+O+" "+I+")"+(ue?" rotate(-90)":"")+" scale("+ze+" "+Math.max(.82,ze)+") translate("+-Ce/2+" 0)")}if(t==="export")return;O=O*J+(P.width-$*J)/2,I=I*J+(P.height-T*J)/2;const te=qe(ee?fe:"",()=>c(Z,X,te,O,I),"ga-editable"+(ee?" ga-placeholder":""),ee?"edit":"");an(te,"Edit "+X.toLowerCase()),te.dataset.plotKey=Z,te.onpointerdown=be=>{i&&be.preventDefault()},te.style.left=O+"px",te.style.top=I+"px",ee||(te.style.width=ve*J+10+"px",te.style.height=Q*1.3*J+3+"px"),te.style.transform="translate(-50%,-50%)"+(ue?" rotate(-90deg)":""),ls.append(te)}function Zt(O,I,Z,X=R,W=Ue("ink"),Q="middle",le={}){return Ne(Pe,"text",{x:O,y:I,fill:W,"font-family":q,"font-size":X,"text-anchor":Q,"dominant-baseline":"central",...le},Z)}function ao(O,I,Z,X){const W=Zt(O,I,ge,X,Ue(oe?"quiet":"ink")),Q=W.getComputedTextLength();Q>Z&&(ye(W,"font-size",Math.max(10,X*Z/Q)),W.getComputedTextLength()>Z&&(ye(W,"textLength",Z),ye(W,"lengthAdjust","spacingAndGlyphs")));const le=Math.min(Q,Z),ue=ke(O,($-Z+le)/2,($+Z-le)/2);return ye(W,"x",ue),ue+le/2}const Rt=l()&&!h(),jr=(e.axisLabels??Y)&&j&&!Rt,Un=!h()&&d("payoffLabels"),pr=jr&&e.ticks,Gn=ke(e.styles.payoffLabels.size*F,9,A?15:20),Tr=A?Math.min(R,11.5):R,Mt=.7*Gn+Math.max(8,pr?.7*Tr:0)+2,Ar=Un&&a()?Mt+.4*Gn:0,dr=R*1.29,D=(pr?R*1.56:0)+(jr?R*1.76:0),U=pr?R*(e.ytick.toString().length>4?3.25:2.6)+12:0;let G=C+U+(jr?dr*1.33:12),B=$-C-12,H=T-xt-D-Ar,se=Te+7+Ar;if(h()&&(se+=R*2.2,B-=8),a()&&!h()){const O=Math.max(24,Math.min(B-G,H-se));G+=(B-G-O)/2,B=G+O,se+=(H-se-O)/2,H=se+O}if(Rt){const O=Un?Gn*1.75:8,I=Math.min($-2*C-2*(Un?Math.max(30,Gn*2.2):11),(T-Te-xt-2*O-14)*2/Math.sqrt(3));G=($-I)/2,B=G+I,se=Te+(T-Te-xt-I*Math.sqrt(3)/2)/2,H=se+I*Math.sqrt(3)/2}const ce=B-G,Fe=H-se,dn=j&&!N?(G+B)/2:$/2,xn=2*Math.min(dn,$-dn)-2*C-12,Qn=Xn+Ge/2;if(ge&&!oe){const O=Y?Qn:(C+Ge)/2,I=ao(dn,O,Math.max(30,$-2*C-(Y?64:12)),R);Y&&_t(I+16,O,"heading","Plot title","",R,30)}else Y&&_t(dn,Qn-(ge?R*.46:0),"heading","Plot title","Add title",R*1.3,xn),ge&&ao(dn,Xn+Ge*.86,Math.max(30,xn),Math.max(11,R*.91));const Ve=O=>[G+O[0]*ce,H-O[1]*Fe];let de=Rt?O=>Ve([O[1]+O[0]/2,O[0]]):Ve,Ke=()=>0,tn=null;if(!j){const O=Un?Math.max(108,Gn*9.1):38,I=Un?Math.max(78,Gn*4.8):45,Z=b1(e.theta,e.phi,e.roll),X=[$/2,Te+(T-Te-xt)/2];tn=y1(Z,n.corners.map(w),X,e.scale*($-2*C-O),e.scale*(T-Te-xt-I)),de=Q=>tn.map(w(Q)).slice(0,2);const W=k(Z);Ke=Q=>W(Q)[2]}const Tn=(O,I)=>{const Z=(H-I)/Fe,X=(O-G)/ce-Z/2;return[Z,X,1-Z-X]},vn=s()?n.line:n.portrait,zt=[];!h()&&d("orbits")&&n.paths.forEach((O,I)=>{O.length>=2&&(n.at!==O[0].join(",")||!d("trace"))&&zt.push({path:vn(O),index:I})});const Bn=tn&&!N&&t!=="export"&&(e.mono||e.styles.orbits.scheme==="Flat")&&zt.reduce((O,I)=>O+I.path.length,0)>5e3?tn.maxSize*J:0,et=o&&Bn>0,An={W:P.width,H:P.height,zoom:J,left:G,yt:se,span:ce,rise:Fe,planar:j,preview:et,cancelPreparation:!o&&Bn>0?v1(zt.map(O=>O.path),w,Bn):void 0,project:de,triangle:Rt,fromTriangle:Tn,cameraFrame:tn},mt=[],Pn=new Set,hc=[],nt=!j&&e.depthCue==="gaps"?M1(F):null,mr=!j&&e.depthCue==="shade",Fr=j?[]:x1(tn.cam,u()),St=O=>n.corners[O],co=j?[]:n.corners.map(O=>tn.map(w(O))),hr=co.map(O=>O[2]),gc=j?1:Math.max(...hr),bc=j?-1:Math.min(...hr),Ko=O=>ke(.65+.92*(2*O-gc-bc)/(gc-bc)),si=(O,I,Z)=>mr?.25+.75*Ko((hr[O]+hr[I])/2):nt&&Z<0?.31:1,yc=(O,I,Z)=>.5+.5*si(O,I,Z);function vc(O,I){e.background==="Transparent"?O["stroke-opacity"]*=I:O.stroke="color-mix(in srgb,"+O.stroke+" "+Xi(I)+","+Ue("paper")+")"}const gr=(O,I=e.styles[O].size,Z=v(O))=>({fill:"none",stroke:Z,"stroke-width":Math.max(.35,I*F),"stroke-opacity":e.styles[O].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[O].dash]||"none"});function wc(O,I,Z,X,W){return Ne(Pe,"line",{x1:O[0],y1:O[1],x2:I[0],y2:I[1],...gr(Z,X,W)})}function kc(O,I,Z,X,W=v(Z),Q=Pe){const le=X*F/5,ue=Math.atan2(I[1]-O[1],I[0]-O[0])*180/Math.PI;return Ne(Q,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+un(I)+") rotate("+ue+") scale("+le+")",fill:W,opacity:e.styles[Z].alpha/100})}function Lt(O,I,Z={},X=Pe,W=1){const Q=e.styles[I==="lead"?"start":I],le=Q.size*F*W,ue=v(I),ae=Ne(X,"g",{transform:"translate("+un(O)+")",opacity:Q.alpha/100,...Z});Pn.size&&["rest","ne","sink","border"].includes(I)&&[...Pn].some(ee=>Zn(O,de(n.corners[ee]))<.01)&&hc.push(ae);const V={fill:Q.marker==="ring"?Ue("paper"):ue,stroke:Q.marker==="ring"?ue:Ue("paper"),"stroke-width":Math.max(1.25,1.55*F)};return["diamond","square"].includes(Q.marker)?Ne(ae,"rect",{x:-le*.74,y:-le*.74,width:le*1.48,height:le*1.48,rx:.7,transform:Q.marker==="diamond"?"rotate(45)":"",...V}):Ne(ae,"circle",{r:le,...V}),ae}const{tx:tp,ty:rp,lines:op}=O1(n,e.xtick,e.ytick,h()),ii=!h()&&d("sink")&&e.styles.sink.alpha?n.sinks:[],xc=(O,I)=>ii.some(Z=>Z.edges.some(([X,W])=>X===Math.min(O,I)&&W===Math.max(O,I)));function ai(){for(const O of ii)for(const I of O.faces)Ne(Pe,"polygon",{points:I.map(Z=>un(de(St(Z)))).join(" "),fill:v("sink"),"fill-opacity":(O.whole&&!j?.035:.07)*e.styles.sink.alpha/100,"pointer-events":"none","data-region":"sink","data-sink-face":I.join("-")});if(d("grid"))for(const[O,I]of op)wc(de(O),de(I),"grid")}if(Rt){const O=n.corners.map(de);Ne(Pe,"polygon",{points:O.map(I=>I.join(",")).join(" "),fill:"transparent","data-plane":"true"}),ai(),d("border")&&Ne(Pe,"polygon",{points:O.map(I=>I.join(",")).join(" "),...gr("border")})}else if(j){if(Ne(Pe,"rect",{x:G,y:se,width:ce,height:Fe,fill:"transparent","data-plane":"true"}),ai(),pr){let O=-1/0;for(const I of tp){if(Un&&(I===0||I===1))continue;const Z=G+I*ce;I>0&&I<1&&(Z-O<R*2.65||B-Z<R*2.45)||(O=Z,Zt(Z,H+Ar+R*1.19,""+we(I*(h()?y():1),3),Tr,Ue("quiet")))}O=1/0;for(const I of rp){if(Un&&(I===0||I===1))continue;const Z=H-I*Fe;I<1&&(O-Z<R*1.38||Z-se<R*1.28)||(O=Z,Zt(G-10,Z,""+I,Tr,Ue("quiet"),"end"))}}if(jr){const O=pr?R*2.64:R*1.1,I=G-U-dr*.48,Z=(H+se)/2,X=h()?e.probAxis:e.axes[1];_t((G+B)/2,H+Ar+O,h()?"timeAxis":"axes.0","X-axis label",h()?g()?"Iteration":"Time":"x",dr,ce);const W=h()||Ja(X||"").map(Q=>Q.base).join("").length>1;_t(I,Z,h()?"probAxis":"axes.1","Y-axis label",h()?"Probability":"y",dr,W?Fe:dr*1.7,W)}d("border")&&Ne(Pe,"rect",{x:G,y:se,width:ce,height:Fe,...gr("border")})}else{if(mr)for(const[O,I,Z]of Fr)I>=-1e-7||Ne(Pe,"polygon",{points:O.map(X=>un(co[X])).join(" "),fill:Ue(e.mono?"black":"axis"),"fill-opacity":Z,"data-depth-face":O.join("-")});ai()}function _c(O,I,Z,X){const W=j?0:Pi(Fr,O,I),Q=j?[de(St(O)),de(St(I))]:[co[O],co[I]],le=gr(X,X==="sink"?Math.max(1.5,.42*e.styles.sink.size):e.styles.border.size);j||(le["stroke-opacity"]*=(X==="sink"?yc:si)(O,I,W));const ue=Ne(Pe,"path",le);X==="sink"?ye(ue,"data-sink-edge",O+"-"+I):ye(ue,"data-edge",W),nt&&le["stroke-opacity"]?nt.add(Q,le["stroke-width"],!1,e.styles[X].dash).runs.push({node:ue,run:{points:Q,times:[0,1],offset:0}}):ye(ue,"d","M"+un(Q[0])+"L"+un(Q[1])),W>0&&(Z!==0||!e.rest||!d("rest")||!n.restSets.length)&&(mt.push(ue),Pn.add(O),Pn.add(I))}for(const[O,I,Z]of n.edges)!j&&d("border")&&_c(O,I,Z,"border"),xc(O,I)&&_c(O,I,Z,"sink");const Wo=!j&&(mr||d("ne")&&n.sets.length||e.rest&&d("rest")&&n.restSets.length),Ho=Wo?nt?12:mr?32:96:0,ci=et&&Wo&&!nt&&e.styles.orbits.dash==="solid"&&e.styles.orbits.alpha===100&&e.background!=="Transparent"?new Map:null,uo=new Map,lo=[],Cr=Wo?Ne(Pe,"g",{"data-scene":"depth"}):null,ui=O=>Wo?(uo.has(O)||uo.set(O,Ne(null,"g",{"data-depth":O})),uo.get(O)):Pe,Yo=O=>[...de(O),Ke(O)],Zr=O=>ui(Math.round(Ke(O)*Ho));function sp(O,I){let Z;lo.push(X=>{const W=X>=I;W!==Z&&(ye(O,"visibility",W?"visible":"hidden"),Z=W)})}function Xo(O,I,{color:Z=v(I),width:X,arrows:W=!1,fractions:Q,index:le=-1,dash:ue,rear:ae=!1}={}){if(O.length<2)return;const V=I==="orbits"&&s()&&e.trail==="Reveal over time",ee=W&&!e.mono&&e.styles[I].scheme!=="Flat",fe=e.styles[I].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ve=ee?Math.min(20,O.length-1):1,te=me=>{if(!ee)return Z;const Be=me/(ve-1||1)*2,Se=Math.min(1,Math.floor(Be));return"color-mix(in srgb,"+Ue(fe[Se])+" "+Xi(1-(Be-Se))+","+Ue(fe[Se+1])+")"},be=nt&&e.styles[I].alpha>0?nt.add(O,gr(I,X)["stroke-width"],V,e.styles[I].dash,Q):null,rn=I==="orbits"?ci:null;for(const me of _1(O,Ho,ve,Q)){const Be=rn?.get(me.z);if(Be){Be.d+=Ts(me)(1);continue}const Se=gr(I,X,te(me.tone));if(mr&&W){const pe=Ko(me.z/Ho);Se["stroke-width"]*=.76+.41*pe,vc(Se,.25+.75*pe)}else ae&&vc(Se,.58);ue&&(Se["stroke-dasharray"]=ue),Se["stroke-dasharray"]!=="none"&&Object.assign(Se,{"stroke-dashoffset":-me.offset});const _e=Ne(ui(me.z),"path",{...Se,"data-curve":I});if(be){be.runs.push({run:me,node:_e});continue}const mn=Ts(me);if(!V){rn?rn.set(me.z,{node:_e,d:mn(1)}):ye(_e,"d",mn(1));continue}let Fn;lo.push(pe=>{const he=ke(pe,me.times[0],me.times.at(-1));he!==Fn&&(ye(_e,"d",mn(he)),Fn=he)})}if(!W||!e.heads)return;const Ce=[0];for(let me=1;me<O.length;me++)Ce.push(Ce[me-1]+Zn(O[me],O[me-1]));const ze=Ce.at(-1);if(!(ze<15))for(let me=0;me<e.heads;me++){const Be=e.stagger&&le>=0?le*.381966%1:0,Se=ze*(me+(e.position+Be)%1)/e.heads,_e=Ce.findIndex(he=>he>=Se);if(_e<=0)continue;const mn=et&&I==="orbits",Fn=mn?fn(O[_e-1],O[_e],(Se-Ce[_e-1])/(Ce[_e]-Ce[_e-1])):O[_e],pe=kc(O[_e-1],Fn,I,e.tip*(I==="trace"?1.3:1),te(Math.floor((Q?.[_e-1]??(_e-1)/(O.length-1))*ve)),ui(Math.round(Fn[2]*Ho)));mr&&ye(pe,"opacity",e.styles[I].alpha/100*(.25+.75*Ko(Fn[2]))),be?be.heads.push({node:pe,pos:mn?Se:Ce[_e],time:V?Q?.[_e]??_e/(O.length-1):0}):V&&sp(pe,Q?.[_e]??_e/(O.length-1))}}if(h()){const O=n.line(n.track),I=n.fractions?.(O),Z=f().map((V,ee)=>e.axes[ee]||V),X=u()?[1,3,2]:[1,2,3],W=V=>Ue(e.mono?"ink":"player"+X[V]),Q=Math.min(77,($-2*C)/Z.length);Z.forEach((V,ee)=>{const fe=$/2+Q*(ee-(Z.length-1)/2),ve=wc([fe-21,Te+9],[fe-8,Te+9],"trace",2,W(ee)),te=e.mono?["none","5 3","1 4"][ee]:null;if(te&&ye(ve,"stroke-dasharray",te),_t(fe-2,Te+9,"axes."+ee,f()[ee]+" variable label",V,R*1.15,Q-26,!1,{italic:!0,anchor:"start",fill:W(ee)}),n.active&&d("trace")){const be=O.map((rn,Ce)=>Ve([I?.[Ce]??Ce/(O.length-1),rn[ee]]));Xo(be,"trace",{color:W(ee),dash:te})}});const le=Ne(Pe,"g",{visibility:n.active&&d("tracker")?"visible":"hidden"});Ne(le,"line",{x1:0,x2:0,y1:se,y2:H,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const ue=Z.map((V,ee)=>Ne(le,"circle",{cx:0,r:e.styles.tracker.size*F,fill:W(ee),stroke:Ue("paper"),"stroke-width":1.5}));return{...An,playMarker:()=>{const V=x();lo.forEach(ee=>ee(V)),ye(le,"transform","translate("+(G+ce*V)+" 0)"),_(n).forEach((ee,fe)=>ye(ue[fe],"cy",H-ee*Fe))}}}if(d("field")&&!n.diagnostic){const{shafts:O,heads:I}=z(de,j,ce,F);Ne(Pe,"path",{"data-field":"shafts",d:O,...gr("field")}),Ne(Pe,"path",{"data-field":"heads",d:I,fill:v("field"),opacity:e.styles.field.alpha/100}),Cr&&Pe.append(Cr)}for(const{path:O,index:I}of zt){const Z=et?pf(O,w,Bn):O;Xo(Z.map(Yo),"orbits",{arrows:!0,index:I,fractions:n.fractions?.(Z)})}if(ci)for(const{node:O,d:I}of ci.values())ye(O,"d",I);if(d("trace")&&n.track.length>=2){const O=vn(n.track);Xo(O.map(Yo),"trace",{arrows:!0,fractions:n.fractions?.(O)})}const li=[];function ip(O,I,Z,X){const W=O-$/2,Q=I-Te-(T-Te-xt)/2,le=W<0?-1:1,ue=Q<0?-1:1,ae=Math.abs(W)>Math.abs(Q)*1.3,V=le*(Z/2+7),ee=ue*(X/2+7),fe=ue*(X+1),ve=ae?[[V,0],[V,fe],[V,-fe],[0,ee]]:[[0,ee],[0,ee+fe],[V,0],[V,fe]];ve.push([0,-ee],[-V,0],[-V,fe],[V,-fe],[-V,-fe]);let te=[],be=1/0;for(const[rn,Ce]of ve){const ze=ke(O+rn,Z/2+3,$-Z/2-3),me=ke(I+Ce,Te+X/2,T-X/2-3);let Be=Math.hypot(ze-O-rn,me-I-Ce);for(const Se of li){const _e=(Z+Se.w)/2-Math.abs(ze-Se.x),mn=(X+Se.h)/2-Math.abs(me-Se.y);_e>.01&&mn>.01&&(Be+=100+_e*mn)}if(co.some(([Se,_e])=>Math.abs(ze-Se)<Z/2+6&&Math.abs(me-_e)<X/2+6)&&(Be+=80),Be<be&&(te=[ze,me],be=Be),be===0)break}return te}function Mc(O,I,Z,X,W,Q,le,ue=.88){const ae=Zt(O,I,Z,X,Q,"middle",{"font-family":lp+", Gentium, serif","font-weight":Tc[W].weight,"font-kerning":"none",[Tc[W].attribute]:"",opacity:e.styles[W].alpha/100});let V=ae.getBBox();if(V.width>$*.37&&(ye(ae,"font-size",Math.max(9,X*($*.37)/V.width)),V=ae.getBBox()),W==="payoffLabels"&&!j){const[fe,ve]=ip(O,I,V.width+7,V.height+4);ye(ae,"x",fe),ye(ae,"y",ve),V=ae.getBBox()}else(V.x<5||V.x+V.width>$-5)&&(ye(ae,"x",ke(O,V.width/2+5,$-V.width/2-5)),V=ae.getBBox());const ee=Ne(null,"rect",{x:V.x-3.5,y:V.y-1,width:V.width+7,height:V.height+2,rx:3,fill:le,opacity:ue*e.styles[W].alpha/100});Pe.insertBefore(ee,ae),li.push({x:V.x+V.width/2,y:V.y+V.height/2,w:V.width+7,h:V.height+4})}const ap=O=>n.at===O.join(",");d("start")&&n.seeds.forEach(O=>{(!ap(O)||!d("trace"))&&Lt(de(O),"start",{},Zr(O))}),d("border")&&n.corners.forEach((O,I)=>{const X=nt&&Fr.every(([W,Q])=>!W.includes(I)||Q<-1e-7)?.31:mr?.24+.76*Ko(hr[I]):1;Lt(de(O),"border",{"data-corner":I,opacity:X*e.styles.border.alpha/100},Zr(O),2.2)});for(const O of ii)for(const I of O.vertices){const Z=St(I);Lt(de(Z),"sink",{"data-sink-vertex":I},Zr(Z))}const fi=.9,Qo=new Map;if(d("ne")){for(const O of n.sets)if(!O.area)for(const I of[O.points[0],O.points.at(-1)])Qo.set(I.join(","),I)}function zc(O,I){for(const Z of O){if(I==="rest"&&d("ne")&&n.sets.includes(Z))continue;if(Z.area){if(Z.region==="ruled"){const ae=Z.points.map(de),V=Me(ae.length/2-1).map(ee=>{const fe=ae[ee],ve=ae[ee+1],te=ae.at(-ee-2),be=ae.at(-ee-1);return"M"+((ve[0]-fe[0])*(be[1]-fe[1])<(ve[1]-fe[1])*(be[0]-fe[0])?[fe,be,te,ve]:[fe,ve,te,be]).join("L")+"Z"});Ne(Pe,"path",{d:V.join(""),fill:v(I),opacity:.154*e.styles[I].alpha/100,"pointer-events":"none","data-region":I}),Ne(Pe,"polygon",{points:ae.join(" "),fill:"none",stroke:v(I),"stroke-width":1.5,opacity:.7*e.styles[I].alpha/100,"pointer-events":"none"});continue}const ue=Z.region==="prism"||Z.region==="cube"?Fr.map(([ae])=>ae.map(St)):[Z.points];for(const ae of ue)Ne(Pe,"polygon",{points:ae.map(V=>de(V).join(",")).join(" "),fill:v(I),...Z.region==="polygon"?{stroke:v(I),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:(Z.region==="polygon"?.7:.08)*e.styles[I].alpha/100,"pointer-events":"none","data-region":I});continue}const X=Math.max(2,e.styles[I].size*.69),W=(!j&&Z.points.length===2?Me(97).map(ue=>Z.at(ue/96)):Z.points).map(Yo),Q=(e.styles.ne.size*fi*1.05+X/2)*F+1;for(const ue of Qo.values()){if(ue!==Z.points[0]&&ue!==Z.points.at(-1)&&!Z.contains?.(ue))continue;const ae=Yo(ue);for(let V=1;V<W.length;V++){const ee=W[V-1],fe=W[V];Pc(ae,ee,fe)>Q||(ee[2]=Math.min(ee[2],ae[2]),fe[2]=Math.min(fe[2],ae[2]))}}const le=nt&&Z.edge&&Pi(Fr,...Z.edge)<0;Xo(W,I,{width:X,rear:le})}}if(e.rest&&d("rest")&&(zc(n.restSets,"rest"),n.rest.forEach(O=>Lt(de(O),"rest",{},Zr(O)))),d("ne")){zc(n.sets,"ne");for(const O of Qo.values())Lt(de(O),"ne",{"data-equilibrium":"endpoint"},Zr(O),fi);n.ne.forEach(O=>Lt(de(O),"ne",{},Zr(O)))}if(nt&&S1(nt,lo),Cr)for(const O of[...uo.keys()].sort((I,Z)=>I-Z))Cr.append(uo.get(O));mt.length&&Pe.append(...mt,...hc);const pi=n.corners.map(O=>de(O));function di(O,I){const Z=de(O);pi.push(Z);const X=2*(I*F+2);li.push({x:Z[0],y:Z[1],w:X,h:X})}if(d("weight")||Un){if(d("ne")){for(const O of n.ne)di(O,e.styles.ne.size);for(const O of Qo.values())di(O,e.styles.ne.size*fi)}d("trace")&&e.styles.trace.initial&&di(e.p,e.styles.start.size)}const Sc=n.edges.map(([O,I])=>[de(St(O)),de(St(I))]);function Pc(O,I,Z){const X=[Z[0]-I[0],Z[1]-I[1]],W=[O[0]-I[0],O[1]-I[1]];return Zn(O,fn(I,Z,ke(Ot(X,W)/Math.max(1e-8,Ot(X,X)))))}if(d("response")||d("weight"))for(const[O,{from:I,to:Z,strict:X,weight:W}]of n.preferences.entries()){const Q=de(St(I)),le=de(St(Z)),ue=Zn(Q,le);if(ue<5)continue;const ae=Math.min(e.styles.response.size,ue*.34/F);if(d("response")&&X){const V=fn(Q,le,(d("weight")?.36:.5)+ae*F*.43/ue),ee=!l()&&xc(I,Z),fe=kc(Q,V,"response",ae,v(ee?"sink":"response"));if(ye(fe,"data-preference",I+"-"+Z),ee&&(ye(fe,"d","M-3.7 0 L-5 1.65 L0 0 L-5 -1.65 Z"),ye(fe,"data-sink-arrow",I+"-"+Z)),!j){const ve=Pi(Fr,I,Z),te=ee?yc:si;ye(fe,"opacity",e.styles.response.alpha/100*te(I,Z,ve)),Cr&&ve<0&&Pe.insertBefore(fe,Cr)}}if(d("weight")){const V=W,ee=ke(e.styles.weight.size*F,11,20),ve=[d("response")&&X?.65:.5,.57,.73,.81,.21,.45,.28].map(ze=>fn(Q,le,ze)),te=ze=>Math.min(...pi.map(me=>Zn(ze,me))),be=ve.filter(ze=>te(ze)>ee*(1.15+.46*V.length)),Ce=be.find(ze=>Sc.every(([me,Be],Se)=>O===Se||Pc(ze,me,Be)>ee*.87)&&(!d("response")||!X||Zn(ze,fn(Q,le,.36))>ae*F*.58+ee*.55))??be[0]??ve.reduce((ze,me)=>te(ze)>=te(me)?ze:me);pi.push(Ce),Mc(Ce[0],Ce[1],V,ee,"weight",v("weight"),Ue("paper"),.86)}}if(Un){const O=Me(n.corners.length);j||O.sort((I,Z)=>hr[Z]-hr[I]);for(const I of O){const Z=n.corners[I],[X,W]=de(Z),Q=n.payoffLabels[I],le=a()?Mt*(Z[1]?-1:1):Rt?Mt*(I?1:-1):0;Mc(X,j?ke(W+le,Gn,T-Gn):W,Q,Gn,"payoffLabels",v("payoffLabels"),Ue("paper"),.84)}}const Oc=de(e.p);j||E(tn,P,Sc),d("trace")&&e.styles.trace.initial&&n.active&&Lt(Oc,"lead",{"data-dot":!0,"data-start":"highlight"});let fo=null;if(d("tracker")&&n.active&&d("trace")){fo=Lt(Oc,"tracker",{"data-dot":!0});const O=Ne(null,"circle",{r:e.styles.tracker.size*F*2.1,fill:v("tracker"),opacity:.15});fo.prepend(O)}return{...An,playMarker:()=>{const O=x();lo.forEach(I=>I(O)),fo&&(ye(fo,"visibility",O===0?"hidden":"visible"),ye(fo,"transform","translate("+un(de(_(n)))+")"))}}}function Co(e){const n=e.map(s=>{const[i,c="0"]=String(s).split("e"),[a,u=""]=i.split(".");return{mantissa:BigInt(a+u),power:Number(c)-u.length}}),t=Math.min(...n.map(s=>s.power));return{scaled:n.map(({mantissa:s,power:i})=>s*10n**BigInt(i-t)),exponent:t,value:s=>t?+(s+"e"+t):Number(s)}}function so(e){return Co(e).scaled}function Zo(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function Sn(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function Ro(e,n,t){if(e===0)return Sn(n,t[2],t[1]);if(n===0)return Sn(e,t[2],t[0]);if(e+n===1)return Sn(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const c=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*c?0:i}const Oi=[0,1,2];function N1([e,n]){const t=Co(e),r=Co(n),o=t.exponent>=-15&&t.scaled.every(l=>Math.abs(Number(l))<=Number.MAX_SAFE_INTEGER/4)?10**-t.exponent:1,s=l=>Oi.map(p=>Oi.map(f=>{const m=t.scaled[2*p+l]-t.scaled[2*f+l];return o===1?t.value(m):Number(m)})),i=s(0),c=s(1),a=Oi.map(l=>r.value(r.scaled[2*l+1]-r.scaled[2*l]));return{left:i,right:c,scale:o,g:a,difference:(l,p,f)=>Sn(f,i[l][p],c[l][p])/o}}function Ys(e,n,t,r){const o=[];function s(u){const l=[],p=[],f=[];for(const m of e(u))f.some(d=>n(d,m))||f.push(m);for(const m of f){if(f.some(h=>h!==m&&n(h,m)))continue;const d=t(m);if(d){l.push(d);continue}const y=o.find(h=>n(h.region,m)&&n(m,h.region))?.group??r(m,u);u&&o.push({region:m,group:y}),p.push(y)}return{points:l,sets:p}}const{points:i,sets:c}=s(!0);let a;return{ne:i,sets:c,supportTies:()=>a??=s(!1)}}const Mu=[0,1,"both"];function zu(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),c=s(r);if(i&&c)return[0,1];if(t===r)return;const a=t===0?0:r===0?1:t/(t-r);if(i)return[0,a];if(c)return[a,1];if(n==="both"&&t<0!=r<0)return[a,a]}function I1(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function $1(e,n,t){const r=[];for(const o of Mu)for(const s of Mu){const i=zu(o,s,e[1],n[1],t),c=zu(s,o,e[0],n[0],t);!i||!c||r.push([i,c])}return r}const Ei=e=>String(Number(e.toPrecision(8)));function j1(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,c=e.map(([u,l],p)=>{const f=p?"y":"x";return u===l?f+" = "+Ei(u):Ei(u)+" ≤ "+f+" ≤ "+Ei(l)}).join(", "),a=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:c,at:a,points:i?[a(0,0),a(1,0),a(1,1),a(0,1)]:[a(0),a(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function T1(e,n){return Ys(t=>$1(e,n,t),I1,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,j1)}const A1=[0,1,"both"],ea=[0,1,2],F1=[[1,0],[0,1],[0,0]];function bf(e,n,t,r,o=7,s=3){const i=[];for(let c=1;c<8;c++){if(c&~o)continue;const a=ea.filter(f=>c&1<<f),u=a[0];let l=0,p=1;for(const f of ea){if(f===u||!(o&1<<f))continue;const m=a.includes(f);if(!m&&!r)continue;const d=e[u][f],g=n[u][f];if(d===0&&g===0)continue;if(d<0&&g<0||m&&d>0&&g>0){l=2;break}if(!m&&d>=0&&g>=0)continue;const y=d===0?0:g===0?1:d/(d-g);(m||d<0)&&(l=Math.max(l,y)),(m||g<0)&&(p=Math.min(p,y))}if(!(l>p))for(const f of A1){if(s!==3&&(f==="both"||!(s&1<<f)))continue;const m=f==="both"?l:Math.max(l,f),d=f==="both"?p:Math.min(p,f);if(m>d)continue;const g=h=>f==="both"?h===0:!r||s!==3||(f===1?h>=0:h<=0),y=[];for(const h of a)if(g(t[h])&&y.push({xy:F1[h],support:1<<h,gain:t[h]}),!(s!==3||!r&&f!=="both"))for(const b of a){if(b<=h||!(t[h]<0&&t[b]>0||t[b]<0&&t[h]>0))continue;const v=t[b]/(t[b]-t[h]);y.push({xy:[h===0?v:0,h===1?v:b===1?1-v:0],support:1<<h|1<<b,gain:0})}y.length&&i.push({vertices:y,lo:m,hi:d,mask:c,accepts:g})}}return i}function C1(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function Z1(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:c}=e,a=r.map(w=>w.xy),u=a.length,l=u===3&&o<s,p=u>=3||u===2&&o<s;if(u>=3&&!l){const w=[0,1].map(z=>a.reduce((S,E)=>S+E[z],0)/u),k=([z,S])=>Math.atan2(S-w[1],z-w[0]);a.sort((z,S)=>k(z)-k(S))}const f=(w,k=w,z=k)=>{let S=a[0];u>1&&(S=fn(S,a[1],w)),u>2&&(S=fn(S,u===3?a[2]:fn(a[3],a[2],w),k));const[E,P]=S,N=u===1?w:l?z:k;return[E,i&4?Math.min(1-E,P):1-E,o+(s-o)*N]},m=a.map(w=>[...w,o]),d=a.map(w=>[...w,s]),g=o===s?m:[...m,...l?d:d.reverse()],y=w=>String(Number(w.toPrecision(8))),h=w=>"("+w.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let v;l?v="All strategy profiles":u===1?v="(p, q) = "+h(a[0])+", "+b:u===2&&p?v="(p, q) on "+h(a[0])+" – "+h(a[1])+", "+b:u===2?v=h(g[0])+" – "+h(g[1]):(v="y = "+y(o),t&&n.some(w=>w!==0)&&(v+=o?", Right is optimal":", Left is optimal"));const x=ea.filter(w=>r.some(k=>k.support&1<<w));let _;return x.length===1?_=[2*x[0],2*x[0]+1]:x.length===2&&o===s&&(o===0||o===1)&&(_=[2*x[0]+o,2*x[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(p?" surface":" segment"),formula:v,at:f,points:g,area:p,region:l?"prism":p?"polygon":void 0,edge:_,contains:([w,k,z])=>o<=z&&z<=s&&w>=0&&k>=0&&w+k<=1&&(w===0||!!(i&1))&&(k===0||!!(i&2))&&(w+k===1||!!(i&4))&&c(Ro(w,k,n))}}function R1(e,n,t){return Ys(r=>bf(e,n,t,r),C1,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>Z1(r,t,o))}const lt={n:0n,d:1n},Xs={n:1n,d:1n},Ln=[lt,Xs],Va={num:[0n,1n],den:[1n,0n]},Et=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),Kt=e=>Zo(e.n,e.d),Kn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),Bo=(e,[n,t]=Ln)=>Kn(n,e)<=0&&Kn(e,t)<=0;function yf(e,n){const t=Kn(e[0],n[0])>0?e[0]:n[0],r=Kn(e[1],n[1])<0?e[1]:n[1];if(Kn(t,r)<=0)return[t,r]}const Ka=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function vf(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function jt(e,n){const t=vf(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function na(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=so([t,1]);return jt((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const wf=([e,n,t,r])=>[e,t,n,r],Ft=([e,n],t)=>e*t.d+n*t.n,Rn=([e,n,t,r],o)=>[Ft([e,n],o),Ft([t,r],o)],L1=([e,n])=>n?jt(-e,n):void 0;function Pt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Ln:void 0;const r=jt(-e,n);if(!t&&e>=0n&&e+n>=0n)return Ln;if(Bo(r))return t?[r,r]:n>0n?[r,Xs]:[lt,r]}function Wa(e){const n=Ln.slice();for(const t of e){const r=L1(t);r&&Bo(r)&&!n.some(o=>!Kn(r,o))&&n.push(r)}return n.sort(Kn)}function ta([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return Et(t?jt(-e,t):jt(-n,r));const o=[e,n,t,r].reduce(vf)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function Nn(e,n){return jt(Ft(e.num,n),Ft(e.den,n))}function Su(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=so([r?t+o:t-o,1]),c=Ft(n.den,e[0])>0n===r?1n:-1n,a=Pt([c*(s*n.den[0]-i*n.num[0]),c*(s*n.den[1]-i*n.num[1])],!1);return a&&yf(e,a)}const ra=(e,n)=>!!Ft(e.den,n)&&Bo(Nn(e,n));function kf({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function D1(e,n,t){const r=[0n,0n,0n];function o(s,[i,c],[a,u]){r[0]+=s*i*a,r[1]+=s*(i*u+c*a),r[2]+=s*c*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function Pu(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function q1([e,n,t],r){if(!t)return n?[jt(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[jt(-n,2n*t)];let s=Pu(o),i=1n;if(s*s!==o){const c=u=>u.toString(2).length,a=64+2*Math.max(...r.flat().map(c))+Math.max(c(t),c(n));i<<=BigInt(a),s=Pu(o*i*i)}return[-s,s].map(c=>jt(-n*i+c,2n*t*i))}const gs="xyz",oa=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(Kt(e));function Ou(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+gs[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?oa({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function U1(e,n,t){const o=Me(97).map(s=>na(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,c],den:[a,u]}=s,l={num:[-i,a],den:[c,-u]},p=Nn(s,n),f=Nn(s,t);for(let m=1;m<96;m++)o.push(Nn(l,na(p,f,m/96)))}return o.sort(Kn).filter((s,i)=>!i||Kn(s,o[i-1]))}function G1({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],c=i.some(b=>b.some(v=>v.den[1])),a=!!o,u=(b,v)=>b.map(x=>Kt(Nn(x,v))),l=(b,v=b)=>{const x=na(n,t,b),_=u(r,x);return o?_.map((w,k)=>r[k]===o[k]?w:w*(1-v)+Kt(Nn(o[k],x))*v):_},p=[oa(n)+" ≤ "+gs[e]+" ≤ "+oa(t)],f=[];for(const[b,v]of r.entries()){if(b===e)continue;const x=o?.[b]??v,_=Ou(v,e),w=x===v?gs[b]+" = "+_:_+" ≤ "+gs[b]+" ≤ "+Ou(x,e);v.num[1]||v.den[1]||x.num[1]||x.den[1]?f.push(w):p.push(w)}const m=c?U1(i.flat(),n,t):[n,t],d=m.map(b=>u(r,b));o&&d.push(...m.reverse().map(b=>u(o,b)));const g=([b,v,x])=>4*b+2*v+x,y=!a&&d[0].every((b,v)=>v===e||(b===0||b===1)&&d.at(-1)[v]===b),h=o&&r.some((b,v)=>b===o[v]&&b.den[1]);return{name:(s?"Nash":"Rest")+(a?" surface":c?" curve":" segment"),formula:p.join(", "),equations:f,area:a,region:a?h?"ruled":"polygon":void 0,at:l,points:d,edge:y?[g(d[0].map((b,v)=>v===e?0:b)),g(d[0].map((b,v)=>v===e?1:b))]:void 0,contains:b=>{if(b[e]<Kt(n)||b[e]>Kt(t))return!1;let v=[n,t];for(let x=0;x<3;x++){if(!(b[x]>=0&&b[x]<=1))return!1;const _=r[x],w=o?.[x]??_;if(!_.num[1]&&!_.den[1]&&!w.num[1]&&!w.den[1]){if(b[x]<Kt(Nn(_,n))||b[x]>Kt(Nn(w,n)))return!1;continue}if(v=Su(v,_,b[x],!0),v&&(v=Su(v,w,b[x],!1)),!v)return!1}return!0}}}function B1(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:Me(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const Er=[0,1,2],As=e=>Er.filter(n=>n!==e),Yr=(e,n,t)=>n<t?e:wf(e),Fs=e=>!e.some(Boolean),J1=[0n,0n,0n,0n],st=([e,n])=>!Kn(e,n);function Qs(e){return{axis:0,range:[e[0],e[0]],lower:e.map(Et)}}function vr(e,n,t){const r=t.map(Et);return r[e]=Va,{axis:e,range:n,lower:r}}function sa(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function V1(e,n){const t=n[e.axis];return Bo(t,e.range)?e.lower.every((r,o)=>{const s=Kn(Nn(r,t),n[o]);return e.upper?s<=0&&Kn(n[o],Nn(e.upper[o],t))<=0:!s}):!1}function K1(e,n){const[t,r]=n.range,o=st(n.range)?[t]:[t,r,Ka(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(c=>V1(e,i.map(a=>Nn(a,c)))))}function W1(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):J1;for(const o of Ln)for(const s of Ln)for(const i of Ln){const c=[o,s,i];Er.every(a=>{const[u,l]=As(a);return Ft(Rn(r(a,c[a]),c[u]),c[l])>=0n})&&t.push(Qs(c))}for(const o of Er){const[s,i]=As(o);for(const c of Ln)for(const a of Ln){if(Ft(Rn(e[o],c),a))continue;const u=Rn(Yr(r(s,c),i,o),a),l=Rn(Yr(r(i,a),s,o),c);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const p=Pt(u,!1),f=Pt(l,!1);if(!p||!f)continue;const m=yf(p,f);if(m){const d=[lt,lt,lt];d[s]=c,d[i]=a,t.push(vr(o,m,d))}}}for(const o of Er)for(const s of Ln)t.push(...ia(e,o,s,r(o,s),!1));for(const o of H1(e))o.lower.some((i,c)=>(!o.upper||i===o.upper[c])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*xf(e,n){const t=Wa(n.flatMap(kf)),r=o=>n.every(s=>ra(s,o));for(const[o,s]of t.entries())r(s)&&(yield Qs(n.map(i=>Nn(i,s)))),o&&r(Ka(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*ia(e,n,t,r,o){const[s,i]=As(n),c=Pt(Rn(Yr(e[i],n,s),t),!0),a=Pt(Rn(Yr(e[s],n,i),t),!0);if(!c||!a)return;const u=[lt,lt,lt];if(u[n]=t,u[s]=c[0],u[i]=a[0],st(c)&&st(a)){const h=Ft(Rn(r,u[s]),u[i]);(o?!h:h>=0n)&&(yield Qs(u));return}if(st(c)||st(a)){const h=Pt(st(c)?Rn(r,u[s]):Rn(wf(r),u[i]),o);h&&(yield vr(st(c)?i:s,h,u));return}const[l,p,f,m]=r,d=h=>sa(vr(s,h,u),i,Et(lt),Et(Xs));if(Fs(r)||!o&&[l,l+p,l+f,l+p+f+m].every(h=>h>=0n)){yield d(Ln);return}const g=ta(r);if(!g){const h=Pt([l,p],o);if(!h)return;u[s]=h[0],yield st(h)?vr(i,Ln,u):d(h);return}const y=Wa([[l,p],[l+f,p+m]]);if(o){const h=u.map(Et);h[s]=Va,h[i]=g,yield*xf(s,h)}for(const[h,b]of y.entries()){const v=Rn(r,b);if(o?!v.some(Boolean):h===0||h===y.length-1){const z=Pt(v,o);u[s]=b,z&&(yield vr(i,z,u))}if(!h||o)continue;const x=[y[h-1],b],_=Pt(Rn(r,Ka(...x)),!1);if(!_)continue;const w=z=>!z.n||z.n===z.d?Et(z):g,k=vr(s,x,u);st(_)?(k.lower[i]=w(_[0]),yield k):yield sa(k,i,w(_[0]),w(_[1]))}}function*H1(e){const n=Er.filter(f=>!Fs(e[f]));if(n.length===1){const f=n[0];for(const m of ia(e,f,lt,e[f],!0))yield st(m.range)?vr(f,Ln,m.lower.map(d=>Nn(d,m.range[0]))):sa(m,f,Et(lt),Et(Xs));return}const t=Er.find(f=>Fs(e[f]))??1,[r,o]=As(t),s=Yr(e[o],t,r),i=Yr(e[r],t,o),c=([f,m,d,g])=>[[f,m],[d,g]];for(const f of Wa([...c(s),...c(i)]))(!Rn(s,f).some(Boolean)||!Rn(i,f).some(Boolean))&&(yield*ia(e,t,f,e[t],!0));const a=ta(s),u=ta(i);if(!a||!u)return;const l=Er.map(f=>f===t?Va:f===r?a:u),p=D1(e[t],a,u);if(!p.some(Boolean))yield*xf(t,l);else for(const f of q1(p,l.flatMap(kf)))Bo(f)&&ra(a,f)&&ra(u,f)&&(yield Qs(l.map(m=>Nn(m,f))))}function Y1(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every(Fs)?B1():Ys(t=>W1(n,t),K1,t=>st(t.range)?t.lower.map(r=>Kt(Nn(r,t.range[0]))):void 0,G1)}const Qt=[0,1,2],X1=Qt.map(e=>Qt.map(n=>BigInt(e===n))),wo=([e,n,t])=>e+n+t,aa=e=>e.map(n=>Zo(n,wo(e)));function Eu(e,n,t=7){const r=[];for(let o=1;o<8;o++){if(o&~t)continue;const s=p=>!!(o&1<<p),i=Qt.find(s),c=Qt.filter(p=>t&1<<p).map(p=>({row:Qt.map(f=>e[3*i+f]-e[3*p+f]),tie:s(p)})).filter(({row:p,tie:f})=>(n||f)&&p.some(Boolean)),a=p=>p.every((f,m)=>f===0n||f>0n&&s(m))&&c.every(({row:f,tie:m})=>{const d=f[0]*p[0]+f[1]*p[1]+f[2]*p[2];return m?d===0n:d>=0n}),u=[...X1,...c.map(p=>p.row)],l=[];for(const[p,[f,m,d]]of u.entries())for(const[g,y,h]of u.slice(0,p)){let b=[m*h-d*y,d*g-f*h,f*y-m*g];wo(b)!==0n&&(wo(b)<0n&&(b=b.map(v=>-v)),a(b)&&(l.some(v=>b.every((x,_)=>x*wo(v)===v[_]*wo(b)))||l.push(b)))}l.length&&r.push({vertices:l,accepts:a})}return r}function Q1({vertices:e},n){const t=e.map(aa),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,p=l)=>fn(fn(r,o,l),s,p),contains:l=>l.every(p=>p>=0&&p<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(p=>Number(p.toPrecision(8))).join(", ")+")"),c=l=>fn(r,o,l),a=r.map((l,p)=>Math.abs(l-o[p])),u=a.indexOf(Math.max(...a));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:c,contains:l=>{const p=(l[u]-r[u])/(o[u]-r[u]);return p>=0&&p<=1&&c(p).every((f,m)=>Math.abs(f-l[m])<=1e-14)}}}function eb(e){const{scaled:n,exponent:t}=Co(e),r=(s,i,c)=>n[3*s+c]-n[3*i+c],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,restrictedNash:s=>Eu(n,!0,s).map(i=>i.vertices.map(aa)),differences:Qt.map(s=>Qt.map(i=>Qt.map(c=>o(r(s,i,c))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,...Ys(s=>Eu(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?aa(s[0]):void 0,Q1)}}function nb(e,n,t){const{actions:r,slots:o}=pt(e),s=e==="simplex",i=Me(s?9:o()),c=i.map(l=>1<<l);function a(l,p,f){f>=0&&(c[l]|=1<<p),f<=0&&(c[p]|=1<<l)}if(s){const[l]=n;for(let p=0;p<3;p++)for(let f=p+1;f<3;f++)for(let m=0;m<3;m++){const d=l[3*f+m]-l[3*p+m];a(3*p+m,3*f+m,d),a(3*m+p,3*m+f,d)}}else for(const[l,p,f]of t)a(l,p,f);for(const l of i)for(const p of i)c[p]&1<<l&&(c[p]|=c[l]);const u=[];for(const l of new Set(c)){const p=i.filter(h=>l&1<<h);if(p.some(h=>c[h]!==l))continue;const f=p.map(h=>s?[Math.floor(h/3),h%3]:r(h)),m=p.length===i.length,d=s?Me(3).filter(h=>p.includes(4*h)):p,g=[];for(const[h,b]of t)!d.includes(h)||!d.includes(b)||s&&!(p.includes(3*h+b)&&p.includes(3*b+h))||g.push([h,b]);const y=Ki[e].filter(h=>s?m:h.every(b=>d.includes(b)));u.push({profiles:f,vertices:d,edges:g,faces:y,whole:m})}return u}function tb({kind:e,payoffs:n}){const t=n.map(E=>E.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:c,slots:a}=pt(e),u=Me(a()).map(i),l=(E,P,N)=>E[2*P]*(1-N)+E[2*P+1]*N;function p(E){const[P,N,$]=E,[T,j]=t;if(s())return[[T[0]*P+T[1]*N+T[2]*$,T[3]*P+T[4]*N+T[5]*$,T[6]*P+T[7]*N+T[8]*$]];if(r())return[[l(T,0,N),l(T,1,N)],[j[0]*(1-P)+j[2]*P,j[1]*(1-P)+j[3]*P]];if(o()){const F=Math.max(0,1-(P+N));return[[l(T,0,$),l(T,1,$),l(T,2,$)],[j[0]*P+j[2]*N+j[4]*F,j[1]*P+j[3]*N+j[5]*F]]}const C=E.map(()=>[0,0]),A=E.length;for(let F=0;F<2**A;F++){const R=u[F];for(let q=0;q<A;q++){let J=t[q][F];for(let Y=0;Y<A;Y++)q!==Y&&(J*=R[Y]?E[Y]:1-E[Y]);C[q][R[q]]+=J}}return C}const f=r()||e==="cube"?Co(t.flat()):void 0,m=e==="prism"?N1(t):void 0,d=[[],[],[]];function g(E,P,N){if(m)return E?m.g[P>>1]:m.difference(N>>1,P>>1,P%2);const{scaled:$,value:T}=f,j=a()*E,C=$[j+N]-$[j+P];return d[E].push(C),T(C)}const y=e==="simplex"?eb(t[0]):void 0;function h(){const E=[];for(let P=0;P<a();P++)for(let N=P+1;N<a();N++){if(y){E.push([P,N,y.midpoint(P,N),0]);continue}const $=u[P],T=u[N],j=Me($.length).filter(C=>$[C]!==T[C]);if(j.length===1){const C=j[0];E.push([P,N,g(C,P,N),C])}}return E}const b=Me(a()).map(c),v=h(),x=E=>String(we(E,3)||Number(E.toPrecision(3))),_=b.map((E,P)=>s()?x(t[0][4*P]):"("+t.map(N=>x(N[P])).join(", ")+")"),w=v.map(([E,P,N])=>({from:N<0?P:E,to:N<0?E:P,strict:N!==0,weight:x(Math.abs(N))})),k=e==="square"||e==="cube"?t.map((E,P)=>v.filter(([,,,N])=>N===P).map(([,,N])=>N)):[],z=nb(e,t,v),S={matrices:t,payoffs:p,corners:b,edges:v,payoffLabels:_,preferences:w,binaryGains:k,sinks:z};if(e==="square"){const E=k.map(N=>N[0]),P=k.map(N=>N[1]);return{...S,kind:e,low:E,high:P,...T1(E,P)}}if(e==="prism"){const E=m;return{...S,kind:e,gains:E,...R1(E.left,E.right,E.g)}}return e==="cube"?{...S,kind:e,exactGains:()=>d,...Y1(d)}:{...S,kind:e,...y}}const Br=e=>Math.log(e)-Math.log1p(-e),_r=7200,_f=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function Le(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function Mf(e,n){return(t,r,o,s=0)=>{const i=e(r,s),c=n(t,s),a=e(r+o*c/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),p=n(t+o*a/2,s+o/2),f=e(r+o*p,s+o),m=n(t+o*l,s+o);return[t+o*(i+2*a+2*l+f)/6,r+o*(c+2*u+2*p+m)/6]}}function Ha(e,n,t,r,o=1/64,s){const[i,c]=s?.mass??[e[0],1-e[0]],a=e.at(-1),u=s?Math.log(i)-Math.log(c):Br(i),l=(x,_)=>s?s.lift(Le(x),Le(-x),_):[Le(x),_],p=Sn(a,t[0],r[0]),f=s&&i===1?Sn(c,r[1],t[1]):Sn(i,t[1],r[1]),m=i===0||c===0||t[0]===0&&r[0]===0,d=a===0||a===1||t[1]===0&&r[1]===0;if((m||p===0)&&(d||f===0))return()=>e;if(m||d||t[0]===r[0]&&t[1]===r[1]){const x=Br(a);return _=>{if(_<=0)return e;const w=Math.min(_,n),k=d?a:Le(x+w*f);return m?s?s.lift(i,c,k):[i,k]:l(u+w*p,k)}}const g=(a===c||i<1&&i===1-a)&&t[0]===-r[1]&&r[0]===-t[1],y=x=>Sn(Le(x),t[0],r[0]),h=x=>g?-y(-x):Sn(Le(x),t[1],r[1]),b=_f(t,r),v=b>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return zf(e,n,o,b,[u,g?-u:Br(a)],y,h,(x,_)=>l(x,Le(_)),v)}function zf(e,n,t,r,o,s,i,c,a=!1){const u=Mf(s,i),l=s(o[1],0),p=i(o[0],0),f=Math.abs(l)>=Math.abs(p)?m=>(m[0]-o[0])*Math.sign(l):m=>(m[1]-o[1])*Math.sign(p);return Lo(e,n,t,r,o,(m,d,g)=>u(m[0],m[1],d,g),(m,d)=>c(m[0],m[1],d),a?f:void 0)}function Xr(e){return(n,t)=>{const r=(a,u)=>n.map((l,p)=>l+u*a[p]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),c=e(r(i,t));return n.map((a,u)=>a+t*(o[u]+2*s[u]+2*i[u]+c[u])/6)}}function Lo(e,n,t,r,o,s,i,c){c&&(t=Math.min(t,1/r));const a=c?1e-13:1e-10;function u(l,p,f){const m=s(l,p,f);if(p*r<=(c?1/256:1/32))return m;const d=p/2,g=s(l,d,f),y=s(g,d,f+d);if(m.every((b,v)=>Math.abs(b-y[v])<=a))return y;const h=u(l,d,f);return u(h,d,f+d)}return ei(e,n,t,o,u,i,c)}function Ya(e,n,t){for(;e>t&&n/e<=6400;)e/=2;return e}const Sf=Symbol("orbit deadline");let Jr;function rb(e,n){const t=Jr;try{return Jr=e===1/0?void 0:{deadline:performance.now()+e,checks:0},n()}catch(r){if(r!==Sf)throw r}finally{Jr=t}}function ir(){if(Jr&&Jr.checks++%8===0&&performance.now()>=Jr.deadline)throw Sf}function ei(e,n,t,r,o,s,i){const c=Math.floor(n/t),a=[r];let u;for(let p=0;p<c;p++){if(ir(),a.push(o(a[p],t,p*t)),!i||i(a[p])>=0||i(a[p+1])<0)continue;let f=0,m=t;for(let d=0;d<48;d++){const g=(f+m)/2;i(o(a[p],g,p*t))<0?f=g:m=g}u=p*t+m;break}const l=p=>{if(p<=0)return e;ir();let f=Math.min(p,n);u&&f>u&&(f%=u);const m=Math.floor(f/t),d=f-m*t;return s(d?o(a[m],d,m*t):a[m],f)};return l.period=u,l}function ob([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function sb(e,n,t,r,o){return Hn(e,n,s=>Ha(s,e,t,r),Math.max(18,9*_f(t,r)),o)}function Hn(e,n,t,r=18,o=!1){const s=r*e>_r,i=Math.ceil(Math.min(_r,r*e)/n),c=n*i,a=new WeakMap;function u(f){const m=t(f),d=Array.from({length:n+1},(g,y)=>m(e*(y/n)));return a.set(d,{at:m}),d}function l(f){const m=a.get(f);return!m||i===1?f:m.line??=Array.from({length:c+1},(d,g)=>g%i===0?f[g/i]:m.at(e*(g/c)))}function p(f){const m=a.get(f);if(!m)return f;if(m.lap)return m.lap;if(s&&m.at.period){const d=m.at.period,g=Math.min(_r,Math.ceil(r*d));m.lap=Array.from({length:g+1},(y,h)=>m.at(d*(h/g)))}else{const d=o?ob(f[0]):1/0,g=l(f);m.lap=d<e?[...g.slice(0,Math.ceil(d*c/e)),m.at(d)]:g}return m.lap}return{drawingLimited:s,drawingLimitedFor(f,m){if(!s||f.every(g=>g===f[0]))return!1;const d=!m&&a.get(f)?.at.period;return d?r*d>_r:r*e>c},sample:u,line:l,portrait:p,position:(f,m)=>a.get(f)?.at(m)??f[0]}}function Ni(e,n,t){return Sn(n,Sn(t,e[0],e[1]),Sn(t,e[2],e[3]))}const Pf=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function ni(e){const n=e.exactGains();return Pf.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(c=>c?c>0?r:2n-r:o),i=n.map(([c,a,u,l],p)=>{const[f,m]=s.filter((d,g)=>g!==p);return BigInt(t[p])*((2n-f)*((2n-m)*c+m*a)+f*((2n-m)*u+m*l))});if(i.some((c,a)=>t[a]&&c!==i[t.indexOf(1)]))return!1}return!0})}function Do(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function Of(e,n){const t=Do(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function ib(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(d,g,y)=>[Ni(t,g,y),Ni(r,d,y),Ni(o,d,g)],c=([d,g,y])=>i(d,g,y);function a(d,g){if(d.every((h,b)=>h===0||h===1||g[b]===0))return!0;if(d.some((h,b)=>h!==0&&h!==1&&Math.abs(g[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(h=>h.every((b,v)=>b===d[v]))||y.sets.some(h=>h.contains?.(d))}function u(d){const g=c(d);return a(d,g)?[0,0,0]:d.map((y,h)=>y===0||y===1?0:y*(1-y)*g[h])}function l(d,g,y,h){const[b,v]=[0,1,2].filter(k=>k!==g);function x(k){const z=[k,k,k];z[g]=d[g];const S=c(z);return[S[b],S[v]]}const _=Ha([d[b],d[v]],y,x(0),x(1),h),w=k=>{if(k<=0)return d;const z=d.slice();return[z[b],z[v]]=_(k),z};return w.period=_.period,w}const p=d=>d.map(Le);let f;function m(d,g,y=1/128){const h=c(d);if(a(d,h))return()=>d;const b=d.findIndex((k,z)=>k===0||k===1||n[z].every(S=>S===0));if(b>=0)return l(d,b,g,y);const v=d.map(Br);if(n.every(k=>k.every(z=>z===k[0])))return k=>k<=0?d:v.map((z,S)=>Le(z+Math.min(k,g)*h[S]));const x=Of(f??=ni(e),d),_=(k,z,S)=>x(i(Le(k),Le(z),Le(S)));function w(k,z){const S=k[0],E=k[1],P=k[2],N=z/2,$=_(S,E,P),T=_(S+N*$[0],E+N*$[1],P+N*$[2]),j=_(S+N*T[0],E+N*T[1],P+N*T[2]),C=_(S+z*j[0],E+z*j[1],P+z*j[2]),A=[0,0,0];for(let F=0;F<3;F++)A[F]=k[F]+z*($[F]+2*T[F]+2*j[F]+C[F])/6;return A}return Lo(d,g,y,s,x(v),w,p)}return{differences:c,field:u,solve:m,speed:s}}function ab(e,n,t){const{field:r,solve:o,speed:s}=ib(e);return{field:r,...Hn(n,t,i=>o(i,n),Math.max(18,9*s))}}const Xa=[0,1,2],ho=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function Ef({delta:e},n){const t=so(n);for(const r of Xa){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function Ii([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function cb({delta:e}){const n=Xa.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function ub(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&cb(e);function o(u){const l=u.indexOf(Math.max(...u));let p=!1;for(const m of Xa){if(!u[m]||m===l)continue;const d=n[m][l],g=ho(d,u);if(g!==0){if(Math.abs(g)>8*Number.EPSILON*ho(d.map(Math.abs),u))return!1;p=!0}}if(!p)return!0;const f=e.supportTies();return f.points.some(m=>m.every((d,g)=>d===u[g]))||f.sets.some(m=>m.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(d,g)=>u[d]*u[g]*ho(n[d][g],u),p=l(0,1),f=l(0,2),m=l(1,2);return[u[0]?p+f:0,u[1]?m-p:0,u[2]?-f-m:0]}const i=u=>{const l=Ii(u);return[ho(n[0][2],l),ho(n[1][2],l)]},c=Xr(i);function a(u,l,p=1/128){if(o(u))return()=>u;const f=Ef(e,u);if(f){let g=function([P]){const N=[0,0,0],$=Le(P);return N[y]=x*$,N[h]=_*$,N[b]=Le(-P),N};const{i:y,j:h,k:b,mass:v,a:x,b:_}=f,w=n[u[y]?y:h][b],k=x*w[y]+_*w[h],z=w[b],S=Math.log(v)-Math.log(u[b]);if(z===k)return P=>P<=0?u:g([S+Math.min(P,l)*z]);const E=Xr(([P])=>[k*Le(P)+z*Le(-P)]);return Lo(u,l,p,Math.max(Math.abs(k),Math.abs(z)),[S],E,g)}const m=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(g=>g.every(y=>y===g[0])))return g=>g<=0?u:Ii(m.map((y,h)=>y+Math.min(g,l)*n[h][2][0]));let d;if(r){const g=i(m),y=Math.abs(g[0])>Math.abs(g[1])?0:1;d=h=>(h[y]-m[y])*Math.sign(g[y])}return Lo(u,l,p,t,m,c,Ii,d)}return{field:s,solve:a,speed:t}}function lb(e,n,t){const{field:r,solve:o,speed:s}=ub(e);return{field:r,...Hn(n,t,i=>o(i,n),Math.max(18,9*s))}}const Nu=e=>[1-e,e];function He(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],Nu(n[2])]:n.map(Nu)}const fr=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]);function Qr(e,n,t,r){return(!t||e+n>1)&&(e<n?n=1-e:e=1-n),[e,n,r]}function ca(e,n){return e.kind==="prism"?Qr(n[0][0],n[0][1],n[0][2],n[1][1]):fr(e,n)}const go=(e,n,t)=>e[0]*n+e[1]*t,Iu=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function Nf(e,{player:n,action:t,base:r},o=1){const s=f=>o===1?f:f.map(m=>m*o);if(e.kind==="simplex"){const f=s(e.differences[t][r]);return m=>Iu(m[0],f)}if(e.kind==="prism"){const{difference:f,g:m}=e.gains;if(n===1){const y=s(m);return h=>Iu(h[0],y)}const d=o*f(t,r,0),g=o*f(t,r,1);return y=>go(y[1],d,g)}const[i,c,a,u]=s(e.binaryGains[n]);if(e.kind==="square")return f=>go(f[1-n],i,c);const[l,p]=[0,1,2].filter(f=>f!==n);return f=>go(f[l],go(f[p],i,c),go(f[p],a,u))}function fb([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function pb(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(fb(e).every(g=>g===0))return()=>e;const c=g=>o+i*Math.exp(-g),a=g=>i*Math.exp(-g)/c(g),u=g=>Math.min(n,g),l=Br(s);if(!o&&!i)return g=>g<=0?e:[1,0,Le(l-2*u(g))];if(r===0)return g=>{if(g<=0)return e;const y=c(u(g));return[0,o/y,Le(l-3*Math.log(y))]};if(s===0||s===1)return g=>{if(g<=0)return e;const y=u(g),h=r*Math.exp((2-4*s)*y),b=h+c(y),v=h/b;return Qr(v,o/b,i,s)};const p=Mf((g,y)=>2-4*Le(g)+a(y),(g,y)=>3*a(y)*Le(-g)-2*Le(g)),f=Math.floor(n/t),m=new Float64Array(f+1),d=new Float64Array(f+1);m[0]=Math.log(r)-Math.log(o+i),d[0]=l;for(let g=0;g<f;g++)[m[g+1],d[g+1]]=p(m[g],d[g],t,g*t);return g=>{if(g<=0)return e;const y=u(g),h=Math.floor(y/t),b=y-h*t,[v,x]=b?p(m[h],d[h],b,h*t):[m[h],d[h]],_=Le(v);return Qr(_,Le(-v)*(o/c(y)),i,Le(x))}}const db=[0,1,2];function mb({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>Math.max(...u.flat())/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function c([u,l,p]){const f=Math.max(0,1-(u+l)),m=u*l*o(0,1,p);return[m+u*f*o(0,2,p),-m+l*f*o(1,2,p),p*(1-p)*Ro(u,l,r)]}function a(u,l,p=1/128){if(c(u).every(A=>A===0))return()=>u;const[f,m,d]=u,g=[f,m,Math.max(0,1-(f+m))],y=db.filter(A=>g[A]>0),h=Br(d),b=[];for(const A of y){const F=b.find(([R])=>e[A][R]===0&&n[A][R]===0);F?F.push(A):b.push([A])}if(b.length===1){const A=Ro(f,m,r);return F=>F<=0?u:[f,m,Le(h+Math.min(F,l)*A)]}if(b.length===2){let A=function(Y,oe,ge){const je=[0,0,0];for(const[Ge,Xn]of b.entries())for(const Te of Xn)je[Te]=(Ge?oe:Y)*(g[Te]/q[Ge]);return Qr(je[0],je[1],je[2],ge)};const[[F],[R]]=b,q=b.map(Y=>Y.reduce((oe,ge)=>oe+g[ge],0)),J=b.map((Y,oe)=>Y.reduce((ge,je)=>ge+r[je]*(g[je]/q[oe]),0));return Ha(u,l,[o(F,R,0),J[1]],[o(F,R,1),J[0]],p,{mass:q,lift:A})}const v=(A,F)=>n[A][F]-e[A][F],[x,_,w]=y.sort(v),k=e[w][x],z=n[w][x],S=z===k?0:v(_,x)/(z-k),E=(e[_][x]-S*k)/t,P=g.map(Math.log);function N(A,F){const R=P[x],q=P[_]+S*A+E*F,J=P[w]+A,Y=Math.max(R,q,J),oe=Math.exp(R-Y),ge=Math.exp(q-Y),je=Math.exp(J-Y),Ge=[0,0,0];return Ge[x]=oe,Ge[_]=ge,Ge[w]=je,Ge}const $=(A,F,R)=>{const[q,J,Y]=N(A,R),oe=q+J+Y,ge=q/oe;return Qr(ge,J/oe,Y,Le(F))};if(d===0||d===1||r.every(A=>A===0)){const A=o(w,x,d);return F=>{if(F<=0)return u;const R=Math.min(F,l),[q,J]=$(A*R,h,R);return[q,J,d]}}const T=A=>o(w,x,Le(A)),j=(A,F)=>{const[R,q,J]=N(A,F);return(R*r[0]+q*r[1]+J*r[2])/(R+q+J)},C=i>8&&E===0&&k<0&&z>0&&r[x]>0&&r[w]<0&&r[x]>=r[_]&&r[_]>=r[w];return zf(u,l,p,i,[0,h],T,j,$,C)}return{field:c,solve:a,speed:i}}function hb(e,n,t,r){const{field:o,solve:s,speed:i}=mb(e);return{field:o,...Hn(n,t,c=>r?pb(c,n):s(c,n),r?18:Math.max(18,9*i))}}const Jn=e=>Math.max(0,...e.map(Math.abs)),$i=-Math.log(Number.EPSILON);function Qa(e){const n=e.length,t=e.map((r,o)=>[...r,...Me(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const c=t[i][r];t[i]=t[i].map((a,u)=>a-c*t[r][u])}}return t.map(r=>r.slice(n))}function ti(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:c,action:a})=>t[c][a]),s=e.axes.map(({player:c,action:a})=>{const u=t.slice();return u[c]=t[c].map((l,p)=>+(p===a)),e.gains(u)}),i=r.map((c,a)=>o.map((u,l)=>u*(s[l][a]-c)-(a===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function If(e,{lo:n,hi:t}){const r=Me(1<<n.length).map(a=>ti(e,n.map((u,l)=>a&1<<l?t[l]:u))),o=a=>{const u=r.map(a);return[Math.min(...u),Math.max(...u)]},s=n.map((a,u)=>o(l=>l.weights[u])),i=n.map((a,u)=>o(l=>l.gain[u])),c=i.map(([a,u],l)=>s.map(([p,f],m)=>{const[d,g]=o(h=>h.conditional[m][l]),y=l===m?e.lambda:0;return[Math.min(p*(d-u),f*(d-u))-y,Math.max(p*(g-a),f*(g-a))-y]}));return{gains:i,jac:c}}function $f(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function gb(e,n,t){const r=ti(e,n).jac,o=Qa(r)?.map(p=>p.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(Jn(e.low),Jn(e.high),e.lambda),i=e.rate(n).map(p=>Math.abs(p)+s),c=2*Jn(o.map(p=>Ot(p,i)));if(!n.some((p,f)=>Math.abs(p-t[f])>c))return!1;const a={lo:n.map(p=>p-c),hi:n.map(p=>p+c)},l=$f(If(e,a).jac,r).map(p=>p.reduce((f,m)=>f+m,0));return o.every(p=>Ot(p,l)<.5)}function $u(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(a=>a===0))return r;const i=Qa(ti(e,r).jac);if(!i)return;const c=i.map(a=>Ot(a,s));if(r=r.map((a,u)=>a-c[u]),Jn(c)<2e-13*(1+Jn(r))&&Jn(e.rate(r))<=t)return r}}function jf(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(Jn(n),Jn(t),r);function c(f){if(!f.every(Number.isFinite)||Jn(f)>746||Jn(e.rate(f))>i){s=!0;return}const m=e.decode(f);o.some(d=>d.every((g,y)=>Math.abs(g-m[y])<1e-12))||o.push(m)}if(e.constant)return c(n.map(f=>f/r)),{points:o,incomplete:s};const a=n.map(()=>0);if(e.centered){if(c(a),e.axes.length===2&&e.axes[0].player===e.axes[1].player){const m=e.vertices.map(g=>[0,...g]),d=[0,1,2].flatMap(g=>{const y=(g+1)%3;return[m[g][y]-m[g][g],m[y][y]-m[y][g]]});if(d.every(g=>g>0)||d.every(g=>g<0))return{points:o,incomplete:s}}const f=a.length===2&&e.axes[0].player!==e.axes[1].player;if(a.length===1||f){const[m,d]=e.vertices[e.vertices.length-1];if(f?m/r*(d/r)>4:m>2*r){const g=v=>f?d*Math.tanh(v/2)/r:v;let y=0,h=Math.min(746,Math.abs(m)/r);for(let v=0;v<80;v++){const x=(y+h)/2;m*Math.tanh(g(x)/2)>r*x?y=x:h=x}const b=f?[h,g(h)]:[h];c(b),c(b.map(v=>-v))}return{points:o,incomplete:s}}}const u=f=>{const m=f/r;return r>i||Math.abs(m)<=746?m:(s=!0,Math.sign(m)*746)},l=[{lo:n.map(u),hi:t.map(u)}];let p=0;for(;p<l.length&&p<1800;){const{lo:f,hi:m}=l[p++],d=f.map((P,N)=>(P+m[N])/2),g=f.map((P,N)=>(m[N]-P)/2),y=If(e,{lo:f,hi:m}),h=i/r;for(const[P,[N,$]]of y.gains.entries())f[P]=Math.max(f[P],N/r-h),m[P]=Math.min(m[P],$/r+h);if(f.some((P,N)=>P>m[N]))continue;const b=ti(e,d),v=Qa(b.jac);if(v){const P=e.rate(d),N=d.map((A,F)=>A-Ot(v[F],P)),$=$f(y.jac,b.jac),T=$.map(A=>Ot(A,g)+i),j=$.map(A=>A.reduce((F,R)=>F+R,0));let C=!0;for(const[A,F]of v.entries()){const R=F.map(Math.abs),q=Ot(R,T);Ot(R,j)>=.95&&(C=!1),f[A]=Math.max(f[A],N[A]-q),m[A]=Math.min(m[A],N[A]+q)}if(f.some((A,F)=>A>m[F]))continue;if(C){const A=$u(e,N,i);if(A&&A.every((F,R)=>F>=f[R]-1e-11&&F<=m[R]+1e-11)){c(A);continue}}}const x=f.map((P,N)=>m[N]-P),_=Math.max(...x);if(_<1e-9&&Jn(g)<1e-9){const P=$u(e,d,i);P&&P.every((N,$)=>N>=f[$]-1e-9&&N<=m[$]+1e-9)&&c(P),s=!0;continue}if(_<Jn(g)){l.push({lo:f,hi:m});continue}const w=x.indexOf(_),z=(_>$i?[0,-$i,$i].find(P=>f[w]<P&&P<m[w]):void 0)??(f[w]+m[w])/2,S=m.slice(),E=f.slice();S[w]=E[w]=z,l.push({lo:f,hi:S},{lo:E,hi:m})}return{points:o,incomplete:s||p<l.length}}function ec(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function bb(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=so(e.matrices[r]),c=a=>ec(n.map((u,l)=>l===r?[a]:u)).reduce((u,l)=>u+i[l.reduce((p,f)=>2*p+f,0)],0n);return c(o)===c(s)})}function yb(e,n,t,r){const o=t.flatMap(([h,...b],v)=>b.map(x=>({player:v,action:x,base:h}))),s=o.map(h=>Nf(e,h)),i=h=>s.map(b=>b(h)),c=t.map((h,b)=>h.map(v=>Me(n[b]).map(x=>+(v===x)))),a=ec(c).map(i),u=o.map((h,b)=>Math.min(...a.map(v=>v[b]))),l=o.map((h,b)=>Math.max(...a.map(v=>v[b]))),p=u.every((h,b)=>h===l[b]),f=h=>o.map(({player:b,action:v,base:x})=>Math.log(h[b][v])-Math.log(h[b][x]));function m(h){let b=0;return t.map((v,x)=>{const[_,w]=v;if(v.length===1)return c[x][0];const k=h[b++];if(v.length===2){const T=n[x]===2?[0,0]:[0,0,0];return T[_]=Le(-k),T[w]=Le(k),T}const z=h[b++],S=Math.max(0,k,z),E=Math.exp(-S),P=Math.exp(k-S),N=Math.exp(z-S),$=E+P+N;return[E/$,P/$,N/$]})}function d(h){return ca(e,m(h))}function g(h){const b=m(h);return s.map((v,x)=>v(b)-r*h[x])}const y=!p&&bb(e,t,o);return{axes:o,vertices:a,low:u,high:l,constant:p,centered:y,lambda:r,gains:i,encode:f,shares:m,decode:d,rate:g}}function nc(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),p=r.get(l);if(p)return p;const f=yb(e,t,u,n);return r.set(l,f),f}const s=o(t.map(Me)),i=u=>u.map(l=>Me(l.length).filter(p=>l[p]>0)),c=new Map;function a(u){const l=c.get(u);if(l)return l;const p=jf(u);return p.points=p.points.filter(f=>o(i(He(e,f)))===u?!0:(p.incomplete=!0,!1)),p.points.length||(p.incomplete=!0),c.set(u,p),p}return{sizes:t,full:s,on:o,support:i,restOn:a}}function vb(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=nc(e,n),c=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function a(){const d=t.map(y=>Me(2**y-1).map(h=>Me(y).filter(b=>h+1&1<<b))),g=ec(d).map(y=>i(o(y)));return{rest:g.flatMap(y=>y.points),restIncomplete:g.some(y=>y.incomplete)}}function u(d){const g=He(e,d),y=o(s(g)),h=y.encode(g),b=y.gains(g).map((k,z)=>k-n*h[z]),v=t.map(k=>Array(k).fill(0));y.axes.forEach(({player:k,action:z},S)=>{v[k][z]=b[S]});const x=v.map((k,z)=>{const S=k.map(()=>0);for(let E=0;E<k.length;E++)for(let P=0;P<E;P++){const N=g[z][E]*g[z][P]*(k[E]-k[P]);S[E]+=N,S[P]-=N}return S}),_=fr(e,x),w=b.every(k=>k===0)||_.every(k=>Math.abs(k)<=1e-12*c)&&i(y).points.some(k=>k.every((z,S)=>z===d[S]));return{model:y,u:h,fixed:w,velocity:_}}function l(d){const{velocity:g,fixed:y}=u(d);return y?d.map(()=>0):g}let p;function f(d,g){if(e.kind==="cube"&&d.axes.length===3)return Of(p??=ni(e),g);if(d.axes.length===2&&d.axes[0].player!==d.axes[1].player){const y=He(e,g),[h,b]=d.axes.map(({player:_,action:w})=>y[_][w]),[,v,x]=d.vertices;if((h===1-b||b===1-h)&&v[0]===-v[1]&&x[0]===-x[1])return _=>[_[0],-_[0]]}if(e.kind==="simplex"&&d.axes.length===2){const{delta:y}=e;for(const[h,b,v]of[[0,1,2],[0,2,1],[1,2,0]])if(g[h]===g[b]&&y(h,b,v)===0n&&y(h,b,h)===-y(h,b,b))return x=>(x[b-1]=h===0?0:x[h-1],x)}return y=>y}function m(d,g,y=1/128){const{model:h,u:b,fixed:v}=u(d);if(v)return()=>d;if(h.constant)return _=>{if(_<=0)return d;const w=Math.min(g,_),k=Math.exp(-n*w),z=n*w<Number.EPSILON?w:-Math.expm1(-n*w)/n;return h.decode(b.map((S,E)=>k*S+z*h.low[E]))};const x=f(h,d);return Lo(d,g,y,Math.max(c,4*n),x(b),Xr(_=>x(h.rate(_))),h.decode)}return{field:l,solve:m,speed:c,stationary:a}}function wb(e,n,t,r,o){const s=vb(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...Hn(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Tf(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function tc(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=ni(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=Do(n,t);return r&&Tf(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([c])=>{const a=c.slice();return a[o]=a[s]=(c[o]+c[s])/2,a}}}}function Af(e,n){const t=Ef(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([c])=>{const a=c[r]+c[o],u=c.slice();return u[r]=s*a,u[o]=i*a,u}}function rc(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function io(e,n=1,t=1){const r=e.corners.map(d=>He(e,d));let o=0,s=0;const i=r[0].map((d,g)=>{const y=o;o+=d.length;const h=Me(d.length).flatMap(b=>Me(b).map(v=>{const x=Nf(e,{player:g,base:v,action:b},t),_=Math.max(...r.map(w=>Math.abs(x(w))));return s=Math.max(s,_/n),{base:v,action:b,gain:x,scale:_}}));return{start:y,end:o,pairs:h}}),c=d=>i.map(({start:g,end:y})=>d.slice(g,y)),a=()=>i.every(({pairs:d})=>d.every(({gain:g})=>r.every(y=>g(y)===g(r[0]))));function u(d,g){let y=!1;for(const[b,{pairs:v}]of i.entries())for(const{base:x,action:_,gain:w,scale:k}of v){if(!g[b][x]||!g[b][_])continue;const z=w(g);if(z!==0){if(Math.abs(z)>32*Number.EPSILON*k)return!1;y=!0}}if(!y)return!0;const h=e.supportTies();return h.points.some(b=>b.every((v,x)=>v===d[x]))||h.sets.some(b=>b.contains?.(d))}function l(d,g){const y=i.flatMap(({pairs:w},k)=>w.filter(({base:z,action:S})=>g(k,z)&&g(k,S)).map(z=>({...z,player:k})));if(y.length!==2)return;const[h,b]=y,v=r.filter(w=>w.every((k,z)=>g(z,k.indexOf(1)))),x=[[1,1],[1,-1]].filter(([,w])=>v.every(k=>k[h.player][h.action]===k[b.player][b.action]!==(w===1)||h.gain(k)===w*b.gain(k))),_=Do(x,y.map(({player:w,action:k})=>d[w][k]));if(_)return w=>{const k=w[h.player],z=w[b.player];return z[b.base]=k[_[1]>0?h.base:h.action],z[b.action]=k[_[1]>0?h.action:h.base],w.flat()}}let p;function f(d,g){if(e.kind==="simplex")return Af(e,d);if(e.kind==="cube"&&d.every(y=>y>0&&y<1)){const y=Do(p??=ni(e),d);return y&&Tf(y)}return l(g,(y,h)=>g[y][h]>0)}function m(d,g,y,h,b,v,{maxStep:x=1/0,tolerance:_=2e-10,minScale:w=1e-300}={}){const k=v??(P=>P.flat()),z=Xr(P=>k(b(c(P))));function S(P,N){const $=N/2;if(N>x)return S(S(P,$),$);const T=z(P,N),j=z(z(P,$),$);if(N>1e-13&&j.some((C,A)=>Math.abs(C-T[A])>_*Math.max(C,P[A],w))){const C=S(P,$);return S(C,$)}for(let C=0;C<j.length;C++){const A=j[C]+(j[C]-T[C])/15;A>0&&(j[C]=A)}for(const{start:C,end:A}of i){let F=0;for(let R=C;R<A;R++)F+=j[R];if(F!==1)for(let R=C;R<A;R++)j[R]/=F}return v?v(c(j)):j}const E=Ya(y,g,x);return ei(d,g,E,k(h),S,P=>ca(e,c(P)))}return{pure:r,constantGains:a,groups:i,speed:s,coordinates:d=>ca(e,d),integrate:m,faceAlignment:l,supportStationary:u,supportAlignment:f,split:c}}function bs(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function kb([e,n,t],r,o,s){if(!t){const h=bs(e,n,r);return[-h,h,0]}if(!n){const h=bs(e,t,o);return[-h,0,h]}if(!e){const h=bs(n,t,s);return[0,-h,h]}const[i,c,a]=rc(r,o,s),u=e*i,l=n*c,p=t*a,f=u+l+p,m=(h,b,v,x,_)=>h>0?b*(_/f)*-Math.expm1(-h):v*(x/f)*Math.expm1(h),d=m(r,e,n,u,l),g=m(o,e,t,u,p),y=m(s,n,t,l,p);return[-d-g,d-y,g+y]}function xb(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=io(e,n);function c(l){return t.map(({pairs:p},f)=>{const[m,d,g]=p,y=m.gain(l)/n;if(d)return kb(l[f],y,d.gain(l)/n,g.gain(l)/n);const h=bs(l[f][0],l[f][1],y);return[-h,h]})}function a(l){const p=He(e,l);return i(l,p)?l.map(()=>0):fr(e,c(p)).map(f=>f===0?0:f)}function u(l,p,f=1/64){const m=He(e,l);return i(l,m)?()=>l:o(l,p,f,m,c,s(l,m))}return{field:a,solve:u,speed:r}}function _b(e,n,t,r){const{field:o,solve:s,speed:i}=xb(e,n);return{field:o,...Hn(t,r,c=>s(c,t),Math.max(18,9*i))}}function cs(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function Mb(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=io(e,n),{full:i,restOn:c}=nc(e,n);function a(){const{points:d,incomplete:g}=c(i),y=d.filter(h=>!h.includes(1));return{rest:y,restIncomplete:g||y.length!==d.length}}function u(d){return t.map(({pairs:g},y)=>{const[h,b,v]=d[y],[x,_,w]=g,k=x.gain(d)/n;if(!_){const A=Math.exp(Math.min(0,-k)),F=Math.exp(Math.min(0,k)),R=cs(h,b,A,F,k)/(A+F);return[-R,R]}const z=_.gain(d)/n,S=w.gain(d)/n,[E,P,N]=rc(k,z,S),$=E+P+N,T=cs(h,b,E,P,k)/$,j=cs(h,v,E,N,z)/$,C=cs(b,v,P,N,S)/$;return[-T-j,T-C,j+C]})}function l(d){const g=fr(e,u(He(e,d))).map(y=>y===0?0:y);return g.every(y=>y===0)?g:g.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&a().rest.some(y=>y.every((h,b)=>h===d[b]))?d.map(()=>0):g}const p=tc(e),f=i.constant?i.shares(i.low.map(d=>d/n)):void 0;function m(d,g,y=1/64){if(l(d).every(b=>b===0))return()=>d;const h=He(e,d);return f?b=>{if(b<=0)return d;const v=Math.min(g,b),x=Math.exp(-v),_=-Math.expm1(-v);return o(h.map((w,k)=>w.map((z,S)=>x*z+_*f[k][S])))}:r(d,g,y,h,u,p(d))}return{field:l,solve:m,speed:f?0:s,stationary:a}}function zb(e,n,t,r,o){const s=Mb(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...Hn(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function Ff(e,n){const t=io(e),{pure:r,groups:o,speed:s,faceAlignment:i}=t,c=tc(e),a=m=>o.map(({pairs:d},g)=>n(m[g],d,m));function u(m){const d=He(e,m),g=fr(e,a(d));if(g.every(y=>y===0))return g;if(g.every(y=>Math.abs(y)<=32*Number.EPSILON*s)&&(e.ne.some(y=>y.every((h,b)=>h===m[b]))||e.sets.some(y=>y.contains?.(m)))){for(const[y,{pairs:h}]of o.entries())for(const{base:b,action:v,gain:x,scale:_}of h){const w=x(d);if(d[y][w>0?b:v]>0&&Math.abs(w)>32*Number.EPSILON*_)return g}return m.map(()=>0)}return g}function l(m){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[d,{pairs:g}]of o.entries())for(const[y,h]of m[d].entries()){if(h)continue;if(g.every(({base:v,action:x,gain:_})=>y===x?r.every(w=>_(w)<=0):y===v?r.every(w=>_(w)>=0):!0)){const v=i(m,(x,_)=>x!==d||_!==y);if(v)return v}}}const p=t.constantGains();return{...t,field:u,rates:a,constant:p,alignFor:(m,d)=>c(m)??l(d)}}function Cf(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,coordinates:c,field:a,rates:u,constant:l,alignFor:p}=Ff(e,n),f=l&&o.map(({pairs:d,start:g,end:y})=>{const h=y-g,b=Me(h).map(()=>Array(h).fill(0));for(const{base:x,action:_,gain:w}of d)b[x][_]=w(r[0]),b[_][x]=-b[x][_];const v=Me(h).sort((x,_)=>b[_][x]);return(x,_)=>{const w=t(x,_,v,b),k=vt(w);return k===1?w:w.map(z=>z/k)}});function m(d,g,y=1/64){if(a(d).every(b=>b===0))return()=>d;const h=He(e,d);return f?b=>b<=0?d:c(f.map((v,x)=>v(h[x],Math.min(b,g)))):s(d,g,y,h,u,p(d,h),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:a,solve:m,speed:i}}const Sb=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const c=i(t),a=(c>0?e[o]:e[s])*c;r[o]-=a,r[s]+=a}return r},Pb=(e,n,[t,r,o],s)=>{const i=s[t][r],c=e.slice();if(e.length===2)c[t]=e[t]*Math.exp(-i*n),c[r]-=e[t]*Math.expm1(-i*n);else{const a=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);c[t]=e[t]*Math.exp(-(2*i+a)*n),c[r]=(e[r]+u)*Math.exp(-a*n),c[o]+=u-(e[t]+e[r]-u)*Math.expm1(-a*n)}return c};function Ob(e){return Cf(e,Sb,Pb)}function Eb(e,n,t){const{field:r,solve:o,speed:s}=Ob(e);return{field:r,...Hn(n,t,i=>o(i,n),Math.max(18,9*s))}}const Nb=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],c=s*i*i;return c?[-c,c]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:c}of n){const a=c(t);r[s]-=e[i]*a,r[i]+=e[s]*a}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const c=e[s]*r[i]-e[i]*r[s];o[s]-=c,o[i]+=c}return o},Ib=(e,n,[t,r,o],s)=>{const i=e.slice(),c=s[t][r];if(e.length===2)return i[r]+=n*c*e[t],i;const a=s[r][o],u=c*e[t]-a*e[o],l=s[t][o]*e[t]+a*e[r];if(u<=0)return i[o]+=n*l,i;const p=a?Math.atan2(u,l)/a:1/0,f=Math.min(n,p),m=a?Math.sin(a*f)/a:f,d=a?2*Math.sin(a*f/2)**2/a:0;return i[r]+=u*m-l*d,i[o]+=l*m+u*d,n>p&&(i[o]+=(n-p)*a*vt(i)),i};function $b(e){return Cf(e,Nb,Ib)}function jb(e,n,t){const{field:r,solve:o,speed:s}=$b(e);return{field:r,...Hn(n,t,i=>o(i,n),Math.max(18,9*s))}}const Ut=e=>1<<e,wr=e=>e!==0&&!(e&e-1),ys=(e,n)=>e.reduce((t,r,o)=>t+(r-n[o])**2,0);function Tb(e,{vertices:n,inside:t}){if(t?.(e))return e;let r=n[0];for(const[o,s]of n.entries())for(let i=0;i<o;i++){const c=n[i],a=ys(s,c);if(!a)continue;const u=s.reduce((p,f,m)=>p+(e[m]-f)*(c[m]-f),0)/a,l=fn(s,c,ke(u));ys(e,l)<ys(e,r)&&(r=l)}return r}function Ab(e){const n=e.kind==="simplex",t=e.kind==="square",r=Me(t?2:3),o=_=>[[0,-_],[_,0]],{left:s,right:i,g:c}=e.kind==="prism"?e.gains:t?{left:o(e.binaryGains[0][0]),right:o(e.binaryGains[0][1]),g:e.binaryGains[1]}:{left:[],right:[],g:[]},a=_=>t?[1-_[0],_[0]]:n?_:[_[0],_[1],Math.max(0,1-(_[0]+_[1]))],u=_=>n?0:_.at(-1),l=(_,w)=>t?[_[1],w]:n?_:Qr(_[0],_[1],_[2],w),p=(_,w)=>l(r.map(k=>+(k===_)),w),f=_=>n?0:t?Sn(_[0],c[0],c[1]):Ro(_[0],_[1],c);function m(_,w,k){if(e.kind!=="simplex")return Sn(u(k),s[_][w],i[_][w]);const z=e.differences[_][w],S=z[0]*k[0],E=z[1]*k[1],P=z[2]*k[2],N=S+E+P;return Math.abs(N)<=8*Number.EPSILON*(Math.abs(S)+Math.abs(E)+Math.abs(P))?0:N}function d(_,w=(1<<r.length)-1){let k=0;for(const z of r)w&Ut(z)&&r.every(S=>!(w&Ut(S))||m(z,S,_)>=0)&&(k|=Ut(z));return k}function g(_){const w=f(_);return{rows:d(_),columns:n||w<0?1:w>0?2:3}}const y=new Map;function h({rows:_,columns:w}){const k=_*4+w;let z=y.get(k);return z||(z=e.kind==="simplex"?e.restrictedNash(_).map(S=>({vertices:S,lo:0,hi:0,inside:()=>S.length===3})):bf(s,i,c,!0,_,w).map(({vertices:S,lo:E,hi:P,accepts:N})=>({vertices:S.map(({xy:[$,T]})=>t?[$,T]:[$,T,Math.max(0,1-($+T))]),lo:E,hi:P,inside:$=>S.length>=3&&N(Ro($[0],$[1],c))})),y.set(k,z)),z}function b(_,w){const{rows:k,columns:z}=w;if(wr(k)&&wr(z))return{b:p(Math.log2(k),z-1),multiple:!1};const S=a(_),E=u(_),P=S.every((A,F)=>!A||!!(k&Ut(F)))&&(z===3||E===z-1),N=h(w),$=N[0];let T=1/0,j=_,C=!1;for(const A of N){const{vertices:F,lo:R,hi:q}=A;if((R!==q||R!==$.lo||F.length>1||F[0].some((ge,je)=>ge!==$.vertices[0][je]))&&(C=!0),P)continue;const J=Tb(S,A),Y=ke(E,R,q),oe=ys(S,J)+2*(E-Y)**2;oe<T&&(T=oe,j=l(J,Y))}return{b:j,multiple:C}}function v(_,w,{rows:k,columns:z}){let S=1/0;const E=C=>Number.isFinite(S)&&Math.abs(C-S)<=8*Number.EPSILON*S,P=d(w,k),N=r.find(C=>P&Ut(C));let $=P;for(const C of r){if(k&Ut(C))continue;const A=m(N,C,w);if(A>=0)continue;const F=Math.max(0,m(N,C,_))/-A;E(F)?$|=Ut(C):F<S&&(S=F,$=P|Ut(C))}const T=f(w);let j=z;if(z===3)j=T>0?2:T<0?1:3;else if(!n&&(z===1?T>0:T<0)){const C=Math.abs(f(_)/T);E(C)?j=3:C<S&&(S=C,$=P,j=3)}return{u:S,rows:$,columns:j}}return{ties:g,select:b,field:_=>b(_,g(_)).b.map((w,k)=>w-_[k]),next:v,gap:m,columnGap:f,column:u,pure:p,optimal:d,g:c}}function ju(e,n){let t=0;for(;e<16;)t-=Math.log1p(n/e),e++;const r=o=>(1/12+(-1/360+(1/1260-1/(1680*o*o))/(o*o))/(o*o))/o;return t+n*Math.log(e)+(e+n-.5)*Math.log1p(n/e)-n+r(e+n)-r(e)}function Fb(e,n,t,r,o){const{g:s,columnGap:i,column:c}=e,[a,u]=[0,1,2].filter(T=>r&1<<T),l=Math.log2(o),p=2*t-1,f=p*s[l],m=p*i(n),d=t?c(n):1-c(n),g=-p*(s[a]+s[u])/2,y=-p*(s[a]-s[u])/2,h=[n[0],n[1],1-n[0]-n[1]],b=h[a]-h[u],v=g+y*b;if(!(m>0&&f>0&&v>0&&g>0))return;const x=(v*d+m)/(v+m);if(Math.abs(y)>=g&&(v<=2*x*Math.abs(y)||g<2*d*Math.abs(y)||y*b>f&&g<=2*x*Math.abs(y)))return;const _=m/d,w=_/f,k=_+w*g;if(!(w>0&&Number.isFinite(k)))return;const z=v/k,S=_/k,E=ju(z,S);function P(T){const j=v+T*k,C=b===0?0:b*Math.exp(ju(z+T,S)-E),A=(j-y*C)/g;return{S:j,W:C,T:A}}function N(T){if(T<=0)return n;const j=Math.exp(T);let C=0,A=Math.ceil((j-1)/w);for(;A-C>1;){const Te=Math.floor((C+A)/2);if(Te===C||Te===A)break;P(Te).T<=j?C=Te:A=Te}const{S:F,W:R,T:q}=P(C),J=_*q/F,Y=ke(j-q,0,J),oe=ke(j-q-J,0,w),ge=((m+F)/(g+f)+oe)/j,je=R/q*((q+Y)/j),Ge=[0,0,0];Ge[l]=ge,Ge[a]=(1-ge+je)/2,Ge[u]=(1-ge-je)/2;const Xn=(q*d+Math.min(J*d,Y)+Math.max(0,oe-w*(1-d)))/j;return[ke(Ge[0]),ke(Ge[1]),ke(t?Xn:1-Xn)]}function $(T,j){let C=1;for(let A=0;A<_r/4;A++){ir();const F=_*C/(v+A*k);for(const R of[F*d,F,F+w*(1-d),F+w]){const q=Math.log(C+R);if(q>=T)return!1;j(q)}C+=F+w}return!0}return{at:N,corners:$,multiple:!0}}function Tu(e,n,t,r){const o=vt(t);if(!Number.isFinite(o)||!t.every(f=>f>0)||!Number.isFinite(r))return;const s=e.map((f,m)=>n.reduce((d,g,y)=>d+t[y]*g[m],0)),i=r<0?-o/r:1/0,c=Math.log1p(i),a=r<0?e.map((f,m)=>(s[m]-r*f)/(o-r)):void 0,u=Math.log1p(r);function l(f){if(f<=0)return e;if(a&&f>=c)return a;const m=Math.expm1(f),d=m/o,g=Math.floor(r===0?d:Math.log1p(r*d)/u);if(!Number.isFinite(g))return a??s.map(x=>x/o);const y=g===0||r===0?g:Math.expm1(g*u)/r,h=1+r*y,b=e.map((x,_)=>x+y*s[_]);let v=m-o*y;for(let x=0;x<n.length&&v>0;x++){const _=Math.min(v,t[x]*h);for(let w=0;w<b.length;w++)b[w]+=_*n[x][w];v-=_}return b.map(x=>ke(x/(1+m)))}function p(f,m){let d=0,g=1;for(let y=0;y<_r;y++){ir();const h=y%t.length,b=d+t[h]*g;if(b===d||b>=i)break;d=b;const v=Math.log1p(d);if(v>=f)return!1;m(v),h===t.length-1&&(g*=1+r)}return c<f&&m(c),Math.min(c,f)-Math.log1p(d)>1e-10}return{at:l,corners:p,multiple:!1}}function Cb(e){if(e.kind==="simplex")for(const n of[[0,1,2],[0,2,1]]){const t=n.map((c,a)=>e.delta(n[(a+1)%3],c,c)),r=n.map((c,a)=>e.delta(c,n[(a+2)%3],c));if([...t,...r].some(c=>c<=0n))continue;const o=t[0]*t[1]*t[2],s=r[0]*r[1]*r[2]-o,i=s<0n?-Zo(-s,o):Zo(s,o);return{order:n,change:i}}}function Zb(e,n){const{pure:t,column:r,columnGap:o,gap:s,optimal:i,g:c}=n,a=Cb(e);function u(l,{rows:p,columns:f}){if(wr(p))return;if(e.kind==="simplex"){if(!a||p===7)return;const k=a.order.findIndex(N=>!(p&1<<N)),z=[a.order[(k+2)%3],a.order[k],a.order[(k+1)%3]],S=z.map(N=>t(N,0));let E=s(z[0],z[1],l);const P=z.map((N,$)=>{const T=E/s(z[($+1)%3],N,S[$]);return E=T*s(N,z[($+2)%3],S[$]),T});return Tu(l,S,P,a.change)}const m=r(l),d=f-1;if(f===3||m<=0||m>=1)return;const g=i(t(0,d),p),y=i(t(0,1-d),p);if(!wr(g)&&wr(y)&&!(g&y))return Fb(n,l,d,g,y);if(!wr(g)||!wr(y)||g===y)return;const h=Math.log2(g),b=Math.log2(y);if(d?c[h]>=0||c[b]<=0:c[h]<=0||c[b]>=0)return;const v=Math.abs(o(l)/c[h]),x=v*(d?(1-m)/m:m/(1-m)),_=x*Math.abs(c[h]/c[b]),w=v*Math.abs(c[h]/c[b]);if(e.kind==="prism"){const k=(m+v*d)/(1+v),z=((1+v+x)*m+_*(1-d))/(1+v+x+_);if(i(t(h,k))!==g||i(t(b,z))!==y)return}return Tu(l,[t(h,d),t(h,1-d),t(b,1-d),t(b,d)],[v,x,_,w],0)}return{detect:u,outward:!!a&&a.change>0}}const Yt=6,eo=Array.from({length:Yt},(e,n)=>n/(Yt-1)),Rb=eo.map(e=>{let n=[1];for(const t of eo)t!==e&&(n=[...n,0].map((r,o)=>((n[o-1]??0)-r*t)/(e-t)));return n}),Lb=eo.map((e,n)=>{const t=[1];for(let r=1;r<=n+1;r++)t.push(t[r-1]*(n+2-r)/r);return t}),ji=(e,n)=>n*e.reduceRight((t,r)=>t*n+r,0);function Db(e,n){return[0,1,2].map(t=>{const r=eo.map((o,s)=>e.reduce((i,c,a)=>i+Rb[a][s]*(c[t]-e[0][t]),0));r[0]+=e[0][t];for(let o=Yt-1;o>=0;o--){let s=r[o]*n;for(let i=o+1;i<Yt;i++)s-=r[i]*Lb[i][o]/n**(i-o);r[o]=s/(o+1)}return r})}function qb(e,n,t,r,o,s,i,c){const a=o[0].tie,[u,l]=[0,1,2].filter(k=>k!==a).sort((k,z)=>Math.abs(t[a][z])-Math.abs(t[a][k])),p=t[a];if(!p[u])return;const f=[0,1,2],m=o.map(({target:k})=>k.map((z,S)=>z-e[S]));function d(k){const z=[0,0,0];return z[a]=k[0],z[l]=k[1],z[u]=-p[l]*k[1]/(p[u]+r[a]*k[1]/(1+k[2])),z}function g(k,z){return e.map((S,E)=>ke(S+k[E]/(1+z)))}function y(k,z=1/0){const S=d(k),E=[0,0,0];let P=k[2];for(let N=0;N<o.length;N++){const{tie:$,target:T}=o[N],j=o[(N+1)%o.length].tie,C=1+P,A=f.map(J=>{if(J===$)return 0;const Y=(J+1)%3,oe=(J+2)%3;return n[J]+(t[J][Y]*S[Y]+t[J][oe]*S[oe]+r[J]*S[Y]*S[oe]/C)/C}),F=C*s(g(S,P),$,T,A,j);if(!(F>0&&Number.isFinite(F)))return;const R=Math.min(F,Math.max(0,z-P)),q=m[N];for(const J of f)S[J]+=q[J]*R;if(P+=R,P>=z)return g(S,P);E[0]+=q[a]*R,E[1]+=q[l]*R,E[2]+=R}return z===1/0?E:g(S,P)}const h=y([0,0,0]);if(!h)return;const b=Math.min(1e14,Math.floor(i/h[2]));if(b<8)return;const v=(k,z)=>k.map(S=>ji(S,z)),x=[1e-13,1e-13,2e-12+4*Number.EPSILON*b],_=(k,z)=>Math.max(...k.map((S,E)=>Math.abs(S-z[E])/x[E]));let w=h.map(k=>[b*k]);for(let k=0;k<16;k++){ir();const z=[h];for(let j=1;j<Yt;j++){const C=y(v(w,eo[j]));if(!C)return;z.push(C)}const S=Db(z,b),E=Math.max(...eo.map(j=>_(v(w,j),v(S,j))));if(w=S,!Number.isFinite(E)||E>1e13)return;if(E>1)continue;for(let j=0;j<Yt-1;j++){const C=(j+.5)/(Yt-1),A=y(v(w,C));if(!A||A.map((R,q)=>{const J=w[q];let Y=0;for(let oe=Yt-1;oe>=0;oe--)Y=Y*C+J[oe]+ji(J.slice(oe+1),C+1/b);return Y-b*R}).some((R,q)=>Math.abs(R)>8*x[q]))return}const P=v(w,1);if(!(P[2]>0)||!y(P))return;const N=g(d(P),P[2]),$=Math.log1p(P[2]);return{leg:{time:c,at(j){if(j<=0)return e;if(j>=$)return N;const C=Math.expm1(j);let A=0,F=b;for(;F-A>1;){const je=Math.floor((A+F)/2);ji(w[2],je/b)<=C?A=je:F=je}const R=v(w,A/b),q=y(R,C);if(q)return q;const J=v(w,F/b),Y=ke((C-R[2])/(J[2]-R[2])),oe=g(d(R),R[2]),ge=g(d(J),J[2]);return oe.map((je,Ge)=>je+(ge[Ge]-je)*Y)}},point:N,duration:$,turns:b}}}const Gt=[0,1,2],rt=[[1,2],[0,2],[0,1]],oc=16*Number.EPSILON,vs=(e,n)=>Math.abs(e+n)<=oc*(Math.abs(e)+Math.abs(n))?0:e+n;function br(e,n,t,r=1-n,o=1-t){const s=e[0]*r*o,i=e[1]*r*t,c=e[2]*n*o,a=e[3]*n*t,u=s+i+(c+a);return Math.abs(u)<=oc*(Math.abs(s)+Math.abs(i)+Math.abs(c)+Math.abs(a))?0:u}function Ti(e,n,t){if(!e||!t){const s=e?-e/n:-n/t;return s>0&&Number.isFinite(s)?s:1/0}const r=vs(n*n,-4*e*t);if(r<0)return 1/0;const o=-.5*(n+(n<0?-1:1)*Math.sqrt(r));return Math.min(o/t>0?o/t:1/0,e/o>0?e/o:1/0)}const ht=e=>({b:e,r:e,c:1});function Ub(e,n,t){return n.b===e?e:ke((e+t*n.r)/(1+t*n.c))}function Gb(e,n){const t=e.binaryGains.flatMap((s,i)=>[2,1].flatMap((c,a)=>[0,1].filter(u=>!s.every(l=>!l)&&s.every((l,p)=>!!(p&c)!=!!u||!l)).map(u=>({i,j:rt[i][a],bit:c,s:u})))),r=new Map;function o(s){let i=0;t.forEach(({j:a,s:u},l)=>{s[a]!==u&&(i|=1<<l)});let c=r.get(i);if(!c){let a=function(l){const p=l.map(f=>f.slice());return t.forEach(({i:f,s:m,bit:d},g)=>{i&1<<g&&(p[f]=p[f].map((y,h)=>!!(h&d)==!!m?p[f][h^d]:y))}),p};const u=a(e.binaryGains).map(l=>{const p=Math.max(...l.map(Math.abs));return p&&p<1e-100?l.map(f=>f/p):l});c=Bb(u,a(e.exactGains()),n,e.ne),r.set(i,c)}return c}return{field:s=>o(s).field(s),plan:s=>o(s).plan(s)}}function Bb(e,n,t,r){const o=e.map(y=>y.every(h=>!h)),s=e.map(([y,h,b,v])=>y-h-b+v);function i(y,h,b){const[v,x]=rt[h];return br(e[h],y[v],y[x],b?.[v],b?.[x])}function c(y,h,b,v){const[x,_]=rt[b],w=h[x],k=h[_],z=e[b];return w.holds===b||k.holds===b?[0,0]:[vs(br(z,w.r,y[_],w.c-w.r,v?.[_]),br(z,y[x],k.r,v?.[x],k.c-k.r)),br(z,w.r,k.r,w.c-w.r,k.c-k.r)]}function a(y,h,b,v,x){const _=[ht(0),ht(1)];y[b]>0&&y[b]<1&&_.push(ht(y[b])),h[b]=ht(0);const[w,k]=c(y,h,v,x);h[b]=ht(1);const[z,S]=c(y,h,v,x);if(Math.sign(w||k)*Math.sign(z||S)>=0)return _;const E=w||z?w/(w-z):k/(k-S),P=w||z?(k-S)/(w-z):1,N=vs(E,(P-1)*y[b]);return E!==y[b]&&_.push({b:E,r:N,c:P,holds:v}),_}function u(y,h,b){const v=Gt.filter(E=>!h[E]),x=h.map(E=>ht(+(E>0)));if(!v.length)return{moves:x,multiple:!1};if(v.length===1){const E=v[0],[P,N]=c(y,x,E,b);return x[E]=ht(P||N?+((P||N)>0):y[E]),{moves:x,multiple:!P&&!N}}const _=v.map(E=>v.length===2?a(y,x,E,v[0]===E?v[1]:v[0],b):[ht(0),ht(1),ht(y[E])]);let w,k=1/0,z=!1;function S(E){if(E<v.length){for(const N of _[E])x[v[E]]=N,S(E+1);return}for(const N of v){const[$,T]=c(y,x,N,b),j=$||T;if(j&&(x[N].b!==+(j>0)||x[N].c!==1))return}w&&x.some(({b:N,c:$},T)=>N!==w[T].b||N!==y[T]&&$!==w[T].c)&&(z=!0);const P=x.reduce((N,{b:$},T)=>N+($-y[T])**2,0);P<k&&(w=x.slice(),k=P)}if(S(0),v.length===3&&!z&&y.every(E=>E>0&&E<1)){const E=e.map(([P,N,$,T],j)=>P===N&&$===T&&P!==$?rt[j][0]:P===$&&N===T&&P!==N?rt[j][1]:-1);z=!E.includes(-1)&&new Set(E).size===3}if(w)return{moves:w,multiple:z}}function l(y){return Gt.map(h=>i(y,h))}const p=(y,h,b,v,x)=>{let _=1/0,w=1/0;for(const k of Gt){if(o[k])continue;const[z,S]=rt[k],E=e[k],P=vs(br(E,b[z],y[S]),br(E,y[z],b[S])),N=br(E,b[z],b[S]),$=k===h?P||N:v[k];if(!$||Math.sign($)!==(b[k]?1:-1))return NaN;const T=Ti(v[k],P,N);k===x?_=T:w=Math.min(w,T)}return _<w?_:NaN};function f(y,h,b){const[v,x,_,w]=so([...y,1]),k=[v,x,_].map(P=>[w-P,P]);function z(P){const[N,$]=rt[P],[T,j,C,A]=n[P],[F,R]=k[N],[q,J]=k[$];return F*(q*T+J*j)+R*(q*C+J*A)}k[b]=[1n,0n];const S=z(h);k[b]=[0n,1n];const E=z(h);if(S!==E)return k[b]=[-E,S],Gt.map(P=>{const[N,$]=rt[P],[T,j]=k[N],[C,A]=k[$],F=e[P].map(Math.abs).indexOf(Math.max(...e[P].map(Math.abs)));if(P===h||o[P])return 0;const R=(T+j)*(C+A)*n[P][F],q=z(P);return Math.sign(Number(q))*Math.sign(Number(R))*e[P][F]*Zo(q<0n?-q:q,R<0n?-R:R)})}function m(y,h,b){const v=e.map(([z,S,E,P],N)=>{const[$,T]=rt[N],j=[0,0,0];return j[$]=(1-y[T])*(E-z)+y[T]*(P-S),j[T]=(1-y[$])*(S-z)+y[$]*(P-E),j}),x=h[0].tie,[_,w]=rt[x],k=f(y,x,Math.abs(v[x][_])>=Math.abs(v[x][w])?_:w);if(k)for(let z=.16;z>=.001;z/=2){const S=qb(y,k,v,s,h,p,z,b);if(S)return S}}function d(y){const h=l(y),b=u(y,h);return y.map((v,x)=>(b?.moves[x].b??(h[x]?+(h[x]>0):v))-v)}function g(y){const h=[],b=[];let v=!1,x=0,_=0,w=y,k=y.map(E=>1-E),z=l(w),S=!1;for(;;){if(ir(),h.length>=65536)return;const E=u(w,z,k);if(!E)return;S||=E.multiple;const P=E.moves,N=w;if(h.length>=_r){if(v&&h.length%128===0&&_-h[h.length-128].time<1e-6){const R=h.slice(-128),q=r.find(J=>{const Y=oe=>J.every((ge,je)=>Math.abs(ge-oe[je])<=1e-9);return Y(w)&&R.every(oe=>Y(oe.at(0)))});if(q){h.push({time:_,at:()=>q});break}}const F=Gt.filter(R=>!z[R]&&!o[R]);if(F.length===1&&P.every((R,q)=>o[q]?R.b===w[q]:R.b===0||R.b===1)){const R=P.map(Y=>Y.b),q=F[0],J=b.findLastIndex(Y=>Y.tie===q&&Y.target.every((oe,ge)=>oe===R[ge]));if(J>=0&&h.length>=x){const Y=b.slice(J),oe=m(w,Y,_);if(oe&&_+oe.duration>_){if(v=!0,h.push(oe.leg),_+=oe.duration,_>=t)break;if(w=oe.point,k=w.map(ge=>1-ge),oe.duration/oe.turns<1e-11&&w.every((ge,je)=>Math.abs(ge-N[je])<1e-11*oe.duration)&&w.every((ge,je)=>{const Ge=i(w,je);return Ge*(+(Ge>0)-ge)<=1e-10*Math.max(...e[je].map(Math.abs))})){h.push({time:_,at:()=>oe.point});break}z=l(w),z[q]=0;continue}x=h.length+31}b.push({tie:q,target:R}),b.length>12&&b.shift()}else b.length=0}const $=F=>{if(F<=0)return N;const R=Math.expm1(F);return N.map((q,J)=>Ub(q,P[J],R))};if(h.push({time:_,at:$}),P.every(({b:F},R)=>F===w[R]))break;let T=1/0;const j=Gt.map(F=>c(w,P,F,k)),C=Gt.map(F=>{const[R,q]=j[F],J=Ti(z[F],R,q);T=Math.min(T,J);const Y=P[F];if(Y.c!==1)for(const oe of[0,1]){const ge=Y.r-oe*Y.c;T=Math.min(T,Ti(Y.b-oe,2*ge,Y.c*ge))}return!z[F]&&!R&&!q?0:J}),A=Math.log1p(T);if(_+A>t)break;if(!(A>0))return;w=$(A),k=k.map((F,R)=>{const q=P[R];return w[R]>.99?ke((F+T*(q.c-q.r))/(1+T*q.c)):1-w[R]}),_+=A,z=Gt.map(F=>{if(C[F]===0||Math.abs(C[F]-T)<=oc*T)return 0;const[R,q]=j[F],[J,Y]=rt[F],oe=(z[F]+T*(R+q*T))/((1+P[J].c*T)*(1+P[Y].c*T)),ge=i(w,F,k);return(!z[F]||!ge)&&Number.isFinite(oe)?oe:ge})}return{legs:h,multiple:S,limited:v}}return{field:d,plan:g}}function Jb(e,n){return e===n?()=>e:t=>{if(t<=0)return e;const r=Math.exp(-t),o=-Math.expm1(-t);return e.map((s,i)=>s===n[i]?s:ke(r*s+o*n[i]))}}function Vb(e,n){const t=Ab(e),{detect:r,outward:o}=Zb(e,t);function s(i){const c=[];let a=0,u=i,l=t.ties(i),p=!1,f;for(;;){if(ir(),f=r(u,l),f){p||=f.multiple,c.push({time:a,at:f.at});break}const m=t.select(u,l);p||=m.multiple||o&&l.rows===7;const d=Jb(u,m.b);if(c.push({time:a,at:d}),m.b===u)break;const g=t.next(u,m.b,l),y=Math.log1p(g.u);if(a+y>n)break;if(!(y>0)||c.length>=65536)return;u=d(y),a+=y,l=g}return{legs:c,multiple:p,repeat:f}}return{plan:s,field:t.field}}function Kb(e,n,t){const r=e.kind==="cube"?Gb(e,n):Vb(e,n);function o(u){const l=r.plan(u);if(!l)return;const{legs:p}=l;function f(m){if(m<=0)return u;const d=Math.min(m,n);let g=0,y=p.length;for(;y-g>1;){const h=g+y>>1;p[h].time<=d?g=h:y=h}return p[g].at(d-p[g].time)}return{at:f,...l}}const s=new WeakMap,i=new WeakMap;function c(u){const l=o(u);if(!l)return[];const p=Array.from({length:t+1},(f,m)=>l.at(n*(m/t)));return s.set(p,l),p}function a(u){const l=s.get(u);if(!l)return u;if(l.line)return l.line;const p=l.legs.map(b=>b.time),f=p.at(-1);l.limited||=l.repeat?.corners(n-f,b=>p.push(f+b));const m=t*Math.ceil(18*n/t),d=[],g=[],y=b=>{g.length&&g[g.length-1]>=b||(g.push(b),d.push(l.at(b*n)))};let h=0;for(let b=0;b<=m;b++){for(b%128===0&&ir();h<p.length&&p[h]<=n*(b/m);)y(p[h++]/n);y(b/m)}return i.set(d,g),l.line=d}return{field:r.field,sample:c,line:a,portrait:a,position:(u,l)=>s.get(u)?.at(l)??u[0],fractions:u=>i.get(u),nonuniqueFor:u=>!!s.get(u)?.multiple,drawingLimited:!0,drawingLimitedFor(u){return a(u),!!s.get(u)?.limited}}}function Wb(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const c of t){let a=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];a+=u*l}s+=c*a}return s}function Hb(e,n){const t=n.map(i=>Me(i.length).filter(c=>i[c]>0)),r=Me(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?Pf:[[1,1],[1,-1]];for(const i of s){if(!Do([i],o))continue;const c=t.map(p=>p.slice());for(const[p,f]of r.entries())i[p]<0&&c[f].reverse();const a=r.filter((p,f)=>i[f]);if(!Yb(e,c,a))continue;const[u,...l]=a;return p=>{for(const f of l){const[m,d]=c[f];p[f][m]=p[u][c[u][0]],p[f][d]=p[u][c[u][1]]}return p.flat()}}}function Yb(e,n,t){const r=e.matrices.map(so),o=Me(e.corners.length).map(pt(e.kind).actions),s=n.some((i,c)=>i.length===2&&!t.includes(c));for(const i of[0n,1n,2n,3n,4n])for(const c of s?[0n,2n,4n]:[0n]){const a=t.map(p=>{const f=[0n,0n];for(const[m,d]of o.entries()){const g=n[p].indexOf(d[p]);if(g<0)continue;let y=r[p][m];for(let h=0;h<d.length;h++){if(h===p)continue;const b=t.includes(h)?i:c;d[h]===n[h][0]?y*=n[h].length===1?4n:4n-b:d[h]===n[h][1]?y*=b:y=0n}f[g]+=y}return f}),[u,l]=a[0];if(a.some(([p,f])=>u*f!==l*p))return!1}return!0}function Xb(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(p=>p.map(f=>f*t)),{groups:o,integrate:s,supportStationary:i}=io(e,1,t),c=Math.max(...e.matrices.map(p=>Math.max(...p)/Math.min(...p)-1));function a(p){return o.map(({pairs:f},m)=>{const d=p[m],g=d.map(()=>0),y=Wb(r[m],p);for(const{base:h,action:b,gain:v}of f){if(!d[h]||!d[b])continue;const x=v(p),_=x>0?d[h]*(d[b]*x/y):d[b]*(d[h]*x/y);g[h]-=_,g[b]+=_}return g})}function u(p){const f=He(e,p);return i(p,f)?p.map(()=>0):fr(e,a(f))}function l(p,f,m=1/64){const d=He(e,p);if(i(p,d))return()=>p;const g=e.kind==="simplex"?Af(e,p):Hb(e,d);return s(p,f,m,d,a,g,{tolerance:2e-11})}return{field:u,solve:l,speed:c}}function Qb(e,n,t){const{field:r,solve:o,speed:s}=Xb(e);return{field:r,...Hn(n,t,i=>o(i,n),Math.max(18,9*s))}}function ey(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,c)=>{const a=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-a+i:i-a+o);return c&&(o=a,s=u),r+t*(a+u)}}function ny(e,n){return Zf(e,n,"ftrl")}function Zf(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:c,coordinates:a,supportStationary:u,supportAlignment:l,split:p}=io(e);function f(g){const y=He(e,g);if(u(g,y))return g.map(()=>0);const h=c.map(({pairs:b},v)=>{const x=y[v],_=x.map(()=>0);for(const{base:w,action:k,gain:z}of b){const S=x[w]*x[k]*z(y);_[w]-=S,_[k]+=S}return _});return fr(e,h)}function m(g){const y=He(e,g);if(!r&&u(g,y))return Array(t+1).fill(g);const h=r?void 0:l(g,y),b=da(o),v=c.map(({pairs:k},z)=>{const S=y[z],E=k.filter(({base:N,action:$})=>S[N]>0&&S[$]>0),P=E.map(({base:N,action:$})=>ey(S[N],S[$],n));return(N,$,T)=>{const j=T&&r?S.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!E.length)return S;let C=!1;const A=E.map(({base:q,action:J,gain:Y},oe)=>{const ge=Y($)+(j?j[J]-j[q]:0);return ge!==0&&(C=!0),P[oe](ge,T)});if(!C)return h?N.slice():N;if(E.length===1){const{base:q,action:J}=E[0],Y=S.map(()=>0);return Y[q]=Le(-A[0]),Y[J]=Le(A[0]),Y}const F=rc(A[0],A[1],A[2]),R=vt(F);return F.map(q=>q/R)}}),x=[g];let _=h?p(h(y)):y;function w(k,z){const S=v.map((E,P)=>E(_[P],k,z));return h?p(h(S)):S}for(let k=0;k<t;k++){const z=s==="prox"?w(_,!1):_;_=w(z,!0);const S=a(_);if(k===0&&!r&&i&&S.every((E,P)=>Math.abs(E-g[P])<1e-9)&&i(g))return Array(t+1).fill(g);x.push(S)}return x}const d=g=>g;return{field:f,sample:m,line:d,portrait:d}}function Au(e,n,t,r,o){function s(i){const{gain:c,action:a,base:u}=n[i];return c(t)+(o?o[a]-o[u]:0)}return Rf(e,s,r)}function Rf(e,n,t){const r=n(0);let o=0,s=1,i=r,c=0;if(e.length===3){const u=n(1),l=n(2),p=[(0-r-u)/3,(r-l)/3,(u+l)/3],f=t===void 0?p:e.map((d,g)=>d+t*p[g]),m=f.findIndex((d,g)=>d<0&&(t!==void 0||e[g]<=0));if(m<0)return f;o=m===0?1:0,s=m===2?1:2,i=m===0?l:m===1?u:r,c=e[m]/2}const a=e.map(()=>0);if(t===void 0)(i>0&&e[o]>0||i<0&&e[s]>0)&&(a[o]=-i/2,a[s]=i/2);else{const u=t*i/2;a[o]=Math.max(0,e[o]+c-u),a[s]=Math.max(0,e[s]+c+u),a[o]||(a[s]=1),a[s]||(a[o]=1)}return a}function sc(e){const n=vt(e);return n===1?e:e.map(t=>t/n)}function ic(e){const n=Ff(e,Au);function t(r,o,s){return n.groups.map(({pairs:i},c)=>sc(Au(r[c],i,r,o,s&&r[c].map(s))))}return{...n,update:t}}function ty(e,n){let t=0;return e.map(r=>{const o=Rf(r,s=>n[t+s],1);return t+=r.length===2?1:3,sc(o)})}function ry(e){if(e.kind==="square"){const[n,t]=e.low;if(n===-t&&e.high[0]===t&&e.high[1]===n)return 2*Math.PI/Math.abs(n)}if(e.kind==="simplex"){const{delta:n,differences:t}=e,r=n(1,0,0);if([0,1,2].every(o=>n((o+1)%3,o,o)===r&&n((o+2)%3,o,o)===-r))return 2*Math.PI/(Math.sqrt(3)*Math.abs(t[1][0][0]))}return 1/0}function oy(e){const{field:n,speed:t,rates:r,constant:o,update:s,alignFor:i,split:c,coordinates:a}=ic(e),u=ry(e);function l(p,f,m=1/64){if(n(p).every(S=>S===0))return()=>p;const d=He(e,p);if(o)return S=>S<=0?p:a(s(d,Math.min(S,f)));const g=i(p,d)??(S=>S.flat());let y=!1,h;const b=Xr(S=>(S.some(E=>E<0)&&(y=!0),g(r(c(S)))));function v(S,E){if(S===h)return S;const P=E/2;if(E*t<=.25){y=!1;const N=b(S,E);if(N.every(($,T)=>$===S[T])&&r(c(S)).every($=>$.every(T=>T===0)))return h=S;if(!y&&N.every($=>$>=0)){const $=b(b(S,P),P);if(!y&&$.every((T,j)=>T>=0&&Math.abs(T-N[j])<=2e-12*Math.max(.001,T,S[j]))){const T=$.map((j,C)=>Math.max(0,j+(j-N[C])/15));return g(c(T).map(sc))}}if(E*t<=1e-8)return g(s(c(S),E))}return v(v(S,P),P)}const x=Math.min(f,2*u),_=ei(p,x,Ya(Math.min(m,u/256),x,.25/t),g(d),v,S=>a(c(S)));if(f<=2*u)return _;const w=S=>{const E=Math.min(S,f);return _(E<=2*u?E:u+E%u)},k=e.kind==="square";return vt(p.map(S=>(S-(k?.5:1/3))**2))<=(k?.25:1/6)&&(w.period=u),w}return{field:n,solve:l,speed:t}}function sy(e,n,t){const{field:r,solve:o,speed:s}=oy(e);return{field:r,...Hn(n,t,i=>o(i,n),Math.max(18,9*s))}}function iy(e,{step:n,iterations:t,noise:r,randomSeed:o}){const{field:s,update:i,alignFor:c,split:a,coordinates:u}=ic(e);function l(f){if(!r&&s(f).every(b=>b===0))return Array(t+1).fill(f);const m=da(o),d=r?()=>r*(m()-.5)*Math.sqrt(12):void 0;let g=He(e,f);const y=!r&&c(f,g);y&&(g=a(y(g)));const h=[f];for(let b=0;b<t;b++)g=i(g,n,d),y&&(g=a(y(g))),h.push(u(g));return h}const p=f=>f;return{field:s,sample:l,line:p,portrait:p}}function ay(e,n,t){const r=e.map(s=>-t/s**(1/t)),o=e.indexOf(Math.max(...e));return s=>{const i=(f,m)=>r[m]-r[f]+s*n[f][m];let c=o;for(let f=0;f<e.length;f++)i(c,f)>0&&(c=f);const a=e.map((f,m)=>i(m,c)),u=(f,m)=>Number.isFinite(a[m])?(t/(f+a[m]))**t:e[m];let l=t,p=t*e.length**(1/t);for(let f=0;f<52;f++){const m=(l+p)/2;let d=0;for(let g=0;g<e.length;g++)d+=u(m,g);d>1?l=m:p=m}return e.map((f,m)=>u(p,m))}}function cy(e,n){const{weight:t,maxRate:r}=n,{groups:o,integrate:s,speed:i,supportStationary:c,supportAlignment:a,constantGains:u,coordinates:l}=io(e),p=tc(e),f=i*r,m=n===Dl?2:n===ql?1:0,d=m&&u();function g(b){return o.map(({pairs:v},x)=>{const _=b[x].map(t),w=vt(_),k=_.map(()=>0);for(const{base:z,action:S,gain:E}of v){const P=_[z]*(_[S]/w)*E(b);k[z]-=P,k[S]+=P}return k})}function y(b){const v=He(e,b);return c(b,v)?b.map(()=>0):fr(e,g(v))}function h(b,v,x=1/64){const _=He(e,b);if(c(b,_))return()=>b;if(d){const k=o.map(({pairs:z},S)=>{const E=_[S].map(()=>_[S].map(()=>0));for(const{base:P,action:N,gain:$}of z)E[P][N]=$(_),E[N][P]=-E[P][N];return ay(_[S],E,m)});return z=>z<=0?b:l(k.map(S=>S(Math.min(z,v))))}const w=e.kind==="simplex"?p(b):a(b,_);return s(b,v,x,_,g,w,{maxStep:.25/f,tolerance:2e-11})}return{field:y,solve:h,speed:f}}function uy(e){const{groups:n,field:t,speed:r,constant:o,update:s,alignFor:i,split:c,coordinates:a}=ic(e),u=n.flatMap(({pairs:p})=>p);function l(p,f,m=1/64){if(t(p).every(x=>x===0))return()=>p;const d=He(e,p);if(o)return x=>x<=0?p:a(s(d,Math.min(x,f)));const g=i(p,d);function y(x){const _=ty(d,x);return g?c(g(_)):_}const h=Xr(x=>{const _=y(x);return u.map(({gain:w})=>w(_))}),b=.25/r;function v(x,_){const w=_/2;if(_<=b){const k=h(x,_);if(_*r<=1e-8)return k;const z=h(h(x,w),w);if(z.every((S,E)=>Math.abs(S-k[E])<=2e-12+8*Number.EPSILON*Math.abs(S)))return z.map((S,E)=>S+(S-k[E])/15)}return v(v(x,w),w)}return ei(p,f,Ya(m,f,b),u.map(()=>0),v,x=>a(y(x)))}return{field:t,solve:l,speed:r}}function Fu(e,n,t,r){const{field:o,solve:s,speed:i}=r==="euclidean"?uy(e):cy(e,r);return{field:o,...Hn(n,t,c=>s(c,n),Math.max(18,9*i))}}function ly(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(c=>t||c.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function fy(e,n,t){const r=i=>i.map((c,a)=>n[a]-t*c),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((c,a)=>c-i[a]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function Lf(e,n,t){const r=He(e,t).flat();return He(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function py(e,n){const t=e.supportTies(),{on:r,support:o}=nc(e,1),s=l=>r(o(He(e,l))),i=l=>ly(l,n,e.kind==="simplex"),c=[];let a=!1;function u(l){const p=s(l);if(i(p))return;const f=p.encode(He(e,l)),m=fy(p,f,n),{points:d,incomplete:g}=jf(m);(g||!d.length)&&(a=!0);for(const y of d){if(s(y)!==p){a=!0;continue}const h=He(e,y),b=p.encode(h);if(b.every((x,_)=>Math.abs(x-f[_])<1e-11))continue;const v=p.gains(h).map((x,_)=>b[_]+n*x);if(!gb(m,b,f)||!v.every((x,_)=>Math.abs(x-f[_])<=1e-10)||!p.gains(p.shares(v)).every(x=>Math.abs(n*x)<=1e-10)){a=!0;continue}c.some(x=>Lf(e,y,x))||c.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const p=s(l.at(.5,.5));i(p)||(a=!0);for(const f of l.points)s(f)!==p&&u(f)}return{extra:c,rest:[...t.points,...c],restSets:t.sets,restIncomplete:a}}function dy(e,n){let t;const r=()=>t??=py(e,n.step),o=a=>r().extra.some(u=>Lf(e,a,u)),{rest:s,restSets:i,restIncomplete:c}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:c,...Zf(e,n,"prox",o)}}function my(e,n){if(!e.rest)return{rest:[],restSets:[]};if([Js,Vs,Ks,To,Hs,Ws].includes(e.engine))return{rest:n.ne,restSets:n.sets};const{points:t,sets:r}=n.supportTies();return{rest:t,restSets:r}}function Ai(e){const n=t=>t;return{diagnostic:e,field:()=>[],sample:()=>[],line:n,portrait:n,rest:[],restSets:[]}}const hy=(e,n)=>{if(e.engine===Za)return zb(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===Fa)return wb(n,e.lambda,e.horizon,e.resolution,e.rest);if(e.method==="flow"&&e.flow==="may"&&e.engine!==Ns)return Ai("Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.");if(e.engine===jo)return Ai("Dynamics are unavailable.");if(e.engine===qa)return dy(n,e);const t="",r=my(e,n);if(e.engine===La){const i=Ia(e.kernel??"");return typeof i=="string"?Ai(i):{diagnostic:t,...r,...Fu(n,e.horizon,e.resolution,i)}}if(e.engine===To||e.engine===Is||e.engine===Ra){const i=e.engine===To?"euclidean":e.engine===Is?Dl:ql;return{diagnostic:t,...r,...Fu(n,e.horizon,e.resolution,i)}}if(e.engine===Ws)return{diagnostic:t,...r,...Kb(n,e.horizon,e.resolution)};if(e.engine===Da)return{diagnostic:t,...r,...ny(n,e)};if(e.engine===Hs)return{diagnostic:t,...r,...iy(n,e)};if(e.engine===Ks)return{diagnostic:t,...r,...sy(n,e.horizon,e.resolution)};if(e.engine===Ns)return{diagnostic:t,...r,...Qb(n,e.horizon,e.resolution)};if(e.engine===Vs)return{diagnostic:t,...r,...jb(n,e.horizon,e.resolution)};if(e.engine===Js)return{diagnostic:t,...r,...Eb(n,e.horizon,e.resolution)};if(e.engine===Ca)return{diagnostic:t,...r,..._b(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...r,...lb(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...r,...ab(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...r,...hb(n.gains,e.horizon,e.resolution,e.engine===Aa)};const{low:o,high:s}=n;return{diagnostic:t,...r,field:([i,c])=>[i*(1-i)*Sn(c,o[0],s[0]),c*(1-c)*Sn(i,o[1],s[1])],...sb(e.horizon,e.resolution,o,s,e.engine===Ta)}};function gy(e=1/0){let n="",t="",r,o;return(s,i=!1)=>{const{game:c,method:a,flow:u,regularizer:l,kernel:p,lambda:f,temp:m,horizon:d,resolution:g,rule:y,step:h,iterations:b,noise:v,randomSeed:x,rest:_}=s,w=JSON.stringify([c.kind,c.payoffs]);n!==w&&(r=tb(c),n=w,t="");const k={engine:Ua(c,s),method:a,flow:u,regularizer:l,kernel:p,lambda:f,temp:m,horizon:d,resolution:g,rule:y,step:h,iterations:b,noise:v,randomSeed:x,rest:_},z=JSON.stringify([k,s.orbits,s.starts]),S=s.p.join(","),E=t!==z||o.timedOut&&(i||o.at!==S)||o.unresolved&&o.at!==S;if(E){const P=hy(k,r),N=s.orbits&&!P.diagnostic;o={...P,...r,active:N,seeds:s.starts,paths:[],track:[],at:""},t=z}if(o.at!==S){let P=!1;const N=T=>{if(P)return[];const j=o.sample(T);return j.length||(P=!0),e!==1/0&&o.drawingLimited&&o.portrait(j),j},$=rb(i?1/0:e,()=>({paths:E&&o.active?s.starts.map(N):o.paths,track:o.active?N(s.p):[s.p]}));o=P?{...o,at:S,active:!1,unresolved:!0,paths:[],track:[s.p],nonunique:!1}:$?{...o,at:S,...$,nonunique:!!o.nonuniqueFor&&(o.nonuniqueFor($.track)||$.paths.some(o.nonuniqueFor))}:{...o,at:S,active:!1,timedOut:!0,paths:[],track:[s.p],nonunique:!1}}return o}}const by=m1()??nf(),M={...by,...h1(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:Nt,discrete:We,end:It,history:Tt,currentRule:yy,ink:Cs,atTime:vy}=Go(M),Df=gy(4e3);let ne=Df(M);function ua(e=!1){ne=Df(M,e)}const on=()=>M.game.kind,qf=()=>on()==="square",Xt=()=>on()==="prism",Je=()=>on()==="simplex",ac=()=>qf()||Je(),En=()=>$t[on()][2],Uf=()=>M.game.payoffs,wy=()=>Uf().length,Dr=e=>"("+e.map(n=>we(n,M.precision)).join(", ")+")",ky=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[M.mode],cc=()=>M.mode==="experiment"?"Animation":M[M.mode];let Cu=0;function kn(){clearTimeout(Cu),Cu=window.setTimeout(()=>lf(M),120)}window.addEventListener("pagehide",()=>lf(M));function Gf(e){const[n,t]=e.split(".");if(t===void 0)return[M,n];if(n==="style")return[M.styles[M.layer],t];if(n==="p"||n==="axes")return[M[n],t];throw new Error("Unknown control "+e)}function In(e){const[n,t]=Gf(e);return Reflect.get(n,t)}function Vr(e,n){const[t,r]=Gf(e);e==="group"&&M.group==="custom"&&(M.customList=M.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&M.group==="custom"&&(M.starts=M.customList??[M.p.slice()]),M.group==="interior"&&(M.dz=Math.min(M.dz,.49)),M.starts=$s(M),M.highlight=0)}function ar(e){e.style.setProperty("--amount",Xi(ke((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function xy({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,v,x=e){return Re("gs-segs",Object.entries(v).map(([_,w])=>pn(qe(w,()=>x(b,typeof In(b)=="number"?+_:_),""),String(In(b))===_)))}function c(b,v,x){const _=pn(qe(b,x,"gs-switch"),v);return _.append(K("i")),_}function a(b,v,x=e){return c(v,!!In(b),()=>x(b,!In(b)))}function u(b,v=er(b)){return c(v,Nt(b),()=>n(b))}const l=(b,v)=>b?K("label","ga-field",K("span","ga-label",b),v):v;function p(b,v,x,_=e,w=""){const k=K("select","cursor-interaction");k.dataset.key=b,an(k,v||w);for(const[z,S]of Object.entries(x)){const E=K("option","",S);E.value=z,k.append(E)}return k.value=String(In(b)),k.onchange=()=>_(b,typeof In(b)=="number"?+k.value:k.value),l(v,K("span","ga-select",k,rr("chevron")))}function f(b,v,x,_,w,k,z="any"){const S=K("input");return S.type=x,S.value=String(v),an(S,b),x==="number"?(S.min=String(w),S.max=String(k),S.step=String(z),S.required=!0):S.maxLength=80,S.onchange=()=>{if(x==="number"&&!S.checkValidity()){S.reportValidity(),S.value=String(v);return}x==="number"&&_(S.valueAsNumber)},S}function m(b,v,x,_,w="any",k=e){const z=f(v,In(b),"number",S=>k(b,S),x,_,w);return z.dataset.key=b,z.onchange=()=>{if(!z.checkValidity()){Vn(v+" must be between "+x+" and "+_+(w===1?" in whole numbers.":".")),z.value=String(In(b));return}const S=z.valueAsNumber,E=()=>Wt.contains(document.activeElement)?document.activeElement:null;S!==In(b)&&(k===e&&!["height","width"].includes(b)?(Vr(b,S),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),kn(),Vn(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const P=E(),N=P?.dataset.key;P?.tagName!=="BUTTON"&&z.isConnected&&(s(),N&&cn('[data-key="'+N+'"]')?.focus({preventScroll:!0}))})):k(b,S))},l(v,z)}function d(b,v,x="",_){const w=f(v,In(b),"text",()=>{});return w.placeholder=x,w.dataset.key=b,w.oninput=()=>{Vr(b,w.value),_?_():t(),kn()},l(v,w)}function g(b,v,x,_,w,k){const z=an(K("input"),v);return z.type="range",z.min=String(x),z.max=String(_),z.step=String(w),z.value=String(In(b)),ar(z),z.dataset.key=b,z.oninput=()=>{ar(z),k(z.valueAsNumber)},z}function y(b,v,x,_,w=1,k="",z){const S=K("output","",In(b)+k);S.dataset.read=b;const E=g(b,v,x,_,w,P=>{Vr(b,P),S.textContent=P+k,z?z():t(),kn()});return K("label","ga-setting",Ie(K("span","ga-label",v),S),E)}function h(b,v=er(b)){return pn(qe("",()=>n(b),"gs-action gs-plain",Nt(b)?"eye":"off",(Nt(b)?"Hide ":"Show ")+v.toLowerCase()),Nt(b))}return{segments:i,switchButton:c,toggle:a,layerToggle:u,label:l,dropdown:p,input:f,num:m,textField:d,range:g,slide:y,eye:h}}const ko=e=>Object.fromEntries(e.map(n=>[n,n]));function la(e){const n=K("i","ga-marker");if(n.dataset.marker=M.styles[e].marker,n.style.color=Cs(e),e==="sink"){const t=K("i","ga-pair",n,n.cloneNode());return t.style.color=Cs(e),t}return n}function er(e){return We()&&e==="field"?M.rule==="pg"?"Projection field":"Replicator field":We()&&e==="rest"?"Fixed points":Uo[e][0]}function Bf(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function Jf(e,n,t=!1){if(n.diagnostic)return n.diagnostic;if(n.unresolved)return"Best-Response could not resolve the sequence of switches. Try a shorter horizon or a different starting point.";if(n.timedOut)return"Orbit calculation stopped. Try a shorter horizon or fewer starting points.";const{history:r,discrete:o,show:s}=Go(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.nonunique&&i.push("Nonunique solutions. GameSeer shows one reproducible trajectory per starting point."),n.active&&n.drawingLimited){const c=a=>n.drawingLimitedFor?.(a,r()||t)??!0;(s("trace")&&c(n.track)||!r()&&s("orbits")&&n.paths.some(c))&&i.push(e.method==="flow"&&e.flow==="br"?e.game.kind==="cube"?"GameSeer approximates very rapid cycles and omits some turns from the drawing. Shorten the time horizon for more detail.":"Some rapid switches may be missing from the drawing. Playback positions and CSV samples use the full solution.":"Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function _y(e,n){const{discrete:t}=Go(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.unresolved?Jf(e,n):n.timedOut?"Calculation stopped. Run again to export the complete trajectory.":n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash and sink equilibria are included. "+n.diagnostic:n.restIncomplete?Bf(t()):t()?"Includes Nash equilibria, sink equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria, sink equilibria and rest points of the selected dynamics.":"Nash and sink equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function ws(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function My(){return ne.binaryGains.map((e,n)=>{const t=En().filter((c,a)=>n!==a),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return ws([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function zy(){const e=Re("ga-eq"),n=We()?M.rule:M.flow==="ftrl"&&M.regularizer==="entropic"?"rep":M.flow;function t(a,u){for(const l of u.split(/(logit)(?=\()/))l==="logit"?a.append(K("span","ga-operator",l)):hf(a,l);return a}function r(a,u=!1){const l=Re("ga-block"+(u?" ga-subblock":""));for(const[p,f]of a)l.append(t(K("i"),p+(n==="br"&&!u?" ∈":" =")),t(K("span","ga-math"),f));e.append(l)}if(!We()&&n==="ftrl"){if(M.regularizer==="euclidean")r([["ẏ","v(x)"],["x","Π_Δ(y)"],["y(0)","x(0)"]]),e.append(Oe("Π projects scores onto each player’s simplex. Field arrows appear only in the interior."));else{const a=M.regularizer==="tsallis"?"x_i^{3/2}":M.regularizer==="barrier"?"x_i^2":"1 / θ″(x_i)";r([["ẋ_i","w_i (v_i − v̄)"],["v̄","Σ_j w_j v_j / Σ_j w_j"],["w_i",a]]),e.append(Oe("The sums run over each player’s actions."))}return e}const o=a=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[a];function s(a,u,l){const p=a+"(1 − "+a+")",f="logit("+a+")";switch(n){case"rep":return p+" "+u;case"may":return p+" "+u+" / "+l;case"entropy":return p+" ["+u+" − λ "+f+"]";case"imit":return"σ("+f+" + "+u+"/T) − "+a;case"logit":return"σ("+u+"/T) − "+a;case"br":return"B("+u+") − "+a;case"smith":return"(1 − "+a+") ["+u+"]₊ − "+a+" [−"+u+"]₊";case"bnn":return"(1 − "+a+")² ["+u+"]₊ − "+a+"² [−"+u+"]₊";case"projection":return"Π_{T("+a+")}("+u+" / 2)";case"pg":return"Π_{[0,1]}("+a+" + η "+u+" / 2)";case"ftrl":return f+" + η "+u;case"prox":return f+" + η "+u+"^+";default:return""}}function i(a,u,l){return[n==="pg"?a+"⁺":We()?"logit("+a+"⁺)":o(a),s(a,u,"ū"+["₁","₂","₃"][l])]}if(!Xt()&&!Je()){const a=My(),u=En().map(l=>"Δv_"+l);r(En().map((l,p)=>i(l,u[p],p))),r(a.map((l,p)=>[u[p],l]),!0)}else{const[a]=ne.matrices,u=Je()?Me(3).map(g=>ws(En().map((y,h)=>[a[3*g+h],y]))):Me(3).map(g=>ws([[a[2*g+1]-a[2*g],"y"],[a[2*g],""]])),l=Je()?En():["p","q","(1 − p − q)"],p=["₁","₂","₃"],f=l.map((g,y)=>g+"u"+p[y]).join(" + "),m=En().slice(0,Je()?3:2).map((g,y)=>{const h=p[y],b=We()?g+"⁺":o(g);switch(n){case"rep":case"may":return[b,g+" (u"+h+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[b,g+" (v"+h+" − v̄)"];case"bnn":return[b,"g"+h+" − "+g+" Σⱼ gⱼ"];case"smith":return[b,"Σⱼ (mⱼ g"+h+"ⱼ − "+g+" gⱼ"+h+")"];case"br":return[b,"BR(u)"+h+" − "+g];case"projection":return[b,"[Π_{T(m)}(u)]"+h];case"pg":return[b,"[Π_Δ(m + η u)]"+h];default:return[b,"w"+h+" / Σⱼ wⱼ"+(We()?"":" − "+g)]}});Xt()&&m.push(i("y","Δv_y",1)),r(m);const d=p.map((g,y)=>["u"+g,u[y]]);if(["rep","may","bnn"].includes(n)&&d.push(["ū",f]),n==="entropy"&&d.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",f.replaceAll("u","v")]),(n==="imit"||n==="logit")&&d.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&d.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&d.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),(n==="ftrl"||n==="prox")&&d.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),ne.kind==="prism"){const[g,y,h]=ne.gains.g;d.push(["Δv_y",ws([[g-h,"p"],[y-h,"q"],[h,""]])])}r(d,!0),(["entropy","imit","smith","projection"].includes(n)||We())&&e.append(Oe(Je()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const c=M.game.coordinates.split(",");return e.append(Oe(En().map((a,u)=>a+" = Pr("+c[u][0].toUpperCase()+c[u].slice(1)+")").join("  ·  "))),!Je()&&["imit","ftrl","prox"].includes(n)&&e.append(Oe("logit(t) = log(t / (1 − t))")),n==="projection"&&e.append(Oe("Π projects onto the tangent cone T.")),n==="br"&&(Je()||e.append(Oe("B(d) is {0} for d < 0, [0, 1] for d = 0 and {1} for d > 0.")),(Je()||Xt())&&e.append(Oe("BR(u) contains all mixtures over actions with maximal payoff. Its components use the same mixture."))),n==="pg"&&e.append(Oe(Xt()||Je()?"Π is Euclidean projection. Δ is the probability simplex.":"Π clips each share to [0, 1].")),!Je()&&["logit","imit"].includes(n)&&e.append(Oe("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(Oe("[a]₊ = max(a, 0)")),e}function Sy(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:c,num:a,toggle:u,layerToggle:l}=e,{open:p,toTab:f,toggleFly:m,change:d,update:g,inspector:y,resetTime:h,repaint:b}=n;let v=on(),x=[],_="",w=null,k={adjT:6};const z=()=>w?.kind??on();let S=0,E=0;const P=()=>M.game.preset??M.game,N=new Map;function $(D=!1){D?N.clear():N.set(P(),{game:M.game,heading:M.heading,axes:M.axes,p:M.p,file:M.file}),w=null,S=0,x=[],M.customList=void 0}function T(D){if(w=null,D==="games")v=on();else{if(D==="new"){const U="Untitled "+$t[v][0],G=new Set([M.game.name,...Array.from(N.values(),H=>H.game.name)]);let B=U;for(let H=2;G.has(B);H++)B=U+" ("+H+")";w=Xg(v,B)}_=(w??M.game).name,x=structuredClone((w??M.game).payoffs),E=w?0:S,k={adjT:M.game.kind==="cube"?M.game.adjT??6:6}}}const j=(D=on())=>({R:D==="square"||D==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:D==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function C(D){const U=M.mode;A(D),f(U==="explore"?"Game":cc())}function A(D){if(D===P())return;h(),$();const U=N.get(D);M.horizon===Vi(M.game.preset)&&(M.horizon=Vi(typeof D=="string"?D:D.preset)),M.game=U?.game??(typeof D=="string"?Hi(D):D),M.file=U?.file??Gr(M.game.name),M.axes=U?.axes??[...En()],M.heading=U?.heading??"",M.p=U?.p??(typeof D=="string"?at[D].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[D.kind]),Object.assign(M,{group:"sample",highlight:0,...ja(on()),eqIndex:60,view:"phase"}),M.starts=$s(M)}function F(){const D=Re("ga-games");for(const[B,[H,se,,ce]]of Object.entries($t)){const Fe=Ne(null,"svg",{viewBox:B==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});Ne(Fe,"path",{d:ce,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const dn=qe("",()=>{v=B,y()},"");dn.append(Fe,K("span","",H)),ye(dn,"data-tooltip",se),D.append(pn(dn,v===B))}ie(Ae("Game type"),D,it("New game",()=>p("new"),"edit"));const U=new Set;for(const{game:B}of N.values())!B.preset&&B.kind===v&&U.add(B);if(!M.game.preset&&on()===v&&U.add(M.game),U.size){const B=Re("ga-list");for(const H of U){const se=qe(H.name,()=>C(H),"");se.append(rr(H===M.game?"check":"caret")),B.append(pn(se,H===M.game))}ie(Ae("Your games"),B,Oe("Save each game to reopen it in another session."))}const G=Re("ga-list");for(const B of Object.keys(at))if(at[B].shape===v){const H=at[B],se=B===M.game.preset?M.game:N.get(B)?.game,ce=qe((se?.name??H.name)+(se&&Ao(se)?" · edited":""),()=>C(B),"");ce.append(rr(B===M.game.preset?"check":"caret")),G.append(pn(ce,B===M.game.preset))}ie(Ie(Ae("Examples"),Oe($t[v][1])),G),v===on()&&ie(qe("Edit current game",()=>p("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function R(D){return(D<0?"−":D>0?"+":"")+Math.abs(D)}function q(D,U){U?E=D:S=D,gi(".ga-faces button").forEach((G,B)=>pn(G,B===D));for(const G of gi(".ga-matrices table"))G.inert=Number(G.dataset.face)!==D}function J(D=!1){if((D?z():on())!=="cube")return null;const U=an(Re("gs-segs ga-faces"),"Player 3 action");return ye(U,"role","group"),j("cube").T.forEach((G,B)=>{U.append(pn(qe(G,()=>q(B,D),""),B===(D?E:S)))}),U}function Y(D=-1,U=0){const G=D>=0,B=G?z():on(),H=B==="cube",se=G?x:Uf(),{payoffIndex:ce}=pt(B),{R:Fe,C:dn,T:xn}=j(B),Qn=H?xn[U]:"",Ve=G?"Player "+(D+1)+" payoffs":"Payoffs",de=an(K("table","gs-pay"+(G?" ga-editgrid":"")),Ve+(H?" · "+Qn:""));H&&(de.dataset.face=String(U),de.inert=U!==(G?E:S));const Ke=K("th");ye(Ke,"aria-hidden",!0);const tn=(vn,zt)=>{const Bn=K("th","",vn);return Bn.scope=zt,Bn},Tn=K("tbody");de.append(K("thead","",K("tr","",Ke,dn.map(vn=>tn(vn,"col")))),Tn);for(let vn=0;vn<Fe.length;vn++){const zt=K("tr","",tn(Fe[vn],"row"));for(let Bn=0;Bn<dn.length;Bn++){const et=ce(vn,Bn,U),An=K("td");if(G){const mt="Player "+(D+1)+", "+Fe[vn]+", "+dn[Bn]+(H?", "+Qn:""),Pn=t(mt,se[D][et],"number",()=>{},-999,999);Pn.onchange=null,Pn.oninput=()=>{x[D][et]=Pn.checkValidity()?Pn.valueAsNumber:NaN},An.append(Pn)}else if(Je())An.append(R(se[0][et]));else if(H)An.className="ga-triple",An.append("("),se.forEach((mt,Pn)=>{Pn&&An.append(", "),An.append(K("span","",String(mt[et]).replace("-","−")))}),An.append(")");else{const mt=R(se[0][et]),Pn=R(se[1][et]);An.append(K("b","",mt),", ",K("em","",Pn)),mt.length+Pn.length>8&&(An.style.fontSize=".86em")}zt.append(An)}Tn.append(zt)}return de}function oe(D=-1){return(D>=0?z():on())!=="cube"?Y(D):Re("ga-matrices",Y(D,0),Y(D,1))}function ge(){if(w||M.game.preset!=="adjacent")return;const D=s("t",t("Parameter t",k.adjT,"number",G=>{k.adjT=G},-100,100)),U=qe("Fill from parameter",()=>{x=structuredClone(at.adjacent.a),x[2][6]=k.adjT,y()},"ga-soft","matrix");ie(Ae("Game parameter"),wn(D,U))}function je(D){const U=K("i","ga-player");return U.dataset.player=String(D+1),ye(U,"aria-hidden",!0),U}function Ge(){const D=t("Game name",_,"text",()=>{});D.required=!0,D.oninput=()=>{_=D.value},ie(s("Game name",D),J(!0)),ge();for(let U=0;U<x.length;U++){const G=Ae(x.length===1?"Payoff matrix":"Player "+(U+1)+" payoffs");x.length!==1&&G.prepend(je(U)),ie(G,oe(U))}ie(wn(qe(w?"Zero payoffs":M.game.preset?"Preset":"Revert",()=>{const U=w??(M.game.preset?Hi(M.game.preset):M.game);x=structuredClone(U.payoffs),w||(_=U.name),k={adjT:6},y()}),qe("Randomize",()=>{x=x.map(U=>U.map(()=>Math.floor(Math.random()*9)-4)),y()},"ga-soft","dice")),wn(qe("Cancel",()=>p(w?"new":"edit")),it(w?"Create game":"Apply",Xn)),Oe("Save applies these edits and downloads the experiment as JSON."))}function Xn(){const D=_.trim()||w?.name||"";if(!Hl.safeParse(D).success)return Vn("Enter a game name of 1–80 characters."),!1;if(x.flat().some(H=>!Number.isFinite(H))){Vn("Complete every payoff field with a number between −999 and 999.");const H=cn(".ga-editgrid input:invalid"),se=H?.closest("table");return se?.inert&&q(Number(se.dataset.face),!0),H?.focus(),!1}const U=!!w,G=structuredClone(x),B=U||JSON.stringify(M.game.payoffs)!==JSON.stringify(G);return w&&A(w),S=E,(U||D!==M.game.name&&[Gr(M.game.name),"gameseer",M.game.name,""].includes(M.file))&&(M.file=Gr(D)),M.game.name=D,M.game.payoffs=G,M.game.kind==="cube"&&M.game.preset==="adjacent"&&(M.game.adjT=k.adjT),B&&(M.group==="sample"&&(M.starts=$s(M)),h()),f("Game"),!0}function Te(D){h(),M.p=D.slice(),xt(),b(),kn()}function xt(){for(const G of gi("[data-coordinate]")){const B=Number(G.dataset.coordinate),H=M.p[B];G!==document.activeElement&&G.valueAsNumber!==H&&(G.value=G.type==="number"?we(H,5).toFixed(Math.max(2,String(we(H,5)).split(".")[1]?.length||0)):String(H)),G.type==="range"&&ar(G)}const D=cn("[data-third]");D&&(D.textContent=String(we(1-M.p[0]-M.p[1],4)));const U=cn("[data-live-result]");U&&(U.textContent=Dr(M.p))}function _t(D=!1){const U=Re("gs-sliders"),G=Ae("Initial point");G.prepend(K("i","gs-point")),En().forEach((ce,Fe)=>{const dn=K("span","",ce,K("sub","","0")),xn=de=>{const Ke=M.p.slice();if(Ke[Fe]=de,Xt()&&Fe<2&&Ke[0]+Ke[1]>1&&(Ke[1-Fe]=1-de),Je()){const tn=(Fe+1)%3,Tn=(Fe+2)%3,vn=Ke[tn]+Ke[Tn];Ke[tn]=ke(we((1-de)*(vn>0?Ke[tn]/vn:.5),6),0,1-de),Ke[Tn]=Math.max(0,1-de-Ke[tn])}Te(Ke)},Qn=c("p."+Fe,"Initial "+ce,0,1,.001,xn),Ve=t("Initial "+ce+" value",M.p[Fe].toFixed(2),"number",xn,0,1);Ve.oninput=()=>{Ve.checkValidity()&&xn(Ve.valueAsNumber)},Ve.onblur=()=>{Ve.value=String(we(M.p[Fe],5))},Ve.onchange=()=>{Ve.checkValidity()||(Ve.value=String(M.p[Fe]))},Qn.dataset.coordinate=String(Fe),Ve.dataset.coordinate=String(Fe),U.append(Re("gs-start",dn,Qn,Ve))});const B=K("output");B.dataset.third="";const H=Xt()?Oe(["Pr("+j().R[2]+") = 1 − p",K("sub","","0")," − q",K("sub","","0")," = ",B]):null,se=Ie(G,D?an(sn("Settings",()=>f("Points"),"settings"),"Settings for initial points"):sn("Random",()=>{const ce=En().map(()=>we(Math.random(),2));Xt()&&ce[0]+ce[1]>1&&(ce[0]=we(1-ce[0],2),ce[1]=we(1-ce[1],2)),Te(Je()?pt(on()).safe(ce):ce)},"dice"));ie(se,U,H),xt()}const Zt=()=>M.flow==="may"?Ea:Ll;function ao(){if(We()||M.flow!=="ftrl")return null;const D=r("regularizer","Regularizer",Oa);if(M.regularizer!=="custom")return D;const U=t("Kernel θ(z)",M.kernel,"text",()=>{});U.dataset.key="kernel",U.removeAttribute("maxlength"),U.spellcheck=!1;const G=xr("");G.setAttribute("role","alert"),G.hidden=!0;function B(){const se=U.value.trim(),ce=Ia(se);if(typeof ce=="string"){G.textContent=ce+" Plot unchanged.",G.hidden=!1,U.setAttribute("aria-invalid","true");return}d("kernel",se)}function H(){U.removeAttribute("aria-invalid"),G.hidden=!0}return U.oninput=H,U.onkeydown=se=>{se.key==="Enter"&&B(),se.key==="Escape"&&(U.value=M.kernel,H(),se.stopPropagation())},Re("ga-group",D,Re("ga-kernel",s("Kernel θ(z)",U),it("Apply",B)),G)}function Rt(){const D=Je()?null:Re("ga-players",Me(wy()).map(ce=>K("span","",je(ce),"Player "+(ce+1))));ie(Ie(Ae("Payoff matrix"),sn("Edit",()=>p("edit"),"edit")),Re("ga-paywrap",J(),oe(),D)),ie(Ie(Ae("Dynamics"),an(sn("Settings",()=>f("Dynamics"),"settings"),"Settings for dynamics")),We()?r("rule","",Os,d,"Learning rule"):r("flow","",Zt(),d,"Dynamics"),ao()),_t(!0);const U=qe(er("ne"),()=>f("Analysis"),"");U.prepend(la("ne"));const G=ne.sets.find(ce=>ce.region===ne.kind),B=G?G.name:ne.sets.length?ne.ne.length?ne.ne.length===1&&ne.sets.length===1&&!ne.sets[0].area?ne.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":ne.ne.length+" isolated + continuum":"Continuum":ne.ne.length===1&&ac()?Je()&&ne.ne[0].every(ce=>ce===1/3)?"(⅓, ⅓, ⅓)":Dr(ne.ne[0]):ne.ne.length?ne.ne.length+" shown":"None found",H=qe(er("sink"),()=>f("Analysis"),"");H.prepend(la("sink"));const se=Mt(ne.sinks.length,"component");ie(Re("ga-nash",U,K("span",ne.sets.length?"ga-count":"",B),o("ne")),Re("ga-sink",H,K("span","ga-count",se),o("sink"))).classList.add("ga-bottom")}function jr(){const D=We();ie(Re("ga-mode",K("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),D?r("rule","Learning rule",Os):r("flow","Dynamics",Zt()),ao()),D?ie(wn(a("step","Step size η",1e-4,2),a("iterations","Iterations",1,1e3,1)),wn(a("noise","Noise amplitude",0,10),a("randomSeed","Seed",1,9999,1))):ie(M.flow==="entropy"?a("lambda","Regularization weight λ",0,100):["logit","imit"].includes(M.flow)?a("temp","Temperature T",.01,100):null,wn(a("horizon","Time horizon",.1,100),a("resolution","Samples",50,Xl,1))),ie(Ae(D?"Update rule":"Equations of motion"),zy()),ie(Ie(sn("Calculation options",()=>f("Analysis"),"settings"),it("Update graph",()=>{h(),g(),Vn("Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function Un(D){return D.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(G=>G.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(G=>G.split(/[,\s]+/).map(Number))}function pr(){_t();const D={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},U=ie(Ie(Ae("Additional initial points"),o("start")),r("group","",D,d,"Initial point generator"));if(M.group==="random"&&U.append(wn(a("number","Count",1,bt,1),a("seed","Seed",1,9999,1)),sn("Resample",()=>d("seed",M.seed%9999+1),"dice")),["grid","interior"].includes(M.group)){const B=M.group==="interior",H=En().slice(0,Je()?2:3).map((se,ce)=>a((B?["ix","iy","dz"]:["dx","dy","dz"])[ce],"d"+se,.025,B?.49:1));U.append(wn(...H.slice(0,2))),H.length>2&&U.append(wn(...H.slice(2))),B&&U.append(Oe("Half-step offsets · spacing 2d"))}if(M.group==="custom"){const B=an(K("textarea"),"Custom initial points");B.rows=3,B.maxLength=bt*100,B.value=M.starts.map(H=>H.join(", ")).join(`
`),U.append(Oe("One point per line · "+En().join(", ")),B,wn(qe("Add current",()=>{if(Un(B.value).length>=bt)return Vn("The list can contain up to "+bt+" points.");B.value+=(B.value.trim()?`
`:"")+M.p.join(", ")}),it("Apply list",()=>{const H=Un(B.value);if(H.length>bt||!H.every(pt(on()).validPoint))return Vn("Use up to "+bt+" valid points in "+En().length+" coordinates"+(Xt()?" with p + q ≤ 1.":Je()?" with p + q + r = 1.":"."));M.starts=H,M.highlight=0,g()})))}const G=ne.seeds.length;if(G){M.highlight=ke(M.highlight,0,G-1);const B=Object.fromEntries(ne.seeds.map((H,se)=>[se,se+1+"   "+Dr(H)]));ie(Ie(Ae("Highlight a point"),Oe(G+(G===bt?" points (max)":" points"))),wn(r("highlight","",B,(H,se)=>{M.highlight=Number(se),Te(ne.seeds[M.highlight]),y()},"Point index"),qe("Use point",()=>{Te(ne.seeds[M.highlight]),y()})),M.group!=="custom"?sn("Edit as a list",()=>{M.group="custom",M.highlight=0,g()},"edit"):null)}ie(Ie(sn("Orbit settings",()=>f("Dynamics"),"settings"),sn("Show layers",()=>m("layers"),"layers"))).classList.add("ga-bottom")}function Gn(D){if(!D.length)return Oe("No points found.");const U=Re("ga-coords"),G=B=>qe(Dr(B),()=>Te(B),"ga-soft","target","Use as initial point");if(U.append(...D.slice(0,12).map(G)),D.length>12){const B=qe("Show "+(D.length-12)+" more",()=>{const H=D.slice(12).map(G);B.replaceWith(...H),H[0].focus()});U.append(B)}return U}function Tr(D,U=!1){const G=U&&We(),B=of(D.name,G);if(D.region===ne.kind)return Re("ga-point-set",Ie(K("h3","",B),Oe(D.formula)));let H=M.eqIndex,se=H;const ce=()=>D.at(H/100,D.area?se/100:void 0),Fe=c("eqIndex",D.area?B+" first coordinate":G?"Point on fixed set":U?"Point on rest segment":"Point on equilibrium curve",0,100,1,xn=>{H=xn,M.eqIndex=xn,Te(ce())}),dn=D.area?c("eqIndex",B+" second coordinate",0,100,1,xn=>{se=xn,Te(ce())}):null;return Re("ga-point-set",Ie(K("h3","",B),Oe(D.formula)),...(D.equations??[]).map(xn=>Re("ga-formula",xn)),Fe,dn)}function Mt(D,U){return D+" "+U+(D===1?"":"s")}function Ar({profiles:D,vertices:U,edges:G,faces:B,whole:H},se){const ce=[Mt(D.length,"profile")];if(H)ce.push("whole "+(Je()?"triangle":on()));else if(!U.length)ce.push("no symmetric span");else{const Ve=G.filter(([Ke,tn])=>!B.some(Tn=>Tn.includes(Ke)&&Tn.includes(tn))),de=U.filter(Ke=>!G.some(tn=>tn.includes(Ke)));B.length&&ce.push(Mt(B.length,"face")),Ve.length&&ce.push(Mt(Ve.length,"edge")),de.length&&Je()&&ce.push(Mt(de.length,"point"))}const{R:Fe,C:dn,T:xn}=j(),Qn=D.map(([Ve,de,Ke],tn)=>{const Tn=Je()?"("+(Ve+1)+", "+(de+1)+")":[Fe[Ve],dn[de],xn[Ke]].filter(Boolean).join(", ");if(Je()&&Ve!==de)return K("span","",Tn);const vn=ne.corners[Je()?Ve:U[tn]];return qe(Tn,()=>Te(vn),"ga-soft","","Use "+Dr(vn)+" as initial point")});return Re("ga-point-set",Ie(K("h3","","Sink "+(se+1)),Oe(ce.join(" · "))),Re(on()==="cube"&&Qn.length>2?"ga-profiles ga-pairs":"ga-profiles",Qn))}function dr(){ie(Ae("Calculate"),Re("ga-border",u("orbits","Orbits"),l("field"),u("rest",We()?"Deterministic fixed points":"Rest points")),u("live","Live coordinates")),ie(Ie(Ae("Nash equilibria"),o("ne")),ne.ne.length||!ne.sets.length?Gn(ne.ne):null,...ne.sets.map(U=>Tr(U))),ie(Ie(Ae("Sink equilibria"),o("sink")),...ne.sinks.map(Ar),Oe(Je()?"Pairs give the two players’ actions. Only symmetric mixtures appear on the triangle.":"Each sink is a minimal set closed under better replies. Ties count in both directions.")),M.rest&&ie(Ie(Ae(er("rest")),o("rest")),ne.restIncomplete?xr(Bf(We())):null,ne.diagnostic?Oe("Unavailable for this choice of dynamics."):ne.rest.length||!ne.restSets.length&&!ne.restIncomplete?Gn(ne.rest):null,...ne.restSets.map(U=>ne.sets.includes(U)?U.region===ne.kind?Oe(We()?"Every point is fixed.":"Every point is at rest."):Oe("Includes the "+U.name+" · "+U.formula):Tr(U,!0))),ne.sets.some(U=>U.region===ne.kind)&&_t();const D=K("output","",Dr(M.p));D.dataset.liveResult="",ie(Re("ga-line ga-numbers","Initial point",D,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),sn("View data",()=>{M.exportTab="Data",p("export")},"export")).classList.add("ga-bottom")}return{startEditor:T,editorKind:z,applyEditor:Xn,leaveGame:$,shapeChoice:F,payoffEditor:Ge,gamePage:Rt,dynamicsPage:jr,pointsPage:pr,analysisPage:dr,movePoint:Te}}function Py(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:c}=n,{segments:a,toggle:u,layerToggle:l,label:p,dropdown:f,input:m,num:d,textField:g,slide:y,eye:h}=e;function b(){const w=Re("ga-layout"),k=M.width/M.height,z=()=>M.width>=M.height?we(M.width/M.height,2)+" ∶ 1":"1 ∶ "+we(M.height/M.width,2),S=u("locked","Lock aspect ratio"),E=K("output","",z());S.classList.add("ga-locked"),an(S,"Lock aspect ratio"),S.insertBefore(E,S.lastChild);const P=$o[M.format],N=P[1]===M.width&&P[2]===M.height?M.format:"custom";for(const[j,[C,A,F]]of Object.entries($o)){const R=qe("",()=>{if(j!=="custom"){const q=M.locked?we(A/k,3):F;if(q<30||q>500)return Vn("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");M.width=A,M.height=q}M.format=j,i()},"");R.dataset.layout=j,R.append(K("i"),K("span","",C,K("small","",j==="custom"?"Set size":A+" × "+F))),w.append(pn(R,j===N))}const $=m("Width (mm)",M.width,"number",()=>{},30,500),T=m("Height (mm)",M.height,"number",()=>{},30,500);for(const j of[$,T])j.oninput=()=>{if(!j.checkValidity())return;const C=j===$?j.valueAsNumber:M.locked?we(j.valueAsNumber*k,3):M.width,A=j===T?j.valueAsNumber:M.locked?we(j.valueAsNumber/k,3):M.height;if(Math.min(C,A)<30||Math.max(C,A)>500)return Vn("Both dimensions must be between 30 and 500 mm.");Vn(),M.width=C,M.height=A,M.format="custom";for(const F of w.querySelectorAll("button"))pn(F,F.dataset.layout===M.format);$!==j&&$.valueAsNumber!==C&&($.value=String(C)),T!==j&&T.valueAsNumber!==A&&(T.value=String(A)),E.textContent=z(),kn()},j.onchange=()=>{const C=j===$?M.width:M.height;j.valueAsNumber!==C&&(j.value=String(C),Vn("Both dimensions must be between 30 and 500 mm."))};ie(Ae("Canvas size"),w,wn(p("Width (mm)",$),p("Height (mm)",T)),S,y("padding","Margins",0,18,1,"%")),ie(Ae("Appearance"),f("background","",ko(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),sn("Use figure defaults",()=>{Object.assign(M,ef(M.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),ie(Ie(sn("Plot layers",()=>o("layers"),"layers"),it("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function v(){const w=u("labels","Show title");ie(Ae("Plot text"),g("heading","Title","Untitled plot",()=>{M.heading.trim()&&(M.labels=!0,pn(w,!0)),c()}),Oe("Rudimentary TeX commands supported"),w),Tt()?ie(u("axisLabels","Axis labels"),wn(g("timeAxis","X axis",We()?"Iteration":"Time"),g("probAxis","Y axis","Probability")),u("ticks","Tick labels"),d("ytick","Grid spacing y",.05,1)):qf()?ie(u("axisLabels","Axis labels"),wn(g("axes.0","X axis","x"),g("axes.1","Y axis","y")),u("ticks","Tick labels"),wn(d("xtick","Grid spacing x",.05,1),d("ytick","Grid spacing y",.05,1))):ie(d("xtick","Grid spacing",.05,1),Ae("Strategy history"),Oe("Variable names"),wn(...En().map((k,z)=>g("axes."+z,k,k)))),Tt()||ie(l("payoffLabels")),ie(y("points","Type size",8,20,.5," pt"))}function x(){const w=M.layer,k=M.styles[w],z=["ne","sink","rest","start","tracker"].includes(w),S=["payoffLabels","weight"].includes(w),E=Object.fromEntries(Object.keys(Uo).map(C=>[C,er(C)])),P=ne.diagnostic&&["trace","orbits","field","rest","tracker"].includes(w)?"Unavailable for this choice of dynamics.":!M.orbits&&["orbits","trace","tracker"].includes(w)||!M.rest&&w==="rest"?"Calculation disabled in Plot → Data":"";ie(Ie(Ae("Plot element"),h(w,E[w])),f("layer","",E,s,"Plot element"),P?Oe(P):w==="tracker"&&Nt(w)?Oe("The marker shows the current position."):null,w==="trace"&&!Tt()?u("style.initial","Show initial point"):null);const N=Re("gs-palette"),$=["nbRed","nbGreen","nbBlue","purple","black","custom"];$.includes(k.ink)||$.unshift(k.ink);for(const C of $){const A=qe("",()=>{M.mono=!1,k.scheme="Flat",s("style.ink",C)},"","check",Wi[C]);A.dataset.paint=C,A.style.setProperty("--sw",C==="custom"?k.custom:Ue(C)),N.append(pn(A,C===k.ink))}let T=null;if(k.ink==="custom"){const C=an(K("input","cursor-interaction"),"Custom color");C.type="color",C.value=k.custom;const A=an(K("input"),"Hex color");A.type="text",A.maxLength=7,A.value=k.custom.toUpperCase(),A.spellcheck=!1;const F=N.lastElementChild,R=q=>{k.custom=q,M.mono=!1,k.scheme="Flat",F.style.setProperty("--sw",q),c(),kn()};C.oninput=()=>{A.value=C.value.toUpperCase(),R(C.value)},A.oninput=()=>{const q="#"+A.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(q)&&(C.value=q,R(q))},A.onblur=()=>{A.value=k.custom.toUpperCase()},T=Re("ga-line ga-swatch-row",Oe("Custom"),C,A)}const j=w==="response";ie(Ie(Ae(S?"Text color":"Color"),Oe(M.mono?"Monochrome":k.scheme==="Flat"?Wi[k.ink]:k.scheme+" · time")),N,T,["trace","orbits"].includes(w)?a("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),j?y("style.size","Head size",5,26,1," pt"):y("style.size",z?"Marker size":S?"Text size":"Line weight",z?1:S?9:.25,z?13:S?20:5,z||S?.5:.25," pt"),z?f("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):S||j?null:a("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),ie(u("mono","Monochrome"),Ie(sn("Restore style",()=>{Object.assign(M.styles[w],$a()[w],{show:Nt(w)}),i()},"rewind"),sn("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function _(){ie(Ie(Ae("Orbit arrows"),sn("Line styles",()=>{M.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),ie(Ie(Ae(er("field")),h("field")),a("origin",{grid:"Uniform grid",seeds:"Initial points"}),M.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const w=ie(Ie(Ae("Preference arrows"),h("response"))),k=an(K("input"),"Preference arrow size"),z=K("output","",M.styles.response.size+" pt");k.type="range",k.min="5",k.max="26",k.value=String(M.styles.response.size),ar(k),k.oninput=()=>{M.styles.response.size=k.valueAsNumber,z.textContent=k.value+" pt",ar(k),c(),kn()},w.append(K("label","ga-setting",Ie(K("span","ga-label","Head size"),z),k),Ie("Payoff differences",h("weight"))),Je()&&w.append(Oe("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:v,stylePage:x,arrowsPage:_}}let $e="",bn="",ft=!1,Jo=!1,qn=!1,zo=0,So=0,gn=null,xe=null,xo=0,Fi=0,Ur=!0,Ht=null,yt=null;const ri=xy({change:Mr,layerSwitch:fc,repaint:$r,resetTime:oi,transport:Vo,inspector:wt}),{segments:us,toggle:fa,dropdown:kr,input:Oy,num:Ey,textField:Ny,range:Iy,slide:$y}=ri,Vf={update:kt,inspector:wt,repaint:$r,resetTime:oi,change:Mr,open:tr,toTab:nr,toggleFly:to},{startEditor:jy,applyEditor:Ty,editorKind:Ay,leaveGame:Kf,shapeChoice:Fy,payoffEditor:Zu,gamePage:Cy,dynamicsPage:Zy,pointsPage:Ry,analysisPage:Ly,movePoint:Ru}=Sy(ri,Vf),{layoutPage:Dy,labelsPage:qy,stylePage:Uy,arrowsPage:Gy}=Py(ri,Vf),ks=cn("#experiment-file"),Lu=cn("#file-error");function qo(e){Lu.hidden=!e,Lu.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const Po=()=>M.file.trim()||Gr(M.game.name);function Wf(){if(!(($e==="edit"||$e==="new")&&!Ty()))try{qn&&(Yn(),Ct()),kn(),ff(Ga(M),Po()+".json","application/json"),qo()}catch(e){qo(e)}}ks.onchange=async()=>{const e=ks.files?.[0];if(!e)return;ks.value="";let n;try{n=await g1(e)}catch(t){qo(t);return}Yn(),qo(),yt=null,gn=null,Kf(),Object.assign(M,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),nr(cc())};function uc(e=!1){xe?.cancelPreparation?.(),xe=E1(M,ne,{panel:$e,focus:ft,rotating:e,movieMode:Ir,activeEdit:qr,editCaption:By})}function lc(){xe?.preview&&$r()}let qr=null;function By(e,n,t,r,o){if(qr&&qr.blur(),t?.isConnected||(t=ls.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=an(K("input"),n);s.type="text",s.maxLength=80,s.value=String(In(e)),s.dataset.plotKey=e,Pe.querySelector('[data-label="'+e+'"]')?.remove();const i=Sr.clientWidth,c=Sr.clientHeight,a=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=a+"px",s.style.left=ke(r-a/2,8,i-a-8)+"px",s.style.top=ke(o-17,4,c-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(qr===s){if(qr=null,!u){const l=s.value.trim();Vr(e,l);const p=Wt.querySelector('input[data-key="'+e+'"]');p&&(p.value=String(In(e))),kn()}uc(),Ct()}},qr=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function oi(){Yn(),M.time=0}function Mr(e,n){Vr(e,n),["flow","regularizer","kernel","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&oi(),e==="layer"&&Tt()&&!["trace","tracker","border","grid"].includes(String(n))&&(M.view="phase"),kt()}function nr(e){$e="",bn="",ft=!1,Jo=!1,e==="Animation"?M.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(M.mode="figure",M.figure=e):(M.mode="explore",M.explore=e),kt()}function tr(e){e==="export"&&lc(),$e=$e===e?"":e,bn="",ft=!1,Jo=!1,($e==="games"||$e==="edit"||$e==="new")&&jy($e),$e==="export"&&(Yn(),Ur=!0,no()&&xe&&(yt={W:xe.W,H:xe.H,key:Hf(),scene:Uu(M)})),kt()}function fc(e){M.styles[e].show=!Nt(e),kt()}const no=()=>$e==="export"&&M.exportTab==="Plot",zr=()=>M.outputLayout==="view",Zs=()=>zr()?M.imageType:M.filetype,Jy=()=>Po()+"."+Zs().toLowerCase(),Hf=()=>JSON.stringify([M.game,M.view,M.p,M.time,M.theta,M.phi,M.roll,M.scale,M.depthCue,M.styles]);function pc(){const e=++Fi;if(cancelAnimationFrame(xo),xo=0,Ht&&(Ht.preview.remove(),URL.revokeObjectURL(Ht.url),Ht=null),!no()){yt=null;return}yt&&(qn||Hf()!==yt.key)&&(yt=null);const n=cn("[data-image-action]"),t=cn("[data-image-status]"),r=cn("[data-image-size]"),o=cn("[data-image-bytes]"),s=yt??xe;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=dp(M,s);if(r.textContent=i.label,qn||gn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",xo=requestAnimationFrame(async()=>{xo=0;try{const c=Zs();if(c==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const a=zr()&&yt?yt.scene.cloneNode(!0):Uu(M),u=await mp(a,i,c,Ur);if(e!==Fi||!no()){URL.revokeObjectURL(u.url);return}Sr.append(u.preview),Ht=u,n.disabled=!1,o.textContent=u.bytes<1e6?we(u.bytes/1e3,1)+" KB":we(u.bytes/1e6,2)+" MB",t.textContent=""}catch(c){e===Fi&&(t.textContent=c instanceof hp?c.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function Vy(){if(!Ht)return;const e=K("a");e.href=Ht.url,e.download=Jy(),e.click()}function Ky(){const e=M.exportTab==="Data",n=M.exportTab==="Movie",t=n?"mov":e?M.data==="Trajectory"?"csv":"json":Zs().toLowerCase(),r=K("span","ga-minor",Po()+"."+t);if(!e&&!n&&ie(Ae("Source"),us("outputLayout",{view:"Current view",paper:"Print layout"})),ie(Ny("file","File name",Gr(M.game.name),()=>{r.textContent=Po()+"."+t;const s=Rs.querySelector("textarea");e&&s&&(s.value=ms(M,ne))})),e){const s=an(K("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=ms(M,ne),ie(kr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),Ie(Ae("Data preview"),sn("Select all",()=>{s.focus(),s.select()})),s,r);const i=M.data==="Experiment"?it("Save experiment",Wf,"save"):it("Download "+t.toUpperCase(),()=>ff(ms(M,ne),Po()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=M.data==="Trajectory"&&!ne.active,ie(i,xr(_y(M,ne)));return}if(n)ie(kr("movie","QuickTime codec",ko(["H.264","ProRes 422"])),wn(Ey("seconds","Duration (s)",1,120,1),kr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),kr("trail","Other orbits",ko(["Full orbit","Reveal over time"])));else{const s=Zs(),i=ri.switchButton("Compact vector export",Ur,()=>{Ur=!Ur,pn(i,Ur),pc()}),c=s==="PNG"?zr()?us("multiplier",{1:"1×",2:"2×",4:"4×"}):kr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;ie(Ae("Format"),zr()?us("imageType",ko(["PNG","SVG"])):us("filetype",ko(["PDF","SVG","PNG"])),c,s!=="PNG"?i:null);const a=K("output","ga-export-size"),u=xr("Preparing image…"),l=an(K("output","ga-minor"),"File size");l.dataset.imageBytes="",a.dataset.imageSize="",u.dataset.imageStatus="",ye(u,"role","status");const p=it("Download "+s,Vy,"export");p.dataset.imageAction="",p.disabled=!0,ie(Ie(Ae(zr()?"Current view":"Print layout"),a),Ie(l,Oe(M.background)));const f=gf(M).points;ie(p,u,!zr()&&f<M.points?xr("Base type reduced to "+we(f,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=M.width+" × "+we(M.height,2)+" mm";ie(Ie(Ae("Output preview"),sn("Layout",()=>nr("Layout"),"photo")),Re("ga-values",Ie("Size",K("output","",o)),Ie("Background",K("output","",M.background)),Ie("Color",K("output","",M.mono?"Monochrome":"Full color")),Ie("Frames",K("output","",M.seconds*M.fps))),r),ie(it(qn?"Pause preview":"Play preview",()=>{Xf(),wt()},qn?"pause":"play"),xr("Movie preview only.")).classList.add("ga-bottom")}function Wy(){ie(Ae("Playback"),kr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),fa("loop","Loop playback"),fa("live","Live coordinates")),ie(Ae("Game and data"),qe("Choose a game",()=>tr("games"),"ga-soft","book"),qe("Inspect data",()=>{M.exportTab="Data",tr("export")},"ga-soft","matrix"))}function Hy(){ie(xr("Clear edited games, points and formatting?"),wn(qe("Cancel",()=>{Jo=!1,wt()}),it("Reset all",()=>{Yn(),Kf(!0),Object.assign(M,nf(),hs,{highlight:0,exportTab:"Plot",data:"Experiment"}),nr("Game")})))}function Yy(){const e=$e==="new"?Ay():on(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=$t[e][0].split(" "),r=gp(n);r.append(K("span",""," "+t));const o=Ie(r),s=!$e&&M.mode==="explore";$e?o.append(sn("Back",()=>tr($e),"back")):(s&&o.append(sn("Reset",()=>{Jo=!0,wt(),Rs.scrollTop=0},"rewind")),(s||M.mode==="figure")&&o.append(sn("Games",()=>tr("games"),"book")));const i=$e==="new"?"New game":M.game.name+(Ao(M.game)?" *":""),c=s?qe(i,()=>tr("games"),"ga-name"):K("span","ga-name",i);if(s&&c.append(rr("chevron")),ns.replaceChildren(o,K("h1","ga-game-title",c)),$e==="edit"&&ns.append(Oe("Edit payoffs")),!$e&&!s&&ns.append(Oe(yy())),!$e&&M.mode==="figure"&&!ac()&&!Tt()){const a=kr("depthCue","Depth cue",Gl,(u,l)=>{Vr(u,l),$r(),kn()});a.classList.add("ga-depth"),ns.append(a)}Wt.classList.toggle("ga-sym",e==="simplex")}function wt(){Wt.style.getPropertyValue("--tab-height")&&window.scrollY<=0&&Wt.style.removeProperty("--tab-height"),Rs.replaceChildren(),bi.replaceChildren(),Vn();const e=M.mode==="figure",n=M.mode==="experiment";Wt.setAttribute("aria-label",$e||ky()+" settings"),Yy();const t=$e==="export"?["Plot","Data","Movie"]:$e||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];bi.hidden=!t.length;const r=$e==="export"?M.exportTab:cc();for(const s of t){const i=s==="Analysis"?"Data":s,c=()=>{if(window.scrollY>0){const{top:a,height:u}=Wt.getBoundingClientRect();Wt.style.setProperty("--tab-height",Math.min(u,window.innerHeight-a)+"px")}$e==="export"?Mr("exportTab",s):nr(s)};bi.append(pn(qe(i,c,""),r===s))}const o=$e?{games:Fy,edit:Zu,new:Zu,export:Ky}[$e]:{Game:Cy,Animation:Wy,Dynamics:Zy,Points:Ry,Analysis:Ly,Layout:Dy,Labels:qy,Style:Uy,Arrows:Gy}[r];Jo?Hy():o()}function to(e){bn=bn===e?"":e,dc()}const Xy=(e,n)=>we(df(e+n),12);function Ci(e,n){let t=M[e];const r=(a,u=!1)=>{a!==M[e]&&(M[e]=a,np(),$r(u),kn())},o=Oy(n+" in degrees",M[e],"number",r,0,360);o.dataset.angle=e,o.inputMode="decimal";const s=K("span","ga-angle-error","Use 0° to 360°.");ye(s,"role","alert"),s.hidden=!0,o.onfocus=()=>{t=M[e],o.select()},o.oninput=()=>{s.hidden=o.validity.valid,o.validity.valid&&r(o.valueAsNumber)},o.onchange=()=>{o.validity.valid&&r(o.valueAsNumber)},o.onblur=()=>{o.validity.valid||(o.value=String(t),r(t)),s.hidden=!0};const i=(a,u)=>{a.preventDefault(),r(Xy(M[e],u*(a.shiftKey?10:1)))};o.onkeydown=a=>{if(o.validity.valid&&(a.key==="ArrowUp"||a.key==="ArrowDown"))return i(a,a.key==="ArrowUp"?1:-1);if(!(a.key!=="Enter"&&a.key!=="Escape")){if(a.preventDefault(),a.stopPropagation(),a.key==="Escape")o.value=String(t),r(t);else if(!o.validity.valid){s.hidden=!1;return}o.blur()}};const c=Iy(e,n,0,360,"any",a=>{c.value=String(Math.round(a)),ar(c),r(c.valueAsNumber,c.matches(":active"))});return c.onchange=c.onpointerup=c.onpointercancel=c.onblur=lc,c.onkeydown=a=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[a.key];u&&i(a,u)},Re("ga-setting",Ie(K("span","ga-label",n),K("label","ga-degrees",o,"°")),s,c)}function dc(){const e=bn==="camera";gt.hidden=!bn;for(const t of["layers","camera"])ye(hn(t),"aria-expanded",bn===t);if(gt.replaceChildren(),!bn)return;if(gt.classList.toggle("ga-camera",e),gt.append(Ie(Ae(e?"Projection":"Layers"),qe("",()=>to(bn),"gs-action gs-plain","close","Close"))),e){gt.append(Oe($t[on()][1]),Ci("theta","θ · Tilt angle"),Ci("phi","φ · Azimuthal angle"),Ci("roll","ψ · Roll angle"),$y("scale","Zoom",.6,1.4,.05,"×"),fa("signpost","Show signpost")),gt.append(qe("Reset view",()=>{Object.assign(M,ja(on())),kt()},"ga-soft","rewind"));return}const n=Tt()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","tracker","start","field"],["ne","sink","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=Re("gs-layers");for(const o of t){const s=Nt(o),[,i]=Uo[o],c=pn(qe(Tt()&&o==="trace"?"Strategies":er(o),()=>fc(o),""),s),a=K("span","gs-sign");o==="ne"||o==="sink"||o==="rest"?a.append(la(o)):(a.style.color=o==="grid"&&M.styles.grid.ink==="mesh"?"var(--quiet)":Cs(o),a.append(rr(i))),c.prepend(a),c.append(rr(s?"eye":"off")),c.dataset.layer=o,r.append(c)}gt.append(r)}}function Ir(){return $e==="export"&&M.exportTab==="Movie"}function Vo(){const e=hn("play");e.replaceChildren(rr(qn?"pause":"play")),an(e,qn?"Pause trajectory":"Play trajectory");const n=hn("speed");n.textContent=M.speed+"×",an(n,"Playback speed, "+M.speed+"×"),pn(hn("loop"),M.loop);const t=cn('[data-var="time"]');t.max=String(It()),t.step=We()?"1":".01",cn(".gs-end").textContent=String(It()),cn(".gs-time i").textContent=We()?"n":"t";for(const r of[e,hn("rewind"),t,hn("speed"),hn("loop")])r.disabled=!ne.active}function Ct(){const e=We()?Math.round(M.time):M.time,n=cn('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),ar(n),cn('[data-read="time"]').textContent=We()?String(e):e.toFixed(2),xe?.playMarker(),$e==="export"&&M.exportTab==="Data"&&M.data==="Experiment"&&!qn&&!gn){const r=Rs.querySelector("textarea");r&&(r.value=ms(M,ne))}(no()||xo||Ht||yt)&&pc();const t=cn(".ga-live");if(!t.hidden){const r=vy(ne);t.replaceChildren(...En().map((o,s)=>hf(K("span"),(M.axes[s]||o)+" = "+r[s].toFixed(M.precision))))}}function Yn(){We()&&(M.time=Math.round(M.time)),qn=!1,zo=0,So&&cancelAnimationFrame(So),So=0,Vo()}function Yf(e){if(!qn)return;const n=zo?Math.min(.1,(e-zo)/1e3):0;zo=e;const t=Ir()?It()/M.seconds:M.speed*(We()?6:1);M.time+=n*t,M.time>=It()&&(M.loop?M.time%=It():(M.time=It(),Yn(),kn(),Ir()&&wt())),Ct(),qn&&(So=requestAnimationFrame(Yf))}function Xf(){ne.active&&(qn?Yn():(M.time>=It()&&(M.time=0),qn=!0,zo=0,So=requestAnimationFrame(Yf)),Vo(),Ct(),kn())}function $r(e=!1){const n=ne.active;ua(),n!==ne.active&&(ne.active?Vo():Yn()),ma.style.setProperty("--trace",Cs("trace"));const t=Ir()||no()&&!zr();cn(".gs-main").classList.toggle("ga-paper-grid",t),Sr.style.setProperty("--ratio",String(M.width/M.height)),Sr.classList.toggle("ga-flat",M.background==="Ivory"),Sr.classList.toggle("ga-transparent",M.background==="Transparent");const r=cn(".ga-warning");r.textContent=Jf(M,ne,Ir()),ne.timedOut&&r.append(" ",sn("Run anyway",()=>{ua(!0),kt()},void 0,"Run without a time limit. The tab may be unresponsive until the calculation finishes.")),r.hidden=!r.textContent,cn(".ga-live").hidden=!M.live||!ne.active,uc(e),Ct()}function kt(e=!0){M.time=ke(M.time,0,It()),We()&&(M.time=Math.round(M.time)),ac()||Tt()?(hn("camera").hidden=!0,bn==="camera"&&(bn="")):hn("camera").hidden=!1,ma.classList.toggle("is-focus",ft);const n=$e==="export"?"export":M.mode;for(const t of["explore","experiment","figure","export"])pn(hn(t),n===t);for(const t of["phase","history"])pn(hn(t),M.view===t);pn(hn("grid"),Nt("grid")),pn(hn("focus"),ft),hn("focus").replaceChildren(rr(ft?"contract":"focus")),an(hn("focus"),ft?"Show inspector":"Focus on plot"),hn("focus").dataset.tooltip=hn("focus").getAttribute("aria-label"),ua(),ne.active||Yn(),wt(),dc(),Vo(),$r(),e&&kn()}const Qy={save:Wf,load:()=>ks.click(),explore:()=>nr(M.explore),experiment:()=>nr("Animation"),figure:()=>nr(M.figure),export:()=>{$e!=="export"&&(M.exportTab="Plot"),tr("export")},phase:()=>{bn="",Mr("view","phase")},history:()=>{bn="",Mr("view","history")},layers:()=>to("layers"),camera:()=>to("camera"),grid:()=>fc("grid"),focus:()=>{ft=!ft,bn="",kt()},play:Xf,rewind:()=>{oi(),Ct(),Ir()&&wt(),kn()},loop:()=>Mr("loop",!M.loop),speed:()=>{const e=[.25,.5,1,2,4,8];Mr("speed",e[(e.indexOf(M.speed)+1)%e.length])}};for(const[e,n]of Object.entries(Qy)){const t=hn(e);t.classList.add("cursor-interaction"),t.onclick=n}const Du=cn('[data-var="time"]');Du.oninput=()=>{Yn(),M.time=Du.valueAsNumber,Ct(),Ir()&&wt(),kn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(bn){const n=bn;to(n),hn(n).focus()}else ft?(ft=!1,kt()):$e&&tr($e)});fp.addEventListener("pointerdown",e=>{bn&&e.target instanceof Element&&!gt.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(bn="",dc())});function mc(e){if(e.currentTarget===$n||xe?.cameraFrame)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(Pe.getScreenCTM().inverse());return[n.x,n.y]}function Qf([e,n,t]){M.theta=we(e,3)%360,M.phi=we(n,3)%360,M.roll=we(t,3)%360,$r(!!gn?.rotate),np()}function ep(e){if(!gn||!xe||gn.id!==e.pointerId||gn.source!==e.currentTarget)return;const[n,t]=mc(e);if(Tt())M.time=ke((n-xe.left)/xe.span)*It(),We()&&(M.time=Math.round(M.time)),Ct();else if(xe.triangle){const r=pt(on()).safe(xe.fromTriangle(n,t));Ru(r)}else xe.planar?Ru([we(ke((n-xe.left)/xe.span),3),we(ke(1-(t-xe.yt)/xe.rise),3)]):Qf(gn.rotate(n-gn.x,t-gn.y))}function ev(e){if(e.button!==0||!xe||gn)return;const[n,t]=mc(e);xe.planar&&(n<xe.left-6||n>xe.left+xe.span+6||t<xe.yt-6||t>xe.yt+xe.rise+6)||xe.triangle&&xe.fromTriangle(n,t).some(r=>r<-.03)||(Pe.setPointerCapture(e.pointerId),e.preventDefault(),Yn(),gn={x:n,y:t,id:e.pointerId,source:Pe,rotate:xe.cameraFrame&&k1(xe.cameraFrame,xe.zoom)},xe.planar&&ep(e))}let pa=!1;function np(){if(bn==="camera")for(const e of["theta","phi","roll"]){const n=gt.querySelector('[data-key="'+e+'"]'),t=gt.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(M[e]),ar(n)),t&&t.valueAsNumber!==M[e]&&(t.value=String(M[e]))}}function nv(e){if(e.button!==0||!e.isPrimary||gn||!xe?.cameraFrame)return;const[n,t]=mc(e),r=Ba(xe.cameraFrame.cam,.9);pa=!1,$n.setPointerCapture(e.pointerId),e.preventDefault(),Yn(),gn={x:n,y:t,source:$n,id:e.pointerId,rotate:(o,s)=>(Math.hypot(o,s)>2&&(pa=!0),r(o,s))}}$n.onclick=e=>{(!e.detail||!pa)&&to("camera")};$n.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!n||!xe?.cameraFrame)return;e.preventDefault();const t=Ba(xe.cameraFrame.cam,e.shiftKey?10:1);Qf(t(n[0],n[1])),kn()};for(const e of[Pe,$n]){const n=e===Pe?ev:nv;e.onpointerdown=n,e.onpointermove=t=>{if(gn)return ep(t);t.pointerType==="mouse"&&t.button===0&&t.buttons===1&&n(t)};for(const t of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(t,r=>{!(r instanceof PointerEvent)||!gn||gn.id!==r.pointerId||gn.source!==e||(gn=null,lc(),$e==="export"&&(wt(),no()&&pc()),kn())})}ma.style.setProperty("--accent",Ul);try{await pp()}catch{qo(new Error("Could not load Gentium. The plot is using a fallback font."))}kt(!1);let qu=0;new ResizeObserver(()=>{cancelAnimationFrame(qu),qu=requestAnimationFrame(()=>{const{width:e,height:n}=Pe.getBoundingClientRect();e===xe?.W&&n===xe.H||(uc(),Ct())})}).observe(Sr);
