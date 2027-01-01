import{s as Se,n as Uf,a as $t,c as be,r as me,g as ra,b as Gf,d as Me,x as un,e as K,f as Ne,h as $n,i as ze,$ as on,j as rn,k as cs,l as De,m as zt,p as mc,o as Bf,q as ln,t as $e,u as Jn,v as Xt,w as Ue,y as Bt,z as Ie,A as oe,B as Ae,C as _t,D as tn,E as vn,F as bt,G as ui,H as dn,I as oa,J as Jf,K as mt,L as Vf,M as vr,N as Ts,O as li,P as xu,Q as Wf,R as Kf,S as Hf,T as Yf,U as Xo}from"./figures-C9BzLKoq.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();function Ii(e){const n=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,o])=>n.indexOf(+r)===-1).map(([r,o])=>o)}function hc(e,n="|"){return e.map(t=>Pu(t)).join(n)}function Ni(e,n){return typeof n=="bigint"?n.toString():n}class Xf{constructor(n){this._getter=n,this._value=void 0}get value(){const n=this._getter;return n!==void 0&&(this._value=n(),this._getter=void 0),this._value}}function As(e){return new Xf(e)}function Qf(e){return e==null}function sa(e){const n=e.startsWith("^")?1:0,t=e.endsWith("$")?e.length-1:e.length;return e.slice(n,t)}function ep(e,n){const t=e/n,r=Math.round(t),o=4*Number.EPSILON*Math.max(Math.abs(t),1);return Math.abs(t-r)<o?0:t-r}function rr(e,n,t){Object.defineProperty(e,n,{value:t,writable:!0,enumerable:!0,configurable:!0})}function ia(e){const n=Object.getOwnPropertyDescriptor(e,"shape");return n?.get?n.get.raw:n?.value}function jt(e){return ia(e._zod.def)??e._zod.def.shape}function _u(e,n,t){Object.defineProperty(e,n,{get(){const r=t();return rr(this,n,r),r},enumerable:!0,configurable:!0})}function Mu(e,n,t){n in e?rr(e,n,t):e[n]=t}function _r(e,n,t,r){const o=jt(n);for(const s of t){const i=Object.getOwnPropertyDescriptor(o,s);i.enumerable&&(i.get?_u(e,s,()=>{const a=n._zod.def.shape[s];return r?r(a,s):a}):Mu(e,s,r?r(i.value,s):i.value))}}function np(e,n){for(const t of Reflect.ownKeys(n)){const r=Object.getOwnPropertyDescriptor(n,t);r.enumerable&&(r.get?_u(e,t,()=>n[t]):Mu(e,t,r.value))}}function Dn(...e){const n={};for(const t of e){const r=Object.getOwnPropertyDescriptors(t);Object.assign(n,r)}return Object.defineProperties({},n)}function tp(e){return JSON.stringify(e)}function rp(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const zu="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function zo(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const op=As(()=>{if(ut.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function So(e){if(zo(e)===!1)return!1;const n=e.constructor;if(n===void 0||typeof n!="function")return!0;const t=n.prototype;return!(zo(t)===!1||Object.prototype.hasOwnProperty.call(t,"isPrototypeOf")===!1)}function Su(e){return So(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const sp=new Set(["string","number","symbol"]);function qr(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function or(e,n,t){const r=new e._zod.constr(n??e._zod.def);return(!n||t?.parent)&&(r._zod.parent=e),r}function re(e){const n=e;if(!n)return{};if(typeof n=="string")return{error:()=>n};if(n?.message!==void 0){if(n?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");n.error=n.message}return delete n.message,typeof n.error=="string"?{...n,error:()=>n.error}:n}function Pu(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function ip(e){return Object.keys(e).filter(n=>e[n]._zod.optin!==void 0&&e[n]._zod.optout==="optional")}const Ou={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},ap={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function cp(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return _r(s,e,Fs(e,n)),or(e,Dn(t,{shape:s,checks:[]}))}function Fs(e,n){const t=jt(e),r=[];for(const o of Reflect.ownKeys(n)){if(!Object.getOwnPropertyDescriptor(t,o)?.enumerable)throw new Error(`Unrecognized key: "${String(o)}"`);n[o]&&r.push(o)}return r}function up(e,n){const t=e._zod.def,r=t.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(Fs(e,n)),i={};return _r(i,e,Reflect.ownKeys(jt(e)).filter(a=>!s.has(a))),or(e,Dn(t,{shape:i,checks:[]}))}function lp(e,n){if(!So(n))throw new Error("Invalid input to extend: expected a plain object");const t=e._zod.def.checks;if(t&&t.length>0){const o=jt(e);for(const s of Reflect.ownKeys(n))if(Object.getOwnPropertyDescriptor(o,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return or(e,Dn(e._zod.def,{shape:Iu(e,n)}))}function Iu(e,n){const t={};return _r(t,e,Reflect.ownKeys(jt(e))),np(t,n),t}function fp(e,n){if(!So(n))throw new Error("Invalid input to safeExtend: expected a plain object");return or(e,Dn(e._zod.def,{shape:Iu(e,n)}))}function pp(e,n){if(!n?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const t={};_r(t,e,Reflect.ownKeys(jt(e))),_r(t,n,Reflect.ownKeys(jt(n)));const r=Dn(e._zod.def,{shape:t,get catchall(){return n._zod.def.catchall},checks:n._zod.def.checks??[]});return or(e,r)}function gc(e,n,t,r="partial"){const s=n._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const a=t?new Set(Fs(n,t)):void 0,c={};return _r(c,n,Reflect.ownKeys(jt(n)),e&&((u,l)=>a&&!a.has(l)?u:new e({type:"optional",innerType:u}))),or(n,Dn(n._zod.def,{shape:c,checks:[]}))}function dp(e,n,t){const r=t?new Set(Fs(n,t)):void 0,o={};return _r(o,n,Reflect.ownKeys(jt(n)),(s,i)=>r&&!r.has(i)?s:new e({type:"nonoptional",innerType:s})),or(n,Dn(n._zod.def,{shape:o}))}function st(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue!==!0)return!0;return!1}function mp(e,n=0){if(e.aborted===!0)return!0;for(let t=n;t<e.issues.length;t++)if(e.issues[t]?.continue===!1)return!0;return!1}function Cs(e,n){return n.map(t=>{var r;return(r=t).path??(r.path=[]),t.path.unshift(e),t})}function uo(e){return typeof e=="string"?e:e?.message}function bc(e){const n=[];for(const t of e??[]){const r=t._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const o=r.maximum??r.length??r.size;o>=0&&n.push([o,t])}return n}function Ei(e,n,t){var r;for(let o=n;o<e.length;o++)(r=e[o]).schema??(r.schema=t)}function Xr(e,n,t){var r;const o=e.inst?._zod?.traits;o?.has("$ZodType")&&(o.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,i=e.message?e.message:uo(e.inst?._zod.def?.error?.(e))??uo(s?.(e))??uo(n?.error?.(e))??uo(t.customError?.(e))??uo(t.localeError?.(e))??"Invalid input",a={};for(const c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(a[c]=e[c]);return a.path??(a.path=[]),a.message=i,n?.reportInput&&(a.input=e.input),a}const hp=/[\uD800-\uDBFF]/;function aa(e){const n=e.length;if(!hp.test(e))return n;let t=n;for(let r=0;r<n-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(t--,r++);return t}function ca(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function gp(e){const n=typeof e;switch(n){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const t=e;if(t&&Object.getPrototypeOf(t)!==Object.prototype&&"constructor"in t&&t.constructor)return t.constructor.name}}return n}function Po(...e){const[n,t,r]=e;return typeof n=="string"?{message:n,code:"custom",input:t,inst:r}:{...n}}function bp(e,n){for(const t in n){const r=Object.getOwnPropertyDescriptor(n,t);r.get?Object.defineProperty(e,t,{...r,enumerable:!1}):yp(e,t,r.value)}}function Qt(e,n,t,r=!0){return Object.defineProperty(e,n,{configurable:!0,writable:!0,enumerable:r,value:t}),t}function Nu(e,n,t){return Qt(e,n,t,!1)}function Eu(e,n){for(const t in e){const r=e[t];Object.defineProperty(n,t,{configurable:!0,enumerable:!0,get(){return Qt(this,t,r(this))},set(o){Qt(this,t,o)}})}return n}function yp(e,n,t){Object.defineProperty(e,n,{configurable:!0,get(){return this==null?t:Qt(this,n,t.bind(this))},set(r){Qt(this,n,r)}})}function vp(e,n){const t=Object.getPrototypeOf(e);return n in t?void 0:t}let fi,qt=!1;const wp={configurable:!0,get(){qt=!0}};function Re(e,n,t){const r=Object.getPrototypeOf(e._zod);if(n in r&&fi!==e._zod){fi=void 0;return}fi=e._zod,Object.defineProperty(r,n,{configurable:!0,get(){Object.defineProperty(this,n,wp);const o=qt;qt=!1;try{const s=t(this);return qt?delete this[n]:Object.defineProperty(this,n,{configurable:!0,writable:!0,value:s}),qt=qt||o,s}catch(s){throw delete this[n],qt=qt||o,s}},set(o){Object.defineProperty(this,n,{configurable:!0,writable:!0,value:o})}})}function kp(e,n,t,r){const o=vp(e,n);o&&Object.defineProperty(o,n,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,n,s),s.value=t(this),Object.defineProperty(this,n,s),s.value},set(s){Object.defineProperty(this,n,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const xp="~constantCatch";function _p(e){const n=()=>e;return n[xp]=!0,n}var yc;const pi={value:void 0,enumerable:!1};let vc="captureStackTrace"in Error?Error:null;function Mp(e){const n=vc;if(n){const t=n.stackTraceLimit;if(typeof t=="number"){try{n.stackTraceLimit=0}catch{return vc=null,new e}try{return new e}finally{n.stackTraceLimit=t}}}return new e}function L(e,n,t,r){const o={};function s(f){this.def=f,this.constr=d,this.traits=new Set}s.prototype=o;const i=t,a=i&&new WeakSet;function c(f,m){if(f._zod){if(f._zod.traits.has(e))return}else{pi.value=new s(m);try{Object.defineProperty(f,"_zod",pi)}finally{pi.value=void 0}}if(f._zod.traits.add(e),n(f,m),a){const g=Object.getPrototypeOf(f),y=f._zod.constr.prototype;let h=g;for(;h&&h!==y;)h=Object.getPrototypeOf(h);const b=h??g;a.has(b)||(a.add(b),bp(b,i))}const p=d.prototype;for(const g in p)Object.prototype.hasOwnProperty.call(p,g)&&(g in f||(f[g]=p[g].bind(f)))}const u=r?.Parent??Object;class l extends u{}Object.defineProperty(l,"name",{value:e});function d(f){const m=r?.Parent?Mp(l):this;c(m,f);const p=m._zod.deferred;if(p){for(const y of p)y();m._zod.deferred=void 0}const g=globalThis.__zod_globalConfig?.postProcessor;return g&&g(m),m}return Object.defineProperty(d,"init",{value:c}),Object.defineProperty(d,Symbol.hasInstance,{value:f=>r?.Parent&&f instanceof r.Parent?!0:f?._zod?.traits?.has(e)}),Object.defineProperty(d,"name",{value:e}),d}class wr extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class $u extends Error{constructor(n){super(`Encountered unidirectional transform during encode: ${n}`),this.name="ZodEncodeError"}}(yc=globalThis).__zod_globalConfig??(yc.__zod_globalConfig={});const ut=globalThis.__zod_globalConfig;function sr(e){return e&&Object.assign(ut,e),ut}function zp(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,Ni,2)),e.message}function Sp(e){this._zod.message=e}const Pp={get:zp,set:Sp,enumerable:!0,configurable:!0},di={value:void 0,enumerable:!1},wc=new WeakSet([Object.prototype,Error.prototype]),Op=(e,n)=>{e.name="$ZodError",di.value=n,Object.defineProperty(e,"issues",di),di.value=void 0,Object.defineProperty(e,"message",Pp);const t=Object.getPrototypeOf(e);wc.has(t)||(wc.add(t),Object.defineProperty(t,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},Ip=L("$ZodError",Op);function Np(e,n,t){return Object.prototype.hasOwnProperty.call(e,n)||(n==="__proto__"?Object.defineProperty(e,n,{value:t(),writable:!0,enumerable:!0,configurable:!0}):e[n]=t()),e[n]}function Ep(e,n=t=>t.message){const t={},r=[];for(const o of e.issues)o.path.length>0?Np(t,o.path[0],()=>[]).push(n(o)):r.push(n(o));return{formErrors:r,fieldErrors:t}}function $p(e,n=t=>t.message){const t={_errors:[]},r=(o,s=[])=>{for(const i of o.issues)if(i.code==="invalid_union"&&i.errors.length)i.errors.map(a=>r({issues:a},[...s,...i.path]));else if(i.code==="invalid_key")r({issues:i.issues},[...s,...i.path]);else if(i.code==="invalid_element")r({issues:i.issues},[...s,...i.path]);else{const a=[...s,...i.path];if(a.length===0)t._errors.push(n(i));else{let c=t,u=0;for(;u<a.length;){const l=a[u],d=u===a.length-1;if(l==="_errors"){d&&c._errors.push(n(i)),u++;continue}Object.prototype.hasOwnProperty.call(c,l)||Object.defineProperty(c,l,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const f=c[l];d&&f._errors.push(n(i)),c=f,u++}}}};return r(e),t}function Zs(e,n){return{callee:n?.callee??e,Err:n?.Err}}const ua=e=>{const n=(t,r,o,s)=>{const i=o?{...o,async:!1}:{async:!1},a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise)throw new wr;if(a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Xr(u,i,sr())));throw zu(c,s?.callee??n),c}return a.value};return n},la=e=>{const n=async(t,r,o,s)=>{const i=o?{...o,async:!0}:{async:!0};let a=t._zod.run({value:r,issues:[]},i);if(a instanceof Promise&&(a=await a),a.issues.length){const c=new(s?.Err??e)(a.issues.map(u=>Xr(u,i,sr())));throw zu(c,s?.callee??n),c}return a.value};return n},fa=e=>(n,t,r)=>{const o=r?{...r,async:!1}:{async:!1},s=n._zod.run({value:t,issues:[]},o);if(s instanceof Promise)throw new wr;return s.issues.length?ju(e,s.issues,o):{success:!0,data:s.value}};function ju(e,n,t){let r;return{success:!1,get error(){return r||(r=new e(n.map(o=>Xr(o,t,sr()))),n=void 0,t=void 0),r},set error(o){r=o,n=void 0,t=void 0}}}const pa=e=>async(n,t,r)=>{const o=r?{...r,async:!0}:{async:!0};let s=n._zod.run({value:t,issues:[]},o);return s instanceof Promise&&(s=await s),s.issues.length?ju(e,s.issues,o):{success:!0,data:s.value}},jp=Symbol.for("zod.compile.invalid"),Tp=Symbol.for("zod.compile.fallback"),Ap=((e,n,t)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(n)!==jp)return!0;if(r.definite===!0&&t===void 0)return!1}return Fp(e,n,t)});function Fp(e,n,t){const r=t?{...t,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},o=e._zod.bag.fallbackRun;let s;if(o?(r[Tp]=!0,s=o({value:n,issues:[]},r)):s=e._zod.run({value:n,issues:[]},r),s instanceof Promise)throw new wr;return s.issues.length===0}const Cp=async(e,n,t)=>{const r=t?{...t,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let o=e._zod.run({value:n,issues:[]},r);return o instanceof Promise&&(o=await o),o.issues.length===0},Zp=e=>{const n=ua(e),t=(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return n(r,o,a,Zs(t,i))};return t},Rp=e=>{const n=ua(e),t=(r,o,s,i)=>n(r,o,s,Zs(t,i));return t},Lp=e=>{const n=la(e),t=async(r,o,s,i)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return await n(r,o,a,Zs(t,i))};return t},Dp=e=>{const n=la(e),t=async(r,o,s,i)=>await n(r,o,s,Zs(t,i));return t},qp=e=>(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return fa(e)(n,t,o)},Up=e=>(n,t,r)=>fa(e)(n,t,r),Gp=e=>async(n,t,r)=>{const o=r?{...r,direction:"backward"}:{direction:"backward"};return pa(e)(n,t,o)},Bp=e=>async(n,t,r)=>pa(e)(n,t,r),Jp=/^[cC][0-9a-z]{6,}$/,Vp=/^[0-9a-z]+$/,Wp=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,Kp=/^[0-9a-vA-V]{20}$/,Hp=/^[A-Za-z0-9]{27}$/,Yp=/^[a-zA-Z0-9_-]{21}$/;function Xp(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const Qp=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,ed=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,kc=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,nd=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,td="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function rd(){return new RegExp(td,"u")}const od=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,sd=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,id=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,ad=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,cd=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,ud=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,ld=/^https?$/,fd=/^\+[1-9]\d{6,14}$/,Tu="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function pd(e){return new RegExp(`^${e}$`)}const dd=pd(Tu);function $i(e){const n="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${n}`:e.precision===0?`${n}:[0-5]\\d`:`${n}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${n}:[0-5]\\d(?:\\.\\d+)?`:`${n}(?::[0-5]\\d(?:\\.\\d+)?)?`}function md(e){return new RegExp(`^${$i(e)}$`)}function hd(e){const n=["Z"];e.offset&&n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const t=`${$i({precision:e.precision,seconds:!0})}(?:${n.join("|")})`,r=e.local?`${t}|${$i({precision:e.precision})}`:t;return new RegExp(`^${Tu}T(?:${r})$`)}const gd=/^[\s\S]{0,}$/,bd=/^-?\d+(?:\.\d+)?$/,yd=/^(?:true|false)$/i,vd=/^[^A-Z]*$/,wd=/^[^a-z]*$/,jn=L("$ZodCheck",(e,n)=>{var t;e._zod??(e._zod={}),e._zod.def=n,(t=e._zod).onattach??(t.onattach=[])}),da=e=>{const n=e.value;return!Qf(n)&&n.length!==void 0},vs={number:"number",bigint:"bigint",object:"date"},Au=L("$ZodCheckLessThan",(e,n)=>{jn.init(e,n);const t=vs[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value<=n.value:r.value<n.value)||r.issues.push({origin:vs[typeof r.value]??t,code:"too_big",maximum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),Fu=L("$ZodCheckGreaterThan",(e,n)=>{jn.init(e,n);const t=vs[typeof n.value];e._zod.check=r=>{(n.inclusive?r.value>=n.value:r.value>n.value)||r.issues.push({origin:vs[typeof r.value]??t,code:"too_small",minimum:typeof n.value=="object"?n.value.getTime():n.value,input:r.value,inclusive:n.inclusive,inst:e,continue:!n.abort})}}),kd=L("$ZodCheckMultipleOf",(e,n)=>{jn.init(e,n),e._zod.check=t=>{if(typeof t.value!=typeof n.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof t.value=="bigint"?n.value!==BigInt(0)&&t.value%n.value===BigInt(0):ep(t.value,n.value)===0)||t.issues.push({origin:typeof t.value,code:"not_multiple_of",divisor:n.value,input:t.value,inst:e,continue:!n.abort})}}),xd=L("$ZodCheckNumberFormat",(e,n)=>{jn.init(e,n),n.format=n.format||"float64";const t=n.format?.includes("int"),r=t?"int":"number",[o,s]=Ou[n.format];e._zod.check=i=>{const a=i.value;if(t){if(!Number.isInteger(a)){i.issues.push({expected:r,format:n.format,code:"invalid_type",continue:!1,input:a,inst:e});return}if(!Number.isSafeInteger(a)){a>0?i.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort}):i.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!n.abort});return}}a<o&&i.issues.push({origin:"number",input:a,code:"too_small",minimum:o,inclusive:!0,inst:e,continue:!n.abort}),a>s&&i.issues.push({origin:"number",input:a,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!n.abort})}}),_d=L("$ZodCheckMaxLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=da),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>n.maximum?aa(o):s)<=n.maximum)return;const a=ca(o);r.issues.push({origin:a,code:"too_big",maximum:n.maximum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),Md=L("$ZodCheckMinLength",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=da),e._zod.check=r=>{const o=r.value,s=o.length;if((typeof o=="string"&&s>=n.minimum&&s<n.minimum*2?aa(o):s)>=n.minimum)return;const a=ca(o);r.issues.push({origin:a,code:"too_small",minimum:n.minimum,inclusive:!0,input:o,inst:e,continue:!n.abort})}}),zd=L("$ZodCheckLengthEquals",(e,n)=>{var t;jn.init(e,n),(t=e._zod.def).when??(t.when=da),e._zod.check=r=>{const o=r.value,s=o.length,i=typeof o=="string"&&s>=n.length&&s<=n.length*2?aa(o):s;if(i===n.length)return;const a=ca(o),c=i>n.length;r.issues.push({origin:a,...c?{code:"too_big",maximum:n.length}:{code:"too_small",minimum:n.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!n.abort})}}),Rs=L("$ZodCheckStringFormat",(e,n)=>{var t,r;jn.init(e,n),n.pattern?(t=e._zod).check??(t.check=o=>{n.pattern.lastIndex=0,!n.pattern.test(o.value)&&o.issues.push({origin:"string",code:"invalid_format",format:n.format,input:o.value,...n.pattern?{pattern:n.pattern.toString()}:{},inst:e,continue:!n.abort})}):(r=e._zod).check??(r.check=()=>{})}),Sd=L("$ZodCheckRegex",(e,n)=>{Rs.init(e,n),e._zod.check=t=>{n.pattern.lastIndex=0,!n.pattern.test(t.value)&&t.issues.push({origin:"string",code:"invalid_format",format:"regex",input:t.value,pattern:n.pattern.toString(),inst:e,continue:!n.abort})}}),Pd=L("$ZodCheckLowerCase",(e,n)=>{n.pattern??(n.pattern=vd),Rs.init(e,n)}),Od=L("$ZodCheckUpperCase",(e,n)=>{n.pattern??(n.pattern=wd),Rs.init(e,n)}),Id=L("$ZodCheckIncludes",(e,n)=>{jn.init(e,n);const t=qr(n.includes),r=new RegExp(typeof n.position=="number"?`^.{${n.position},}${t}`:t);n.pattern=r,e._zod.check=o=>{o.value.includes(n.includes,n.position)||o.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:n.includes,input:o.value,inst:e,continue:!n.abort})}}),Nd=L("$ZodCheckStartsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`^${qr(n.prefix)}.*`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.startsWith(n.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:n.prefix,input:r.value,inst:e,continue:!n.abort})}}),Ed=L("$ZodCheckEndsWith",(e,n)=>{jn.init(e,n);const t=new RegExp(`.*${qr(n.suffix)}$`);n.pattern??(n.pattern=t),e._zod.check=r=>{r.value.endsWith(n.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:n.suffix,input:r.value,inst:e,continue:!n.abort})}}),$d=L("$ZodCheckOverwrite",(e,n)=>{jn.init(e,n),e._zod.check=t=>{t.value=n.tx(t.value)}});class jd{constructor(n=[],t={}){this.content=[],this.indent=0,this.args=n,this.closed=t}indented(n){this.indent+=1;try{n(this)}finally{this.indent-=1}}write(n){if(typeof n=="function"){n(this,{execution:"sync"}),n(this,{execution:"async"});return}const r=n.split(`
`).filter(i=>i),o=Math.min(...r.map(i=>i.length-i.trimStart().length)),s=r.map(i=>i.slice(o)).map(i=>" ".repeat(this.indent*2)+i);for(const i of s)this.content.push(i)}compile(){const n=Function,t=this?.content??[""];return new n(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}}const Td={major:4,minor:6,patch:7},Je=L("$ZodType",(e,n)=>{var t;e??(e={}),e._zod.def=n,e._zod.bag=e._zod.bag||{},e._zod.version=Td;const r=e._zod.def.checks,o=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of o)for(const i of s._zod.onattach)i(e);if(o.length===0)(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(a,c,u)=>{if(a.memo)return a;let l=st(a),d;for(const f of c){if(f._zod.def.when){if(mp(a)||!f._zod.def.when(a))continue}else if(l)continue;const m=a.issues.length,p=f._zod.check(a);if(p instanceof Promise&&u?.async===!1)throw new wr;if(d||p instanceof Promise)d=(d??Promise.resolve()).then(async()=>{await p,a.issues.length!==m&&(Ei(a.issues,m,e),l||(l=st(a,m)))});else{if(a.issues.length===m)continue;Ei(a.issues,m,e),l||(l=st(a,m))}}return d?d.then(()=>a):a},i=(a,c,u)=>{if(st(a))return a.aborted=!0,a;const l=s(c,o,u);if(l instanceof Promise){if(u.async===!1)throw new wr;return l.then(d=>e._zod.parse(d,u))}return e._zod.parse(l,u)};e._zod.run=(a,c)=>{if(c.skipChecks)return e._zod.parse(a,c);if(c.direction==="backward"){const l=e._zod.parse({value:a.value,issues:[]},{...c,skipChecks:!0});return l instanceof Promise?l.then(d=>i(d,a,c)):i(l,a,c)}const u=e._zod.parse(a,c);if(u instanceof Promise){if(c.async===!1)throw new wr;return u.then(l=>s(l,o,c))}return s(u,o,c)}}},{get"~standard"(){return Nu(this,"~standard",Zu(this))},set"~standard"(e){Qt(this,"~standard",e)}}),Cu=(e,n)=>e.issues.length?{issues:e.issues.map(t=>Xr(t,n,sr()))}:{value:e.value};async function Ad(e,n){const t={async:!0};return Cu(await e._zod.run({value:n,issues:[]},t),t)}function Zu(e){return{validate:n=>{const t={async:!1};try{const r=e._zod.run({value:n,issues:[]},t);if(!(r instanceof Promise))return Cu(r,t)}catch{}return Ad(e,n)},vendor:"zod",version:1}}const ma=L("$ZodString",(e,n)=>{Je.init(e,n),e._zod.pattern=n.pattern??gd,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=String(t.value)}catch{}return typeof t.value=="string"||t.issues.push({expected:"string",code:"invalid_type",input:t.value,inst:e}),t}}),Ve=L("$ZodStringFormat",(e,n)=>{Rs.init(e,n),ma.init(e,n)}),Fd=L("$ZodGUID",(e,n)=>{n.pattern??(n.pattern=ed),Ve.init(e,n)}),Cd=L("$ZodUUID",(e,n)=>{if(n.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[n.version];if(r===void 0)throw new Error(`Invalid UUID version: "${n.version}"`);n.pattern??(n.pattern=kc(r))}else n.pattern??(n.pattern=kc());Ve.init(e,n)}),Zd=L("$ZodEmail",(e,n)=>{n.pattern??(n.pattern=nd),Ve.init(e,n)}),Ru=1,ws=2;function Lu(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function Rd(e,n){return!("normalize"in n)&&!("hostname"in n)&&!("protocol"in n)?Lu(e)||ws:Ld(e,n)}function Ld(e,n){if(!n.normalize&&n.protocol?.source===ld.source&&!/^https?:\/\//i.test(e))return Ru;try{if(typeof URL<"u"){const t=URL;if(typeof t.parse=="function")return t.parse(e)??ws}return new URL(e)}catch{return ws}}const Dd=/[\t\n\r]/g;function xc(e){return e.replace(Dd,"")}function qd(e,n){return n.lastIndex=0,n.test(e.hostname)}function Ud(e,n){return n.lastIndex=0,n.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const Gd=L("$ZodURL",(e,n)=>{Ve.init(e,n),e._zod.check=t=>{try{const r=t.value.trim(),o=Rd(r,n);if(o===Ru){t.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:t.value,inst:e,continue:!n.abort});return}if(o===ws){t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort});return}if(o===!0){t.value=xc(r);return}n.hostname&&!qd(o,n.hostname)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:n.hostname.source,input:t.value,inst:e,continue:!n.abort}),n.protocol&&!Ud(o,n.protocol)&&t.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:n.protocol.source,input:t.value,inst:e,continue:!n.abort}),t.value=n.normalize?o.href:xc(r);return}catch{t.issues.push({code:"invalid_format",format:"url",input:t.value,inst:e,continue:!n.abort})}}}),Bd=L("$ZodEmoji",(e,n)=>{n.pattern??(n.pattern=rd()),Ve.init(e,n)}),Jd=L("$ZodNanoID",(e,n)=>{if(n.length!==void 0&&(!Number.isInteger(n.length)||n.length<1))throw new Error(`Invalid nanoid length: ${n.length}`);n.pattern??(n.pattern=n.length===void 0?Yp:Xp(n.length)),Ve.init(e,n)}),Vd=L("$ZodCUID",(e,n)=>{n.pattern??(n.pattern=Jp),Ve.init(e,n)}),Wd=L("$ZodCUID2",(e,n)=>{n.pattern??(n.pattern=Vp),Ve.init(e,n)}),Kd=L("$ZodULID",(e,n)=>{n.pattern??(n.pattern=Wp),Ve.init(e,n)}),Hd=L("$ZodXID",(e,n)=>{n.pattern??(n.pattern=Kp),Ve.init(e,n)}),Yd=L("$ZodKSUID",(e,n)=>{n.pattern??(n.pattern=Hp),Ve.init(e,n)}),Xd=L("$ZodISODateTime",(e,n)=>{n.pattern??(n.pattern=hd(n)),Ve.init(e,n)}),Qd=L("$ZodISODate",(e,n)=>{n.pattern??(n.pattern=dd),Ve.init(e,n)}),em=L("$ZodISOTime",(e,n)=>{n.pattern??(n.pattern=md(n)),Ve.init(e,n)}),nm=L("$ZodISODuration",(e,n)=>{n.pattern??(n.pattern=Qp),Ve.init(e,n)}),tm=L("$ZodIPv4",(e,n)=>{n.pattern??(n.pattern=od),Ve.init(e,n)}),rm=/^[0-9a-fA-F:.]+$/;function Du(e){return rm.test(e)?Lu(`http://[${e}]`):!1}const om=L("$ZodIPv6",(e,n)=>{n.pattern??(n.pattern=sd),Ve.init(e,n),e._zod.check=t=>{Du(t.value)||t.issues.push({code:"invalid_format",format:"ipv6",input:t.value,inst:e,continue:!n.abort})}}),sm=L("$ZodCIDRv4",(e,n)=>{n.pattern??(n.pattern=id),Ve.init(e,n)});function im(e){const n=e.split("/");if(n.length!==2)return!1;const[t,r]=n;if(!r)return!1;const o=Number(r);return`${o}`!==r||o<0||o>128?!1:Du(t)}const am=L("$ZodCIDRv6",(e,n)=>{n.pattern??(n.pattern=ad),Ve.init(e,n),e._zod.check=t=>{im(t.value)||t.issues.push({code:"invalid_format",format:"cidrv6",input:t.value,inst:e,continue:!n.abort})}});function qu(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const Uu=/^[0-9a-zA-Z+/]*={0,2}$/,cm=L("$ZodBase64",(e,n)=>{n.pattern??(n.pattern=Uu),Ve.init(e,n),e._zod.check=t=>{qu(t.value)||t.issues.push({code:"invalid_format",format:"base64",input:t.value,inst:e,continue:!n.abort})}}),ha=/^[A-Za-z0-9_-]*$/;function um(e){if(!ha.test(e))return!1;const n=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),t=n.padEnd(Math.ceil(n.length/4)*4,"=");return qu(t)}const lm=L("$ZodBase64URL",(e,n)=>{n.pattern??(n.pattern=ha),Ve.init(e,n),e._zod.check=t=>{um(t.value)||t.issues.push({code:"invalid_format",format:"base64url",input:t.value,inst:e,continue:!n.abort})}}),fm=L("$ZodE164",(e,n)=>{n.pattern??(n.pattern=fd),Ve.init(e,n)});function pm(e,n=null){try{const t=e.split(".");if(t.length!==3)return!1;const[r]=t;if(!r)return!1;const o=JSON.parse(atob(r));return!("typ"in o&&o?.typ!=="JWT"||!o.alg||n&&(!("alg"in o)||o.alg!==n))}catch{return!1}}const dm=L("$ZodJWT",(e,n)=>{Ve.init(e,n),e._zod.check=t=>{pm(t.value,n.alg)||t.issues.push({code:"invalid_format",format:"jwt",input:t.value,inst:e,continue:!n.abort})}}),Gu=L("$ZodNumber",(e,n)=>{Je.init(e,n),e._zod.pattern=bd,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=Number(t.value)}catch{}const o=t.value;if(typeof o=="number"&&!Number.isNaN(o)&&Number.isFinite(o))return t;const s=typeof o=="number"?Number.isNaN(o)?"NaN":Number.isFinite(o)?void 0:String(o):void 0;return t.issues.push({expected:"number",code:"invalid_type",input:o,inst:e,...s?{received:s}:{}}),t}}),mm=L("$ZodNumberFormat",(e,n)=>{xd.init(e,n),Gu.init(e,n)}),hm=L("$ZodBoolean",(e,n)=>{Je.init(e,n),e._zod.pattern=yd,e._zod.parse=(t,r)=>{if(n.coerce)try{t.value=!!t.value}catch{}const o=t.value;return typeof o=="boolean"||t.issues.push({expected:"boolean",code:"invalid_type",input:o,inst:e}),t}}),gm=L("$ZodUnknown",(e,n)=>{Je.init(e,n),e._zod.parse=t=>t}),bm=L("$ZodNever",(e,n)=>{Je.init(e,n),e._zod.parse=(t,r)=>(t.issues.push({expected:"never",code:"invalid_type",input:t.value,inst:e}),t)});function ym(e,n){const t=bc(e._zod.def.checks);if(!t.length)return;const r=Math.min(...t.map(s=>s[0])),o=e._zod.parse;e._zod.parse=(s,i)=>{const a=n(s.value);if(a>r&&!i?.skipChecks&&i?.direction!=="backward"){for(const[c,u]of bc(e._zod.def.checks))if(a>c&&u._zod.def.when(s)){const l=s.issues.length;return u._zod.check(s),s.issues[l].continue=!1,Ei(s.issues,l,e),s}}return o(s,i)}}const vm=e=>Array.isArray(e)?e.length:-1;function _c(e,n,t){e.issues.length&&n.issues.push(...Cs(t,e.issues)),n.value[t]=e.value}const wm=L("$ZodArray",(e,n)=>{Je.init(e,n);const t=ut.memoizer;t?.attach(e),e._zod.parse=(r,o)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=t?t.alloc(e,r,Array(s.length),o):Array(s.length);const i=[],a=o?.abortEarly;for(let c=0;c<s.length;c++){const u=s[c],l=n.element._zod.run({value:u,issues:[]},o);if(l instanceof Promise)i.push(l.then(d=>_c(d,r,c)));else if(_c(l,r,c),a&&l.issues.length!==0&&st(l))break}return i.length?Promise.all(i).then(()=>r):r},ym(e,vm)});function ks(e,n,t,r,o,s){const i=t in r,a=s==="optional";if(!(!i&&a&&o==="optional")){if(e.issues.length){if(o!==void 0&&a&&!i)return;n.issues.push(...Cs(t,e.issues))}if(!i&&o===void 0){e.issues.length||n.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[t]});return}e.value===void 0?(i||o==="defaulted"&&!a)&&(n.value[t]=void 0):n.value[t]=e.value}}const km=[];function Bu(e){const n=Object.keys(e.shape),t=Object.getOwnPropertySymbols(e.shape),r=t.length?t:km,o=r.length?[...n,...r]:n;for(const i of o)if(!e.shape?.[i]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(i)}": expected a Zod schema`);const s=ip(e.shape);return{...e,allKeys:o,symbolKeys:r,keySet:new Set(n),numKeys:n.length,optionalKeys:new Set(s)}}function Ju(e,n,t,r,o,s,i){const a=[],c=o.keySet,u=o.catchall._zod,l=u.def.type,d=u.optin,f=u.optout;let m=0;for(const p in n){if(i&&t.issues.length!==m){if(st(t,m))break;m=t.issues.length}if(c.has(p))continue;if(p==="__proto__"){l==="never"&&a.push(p);continue}if(l==="never"){a.push(p);continue}const g=u.run({value:n[p],issues:[]},r);g instanceof Promise?e.push(g.then(y=>ks(y,t,p,n,d,f))):ks(g,t,p,n,d,f)}return a.length&&t.issues.push({code:"unrecognized_keys",keys:a,input:n,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>t):t}const xm=L("$ZodObject",(e,n)=>{Je.init(e,n);const t=Object.getOwnPropertyDescriptor(n,"shape"),r=t?.get?t.get.raw:n.shape??{};if(r){const u=()=>{const l={...r};return Object.defineProperty(n,"shape",{value:l}),u.raw=l,l};u.raw=r,Object.defineProperty(n,"shape",{get:u})}const o=As(()=>Bu(n));Re(e,"propValues",u=>{const l=u.def.shape,d={};for(const f in l){const m=l[f]._zod;if(m.values){Object.prototype.hasOwnProperty.call(d,f)||rr(d,f,new Set);for(const p of m.values)d[f].add(p);m.optin!==void 0&&d[f].add(void 0)}}return d});const s=zo,i=n.catchall;let a;const c=ut.memoizer;c?.attach(e),e._zod.parse=(u,l)=>{a??(a=o.value);const d=u.value;if(!s(d))return u.issues.push({expected:"object",code:"invalid_type",input:d,inst:e}),u;u.value=c?c.alloc(e,u,{},l):{};const f=[],m=a.shape,p=l?.abortEarly;let g=u.issues.length;for(const y of a.allKeys){if(p&&u.issues.length!==g){if(st(u,g))break;g=u.issues.length}if(y==="__proto__")continue;const h=m[y],b=h._zod.optin,k=h._zod.optout,_=h._zod.run({value:d[y],issues:[]},l);_ instanceof Promise?f.push(_.then(x=>ks(x,u,y,d,b,k))):ks(_,u,y,d,b,k)}return i?Ju(f,d,u,l,o.value,e,p===!0):f.length?Promise.all(f).then(()=>u):u}}),_m=L("$ZodObjectJIT",(e,n)=>{xm.init(e,n);const t=e._zod.parse,r=As(()=>Bu(n)),o=ut.memoizer,s=m=>{const p=r.value,g=p.symbolKeys,y=new jd(["payload","ctx"],{shape:m,inst:e,memo:o,syms:g}),h=x=>`shape[${x}]._zod.run({ value: input[${x}], issues: [] }, ctx)`,b=(x,w)=>`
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
          }`;y.write("const input = payload.value;");const k=Object.create(null);let _=0;for(const x of p.allKeys)k[x]=`key_${_++}`;y.write(o?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const x of p.allKeys){if(x==="__proto__")continue;const w=k[x],v=typeof x=="symbol"?`syms[${g.indexOf(x)}]`:tp(x),S=`${v} in input`,z=m[x],O=z?._zod?.optin,P=O!==void 0,N=z?._zod?.optout==="optional";if(y.write(`const ${w} = ${h(v)};`),P&&N){const E=O==="optional"?`${w}_present`:`${w}.value !== undefined || ${w}_present`;y.write(`
        const ${w}_present = ${S};
        if (!${w}.issues.length || ${w}_present) {
          if (${w}.issues.length) {${b(w,v)}
          }

          if (${E}) {
            newResult[${v}] = ${w}.value;
          }
        }

      `)}else P?(y.write(`
        if (${w}.issues.length) {${b(w,v)}
        }
      `),O==="defaulted"?y.write(`newResult[${v}] = ${w}.value;`):y.write(`
        if (${w}.value !== undefined || ${S}) {
          newResult[${v}] = ${w}.value;
        }
      `)):y.write(`
        const ${w}_present = ${S};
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

      `)}return y.write("payload.value = newResult;"),y.write("return payload;"),y.compile()};let i;const a=zo,c=!ut.jitless,l=c&&op.value,d=n.catchall;let f;e._zod.parse=(m,p)=>{f??(f=r.value);const g=m.value;return a(g)?c&&l&&p?.async===!1&&p.jitless!==!0?(i||(i=s(n.shape)),m=i(m,p),d?Ju([],g,m,p,f,e,p?.abortEarly===!0):m):t(m,p):(m.issues.push({expected:"object",code:"invalid_type",input:g,inst:e}),m)}});function Mc(e,n,t,r){for(const s of e)if(s.issues.length===0)return n.value=s.value,n;const o=e.filter(s=>!st(s));return o.length===1?(n.value=o[0].value,o[0]):(n.issues.push({code:"invalid_union",input:n.value,inst:t,errors:e.map(s=>s.issues.map(i=>Xr(i,r,sr())))}),n)}const Vu=L("$ZodUnion",(e,n)=>{Je.init(e,n),Re(e,"optin",r=>r.def.options.some(o=>o._zod.optin==="defaulted")?"defaulted":r.def.options.some(o=>o._zod.optin!==void 0)?"optional":void 0),Re(e,"optout",r=>r.def.options.some(o=>o._zod.optout==="optional")?"optional":void 0),Re(e,"values",r=>{if(r.def.options.every(o=>o._zod.values))return new Set(r.def.options.flatMap(o=>Array.from(o._zod.values)))}),Re(e,"pattern",r=>{if(r.def.options.every(o=>o._zod.pattern)){const o=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${o.map(s=>sa(s.source)).join("|")})$`)}});const t=n.options.length===1?n.options[0]._zod.run:null;e._zod.parse=(r,o)=>{if(t)return t(r,o);let s=!1;const i=[];for(const a of n.options){const c=a._zod.run({value:r.value,issues:[]},o);if(c instanceof Promise)i.push(c),s=!0;else{if(c.issues.length===0)return c;i.push(c)}}return s?Promise.all(i).then(a=>Mc(a,r,e,o)):Mc(i,r,e,o)}});function Mm(e){const n=new Map;for(const t of e.options){const r=t._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(t)}"`);for(const o of r)if(n.has(o)){if(o!==void 0)throw new Error(`Duplicate discriminator value "${String(o)}"`);n.set(o,null)}else n.set(o,t)}return n}const zm=L("$ZodDiscriminatedUnion",(e,n)=>{n.inclusive=!1,Vu.init(e,n);const t=e._zod.parse;Re(e,"propValues",o=>{const s={};let i=0;for(const a of o.def.options){const c=a._zod.propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);c[o.def.discriminator]?.has(void 0)&&i++;for(const[u,l]of Object.entries(c)){Object.prototype.hasOwnProperty.call(s,u)||rr(s,u,new Set);for(const d of l)s[u].add(d)}}return!o.def.unionFallback&&i>1&&s[o.def.discriminator]?.delete(void 0),s}),n.options.forEach((o,s)=>{const i=ia(o._zod.def);if(i&&!Object.prototype.hasOwnProperty.call(i,n.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=As(()=>Mm(n));e._zod.parse=(o,s)=>{const i=o.value;if(!zo(i))return o.issues.push({code:"invalid_type",expected:"object",input:i,inst:e}),o;const a=i?.[n.discriminator],c=r.value.get(a);return c&&(a!==void 0||s.direction!=="backward")?c._zod.run(o,s):n.unionFallback||s.direction==="backward"?t(o,s):(o.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:n.discriminator,options:Array.from(r.value.keys()).filter(u=>r.value.get(u)!==null),input:i,path:[n.discriminator],inst:e}),o)}}),Sm=L("$ZodIntersection",(e,n)=>{Je.init(e,n),e._zod.parse=(t,r)=>{const o=t.value,s=n.left._zod.run({value:o,issues:[]},r),i=n.right._zod.run({value:o,issues:[]},r);return s instanceof Promise||i instanceof Promise?Promise.all([s,i]).then(([c,u])=>zc(t,c,u)):zc(t,s,i)}});function ji(e,n){if(e===n)return{valid:!0,data:e};if(e instanceof Date&&n instanceof Date&&+e==+n)return{valid:!0,data:e};if(So(e)&&So(n)){const t=Object.keys(n),r=Object.keys(e).filter(s=>t.indexOf(s)!==-1),o={...e,...n};Object.prototype.hasOwnProperty.call(o,"__proto__")&&delete o.__proto__;for(const s of r){if(s==="__proto__")continue;const i=ji(e[s],n[s]);if(!i.valid)return{valid:!1,mergeErrorPath:[s,...i.mergeErrorPath]};o[s]=i.data}return{valid:!0,data:o}}if(Array.isArray(e)&&Array.isArray(n)){if(e.length!==n.length)return{valid:!1,mergeErrorPath:[]};const t=[];for(let r=0;r<e.length;r++){const o=e[r],s=n[r],i=ji(o,s);if(!i.valid)return{valid:!1,mergeErrorPath:[r,...i.mergeErrorPath]};t.push(i.data)}return{valid:!0,data:t}}return{valid:!1,mergeErrorPath:[]}}function zc(e,n,t){const r=new Map;let o;const s=new Map,i=(u,l)=>{let d;if(u.code==="unrecognized_keys"&&!u.path?.length)o??(o=u),d=u.keys;else if(u.code==="invalid_key"&&u.origin==="record"&&u.path?.length===1){const f=String(u.path[0]);s.has(f)||s.set(f,u),d=[f]}else return!1;for(const f of d)r.has(f)||r.set(f,{}),r.get(f)[l]=!0;return!0};for(const u of n.issues)i(u,"l")||e.issues.push(u);for(const u of t.issues)i(u,"r")||e.issues.push(u);const a=[...r].filter(([,u])=>u.l&&u.r).map(([u])=>u);if(a.length){const u=o?a.filter(l=>o.keys.includes(l)):[];u.length&&e.issues.push({...o,keys:u});for(const l of a)!u.includes(l)&&s.has(l)&&e.issues.push(s.get(l))}const c=ji(n.value,t.value);if(!c.valid){if(st(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}const Pm=L("$ZodTuple",(e,n)=>{Je.init(e,n);const t=n.items,r=ut.memoizer;r?.attach(e),e._zod.parse=(o,s)=>{const i=o.value;if(!Array.isArray(i))return o.issues.push({input:i,inst:e,expected:"tuple",code:"invalid_type"}),o;o.value=r?r.alloc(e,o,[],s):[];const a=[],c=Sc(t,"optin"),u=Sc(t,"optout");if(!n.rest){if(i.length<c)return o.issues.push({code:"too_small",minimum:c,inclusive:!0,input:i,inst:e,origin:"array"}),o;i.length>t.length&&o.issues.push({code:"too_big",maximum:t.length,inclusive:!0,input:i,inst:e,origin:"array"})}const l=new Array(t.length),d=n.rest?s?.abortEarly:void 0;let f=!1;for(let m=0;m<t.length;m++){const p=t[m]._zod.run({value:i[m],issues:[]},s);p instanceof Promise?a.push(p.then(g=>{l[m]=g})):(l[m]=p,d&&!f&&p.issues.length&&(f=st(p)))}if(n.rest&&!f){let m=t.length-1;const p=i.slice(t.length);let g=o.issues.length;for(const y of p){if(d&&o.issues.length!==g){if(st(o,g))break;g=o.issues.length}m++;const h=n.rest._zod.run({value:y,issues:[]},s);h instanceof Promise?a.push(h.then(b=>Pc(b,o,m))):Pc(h,o,m)}}return a.length?Promise.all(a).then(()=>Oc(l,o,t,i,u)):Oc(l,o,t,i,u)}});function Sc(e,n){for(let t=e.length-1;t>=0;t--)if(!(n==="optin"?e[t]._zod.optin!==void 0:e[t]._zod.optout==="optional"))return t+1;return 0}function Pc(e,n,t){e.issues.length&&n.issues.push(...Cs(t,e.issues)),n.value[t]=e.value}function Oc(e,n,t,r,o){for(let s=0;s<t.length;s++){const i=e[s],a=s<r.length;if(!a&&s>=o&&t[s]._zod.optin==="optional"){n.value.length=s;break}if(i.issues.length){if(!a&&s>=o){n.value.length=s;break}n.issues.push(...Cs(s,i.issues))}n.value[s]=i.value}for(let s=n.value.length-1;s>=r.length&&(t[s]._zod.optout==="optional"&&n.value[s]===void 0);s--)n.value.length=s;return n}const Om=L("$ZodEnum",(e,n)=>{Je.init(e,n);const t=Ii(n.entries),r=new Set(t);e._zod.values=r,Re(e,"pattern",o=>{const s=Ii(o.def.entries).filter(i=>sp.has(typeof i));return new RegExp(s.length?`^(${s.map(i=>qr(i.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(o,s)=>{const i=o.value;return r.has(i)||o.issues.push({code:"invalid_value",values:t,input:i,inst:e}),o}}),Im=L("$ZodLiteral",(e,n)=>{Je.init(e,n);const t=new Set(n.values);e._zod.values=t,Re(e,"pattern",r=>{const o=r.def.values;return new RegExp(o.length?`^(${o.map(s=>typeof s=="string"?qr(s):s?qr(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,o)=>{const s=r.value;return t.has(s)||r.issues.push({code:"invalid_value",values:n.values,input:s,inst:e}),r}}),Nm=L("$ZodTransform",(e,n)=>{Je.init(e,n),e._zod.optin="optional",ut.memoizer?.guard(e),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new $u(e.constructor.name);const o=n.transform(t.value,t);if(r.async)return(o instanceof Promise?o:Promise.resolve(o)).then(i=>(t.value=i,t));if(o instanceof Promise)throw new wr;return t.value=o,t}});function Ic(e,n){return e.value=n.issues.length?void 0:n.value,e}const Wu=L("$ZodOptional",(e,n)=>{Je.init(e,n),Re(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",Re(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),Re(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${sa(r.source)})?$`):void 0}),e._zod.parse=(t,r)=>{if(t.value===void 0){if(n.innerType._zod.optin!=="defaulted")return t;const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>Ic(t,s)):Ic(t,o)}return n.innerType._zod.run(t,r)}}),Em=L("$ZodExactOptional",(e,n)=>{Wu.init(e,n),Re(e,"values",t=>t.def.innerType._zod.values),Re(e,"pattern",t=>t.def.innerType._zod.pattern),e._zod.parse=(t,r)=>n.innerType._zod.run(t,r)}),$m=L("$ZodNullable",(e,n)=>{Je.init(e,n),Re(e,"optin",t=>t.def.innerType._zod.optin),Re(e,"optout",t=>t.def.innerType._zod.optout),Re(e,"pattern",t=>{const r=t.def.innerType._zod.pattern;return r?new RegExp(`^(${sa(r.source)}|null)$`):void 0}),Re(e,"values",t=>t.def.innerType._zod.values?new Set([...t.def.innerType._zod.values,null]):void 0),e._zod.parse=(t,r)=>t.value===null?t:n.innerType._zod.run(t,r)}),jm=L("$ZodDefault",(e,n)=>{Je.init(e,n),e._zod.optin="defaulted",Re(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);if(t.value===void 0)return t.value=n.defaultValue,t;const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Nc(s,n)):Nc(o,n)}});function Nc(e,n){return e.value===void 0&&(e.value=n.defaultValue),e}const Tm=L("$ZodPrefault",(e,n)=>{Je.init(e,n),e._zod.optin="defaulted",Re(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>(r.direction==="backward"||t.value===void 0&&(t.value=n.defaultValue),n.innerType._zod.run(t,r))}),Am=L("$ZodNonOptional",(e,n)=>{Je.init(e,n),Re(e,"values",t=>{const r=t.def.innerType._zod.values;return r?new Set([...r].filter(o=>o!==void 0)):void 0}),e._zod.parse=(t,r)=>{const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(s=>Ec(s,e)):Ec(o,e)}});function Ec(e,n){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:n}),e}function $c(e,n,t,r){return n.issues.length?(e.value=t.catchValue({...n,value:e.value,error:{issues:n.issues.map(o=>Xr(o,r,sr()))},input:e.value}),e):(e.value=n.value,n.memo&&(e.memo=!0),e)}const Fm=L("$ZodCatch",(e,n)=>{Je.init(e,n),Re(e,"optin",t=>t.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),Re(e,"optout",t=>t.def.innerType._zod.optout),Re(e,"values",t=>t.def.innerType._zod.values),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run({value:t.value,issues:[]},r);return o instanceof Promise?o.then(s=>$c(t,s,n,r)):$c(t,o,n,r)}}),Cm=L("$ZodPipe",(e,n)=>{Je.init(e,n),Re(e,"values",t=>t.def.in._zod.values),Re(e,"optin",t=>t.def.in._zod.optin),Re(e,"optout",t=>t.def.out._zod.optout),Re(e,"propValues",t=>t.def.in._zod.propValues),e._zod.parse=(t,r)=>{if(r.direction==="backward"){const s=n.out._zod.run(t,r);return s instanceof Promise?s.then(i=>Qo(i,n.in,r)):Qo(s,n.in,r)}const o=n.in._zod.run(t,r);return o instanceof Promise?o.then(s=>Qo(s,n.out,r)):Qo(o,n.out,r)}});function Qo(e,n,t){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):n._zod.run({value:e.value,issues:e.issues},t)}const Zm=L("$ZodReadonly",(e,n)=>{Je.init(e,n),Re(e,"propValues",t=>t.def.innerType._zod.propValues),Re(e,"values",t=>t.def.innerType._zod.values),Re(e,"optin",t=>t.def.innerType?._zod?.optin),Re(e,"optout",t=>t.def.innerType?._zod?.optout),e._zod.parse=(t,r)=>{if(r.direction==="backward")return n.innerType._zod.run(t,r);const o=n.innerType._zod.run(t,r);return o instanceof Promise?o.then(jc):jc(o)}});function jc(e){return e.memo||(e.value=Object.freeze(e.value)),e}const Rm=L("$ZodCustom",(e,n)=>{jn.init(e,n),Je.init(e,n),e._zod.parse=(t,r)=>t,e._zod.check=t=>{const r=t.value,o=n.fn(r);if(o instanceof Promise)return o.then(s=>Tc(s,t,r,e));Tc(o,t,r,e)}});function Tc(e,n,t,r){if(!e){const o={code:"custom",input:t,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(o.params=r._zod.def.params),n.issues.push(Po(o))}}class Lm extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const Ti="~memo",Ac=[];function Ku(e){return e!==null&&typeof e=="object"}function mi(e){return e.map(n=>n.path?{...n,path:n.path.slice()}:{...n})}const Hu=new WeakMap,mo=0,us=1,wo=2;function ls(e,n,t){const r=Hu.get(e);if(r!==void 0)return r?wo:mo;if(n.has(e))return wo;n.add(e);let o=mo;const s=l=>{if(o!==wo&&l?._zod){const d=ls(l,n);d>o&&(o=d)}},i=(l,d)=>{let f=mo;for(const m of Reflect.ownKeys(l)){const p=Object.getOwnPropertyDescriptor(l,m);if(!p.enumerable)continue;const g=p.get?us:p.value?._zod?ls(p.value,n):mo;g>f&&(f=g)}return f},a=l=>{l>o&&(o=l)},c=e._zod.def;switch(c.type){case"object":{const l=ia(c);a(l?i(l):us),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const l of c.items)s(l);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const l of c.options)s(l);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const l=c._cachedInner??void 0;a(l?ls(l,n):us);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const l in c){const d=Object.getOwnPropertyDescriptor(c,l);if(!d||d.get)continue;const f=d.value;if(!(!f||typeof f!="object")){if(f._zod)s(f);else if(Array.isArray(f))for(const m of f)s(m)}}}return n.delete(e),Dm(e,o)}function Dm(e,n){return n!==us&&Hu.set(e,n===wo),n}function qm(e,n){let t=e.buckets.get(n);return t||(t=new WeakMap,e.buckets.set(n,t)),t}let es;const ns=[],Um={alloc(e,n,t){const r=es;if(!r)return t;es=void 0;const o={value:t,issues:null};return r.set(n.value,o),ns.push(o),t},guard(e){var n;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const t=e._zod.parse,r=(o,s)=>{if(s.direction!=="backward"&&Bm(s,o.value))throw new Lm;return t(o,s)};e._zod.parse=r,e._zod.run===t&&(e._zod.run=r)})},attach(e){var n;let t,r=!1,o,s;(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred.push(()=>{const i=e._zod.parse,a=(c,u)=>{if(t===void 0){const h=ls(e,new Set);if(h===mo)return e._zod.parse=i,e._zod.run===a&&(e._zod.run=i),i(c,u);h===wo||r?t=!0:r=!0}const l=c.value;if(!Ku(l))return i(c,u);let d=u[Ti];d||(d={buckets:new WeakMap,backEdges:void 0},u[Ti]=d);let f;o===u?f=s:(f=qm(d,e),o=u,s=f);const m=f.get(l);if(m)return c.value=m.value,m.issues?m.issues.length&&c.issues.push(...mi(m.issues)):(c.memo=!0,d.backEdges??(d.backEdges=new WeakSet),d.backEdges.add(m.value)),c;es=f;const p=ns.length,g=i(c,u);es=void 0;const y=ns.length>p?ns.pop():void 0;return g instanceof Promise?g.then(h=>(y&&(y.issues=h.issues.length?mi(h.issues):Ac),h)):(y&&(y.issues=g.issues.length?mi(g.issues):Ac),g)};e._zod.parse=a,e._zod.run===i&&(e._zod.run=a)})}};function Gm(){return Um}function Bm(e,n){const t=e[Ti]?.backEdges;return t!==void 0&&Ku(n)&&t.has(n)}const Jm=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function n(s){return e[s]??null}const t={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function o(s,i){return s==="number"&&typeof i=="number"&&!Number.isFinite(i)?String(i):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const i=o(s.expected),a=gp(s.input),c=o(a,s.input);return`Invalid input: expected ${i}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${Pu(s.values[0])}`:`Invalid option: expected one of ${hc(s.values,"|")}`;case"too_big":{const i=s.exact?"exactly ":s.inclusive?"<=":"<",a=n(s.origin);return a?`Too big: expected ${s.origin??"value"} to have ${i}${s.maximum.toString()} ${a.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${i}${s.maximum.toString()}`}case"too_small":{const i=s.exact?"exactly ":s.inclusive?">=":">",a=n(s.origin);return a?`Too small: expected ${s.origin} to have ${i}${s.minimum.toString()} ${a.unit}`:`Too small: expected ${s.origin} to be ${i}${s.minimum.toString()}`}case"invalid_format":{const i=s;return i.format==="starts_with"?`Invalid string: must start with "${i.prefix}"`:i.format==="ends_with"?`Invalid string: must end with "${i.suffix}"`:i.format==="includes"?`Invalid string: must include "${i.includes}"`:i.format==="regex"?`Invalid string: must match pattern ${i.pattern}`:`Invalid ${t[i.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${hc(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(a=>`'${a}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function Vm(){return{localeError:Jm()}}var Fc;class Wm{constructor(){this._map=new WeakMap,this._idmap=new Map}add(n,...t){const r=t[0];return this._map.set(n,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,n),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(n){const t=this._map.get(n);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(n),this}get(n){const t=n._zod.parent;if(t){const r={...this.get(t)??{}};delete r.id;const o={...r,...this._map.get(n)};return Object.keys(o).length?o:void 0}return this._map.get(n)}has(n){return this._map.has(n)}}function Km(){return new Wm}(Fc=globalThis).__zod_globalRegistry??(Fc.__zod_globalRegistry=Km());const ho=globalThis.__zod_globalRegistry;function Yu(e){return e.checks&&(e.checks=[...e.checks]),e}function Hm(e,n){return new e(Yu({type:"string",...re(n)}))}function Ym(e,n){return new e({type:"string",format:"email",check:"string_format",abort:!1,...re(n)})}function Xm(e,n){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...re(n)})}function Qm(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...re(n)})}function eh(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...re(n)})}function nh(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...re(n)})}function th(e,n){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...re(n)})}function rh(e,n){return new e({type:"string",format:"url",check:"string_format",abort:!1,...re(n)})}function oh(e,n){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...re(n)})}function sh(e,n){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...re(n)})}function ih(e,n){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...re(n)})}function ah(e,n){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...re(n)})}function ch(e,n){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...re(n)})}function uh(e,n){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...re(n)})}function lh(e,n){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...re(n)})}function fh(e,n){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...re(n)})}function ph(e,n){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...re(n)})}function dh(e,n){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...re(n)})}function mh(e,n){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...re(n)})}function hh(e,n){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...re(n)})}function gh(e,n){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...re(n)})}function bh(e,n){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...re(n)})}function yh(e,n){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...re(n)})}function vh(e,n){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...re(n)})}function wh(e,n){return new e({type:"string",format:"date",check:"string_format",...re(n)})}function kh(e,n){return new e({type:"string",format:"time",check:"string_format",precision:null,...re(n)})}function xh(e,n){return new e({type:"string",format:"duration",check:"string_format",...re(n)})}function _h(e,n){return new e(Yu({type:"number",checks:[],...re(n)}))}function Mh(e,n){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...re(n)})}function zh(e,n){return new e({type:"boolean",...re(n)})}function Sh(e){return new e({type:"unknown"})}function Ph(e,n){return new e({type:"never",...re(n)})}function Cc(e,n){return new Au({check:"less_than",...re(n),value:e,inclusive:!1})}function hi(e,n){return new Au({check:"less_than",...re(n),value:e,inclusive:!0})}function Zc(e,n){return new Fu({check:"greater_than",...re(n),value:e,inclusive:!1})}function gi(e,n){return new Fu({check:"greater_than",...re(n),value:e,inclusive:!0})}function Rc(e,n){return new kd({check:"multiple_of",...re(n),value:e})}function Xu(e,n){return new _d({check:"max_length",...re(n),maximum:e})}function xs(e,n){return new Md({check:"min_length",...re(n),minimum:e})}function Qu(e,n){return new zd({check:"length_equals",...re(n),length:e})}function Oh(e,n){return new Sd({check:"string_format",format:"regex",...re(n),pattern:e})}function Ih(e){return new Pd({check:"string_format",format:"lowercase",...re(e)})}function Nh(e){return new Od({check:"string_format",format:"uppercase",...re(e)})}function Eh(e,n){return new Id({check:"string_format",format:"includes",...re(n),includes:e})}function $h(e,n){return new Nd({check:"string_format",format:"starts_with",...re(n),prefix:e})}function jh(e,n){return new Ed({check:"string_format",format:"ends_with",...re(n),suffix:e})}function Qr(e){return new $d({check:"overwrite",tx:e})}function Th(e){return Qr(n=>n.normalize(e))}function Ah(){return Qr(e=>e.trim())}function Fh(){return Qr(e=>e.toLowerCase())}function Ch(){return Qr(e=>e.toUpperCase())}function Zh(){return Qr(e=>rp(e))}function Rh(e,n,t){return new e({type:"array",element:n,...re(t)})}function Lh(e,n,t){return new e({type:"custom",check:"custom",fn:n,...re(t)})}function Dh(e,n){const t=qh(r=>(r.addIssue=o=>{if(typeof o=="string")r.issues.push(Po(o,r.value,t._zod.def));else{const s=o;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=t),s.continue??(s.continue=!t._zod.def.abort),r.issues.push(Po(s))}},e(r.value,r)),n);return t}function qh(e,n){const t=new jn({check:"custom",...re(n)});return t._zod.check=e,t}function ko(e,...n){for(const t of n)for(const r of Reflect.ownKeys(t))Object.prototype.propertyIsEnumerable.call(t,r)&&rr(e,r,t[r]);return e}function el(e){let n=e?.target??"draft-2020-12";return n==="draft-4"&&(n="draft-04"),n==="draft-7"&&(n="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??ho,target:n,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function er(e,n,t,r,o){const s=typeof n.unrepresentable=="function"?n.unrepresentable({zodSchema:e,path:r.path,message:o}):n.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(o);return Object.assign(t,s),!0}function bn(e,n,t={path:[],schemaPath:[]}){var r;const o=e._zod.def,s=n.seen.get(e);if(s)return s.count++,t.schemaPath.includes(e)&&(s.cycle=t.path),s.schema;const i={schema:{},count:1,cycle:void 0,path:t.path};n.seen.set(e,i),n.sharedDefsExtractedFor=void 0,n.sharedEmitDoneFor=void 0;const a=e._zod.toJSONSchema?.();if(a)i.schema=a;else{const l={...t,schemaPath:[...t.schemaPath,e],path:t.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(n,i.schema,l);else{const f=i.schema,m=n.processors[o.type];if(!m)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);m(e,n,f,l)}const d=e._zod.parent;d&&(i.ref||(i.ref=d),bn(d,n,l),n.seen.get(d).isParent=!0)}const c=n.metadataRegistry.get(e);return c&&ko(i.schema,c),n.io==="input"&&In(e)&&(delete i.schema.examples,delete i.schema.default),n.io==="input"&&"_prefault"in i.schema&&((r=i.schema).default??(r.default=i.schema._prefault)),delete i.schema._prefault,n.seen.get(e).schema}function Lc(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function nl(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const i of e.seen.entries()){const a=e.metadataRegistry.get(i[0])?.id;if(a){const c=r.get(a);if(c&&c!==i[0])throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(a,i[0])}}const o=i=>{const a=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const d=e.external.registry.get(i[0])?.id,f=e.external.uri??(p=>p);if(d)return{ref:f(d)};const m=i[1].defId??i[1].schema.id??`schema${e.counter++}`;return i[1].defId=m,{defId:m,ref:`${f("__shared")}#/${a}/${Lc(m)}`}}const c="#",u=`${c}/${a}/`;if(i[1]===t&&!i[1].schema.id)return{ref:c};const l=i[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:u+Lc(l)}},s=i=>{if(i[1].schema.$ref)return;const a=i[1],{ref:c,defId:u}=o(i);a.def={...a.schema},u&&(a.defId=u);const l=a.schema;for(const d in l)delete l[d];l.$ref=c};if(e.cycles==="throw")for(const i of e.seen.entries()){const a=i[1];if(a.cycle)throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const i of e.seen.entries()){const a=i[1];if(n===i[0]){s(i);continue}if(e.external){const u=e.external.registry.get(i[0])?.id;if(n!==i[0]&&u){s(i);continue}}if(e.metadataRegistry.get(i[0])?.id){s(i);continue}if(a.cycle){s(i);continue}a.count>1&&e.reused==="ref"&&s(i)}e.external&&(e.sharedDefsExtractedFor=e.external)}function tl(e){const n=e.anyOf;if(!Array.isArray(n)||n.length===0||e.type!==void 0)return;const t=[];for(const r of n){if(!r||typeof r!="object")return;tl(r);const o=Object.keys(r);if(o.length!==1||o[0]!=="type")return;const s=r.type;for(const i of Array.isArray(s)?s:[s]){if(typeof i!="string")return;t.includes(i)||t.push(i)}}delete e.anyOf,e.type=t.length===1?t[0]:t}const rl=new Set(["type","properties","required","additionalProperties"]),Dc=["oneOf","anyOf"];function qc(e){const n=e.additionalProperties;return n===void 0||n===!1||typeof n!="object"||n===null?null:Object.keys(n).length?n:null}function Ai(e){const n=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const i in s)if(!rl.has(i))return null;n.push(s)}const t={},r=new Set;for(const s of n){for(const i in s.properties){if(Object.prototype.hasOwnProperty.call(t,i))continue;const a=[];for(const u of n){const l=u.properties?.[i]??qc(u);l!=null&&(a.some(d=>JSON.stringify(d)===JSON.stringify(l))||a.push(l))}const c=a.length===1?a[0]:Ai(a)??{allOf:a};rr(t,i,c)}for(const i of s.required??[])r.add(i)}const o={type:"object",properties:t};if(r.size&&(o.required=[...r]),n.every(s=>s.additionalProperties===!1))o.additionalProperties=!1;else{const s=[];for(const i of n){const a=qc(i);a&&!s.some(c=>JSON.stringify(c)===JSON.stringify(a))&&s.push(a)}s.length===1?o.additionalProperties=s[0]:s.length>1&&(o.additionalProperties={allOf:s})}return o}function Uh(e){const n=e.allOf;if(!Array.isArray(n)||n.length<2)return;for(const o of rl)if(o in e)return;const t=n.filter(o=>Dc.some(s=>Array.isArray(o[s])));let r=null;if(!t.length)r=Ai(n);else{const o=t[0],s=Dc.find(c=>Array.isArray(o[c]));if(Object.keys(o).length!==1)return;const i=n.filter(c=>c!==o),a=o[s].map(c=>Ai([...i,c]));if(a.some(c=>!c))return;r={[s]:a}}r&&(delete e.allOf,ko(e,r))}function ol(e,n){const t=e.seen.get(n);if(!t)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=a=>{const c=e.seen.get(a);if(c.ref===null)return;const u=c.def??c.schema,l={...u},d=c.ref;if(c.ref=null,d){r(d);const m=e.seen.get(d),p=m.schema;if(p.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(u.allOf=u.allOf??[],u.allOf.push(p)):ko(u,p),ko(u,l),a._zod.parent===d)for(const y in u)y==="$ref"||y==="allOf"||y in l||delete u[y];if(p.$ref&&m.def)for(const y in u)y==="$ref"||y==="allOf"||y in m.def&&JSON.stringify(u[y])===JSON.stringify(m.def[y])&&delete u[y]}const f=a._zod.parent;if(f&&f!==d){r(f);const m=e.seen.get(f);if(m?.schema.$ref&&(u.$ref=m.schema.$ref,m.def))for(const p in u)p==="$ref"||p==="allOf"||p in m.def&&JSON.stringify(u[p])===JSON.stringify(m.def[p])&&delete u[p]}e.override({zodSchema:a,jsonSchema:u,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const a of[...e.seen.entries()].reverse())r(a[0]);if(e.target!=="openapi-3.0")for(const a of e.seen.entries())tl(a[1].def??a[1].schema);for(const a of e.deferred)a();if(e.intersections.length){const a=new Map;for(const c of e.seen.values())for(const u of[c.schema,c.def]){const l=u?.allOf;if(!Array.isArray(l))continue;const d=a.get(l);d?d.push(u):a.set(l,[u])}for(const c of e.intersections)for(const u of a.get(c)??[])Uh(u)}}const o={};if(e.target==="draft-2020-12"?o.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?o.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?o.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const a=e.external.registry.get(n)?.id;if(!a)throw new Error("Schema is missing an `id` property");o.$id=e.external.uri(a)}ko(o,t.defId?t.schema:t.def??t.schema);const s=e.metadataRegistry.get(n)?.id;s!==void 0&&o.id===s&&delete o.id;const i=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const a of e.seen.entries()){const c=a[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,rr(i,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(i).length>0&&(e.target==="draft-2020-12"?o.$defs=i:o.definitions=i);try{const a=JSON.parse(JSON.stringify(o));return Object.defineProperty(a,"~standard",{value:{...n["~standard"],jsonSchema:{input:_s(n,"input",e.processors),output:_s(n,"output",e.processors)}},enumerable:!1,writable:!1}),a}catch{throw new Error("Error converting schema to JSON.")}}function In(e,n){const t=n??{seen:new Set};if(t.seen.has(e))return!1;t.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return In(r.element,t);if(r.type==="set")return In(r.valueType,t);if(r.type==="lazy")return In(r.getter(),t);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return In(r.innerType,t);if(r.type==="intersection")return In(r.left,t)||In(r.right,t);if(r.type==="record"||r.type==="map")return In(r.keyType,t)||In(r.valueType,t);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:In(r.in,t)||In(r.out,t);if(r.type==="object"){for(const o in r.shape)if(In(r.shape[o],t))return!0;return!1}if(r.type==="union"){for(const o of r.options)if(In(o,t))return!0;return!1}if(r.type==="tuple"){for(const o of r.items)if(In(o,t))return!0;return!!(r.rest&&In(r.rest,t))}return!1}const Gh=(e,n={})=>t=>{const r=el({...t,processors:n});return bn(e,r),nl(r,e),ol(r,e)},_s=(e,n,t={})=>r=>{const{libraryOptions:o,target:s}=r??{},i=el({...o??{},target:s,io:n,processors:t});return bn(e,i),nl(i,e),ol(i,e)},Ur=(e,n,t)=>{(e[n]===void 0||t>e[n])&&(e[n]=t)},Gr=(e,n,t)=>{(e[n]===void 0||t<e[n])&&(e[n]=t)},Uc=(e,n)=>{Ur(e,"minimum",n),Gr(e,"maximum",n)},sl=(e,n)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(n)||e.multipleOf.push(n)},il=(e,n)=>{e.patterns??(e.patterns=new Set),e.patterns.add(n)},al=(e,n)=>{e.mime=e.mime?e.mime.filter(t=>n.includes(t)):[...n]},cl=(e,n)=>{e.format=n,n.includes("int")&&(e.isInt=!0)},Gc=(e,n)=>Ur(e,"minimum",n.minimum),Bc=(e,n)=>Gr(e,"maximum",n.maximum),Jc=e=>(n,t)=>{cl(n,t.format);const[r,o]=e[t.format];Ur(n,"minimum",r),Gr(n,"maximum",o)},Bh={greater_than:(e,n)=>Ur(e,n.inclusive?"minimum":"exclusiveMinimum",n.value),less_than:(e,n)=>Gr(e,n.inclusive?"maximum":"exclusiveMaximum",n.value),multiple_of:(e,n)=>sl(e,n.value),number_format:Jc(Ou),bigint_format:Jc(ap),min_length:Gc,max_length:Bc,length_equals:(e,n)=>Uc(e,n.length),min_size:Gc,max_size:Bc,size_equals:(e,n)=>Uc(e,n.size),string_format:(e,n)=>{cl(e,n.format),n.pattern&&il(e,n.pattern),(n.format==="base64"||n.format==="base64url")&&(e.contentEncoding=n.format),(n.local||n.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,n)=>al(e,n.mime)};function it(e){const n={},t=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...t.checks??[]]:t.checks??[];for(const s of r)Bh[s._zod.def.check]?.(n,s._zod.def);const o=e._zod.bag;o.minimum!==void 0&&Ur(n,"minimum",o.minimum),o.exclusiveMinimum!==void 0&&Ur(n,"exclusiveMinimum",o.exclusiveMinimum),o.maximum!==void 0&&Gr(n,"maximum",o.maximum),o.exclusiveMaximum!==void 0&&Gr(n,"exclusiveMaximum",o.exclusiveMaximum),o.multipleOf!==void 0&&sl(n,o.multipleOf),o.format!==void 0&&(n.format??(n.format=o.format),o.format.includes("int")&&(n.isInt=!0)),o.mime&&al(n,o.mime);for(const s of o.patterns??[])il(n,s);return n}const Jh={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},Vh=new Map([[Uu,cd],[ha,ud]]),Wh=e=>Vh.get(e)??e,Kh=(e,n,t,r)=>{const o=t;o.type="string";const{minimum:s,maximum:i,format:a,patterns:c,contentEncoding:u,laxFormat:l}=it(e);if(typeof s=="number"&&(o.minLength=s),typeof i=="number"&&(o.maxLength=i),a&&(o.format=Jh[a]??a,o.format===""&&delete o.format,(a==="time"||l)&&delete o.format),u&&(o.contentEncoding=u),c&&c.size>0){const d=[...c].map(Wh);d.length===1?o.pattern=d[0].source:d.length>1&&(o.allOf=[...d.map(f=>({...n.target==="draft-07"||n.target==="draft-04"||n.target==="openapi-3.0"?{type:"string"}:{},pattern:f.source}))])}},Hh=(e,n,t,r)=>{const o=t,{minimum:s,maximum:i,multipleOf:a,exclusiveMaximum:c,exclusiveMinimum:u,isInt:l}=it(e);o.type=l?"integer":"number";const d=typeof u=="number"&&u>=(s??Number.NEGATIVE_INFINITY),f=typeof c=="number"&&c<=(i??Number.POSITIVE_INFINITY),m=n.target==="draft-04"||n.target==="openapi-3.0";if(d?m?(o.minimum=u,o.exclusiveMinimum=!0):o.exclusiveMinimum=u:typeof s=="number"&&(o.minimum=s),f?m?(o.maximum=c,o.exclusiveMaximum=!0):o.exclusiveMaximum=c:typeof i=="number"&&(o.maximum=i),a){const p=new Set;for(const h of a)Number.isFinite(h)&&h!==0?p.add(Math.abs(h)):er(e,n,o,r,`A multipleOf divisor of ${h} cannot be represented in JSON Schema`);const[g,...y]=p;g!==void 0&&(o.multipleOf=g),y.length&&(o.allOf=[...o.allOf??[],...y.map(h=>({multipleOf:h}))])}},Yh=(e,n,t,r)=>{t.type="boolean"},Xh=(e,n,t,r)=>{t.not={}},Qh=(e,n,t,r)=>{},e0=(e,n,t,r)=>{const o=e._zod.def,s=Ii(o.entries);if(s.length===0){t.not={};return}s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),t.enum=s},n0=(e,n,t,r)=>{const o=e._zod.def;if(o.values.length===0){t.not={};return}const s=[];for(const i of o.values)if(i===void 0){if(er(e,n,t,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof i=="bigint"){if(er(e,n,t,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(i))}else s.push(i);if(s.length!==0)if(s.length===1){const i=s[0];t.type=i===null?"null":typeof i,n.target==="draft-04"||n.target==="openapi-3.0"?t.enum=[i]:t.const=i}else s.every(i=>typeof i=="number")&&(t.type="number"),s.every(i=>typeof i=="string")&&(t.type="string"),s.every(i=>typeof i=="boolean")&&(t.type="boolean"),s.every(i=>i===null)&&(t.type="null"),t.enum=s},t0=(e,n,t,r)=>{er(e,n,t,r,"Custom types cannot be represented in JSON Schema")},r0=(e,n,t,r)=>{er(e,n,t,r,"Transforms cannot be represented in JSON Schema")},o0=(e,n,t,r)=>{const o=t,s=e._zod.def,{minimum:i,maximum:a}=it(e);typeof i=="number"&&(o.minItems=i),typeof a=="number"&&(o.maxItems=a),o.type="array",o.items=bn(s.element,n,{...r,path:[...r.path,"items"]})};function Ms(e){const n=e._zod.def;return n.type==="pipe"&&n.in._zod.traits.has("$ZodTransform")?Ms(n.out):n.type==="catch"?Ms(n.innerType):e._zod.optin}const s0=(e,n,t,r)=>{const o=t,s=e._zod.def,i=s.shape;if(Object.getOwnPropertySymbols(i).length&&er(e,n,o,r,"Symbol keys cannot be represented in JSON Schema"))return;o.type="object",o.properties={};for(const u in i)rr(o.properties,u,bn(i[u],n,{...r,path:[...r.path,"properties",u]}));const c=[];for(const u of Object.keys(i)){const l=s.shape[u];(n.io==="input"?Ms(l)===void 0:l._zod.optout===void 0)&&c.push(u)}c.length>0&&(o.required=c),s.catchall?._zod.def.type==="never"?o.additionalProperties=!1:s.catchall?s.catchall&&(o.additionalProperties=bn(s.catchall,n,{...r,path:[...r.path,"additionalProperties"]})):n.io==="output"&&(o.additionalProperties=!1)},i0=(e,n,t,r)=>{const o=e._zod.def,s=o.inclusive===!1,i=o.options.map((a,c)=>bn(a,n,{...r,path:[...r.path,s?"oneOf":"anyOf",c]}));s?t.oneOf=i:t.anyOf=i},a0=(e,n,t,r)=>{const o=e._zod.def,s=bn(o.left,n,{...r,path:[...r.path,"allOf",0]}),i=bn(o.right,n,{...r,path:[...r.path,"allOf",1]}),a=u=>"allOf"in u&&Object.keys(u).length===1,c=[...a(s)?s.allOf:[s],...a(i)?i.allOf:[i]];t.allOf=c,n.intersections.push(c)},c0=(e,n,t,r)=>{const o=t,s=e._zod.def;o.type="array";const i=n.target==="draft-2020-12"?"prefixItems":"items",a=n.target==="draft-2020-12"||n.target==="openapi-3.0"?"items":"additionalItems",c=s.items.map((g,y)=>bn(g,n,{...r,path:[...r.path,i,y]})),u=s.rest?bn(s.rest,n,{...r,path:[...r.path,a,...n.target==="openapi-3.0"?[s.items.length]:[]]}):null;let l=s.items.length;for(;l>0;){const g=s.items[l-1];if(!(n.io==="input"?Ms(g)!==void 0:g._zod.optout==="optional"))break;l--}const d=s.items.length,f=!s.rest;n.target==="draft-2020-12"?(o.prefixItems=c,f?o.items=!1:u&&(o.items=u),l>0&&(o.minItems=l),f&&(o.maxItems=d)):n.target==="openapi-3.0"?(o.items={anyOf:c},u&&o.items.anyOf.push(u),l>0&&(o.minItems=l),f&&(o.maxItems=d)):(o.items=c,f?o.additionalItems=!1:u&&(o.additionalItems=u),l>0&&(o.minItems=l),f&&(o.maxItems=d));const{minimum:m,maximum:p}=it(e);typeof m=="number"&&(o.minItems=m),typeof p=="number"&&(o.maxItems=p)},u0=(e,n,t,r)=>{const o=e._zod.def,s=bn(o.innerType,n,r),i=n.seen.get(e);n.target==="openapi-3.0"?(i.ref=o.innerType,t.nullable=!0):t.anyOf=[s,{type:"null"}]},l0=(e,n,t,r)=>{const o=e._zod.def;bn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},ga=Symbol();function ul(e,n,t,r,o){let s=!1;const i=JSON.stringify(e,(a,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(er(n,t,r,o,"BigInt defaults cannot be represented in JSON Schema"),ga):JSON.parse(i)}const f0=(e,n,t,r)=>{const o=e._zod.def;bn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;const i=ul(o.defaultValue,e,n,t,r);i!==ga&&(t.default=i)},p0=(e,n,t,r)=>{const o=e._zod.def;bn(o.innerType,n,r);const s=n.seen.get(e);if(s.ref=o.innerType,n.io!=="input")return;const i=ul(o.defaultValue,e,n,t,r);i!==ga&&(t._prefault=i)},d0=(e,n,t,r)=>{const o=e._zod.def;bn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType;let i;try{i=o.catchValue(void 0)}catch{er(e,n,t,r,"Dynamic catch values are not supported in JSON Schema");return}t.default=i},m0=(e,n,t,r)=>{const o=e._zod.def,s=o.in._zod.traits.has("$ZodTransform"),i=n.io==="input"?s?o.out:o.in:o.out;bn(i,n,r);const a=n.seen.get(e);a.ref=i},h0=(e,n,t,r)=>{const o=e._zod.def;bn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType,t.readOnly=!0},ll=(e,n,t,r)=>{const o=e._zod.def;bn(o.innerType,n,r);const s=n.seen.get(e);s.ref=o.innerType},Vc=new WeakSet([Object.prototype,Error.prototype]);function ts(e,n,t){Object.defineProperty(e,n,{configurable:!0,enumerable:!1,get(){const r=t(this);return Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,n,{value:r,configurable:!0,writable:!0})}})}const g0=(e,n)=>{Ip.init(e,n),e.name="ZodError";const t=Object.getPrototypeOf(e);Vc.has(t)||(Vc.add(t),ts(t,"format",r=>o=>$p(r,o)),ts(t,"flatten",r=>o=>Ep(r,o)),ts(t,"addIssue",r=>o=>{r.issues.push(o),r.message=JSON.stringify(r.issues,Ni,2)}),ts(t,"addIssues",r=>o=>{r.issues.push(...o),r.message=JSON.stringify(r.issues,Ni,2)}),Object.defineProperty(t,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Wn=L("ZodError",g0,void 0,{Parent:Error}),b0=ua(Wn),y0=la(Wn),v0=fa(Wn),w0=pa(Wn),k0=Zp(Wn),x0=Rp(Wn),_0=Lp(Wn),M0=Dp(Wn),z0=qp(Wn),S0=Up(Wn),P0=Gp(Wn),O0=Bp(Wn);function I0(){ut.localeError||sr(Vm())}function Ls(){ut.memoizer||sr({memoizer:Gm()})}const Ke=L("ZodType",(e,n)=>(I0(),Je.init(e,n),e.def=n,e.type=n.type,e),{check(...e){const n=this.def;return this.clone(Dn(n,{checks:[...n.checks??[],...e.map(t=>typeof t=="function"?{_zod:{check:t,def:{check:"custom"},onattach:[]}}:t)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,n){return or(this,e,n)},brand(){return this},register(e,n){return e.add(this,n),this},refine(e,n){return this.check(I1(e,n))},superRefine(e,n){return this.check(N1(e,n))},overwrite(e){return this.check(Qr(e))},optional(){return Kc(this)},exactOptional(){return g1(this)},nullable(){return Hc(this)},nullish(){return Kc(Hc(this))},nonoptional(e){return x1(this,e)},array(){return Cr(this)},or(e){return a1([this,e])},and(e){return f1(this,e)},transform(e){return Yc(this,h1(e))},default(e){return v1(this,e)},prefault(e){return k1(this,e)},catch(e){return M1(this,e)},pipe(e){return Yc(this,e)},readonly(){return P1(this)},describe(e){const n=this.clone();return ho.add(n,{description:e}),n},meta(...e){if(e.length===0)return ho.get(this);const n=this.clone();return ho.add(n,e[0]),n},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...n){return n.length===0?e(this):e(this,...n)},get"~standard"(){return Nu(this,"~standard",{...Zu(this),jsonSchema:{input:_s(this,"input"),output:_s(this,"output")}})},set"~standard"(e){Qt(this,"~standard",e)},parse:function e(n,t){return b0(this,n,t,{callee:e})},parseAsync:async function e(n,t){return await y0(this,n,t,{callee:e})},safeParse(e,n){return v0(this,e,n)},async safeParseAsync(e,n){return w0(this,e,n)},get spa(){return this?.safeParseAsync},set spa(e){Qt(this,"spa",e)},validate(e,n){return Ap(this,e,n)},validateAsync(e,n){return Cp(this,e,n)},encode:function e(n,t){return k0(this,n,t,{callee:e})},decode:function e(n,t){return x0(this,n,t,{callee:e})},encodeAsync:async function e(n,t){return await _0(this,n,t,{callee:e})},decodeAsync:async function e(n,t){return await M0(this,n,t,{callee:e})},safeEncode(e,n){return z0(this,e,n)},safeDecode(e,n){return S0(this,e,n)},async safeEncodeAsync(e,n){return P0(this,e,n)},async safeDecodeAsync(e,n){return O0(this,e,n)},toJSONSchema(e){return Gh(this,{})(e)},get description(){return ho.get(this)?.description},get _def(){return this._zod.def}}),fl=L("_ZodString",(e,n)=>{ma.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Kh(e,t,r)},Eu({format:e=>it(e).format??null,minLength:e=>it(e).minimum??null,maxLength:e=>it(e).maximum??null},{regex(...e){return this.check(Oh(...e))},includes(...e){return this.check(Eh(...e))},startsWith(...e){return this.check($h(...e))},endsWith(...e){return this.check(jh(...e))},min(...e){return this.check(xs(...e))},max(...e){return this.check(Xu(...e))},length(...e){return this.check(Qu(...e))},nonempty(...e){return this.check(xs(1,...e))},lowercase(e){return this.check(Ih(e))},uppercase(e){return this.check(Nh(e))},trim(){return this.check(Ah())},normalize(...e){return this.check(Th(...e))},toLowerCase(){return this.check(Fh())},toUpperCase(){return this.check(Ch())},slugify(){return this.check(Zh())}})),N0=L("ZodString",(e,n)=>{ma.init(e,n),fl.init(e,n)},{email(e){return this.check(Ym(A0,e))},url(e){return this.check(rh(C0,e))},jwt(e){return this.check(yh(X0,e))},emoji(e){return this.check(oh(Z0,e))},guid(e){return this.check(Xm(F0,e))},uuid(e){return this.check(Qm(rs,e))},uuidv4(e){return this.check(eh(rs,e))},uuidv6(e){return this.check(nh(rs,e))},uuidv7(e){return this.check(th(rs,e))},nanoid(e){return this.check(sh(R0,e))},cuid(e){return this.check(ih(L0,e))},cuid2(e){return this.check(ah(D0,e))},ulid(e){return this.check(ch(q0,e))},base64(e){return this.check(hh(K0,e))},base64url(e){return this.check(gh(H0,e))},xid(e){return this.check(uh(U0,e))},ksuid(e){return this.check(lh(G0,e))},ipv4(e){return this.check(fh(B0,e))},ipv6(e){return this.check(ph(J0,e))},cidrv4(e){return this.check(dh(V0,e))},cidrv6(e){return this.check(mh(W0,e))},e164(e){return this.check(bh(Y0,e))},datetime(e){return this.check(vh(E0,e))},date(e){return this.check(wh($0,e))},time(e){return this.check(kh(j0,e))},duration(e){return this.check(xh(T0,e))}});function pl(e){return Hm(N0,e)}const He=L("ZodStringFormat",(e,n)=>{Ve.init(e,n),fl.init(e,n)}),E0=L("ZodISODateTime",(e,n)=>{Xd.init(e,n),He.init(e,n)}),$0=L("ZodISODate",(e,n)=>{Qd.init(e,n),He.init(e,n)}),j0=L("ZodISOTime",(e,n)=>{em.init(e,n),He.init(e,n)}),T0=L("ZodISODuration",(e,n)=>{nm.init(e,n),He.init(e,n)}),A0=L("ZodEmail",(e,n)=>{Zd.init(e,n),He.init(e,n)}),F0=L("ZodGUID",(e,n)=>{Fd.init(e,n),He.init(e,n)}),rs=L("ZodUUID",(e,n)=>{Cd.init(e,n),He.init(e,n)}),C0=L("ZodURL",(e,n)=>{Gd.init(e,n),He.init(e,n)}),Z0=L("ZodEmoji",(e,n)=>{Bd.init(e,n),He.init(e,n)}),R0=L("ZodNanoID",(e,n)=>{Jd.init(e,n),He.init(e,n)}),L0=L("ZodCUID",(e,n)=>{Vd.init(e,n),He.init(e,n)}),D0=L("ZodCUID2",(e,n)=>{Wd.init(e,n),He.init(e,n)}),q0=L("ZodULID",(e,n)=>{Kd.init(e,n),He.init(e,n)}),U0=L("ZodXID",(e,n)=>{Hd.init(e,n),He.init(e,n)}),G0=L("ZodKSUID",(e,n)=>{Yd.init(e,n),He.init(e,n)}),B0=L("ZodIPv4",(e,n)=>{tm.init(e,n),He.init(e,n)}),J0=L("ZodIPv6",(e,n)=>{om.init(e,n),He.init(e,n)}),V0=L("ZodCIDRv4",(e,n)=>{sm.init(e,n),He.init(e,n)}),W0=L("ZodCIDRv6",(e,n)=>{am.init(e,n),He.init(e,n)}),K0=L("ZodBase64",(e,n)=>{cm.init(e,n),He.init(e,n)}),H0=L("ZodBase64URL",(e,n)=>{lm.init(e,n),He.init(e,n)}),Y0=L("ZodE164",(e,n)=>{fm.init(e,n),He.init(e,n)}),X0=L("ZodJWT",(e,n)=>{dm.init(e,n),He.init(e,n)}),dl=L("ZodNumber",(e,n)=>{Gu.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Hh(e,t,r,o),e.isFinite=!0},Eu({minValue:e=>{const{minimum:n,exclusiveMinimum:t}=it(e);return Math.max(n??Number.NEGATIVE_INFINITY,t??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:n,exclusiveMaximum:t}=it(e);return Math.min(n??Number.POSITIVE_INFINITY,t??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:n,multipleOf:t}=it(e);return!!n||!!t?.some(Number.isSafeInteger)},format:e=>it(e).format??null},{gt(e,n){return this.check(Zc(e,n))},gte(e,n){return this.check(gi(e,n))},min(e,n){return this.check(gi(e,n))},lt(e,n){return this.check(Cc(e,n))},lte(e,n){return this.check(hi(e,n))},max(e,n){return this.check(hi(e,n))},int(e){return this.check(Fi(e))},safe(e){return this.check(Fi(e))},positive(e){return this.check(Zc(0,e))},nonnegative(e){return this.check(gi(0,e))},negative(e){return this.check(Cc(0,e))},nonpositive(e){return this.check(hi(0,e))},multipleOf(e,n){return this.check(Rc(e,n))},step(e,n){return this.check(Rc(e,n))},finite(){return this}}));function Q0(e){return _h(dl,e)}const e1=L("ZodNumberFormat",(e,n)=>{mm.init(e,n),dl.init(e,n)});function Fi(e){return Mh(e1,e)}const n1=L("ZodBoolean",(e,n)=>{hm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Yh(e,t,r)});function t1(e){return zh(n1,e)}const r1=L("ZodUnknown",(e,n)=>{gm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Qh()});function Wc(){return Sh(r1)}const o1=L("ZodNever",(e,n)=>{bm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>Xh(e,t,r)});function ml(e){return Ph(o1,e)}const s1=L("ZodArray",(e,n)=>{Ls(),wm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>o0(e,t,r,o),e.element=n.element},{min(e,n){return this.check(xs(e,n))},nonempty(e){return this.check(xs(1,e))},max(e,n){return this.check(Xu(e,n))},length(e,n){return this.check(Qu(e,n))},unwrap(){return this.element}});function Cr(e,n){return Rh(s1,e,n)}const hl=L("ZodObject",(e,n)=>{Ls(),_m.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>s0(e,t,r,o),kp(e,"shape",t=>t._zod.def.shape,!1)},{keyof(){return cn(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(Dn(this._zod.def,{catchall:e}))},passthrough(){return this.clone(Dn(this._zod.def,{catchall:Wc()}))},loose(){return this.clone(Dn(this._zod.def,{catchall:Wc()}))},strict(){return this.clone(Dn(this._zod.def,{catchall:ml()}))},strip(){return this.clone(Dn(this._zod.def,{catchall:void 0}))},extend(e){return lp(this,e)},safeExtend(e){return fp(this,e)},merge(e){return pp(this,e)},pick(e){return cp(this,e)},omit(e){return up(this,e)},partial(...e){return gc(ba,this,e[0])},exactPartial(...e){return gc(bl,this,e[0],"exactPartial")},required(...e){return dp(yl,this,e[0])}});function i1(e,n){const t={type:"object",shape:e??{},...re(n)};return new hl(t)}function _n(e,n){return new hl({type:"object",shape:e,catchall:ml(),...re(n)})}const gl=L("ZodUnion",(e,n)=>{Vu.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>i0(e,t,r,o),e.options=n.options});function a1(e,n){return new gl({type:"union",options:e,...re(n)})}const c1=L("ZodDiscriminatedUnion",(e,n)=>{gl.init(e,n),zm.init(e,n)});function u1(e,n,t){return new c1({type:"union",options:n,discriminator:e,...re(t)})}const l1=L("ZodIntersection",(e,n)=>{Sm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>a0(e,t,r,o)});function f1(e,n){return new l1({type:"intersection",left:e,right:n})}const p1=L("ZodTuple",(e,n)=>{Ls(),Pm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>c0(e,t,r,o)},{rest(e){return this.clone({...this._zod.def,rest:e})},partial(){const e=this._zod.def;if(e.checks?.length)throw new Error(".partial() cannot be used on tuple schemas containing refinements");return this.clone({...e,items:e.items.map(n=>new ba({type:"optional",innerType:n}))})}});function Zt(e,n,t){const r=n instanceof Je,o=r?t:n,s=r?n:null;return new p1({type:"tuple",items:e,rest:s,...re(o)})}const Ci=L("ZodEnum",(e,n)=>{Om.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(r,o,s)=>e0(e,r,o),e.enum=n.entries,e.options=[...e._zod.values];const t=new Set(Object.keys(n.entries));e.extract=(r,o)=>{const s={};for(const i of r)if(t.has(i))s[i]=n.entries[i];else throw new Error(`Key ${i} not found in enum`);return new Ci({...n,checks:[],...re(o),entries:s})},e.exclude=(r,o)=>{const s={...n.entries};for(const i of r)if(t.has(i))delete s[i];else throw new Error(`Key ${i} not found in enum`);return new Ci({...n,checks:[],...re(o),entries:s})}});function cn(e,n){const t=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new Ci({type:"enum",entries:t,...re(n)})}const d1=L("ZodLiteral",(e,n)=>{Im.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>n0(e,t,r,o),e.values=new Set(n.values),Object.defineProperty(e,"value",{get(){if(n.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return n.values[0]}})});function Mn(e,n){return new d1({type:"literal",values:Array.isArray(e)?e:[e],...re(n)})}const m1=L("ZodTransform",(e,n)=>{Ls(),Nm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>r0(e,t,r,o),e._zod.parse=(t,r)=>{if(r.direction==="backward")throw new $u(e.constructor.name);t.addIssue=s=>{if(typeof s=="string")t.issues.push(Po(s,t.value,n));else{const i=s;i.fatal&&(i.continue=!1),i.code??(i.code="custom"),"input"in i||(i.input=t.value),i.inst??(i.inst=e),t.issues.push(Po(i))}};const o=n.transform(t.value,t);return o instanceof Promise?o.then(s=>(t.value=s,t)):(t.value=o,t)}});function h1(e){return new m1({type:"transform",transform:e})}const ba=L("ZodOptional",(e,n)=>{Wu.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>ll(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Kc(e){return new ba({type:"optional",innerType:e})}const bl=L("ZodExactOptional",(e,n)=>{Em.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>ll(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function g1(e){return new bl({type:"optional",innerType:e})}const b1=L("ZodNullable",(e,n)=>{$m.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>u0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function Hc(e){return new b1({type:"nullable",innerType:e})}const y1=L("ZodDefault",(e,n)=>{jm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>f0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function v1(e,n){return new y1({type:"default",innerType:e,get defaultValue(){return typeof n=="function"?n():Su(n)}})}const w1=L("ZodPrefault",(e,n)=>{Tm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>p0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function k1(e,n){return new w1({type:"prefault",innerType:e,get defaultValue(){return typeof n=="function"?n():Su(n)}})}const yl=L("ZodNonOptional",(e,n)=>{Am.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>l0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function x1(e,n){return new yl({type:"nonoptional",innerType:e,...re(n)})}const _1=L("ZodCatch",(e,n)=>{Fm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>d0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function M1(e,n){return new _1({type:"catch",innerType:e,catchValue:typeof n=="function"?n:_p(n)})}const z1=L("ZodPipe",(e,n)=>{Cm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>m0(e,t,r,o),e.in=n.in,e.out=n.out});function Yc(e,n){return new z1({type:"pipe",in:e,out:n})}const S1=L("ZodReadonly",(e,n)=>{Zm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>h0(e,t,r,o),e.unwrap=()=>e._zod.def.innerType});function P1(e){return new S1({type:"readonly",innerType:e})}const O1=L("ZodCustom",(e,n)=>{Rm.init(e,n),Ke.init(e,n),e._zod.processJSONSchema=(t,r,o)=>t0(e,t,r,o)});function I1(e,n={}){return Lh(O1,e,n)}function N1(e,n){return Dh(e,n)}const It={square:["2x2","Square",["x","y"],"M7 3H33V29H7Z M7 16H33M20 3V29"],prism:["3x2","Triangular prism",["p","q","y"],"M5 8.87L20 2.15L35 8.87Z M5 37.85L20 31.13L35 37.85Z M5 8.87V37.85M20 2.15V31.13M35 8.87V37.85"],cube:["2x2x2","Cube",["x","y","z"],"M4 9H27V30H4ZM12 2H35V23H12ZM4 9L12 2M27 9L35 2M4 30L12 23M27 30L35 23"],simplex:["3x3 symmetric","Random matching",["p","q","r"],"M20 2L38 31H2ZM11 16.5H29L20 31Z"]},ot={dilemma:{name:"Prisoner’s Dilemma",kind:"Dominance",shape:"square",p:[.14,.32],a:[[3,1,5,2],[3,5,1,2]]},chicken:{name:"Hawk–Dove",kind:"Anti-coordination",shape:"square",p:[.35,.52],a:[[-1,2,0,1],[-1,0,2,1]]},stag:{name:"Stag Hunt",kind:"Coordination",shape:"square",p:[.64,.46],a:[[4,0,3,2],[4,3,0,2]]},pennies:{name:"Matching Pennies",kind:"Zero-sum",shape:"square",p:[.64,.86],a:[[1,-1,-1,1],[-1,1,1,-1]]},outside:{name:"Outside Option",kind:"Bimatrix",shape:"prism",p:[.28,.22,.48],a:[[2,0,0,2,-1,1],[2,0,0,0,0,3]]},costlySignaling:{name:"Costly Signaling",kind:"Signaling",shape:"prism",p:[.31,.4,.34],a:[[.5,-.5,.2,-.05,0,0],[.25,.75,1,.75,.75,.75]]},jordan:{name:"Jordan’s Matching Pennies",kind:"Cyclic",shape:"cube",p:[.36,.75,.65],a:[[1,1,-1,-1,-1,-1,1,1],[1,-1,-1,1,1,-1,-1,1],[-1,1,-1,1,1,-1,1,-1]]},harmonic3:{name:"Harmonic Game",kind:"Three players",shape:"cube",p:[.054,.804,.174],a:[[4,5,-6,3,3,3,-1,1],[-6,-3,-3,-3,3,-1,1,-2],[-1,-3,0,-2,-2,-1,-3,0]]},coordination:{name:"Pure Coordination",kind:"Common payoff",shape:"cube",p:[.76,.68,.51],a:Se(3).map(()=>[1,0,0,2,0,3,4,0])},adjacent:{name:"Adjacent Matching Pennies",kind:"Parametric",shape:"cube",p:[.65,.28,.77],a:[[-1,1,1,-1,1,-2,-1,1],[1,-2,0,1,0,2,1,-1],[0,2,0,3,0,3,6,-1]]},rps:bi("Rock–Paper–Scissors",1),good:bi("Good RPS",.5),bad:bi("Bad RPS",2),titForTat:{name:"Tit for Tat",kind:"Repeated Prisoner’s Dilemma",shape:"simplex",p:[.32,.15,.53],a:[[30,1,30,50,10,14,29.2,8.3,29.2]]}},Zi=e=>e==="costlySignaling"?60:20;function bi(e,n){return{name:e,kind:"Random matching",shape:"simplex",p:[.58,.29,.13],a:[[0,-n,1,1,0,-n,-n,1,0]]}}const vl={rep:"Replicator",entropy:"Regularized Replicator",logit:"Logit",imit:"Imitative Logit",bnn:"BNN",smith:"Smith",projection:"Projection",br:"Best Response",custom:"Custom"},ya={...vl,may:"Maynard Smith"},zs={ftrl:"FTRL",prox:"Mirror-Prox",pg:"Projected Gradient"};function yt(e){const n=()=>e==="square",t=()=>e==="prism",r=()=>e==="simplex",o=()=>n()||r(),s=()=>It[e][2],i=()=>r()?1:e==="cube"?3:2,a=()=>r()?3:t()?6:2**i();function c(h){return h.length===s().length&&h.every(b=>Number.isFinite(b)&&b>=0&&b<=1)&&(!t()||h[0]+h[1]<=1+1e-12)&&(!r()||Math.abs($t(h)-1)<=1e-12)}function u(h){return h.every(b=>b>0&&b<1)&&(!t()||h[0]+h[1]<.9999999)}function l(h){return r()?[h]:t()?[h>>1,h%2]:Se(i()).map(b=>h>>i()-1-b&1)}function d(h){const b=l(h);return r()?Se(3).map(k=>+(h===k)):t()?[+(b[0]===0),+(b[0]===1),b[1]]:b}const f=h=>[1-h,h],m=h=>r()?[h]:t()?[[h[0],h[1],Math.max(0,1-h[0]-h[1])],f(h[2])]:h.map(f),p=h=>r()?h[0]:t()?[h[0][0],h[0][1],h[1][1]]:h.map(b=>b[1]);function g(h){if(r()){const k=Uf(h);return $t(k)>0?k:[1/3,1/3,1/3]}const b=h.map(k=>be(k));return t()&&b[0]+b[1]>1&&(b[0]/=b[0]+b[1],b[1]=1-b[0]),b}function y(h,b,k=0){const _=h*(r()?3:2)+b;return i()===3?2*_+k:_}return{sq:n,prism:t,sym:r,flat:o,coords:s,nPlayers:i,slots:a,actions:l,vertex:d,probs:m,flatten:p,validPoint:c,interior:u,safe:g,payoffIndex:y}}const wl="#155ed0",E1={field:"#aaaaaa",rest:wl},Ri={curves:"Teal",plum:"Plum",coral:"Vermilion",blue:"Cobalt",nbRed:"Red",nbGreen:"Green",nbBlue:"Blue",black:"Black",custom:"Custom",purple:"Violet",gold:"Ochre",graphite:"Graphite",field:"Mist",node:"Ink",mesh:"Silver",axis:"Slate"},Zo={trace:["Highlighted orbit","orbit","purple",1.25,100],orbits:["Other orbits","wave","nbBlue",.75,100],field:["Vector field","vector","custom",1,100],start:["Initial points","target","nbBlue",3,95],tracker:["Playback marker","play","purple",5.5,100],ne:["Nash equilibria","marker","nbRed",3.5,100],rest:["Rest points","marker","custom",3,100],response:["Preference arrows","vector","black",14,100],weight:["Payoff differences","matrix","black",13,100],border:["Bounding box","box","black",1.25,100],grid:["Gridlines","axes","mesh",.75,100],payoffLabels:["Payoff labels","braces","black",12,100]},kl=()=>Object.fromEntries(Object.entries(Zo).map(([e,n])=>[e,{show:!["start","field"].includes(e),ink:n[2],custom:E1[e]??"#cf5180",size:n[3],alpha:n[4],dash:"solid",scheme:"Flat",marker:e==="rest"?"ring":"disc",...e==="trace"?{initial:!0}:{}}])),Oo={column:["Square",150,150],full:["Landscape",216,150],custom:["Custom",0,0]},xl={plain:"Plain",gaps:"Crossing gaps",shade:"Depth shading"},va=e=>({...e==="cube"?{theta:75.736,phi:58.522}:{theta:75,phi:30},roll:0,scale:1}),Ss=1,Io="hybrid-preview-1",wa="matching-pennies-rk4-1",_l="square-replicator-rk4-1",ka="outside-option-rk4-1",Ml="prism-replicator-rk4-1",zl="cube-replicator-rk4-1",Sl="simplex-replicator-rk4-1",xa="regularized-replicator-rk4-1",_a="imitative-logit-rk4-1",Ma="logit-rk4-1",Ds="smith-rk4-1",qs="bnn-rk4-1",Us="projection-rk4-1",Gs="best-response-events-1",Ps="maynard-smith-rk4-1",za="ftrl-entropy-1",Sa="mirror-prox-entropy-1",Bs="projected-gradient-1",Pl=[Io,wa,_l,ka,Ml,zl,Sl,xa,_a,Ma,Ds,qs,Us,Gs,Ps,za,Sa,Bs],Ce=(e,n)=>Q0().min(e).max(n),tt=(e,n)=>Fi().min(e).max(n),kn=t1(),pr=pl().max(80).refine(e=>!/[\p{Cc}\p{Cs}]/u.test(e),"Expected single-line text"),Ar=e=>cn(Object.keys(e)),$1=Ce(-999,999),Rt=e=>Cr($1).length(e),Ol=pr.refine(e=>e.trim().length>0,"Missing game name"),os={preset:Ar(ot).optional(),name:Ol},jr=Mn(2),yi=Mn(3),go=u1("kind",[_n({...os,kind:Mn("square"),dimensions:Zt([jr,jr]),coordinates:Mn("bottom,right"),payoffs:Zt([Rt(4),Rt(4)])}),_n({...os,kind:Mn("prism"),dimensions:Zt([yi,jr]),coordinates:Mn("top,middle,right"),payoffs:Zt([Rt(6),Rt(6)])}),_n({...os,kind:Mn("cube"),dimensions:Zt([jr,jr,jr]),coordinates:Mn("bottom,right,back"),payoffs:Zt([Rt(8),Rt(8),Rt(8)]),adjT:Ce(-100,100).optional()}),_n({...os,kind:Mn("simplex"),dimensions:Zt([yi,yi]),coordinates:Mn("top,middle,bottom"),payoffs:Zt([Rt(9)])})]).superRefine((e,n)=>{e.preset&&ot[e.preset].shape!==e.kind&&n.addIssue({code:"custom",path:["preset"],message:"Preset does not match the game kind"}),e.kind==="cube"&&e.preset==="adjacent"!=(e.adjT!==void 0)&&n.addIssue({code:"custom",path:["adjT"],message:"Parameter t is specific to Adjacent Matching Pennies"})});function Li(e){const{name:n,shape:t,a:r}=ot[e];return Il(t,{preset:e,name:n,payoffs:r})}function j1(e,n){const[t,r]={square:[2,4],prism:[2,6],cube:[3,8],simplex:[1,9]}[e];return Il(e,{name:n,payoffs:Array.from({length:t},()=>Array(r).fill(0))})}function Il(e,n){switch(e){case"square":return go.parse({...n,kind:e,dimensions:[2,2],coordinates:"bottom,right"});case"prism":return go.parse({...n,kind:e,dimensions:[3,2],coordinates:"top,middle,right"});case"cube":return go.parse({...n,kind:e,dimensions:[2,2,2],coordinates:"bottom,right,back",...n.preset==="adjacent"?{adjT:6}:{}});case"simplex":return go.parse({...n,kind:e,dimensions:[3,3],coordinates:"top,middle,bottom"})}}function Br(e){return!!e.preset&&JSON.stringify(e.payoffs)!==JSON.stringify(ot[e.preset].a)}function T1(e){return e.method==="flow"&&(e.flow==="rep"||e.flow==="entropy"&&e.lambda===0)}function Pa(e,n){return n.method==="steps"&&n.rule==="ftrl"?za:n.method==="steps"&&n.rule==="prox"?Sa:n.method==="steps"&&n.rule==="pg"?Bs:n.method==="flow"&&n.flow==="may"?e.payoffs.every(t=>t.every(r=>r>0))?Ps:Io:n.method==="flow"&&n.flow==="bnn"?qs:n.method==="flow"&&n.flow==="smith"?Ds:n.method==="flow"&&n.flow==="projection"?Us:n.method==="flow"&&n.flow==="br"?Gs:n.method==="flow"&&n.flow==="logit"?Ma:n.method==="flow"&&n.flow==="imit"?_a:n.method==="flow"&&n.flow==="entropy"&&n.lambda>0?xa:T1(n)?e.kind==="simplex"?Sl:e.kind==="cube"?zl:e.kind==="prism"?JSON.stringify(e.payoffs)===JSON.stringify(ot.outside.a)?ka:Ml:e.preset==="pennies"&&!Br(e)?wa:_l:Io}const Xc=tt(1,9999),Qc=Cr(Ce(0,1)).min(2).max(3),Ut=_n({show:kn,ink:Ar(Ri),custom:pl().regex(/^#[0-9a-f]{6}$/i),alpha:tt(0,100),size:Ce(.25,5),dash:cn(["solid","dashed","dotted"]),marker:cn(["ring","disc","diamond","square"]),scheme:cn(["Flat","Ocean","Solar"])}),ss=Ut.extend({size:Ce(1,13)}),eu=Ut.extend({size:Ce(9,20)}),A1=_n({trace:Ut.extend({initial:kn}),orbits:Ut,field:Ut,start:ss,tracker:ss,ne:ss,rest:ss,response:Ut.extend({size:Ce(5,26)}),weight:eu,border:Ut,grid:Ut,payoffLabels:eu}),Nl=1e3,ht=128,El={dynamics:_n({method:cn(["flow","steps"]),flow:Ar(ya),expr:Cr(pr).min(2).max(3),lambda:Ce(0,100),temp:Ce(.01,100),horizon:Ce(.1,100),resolution:tt(50,Nl),rule:Ar(zs),step:Ce(1e-4,2),iterations:tt(1,1e3),noise:Ce(0,10),randomSeed:Xc}),initial:_n({p:Qc,group:cn(["single","sample","grid","interior","random","custom"]),dx:Ce(.025,1),dy:Ce(.025,1),dz:Ce(.025,1),ix:Ce(.025,.49),iy:Ce(.025,.49),number:tt(1,ht),seed:Xc,starts:Cr(Qc).max(ht)}),analysis:_n({orbits:kn,rest:kn,eqIndex:tt(0,100),precision:tt(2,6)}),view:_n({view:cn(["phase","history"]),theta:Ce(0,360),phi:Ce(0,360),roll:Ce(0,360).optional(),scale:Ce(.6,1.4),signpost:kn,depthCue:Ar(xl)}),playback:_n({time:Ce(0,1e3),speed:Mn([.25,.5,1,2,4,8]),loop:kn,live:kn}),layout:_n({preview:kn,format:Ar(Oo),width:Ce(30,500),height:Ce(30,500),locked:kn,padding:tt(0,18),background:cn(["Paper","Ivory","Transparent"]),mono:kn,caption:kn}),text:_n({points:Ce(8,20),labels:kn,axisLabels:kn.optional(),ticks:kn,heading:pr,axes:Cr(pr).min(2).max(3),xtick:Ce(.05,1),ytick:Ce(.05,1),timeAxis:pr,probAxis:pr}),arrows:_n({heads:tt(0,6),tip:Ce(3,18),position:Ce(.05,.95),stagger:kn,density:tt(5,23),length:Ce(4,32),normalize:kn,vectorTip:Ce(2,18),origin:cn(["grid","seeds"])}),output:_n({outputLayout:cn(["view","paper"]),imageType:cn(["PNG","SVG"]),multiplier:Mn([1,2,4]),file:pr,filetype:cn(["PDF","SVG","PNG"]),dpi:Mn([150,300,600,1200]),embed:kn,fps:Mn([24,30,60]),seconds:tt(1,120),movie:cn(["H.264","ProRes 422"]),trail:cn(["Full orbit","Reveal over time"])})},F1=_n({format:Mn("GameSeer"),version:Mn(Ss),engine:cn(Pl),game:go,...El,layers:A1}).superRefine(({engine:e,game:n,dynamics:t,initial:r,text:o,playback:s},i)=>{const{validPoint:a,coords:c}=yt(n.kind),u=(f,m)=>i.addIssue({code:"custom",path:f,message:m}),l=c().length;t.expr.length!==l&&u(["dynamics","expr"],"Expected "+l+" field components"),o.axes.length!==l&&u(["text","axes"],"Expected "+l+" axis labels");const d="Expected "+l+" probabilities"+(n.kind==="prism"?" with p + q ≤ 1":n.kind==="simplex"?" with p + q + r = 1":"");a(r.p)||u(["initial","p"],d),r.starts.forEach((f,m)=>{a(f)||u(["initial","starts",m],d)}),(r.group==="single"&&r.starts.length||r.group==="random"&&r.starts.length!==r.number||r.group==="sample"&&!r.starts.length)&&u(["initial","starts"],"Point count does not match the generator"),r.group==="interior"&&r.dz>.49&&u(["initial","dz"],"Interior half-step exceeds 0.49"),(t.method==="steps"?!Number.isInteger(s.time)||s.time>t.iterations:s.time>t.horizon)&&u(["playback","time"],"Position outside the trajectory or invalid iteration"),e!==Io&&e!==Pa(n,t)&&u(["engine"],"The selected solver is incompatible with this game and dynamics.")}),nu=(e,n)=>n.map((t,r)=>e==="simplex"||e==="prism"&&r<2?t:me(1-t,14));function Os(e){const n=()=>e.game.kind,{sq:t,prism:r,sym:o,coords:s,validPoint:i,interior:a}=yt(n());if(e.group==="single")return[];if(e.group==="custom")return e.starts;if(e.group==="sample"&&e.game.preset==="pennies"&&!Br(e.game))return[.083,.17,.252,.323,.421,.457,.482].map(d=>[.5-d,.5]);if(e.group==="sample"&&t())return[[.06,.12],[.08,.38],[.06,.74],[.07,.94],[.32,.93],[.62,.92],[.94,.93],[.94,.66],[.9,.26],[.94,.08],[.57,.09],[.27,.1],[.48,.5]].map(d=>nu(n(),d));if(e.group==="sample"&&o()){const d=e.game.preset==="rps"&&!Br(e.game)?[.41,.5,.68,.77,.85,.91,.96]:[.5,.73,.92];return d.flatMap(f=>{const m=[f,(1-f)/2,(1-f)/2];return d.length===3?[m,[m[1],m[0],m[2]],[m[2],m[1],m[0]]]:[m]})}if(["sample","random"].includes(e.group)){const d=ra(e.seed);return Se(e.group==="sample"?8:e.number).map(()=>{const f=s().map(()=>me(.03+.94*d(),4));return(r()||o())&&f[0]+f[1]>1&&(f[0]=me(1-f[0],4),f[1]=me(1-f[1],4)),o()&&(f[2]=me(1-f[0]-f[1],4)||0),nu(n(),f)})}const c=e.group==="interior",u=[],l=d=>{if(o()&&d.length===2&&(d=[...d,me(1-d[0]-d[1],6)||0]),d.length===s().length){i(d)&&(!c||a(d))&&u.push(d);return}const f=d.length,m=c?[e.ix,e.iy,e.dz][f]:[e.dx,e.dy,e.dz][f];for(let p=c?m:0;p<=1-(c?m:0)+1e-7&&u.length<ht;p+=c?m*2:m)l([...d,me(p,5)])};return l([]),u}function $l(e){return{...va(e),signpost:!0,depthCue:"shade",preview:!1,format:"column",width:Oo.column[1],height:Oo.column[2],locked:!1,padding:0,background:"Paper",mono:!1,points:12,labels:!1,axisLabels:!1,ticks:!0,xtick:.2,ytick:.25,caption:!1,styles:kl(),heads:2,tip:11,position:.39,stagger:!0,density:9,length:13,normalize:!0,vectorTip:8,origin:"grid",outputLayout:"paper",imageType:"PNG",multiplier:2,filetype:"SVG",dpi:150}}function Zr(e){return/^Untitled(?: [23](?:x| × )[23].*)?$/i.test(e.trim())?"GameSeer":e.replace(/['’]/g,"").match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)?.map(r=>r[0].toUpperCase()+r.slice(1)).join("")?.slice(0,80).replace(/[\uD800-\uDBFF]$/,"")||"GameSeer"}function jl(){return{...C1("jordan"),time:0}}function C1(e="pennies"){const n=Li(e),t=It[n.kind][2],r={game:n,view:"phase",p:ot[e].p.slice(),method:"flow",flow:"rep",lambda:.15,temp:1,horizon:Zi(e),resolution:400,step:.15,iterations:160,noise:0,randomSeed:25,rule:"ftrl",expr:t.map(()=>""),orbits:!0,rest:!0,eqIndex:60,group:"sample",dx:.2,dy:.2,dz:.4,ix:.1,iy:.1,number:12,seed:21,starts:[],time:.67,speed:4,loop:!0,live:!1,precision:3,...$l(n.kind),heading:"",axes:[...t],timeAxis:"",probAxis:"Probability",file:Zr(n.name),embed:!0,fps:30,seconds:10,movie:"H.264",trail:"Full orbit"};return r.starts=Os(r),r}const Tl=256*1024;function Al(e){if(typeof e!="object"||e===null||!("format"in e)||e.format!=="GameSeer")throw new Error("Expected a GameSeer experiment.");if(!("version"in e))throw new Error("Missing experiment version.");if(e.version!==Ss)throw new Error("Unsupported experiment version. Expected version "+Ss+".");if(!("engine"in e)||!Pl.some(r=>r===e.engine))throw new Error("Unsupported calculation engine.");const n=F1.safeParse(e);if(n.success)return n.data;const t=n.error.issues[0];throw new Error((t.path.join(".")||"Experiment")+" — "+t.message)}function Z1(e){const n=Object.fromEntries(Object.entries(El).map(([t,r])=>[t,Object.fromEntries(Object.keys(r.shape).map(o=>[o,e[o]]))]));return e.axisLabels===e.labels&&delete n.text.axisLabels,e.roll===0&&delete n.view.roll,Al({format:"GameSeer",version:Ss,engine:Pa(e.game,e),game:e.game,...n,layers:e.styles})}function Oa(e){return JSON.stringify(Z1(e),null,2)+`
`}function Di(e){if(new TextEncoder().encode(e).length>Tl)throw new Error("Experiments must be at most 256 KiB.");let n;try{n=JSON.parse(e)}catch{throw new Error("Malformed JSON. Choose a GameSeer experiment file.")}const{game:t,dynamics:r,initial:o,analysis:s,view:i,playback:a,layout:c,text:u,arrows:l,output:d,layers:f}=Al(n);return{game:t,...r,...o,...s,...i,roll:i.roll??0,...a,...c,...u,axisLabels:u.axisLabels??u.labels,...l,...d,styles:f}}const qi=e=>me(e*100,1)+"%",Le=e=>"var(--"+e+")",Fl=(e,n)=>n?e.replace(/^Rest /,"Fixed-point "):e;function Ro(e){const n=u=>e.styles[u].show,t=()=>e.method==="steps",r=()=>t()?e.iterations:e.horizon,o=()=>e.view==="history",s=()=>t()?zs[e.rule]:ya[e.flow];function i(u){if(e.mono)return Le(["grid","field"].includes(u)?"axis":"black");if(u==="lead"){const d=e.styles.trace.scheme;return d==="Flat"?i("trace"):Le(d==="Ocean"?"blue":"gold")}const l=e.styles[u];return l.ink==="custom"?l.custom:Le(l.ink)}function a(){const u=t()?Math.round(e.time):e.time;return be(u/r())}function c(u){if(u.position)return u.position(u.track,e.time);const l=u.track.length-1,d=l*a(),f=Math.floor(d),m=u.track[f],p=u.track[Math.min(f+1,l)];return t()?u.track[Math.round(d)]:m.map((g,y)=>g+(d-f)*(p[y]-g))}return{show:n,discrete:t,end:r,history:o,currentRule:s,ink:i,progressAtTime:a,atTime:c}}function fs(e,n){if(e.data==="Experiment")return Oa(e);const{discrete:t,end:r}=Ro(e),{coords:o}=yt(e.game.kind);if(e.data==="Trajectory"){if(!n.active)return"";const c=n.track,u=[[t()?"iteration":"t",...o()]];return c.forEach((l,d)=>u.push([me(r()*d/(c.length-1),6),...l.map(f=>me(f,7))])),u.map(l=>l.join(",")).join(`
`)}const s=(c,u=!1)=>c.map(l=>({name:Fl(l.name,u),domain:l.formula,...l.equations?.length?{equations:l.equations}:{},...l.area?{region:l.region}:{},points:l.points})),i=e.rest&&!n.diagnostic,a={coordinates:o(),strategyProbabilities:Object.fromEntries(e.game.coordinates.split(",").map((c,u)=>[o()[u],c])),nash:n.ne,nashComponents:s(n.sets),restPoints:i?n.rest:null,restComponents:i?s(n.restSets,t()):null,...i?{restKind:t()?"deterministic fixed points":"rest points"}:{},...e.rest&&n.diagnostic?{restUnavailable:n.diagnostic}:{},...i&&n.restIncomplete!==void 0?{restIncomplete:n.restIncomplete}:{},selected:e.p,initialPoints:n.seeds};return e.data==="Points"?JSON.stringify(a,null,2):JSON.stringify({name:e.game.name,dimensions:e.game.dimensions,payoffs:e.game.payoffs},null,2)}const R1=`{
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
`,L1=`{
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
`,D1=`{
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
`,q1=`{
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
`,U1=`{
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
`,G1=`{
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
`,B1=`{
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
`,Cl=i1({mode:cn(["explore","experiment","figure"]),explore:cn(["Game","Dynamics","Points","Analysis"]),figure:cn(["Layout","Labels","Style","Arrows"]),layer:cn(Object.keys(Zo))}),ps={mode:"explore",explore:"Game",figure:"Layout",layer:"trace"},Zl=new URLSearchParams(location.search).get("portrait")??"",No=new Map([["matching-pennies",R1],["costly-signaling",L1],["jordans-matching-pennies",D1],["good-rps",q1],["outside-option",U1],["harmonic-game",G1],["rock-paper-scissors",B1]]).get(Zl),J1=new URL(".",location.href).pathname,Is="gameseer:"+J1+(No?"portrait:"+Zl+":":""),V1=performance.getEntriesByType("navigation")[0],Rl=V1?.type==="reload";function Ll(e){return No?Rl?sessionStorage.getItem(Is+e):null:localStorage.getItem(Is+e)}function W1(){try{const e=Ll("experiment");if(e)return Di(e)}catch{}if(No)return Di(No)}function K1(){try{const e=Cl.parse(JSON.parse(Ll("preferences")??"null"));return Rl?e:{...e,mode:ps.mode,explore:ps.explore}}catch{return ps}}function Dl(e){try{const n=No?sessionStorage:localStorage;n.setItem(Is+"experiment",Oa(e.method==="steps"?{...e,time:Math.round(e.time)}:e)),n.setItem(Is+"preferences",JSON.stringify(Cl.parse(e)))}catch{}}function ql(e,n,t){const r=URL.createObjectURL(new Blob([e],{type:t})),o=document.createElement("a");o.download=n,o.href=r,o.click(),setTimeout(()=>URL.revokeObjectURL(r),3e4)}async function H1(e){if(e.size>Tl)throw new Error("Experiments must be at most 256 KiB.");const n=await e.arrayBuffer();let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(n)}catch{throw new Error("Choose a UTF-8 JSON file.")}return Di(t)}const kr=Math.PI/180;function Y1(e,n,t=0){const r=e*kr,o=n*kr,s=t*kr,i=Math.sin(r),a=Math.cos(r),c=Math.sin(o),u=Math.cos(o),l=Math.sin(s),d=Math.cos(s),f=[[-c,a*u,i*u],[u,a*c,i*c],[0,-i,a]].map(([b,k,_])=>[d*b-l*k,l*b+d*k,_]),[m,p,g]=f,y=([b,k,_])=>(b-=.5,k-=.5,_-=.5,[m[0]*b+p[0]*k+g[0]*_,m[1]*b+p[1]*k+g[1]*_,m[2]*b+p[2]*k+g[2]*_]),h=f.reduce((b,k,_)=>k[2]>1e-10?b|4>>_:b,0);return{theta:e,phi:n,roll:t,axes:f,project:y,nearest:h}}function X1(e,n,t,r,o){const s=n.length===6,[i,a]=e.project([.5,s?Math.sqrt(3)/6:.5,.5]),c=s?2/Math.sqrt(3):Math.SQRT2,u=b=>Math.abs(b)+c*Math.sqrt(Math.max(0,1-b*b)),l=Math.cos(Math.PI/8)+c*Math.sin(Math.PI/8),d=Math.max(c,u(e.axes[2][0])),f=Math.max(l,u(e.axes[2][1])),m=Math.max(1,Math.min(r/d,o/f)),p=Math.max(1,Math.min(r/c,o/l)),g=t[0]-i*m,y=t[1]-a*m;return{map:b=>{const[k,_,x]=e.project(b);return[g+m*k,y+m*_,x]},size:m,maxSize:p,ox:g,oy:y,cam:e,vertices:n,center:t,width:r,height:o}}const Ui=new WeakMap;function Ul(e,n,t){if(e.length<3)return e;const r=Ui.get(e);if(r?.pixels===t)return r.points;const o=Gf(e,n,.5/t);return Ui.set(e,{pixels:t,points:o}),o}function Q1(e,n,t){const r=e.filter(u=>u.length>2&&Ui.get(u)?.pixels!==t);if(!r.length)return;let o,s;function i(){typeof requestIdleCallback=="function"?o=requestIdleCallback(a):s=window.setTimeout(a,0)}function a(u){const l=performance.now()+4;for(;r.length&&performance.now()<l&&(!u||u.timeRemaining()>1);)Ul(r.pop(),n,t);r.length&&i()}const c=requestAnimationFrame(i);return()=>{cancelAnimationFrame(c),o!==void 0&&cancelIdleCallback(o),s!==void 0&&clearTimeout(s)}}const Gl=e=>(e%360+360)%360;function eg([e,n,t],r){const o=l=>me(Gl(l/kr),12)%360,s=Math.hypot(t[0],t[1]),i=t[0]*Math.sin(r)-t[1]*Math.cos(r)<0?-1:1,a=s<1e-12?r:Math.atan2(i*t[0],-i*t[1]),c=([l,d])=>Math.cos(a)*l+Math.sin(a)*d,u=Math.atan2(-c(e),c(n));return[o(Math.atan2(i*s,t[2])),o(u),o(a)]}function ng({cam:e,size:n},t=1){return Ia(e,1/(.78*n*t*kr))}function Ia(e,n){let t=e.axes,r=[e.theta,e.phi,e.roll],o=0,s=0;return(i,a)=>{const c=i-o,u=a-s,l=Math.hypot(c,u);if(!l)return r;o=i,s=a;const d=c/l,f=u/l,m=l*n*kr,p=Math.cos(m),g=Math.sin(m);return t=t.map(([y,h,b])=>{const k=d*y+f*h,_=(p-1)*k+g*b;return[y+d*_,h+f*_,p*b-g*k]}),r=eg(t,r[2]*kr),r}}function tg(e,n){const[t,r,o]=e.axes.map(s=>s[2]);return n?[[[0,2,4],-o,.12],[[1,3,5],o,.12],[[2,3,5,4],(Math.sqrt(3)*t+r)/2,.095],[[0,1,5,4],-r,.07],[[0,1,3,2],(-Math.sqrt(3)*t+r)/2,.055]]:[[[0,1,3,2],-t,.095],[[4,5,7,6],t,.095],[[0,1,5,4],-r,.055],[[2,3,7,6],r,.055],[[0,2,6,4],-o,.125],[[1,3,7,5],o,.125]]}function vi(e,n,t){const r=e.filter(([o])=>o.includes(n)&&o.includes(t));return r.every(([,o])=>o<-1e-7)?-1:r.every(([,o])=>o>1e-7)?1:0}const Zn=(e,n)=>Math.hypot(e[0]-n[0],e[1]-n[1]);function Bl(e,n,t,r){return e?t===1?e[n]:e[n-1]+t*(e[n]-e[n-1]):(n-1+t)/r}function rg(e,n,t=1,r){const o=[],s=e.length-1;let i=0,a,c=e[0],u=0;for(let l=1;l<=s;l++){const d=e[l-1],f=e[l],m=r?Math.min(t-1,Math.floor(r[l-1]*t)):Math.floor((l-1)*t/s),p=n?Math.max(1,Math.ceil(Math.abs(f[2]-d[2])*n)):1;for(let g=1;g<=p;g++){const y=g===p?f:un(d,f,g/p),h=Bl(r,l,g/p,s),b=n?Math.round((c[2]+y[2])*n/2):0;(!a||b!==a.z||m!==a.tone)&&(a={z:b,tone:m,offset:i,points:[c],times:[u]},o.push(a)),a.points.push(y),a.times.push(h),i+=Zn(c,y),c=y,u=h}}return o}const pn=e=>me(e[0],3)+" "+me(e[1],3);function Ns({points:e,times:n}){let t="M"+pn(e[0]);const r=[t.length];for(let o=1;o<e.length;o++)t+="L"+pn(e[o]),r.push(t.length);return o=>{if(o<=n[0])return"";if(o>=n.at(-1))return t;let s=0,i=n.length-1;for(;i-s>1;){const a=i+s>>1;n[a]<=o?s=a:i=a}return t.slice(0,r[s])+"L"+pn(un(e[s],e[i],(o-n[s])/(n[i]-n[s])))}}function og(e){const n=[],t=[],r=1.25*e;function o(a,c,u=!1,l="solid",d){const f={width:c,reveal:u,dash:l,fractions:d,cuts:[],runs:[],heads:[],length:0};n.push(f);for(let m=1;m<a.length;m++){const p=a[m-1],g=a[m],y=Zn(p,g),h=f.length;f.length+=y,!(y<.002)&&t.push({p,q:g,len:y,path:f,start:h,i:m,count:a.length-1,dx:g[0]-p[0],dy:g[1]-p[1],left:Math.min(p[0],g[0]),right:Math.max(p[0],g[0]),top:Math.min(p[1],g[1]),bottom:Math.max(p[1],g[1])})}return f}function s(a,c){return a.dash==="solid"||(a.dash==="dashed"?c%10<=6:c%5<=1)}function i(){t.sort((a,c)=>a.left-c.left);for(let a=0;a<t.length;a++){const c=t[a];for(let u=a+1;u<t.length;u++){const l=t[u];if(l.left>c.right)break;if(l.top>c.bottom||l.bottom<c.top||c.path===l.path&&Math.abs(c.i-l.i)<2)continue;const d=c.dx*l.dy-l.dx*c.dy;if(Math.abs(d)<1e-6)continue;const f=l.p[0]-c.p[0],m=l.p[1]-c.p[1],p=(f*l.dy-m*l.dx)/d,g=(f*c.dy-m*c.dx)/d;if(p<0||p>1||g<0||g>1)continue;const y=c.start+c.len*p,h=l.start+l.len*g;if(c.path===l.path&&Math.abs(y-h)<16*e)continue;const b=c.p[2]+p*(c.q[2]-c.p[2])-l.p[2]-g*(l.q[2]-l.p[2]);if(Math.abs(b)<.012)continue;const k=b>0?c:l,_=b>0?l:c,x=b>0?h:y;if(!s(k.path,b>0?y:h))continue;const w=Math.abs(d)/(c.len*l.len),v=Math.min(4*e+r,(r+k.path.width*.5)/Math.max(w,.44))+_.path.width*.45,S=k.path.reveal?Bl(k.path.fractions,k.i,b>0?p:g,k.count):0;_.path.cuts.push({lo:x-v,hi:x+v,time:S})}}for(const a of n){a.cuts.sort((u,l)=>u.lo-l.lo);const c=[];for(const u of a.cuts){const l=c.at(-1);l&&l.time===u.time&&l.hi>=u.lo?l.hi=Math.max(l.hi,u.hi):c.push(u)}a.cuts=c}return n}return{add:o,compute:i}}function sg(e,n){if(!n.length)return[e];const{points:t,times:r}=e,o=[];let s=null,i=e.offset,a=0;for(let c=1;c<t.length;c++){const u=t[c-1],l=t[c],d=Zn(u,l),f=i+d;if(!d)continue;let m=i;for(;m<f;){for(;a<n.length&&n[a].hi<=m;)a++;const p=n[a];if(p&&p.lo<=m){s=null,m=Math.min(f,p.hi);continue}const g=Math.min(f,p?p.lo:1/0);if(!s){const h=(m-i)/d;s={offset:m,points:[m===i?u:un(u,l,h)],times:[r[c-1]+h*(r[c]-r[c-1])]},o.push(s)}const y=(g-i)/d;s.points.push(g===f?l:un(u,l,y)),s.times.push(r[c-1]+y*(r[c]-r[c-1])),m=g}i=f}return o}function ig(e,n){for(const t of e.compute()){const{runs:r,cuts:o,heads:s,reveal:i}=t;let a=0;for(let c=0;c<r.length;c++){let u=function(_){const x=y?m.filter(v=>v.time<=_):m,w=i?be(_,l.times[0],l.times.at(-1)):1;if(!(h===x.length&&k===w)){if(k=w,h!==x.length){h=x.length;const v=sg(l,x);if(b=v.map(Ns),p){for(;g.length<b.length;){const S=d.cloneNode(!1);g.at(-1).after(S),g.push(S)}v.forEach((S,z)=>Me(g[z],"stroke-dashoffset",-S.offset))}}p?g.forEach((v,S)=>Me(v,"d",b[S]?.(w)||"")):Me(d,"d",b.map(v=>v(w)).join(""))}};const{run:l,node:d}=r[c],f=r[c+1]?.run.offset??t.length;for(;a<o.length&&o[a].hi<=l.offset;)a++;const m=[];for(let _=a;_<o.length&&o[_].lo<f;_++)o[_].hi>l.offset&&m.push(o[_]);if(!m.length&&!i){Me(d,"d",Ns(l)(1));continue}const p=t.dash!=="solid",g=[d],y=m.some(_=>_.time>0);let h=-1,b=[],k;y||i?n.push(u):u(1)}for(const{node:c,pos:u,time:l}of s){const d=o.filter(m=>m.lo-2<u&&u<m.hi+2),f=m=>Me(c,"visibility",m>=l&&!d.some(p=>p.time<=m)?"visible":"hidden");i||d.some(m=>m.time>0)?n.push(f):d.length&&f(1)}}}function Na(e){const n=[{base:""}],t=e.replace(/\$([^$]+)\$/g,"$1"),r=/\\([_^{}$\\])|([_^])(?:\{([^{}]*)\}|([^{}^_\s]))/gu;let o=n[0],s=0;function i(){o={base:""},n.push(o)}function a(c){c&&((o.sub!=null||o.sup!=null)&&i(),o.base+=c)}for(const c of t.matchAll(r)){if(a(t.slice(s,c.index)),c[1])a(c[1]);else{const u=c[2]==="_"?"sub":"sup";o[u]!=null&&i(),o[u]=c[3]??c[4]}s=c.index+c[0].length}return a(t.slice(s)),n}function Gi(e,n){for(const{base:t,sub:r,sup:o}of Na(n))e.append(t),(r||o)&&e.append(K("span","ga-scripts",r?K("sub","",r):null,o?K("sup","",o):null));return e}function ag(e,n,t){const r=Na(n);if(r.length===1&&!r[0].sub&&!r[0].sup)return e.textContent=r[0].base,e.getComputedTextLength();let o=0;const s=(i,a,c)=>i?Ne(e,"tspan",{x:o,y:a*t,"font-size":t*c},i).getComputedTextLength():0;for(const{base:i,sub:a,sup:c}of r)o+=s(i,0,1),o+=Math.max(s(a,.28,.72),s(c,-.42,.72));return o}function tu(e){const n=[0];for(let t=e;t<.99999;t+=e)n.push(me(t,4));return[...n,1]}const ru=new WeakMap;function cg({corners:e,edges:n,kind:t},r,o,s){const i=ru.get(e);if(i&&i.dx===r&&i.dy===o&&i.history===s)return i.grid;const a=tu(s?.25:r),c=tu(o),u=a.slice(1,-1),l=[];if(s||t==="square"){for(const f of u)l.push([[f,0],[f,1]]);for(const f of c.slice(1,-1))l.push([[0,f],[1,f]])}else if(t==="simplex")for(let f=0;f<3;f++){const m=e[f],p=e[(f+1)%3],g=e[(f+2)%3];for(const y of u)l.push([un(p,m,y),un(g,m,y)])}else for(const[f,m,,p]of n){const g=e[f],y=e[m];if(t==="prism"){if(p!==0||g[2]!==0)continue;for(const h of u){const b=un(g,y,h);l.push([[g[0],g[1],h],[y[0],y[1],h]],[b,[b[0],b[1],1]])}}else for(let h=0;h<g.length;h++)if(!(h===p||g[h]!==0))for(const b of u){const k=g.slice(),_=y.slice();k[h]=b,_[h]=b,l.push([k,_])}}const d={tx:a,ty:c,lines:l};return ru.set(e,{dx:r,dy:o,history:s,grid:d}),d}function Jl(e){const n=e.points*96/72,t=96/25.4,r=Math.min(e.width,e.height)*(1-2*e.padding/100),o=Math.max(t,Math.max(210,14*n)/r);return{W:e.width*o,H:e.height*o,font:n,points:e.points*(t/o)}}function ug(e,n,{panel:t,focus:r,rotating:o,movieMode:s,activeEdit:i,editCaption:a}){const{sq:c,prism:u,sym:l,flat:d,coords:f,validPoint:m}=yt(e.game.kind),{show:p,discrete:g,end:y,history:h,currentRule:b,ink:k,progressAtTime:_,atTime:x}=Ro(e);function w(I){return u()?[1-I[0]-.5*I[1],Math.sqrt(3)/2*I[1],I[2]]:I}function v(I){const{project:$}=I;return R=>$(w(R))}function S(I,$,R,Y){const V=e.origin==="grid",H=$?be(Math.floor(R/13),1,e.density):be(Math.round(e.density/4),2,6),ae=Se(H).map(se=>(se+.5)/H);let pe;V?l()?pe=Se(H).flatMap(se=>Se(H-se).map(ge=>[(se+1/3)/H,(ge+1/3)/H,(H-se-ge-2/3)/H])):$?pe=ae.flatMap(se=>ae.map(ge=>[se,ge])):pe=ae.flatMap(se=>ae.flatMap(ge=>ae.map(Ye=>[se,ge,Ye]))).filter(m):pe=[e.p,...n.seeds.filter(se=>se.join(",")!==n.at)];const ie=pe.map(se=>{const ge=n.field(se),Ye=I(se),Fe=I(se.map((xe,ue)=>xe+.01*ge[ue]));return[Ye,Fe,Zn(Ye,Fe)]}),J=Math.max(1e-8,...ie.map(se=>se[2])),X=Y*Math.min(e.length,$&&V?R/H*.81:45);let le="",ke="";for(const[[se,ge],[Ye,Fe],xe]of ie){if(xe<J*1e-5)continue;const ue=X*(e.normalize?1:xe/J),Be=(Ye-se)/xe,_e=(Fe-ge)/xe,we=Math.min(ue*.87,e.vectorTip*Y),fn=V?.48:0,Fn=se+(1-fn)*ue*Be,ce=ge+(1-fn)*ue*_e,de=Fn-we*Be,Oe=ce-we*_e,We=[de+.2*we*Be,Oe+.2*we*_e];le+="M"+pn([se-fn*ue*Be,ge-fn*ue*_e])+"L"+pn(We),ke+="M"+pn(We)+"L"+pn([de+_e*we*.2,Oe-Be*we*.2])+"L"+pn([Fn,ce])+"L"+pn([de-_e*we*.2,Oe+Be*we*.2])+"Z"}return{shafts:le,heads:ke}}const z=$n.querySelector("svg");function O(I,$,R){const Y=!!I&&e.signpost&&t!=="export";if($n.hidden=!Y,!Y)return;const V=$n.parentElement.getBoundingClientRect(),H=V.width<450?4:10,ae=$.left+($.width-E*G)/2-V.left-H,pe=V.bottom-3-$.top-($.height-j*G)/2,ie=ce=>[ae+ce[0]*G,pe-ce[1]*G];let J=V.width<415?82:V.width<530?98:112;for(const[ce,de]of R){const Oe=ie(ce),We=ie(de),Cn=(Oe[1]-Oe[0])/(We[0]-Oe[0]-We[1]+Oe[1]),et=Math.min(Math.max(...Oe),Math.max(...We),Cn>0&&Cn<1?Math.max(...un(Oe,We,Cn)):1/0);J=Math.min(J,et+2)}for(const ce of ze.querySelectorAll("[data-pay-label]")){const de=ce.getBoundingClientRect();J=Math.min(J,Math.max(de.left-V.left-H,V.bottom-de.bottom-3))}const X=Math.max(62,Math.floor(J)),le=X/2,ke=le-(X<80?15:19),se=[e.game.kind,e.theta,e.phi,e.roll,X,H].join(",");if($n.dataset.view===se)return;$n.dataset.view=se,Object.assign($n.style,{width:X+"px",height:X+"px",left:H+"px"}),Me(z,"viewBox","0 0 "+X+" "+X),z.replaceChildren();const ge=I.cam.axes,Ye=w([0,0,0]),Fe=f().map((ce,de)=>{const We=w(Se(3).map(et=>+(de===et))).map((et,$r)=>et-Ye[$r]),Cn=Se(3).map(et=>$t(We.map(($r,ai)=>$r*ge[ai][et])));return{name:ce,v:Cn,color:Le(["x","y","gold"][de])}}).sort((ce,de)=>ce.v[2]-de.v[2]);rn($n,"Rotate "+f().join(", ")+" axes. Drag or use arrow keys. Press Enter for camera settings.");const xe=(ce,de)=>[le+de*ce[0],le+de*ce[1]],ue=(ce,de,Oe,We,Cn=1,et="none")=>Ne(z,"line",{x1:ce[0],y1:ce[1],x2:de[0],y2:de[1],stroke:Oe,"stroke-linecap":"round","stroke-width":We,opacity:Cn,"stroke-dasharray":et}),Be=(ce,de,Oe,We="none")=>Ne(z,"circle",{cx:ce[0],cy:ce[1],r:de,fill:Oe,stroke:We,"stroke-width":1.2}),_e=[le,le],we=Se(49).map(ce=>{const de=2*Math.PI*ce/48;return ge[0].map((Oe,We)=>Oe*Math.cos(de)+ge[1][We]*Math.sin(de))}),fn=we.map(ce=>xe(ce,ke*.92));Ne(z,"polygon",{points:fn.map(pn).join(" "),fill:Le("accent"),"fill-opacity":.06});for(const ce of[!1,!0]){let de="";for(let Oe=1;Oe<fn.length;Oe++)we[Oe][2]+we[Oe-1][2]>0===ce&&(de+="M"+pn(fn[Oe-1])+"L"+pn(fn[Oe]));Ne(z,"path",{d:de,fill:"none",stroke:Le("axis"),"stroke-width":ce?1.1:.85,opacity:ce?.48:.23})}for(const{v:ce,color:de}of Fe){const Oe=xe(ce,-ke*.91);ue(_e,Oe,de,1.25,.52,"2 3.5"),Zn(Oe,_e)>8&&Be(Oe,2.1,Le("paper"),de)}const Fn=[];for(const{name:ce,v:de,color:Oe}of Fe){const We=Math.hypot(de[0],de[1]),Cn=We>.001?[de[0]/We,de[1]/We]:[.74,.68],et=xe(de,ke),$r=Math.min(8,ke*We*.62);ke*We>=7?(ue(_e,xe(Cn,ke*We-$r*.65),Oe,X<80?1.65:2),Ne(z,"path",{d:"M0 0L-8 -3L-6 0L-8 3Z",fill:Oe,transform:"translate("+pn(et)+") rotate("+Math.atan2(Cn[1],Cn[0])*180/Math.PI+") scale("+$r/8+")"})):Be(_e,5.6,Le("paper"),Oe);const ai=Math.max(14,ke*We+(X<80?8:10));let uc=[],lc=1/0;for(const fc of[0,.45,-.45,.85,-.85,1.3,-1.3]){const pc=Math.atan2(Cn[1],Cn[0])+fc,ci=xe([Math.cos(pc),Math.sin(pc)],ai),dc=Math.abs(fc)+10*Fn.filter(Yo=>Zn(ci,Yo.p)<14).length+4*Fe.filter(Yo=>Yo.name!==ce&&Zn(ci,xe(Yo.v,ke))<10).length;dc<lc&&(uc=ci,lc=dc)}Fn.push({name:ce,color:Oe,p:uc})}Be(_e,3.3,Le("ink"),Le("paper"));for(const{p:ce,name:de,color:Oe}of Fn)Ne(z,"text",{x:ce[0],y:ce[1]+.5,fill:Oe,"font-size":X<80?13:16,"font-weight":600,"font-style":"italic","font-family":Le("serif"),"text-anchor":"middle","dominant-baseline":"central"},de)}const P=ze.getBoundingClientRect(),N=on(".gs-main").classList.contains("ga-paper-grid")?Jl(e):null,E=N?.W??P.width,j=N?.H??P.height;if(E<40||j<40||!P.width||!P.height)return null;ze.replaceChildren(),Me(ze,"viewBox","0 0 "+E+" "+j),N?Me(ze,"text-rendering","geometricPrecision"):ze.removeAttribute("text-rendering"),rn(ze,e.game.name+" · "+b()+" · "+(h()?"Strategy history":It[e.game.kind][1]+" phase portrait"));const T=h()||d();T&&($n.hidden=!0);const Z=N?Math.min(j,E)*e.padding/100:8,F=!N&&(E<398||j<338),A=F?.92:1,C=N?.font??be(e.points*1.1*A,11,F?14:20),q=Le("serif"),G=Math.min(P.width/E,P.height/j),Q=e.labels,te=Q?e.heading.trim():"",fe=e.caption?e.game.name+" · "+b():"",je=t!=="export"&&!r;i?cs.querySelectorAll("button").forEach(I=>I.remove()):cs.replaceChildren();const qe=Q?Math.max(25,C*2.15):Math.max(0,C+4-Z),ft=N&&Q?Math.max(Z,C*.7):Z,Ge=ft+qe+3,Sn=Z+6;function Ft(I,$,R,Y,V,H,ae,pe=!1,ie={}){if(i?.dataset.plotKey===R)return;const J=String(R.startsWith("axes.")?e.axes[Number(R.slice(5))]:e[R]).trim(),X=!J&&R==="heading";if(X&&!je)return;const le=J||V;let ke=0;if(!X){const ge=ie.italic??(!h()&&R.startsWith("axes.")),Ye=kt(0,0,"",H,ie.fill||Le("ink"),"start",{"data-label":R,opacity:ie.opacity??1,"font-weight":R==="heading"?600:ie.weight||400,"font-style":ge?"italic":"normal","xml:space":"preserve"}),Fe=ag(Ye,le,H),xe=Math.min(1,Math.max(12,ae)/Math.max(1,Fe));ke=Fe*xe,ie.anchor==="end"&&(I-=ke/2),ie.anchor==="start"&&(I+=ke/2),pe||(I=be(I,ke/2+3,E-ke/2-3)),Me(Ye,"transform","translate("+I+" "+$+")"+(pe?" rotate(-90)":"")+" scale("+xe+" "+Math.max(.82,xe)+") translate("+-Fe/2+" 0)")}if(t==="export")return;I=I*G+(P.width-E*G)/2,$=$*G+(P.height-j*G)/2;const se=De(X?le:"",()=>a(R,Y,se,I,$),"ga-editable"+(X?" ga-placeholder":""),X?"edit":"");rn(se,"Edit "+Y.toLowerCase()),se.dataset.plotKey=R,se.onpointerdown=ge=>{i&&ge.preventDefault()},se.style.left=I+"px",se.style.top=$+"px",X||(se.style.width=ke*G+10+"px",se.style.height=H*1.3*G+3+"px"),se.style.transform="translate(-50%,-50%)"+(pe?" rotate(-90deg)":""),cs.append(se)}function kt(I,$,R,Y=C,V=Le("ink"),H="middle",ae={}){return Ne(ze,"text",{x:I,y:$,fill:V,"font-family":q,"font-size":Y,"text-anchor":H,"dominant-baseline":"central",...ae},R)}function no(I,$,R,Y){const V=kt(I,$,fe,Y,Le(te?"quiet":"ink")),H=V.getComputedTextLength();H>R&&(Me(V,"font-size",Math.max(10,Y*R/H)),V.getComputedTextLength()>R&&(Me(V,"textLength",R),Me(V,"lengthAdjust","spacingAndGlyphs")));const ae=Math.min(H,R),pe=be(I,(E-R+ae)/2,(E+R-ae)/2);return Me(V,"x",pe),pe+ae/2}const Ct=l()&&!h(),Pr=(e.axisLabels??Q)&&T&&!Ct,Un=!h()&&p("payoffLabels"),ir=Pr&&e.ticks,Gn=be(e.styles.payoffLabels.size*A,9,F?15:20),Or=F?Math.min(C,11.5):C,to=.7*Gn+Math.max(8,ir?.7*Or:0)+2,D=Un&&c()?to+.4*Gn:0,U=C*1.29,ee=(ir?C*1.56:0)+(Pr?C*1.76:0),W=ir?C*(e.ytick.toString().length>4?3.25:2.6)+12:0;let B=Z+W+(Pr?U*1.33:12),he=E-Z-12,ve=j-Sn-ee-D,Pe=Ge+7+D;if(h()&&(Pe+=C*2.2,he-=8),c()&&!h()){const I=Math.max(24,Math.min(he-B,ve-Pe));B+=(he-B-I)/2,he=B+I,Pe+=(ve-Pe-I)/2,ve=Pe+I}if(Ct){const I=Un?Gn*1.75:8,$=Math.min(E-2*Z-2*(Un?Math.max(30,Gn*2.2):11),(j-Ge-Sn-2*I-14)*2/Math.sqrt(3));B=(E-$)/2,he=B+$,Pe=Ge+(j-Ge-Sn-$*Math.sqrt(3)/2)/2,ve=Pe+$*Math.sqrt(3)/2}const Qe=he-B,en=ve-Pe,Hn=T&&!N?(B+he)/2:E/2,Pn=2*Math.min(Hn,E-Hn)-2*Z-12,Tn=ft+qe/2;if(fe&&!te){const I=Q?Tn:(Z+qe)/2,$=no(Hn,I,Math.max(30,E-2*Z-(Q?64:12)),C);Q&&Ft($+16,I,"heading","Plot title","",C,30)}else Q&&Ft(Hn,Tn-(fe?C*.46:0),"heading","Plot title","Add title",C*1.3,Pn),fe&&no(Hn,ft+qe*.86,Math.max(30,Pn),Math.max(11,C*.91));const yn=I=>[B+I[0]*Qe,ve-I[1]*en];let Te=Ct?I=>yn([I[1]+I[0]/2,I[0]]):yn,xt=()=>0,nn=null;if(!T){const I=Un?Math.max(108,Gn*9.1):38,$=Un?Math.max(78,Gn*4.8):45,R=Y1(e.theta,e.phi,e.roll),Y=[E/2,Ge+(j-Ge-Sn)/2];nn=X1(R,n.corners.map(w),Y,e.scale*(E-2*Z-I),e.scale*(j-Ge-Sn-$)),Te=H=>nn.map(w(H)).slice(0,2);const V=v(R);xt=H=>V(H)[2]}const Ir=(I,$)=>{const R=(ve-$)/en,Y=(I-B)/Qe-R/2;return[R,Y,1-R-Y]},pt=s()?n.line:n.portrait,Yn=[];!h()&&p("orbits")&&n.paths.forEach((I,$)=>{I.length>=2&&(n.at!==I[0].join(",")||!p("trace"))&&Yn.push({path:pt(I),index:$})});const On=nn&&!N&&t!=="export"&&(e.mono||e.styles.orbits.scheme==="Flat")&&Yn.reduce((I,$)=>I+$.path.length,0)>5e3?nn.maxSize*G:0,Xn=o&&On>0,An={W:P.width,H:P.height,zoom:G,left:B,yt:Pe,span:Qe,rise:en,planar:T,preview:Xn,cancelPreparation:!o&&On>0?Q1(Yn.map(I=>I.path),w,On):void 0,project:Te,triangle:Ct,fromTriangle:Ir,cameraFrame:nn},Qs=[],Go=new Set,Ya=[],Qn=!T&&e.depthCue==="gaps"?og(A):null,ar=!T&&e.depthCue==="shade",Nr=T?[]:tg(nn.cam,u()),ro=I=>n.corners[I],oo=T?[]:n.corners.map(I=>nn.map(w(I))),cr=oo.map(I=>I[2]),Xa=T?1:Math.max(...cr),Qa=T?-1:Math.min(...cr),Bo=I=>be(.65+.92*(2*I-Xa-Qa)/(Xa-Qa)),ec=(I,$,R)=>ar?.25+.75*Bo((cr[I]+cr[$])/2):Qn&&R<0?.31:1;function nc(I,$){e.background==="Transparent"?I["stroke-opacity"]*=$:I.stroke="color-mix(in srgb,"+I.stroke+" "+qi($)+","+Le("paper")+")"}const ur=(I,$=e.styles[I].size,R=k(I))=>({fill:"none",stroke:R,"stroke-width":Math.max(.35,$*A),"stroke-opacity":e.styles[I].alpha/100,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":{solid:"none",dotted:"1 4",dashed:"6 4"}[e.styles[I].dash]||"none"});function tc(I,$,R,Y,V){return Ne(ze,"line",{x1:I[0],y1:I[1],x2:$[0],y2:$[1],...ur(R,Y,V)})}function rc(I,$,R,Y,V=k(R),H=ze){const ae=Y*A/5,pe=Math.atan2($[1]-I[1],$[0]-I[0])*180/Math.PI;return Ne(H,"path",{d:"M-4 0 L-5 1 L0 0 L-5 -1 Z",transform:"translate("+pn($)+") rotate("+pe+") scale("+ae+")",fill:V,opacity:e.styles[R].alpha/100})}function lr(I,$,R={},Y=ze,V=1){const H=e.styles[$==="lead"?"start":$],ae=H.size*A*V,pe=k($),ie=Ne(Y,"g",{transform:"translate("+pn(I)+")",opacity:H.alpha/100,...R});Go.size&&["rest","ne","border"].includes($)&&[...Go].some(X=>Zn(I,Te(n.corners[X]))<.01)&&Ya.push(ie);const J={fill:H.marker==="ring"?Le("paper"):pe,stroke:H.marker==="ring"?pe:Le("paper"),"stroke-width":Math.max(1.25,1.55*A)};return["diamond","square"].includes(H.marker)?Ne(ie,"rect",{x:-ae*.74,y:-ae*.74,width:ae*1.48,height:ae*1.48,rx:.7,transform:H.marker==="diamond"?"rotate(45)":"",...J}):Ne(ie,"circle",{r:ae,...J}),ie}const{tx:Cf,ty:Zf,lines:Rf}=cg(n,e.xtick,e.ytick,h());function ei(){if(p("grid"))for(const[I,$]of Rf)tc(Te(I),Te($),"grid")}if(Ct){const I=n.corners.map(Te);Ne(ze,"polygon",{points:I.map($=>$.join(",")).join(" "),fill:"transparent","data-plane":"true"}),ei(),p("border")&&Ne(ze,"polygon",{points:I.map($=>$.join(",")).join(" "),...ur("border")})}else if(T){if(Ne(ze,"rect",{x:B,y:Pe,width:Qe,height:en,fill:"transparent","data-plane":"true"}),ei(),ir){let I=-1/0;for(const $ of Cf){if(Un&&($===0||$===1))continue;const R=B+$*Qe;$>0&&$<1&&(R-I<C*2.65||he-R<C*2.45)||(I=R,kt(R,ve+D+C*1.19,""+me($*(h()?y():1),3),Or,Le("quiet")))}I=1/0;for(const $ of Zf){if(Un&&($===0||$===1))continue;const R=ve-$*en;$<1&&(I-R<C*1.38||R-Pe<C*1.28)||(I=R,kt(B-10,R,""+$,Or,Le("quiet"),"end"))}}if(Pr){const I=ir?C*2.64:C*1.1,$=B-W-U*.48,R=(ve+Pe)/2,Y=h()?e.probAxis:e.axes[1];Ft((B+he)/2,ve+D+I,h()?"timeAxis":"axes.0","X-axis label",h()?g()?"Iteration":"Time":"x",U,Qe);const V=h()||Na(Y||"").map(H=>H.base).join("").length>1;Ft($,R,h()?"probAxis":"axes.1","Y-axis label",h()?"Probability":"y",U,V?en:U*1.7,V)}p("border")&&Ne(ze,"rect",{x:B,y:Pe,width:Qe,height:en,...ur("border")})}else{if(ar)for(const[I,$,R]of Nr)$>=-1e-7||Ne(ze,"polygon",{points:I.map(Y=>pn(oo[Y])).join(" "),fill:Le(e.mono?"black":"axis"),"fill-opacity":R,"data-depth-face":I.join("-")});if(ei(),p("border"))for(const[I,$,R]of n.edges){const Y=vi(Nr,I,$),V=[oo[I],oo[$]],H=ur("border");H["stroke-opacity"]*=ec(I,$,Y);const ae=Ne(ze,"path",{...H,"data-edge":Y});Qn&&H["stroke-opacity"]?Qn.add(V,H["stroke-width"],!1,e.styles.border.dash).runs.push({node:ae,run:{points:V,times:[0,1],offset:0}}):Me(ae,"d","M"+pn(V[0])+"L"+pn(V[1])),Y>0&&(R!==0||!e.rest||!p("rest")||!n.restSets.length)&&(Qs.push(ae),Go.add(I),Go.add($))}}const Jo=!T&&(ar||p("ne")&&n.sets.length||e.rest&&p("rest")&&n.restSets.length),Vo=Jo?Qn?12:ar?32:96:0,ni=Xn&&Jo&&!Qn&&e.styles.orbits.dash==="solid"&&e.styles.orbits.alpha===100&&e.background!=="Transparent"?new Map:null,so=new Map,io=[],Er=Jo?Ne(ze,"g",{"data-scene":"depth"}):null,ti=I=>Jo?(so.has(I)||so.set(I,Ne(null,"g",{"data-depth":I})),so.get(I)):ze,Wo=I=>[...Te(I),xt(I)],ao=I=>ti(Math.round(xt(I)*Vo));function Lf(I,$){let R;io.push(Y=>{const V=Y>=$;V!==R&&(Me(I,"visibility",V?"visible":"hidden"),R=V)})}function Ko(I,$,{color:R=k($),width:Y,arrows:V=!1,fractions:H,index:ae=-1,dash:pe,rear:ie=!1}={}){if(I.length<2)return;const J=$==="orbits"&&s()&&e.trail==="Reveal over time",X=V&&!e.mono&&e.styles[$].scheme!=="Flat",le=e.styles[$].scheme==="Ocean"?["blue","curves","x"]:["gold","coral","plum"],ke=X?Math.min(20,I.length-1):1,se=ue=>{if(!X)return R;const Be=ue/(ke-1||1)*2,_e=Math.min(1,Math.floor(Be));return"color-mix(in srgb,"+Le(le[_e])+" "+qi(1-(Be-_e))+","+Le(le[_e+1])+")"},ge=Qn&&e.styles[$].alpha>0?Qn.add(I,ur($,Y)["stroke-width"],J,e.styles[$].dash,H):null,Ye=$==="orbits"?ni:null;for(const ue of rg(I,Vo,ke,H)){const Be=Ye?.get(ue.z);if(Be){Be.d+=Ns(ue)(1);continue}const _e=ur($,Y,se(ue.tone));if(ar&&V){const ce=Bo(ue.z/Vo);_e["stroke-width"]*=.76+.41*ce,nc(_e,.25+.75*ce)}else ie&&nc(_e,.58);pe&&(_e["stroke-dasharray"]=pe),_e["stroke-dasharray"]!=="none"&&Object.assign(_e,{"stroke-dashoffset":-ue.offset});const we=Ne(ti(ue.z),"path",{..._e,"data-curve":$});if(ge){ge.runs.push({run:ue,node:we});continue}const fn=Ns(ue);if(!J){Ye?Ye.set(ue.z,{node:we,d:fn(1)}):Me(we,"d",fn(1));continue}let Fn;io.push(ce=>{const de=be(ce,ue.times[0],ue.times.at(-1));de!==Fn&&(Me(we,"d",fn(de)),Fn=de)})}if(!V||!e.heads)return;const Fe=[0];for(let ue=1;ue<I.length;ue++)Fe.push(Fe[ue-1]+Zn(I[ue],I[ue-1]));const xe=Fe.at(-1);if(!(xe<15))for(let ue=0;ue<e.heads;ue++){const Be=e.stagger&&ae>=0?ae*.381966%1:0,_e=xe*(ue+(e.position+Be)%1)/e.heads,we=Fe.findIndex(de=>de>=_e);if(we<=0)continue;const fn=Xn&&$==="orbits",Fn=fn?un(I[we-1],I[we],(_e-Fe[we-1])/(Fe[we]-Fe[we-1])):I[we],ce=rc(I[we-1],Fn,$,e.tip*($==="trace"?1.3:1),se(Math.floor((H?.[we-1]??(we-1)/(I.length-1))*ke)),ti(Math.round(Fn[2]*Vo)));ar&&Me(ce,"opacity",e.styles[$].alpha/100*(.25+.75*Bo(Fn[2]))),ge?ge.heads.push({node:ce,pos:fn?_e:Fe[we],time:J?H?.[we]??we/(I.length-1):0}):J&&Lf(ce,H?.[we]??we/(I.length-1))}}if(h()){const I=n.line(n.track),$=n.fractions?.(I),R=f().map((J,X)=>e.axes[X]||J),Y=u()?[1,3,2]:[1,2,3],V=J=>Le(e.mono?"ink":"player"+Y[J]),H=Math.min(77,(E-2*Z)/R.length);R.forEach((J,X)=>{const le=E/2+H*(X-(R.length-1)/2),ke=tc([le-21,Ge+9],[le-8,Ge+9],"trace",2,V(X)),se=e.mono?["none","5 3","1 4"][X]:null;if(se&&Me(ke,"stroke-dasharray",se),Ft(le-2,Ge+9,"axes."+X,f()[X]+" variable label",J,C*1.15,H-26,!1,{italic:!0,anchor:"start",fill:V(X)}),n.active&&p("trace")){const ge=I.map((Ye,Fe)=>yn([$?.[Fe]??Fe/(I.length-1),Ye[X]]));Ko(ge,"trace",{color:V(X),dash:se})}});const ae=Ne(ze,"g",{visibility:n.active&&p("tracker")?"visible":"hidden"});Ne(ae,"line",{x1:0,x2:0,y1:Pe,y2:ve,stroke:"#aaaaaa","stroke-dasharray":"4 4"});const pe=R.map((J,X)=>Ne(ae,"circle",{cx:0,r:e.styles.tracker.size*A,fill:V(X),stroke:Le("paper"),"stroke-width":1.5}));return{...An,playMarker:()=>{const J=_();io.forEach(X=>X(J)),Me(ae,"transform","translate("+(B+Qe*J)+" 0)"),x(n).forEach((X,le)=>Me(pe[le],"cy",ve-X*en))}}}if(p("field")&&!n.diagnostic){const{shafts:I,heads:$}=S(Te,T,Qe,A);Ne(ze,"path",{"data-field":"shafts",d:I,...ur("field")}),Ne(ze,"path",{"data-field":"heads",d:$,fill:k("field"),opacity:e.styles.field.alpha/100}),Er&&ze.append(Er)}for(const{path:I,index:$}of Yn){const R=Xn?Ul(I,w,On):I;Ko(R.map(Wo),"orbits",{arrows:!0,index:$,fractions:n.fractions?.(R)})}if(ni)for(const{node:I,d:$}of ni.values())Me(I,"d",$);if(p("trace")&&n.track.length>=2){const I=pt(n.track);Ko(I.map(Wo),"trace",{arrows:!0,fractions:n.fractions?.(I)})}const ri=[];function Df(I,$,R,Y){const V=I-E/2,H=$-Ge-(j-Ge-Sn)/2,ae=V<0?-1:1,pe=H<0?-1:1,ie=Math.abs(V)>Math.abs(H)*1.3,J=ae*(R/2+7),X=pe*(Y/2+7),le=pe*(Y+1),ke=ie?[[J,0],[J,le],[J,-le],[0,X]]:[[0,X],[0,X+le],[J,0],[J,le]];ke.push([0,-X],[-J,0],[-J,le],[J,-le],[-J,-le]);let se=[],ge=1/0;for(const[Ye,Fe]of ke){const xe=be(I+Ye,R/2+3,E-R/2-3),ue=be($+Fe,Ge+Y/2,j-Y/2-3);let Be=Math.hypot(xe-I-Ye,ue-$-Fe);for(const _e of ri){const we=(R+_e.w)/2-Math.abs(xe-_e.x),fn=(Y+_e.h)/2-Math.abs(ue-_e.y);we>.01&&fn>.01&&(Be+=100+we*fn)}if(oo.some(([_e,we])=>Math.abs(xe-_e)<R/2+6&&Math.abs(ue-we)<Y/2+6)&&(Be+=80),Be<ge&&(se=[xe,ue],ge=Be),ge===0)break}return se}function oc(I,$,R,Y,V,H,ae,pe=.88){const ie=kt(I,$,R,Y,H,"middle",{"font-family":Bf+", Gentium, serif","font-weight":mc[V].weight,"font-kerning":"none",[mc[V].attribute]:"",opacity:e.styles[V].alpha/100});let J=ie.getBBox();if(J.width>E*.37&&(Me(ie,"font-size",Math.max(9,Y*(E*.37)/J.width)),J=ie.getBBox()),V==="payoffLabels"&&!T){const[le,ke]=Df(I,$,J.width+7,J.height+4);Me(ie,"x",le),Me(ie,"y",ke),J=ie.getBBox()}else(J.x<5||J.x+J.width>E-5)&&(Me(ie,"x",be(I,J.width/2+5,E-J.width/2-5)),J=ie.getBBox());const X=Ne(null,"rect",{x:J.x-3.5,y:J.y-1,width:J.width+7,height:J.height+2,rx:3,fill:ae,opacity:pe*e.styles[V].alpha/100});ze.insertBefore(X,ie),ri.push({x:J.x+J.width/2,y:J.y+J.height/2,w:J.width+7,h:J.height+4})}const qf=I=>n.at===I.join(",");p("start")&&n.seeds.forEach(I=>{(!qf(I)||!p("trace"))&&lr(Te(I),"start",{},ao(I))}),p("border")&&n.corners.forEach((I,$)=>{const Y=Qn&&Nr.every(([V,H])=>!V.includes($)||H<-1e-7)?.31:ar?.24+.76*Bo(cr[$]):1;lr(Te(I),"border",{"data-corner":$,opacity:Y*e.styles.border.alpha/100},ao(I),2.2)});const oi=.9,Ho=new Map;if(p("ne")){for(const I of n.sets)if(!I.area)for(const $ of[I.points[0],I.points.at(-1)])Ho.set($.join(","),$)}function sc(I,$){for(const R of I){if($==="rest"&&p("ne")&&n.sets.includes(R))continue;if(R.area){if(R.region==="ruled"){const ie=R.points.map(Te),J=Se(ie.length/2-1).map(X=>{const le=ie[X],ke=ie[X+1],se=ie.at(-X-2),ge=ie.at(-X-1);return"M"+((ke[0]-le[0])*(ge[1]-le[1])<(ke[1]-le[1])*(ge[0]-le[0])?[le,ge,se,ke]:[le,ke,se,ge]).join("L")+"Z"});Ne(ze,"path",{d:J.join(""),fill:k($),opacity:.154*e.styles[$].alpha/100,"pointer-events":"none","data-region":$}),Ne(ze,"polygon",{points:ie.join(" "),fill:"none",stroke:k($),"stroke-width":1.5,opacity:.7*e.styles[$].alpha/100,"pointer-events":"none"});continue}const pe=R.region==="prism"||R.region==="cube"?Nr.map(([ie])=>ie.map(ro)):[R.points];for(const ie of pe)Ne(ze,"polygon",{points:ie.map(J=>Te(J).join(",")).join(" "),fill:k($),...R.region==="polygon"?{stroke:k($),"stroke-width":1.5,"fill-opacity":.22}:{},opacity:(R.region==="polygon"?.7:.08)*e.styles[$].alpha/100,"pointer-events":"none","data-region":$});continue}const Y=Math.max(2,e.styles[$].size*.69),V=(!T&&R.points.length===2?Se(97).map(pe=>R.at(pe/96)):R.points).map(Wo),H=(e.styles.ne.size*oi*1.05+Y/2)*A+1;for(const pe of Ho.values()){if(pe!==R.points[0]&&pe!==R.points.at(-1)&&!R.contains?.(pe))continue;const ie=Wo(pe);for(let J=1;J<V.length;J++){const X=V[J-1],le=V[J];ac(ie,X,le)>H||(X[2]=Math.min(X[2],ie[2]),le[2]=Math.min(le[2],ie[2]))}}const ae=Qn&&R.edge&&vi(Nr,...R.edge)<0;Ko(V,$,{width:Y,rear:ae})}}if(e.rest&&p("rest")&&(sc(n.restSets,"rest"),n.rest.forEach(I=>lr(Te(I),"rest",{},ao(I)))),p("ne")){sc(n.sets,"ne");for(const I of Ho.values())lr(Te(I),"ne",{"data-equilibrium":"endpoint"},ao(I),oi);n.ne.forEach(I=>lr(Te(I),"ne",{},ao(I)))}if(Qn&&ig(Qn,io),Er)for(const I of[...so.keys()].sort(($,R)=>$-R))Er.append(so.get(I));Qs.length&&ze.append(...Qs,...Ya);const si=n.corners.map(I=>Te(I));function ii(I,$){const R=Te(I);si.push(R);const Y=2*($*A+2);ri.push({x:R[0],y:R[1],w:Y,h:Y})}if(p("weight")||Un){if(p("ne")){for(const I of n.ne)ii(I,e.styles.ne.size);for(const I of Ho.values())ii(I,e.styles.ne.size*oi)}p("trace")&&e.styles.trace.initial&&ii(e.p,e.styles.start.size)}const ic=n.edges.map(([I,$])=>[Te(ro(I)),Te(ro($))]);function ac(I,$,R){const Y=[R[0]-$[0],R[1]-$[1]],V=[I[0]-$[0],I[1]-$[1]];return Zn(I,un($,R,be(zt(Y,V)/Math.max(1e-8,zt(Y,Y)))))}if(p("response")||p("weight"))for(const[I,{from:$,to:R,strict:Y,weight:V}]of n.preferences.entries()){const H=Te(ro($)),ae=Te(ro(R)),pe=Zn(H,ae);if(pe<5)continue;const ie=Math.min(e.styles.response.size,pe*.34/A);if(p("response")&&Y){const J=un(H,ae,(p("weight")?.36:.5)+ie*A*.43/pe),X=rc(H,J,"response",ie);if(Me(X,"data-preference",$+"-"+R),!T){const le=vi(Nr,$,R);Me(X,"opacity",e.styles.response.alpha/100*ec($,R,le)),Er&&le<0&&ze.insertBefore(X,Er)}}if(p("weight")){const J=V,X=be(e.styles.weight.size*A,11,20),ke=[p("response")&&Y?.65:.5,.57,.73,.81,.21,.45,.28].map(xe=>un(H,ae,xe)),se=xe=>Math.min(...si.map(ue=>Zn(xe,ue))),ge=ke.filter(xe=>se(xe)>X*(1.15+.46*J.length)),Fe=ge.find(xe=>ic.every(([ue,Be],_e)=>I===_e||ac(xe,ue,Be)>X*.87)&&(!p("response")||!Y||Zn(xe,un(H,ae,.36))>ie*A*.58+X*.55))??ge[0]??ke.reduce((xe,ue)=>se(xe)>=se(ue)?xe:ue);si.push(Fe),oc(Fe[0],Fe[1],J,X,"weight",k("weight"),Le("paper"),.86)}}if(Un){const I=Se(n.corners.length);T||I.sort(($,R)=>cr[R]-cr[$]);for(const $ of I){const R=n.corners[$],[Y,V]=Te(R),H=n.payoffLabels[$],ae=c()?to*(R[1]?-1:1):Ct?to*($?1:-1):0;oc(Y,T?be(V+ae,Gn,j-Gn):V,H,Gn,"payoffLabels",k("payoffLabels"),Le("paper"),.84)}}const cc=Te(e.p);T||O(nn,P,ic),p("trace")&&e.styles.trace.initial&&n.active&&lr(cc,"lead",{"data-dot":!0,"data-start":"highlight"});let co=null;if(p("tracker")&&n.active&&p("trace")){co=lr(cc,"tracker",{"data-dot":!0});const I=Ne(null,"circle",{r:e.styles.tracker.size*A*2.1,fill:k("tracker"),opacity:.15});co.prepend(I)}return{...An,playMarker:()=>{const I=_();io.forEach($=>$(I)),co&&(Me(co,"visibility",I===0?"hidden":"visible"),Me(co,"transform","translate("+pn(Te(x(n)))+")"))}}}function Eo(e){const n=e.map(s=>{const[i,a="0"]=String(s).split("e"),[c,u=""]=i.split(".");return{mantissa:BigInt(c+u),power:Number(a)-u.length}}),t=Math.min(...n.map(s=>s.power));return{scaled:n.map(({mantissa:s,power:i})=>s*10n**BigInt(i-t)),exponent:t,value:s=>t?+(s+"e"+t):Number(s)}}function eo(e){return Eo(e).scaled}function $o(e,n){if(Number.isFinite(Number(e))&&Number.isFinite(Number(n)))return Number(e)/Number(n);const t=e.toString(),r=n.toString(),o=s=>+(s[0]+"."+s.slice(1,18));return+(String(o(t)/o(r))+"e"+(t.length-r.length))}function zn(e,n,t){return e===0||n===t?n:e===1?t:e===n/(n-t)?0:(1-e)*n+e*t}function jo(e,n,t){if(e===0)return zn(n,t[2],t[1]);if(n===0)return zn(e,t[2],t[0]);if(e+n===1)return zn(e,t[1],t[0]);const r=e*t[0],o=n*t[1],s=Math.max(0,1-(e+n))*t[2],i=r+o+s;if(Math.min(r,o,s)>=0||Math.max(r,o,s)<=0)return i;const a=Math.abs(r)+Math.abs(o)+Math.abs(t[2]);return Math.abs(i)<=8*Number.EPSILON*a?0:i}const wi=[0,1,2];function lg([e,n]){const t=Eo(e),r=Eo(n),o=t.exponent>=-15&&t.scaled.every(l=>Math.abs(Number(l))<=Number.MAX_SAFE_INTEGER/4)?10**-t.exponent:1,s=l=>wi.map(d=>wi.map(f=>{const m=t.scaled[2*d+l]-t.scaled[2*f+l];return o===1?t.value(m):Number(m)})),i=s(0),a=s(1),c=wi.map(l=>r.value(r.scaled[2*l+1]-r.scaled[2*l]));return{left:i,right:a,scale:o,g:c,difference:(l,d,f)=>zn(f,i[l][d],a[l][d])/o}}function Js(e,n,t,r){const o=[];function s(u){const l=[],d=[],f=[];for(const m of e(u))f.some(p=>n(p,m))||f.push(m);for(const m of f){if(f.some(h=>h!==m&&n(h,m)))continue;const p=t(m);if(p){l.push(p);continue}const y=o.find(h=>n(h.region,m)&&n(m,h.region))?.group??r(m,u);u&&o.push({region:m,group:y}),d.push(y)}return{points:l,sets:d}}const{points:i,sets:a}=s(!0);let c;return{ne:i,sets:a,supportTies:()=>c??=s(!1)}}const ou=[0,1,"both"];function su(e,n,t,r,o){const s=u=>n==="both"?u===0:!o||(n===0?u<=0:u>=0);if(e!=="both")return s(e===0?t:r)?[e,e]:void 0;const i=s(t),a=s(r);if(i&&a)return[0,1];if(t===r)return;const c=t===0?0:r===0?1:t/(t-r);if(i)return[0,c];if(a)return[c,1];if(n==="both"&&t<0!=r<0)return[c,c]}function fg(e,n){return n.every(([t,r],o)=>e[o][0]<=t&&r<=e[o][1])}function pg(e,n,t){const r=[];for(const o of ou)for(const s of ou){const i=su(o,s,e[1],n[1],t),a=su(s,o,e[0],n[0],t);!i||!a||r.push([i,a])}return r}const ki=e=>String(Number(e.toPrecision(8)));function dg(e,n){const[[t,r],[o,s]]=e,i=t!==r&&o!==s,a=e.map(([u,l],d)=>{const f=d?"y":"x";return u===l?f+" = "+ki(u):ki(u)+" ≤ "+f+" ≤ "+ki(l)}).join(", "),c=(u,l=u)=>[t+u*(r-t),o+l*(s-o)];return{name:i?"Whole square":n?"Nash segment":"Rest segment",area:i,region:i?"square":void 0,formula:a,at:c,points:i?[c(0,0),c(1,0),c(1,1),c(0,1)]:[c(0),c(1)],contains:([u,l])=>u>=t&&u<=r&&l>=o&&l<=s}}function mg(e,n){return Js(t=>pg(e,n,t),fg,t=>t.every(([r,o])=>r===o)?t.map(([r])=>r):void 0,dg)}const hg=[0,1,"both"],Bi=[0,1,2],gg=[[1,0],[0,1],[0,0]];function Vl(e,n,t,r,o=7,s=3){const i=[];for(let a=1;a<8;a++){if(a&~o)continue;const c=Bi.filter(f=>a&1<<f),u=c[0];let l=0,d=1;for(const f of Bi){if(f===u||!(o&1<<f))continue;const m=c.includes(f);if(!m&&!r)continue;const p=e[u][f],g=n[u][f];if(p===0&&g===0)continue;if(p<0&&g<0||m&&p>0&&g>0){l=2;break}if(!m&&p>=0&&g>=0)continue;const y=p===0?0:g===0?1:p/(p-g);(m||p<0)&&(l=Math.max(l,y)),(m||g<0)&&(d=Math.min(d,y))}if(!(l>d))for(const f of hg){if(s!==3&&(f==="both"||!(s&1<<f)))continue;const m=f==="both"?l:Math.max(l,f),p=f==="both"?d:Math.min(d,f);if(m>p)continue;const g=h=>f==="both"?h===0:!r||s!==3||(f===1?h>=0:h<=0),y=[];for(const h of c)if(g(t[h])&&y.push({xy:gg[h],support:1<<h,gain:t[h]}),!(s!==3||!r&&f!=="both"))for(const b of c){if(b<=h||!(t[h]<0&&t[b]>0||t[b]<0&&t[h]>0))continue;const k=t[b]/(t[b]-t[h]);y.push({xy:[h===0?k:0,h===1?k:b===1?1-k:0],support:1<<h|1<<b,gain:0})}y.length&&i.push({vertices:y,lo:m,hi:p,mask:a,accepts:g})}}return i}function bg(e,n){return e.lo<=n.lo&&e.hi>=n.hi&&n.vertices.every(t=>(t.support&e.mask)===t.support&&e.accepts(t.gain))}function yg(e,n,t){const{vertices:r,lo:o,hi:s,mask:i,accepts:a}=e,c=r.map(w=>w.xy),u=c.length,l=u===3&&o<s,d=u>=3||u===2&&o<s;if(u>=3&&!l){const w=[0,1].map(S=>c.reduce((z,O)=>z+O[S],0)/u),v=([S,z])=>Math.atan2(z-w[1],S-w[0]);c.sort((S,z)=>v(S)-v(z))}const f=(w,v=w,S=v)=>{let z=c[0];u>1&&(z=un(z,c[1],w)),u>2&&(z=un(z,u===3?c[2]:un(c[3],c[2],w),v));const[O,P]=z,N=u===1?w:l?S:v;return[O,i&4?Math.min(1-O,P):1-O,o+(s-o)*N]},m=c.map(w=>[...w,o]),p=c.map(w=>[...w,s]),g=o===s?m:[...m,...l?p:p.reverse()],y=w=>String(Number(w.toPrecision(8))),h=w=>"("+w.map(y).join(", ")+")",b=y(o)+" ≤ y ≤ "+y(s);let k;l?k="All strategy profiles":u===1?k="(p, q) = "+h(c[0])+", "+b:u===2&&d?k="(p, q) on "+h(c[0])+" – "+h(c[1])+", "+b:u===2?k=h(g[0])+" – "+h(g[1]):(k="y = "+y(o),t&&n.some(w=>w!==0)&&(k+=o?", Right is optimal":", Left is optimal"));const _=Bi.filter(w=>r.some(v=>v.support&1<<w));let x;return _.length===1?x=[2*_[0],2*_[0]+1]:_.length===2&&o===s&&(o===0||o===1)&&(x=[2*_[0]+o,2*_[1]+o]),{name:l?"Whole prism":(t?"Nash":"Rest")+(d?" surface":" segment"),formula:k,at:f,points:g,area:d,region:l?"prism":d?"polygon":void 0,edge:x,contains:([w,v,S])=>o<=S&&S<=s&&w>=0&&v>=0&&w+v<=1&&(w===0||!!(i&1))&&(v===0||!!(i&2))&&(w+v===1||!!(i&4))&&a(jo(w,v,n))}}function vg(e,n,t){return Js(r=>Vl(e,n,t,r),bg,({vertices:r,lo:o,hi:s})=>r.length===1&&o===s?[...r[0].xy,o]:void 0,(r,o)=>yg(r,t,o))}const at={n:0n,d:1n},Vs={n:1n,d:1n},Ln=[at,Vs],Ea={num:[0n,1n],den:[1n,0n]},St=({n:e,d:n})=>({num:[e,0n],den:[n,0n]}),Gt=e=>$o(e.n,e.d),Vn=(e,n)=>Math.sign(Number(e.n*n.d-n.n*e.d)),Lo=(e,[n,t]=Ln)=>Vn(n,e)<=0&&Vn(e,t)<=0;function Wl(e,n){const t=Vn(e[0],n[0])>0?e[0]:n[0],r=Vn(e[1],n[1])<0?e[1]:n[1];if(Vn(t,r)<=0)return[t,r]}const $a=(e,n)=>({n:e.n+n.n,d:e.d+n.d});function Kl(e,n){for(;n;)[e,n]=[n,e%n];return e<0n?-e:e}function Nt(e,n){const t=Kl(e,n)*(n<0n?-1n:1n);return{n:e/t,d:n/t}}function Ji(e,n,t){if(t===0||e===n)return e;if(t===1)return n;const[r,o]=eo([t,1]);return Nt((o-r)*e.n*n.d+r*n.n*e.d,o*e.d*n.d)}const Hl=([e,n,t,r])=>[e,t,n,r],Tt=([e,n],t)=>e*t.d+n*t.n,Rn=([e,n,t,r],o)=>[Tt([e,n],o),Tt([t,r],o)],wg=([e,n])=>n?Nt(-e,n):void 0;function Mt([e,n],t){if(!n)return(t?e===0n:e>=0n)?Ln:void 0;const r=Nt(-e,n);if(!t&&e>=0n&&e+n>=0n)return Ln;if(Lo(r))return t?[r,r]:n>0n?[r,Vs]:[at,r]}function ja(e){const n=Ln.slice();for(const t of e){const r=wg(t);r&&Lo(r)&&!n.some(o=>!Vn(r,o))&&n.push(r)}return n.sort(Vn)}function Vi([e,n,t,r]){if(!t&&!r)return;if(e*r===n*t)return St(t?Nt(-e,t):Nt(-n,r));const o=[e,n,t,r].reduce(Kl)*((t||r)<0n?-1n:1n);return{num:[-e/o,-n/o],den:[t/o,r/o]}}function Nn(e,n){return Nt(Tt(e.num,n),Tt(e.den,n))}function iu(e,n,t,r){const o=4*Number.EPSILON*t,[s,i]=eo([r?t+o:t-o,1]),a=Tt(n.den,e[0])>0n===r?1n:-1n,c=Mt([a*(s*n.den[0]-i*n.num[0]),a*(s*n.den[1]-i*n.num[1])],!1);return c&&Wl(e,c)}const Wi=(e,n)=>!!Tt(e.den,n)&&Lo(Nn(e,n));function Yl({num:[e,n],den:[t,r]}){return[[e,n],[t,r],[t-e,r-n]]}function kg(e,n,t){const r=[0n,0n,0n];function o(s,[i,a],[c,u]){r[0]+=s*i*c,r[1]+=s*(i*u+a*c),r[2]+=s*a*u}return o(e[0],n.den,t.den),o(e[1],n.num,t.den),o(e[2],n.den,t.num),o(e[3],n.num,t.num),r}function au(e){if(!e)return 0n;let n=1n<<BigInt(Math.ceil(e.toString(2).length/2));for(;;){const t=(n+e/n)/2n;if(t>=n)return n;n=t}}function xg([e,n,t],r){if(!t)return n?[Nt(-e,n)]:[];const o=n*n-4n*t*e;if(o<0n)return[];if(!o)return[Nt(-n,2n*t)];let s=au(o),i=1n;if(s*s!==o){const a=u=>u.toString(2).length,c=64+2*Math.max(...r.flat().map(a))+Math.max(a(t),a(n));i<<=BigInt(c),s=au(o*i*i)}return[-s,s].map(a=>Nt(-n*i+a,2n*t*i))}const ds="xyz",Ki=e=>e.d===1n?String(e.n):e.d<=1000n?e.n+"/"+e.d:String(Gt(e));function cu(e,n){function t([r,o],s=!1){if(!o)return String(r);const i=(o===1n?"":o===-1n?"−":String(o))+ds[n];return s&&o!==1n&&!r?"("+i+")":s&&r>0n&&o>0n&&e.num[1]===0n?"("+r+" + "+i+")":r?"("+i+(r<0n?" − ":" + ")+(r<0n?-r:r)+")":i}return!e.num[1]&&!e.den[1]?Ki({n:e.num[0],d:e.den[0]}):t(e.num)+(e.den[0]===1n&&!e.den[1]?"":" / "+t(e.den,!0))}function _g(e,n,t){const o=Se(97).map(s=>Ji(n,t,s/96));for(const s of new Set(e)){if(!s.den[1])continue;const{num:[i,a],den:[c,u]}=s,l={num:[-i,c],den:[a,-u]},d=Nn(s,n),f=Nn(s,t);for(let m=1;m<96;m++)o.push(Nn(l,Ji(d,f,m/96)))}return o.sort(Vn).filter((s,i)=>!i||Vn(s,o[i-1]))}function Mg({axis:e,range:[n,t],lower:r,upper:o},s){const i=o?[r,o]:[r],a=i.some(b=>b.some(k=>k.den[1])),c=!!o,u=(b,k)=>b.map(_=>Gt(Nn(_,k))),l=(b,k=b)=>{const _=Ji(n,t,b),x=u(r,_);return o?x.map((w,v)=>r[v]===o[v]?w:w*(1-k)+Gt(Nn(o[v],_))*k):x},d=[Ki(n)+" ≤ "+ds[e]+" ≤ "+Ki(t)],f=[];for(const[b,k]of r.entries()){if(b===e)continue;const _=o?.[b]??k,x=cu(k,e),w=_===k?ds[b]+" = "+x:x+" ≤ "+ds[b]+" ≤ "+cu(_,e);k.num[1]||k.den[1]||_.num[1]||_.den[1]?f.push(w):d.push(w)}const m=a?_g(i.flat(),n,t):[n,t],p=m.map(b=>u(r,b));o&&p.push(...m.reverse().map(b=>u(o,b)));const g=([b,k,_])=>4*b+2*k+_,y=!c&&p[0].every((b,k)=>k===e||(b===0||b===1)&&p.at(-1)[k]===b),h=o&&r.some((b,k)=>b===o[k]&&b.den[1]);return{name:(s?"Nash":"Rest")+(c?" surface":a?" curve":" segment"),formula:d.join(", "),equations:f,area:c,region:c?h?"ruled":"polygon":void 0,at:l,points:p,edge:y?[g(p[0].map((b,k)=>k===e?0:b)),g(p[0].map((b,k)=>k===e?1:b))]:void 0,contains:b=>{if(b[e]<Gt(n)||b[e]>Gt(t))return!1;let k=[n,t];for(let _=0;_<3;_++){if(!(b[_]>=0&&b[_]<=1))return!1;const x=r[_],w=o?.[_]??x;if(!x.num[1]&&!x.den[1]&&!w.num[1]&&!w.den[1]){if(b[_]<Gt(Nn(x,n))||b[_]>Gt(Nn(w,n)))return!1;continue}if(k=iu(k,x,b[_],!0),k&&(k=iu(k,w,b[_],!1)),!k)return!1}return!0}}}function zg(){const n=[{name:"Whole cube",formula:"All strategy profiles",region:"cube",area:!0,points:Se(8).map(t=>[t>>2,t>>1&1,t&1]),at:(t,r=t,o=r)=>[t,r,o],contains:t=>t.every(r=>r>=0&&r<=1)}];return{ne:[],sets:n,supportTies:()=>({points:[],sets:n})}}const xr=[0,1,2],Es=e=>xr.filter(n=>n!==e),Jr=(e,n,t)=>n<t?e:Hl(e),$s=e=>!e.some(Boolean),Sg=[0n,0n,0n,0n],rt=([e,n])=>!Vn(e,n);function Ws(e){return{axis:0,range:[e[0],e[0]],lower:e.map(St)}}function dr(e,n,t){const r=t.map(St);return r[e]=Ea,{axis:e,range:n,lower:r}}function Hi(e,n,t,r){const o=e.lower.slice(),s=o.slice();return o[n]=t,s[n]=r,{...e,lower:o,upper:s}}function Pg(e,n){const t=n[e.axis];return Lo(t,e.range)?e.lower.every((r,o)=>{const s=Vn(Nn(r,t),n[o]);return e.upper?s<=0&&Vn(n[o],Nn(e.upper[o],t))<=0:!s}):!1}function Og(e,n){const[t,r]=n.range,o=rt(n.range)?[t]:[t,r,$a(t,r)];return(n.upper?[n.lower,n.upper]:[n.lower]).every(i=>o.every(a=>Pg(e,i.map(c=>Nn(c,a)))))}function Ig(e,n){const t=[],r=(o,s)=>n?s.n?e[o]:e[o].map(i=>-i):Sg;for(const o of Ln)for(const s of Ln)for(const i of Ln){const a=[o,s,i];xr.every(c=>{const[u,l]=Es(c);return Tt(Rn(r(c,a[c]),a[u]),a[l])>=0n})&&t.push(Ws(a))}for(const o of xr){const[s,i]=Es(o);for(const a of Ln)for(const c of Ln){if(Tt(Rn(e[o],a),c))continue;const u=Rn(Jr(r(s,a),i,o),c),l=Rn(Jr(r(i,c),s,o),a);if(n&&(!u.some(Boolean)||!l.some(Boolean)))continue;const d=Mt(u,!1),f=Mt(l,!1);if(!d||!f)continue;const m=Wl(d,f);if(m){const p=[at,at,at];p[s]=a,p[i]=c,t.push(dr(o,m,p))}}}for(const o of xr)for(const s of Ln)t.push(...Yi(e,o,s,r(o,s),!1));for(const o of Ng(e))o.lower.some((i,a)=>(!o.upper||i===o.upper[a])&&!i.num[1]&&!i.den[1]&&(i.num[0]===0n||i.num[0]===i.den[0]))||t.push(o);return t}function*Xl(e,n){const t=ja(n.flatMap(Yl)),r=o=>n.every(s=>Wi(s,o));for(const[o,s]of t.entries())r(s)&&(yield Ws(n.map(i=>Nn(i,s)))),o&&r($a(t[o-1],s))&&(yield{axis:e,range:[t[o-1],s],lower:n})}function*Yi(e,n,t,r,o){const[s,i]=Es(n),a=Mt(Rn(Jr(e[i],n,s),t),!0),c=Mt(Rn(Jr(e[s],n,i),t),!0);if(!a||!c)return;const u=[at,at,at];if(u[n]=t,u[s]=a[0],u[i]=c[0],rt(a)&&rt(c)){const h=Tt(Rn(r,u[s]),u[i]);(o?!h:h>=0n)&&(yield Ws(u));return}if(rt(a)||rt(c)){const h=Mt(rt(a)?Rn(r,u[s]):Rn(Hl(r),u[i]),o);h&&(yield dr(rt(a)?i:s,h,u));return}const[l,d,f,m]=r,p=h=>Hi(dr(s,h,u),i,St(at),St(Vs));if($s(r)||!o&&[l,l+d,l+f,l+d+f+m].every(h=>h>=0n)){yield p(Ln);return}const g=Vi(r);if(!g){const h=Mt([l,d],o);if(!h)return;u[s]=h[0],yield rt(h)?dr(i,Ln,u):p(h);return}const y=ja([[l,d],[l+f,d+m]]);if(o){const h=u.map(St);h[s]=Ea,h[i]=g,yield*Xl(s,h)}for(const[h,b]of y.entries()){const k=Rn(r,b);if(o?!k.some(Boolean):h===0||h===y.length-1){const S=Mt(k,o);u[s]=b,S&&(yield dr(i,S,u))}if(!h||o)continue;const _=[y[h-1],b],x=Mt(Rn(r,$a(..._)),!1);if(!x)continue;const w=S=>!S.n||S.n===S.d?St(S):g,v=dr(s,_,u);rt(x)?(v.lower[i]=w(x[0]),yield v):yield Hi(v,i,w(x[0]),w(x[1]))}}function*Ng(e){const n=xr.filter(f=>!$s(e[f]));if(n.length===1){const f=n[0];for(const m of Yi(e,f,at,e[f],!0))yield rt(m.range)?dr(f,Ln,m.lower.map(p=>Nn(p,m.range[0]))):Hi(m,f,St(at),St(Vs));return}const t=xr.find(f=>$s(e[f]))??1,[r,o]=Es(t),s=Jr(e[o],t,r),i=Jr(e[r],t,o),a=([f,m,p,g])=>[[f,m],[p,g]];for(const f of ja([...a(s),...a(i)]))(!Rn(s,f).some(Boolean)||!Rn(i,f).some(Boolean))&&(yield*Yi(e,t,f,e[t],!0));const c=Vi(s),u=Vi(i);if(!c||!u)return;const l=xr.map(f=>f===t?Ea:f===r?c:u),d=kg(e[t],c,u);if(!d.some(Boolean))yield*Xl(t,l);else for(const f of xg(d,l.flatMap(Yl)))Lo(f)&&Wi(c,f)&&Wi(u,f)&&(yield Ws(l.map(m=>Nn(m,f))))}function Eg(e){const n=e.map(([t,r,o,s])=>[t,o-t,r-t,t-r-o+s]);return n.every($s)?zg():Js(t=>Ig(n,t),Og,t=>rt(t.range)?t.lower.map(r=>Gt(Nn(r,t.range[0]))):void 0,Mg)}const Kt=[0,1,2],$g=Kt.map(e=>Kt.map(n=>BigInt(e===n))),bo=([e,n,t])=>e+n+t,Xi=e=>e.map(n=>$o(n,bo(e)));function uu(e,n,t=7){const r=[];for(let o=1;o<8;o++){if(o&~t)continue;const s=d=>!!(o&1<<d),i=Kt.find(s),a=Kt.filter(d=>t&1<<d).map(d=>({row:Kt.map(f=>e[3*i+f]-e[3*d+f]),tie:s(d)})).filter(({row:d,tie:f})=>(n||f)&&d.some(Boolean)),c=d=>d.every((f,m)=>f===0n||f>0n&&s(m))&&a.every(({row:f,tie:m})=>{const p=f[0]*d[0]+f[1]*d[1]+f[2]*d[2];return m?p===0n:p>=0n}),u=[...$g,...a.map(d=>d.row)],l=[];for(const[d,[f,m,p]]of u.entries())for(const[g,y,h]of u.slice(0,d)){let b=[m*h-p*y,p*g-f*h,f*y-m*g];bo(b)!==0n&&(bo(b)<0n&&(b=b.map(k=>-k)),c(b)&&(l.some(k=>b.every((_,x)=>_*bo(k)===k[x]*bo(b)))||l.push(b)))}l.length&&r.push({vertices:l,accepts:c})}return r}function jg({vertices:e},n){const t=e.map(Xi),[r,o,s]=t;if(s)return{name:"Whole simplex",formula:"All population shares",region:"simplex",area:!0,points:t,at:(l,d=l)=>un(un(r,o,l),s,d),contains:l=>l.every(d=>d>=0&&d<=1)&&Math.abs(l[0]+l[1]+l[2]-1)<=1e-14};const i=t.map(l=>"("+l.map(d=>Number(d.toPrecision(8))).join(", ")+")"),a=l=>un(r,o,l),c=r.map((l,d)=>Math.abs(l-o[d])),u=c.indexOf(Math.max(...c));return{name:n?"Nash segment":"Rest segment",formula:i.join(" – "),points:t,at:a,contains:l=>{const d=(l[u]-r[u])/(o[u]-r[u]);return d>=0&&d<=1&&a(d).every((f,m)=>Math.abs(f-l[m])<=1e-14)}}}function Tg(e){const{scaled:n,exponent:t}=Eo(e),r=(s,i,a)=>n[3*s+a]-n[3*i+a],o=s=>t?+(s+"e"+t):Number(s);return{delta:r,restrictedNash:s=>uu(n,!0,s).map(i=>i.vertices.map(Xi)),differences:Kt.map(s=>Kt.map(i=>Kt.map(a=>o(r(s,i,a))))),midpoint:(s,i)=>o(r(i,s,s)+r(i,s,i))/2,...Js(s=>uu(n,s),(s,i)=>i.vertices.every(s.accepts),({vertices:s})=>s.length===1?Xi(s[0]):void 0,jg)}}function Ag({kind:e,payoffs:n}){const t=n.map(z=>z.slice()),{sq:r,prism:o,sym:s,actions:i,vertex:a,slots:c}=yt(e),u=Se(c()).map(i),l=(z,O,P)=>z[2*O]*(1-P)+z[2*O+1]*P;function d(z){const[O,P,N]=z,[E,j]=t;if(s())return[[E[0]*O+E[1]*P+E[2]*N,E[3]*O+E[4]*P+E[5]*N,E[6]*O+E[7]*P+E[8]*N]];if(r())return[[l(E,0,P),l(E,1,P)],[j[0]*(1-O)+j[2]*O,j[1]*(1-O)+j[3]*O]];if(o()){const F=Math.max(0,1-(O+P));return[[l(E,0,N),l(E,1,N),l(E,2,N)],[j[0]*O+j[2]*P+j[4]*F,j[1]*O+j[3]*P+j[5]*F]]}const T=z.map(()=>[0,0]),Z=z.length;for(let F=0;F<2**Z;F++){const A=u[F];for(let C=0;C<Z;C++){let q=t[C][F];for(let G=0;G<Z;G++)C!==G&&(q*=A[G]?z[G]:1-z[G]);T[C][A[C]]+=q}}return T}const f=r()||e==="cube"?Eo(t.flat()):void 0,m=e==="prism"?lg(t):void 0,p=[[],[],[]];function g(z,O,P){if(m)return z?m.g[O>>1]:m.difference(P>>1,O>>1,O%2);const{scaled:N,value:E}=f,j=c()*z,T=N[j+P]-N[j+O];return p[z].push(T),E(T)}const y=e==="simplex"?Tg(t[0]):void 0;function h(){const z=[];for(let O=0;O<c();O++)for(let P=O+1;P<c();P++){if(y){z.push([O,P,y.midpoint(O,P),0]);continue}const N=u[O],E=u[P],j=Se(N.length).filter(T=>N[T]!==E[T]);if(j.length===1){const T=j[0];z.push([O,P,g(T,O,P),T])}}return z}const b=Se(c()).map(a),k=h(),_=z=>String(me(z,3)||Number(z.toPrecision(3))),x=b.map((z,O)=>s()?_(t[0][4*O]):"("+t.map(P=>_(P[O])).join(", ")+")"),w=k.map(([z,O,P])=>({from:P<0?O:z,to:P<0?z:O,strict:P!==0,weight:_(Math.abs(P))})),v=e==="square"||e==="cube"?t.map((z,O)=>k.filter(([,,,P])=>P===O).map(([,,P])=>P)):[],S={matrices:t,payoffs:d,corners:b,edges:k,payoffLabels:x,preferences:w,binaryGains:v};if(e==="square"){const z=v.map(P=>P[0]),O=v.map(P=>P[1]);return{...S,kind:e,low:z,high:O,...mg(z,O)}}if(e==="prism"){const z=m;return{...S,kind:e,gains:z,...vg(z.left,z.right,z.g)}}return e==="cube"?{...S,kind:e,exactGains:()=>p,...Eg(p)}:{...S,kind:e,...y}}const Rr=e=>Math.log(e)-Math.log1p(-e),gr=7200,Ql=(e,n)=>Math.max(...e.map(Math.abs),...n.map(Math.abs));function Ze(e){const n=Math.exp(-Math.abs(e));return e<0?n/(1+n):1/(1+n)}function ef(e,n){return(t,r,o,s=0)=>{const i=e(r,s),a=n(t,s),c=e(r+o*a/2,s+o/2),u=n(t+o*i/2,s+o/2),l=e(r+o*u/2,s+o/2),d=n(t+o*c/2,s+o/2),f=e(r+o*d,s+o),m=n(t+o*l,s+o);return[t+o*(i+2*c+2*l+f)/6,r+o*(a+2*u+2*d+m)/6]}}function Ta(e,n,t,r,o=1/64,s){const[i,a]=s?.mass??[e[0],1-e[0]],c=e.at(-1),u=s?Math.log(i)-Math.log(a):Rr(i),l=(_,x)=>s?s.lift(Ze(_),Ze(-_),x):[Ze(_),x],d=zn(c,t[0],r[0]),f=s&&i===1?zn(a,r[1],t[1]):zn(i,t[1],r[1]),m=i===0||a===0||t[0]===0&&r[0]===0,p=c===0||c===1||t[1]===0&&r[1]===0;if((m||d===0)&&(p||f===0))return()=>e;if(m||p||t[0]===r[0]&&t[1]===r[1]){const _=Rr(c);return x=>{if(x<=0)return e;const w=Math.min(x,n),v=p?c:Ze(_+w*f);return m?s?s.lift(i,a,v):[i,v]:l(u+w*d,v)}}const g=(c===a||i<1&&i===1-c)&&t[0]===-r[1]&&r[0]===-t[1],y=_=>zn(Ze(_),t[0],r[0]),h=_=>g?-y(-_):zn(Ze(_),t[1],r[1]),b=Ql(t,r),k=b>8&&t[0]*r[0]<0&&t[1]*r[1]<0&&t[0]*t[1]<0;return nf(e,n,o,b,[u,g?-u:Rr(c)],y,h,(_,x)=>l(_,Ze(x)),k)}function nf(e,n,t,r,o,s,i,a,c=!1){const u=ef(s,i),l=s(o[1],0),d=i(o[0],0),f=Math.abs(l)>=Math.abs(d)?m=>(m[0]-o[0])*Math.sign(l):m=>(m[1]-o[1])*Math.sign(d);return Ao(e,n,t,r,o,(m,p,g)=>u(m[0],m[1],p,g),(m,p)=>a(m[0],m[1],p),c?f:void 0)}function To(e){return(n,t)=>{const r=(c,u)=>n.map((l,d)=>l+u*c[d]),o=e(n),s=e(r(o,t/2)),i=e(r(s,t/2)),a=e(r(i,t));return n.map((c,u)=>c+t*(o[u]+2*s[u]+2*i[u]+a[u])/6)}}function Ao(e,n,t,r,o,s,i,a){a&&(t=Math.min(t,1/r));const c=a?1e-13:1e-10;function u(l,d,f){const m=s(l,d,f);if(d*r<=(a?1/256:1/32))return m;const p=d/2,g=s(l,p,f),y=s(g,p,f+p);if(m.every((b,k)=>Math.abs(b-y[k])<=c))return y;const h=u(l,p,f);return u(h,p,f+p)}return Aa(e,n,t,o,u,i,a)}function tf(e,n,t){for(;e>t&&n/e<=6400;)e/=2;return e}const rf=Symbol("orbit deadline");let Lr;function Fg(e,n){const t=Lr;try{return Lr=e===1/0?void 0:{deadline:performance.now()+e,checks:0},n()}catch(r){if(r!==rf)throw r}finally{Lr=t}}function nr(){if(Lr&&Lr.checks++%8===0&&performance.now()>=Lr.deadline)throw rf}function Aa(e,n,t,r,o,s,i){const a=Math.floor(n/t),c=[r];let u;for(let d=0;d<a;d++){if(nr(),c.push(o(c[d],t,d*t)),!i||i(c[d])>=0||i(c[d+1])<0)continue;let f=0,m=t;for(let p=0;p<48;p++){const g=(f+m)/2;i(o(c[d],g,d*t))<0?f=g:m=g}u=d*t+m;break}const l=d=>{if(d<=0)return e;nr();let f=Math.min(d,n);u&&f>u&&(f%=u);const m=Math.floor(f/t),p=f-m*t;return s(p?o(c[m],p,m*t):c[m],f)};return l.period=u,l}function Cg([e,n]){let t=1,r=4*Math.sqrt(e*(1-e)*n*(1-n));if(!r||e===.5&&n===.5)return 1/0;for(let o=0;o<16&&t-r>Number.EPSILON;o++)[t,r]=[(t+r)/2,Math.sqrt(t*r)];return 2*Math.PI/t}function Zg(e,n,t,r,o){return lt(e,n,s=>Ta(s,e,t,r),Math.max(18,9*Ql(t,r)),o)}function lt(e,n,t,r=18,o=!1){const s=r*e>gr,i=Math.ceil(Math.min(gr,r*e)/n),a=n*i,c=new WeakMap;function u(f){const m=t(f),p=Array.from({length:n+1},(g,y)=>m(e*(y/n)));return c.set(p,{at:m}),p}function l(f){const m=c.get(f);return!m||i===1?f:m.line??=Array.from({length:a+1},(p,g)=>g%i===0?f[g/i]:m.at(e*(g/a)))}function d(f){const m=c.get(f);if(!m)return f;if(m.lap)return m.lap;if(s&&m.at.period){const p=m.at.period,g=Math.min(gr,Math.ceil(r*p));m.lap=Array.from({length:g+1},(y,h)=>m.at(p*(h/g)))}else{const p=o?Cg(f[0]):1/0,g=l(f);m.lap=p<e?[...g.slice(0,Math.ceil(p*a/e)),m.at(p)]:g}return m.lap}return{drawingLimited:s,drawingLimitedFor(f,m){if(!s||f.every(g=>g===f[0]))return!1;const p=!m&&c.get(f)?.at.period;return p?r*p>gr:r*e>a},sample:u,line:l,portrait:d,position:(f,m)=>c.get(f)?.at(m)??f[0]}}function xi(e,n,t){return zn(n,zn(t,e[0],e[1]),zn(t,e[2],e[3]))}const of=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]];function Ks(e){const n=e.exactGains();return of.filter(t=>{for(const r of[0n,1n,2n])for(const o of[0n,2n]){const s=t.map(a=>a?a>0?r:2n-r:o),i=n.map(([a,c,u,l],d)=>{const[f,m]=s.filter((p,g)=>g!==d);return BigInt(t[d])*((2n-f)*((2n-m)*a+m*c)+f*((2n-m)*u+m*l))});if(i.some((a,c)=>t[c]&&a!==i[t.indexOf(1)]))return!1}return!0})}function Fo(e,n){return e.find(t=>{const r=t.indexOf(1),o=n[r];return n.every((s,i)=>t[i]?t[i]>0?s===o:o===0||o===1||s===0||s===1?s===1-o&&o===1-s:s===1-o||o===1-s:!0)})}function sf(e,n){const t=Fo(e,n);if(!t)return o=>o;const r=t.indexOf(1);return o=>{for(let s=0;s<3;s++)t[s]&&(o[s]=t[s]*o[r]);return o}}function Rg(e){const n=e.binaryGains,[t,r,o]=n,s=Math.max(...n.flat().map(Math.abs)),i=(p,g,y)=>[xi(t,g,y),xi(r,p,y),xi(o,p,g)],a=([p,g,y])=>i(p,g,y);function c(p,g){if(p.every((h,b)=>h===0||h===1||g[b]===0))return!0;if(p.some((h,b)=>h!==0&&h!==1&&Math.abs(g[b])>16*Number.EPSILON*s))return!1;const y=e.supportTies();return y.points.some(h=>h.every((b,k)=>b===p[k]))||y.sets.some(h=>h.contains?.(p))}function u(p){const g=a(p);return c(p,g)?[0,0,0]:p.map((y,h)=>y===0||y===1?0:y*(1-y)*g[h])}function l(p,g,y,h){const[b,k]=[0,1,2].filter(v=>v!==g);function _(v){const S=[v,v,v];S[g]=p[g];const z=a(S);return[z[b],z[k]]}const x=Ta([p[b],p[k]],y,_(0),_(1),h),w=v=>{if(v<=0)return p;const S=p.slice();return[S[b],S[k]]=x(v),S};return w.period=x.period,w}const d=p=>p.map(Ze);let f;function m(p,g,y=1/128){const h=a(p);if(c(p,h))return()=>p;const b=p.findIndex((v,S)=>v===0||v===1||n[S].every(z=>z===0));if(b>=0)return l(p,b,g,y);const k=p.map(Rr);if(n.every(v=>v.every(S=>S===v[0])))return v=>v<=0?p:k.map((S,z)=>Ze(S+Math.min(v,g)*h[z]));const _=sf(f??=Ks(e),p),x=(v,S,z)=>_(i(Ze(v),Ze(S),Ze(z)));function w(v,S){const z=v[0],O=v[1],P=v[2],N=S/2,E=x(z,O,P),j=x(z+N*E[0],O+N*E[1],P+N*E[2]),T=x(z+N*j[0],O+N*j[1],P+N*j[2]),Z=x(z+S*T[0],O+S*T[1],P+S*T[2]),F=[0,0,0];for(let A=0;A<3;A++)F[A]=v[A]+S*(E[A]+2*j[A]+2*T[A]+Z[A])/6;return F}return Ao(p,g,y,s,_(k),w,d)}return{differences:a,field:u,solve:m,speed:s}}function Lg(e,n,t){const{field:r,solve:o,speed:s}=Rg(e);return{field:r,...lt(n,t,i=>o(i,n),Math.max(18,9*s))}}const Fa=[0,1,2],lo=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function af({delta:e},n){const t=eo(n);for(const r of Fa){if(!n[r])continue;const o=(r+1)%3,s=(r+2)%3;if(n[o]&&n[s]&&(e(o,s,r)!==0n||e(o,s,o)*t[o]+e(o,s,s)*t[s]!==0n))continue;const i=n[o]+n[s];if(i)return{i:o,j:s,k:r,mass:i,a:n[o]/i,b:n[s]/i}}}function _i([e,n]){const t=Math.max(e,n,0),r=Math.exp(e-t),o=Math.exp(n-t),s=Math.exp(-t),i=r+o+s;return[r/i,o/i,s/i]}function Dg({delta:e}){const n=Fa.map(t=>{const r=(t+1)%3,o=e(t,r,r);return o===e(t,r,t)?o:0n});return n.every(t=>t>0n)||n.every(t=>t<0n)}function qg(e){const{differences:n}=e,t=Math.max(...n.flat(2).map(Math.abs)),r=t>8&&Dg(e);function o(u){const l=u.indexOf(Math.max(...u));let d=!1;for(const m of Fa){if(!u[m]||m===l)continue;const p=n[m][l],g=lo(p,u);if(g!==0){if(Math.abs(g)>8*Number.EPSILON*lo(p.map(Math.abs),u))return!1;d=!0}}if(!d)return!0;const f=e.supportTies();return f.points.some(m=>m.every((p,g)=>p===u[g]))||f.sets.some(m=>m.contains?.(u))}function s(u){if(o(u))return[0,0,0];const l=(p,g)=>u[p]*u[g]*lo(n[p][g],u),d=l(0,1),f=l(0,2),m=l(1,2);return[u[0]?d+f:0,u[1]?m-d:0,u[2]?-f-m:0]}const i=u=>{const l=_i(u);return[lo(n[0][2],l),lo(n[1][2],l)]},a=To(i);function c(u,l,d=1/128){if(o(u))return()=>u;const f=af(e,u);if(f){let g=function([P]){const N=[0,0,0],E=Ze(P);return N[y]=_*E,N[h]=x*E,N[b]=Ze(-P),N};const{i:y,j:h,k:b,mass:k,a:_,b:x}=f,w=n[u[y]?y:h][b],v=_*w[y]+x*w[h],S=w[b],z=Math.log(k)-Math.log(u[b]);if(S===v)return P=>P<=0?u:g([z+Math.min(P,l)*S]);const O=To(([P])=>[v*Ze(P)+S*Ze(-P)]);return Ao(u,l,d,Math.max(Math.abs(v),Math.abs(S)),[z],O,g)}const m=[Math.log(u[0])-Math.log(u[2]),Math.log(u[1])-Math.log(u[2])];if([n[0][2],n[1][2]].every(g=>g.every(y=>y===g[0])))return g=>g<=0?u:_i(m.map((y,h)=>y+Math.min(g,l)*n[h][2][0]));let p;if(r){const g=i(m),y=Math.abs(g[0])>Math.abs(g[1])?0:1;p=h=>(h[y]-m[y])*Math.sign(g[y])}return Ao(u,l,d,t,m,a,_i,p)}return{field:s,solve:c,speed:t}}function Ug(e,n,t){const{field:r,solve:o,speed:s}=qg(e);return{field:r,...lt(n,t,i=>o(i,n),Math.max(18,9*s))}}const lu=e=>[1-e,e];function sn(e,n){return e.kind==="simplex"?[n]:e.kind==="prism"?[[n[0],n[1],Math.max(0,1-(n[0]+n[1]))],lu(n[2])]:n.map(lu)}const zr=(e,n)=>e.kind==="simplex"?n[0]:e.kind==="prism"?[n[0][0],n[0][1],n[1][1]]:n.map(t=>t[1]);function Vr(e,n,t,r){return(!t||e+n>1)&&(e<n?n=1-e:e=1-n),[e,n,r]}function Qi(e,n){return e.kind==="prism"?Vr(n[0][0],n[0][1],n[0][2],n[1][1]):zr(e,n)}const fo=(e,n,t)=>e[0]*n+e[1]*t,fu=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];function cf(e,{player:n,action:t,base:r},o=1){const s=f=>o===1?f:f.map(m=>m*o);if(e.kind==="simplex"){const f=s(e.differences[t][r]);return m=>fu(m[0],f)}if(e.kind==="prism"){const{difference:f,g:m}=e.gains;if(n===1){const y=s(m);return h=>fu(h[0],y)}const p=o*f(t,r,0),g=o*f(t,r,1);return y=>fo(y[1],p,g)}const[i,a,c,u]=s(e.binaryGains[n]);if(e.kind==="square")return f=>fo(f[1-n],i,a);const[l,d]=[0,1,2].filter(f=>f!==n);return f=>fo(f[l],fo(f[d],i,a),fo(f[d],c,u))}function Gg([e,n,t]){const r=1-(e+n),o=e*n*(2-4*t);return[o+e*r*(3-4*t),-o+n*r,t*(1-t)*(3*(1-n)-5*e)]}function Bg(e,n,t=1/128){const[r,o,s]=e,i=Math.max(0,1-(r+o));if(Gg(e).every(g=>g===0))return()=>e;const a=g=>o+i*Math.exp(-g),c=g=>i*Math.exp(-g)/a(g),u=g=>Math.min(n,g),l=Rr(s);if(!o&&!i)return g=>g<=0?e:[1,0,Ze(l-2*u(g))];if(r===0)return g=>{if(g<=0)return e;const y=a(u(g));return[0,o/y,Ze(l-3*Math.log(y))]};if(s===0||s===1)return g=>{if(g<=0)return e;const y=u(g),h=r*Math.exp((2-4*s)*y),b=h+a(y),k=h/b;return Vr(k,o/b,i,s)};const d=ef((g,y)=>2-4*Ze(g)+c(y),(g,y)=>3*c(y)*Ze(-g)-2*Ze(g)),f=Math.floor(n/t),m=new Float64Array(f+1),p=new Float64Array(f+1);m[0]=Math.log(r)-Math.log(o+i),p[0]=l;for(let g=0;g<f;g++)[m[g+1],p[g+1]]=d(m[g],p[g],t,g*t);return g=>{if(g<=0)return e;const y=u(g),h=Math.floor(y/t),b=y-h*t,[k,_]=b?d(m[h],p[h],b,h*t):[m[h],p[h]],x=Ze(k);return Vr(x,Ze(-k)*(o/a(y)),i,Ze(_))}}const Jg=[0,1,2];function Vg({left:e,right:n,scale:t,g:r,difference:o}){const s=u=>Math.max(...u.flat())/t,i=Math.max(s(e),s(n),...r.map(Math.abs));function a([u,l,d]){const f=Math.max(0,1-(u+l)),m=u*l*o(0,1,d);return[m+u*f*o(0,2,d),-m+l*f*o(1,2,d),d*(1-d)*jo(u,l,r)]}function c(u,l,d=1/128){if(a(u).every(F=>F===0))return()=>u;const[f,m,p]=u,g=[f,m,Math.max(0,1-(f+m))],y=Jg.filter(F=>g[F]>0),h=Rr(p),b=[];for(const F of y){const A=b.find(([C])=>e[F][C]===0&&n[F][C]===0);A?A.push(F):b.push([F])}if(b.length===1){const F=jo(f,m,r);return A=>A<=0?u:[f,m,Ze(h+Math.min(A,l)*F)]}if(b.length===2){let F=function(Q,te,fe){const je=[0,0,0];for(const[qe,ft]of b.entries())for(const Ge of ft)je[Ge]=(qe?te:Q)*(g[Ge]/q[qe]);return Vr(je[0],je[1],je[2],fe)};const[[A],[C]]=b,q=b.map(Q=>Q.reduce((te,fe)=>te+g[fe],0)),G=b.map((Q,te)=>Q.reduce((fe,je)=>fe+r[je]*(g[je]/q[te]),0));return Ta(u,l,[o(A,C,0),G[1]],[o(A,C,1),G[0]],d,{mass:q,lift:F})}const k=(F,A)=>n[F][A]-e[F][A],[_,x,w]=y.sort(k),v=e[w][_],S=n[w][_],z=S===v?0:k(x,_)/(S-v),O=(e[x][_]-z*v)/t,P=g.map(Math.log);function N(F,A){const C=P[_],q=P[x]+z*F+O*A,G=P[w]+F,Q=Math.max(C,q,G),te=Math.exp(C-Q),fe=Math.exp(q-Q),je=Math.exp(G-Q),qe=[0,0,0];return qe[_]=te,qe[x]=fe,qe[w]=je,qe}const E=(F,A,C)=>{const[q,G,Q]=N(F,C),te=q+G+Q,fe=q/te;return Vr(fe,G/te,Q,Ze(A))};if(p===0||p===1||r.every(F=>F===0)){const F=o(w,_,p);return A=>{if(A<=0)return u;const C=Math.min(A,l),[q,G]=E(F*C,h,C);return[q,G,p]}}const j=F=>o(w,_,Ze(F)),T=(F,A)=>{const[C,q,G]=N(F,A);return(C*r[0]+q*r[1]+G*r[2])/(C+q+G)},Z=i>8&&O===0&&v<0&&S>0&&r[_]>0&&r[w]<0&&r[_]>=r[x]&&r[x]>=r[w];return nf(u,l,d,i,[0,h],j,T,E,Z)}return{field:a,solve:c,speed:i}}function Wg(e,n,t,r){const{field:o,solve:s,speed:i}=Vg(e);return{field:o,...lt(n,t,a=>r?Bg(a,n):s(a,n),r?18:Math.max(18,9*i))}}const Bn=e=>Math.max(0,...e.map(Math.abs)),Mi=-Math.log(Number.EPSILON);function Ca(e){const n=e.length,t=e.map((r,o)=>[...r,...Se(n).map(s=>+(o===s))]);for(let r=0;r<n;r++){let o=r;for(let i=r+1;i<n;i++)Math.abs(t[i][r])>Math.abs(t[o][r])&&(o=i);if(!t[o][r])return;[t[r],t[o]]=[t[o],t[r]];const s=t[r][r];t[r]=t[r].map(i=>i/s);for(let i=0;i<n;i++)if(r!==i){const a=t[i][r];t[i]=t[i].map((c,u)=>c-a*t[r][u])}}return t.map(r=>r.slice(n))}function Hs(e,n){const t=e.shares(n),r=e.gains(t),o=e.axes.map(({player:a,action:c})=>t[a][c]),s=e.axes.map(({player:a,action:c})=>{const u=t.slice();return u[a]=t[a].map((l,d)=>+(d===c)),e.gains(u)}),i=r.map((a,c)=>o.map((u,l)=>u*(s[l][c]-a)-(c===l?e.lambda:0)));return{gain:r,weights:o,conditional:s,jac:i}}function uf(e,{lo:n,hi:t}){const r=Se(1<<n.length).map(c=>Hs(e,n.map((u,l)=>c&1<<l?t[l]:u))),o=c=>{const u=r.map(c);return[Math.min(...u),Math.max(...u)]},s=n.map((c,u)=>o(l=>l.weights[u])),i=n.map((c,u)=>o(l=>l.gain[u])),a=i.map(([c,u],l)=>s.map(([d,f],m)=>{const[p,g]=o(h=>h.conditional[m][l]),y=l===m?e.lambda:0;return[Math.min(d*(p-u),f*(p-u))-y,Math.max(d*(g-c),f*(g-c))-y]}));return{gains:i,jac:a}}function lf(e,n){return e.map((t,r)=>t.map(([o,s],i)=>Math.max(Math.abs(o-n[r][i]),Math.abs(s-n[r][i]))))}function Kg(e,n,t){const r=Hs(e,n).jac,o=Ca(r)?.map(d=>d.map(Math.abs));if(!o)return!1;const s=128*Number.EPSILON*Math.max(Bn(e.low),Bn(e.high),e.lambda),i=e.rate(n).map(d=>Math.abs(d)+s),a=2*Bn(o.map(d=>zt(d,i)));if(!n.some((d,f)=>Math.abs(d-t[f])>a))return!1;const c={lo:n.map(d=>d-a),hi:n.map(d=>d+a)},l=lf(uf(e,c).jac,r).map(d=>d.reduce((f,m)=>f+m,0));return o.every(d=>zt(d,l)<.5)}function pu(e,n,t){let r=n;for(let o=0;o<24;o++){const s=e.rate(r);if(s.every(c=>c===0))return r;const i=Ca(Hs(e,r).jac);if(!i)return;const a=i.map(c=>zt(c,s));if(r=r.map((c,u)=>c-a[u]),Bn(a)<2e-13*(1+Bn(r))&&Bn(e.rate(r))<=t)return r}}function ff(e){const{low:n,high:t,lambda:r}=e,o=[];let s=!1;const i=128*Number.EPSILON*Math.max(Bn(n),Bn(t),r);function a(f){if(!f.every(Number.isFinite)||Bn(f)>746||Bn(e.rate(f))>i){s=!0;return}const m=e.decode(f);o.some(p=>p.every((g,y)=>Math.abs(g-m[y])<1e-12))||o.push(m)}if(e.constant)return a(n.map(f=>f/r)),{points:o,incomplete:s};const c=n.map(()=>0);if(e.centered){if(a(c),e.axes.length===2&&e.axes[0].player===e.axes[1].player){const m=e.vertices.map(g=>[0,...g]),p=[0,1,2].flatMap(g=>{const y=(g+1)%3;return[m[g][y]-m[g][g],m[y][y]-m[y][g]]});if(p.every(g=>g>0)||p.every(g=>g<0))return{points:o,incomplete:s}}const f=c.length===2&&e.axes[0].player!==e.axes[1].player;if(c.length===1||f){const[m,p]=e.vertices[e.vertices.length-1];if(f?m/r*(p/r)>4:m>2*r){const g=k=>f?p*Math.tanh(k/2)/r:k;let y=0,h=Math.min(746,Math.abs(m)/r);for(let k=0;k<80;k++){const _=(y+h)/2;m*Math.tanh(g(_)/2)>r*_?y=_:h=_}const b=f?[h,g(h)]:[h];a(b),a(b.map(k=>-k))}return{points:o,incomplete:s}}}const u=f=>{const m=f/r;return r>i||Math.abs(m)<=746?m:(s=!0,Math.sign(m)*746)},l=[{lo:n.map(u),hi:t.map(u)}];let d=0;for(;d<l.length&&d<1800;){const{lo:f,hi:m}=l[d++],p=f.map((P,N)=>(P+m[N])/2),g=f.map((P,N)=>(m[N]-P)/2),y=uf(e,{lo:f,hi:m}),h=i/r;for(const[P,[N,E]]of y.gains.entries())f[P]=Math.max(f[P],N/r-h),m[P]=Math.min(m[P],E/r+h);if(f.some((P,N)=>P>m[N]))continue;const b=Hs(e,p),k=Ca(b.jac);if(k){const P=e.rate(p),N=p.map((F,A)=>F-zt(k[A],P)),E=lf(y.jac,b.jac),j=E.map(F=>zt(F,g)+i),T=E.map(F=>F.reduce((A,C)=>A+C,0));let Z=!0;for(const[F,A]of k.entries()){const C=A.map(Math.abs),q=zt(C,j);zt(C,T)>=.95&&(Z=!1),f[F]=Math.max(f[F],N[F]-q),m[F]=Math.min(m[F],N[F]+q)}if(f.some((F,A)=>F>m[A]))continue;if(Z){const F=pu(e,N,i);if(F&&F.every((A,C)=>A>=f[C]-1e-11&&A<=m[C]+1e-11)){a(F);continue}}}const _=f.map((P,N)=>m[N]-P),x=Math.max(..._);if(x<1e-9&&Bn(g)<1e-9){const P=pu(e,p,i);P&&P.every((N,E)=>N>=f[E]-1e-9&&N<=m[E]+1e-9)&&a(P),s=!0;continue}if(x<Bn(g)){l.push({lo:f,hi:m});continue}const w=_.indexOf(x),S=(x>Mi?[0,-Mi,Mi].find(P=>f[w]<P&&P<m[w]):void 0)??(f[w]+m[w])/2,z=m.slice(),O=f.slice();z[w]=O[w]=S,l.push({lo:f,hi:z},{lo:O,hi:m})}return{points:o,incomplete:s||d<l.length}}function Za(e){return e.reduce((n,t)=>n.flatMap(r=>t.map(o=>[...r,o])),[[]])}function Hg(e,n,t){return e.kind==="simplex"?t.every(({action:r,base:o})=>n[0].reduce((s,i)=>s+e.delta(r,o,i),0n)===0n):t.every(({player:r,action:o,base:s})=>{const i=eo(e.matrices[r]),a=c=>Za(n.map((u,l)=>l===r?[c]:u)).reduce((u,l)=>u+i[l.reduce((d,f)=>2*d+f,0)],0n);return a(o)===a(s)})}function Yg(e,n,t,r){const o=t.flatMap(([h,...b],k)=>b.map(_=>({player:k,action:_,base:h}))),s=o.map(h=>cf(e,h)),i=h=>s.map(b=>b(h)),a=t.map((h,b)=>h.map(k=>Se(n[b]).map(_=>+(k===_)))),c=Za(a).map(i),u=o.map((h,b)=>Math.min(...c.map(k=>k[b]))),l=o.map((h,b)=>Math.max(...c.map(k=>k[b]))),d=u.every((h,b)=>h===l[b]),f=h=>o.map(({player:b,action:k,base:_})=>Math.log(h[b][k])-Math.log(h[b][_]));function m(h){let b=0;return t.map((k,_)=>{const[x,w]=k;if(k.length===1)return a[_][0];const v=h[b++];if(k.length===2){const j=n[_]===2?[0,0]:[0,0,0];return j[x]=Ze(-v),j[w]=Ze(v),j}const S=h[b++],z=Math.max(0,v,S),O=Math.exp(-z),P=Math.exp(v-z),N=Math.exp(S-z),E=O+P+N;return[O/E,P/E,N/E]})}function p(h){return Qi(e,m(h))}function g(h){const b=m(h);return s.map((k,_)=>k(b)-r*h[_])}const y=!d&&Hg(e,t,o);return{axes:o,vertices:c,low:u,high:l,constant:d,centered:y,lambda:r,gains:i,encode:f,shares:m,decode:p,rate:g}}function Ra(e,n){const t=e.kind==="simplex"?[3]:e.kind==="prism"?[3,2]:e.matrices.map(()=>2),r=new Map;function o(u){const l=u.join("|"),d=r.get(l);if(d)return d;const f=Yg(e,t,u,n);return r.set(l,f),f}const s=o(t.map(Se)),i=u=>u.map(l=>Se(l.length).filter(d=>l[d]>0)),a=new Map;function c(u){const l=a.get(u);if(l)return l;const d=ff(u);return d.points=d.points.filter(f=>o(i(sn(e,f)))===u?!0:(d.incomplete=!0,!1)),d.points.length||(d.incomplete=!0),a.set(u,d),d}return{sizes:t,full:s,on:o,support:i,restOn:c}}function Xg(e,n){const{sizes:t,full:r,on:o,support:s,restOn:i}=Ra(e,n),a=Math.max(n,...r.low.map(Math.abs),...r.high.map(Math.abs));function c(){const p=t.map(y=>Se(2**y-1).map(h=>Se(y).filter(b=>h+1&1<<b))),g=Za(p).map(y=>i(o(y)));return{rest:g.flatMap(y=>y.points),restIncomplete:g.some(y=>y.incomplete)}}function u(p){const g=sn(e,p),y=o(s(g)),h=y.encode(g),b=y.gains(g).map((v,S)=>v-n*h[S]),k=t.map(v=>Array(v).fill(0));y.axes.forEach(({player:v,action:S},z)=>{k[v][S]=b[z]});const _=k.map((v,S)=>{const z=v.map(()=>0);for(let O=0;O<v.length;O++)for(let P=0;P<O;P++){const N=g[S][O]*g[S][P]*(v[O]-v[P]);z[O]+=N,z[P]-=N}return z}),x=zr(e,_),w=b.every(v=>v===0)||x.every(v=>Math.abs(v)<=1e-12*a)&&i(y).points.some(v=>v.every((S,z)=>S===p[z]));return{model:y,u:h,fixed:w,velocity:x}}function l(p){const{velocity:g,fixed:y}=u(p);return y?p.map(()=>0):g}let d;function f(p,g){if(e.kind==="cube"&&p.axes.length===3)return sf(d??=Ks(e),g);if(p.axes.length===2&&p.axes[0].player!==p.axes[1].player){const y=sn(e,g),[h,b]=p.axes.map(({player:x,action:w})=>y[x][w]),[,k,_]=p.vertices;if((h===1-b||b===1-h)&&k[0]===-k[1]&&_[0]===-_[1])return x=>[x[0],-x[0]]}if(e.kind==="simplex"&&p.axes.length===2){const{delta:y}=e;for(const[h,b,k]of[[0,1,2],[0,2,1],[1,2,0]])if(g[h]===g[b]&&y(h,b,k)===0n&&y(h,b,h)===-y(h,b,b))return _=>(_[b-1]=h===0?0:_[h-1],_)}return y=>y}function m(p,g,y=1/128){const{model:h,u:b,fixed:k}=u(p);if(k)return()=>p;if(h.constant)return x=>{if(x<=0)return p;const w=Math.min(g,x),v=Math.exp(-n*w),S=n*w<Number.EPSILON?w:-Math.expm1(-n*w)/n;return h.decode(b.map((z,O)=>v*z+S*h.low[O]))};const _=f(h,p);return Ao(p,g,y,Math.max(a,4*n),_(b),To(x=>_(h.rate(x))),h.decode)}return{field:l,solve:m,speed:a,stationary:c}}function Qg(e,n,t,r,o){const s=Xg(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...lt(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function pf(e){const n=e.indexOf(1);return t=>{const[r,o]=t[n];for(const[s,i]of e.entries())i&&(t[s]=i>0?[r,o]:[o,r]);return t.flat()}}function df(e){let n;return t=>{if(e.kind==="square"||e.kind==="cube"){if(!n)if(e.kind==="cube")n=Ks(e);else{const{low:o,high:s}=e;n=[],o[0]===o[1]&&s[0]===s[1]&&n.push([1,1]),o[0]===-s[1]&&s[0]===-o[1]&&n.push([1,-1])}const r=Fo(n,t);return r&&pf(r)}if(e.kind==="simplex"){const{delta:r}=e;for(const[o,s,i]of[[0,1,2],[0,2,1],[1,2,0]])if(t[o]===t[s]&&r(o,s,i)===0n&&r(o,s,o)===-r(o,s,s))return([a])=>{const c=a.slice();return c[o]=c[s]=(a[o]+a[s])/2,c}}}}function mf(e,n){const t=af(e,n);if(!t)return;const{i:r,j:o,a:s,b:i}=t;return([a])=>{const c=a[r]+a[o],u=a.slice();return u[r]=s*c,u[o]=i*c,u}}function La(e,n,t){const r=e>0?t>0?2:1:n>0?2:0,o=Math.exp(r===0?0:r===1?-e:-n),s=Math.exp(r===0?e:r===1?0:-t),i=Math.exp(r===0?n:r===1?t:0);return[o,s,i]}function Do(e,n=1,t=1){const r=e.corners.map(m=>sn(e,m));let o=0,s=0;const i=r[0].map((m,p)=>{const g=o;o+=m.length;const y=Se(m.length).flatMap(h=>Se(h).map(b=>{const k=cf(e,{player:p,base:b,action:h},t),_=Math.max(...r.map(x=>Math.abs(k(x))));return s=Math.max(s,_/n),{base:b,action:h,gain:k,scale:_}}));return{start:g,end:o,pairs:y}}),a=m=>i.map(({start:p,end:g})=>m.slice(p,g));function c(m,p){let g=!1;for(const[h,{pairs:b}]of i.entries())for(const{base:k,action:_,gain:x,scale:w}of b){if(!p[h][k]||!p[h][_])continue;const v=x(p);if(v!==0){if(Math.abs(v)>32*Number.EPSILON*w)return!1;g=!0}}if(!g)return!0;const y=e.supportTies();return y.points.some(h=>h.every((b,k)=>b===m[k]))||y.sets.some(h=>h.contains?.(m))}function u(m,p){const g=i.flatMap(({pairs:x},w)=>x.filter(({base:v,action:S})=>p(w,v)&&p(w,S)).map(v=>({...v,player:w})));if(g.length!==2)return;const[y,h]=g,b=r.filter(x=>x.every((w,v)=>p(v,w.indexOf(1)))),k=[[1,1],[1,-1]].filter(([,x])=>b.every(w=>w[y.player][y.action]===w[h.player][h.action]!==(x===1)||y.gain(w)===x*h.gain(w))),_=Fo(k,g.map(({player:x,action:w})=>m[x][w]));if(_)return x=>{const w=x[y.player],v=x[h.player];return v[h.base]=w[_[1]>0?y.base:y.action],v[h.action]=w[_[1]>0?y.action:y.base],x.flat()}}let l;function d(m,p){if(e.kind==="simplex")return mf(e,m);if(e.kind==="cube"&&m.every(g=>g>0&&g<1)){const g=Fo(l??=Ks(e),m);return g&&pf(g)}return u(p,(g,y)=>p[g][y]>0)}function f(m,p,g,y,h,b,{maxStep:k=1/0,tolerance:_=2e-10,minScale:x=1e-300}={}){const w=b??(O=>O.flat()),v=To(O=>w(h(a(O))));function S(O,P){const N=P/2;if(P>k)return S(S(O,N),N);const E=v(O,P),j=v(v(O,N),N);if(P>1e-13&&j.some((T,Z)=>Math.abs(T-E[Z])>_*Math.max(T,O[Z],x))){const T=S(O,N);return S(T,N)}for(let T=0;T<j.length;T++){const Z=j[T]+(j[T]-E[T])/15;Z>0&&(j[T]=Z)}for(const{start:T,end:Z}of i){let F=0;for(let A=T;A<Z;A++)F+=j[A];if(F!==1)for(let A=T;A<Z;A++)j[A]/=F}return b?b(a(j)):j}const z=tf(g,p,k);return Aa(m,p,z,w(y),S,O=>Qi(e,a(O)))}return{pure:r,groups:i,speed:s,coordinates:m=>Qi(e,m),integrate:f,faceAlignment:u,supportStationary:c,supportAlignment:d,split:a}}function ms(e,n,t){return!e||!n||!t?0:t>0?e*(n/(n+e*Math.exp(-t)))*-Math.expm1(-t):n*(e/(e+n*Math.exp(t)))*Math.expm1(t)}function eb([e,n,t],r,o,s){if(!t){const h=ms(e,n,r);return[-h,h,0]}if(!n){const h=ms(e,t,o);return[-h,0,h]}if(!e){const h=ms(n,t,s);return[0,-h,h]}const[i,a,c]=La(r,o,s),u=e*i,l=n*a,d=t*c,f=u+l+d,m=(h,b,k,_,x)=>h>0?b*(x/f)*-Math.expm1(-h):k*(_/f)*Math.expm1(h),p=m(r,e,n,u,l),g=m(o,e,t,u,d),y=m(s,n,t,l,d);return[-p-g,p-y,g+y]}function nb(e,n){const{groups:t,speed:r,integrate:o,supportAlignment:s,supportStationary:i}=Do(e,n);function a(l){return t.map(({pairs:d},f)=>{const[m,p,g]=d,y=m.gain(l)/n;if(p)return eb(l[f],y,p.gain(l)/n,g.gain(l)/n);const h=ms(l[f][0],l[f][1],y);return[-h,h]})}function c(l){const d=sn(e,l);return i(l,d)?l.map(()=>0):zr(e,a(d)).map(f=>f===0?0:f)}function u(l,d,f=1/64){const m=sn(e,l);return i(l,m)?()=>l:o(l,d,f,m,a,s(l,m))}return{field:c,solve:u,speed:r}}function tb(e,n,t,r){const{field:o,solve:s,speed:i}=nb(e,n);return{field:o,...lt(t,r,a=>s(a,t),Math.max(18,9*i))}}function is(e,n,t,r,o){return Math.abs(o)>.5?e*r-n*t:o>0?r*(e-n-n*Math.expm1(-o)):t*(e-n+e*Math.expm1(o))}function rb(e,n){const{groups:t,integrate:r,coordinates:o,speed:s}=Do(e,n),{full:i,restOn:a}=Ra(e,n);function c(){const{points:p,incomplete:g}=a(i),y=p.filter(h=>!h.includes(1));return{rest:y,restIncomplete:g||y.length!==p.length}}function u(p){return t.map(({pairs:g},y)=>{const[h,b,k]=p[y],[_,x,w]=g,v=_.gain(p)/n;if(!x){const F=Math.exp(Math.min(0,-v)),A=Math.exp(Math.min(0,v)),C=is(h,b,F,A,v)/(F+A);return[-C,C]}const S=x.gain(p)/n,z=w.gain(p)/n,[O,P,N]=La(v,S,z),E=O+P+N,j=is(h,b,O,P,v)/E,T=is(h,k,O,N,S)/E,Z=is(b,k,P,N,z)/E;return[-j-T,j-Z,T+Z]})}function l(p){const g=zr(e,u(sn(e,p))).map(y=>y===0?0:y);return g.every(y=>y===0)?g:g.every(y=>Math.abs(y)<=1e-12*Math.max(1,s))&&c().rest.some(y=>y.every((h,b)=>h===p[b]))?p.map(()=>0):g}const d=df(e),f=i.constant?i.shares(i.low.map(p=>p/n)):void 0;function m(p,g,y=1/64){if(l(p).every(b=>b===0))return()=>p;const h=sn(e,p);return f?b=>{if(b<=0)return p;const k=Math.min(g,b),_=Math.exp(-k),x=-Math.expm1(-k);return o(h.map((w,v)=>w.map((S,z)=>_*S+x*f[v][z])))}:r(p,g,y,h,u,d(p))}return{field:l,solve:m,speed:f?0:s,stationary:c}}function ob(e,n,t,r,o){const s=rb(e,n);return{diagnostic:"",restSets:[],...o?s.stationary():{rest:[]},field:s.field,...lt(t,r,i=>s.solve(i,t),Math.max(18,9*s.speed))}}function hf(e,n){const t=Do(e),{pure:r,groups:o,speed:s,faceAlignment:i}=t,a=df(e),c=m=>o.map(({pairs:p},g)=>n(m[g],p,m));function u(m){const p=sn(e,m),g=zr(e,c(p));if(g.every(y=>y===0))return g;if(g.every(y=>Math.abs(y)<=32*Number.EPSILON*s)&&(e.ne.some(y=>y.every((h,b)=>h===m[b]))||e.sets.some(y=>y.contains?.(m)))){for(const[y,{pairs:h}]of o.entries())for(const{base:b,action:k,gain:_,scale:x}of h){const w=_(p);if(p[y][w>0?b:k]>0&&Math.abs(w)>32*Number.EPSILON*x)return g}return m.map(()=>0)}return g}function l(m){if(!(e.kind!=="prism"&&e.kind!=="cube"))for(const[p,{pairs:g}]of o.entries())for(const[y,h]of m[p].entries()){if(h)continue;if(g.every(({base:k,action:_,gain:x})=>y===_?r.every(w=>x(w)<=0):y===k?r.every(w=>x(w)>=0):!0)){const k=i(m,(_,x)=>_!==p||x!==y);if(k)return k}}}const d=o.every(({pairs:m})=>m.every(({gain:p})=>r.every(g=>p(g)===p(r[0]))));return{...t,field:u,rates:c,constant:d,alignFor:(m,p)=>a(m)??l(p)}}function gf(e,n,t){const{pure:r,groups:o,integrate:s,speed:i,coordinates:a,field:c,rates:u,constant:l,alignFor:d}=hf(e,n),f=l&&o.map(({pairs:p,start:g,end:y})=>{const h=y-g,b=Se(h).map(()=>Array(h).fill(0));for(const{base:_,action:x,gain:w}of p)b[_][x]=w(r[0]),b[x][_]=-b[_][x];const k=Se(h).sort((_,x)=>b[x][_]);return(_,x)=>{const w=t(_,x,k,b),v=$t(w);return v===1?w:w.map(S=>S/v)}});function m(p,g,y=1/64){if(c(p).every(b=>b===0))return()=>p;const h=sn(e,p);return f?b=>b<=0?p:a(f.map((k,_)=>k(h[_],Math.min(b,g)))):s(p,g,y,h,u,d(p,h),{maxStep:.25/i,tolerance:2e-12,minScale:.001})}return{field:c,solve:m,speed:i}}const sb=(e,n,t)=>{const r=e.map(()=>0);for(const{base:o,action:s,gain:i}of n){const a=i(t),c=(a>0?e[o]:e[s])*a;r[o]-=c,r[s]+=c}return r},ib=(e,n,[t,r,o],s)=>{const i=s[t][r],a=e.slice();if(e.length===2)a[t]=e[t]*Math.exp(-i*n),a[r]-=e[t]*Math.expm1(-i*n);else{const c=s[r][o],u=-.5*e[t]*Math.expm1(-2*i*n);a[t]=e[t]*Math.exp(-(2*i+c)*n),a[r]=(e[r]+u)*Math.exp(-c*n),a[o]+=u-(e[t]+e[r]-u)*Math.expm1(-c*n)}return a};function ab(e){return gf(e,sb,ib)}function cb(e,n,t){const{field:r,solve:o,speed:s}=ab(e);return{field:r,...lt(n,t,i=>o(i,n),Math.max(18,9*s))}}const ub=(e,n,t)=>{if(e.length===2){const s=n[0].gain(t),i=s>0?e[0]:e[1],a=s*i*i;return a?[-a,a]:[0,0]}const r=e.map(()=>0);for(const{base:s,action:i,gain:a}of n){const c=a(t);r[s]-=e[i]*c,r[i]+=e[s]*c}for(let s=0;s<r.length;s++)r[s]=Math.max(0,r[s]);const o=e.map(()=>0);for(const{base:s,action:i}of n){const a=e[s]*r[i]-e[i]*r[s];o[s]-=a,o[i]+=a}return o},lb=(e,n,[t,r,o],s)=>{const i=e.slice(),a=s[t][r];if(e.length===2)return i[r]+=n*a*e[t],i;const c=s[r][o],u=a*e[t]-c*e[o],l=s[t][o]*e[t]+c*e[r];if(u<=0)return i[o]+=n*l,i;const d=c?Math.atan2(u,l)/c:1/0,f=Math.min(n,d),m=c?Math.sin(c*f)/c:f,p=c?2*Math.sin(c*f/2)**2/c:0;return i[r]+=u*m-l*p,i[o]+=l*m+u*p,n>d&&(i[o]+=(n-d)*c*$t(i)),i};function fb(e){return gf(e,ub,lb)}function pb(e,n,t){const{field:r,solve:o,speed:s}=fb(e);return{field:r,...lt(n,t,i=>o(i,n),Math.max(18,9*s))}}const Lt=e=>1<<e,mr=e=>e!==0&&!(e&e-1),hs=(e,n)=>e.reduce((t,r,o)=>t+(r-n[o])**2,0);function db(e,{vertices:n,inside:t}){if(t?.(e))return e;let r=n[0];for(const[o,s]of n.entries())for(let i=0;i<o;i++){const a=n[i],c=hs(s,a);if(!c)continue;const u=s.reduce((d,f,m)=>d+(e[m]-f)*(a[m]-f),0)/c,l=un(s,a,be(u));hs(e,l)<hs(e,r)&&(r=l)}return r}function mb(e){const n=e.kind==="simplex",t=e.kind==="square",r=Se(t?2:3),o=x=>[[0,-x],[x,0]],{left:s,right:i,g:a}=e.kind==="prism"?e.gains:t?{left:o(e.binaryGains[0][0]),right:o(e.binaryGains[0][1]),g:e.binaryGains[1]}:{left:[],right:[],g:[]},c=x=>t?[1-x[0],x[0]]:n?x:[x[0],x[1],Math.max(0,1-(x[0]+x[1]))],u=x=>n?0:x.at(-1),l=(x,w)=>t?[x[1],w]:n?x:Vr(x[0],x[1],x[2],w),d=(x,w)=>l(r.map(v=>+(v===x)),w),f=x=>n?0:t?zn(x[0],a[0],a[1]):jo(x[0],x[1],a);function m(x,w,v){if(e.kind!=="simplex")return zn(u(v),s[x][w],i[x][w]);const S=e.differences[x][w],z=S[0]*v[0],O=S[1]*v[1],P=S[2]*v[2],N=z+O+P;return Math.abs(N)<=8*Number.EPSILON*(Math.abs(z)+Math.abs(O)+Math.abs(P))?0:N}function p(x,w=(1<<r.length)-1){let v=0;for(const S of r)w&Lt(S)&&r.every(z=>!(w&Lt(z))||m(S,z,x)>=0)&&(v|=Lt(S));return v}function g(x){const w=f(x);return{rows:p(x),columns:n||w<0?1:w>0?2:3}}const y=new Map;function h({rows:x,columns:w}){const v=x*4+w;let S=y.get(v);return S||(S=e.kind==="simplex"?e.restrictedNash(x).map(z=>({vertices:z,lo:0,hi:0,inside:()=>z.length===3})):Vl(s,i,a,!0,x,w).map(({vertices:z,lo:O,hi:P,accepts:N})=>({vertices:z.map(({xy:[E,j]})=>t?[E,j]:[E,j,Math.max(0,1-(E+j))]),lo:O,hi:P,inside:E=>z.length>=3&&N(jo(E[0],E[1],a))})),y.set(v,S)),S}function b(x,w){const{rows:v,columns:S}=w;if(mr(v)&&mr(S))return{b:d(Math.log2(v),S-1),multiple:!1};const z=c(x),O=u(x),P=z.every((F,A)=>!F||!!(v&Lt(A)))&&(S===3||O===S-1),N=h(w),E=N[0];let j=1/0,T=x,Z=!1;for(const F of N){const{vertices:A,lo:C,hi:q}=F;if((C!==q||C!==E.lo||A.length>1||A[0].some((fe,je)=>fe!==E.vertices[0][je]))&&(Z=!0),P)continue;const G=db(z,F),Q=be(O,C,q),te=hs(z,G)+2*(O-Q)**2;te<j&&(j=te,T=l(G,Q))}return{b:T,multiple:Z}}function k(x,w,{rows:v,columns:S}){let z=1/0;const O=Z=>Number.isFinite(z)&&Math.abs(Z-z)<=8*Number.EPSILON*z,P=p(w,v),N=r.find(Z=>P&Lt(Z));let E=P;for(const Z of r){if(v&Lt(Z))continue;const F=m(N,Z,w);if(F>=0)continue;const A=Math.max(0,m(N,Z,x))/-F;O(A)?E|=Lt(Z):A<z&&(z=A,E=P|Lt(Z))}const j=f(w);let T=S;if(S===3)T=j>0?2:j<0?1:3;else if(!n&&(S===1?j>0:j<0)){const Z=Math.abs(f(x)/j);O(Z)?T=3:Z<z&&(z=Z,E=P,T=3)}return{u:z,rows:E,columns:T}}return{ties:g,select:b,field:x=>b(x,g(x)).b.map((w,v)=>w-x[v]),next:k,gap:m,columnGap:f,column:u,pure:d,optimal:p,g:a}}function du(e,n){let t=0;for(;e<16;)t-=Math.log1p(n/e),e++;const r=o=>(1/12+(-1/360+(1/1260-1/(1680*o*o))/(o*o))/(o*o))/o;return t+n*Math.log(e)+(e+n-.5)*Math.log1p(n/e)-n+r(e+n)-r(e)}function hb(e,n,t,r,o){const{g:s,columnGap:i,column:a}=e,[c,u]=[0,1,2].filter(j=>r&1<<j),l=Math.log2(o),d=2*t-1,f=d*s[l],m=d*i(n),p=t?a(n):1-a(n),g=-d*(s[c]+s[u])/2,y=-d*(s[c]-s[u])/2,h=[n[0],n[1],1-n[0]-n[1]],b=h[c]-h[u],k=g+y*b;if(!(m>0&&f>0&&k>0&&g>0))return;const _=(k*p+m)/(k+m);if(Math.abs(y)>=g&&(k<=2*_*Math.abs(y)||g<2*p*Math.abs(y)||y*b>f&&g<=2*_*Math.abs(y)))return;const x=m/p,w=x/f,v=x+w*g;if(!(w>0&&Number.isFinite(v)))return;const S=k/v,z=x/v,O=du(S,z);function P(j){const T=k+j*v,Z=b===0?0:b*Math.exp(du(S+j,z)-O),F=(T-y*Z)/g;return{S:T,W:Z,T:F}}function N(j){if(j<=0)return n;const T=Math.exp(j);let Z=0,F=Math.ceil((T-1)/w);for(;F-Z>1;){const Ge=Math.floor((Z+F)/2);if(Ge===Z||Ge===F)break;P(Ge).T<=T?Z=Ge:F=Ge}const{S:A,W:C,T:q}=P(Z),G=x*q/A,Q=be(T-q,0,G),te=be(T-q-G,0,w),fe=((m+A)/(g+f)+te)/T,je=C/q*((q+Q)/T),qe=[0,0,0];qe[l]=fe,qe[c]=(1-fe+je)/2,qe[u]=(1-fe-je)/2;const ft=(q*p+Math.min(G*p,Q)+Math.max(0,te-w*(1-p)))/T;return[be(qe[0]),be(qe[1]),be(t?ft:1-ft)]}function E(j,T){let Z=1;for(let F=0;F<gr/4;F++){nr();const A=x*Z/(k+F*v);for(const C of[A*p,A,A+w*(1-p),A+w]){const q=Math.log(Z+C);if(q>=j)return!1;T(q)}Z+=A+w}return!0}return{at:N,corners:E,multiple:!0}}function mu(e,n,t,r){const o=$t(t);if(!Number.isFinite(o)||!t.every(f=>f>0)||!Number.isFinite(r))return;const s=e.map((f,m)=>n.reduce((p,g,y)=>p+t[y]*g[m],0)),i=r<0?-o/r:1/0,a=Math.log1p(i),c=r<0?e.map((f,m)=>(s[m]-r*f)/(o-r)):void 0,u=Math.log1p(r);function l(f){if(f<=0)return e;if(c&&f>=a)return c;const m=Math.expm1(f),p=m/o,g=Math.floor(r===0?p:Math.log1p(r*p)/u);if(!Number.isFinite(g))return c??s.map(_=>_/o);const y=g===0||r===0?g:Math.expm1(g*u)/r,h=1+r*y,b=e.map((_,x)=>_+y*s[x]);let k=m-o*y;for(let _=0;_<n.length&&k>0;_++){const x=Math.min(k,t[_]*h);for(let w=0;w<b.length;w++)b[w]+=x*n[_][w];k-=x}return b.map(_=>be(_/(1+m)))}function d(f,m){let p=0,g=1;for(let y=0;y<gr;y++){nr();const h=y%t.length,b=p+t[h]*g;if(b===p||b>=i)break;p=b;const k=Math.log1p(p);if(k>=f)return!1;m(k),h===t.length-1&&(g*=1+r)}return a<f&&m(a),Math.min(a,f)-Math.log1p(p)>1e-10}return{at:l,corners:d,multiple:!1}}function gb(e){if(e.kind==="simplex")for(const n of[[0,1,2],[0,2,1]]){const t=n.map((a,c)=>e.delta(n[(c+1)%3],a,a)),r=n.map((a,c)=>e.delta(a,n[(c+2)%3],a));if([...t,...r].some(a=>a<=0n))continue;const o=t[0]*t[1]*t[2],s=r[0]*r[1]*r[2]-o,i=s<0n?-$o(-s,o):$o(s,o);return{order:n,change:i}}}function bb(e,n){const{pure:t,column:r,columnGap:o,gap:s,optimal:i,g:a}=n,c=gb(e);function u(l,{rows:d,columns:f}){if(mr(d))return;if(e.kind==="simplex"){if(!c||d===7)return;const v=c.order.findIndex(N=>!(d&1<<N)),S=[c.order[(v+2)%3],c.order[v],c.order[(v+1)%3]],z=S.map(N=>t(N,0));let O=s(S[0],S[1],l);const P=S.map((N,E)=>{const j=O/s(S[(E+1)%3],N,z[E]);return O=j*s(N,S[(E+2)%3],z[E]),j});return mu(l,z,P,c.change)}const m=r(l),p=f-1;if(f===3||m<=0||m>=1)return;const g=i(t(0,p),d),y=i(t(0,1-p),d);if(!mr(g)&&mr(y)&&!(g&y))return hb(n,l,p,g,y);if(!mr(g)||!mr(y)||g===y)return;const h=Math.log2(g),b=Math.log2(y);if(p?a[h]>=0||a[b]<=0:a[h]<=0||a[b]>=0)return;const k=Math.abs(o(l)/a[h]),_=k*(p?(1-m)/m:m/(1-m)),x=_*Math.abs(a[h]/a[b]),w=k*Math.abs(a[h]/a[b]);if(e.kind==="prism"){const v=(m+k*p)/(1+k),S=((1+k+_)*m+x*(1-p))/(1+k+_+x);if(i(t(h,v))!==g||i(t(b,S))!==y)return}return mu(l,[t(h,p),t(h,1-p),t(b,1-p),t(b,p)],[k,_,x,w],0)}return{detect:u,outward:!!c&&c.change>0}}const Vt=6,Wr=Array.from({length:Vt},(e,n)=>n/(Vt-1)),yb=Wr.map(e=>{let n=[1];for(const t of Wr)t!==e&&(n=[...n,0].map((r,o)=>((n[o-1]??0)-r*t)/(e-t)));return n}),vb=Wr.map((e,n)=>{const t=[1];for(let r=1;r<=n+1;r++)t.push(t[r-1]*(n+2-r)/r);return t}),zi=(e,n)=>n*e.reduceRight((t,r)=>t*n+r,0);function wb(e,n){return[0,1,2].map(t=>{const r=Wr.map((o,s)=>e.reduce((i,a,c)=>i+yb[c][s]*(a[t]-e[0][t]),0));r[0]+=e[0][t];for(let o=Vt-1;o>=0;o--){let s=r[o]*n;for(let i=o+1;i<Vt;i++)s-=r[i]*vb[i][o]/n**(i-o);r[o]=s/(o+1)}return r})}function kb(e,n,t,r,o,s,i,a){const c=o[0].tie,[u,l]=[0,1,2].filter(v=>v!==c).sort((v,S)=>Math.abs(t[c][S])-Math.abs(t[c][v])),d=t[c];if(!d[u])return;const f=[0,1,2],m=o.map(({target:v})=>v.map((S,z)=>S-e[z]));function p(v){const S=[0,0,0];return S[c]=v[0],S[l]=v[1],S[u]=-d[l]*v[1]/(d[u]+r[c]*v[1]/(1+v[2])),S}function g(v,S){return e.map((z,O)=>be(z+v[O]/(1+S)))}function y(v,S=1/0){const z=p(v),O=[0,0,0];let P=v[2];for(let N=0;N<o.length;N++){const{tie:E,target:j}=o[N],T=o[(N+1)%o.length].tie,Z=1+P,F=f.map(G=>{if(G===E)return 0;const Q=(G+1)%3,te=(G+2)%3;return n[G]+(t[G][Q]*z[Q]+t[G][te]*z[te]+r[G]*z[Q]*z[te]/Z)/Z}),A=Z*s(g(z,P),E,j,F,T);if(!(A>0&&Number.isFinite(A)))return;const C=Math.min(A,Math.max(0,S-P)),q=m[N];for(const G of f)z[G]+=q[G]*C;if(P+=C,P>=S)return g(z,P);O[0]+=q[c]*C,O[1]+=q[l]*C,O[2]+=C}return S===1/0?O:g(z,P)}const h=y([0,0,0]);if(!h)return;const b=Math.min(1e14,Math.floor(i/h[2]));if(b<8)return;const k=(v,S)=>v.map(z=>zi(z,S)),_=[1e-13,1e-13,2e-12+4*Number.EPSILON*b],x=(v,S)=>Math.max(...v.map((z,O)=>Math.abs(z-S[O])/_[O]));let w=h.map(v=>[b*v]);for(let v=0;v<16;v++){nr();const S=[h];for(let T=1;T<Vt;T++){const Z=y(k(w,Wr[T]));if(!Z)return;S.push(Z)}const z=wb(S,b),O=Math.max(...Wr.map(T=>x(k(w,T),k(z,T))));if(w=z,!Number.isFinite(O)||O>1e13)return;if(O>1)continue;for(let T=0;T<Vt-1;T++){const Z=(T+.5)/(Vt-1),F=y(k(w,Z));if(!F||F.map((C,q)=>{const G=w[q];let Q=0;for(let te=Vt-1;te>=0;te--)Q=Q*Z+G[te]+zi(G.slice(te+1),Z+1/b);return Q-b*C}).some((C,q)=>Math.abs(C)>8*_[q]))return}const P=k(w,1);if(!(P[2]>0)||!y(P))return;const N=g(p(P),P[2]),E=Math.log1p(P[2]);return{leg:{time:a,at(T){if(T<=0)return e;if(T>=E)return N;const Z=Math.expm1(T);let F=0,A=b;for(;A-F>1;){const je=Math.floor((F+A)/2);zi(w[2],je/b)<=Z?F=je:A=je}const C=k(w,F/b),q=y(C,Z);if(q)return q;const G=k(w,A/b),Q=be((Z-C[2])/(G[2]-C[2])),te=g(p(C),C[2]),fe=g(p(G),G[2]);return te.map((je,qe)=>je+(fe[qe]-je)*Q)}},point:N,duration:E,turns:b}}}const Dt=[0,1,2],nt=[[1,2],[0,2],[0,1]],Da=16*Number.EPSILON,gs=(e,n)=>Math.abs(e+n)<=Da*(Math.abs(e)+Math.abs(n))?0:e+n;function fr(e,n,t,r=1-n,o=1-t){const s=e[0]*r*o,i=e[1]*r*t,a=e[2]*n*o,c=e[3]*n*t,u=s+i+(a+c);return Math.abs(u)<=Da*(Math.abs(s)+Math.abs(i)+Math.abs(a)+Math.abs(c))?0:u}function Si(e,n,t){if(!e||!t){const s=e?-e/n:-n/t;return s>0&&Number.isFinite(s)?s:1/0}const r=gs(n*n,-4*e*t);if(r<0)return 1/0;const o=-.5*(n+(n<0?-1:1)*Math.sqrt(r));return Math.min(o/t>0?o/t:1/0,e/o>0?e/o:1/0)}const dt=e=>({b:e,r:e,c:1});function xb(e,n,t){return n.b===e?e:be((e+t*n.r)/(1+t*n.c))}function _b(e,n){const t=e.binaryGains.flatMap((s,i)=>[2,1].flatMap((a,c)=>[0,1].filter(u=>!s.every(l=>!l)&&s.every((l,d)=>!!(d&a)!=!!u||!l)).map(u=>({i,j:nt[i][c],bit:a,s:u})))),r=new Map;function o(s){let i=0;t.forEach(({j:c,s:u},l)=>{s[c]!==u&&(i|=1<<l)});let a=r.get(i);if(!a){let c=function(l){const d=l.map(f=>f.slice());return t.forEach(({i:f,s:m,bit:p},g)=>{i&1<<g&&(d[f]=d[f].map((y,h)=>!!(h&p)==!!m?d[f][h^p]:y))}),d};const u=c(e.binaryGains).map(l=>{const d=Math.max(...l.map(Math.abs));return d&&d<1e-100?l.map(f=>f/d):l});a=Mb(u,c(e.exactGains()),n,e.ne),r.set(i,a)}return a}return{field:s=>o(s).field(s),plan:s=>o(s).plan(s)}}function Mb(e,n,t,r){const o=e.map(y=>y.every(h=>!h)),s=e.map(([y,h,b,k])=>y-h-b+k);function i(y,h,b){const[k,_]=nt[h];return fr(e[h],y[k],y[_],b?.[k],b?.[_])}function a(y,h,b,k){const[_,x]=nt[b],w=h[_],v=h[x],S=e[b];return w.holds===b||v.holds===b?[0,0]:[gs(fr(S,w.r,y[x],w.c-w.r,k?.[x]),fr(S,y[_],v.r,k?.[_],v.c-v.r)),fr(S,w.r,v.r,w.c-w.r,v.c-v.r)]}function c(y,h,b,k,_){const x=[dt(0),dt(1)];y[b]>0&&y[b]<1&&x.push(dt(y[b])),h[b]=dt(0);const[w,v]=a(y,h,k,_);h[b]=dt(1);const[S,z]=a(y,h,k,_);if(Math.sign(w||v)*Math.sign(S||z)>=0)return x;const O=w||S?w/(w-S):v/(v-z),P=w||S?(v-z)/(w-S):1,N=gs(O,(P-1)*y[b]);return O!==y[b]&&x.push({b:O,r:N,c:P,holds:k}),x}function u(y,h,b){const k=Dt.filter(O=>!h[O]),_=h.map(O=>dt(+(O>0)));if(!k.length)return{moves:_,multiple:!1};if(k.length===1){const O=k[0],[P,N]=a(y,_,O,b);return _[O]=dt(P||N?+((P||N)>0):y[O]),{moves:_,multiple:!P&&!N}}const x=k.map(O=>k.length===2?c(y,_,O,k[0]===O?k[1]:k[0],b):[dt(0),dt(1),dt(y[O])]);let w,v=1/0,S=!1;function z(O){if(O<k.length){for(const N of x[O])_[k[O]]=N,z(O+1);return}for(const N of k){const[E,j]=a(y,_,N,b),T=E||j;if(T&&(_[N].b!==+(T>0)||_[N].c!==1))return}w&&_.some(({b:N,c:E},j)=>N!==w[j].b||N!==y[j]&&E!==w[j].c)&&(S=!0);const P=_.reduce((N,{b:E},j)=>N+(E-y[j])**2,0);P<v&&(w=_.slice(),v=P)}if(z(0),k.length===3&&!S&&y.every(O=>O>0&&O<1)){const O=e.map(([P,N,E,j],T)=>P===N&&E===j&&P!==E?nt[T][0]:P===E&&N===j&&P!==N?nt[T][1]:-1);S=!O.includes(-1)&&new Set(O).size===3}if(w)return{moves:w,multiple:S}}function l(y){return Dt.map(h=>i(y,h))}const d=(y,h,b,k,_)=>{let x=1/0,w=1/0;for(const v of Dt){if(o[v])continue;const[S,z]=nt[v],O=e[v],P=gs(fr(O,b[S],y[z]),fr(O,y[S],b[z])),N=fr(O,b[S],b[z]),E=v===h?P||N:k[v];if(!E||Math.sign(E)!==(b[v]?1:-1))return NaN;const j=Si(k[v],P,N);v===_?x=j:w=Math.min(w,j)}return x<w?x:NaN};function f(y,h,b){const[k,_,x,w]=eo([...y,1]),v=[k,_,x].map(P=>[w-P,P]);function S(P){const[N,E]=nt[P],[j,T,Z,F]=n[P],[A,C]=v[N],[q,G]=v[E];return A*(q*j+G*T)+C*(q*Z+G*F)}v[b]=[1n,0n];const z=S(h);v[b]=[0n,1n];const O=S(h);if(z!==O)return v[b]=[-O,z],Dt.map(P=>{const[N,E]=nt[P],[j,T]=v[N],[Z,F]=v[E],A=e[P].map(Math.abs).indexOf(Math.max(...e[P].map(Math.abs)));if(P===h||o[P])return 0;const C=(j+T)*(Z+F)*n[P][A],q=S(P);return Math.sign(Number(q))*Math.sign(Number(C))*e[P][A]*$o(q<0n?-q:q,C<0n?-C:C)})}function m(y,h,b){const k=e.map(([S,z,O,P],N)=>{const[E,j]=nt[N],T=[0,0,0];return T[E]=(1-y[j])*(O-S)+y[j]*(P-z),T[j]=(1-y[E])*(z-S)+y[E]*(P-O),T}),_=h[0].tie,[x,w]=nt[_],v=f(y,_,Math.abs(k[_][x])>=Math.abs(k[_][w])?x:w);if(v)for(let S=.16;S>=.001;S/=2){const z=kb(y,v,k,s,h,d,S,b);if(z)return z}}function p(y){const h=l(y),b=u(y,h);return y.map((k,_)=>(b?.moves[_].b??(h[_]?+(h[_]>0):k))-k)}function g(y){const h=[],b=[];let k=!1,_=0,x=0,w=y,v=y.map(O=>1-O),S=l(w),z=!1;for(;;){if(nr(),h.length>=65536)return;const O=u(w,S,v);if(!O)return;z||=O.multiple;const P=O.moves,N=w;if(h.length>=gr){if(k&&h.length%128===0&&x-h[h.length-128].time<1e-6){const C=h.slice(-128),q=r.find(G=>{const Q=te=>G.every((fe,je)=>Math.abs(fe-te[je])<=1e-9);return Q(w)&&C.every(te=>Q(te.at(0)))});if(q){h.push({time:x,at:()=>q});break}}const A=Dt.filter(C=>!S[C]&&!o[C]);if(A.length===1&&P.every((C,q)=>o[q]?C.b===w[q]:C.b===0||C.b===1)){const C=P.map(Q=>Q.b),q=A[0],G=b.findLastIndex(Q=>Q.tie===q&&Q.target.every((te,fe)=>te===C[fe]));if(G>=0&&h.length>=_){const Q=b.slice(G),te=m(w,Q,x);if(te&&x+te.duration>x){if(k=!0,h.push(te.leg),x+=te.duration,x>=t)break;if(w=te.point,v=w.map(fe=>1-fe),te.duration/te.turns<1e-11&&w.every((fe,je)=>Math.abs(fe-N[je])<1e-11*te.duration)&&w.every((fe,je)=>{const qe=i(w,je);return qe*(+(qe>0)-fe)<=1e-10*Math.max(...e[je].map(Math.abs))})){h.push({time:x,at:()=>te.point});break}S=l(w),S[q]=0;continue}_=h.length+31}b.push({tie:q,target:C}),b.length>12&&b.shift()}else b.length=0}const E=A=>{if(A<=0)return N;const C=Math.expm1(A);return N.map((q,G)=>xb(q,P[G],C))};if(h.push({time:x,at:E}),P.every(({b:A},C)=>A===w[C]))break;let j=1/0;const T=Dt.map(A=>a(w,P,A,v)),Z=Dt.map(A=>{const[C,q]=T[A],G=Si(S[A],C,q);j=Math.min(j,G);const Q=P[A];if(Q.c!==1)for(const te of[0,1]){const fe=Q.r-te*Q.c;j=Math.min(j,Si(Q.b-te,2*fe,Q.c*fe))}return!S[A]&&!C&&!q?0:G}),F=Math.log1p(j);if(x+F>t)break;if(!(F>0))return;w=E(F),v=v.map((A,C)=>{const q=P[C];return w[C]>.99?be((A+j*(q.c-q.r))/(1+j*q.c)):1-w[C]}),x+=F,S=Dt.map(A=>{if(Z[A]===0||Math.abs(Z[A]-j)<=Da*j)return 0;const[C,q]=T[A],[G,Q]=nt[A],te=(S[A]+j*(C+q*j))/((1+P[G].c*j)*(1+P[Q].c*j)),fe=i(w,A,v);return(!S[A]||!fe)&&Number.isFinite(te)?te:fe})}return{legs:h,multiple:z,limited:k}}return{field:p,plan:g}}function zb(e,n){return e===n?()=>e:t=>{if(t<=0)return e;const r=Math.exp(-t),o=-Math.expm1(-t);return e.map((s,i)=>s===n[i]?s:be(r*s+o*n[i]))}}function Sb(e,n){const t=mb(e),{detect:r,outward:o}=bb(e,t);function s(i){const a=[];let c=0,u=i,l=t.ties(i),d=!1,f;for(;;){if(nr(),f=r(u,l),f){d||=f.multiple,a.push({time:c,at:f.at});break}const m=t.select(u,l);d||=m.multiple||o&&l.rows===7;const p=zb(u,m.b);if(a.push({time:c,at:p}),m.b===u)break;const g=t.next(u,m.b,l),y=Math.log1p(g.u);if(c+y>n)break;if(!(y>0)||a.length>=65536)return;u=p(y),c+=y,l=g}return{legs:a,multiple:d,repeat:f}}return{plan:s,field:t.field}}function Pb(e,n,t){const r=e.kind==="cube"?_b(e,n):Sb(e,n);function o(u){const l=r.plan(u);if(!l)return;const{legs:d}=l;function f(m){if(m<=0)return u;const p=Math.min(m,n);let g=0,y=d.length;for(;y-g>1;){const h=g+y>>1;d[h].time<=p?g=h:y=h}return d[g].at(p-d[g].time)}return{at:f,...l}}const s=new WeakMap,i=new WeakMap;function a(u){const l=o(u);if(!l)return[];const d=Array.from({length:t+1},(f,m)=>l.at(n*(m/t)));return s.set(d,l),d}function c(u){const l=s.get(u);if(!l)return u;if(l.line)return l.line;const d=l.legs.map(b=>b.time),f=d.at(-1);l.limited||=l.repeat?.corners(n-f,b=>d.push(f+b));const m=t*Math.ceil(18*n/t),p=[],g=[],y=b=>{g.length&&g[g.length-1]>=b||(g.push(b),p.push(l.at(b*n)))};let h=0;for(let b=0;b<=m;b++){for(b%128===0&&nr();h<d.length&&d[h]<=n*(b/m);)y(d[h++]/n);y(b/m)}return i.set(p,g),l.line=p}return{field:r.field,sample:a,line:c,portrait:c,position:(u,l)=>s.get(u)?.at(l)??u[0],fractions:u=>i.get(u),nonuniqueFor:u=>!!s.get(u)?.multiple,drawingLimited:!0,drawingLimitedFor(u){return c(u),!!s.get(u)?.limited}}}function Ob(e,n){const t=n[0],r=n[1]??t,o=n[2];let s=0,i=0;for(const a of t){let c=0;for(const u of r){const l=o?o[0]*e[i++]+o[1]*e[i++]:e[i++];c+=u*l}s+=a*c}return s}function Ib(e,n){const t=n.map(i=>Se(i.length).filter(a=>i[a]>0)),r=Se(n.length).filter(i=>t[i].length===2);if(r.length<2)return;const o=r.map(i=>n[i][t[i][1]]),s=r.length===3?of:[[1,1],[1,-1]];for(const i of s){if(!Fo([i],o))continue;const a=t.map(d=>d.slice());for(const[d,f]of r.entries())i[d]<0&&a[f].reverse();const c=r.filter((d,f)=>i[f]);if(!Nb(e,a,c))continue;const[u,...l]=c;return d=>{for(const f of l){const[m,p]=a[f];d[f][m]=d[u][a[u][0]],d[f][p]=d[u][a[u][1]]}return d.flat()}}}function Nb(e,n,t){const r=e.matrices.map(eo),o=Se(e.corners.length).map(yt(e.kind).actions),s=n.some((i,a)=>i.length===2&&!t.includes(a));for(const i of[0n,1n,2n,3n,4n])for(const a of s?[0n,2n,4n]:[0n]){const c=t.map(d=>{const f=[0n,0n];for(const[m,p]of o.entries()){const g=n[d].indexOf(p[d]);if(g<0)continue;let y=r[d][m];for(let h=0;h<p.length;h++){if(h===d)continue;const b=t.includes(h)?i:a;p[h]===n[h][0]?y*=n[h].length===1?4n:4n-b:p[h]===n[h][1]?y*=b:y=0n}f[g]+=y}return f}),[u,l]=c[0];if(c.some(([d,f])=>u*f!==l*d))return!1}return!0}function Eb(e){const n=Math.min(...e.matrices.flat());if(n<=0)throw new RangeError("Maynard Smith requires strictly positive payoffs.");const t=n<2**-512?2**512:1,r=t===1?e.matrices:e.matrices.map(d=>d.map(f=>f*t)),{groups:o,integrate:s,supportStationary:i}=Do(e,1,t),a=Math.max(...e.matrices.map(d=>Math.max(...d)/Math.min(...d)-1));function c(d){return o.map(({pairs:f},m)=>{const p=d[m],g=p.map(()=>0),y=Ob(r[m],d);for(const{base:h,action:b,gain:k}of f){if(!p[h]||!p[b])continue;const _=k(d),x=_>0?p[h]*(p[b]*_/y):p[b]*(p[h]*_/y);g[h]-=x,g[b]+=x}return g})}function u(d){const f=sn(e,d);return i(d,f)?d.map(()=>0):zr(e,c(f))}function l(d,f,m=1/64){const p=sn(e,d);if(i(d,p))return()=>d;const g=e.kind==="simplex"?mf(e,d):Ib(e,p);return s(d,f,m,p,c,g,{tolerance:2e-11})}return{field:u,solve:l,speed:a}}function $b(e,n,t){const{field:r,solve:o,speed:s}=Eb(e);return{field:r,...lt(n,t,i=>o(i,n),Math.max(18,9*s))}}function jb(e,n,t){const r=Math.log(n)-Math.log(e);let o=0,s=0;return(i,a)=>{const c=o+i,u=s+(Math.abs(o)>=Math.abs(i)?o-c+i:i-c+o);return a&&(o=c,s=u),r+t*(c+u)}}function Tb(e,n){return bf(e,n,"ftrl")}function bf(e,{step:n,iterations:t,noise:r,randomSeed:o},s,i){const{groups:a,coordinates:c,supportStationary:u,supportAlignment:l,split:d}=Do(e);function f(g){const y=sn(e,g);if(u(g,y))return g.map(()=>0);const h=a.map(({pairs:b},k)=>{const _=y[k],x=_.map(()=>0);for(const{base:w,action:v,gain:S}of b){const z=_[w]*_[v]*S(y);x[w]-=z,x[v]+=z}return x});return zr(e,h)}function m(g){const y=sn(e,g);if(!r&&u(g,y))return Array(t+1).fill(g);const h=r?void 0:l(g,y),b=ra(o),k=a.map(({pairs:v},S)=>{const z=y[S],O=v.filter(({base:N,action:E})=>z[N]>0&&z[E]>0),P=O.map(({base:N,action:E})=>jb(z[N],z[E],n));return(N,E,j)=>{const T=j&&r?z.map(()=>r*(b()-.5)*Math.sqrt(12)):void 0;if(!O.length)return z;let Z=!1;const F=O.map(({base:q,action:G,gain:Q},te)=>{const fe=Q(E)+(T?T[G]-T[q]:0);return fe!==0&&(Z=!0),P[te](fe,j)});if(!Z)return h?N.slice():N;if(O.length===1){const{base:q,action:G}=O[0],Q=z.map(()=>0);return Q[q]=Ze(-F[0]),Q[G]=Ze(F[0]),Q}const A=La(F[0],F[1],F[2]),C=$t(A);return A.map(q=>q/C)}}),_=[g];let x=h?d(h(y)):y;function w(v,S){const z=k.map((O,P)=>O(x[P],v,S));return h?d(h(z)):z}for(let v=0;v<t;v++){const S=s==="prox"?w(x,!1):x;x=w(S,!0);const z=c(x);if(v===0&&!r&&i&&z.every((O,P)=>Math.abs(O-g[P])<1e-9)&&i(g))return Array(t+1).fill(g);_.push(z)}return _}const p=g=>g;return{field:f,sample:m,line:p,portrait:p}}function Ab(e,n,t){const r=e.axes.filter((o,s)=>e.low[s]!==e.high[s]);return e.axes.every(({player:o},s)=>{const i=r.filter(a=>t||a.player!==o).length;return n*i*(e.high[s]-e.low[s])<=4})}function Fb(e,n,t){const r=i=>i.map((a,c)=>n[c]-t*a),o=i=>r(e.gains(i)),s=i=>o(e.shares(i)).map((a,c)=>a-i[c]);return{...e,centered:e.centered&&n.every(i=>i===0),vertices:e.vertices.map(r),low:r(e.high),high:r(e.low),gains:o,rate:s}}function yf(e,n,t){const r=sn(e,t).flat();return sn(e,n).flat().every((o,s)=>Math.abs(o-r[s])<=8*Number.EPSILON*Math.max(o,r[s]))}function Cb(e,n){const t=e.supportTies(),{on:r,support:o}=Ra(e,1),s=l=>r(o(sn(e,l))),i=l=>Ab(l,n,e.kind==="simplex"),a=[];let c=!1;function u(l){const d=s(l);if(i(d))return;const f=d.encode(sn(e,l)),m=Fb(d,f,n),{points:p,incomplete:g}=ff(m);(g||!p.length)&&(c=!0);for(const y of p){if(s(y)!==d){c=!0;continue}const h=sn(e,y),b=d.encode(h);if(b.every((_,x)=>Math.abs(_-f[x])<1e-11))continue;const k=d.gains(h).map((_,x)=>b[x]+n*_);if(!Kg(m,b,f)||!k.every((_,x)=>Math.abs(_-f[x])<=1e-10)||!d.gains(d.shares(k)).every(_=>Math.abs(n*_)<=1e-10)){c=!0;continue}a.some(_=>yf(e,y,_))||a.push(y)}}for(const l of t.points)u(l);for(const l of t.sets){const d=s(l.at(.5,.5));i(d)||(c=!0);for(const f of l.points)s(f)!==d&&u(f)}return{extra:a,rest:[...t.points,...a],restSets:t.sets,restIncomplete:c}}function Zb(e,n){let t;const r=()=>t??=Cb(e,n.step),o=c=>r().extra.some(u=>yf(e,c,u)),{rest:s,restSets:i,restIncomplete:a}=n.rest?r():{rest:[],restSets:[]};return{diagnostic:"",rest:s,restSets:i,restIncomplete:a,...bf(e,n,"prox",o)}}function hu(e,n,t,r,o){function s(f){const{gain:m,action:p,base:g}=n[f];return m(t)+(o?o[p]-o[g]:0)}const i=s(0);let a=0,c=1,u=i,l=0;if(e.length===3){const f=s(1),m=s(2),p=[(0-i-f)/3,(i-m)/3,(f+m)/3],g=r===void 0?p:e.map((h,b)=>h+r*p[b]),y=g.findIndex((h,b)=>h<0&&(r!==void 0||e[b]<=0));if(y<0)return g;a=y===0?1:0,c=y===2?1:2,u=y===0?m:y===1?f:i,l=e[y]/2}const d=e.map(()=>0);if(r===void 0)(u>0&&e[a]>0||u<0&&e[c]>0)&&(d[a]=-u/2,d[c]=u/2);else{const f=r*u/2;d[a]=Math.max(0,e[a]+l-f),d[c]=Math.max(0,e[c]+l+f),d[a]||(d[c]=1),d[c]||(d[a]=1)}return d}function vf(e){const n=$t(e);return n===1?e:e.map(t=>t/n)}function wf(e){const n=hf(e,hu);function t(r,o,s){return n.groups.map(({pairs:i},a)=>vf(hu(r[a],i,r,o,s&&r[a].map(s))))}return{...n,update:t}}function Rb(e){if(e.kind==="square"){const[n,t]=e.low;if(n===-t&&e.high[0]===t&&e.high[1]===n)return 2*Math.PI/Math.abs(n)}if(e.kind==="simplex"){const{delta:n,differences:t}=e,r=n(1,0,0);if([0,1,2].every(o=>n((o+1)%3,o,o)===r&&n((o+2)%3,o,o)===-r))return 2*Math.PI/(Math.sqrt(3)*Math.abs(t[1][0][0]))}return 1/0}function Lb(e){const{field:n,speed:t,rates:r,constant:o,update:s,alignFor:i,split:a,coordinates:c}=wf(e),u=Rb(e);function l(d,f,m=1/64){if(n(d).every(z=>z===0))return()=>d;const p=sn(e,d);if(o)return z=>z<=0?d:c(s(p,Math.min(z,f)));const g=i(d,p)??(z=>z.flat());let y=!1,h;const b=To(z=>(z.some(O=>O<0)&&(y=!0),g(r(a(z)))));function k(z,O){if(z===h)return z;const P=O/2;if(O*t<=.25){y=!1;const N=b(z,O);if(N.every((E,j)=>E===z[j])&&r(a(z)).every(E=>E.every(j=>j===0)))return h=z;if(!y&&N.every(E=>E>=0)){const E=b(b(z,P),P);if(!y&&E.every((j,T)=>j>=0&&Math.abs(j-N[T])<=2e-12*Math.max(.001,j,z[T]))){const j=E.map((T,Z)=>Math.max(0,T+(T-N[Z])/15));return g(a(j).map(vf))}}if(O*t<=1e-8)return g(s(a(z),O))}return k(k(z,P),P)}const _=Math.min(f,2*u),x=Aa(d,_,tf(Math.min(m,u/256),_,.25/t),g(p),k,z=>c(a(z)));if(f<=2*u)return x;const w=z=>{const O=Math.min(z,f);return x(O<=2*u?O:u+O%u)},v=e.kind==="square";return $t(d.map(z=>(z-(v?.5:1/3))**2))<=(v?.25:1/6)&&(w.period=u),w}return{field:n,solve:l,speed:t}}function Db(e,n,t){const{field:r,solve:o,speed:s}=Lb(e);return{field:r,...lt(n,t,i=>o(i,n),Math.max(18,9*s))}}function qb(e,{step:n,iterations:t,noise:r,randomSeed:o}){const{field:s,update:i,alignFor:a,split:c,coordinates:u}=wf(e);function l(f){if(!r&&s(f).every(b=>b===0))return Array(t+1).fill(f);const m=ra(o),p=r?()=>r*(m()-.5)*Math.sqrt(12):void 0;let g=sn(e,f);const y=!r&&a(f,g);y&&(g=c(y(g)));const h=[f];for(let b=0;b<t;b++)g=i(g,n,p),y&&(g=c(y(g))),h.push(u(g));return h}const d=f=>f;return{field:s,sample:l,line:d,portrait:d}}function Ub(e,n){if(!e.rest)return{rest:[],restSets:[]};if([Ds,qs,Us,Bs,Gs].includes(e.engine))return{rest:n.ne,restSets:n.sets};const{points:t,sets:r}=n.supportTies();return{rest:t,restSets:r}}const Gb=(e,n)=>{if(e.engine===Ma)return ob(n,e.temp,e.horizon,e.resolution,e.rest);if(e.engine===xa)return Qg(n,e.lambda,e.horizon,e.resolution,e.rest);const t=e.method==="flow"&&e.flow==="custom"?"Custom expressions are saved as text only. Dynamics are unavailable.":e.method==="flow"&&e.flow==="may"&&e.engine!==Ps?"Maynard Smith requires strictly positive payoffs in every cell. Try Prisoner’s Dilemma or edit the game.":e.engine===Io?"Dynamics are unavailable.":"",r=a=>a;if(t)return{diagnostic:t,field:()=>[],sample:()=>[],line:r,portrait:r,rest:[],restSets:[]};if(e.engine===Sa)return Zb(n,e);const o=Ub(e,n);if(e.engine===Gs)return{diagnostic:t,...o,...Pb(n,e.horizon,e.resolution)};if(e.engine===za)return{diagnostic:t,...o,...Tb(n,e)};if(e.engine===Bs)return{diagnostic:t,...o,...qb(n,e)};if(e.engine===Us)return{diagnostic:t,...o,...Db(n,e.horizon,e.resolution)};if(e.engine===Ps)return{diagnostic:t,...o,...$b(n,e.horizon,e.resolution)};if(e.engine===qs)return{diagnostic:t,...o,...pb(n,e.horizon,e.resolution)};if(e.engine===Ds)return{diagnostic:t,...o,...cb(n,e.horizon,e.resolution)};if(e.engine===_a)return{diagnostic:t,...o,...tb(n,e.temp,e.horizon,e.resolution)};if(n.kind==="simplex")return{diagnostic:t,...o,...Ug(n,e.horizon,e.resolution)};if(n.kind==="cube")return{diagnostic:t,...o,...Lg(n,e.horizon,e.resolution)};if(n.kind==="prism")return{diagnostic:t,...o,...Wg(n.gains,e.horizon,e.resolution,e.engine===ka)};const{low:s,high:i}=n;return{diagnostic:t,...o,field:([a,c])=>[a*(1-a)*zn(c,s[0],i[0]),c*(1-c)*zn(a,s[1],i[1])],...Zg(e.horizon,e.resolution,s,i,e.engine===wa)}};function Bb(e=1/0){let n="",t="",r,o;return(s,i=!1)=>{const{game:a,method:c,flow:u,expr:l,lambda:d,temp:f,horizon:m,resolution:p,rule:g,step:y,iterations:h,noise:b,randomSeed:k,rest:_}=s,x=JSON.stringify([a.kind,a.payoffs]);n!==x&&(r=Ag(a),n=x,t="");const w={engine:Pa(a,s),method:c,flow:u,expr:l,lambda:d,temp:f,horizon:m,resolution:p,rule:g,step:y,iterations:h,noise:b,randomSeed:k,rest:_},v=JSON.stringify([w,s.orbits,s.starts]),S=s.p.join(","),z=t!==v||o.timedOut&&(i||o.at!==S)||o.unresolved&&o.at!==S;if(z){const O=Gb(w,r),P=s.orbits&&!O.diagnostic;o={...O,...r,active:P,seeds:s.starts,paths:[],track:[],at:""},t=v}if(o.at!==S){let O=!1;const P=E=>{if(O)return[];const j=o.sample(E);return j.length||(O=!0),e!==1/0&&o.drawingLimited&&o.portrait(j),j},N=Fg(i?1/0:e,()=>({paths:z&&o.active?s.starts.map(P):o.paths,track:o.active?P(s.p):[s.p]}));o=O?{...o,at:S,active:!1,unresolved:!0,paths:[],track:[s.p],nonunique:!1}:N?{...o,at:S,...N,nonunique:!!o.nonuniqueFor&&(o.nonuniqueFor(N.track)||N.paths.some(o.nonuniqueFor))}:{...o,at:S,active:!1,timedOut:!0,paths:[],track:[s.p],nonunique:!1}}return o}}const Jb=W1()??jl(),M={...Jb,...K1(),highlight:0,exportTab:"Plot",data:"Experiment"},{show:Pt,discrete:Xe,end:Ot,history:Et,currentRule:Vb,ink:qa,atTime:Wb}=Ro(M),kf=Bb(4e3);let ne=kf(M);function ea(e=!1){ne=kf(M,e)}const an=()=>M.game.kind,xf=()=>an()==="square",Wt=()=>an()==="prism",mn=()=>an()==="simplex",Ua=()=>xf()||mn(),xn=()=>It[an()][2],_f=()=>M.game.payoffs,Kb=()=>_f().length,po=e=>"("+e.map(n=>me(n,M.precision)).join(", ")+")",Hb=()=>({explore:"Plot",experiment:"Animation",figure:"Style"})[M.mode],Ga=()=>M.mode==="experiment"?"Animation":M[M.mode];let gu=0;function wn(){clearTimeout(gu),gu=window.setTimeout(()=>Dl(M),120)}window.addEventListener("pagehide",()=>Dl(M));function Mf(e){const[n,t]=e.split(".");if(t===void 0)return[M,n];if(n==="style")return[M.styles[M.layer],t];if(n==="p"||n==="axes"||n==="expr")return[M[n],t];throw new Error("Unknown control "+e)}function En(e){const[n,t]=Mf(e);return Reflect.get(n,t)}function Dr(e,n){const[t,r]=Mf(e);e==="group"&&M.group==="custom"&&(M.customList=M.starts),Reflect.set(t,r,n),["group","number","seed","dx","dy","dz","ix","iy"].includes(e)&&(e==="group"&&M.group==="custom"&&(M.starts=M.customList??[M.p.slice()]),M.group==="interior"&&(M.dz=Math.min(M.dz,.49)),M.starts=Os(M),M.highlight=0)}function tr(e){e.style.setProperty("--amount",qi(be((e.valueAsNumber-Number(e.min))/(+e.max-Number(e.min)))))}function Yb({change:e,layerSwitch:n,repaint:t,resetTime:r,transport:o,inspector:s}){function i(b,k,_=e){return Ue("gs-segs",Object.entries(k).map(([x,w])=>ln(De(w,()=>_(b,typeof En(b)=="number"?+x:x),""),String(En(b))===x)))}function a(b,k,_){const x=ln(De(b,_,"gs-switch"),k);return x.append(K("i")),x}function c(b,k,_=e){return a(k,!!En(b),()=>_(b,!En(b)))}function u(b,k=Kr(b)){return a(k,Pt(b),()=>n(b))}const l=(b,k)=>b?K("label","ga-field",K("span","ga-label",b),k):k;function d(b,k,_,x=e,w=""){const v=K("select","cursor-interaction");v.dataset.key=b,rn(v,k||w);for(const[S,z]of Object.entries(_)){const O=K("option","",z);O.value=S,v.append(O)}return v.value=String(En(b)),v.onchange=()=>x(b,typeof En(b)=="number"?+v.value:v.value),l(k,K("span","ga-select",v,Xt("chevron")))}function f(b,k,_,x,w,v,S="any"){const z=K("input");return z.type=_,z.value=String(k),rn(z,b),_==="number"?(z.min=String(w),z.max=String(v),z.step=String(S),z.required=!0):z.maxLength=80,z.onchange=()=>{if(_==="number"&&!z.checkValidity()){z.reportValidity(),z.value=String(k);return}_==="number"&&x(z.valueAsNumber)},z}function m(b,k,_,x,w="any",v=e){const S=f(k,En(b),"number",z=>v(b,z),_,x,w);return S.dataset.key=b,S.onchange=()=>{if(!S.checkValidity()){Jn(k+" must be between "+_+" and "+x+(w===1?" in whole numbers.":".")),S.value=String(En(b));return}const z=S.valueAsNumber,O=()=>Bt.contains(document.activeElement)?document.activeElement:null;z!==En(b)&&(v===e&&!["height","width"].includes(b)?(Dr(b,z),["horizon","temp","lambda","iterations","resolution","step","randomSeed","noise"].includes(b)&&r(),t(),o(),wn(),Jn(),["number","seed","dx","dy","dz","ix","iy","seconds"].includes(b)&&requestAnimationFrame(()=>{const P=O(),N=P?.dataset.key;P?.tagName!=="BUTTON"&&S.isConnected&&(s(),N&&on('[data-key="'+N+'"]')?.focus({preventScroll:!0}))})):v(b,z))},l(k,S)}function p(b,k,_="",x){const w=f(k,En(b),"text",()=>{});return w.placeholder=_,w.dataset.key=b,w.oninput=()=>{Dr(b,w.value),x?x():t(),wn()},l(k,w)}function g(b,k,_,x,w,v){const S=rn(K("input"),k);return S.type="range",S.min=String(_),S.max=String(x),S.step=String(w),S.value=String(En(b)),tr(S),S.dataset.key=b,S.oninput=()=>{tr(S),v(S.valueAsNumber)},S}function y(b,k,_,x,w=1,v="",S){const z=K("output","",En(b)+v);z.dataset.read=b;const O=g(b,k,_,x,w,P=>{Dr(b,P),z.textContent=P+v,S?S():t(),wn()});return K("label","ga-setting",$e(K("span","ga-label",k),z),O)}function h(b,k=Kr(b)){return ln(De("",()=>n(b),"gs-action gs-plain",Pt(b)?"eye":"off",(Pt(b)?"Hide ":"Show ")+k.toLowerCase()),Pt(b))}return{segments:i,switchButton:a,toggle:c,layerToggle:u,label:l,dropdown:d,input:f,num:m,textField:p,range:g,slide:y,eye:h}}const yo=e=>Object.fromEntries(e.map(n=>[n,n]));function zf(e){const n=K("i","ga-marker");return n.dataset.marker=M.styles[e].marker,n.style.color=qa(e),n}function Kr(e){return Xe()&&e==="field"?M.rule==="pg"?"Projection drift":"Replicator drift":Xe()&&e==="rest"?"Fixed points":Zo[e][0]}function Sf(e){return e?"Fixed point search incomplete. Additional points or curves may exist at this step size.":"Rest point search incomplete. Some solutions could not be separated or represented at this precision."}function Pf(e,n,t=!1){if(n.diagnostic)return n.diagnostic;if(n.unresolved)return"Best Response could not resolve the sequence of switches. Try a shorter horizon or a different starting point.";if(n.timedOut)return"Orbit calculation stopped. Try a shorter horizon or fewer starting points.";const{history:r,discrete:o,show:s}=Ro(e);if(r()&&!n.active)return"Enable orbit calculation in Plot → Data to see strategy history.";const i=[];if(n.nonunique&&i.push("Nonunique solutions. GameSeer shows one reproducible trajectory per starting point."),n.active&&n.drawingLimited){const a=c=>n.drawingLimitedFor?.(c,r()||t)??!0;(s("trace")&&a(n.track)||!r()&&s("orbits")&&n.paths.some(a))&&i.push(e.method==="flow"&&e.flow==="br"?e.game.kind==="cube"?"GameSeer approximates very rapid cycles and omits some turns from the drawing. Shorten the time horizon for more detail.":"Some rapid switches may be missing from the drawing. Playback positions and CSV samples use the full solution.":"Fast motion may be undersampled. Shorten the time horizon for more detail.")}return!r()&&e.rest&&s("rest")&&n.restIncomplete&&i.push(o()?"Some fixed points may be missing. See Plot → Data.":"Some rest points may be missing. See Plot → Data."),i.join(" ")}function Xb(e,n){const{discrete:t}=Ro(e);switch(e.data){case"Experiment":return"Open this file in GameSeer to restore the experiment.";case"Payoffs":return"Includes the game name, dimensions and applied payoff arrays.";case"Trajectory":return n.unresolved?Pf(e,n):n.timedOut?"Calculation stopped. Run again to export the complete trajectory.":n.active?t()?"Includes the initial point and every iteration.":"Includes the initial point and "+e.resolution+" equally spaced samples. Rapid motion may fall between samples.":n.diagnostic||"Enable Orbits in Plot → Data to export a trajectory.";case"Points":return e.rest?n.diagnostic?"Nash equilibria are included. "+n.diagnostic:n.restIncomplete?Sf(t()):t()?"Includes Nash equilibria and fixed points of the update with zero noise.":"Includes Nash equilibria and rest points of the selected dynamics.":"Nash equilibria are included. Enable "+(t()?"Deterministic fixed points":"Rest points")+" in Plot → Data to include those results."}}function bs(e){let n="";for(const[t,r]of e){const o=Number(t),s=Number(o.toPrecision(12));s&&(n+=(s<0?n?" − ":"−":n?" + ":"")+(Math.abs(s)===1&&r?"":Math.abs(s))+r)}return n||"0"}function Qb(){return ne.binaryGains.map((e,n)=>{const t=xn().filter((a,c)=>n!==c),r=e[0],o=t.length===1?e[1]:e[2],s=e[1],i=e[3];return bs([...t.length===2?[[r-o-s+i,t.join("")]]:[],[o-r,t[0]],...t.length===2?[[s-r,t[1]]]:[],[r,""]])})}function ey(){const e=Ue("ga-eq"),n=Xe()?M.rule:M.flow;function t(a,c=!1){const u=Ue("ga-block"+(c?" ga-subblock":""));for(const[l,d]of a)u.append(Gi(K("i"),l+(n==="br"&&!c?" ∈":" =")),Gi(K("span","ga-math"),d));e.append(u)}const r=a=>({x:"ẋ",y:"ẏ",z:"ż",p:"ṗ",q:"q̇",r:"ṙ"})[a];function o(a,c,u){const l=a+"(1 − "+a+")",d="ℓ("+a+")";switch(n){case"rep":return l+" "+c;case"may":return l+" "+c+" / "+u;case"entropy":return l+" ["+c+" − λ "+d+"]";case"imit":return"σ("+d+" + "+c+"/T) − "+a;case"logit":return"σ("+c+"/T) − "+a;case"br":return"B("+c+") − "+a;case"smith":return"(1 − "+a+") ["+c+"]₊ − "+a+" [−"+c+"]₊";case"bnn":return"(1 − "+a+")² ["+c+"]₊ − "+a+"² [−"+c+"]₊";case"projection":return"Π_{T("+a+")}("+c+" / 2)";case"pg":return"Π_{[0,1]}("+a+" + η "+c+" / 2)";case"ftrl":return d+" + η "+c;case"prox":return d+" + η "+c+"^+";default:return""}}function s(a,c,u){return[n==="pg"?a+"⁺":Xe()?"ℓ("+a+"⁺)":r(a),o(a,c,"ū"+["₁","₂","₃"][u])]}if(!Wt()&&!mn()){const a=Qb(),c=xn().map(u=>"Δv_"+u);t(xn().map((u,l)=>s(u,c[l],l))),t(a.map((u,l)=>[c[l],u]),!0)}else{const[a]=ne.matrices,c=mn()?Se(3).map(p=>bs(xn().map((g,y)=>[a[3*p+y],g]))):Se(3).map(p=>bs([[a[2*p+1]-a[2*p],"y"],[a[2*p],""]])),u=mn()?xn():["p","q","(1 − p − q)"],l=["₁","₂","₃"],d=u.map((p,g)=>p+"u"+l[g]).join(" + "),f=xn().slice(0,mn()?3:2).map((p,g)=>{const y=l[g],h=Xe()?p+"⁺":r(p);switch(n){case"rep":case"may":return[h,p+" (u"+y+" − ū)"+(n==="may"?" / ū":"")];case"entropy":return[h,p+" (v"+y+" − v̄)"];case"bnn":return[h,"g"+y+" − "+p+" Σⱼ gⱼ"];case"smith":return[h,"Σⱼ (mⱼ g"+y+"ⱼ − "+p+" gⱼ"+y+")"];case"br":return[h,"BR(u)"+y+" − "+p];case"projection":return[h,"[Π_{T(m)}(u)]"+y];case"pg":return[h,"[Π_Δ(m + η u)]"+y];default:return[h,"w"+y+" / Σⱼ wⱼ"+(Xe()?"":" − "+p)]}});Wt()&&f.push(s("y","Δv_y",1)),t(f);const m=l.map((p,g)=>["u"+p,c[g]]);if(["rep","may","bnn"].includes(n)&&m.push(["ū",d]),n==="entropy"&&m.push(["vᵢ","uᵢ − λ log mᵢ"],["v̄",d.replaceAll("u","v")]),(n==="imit"||n==="logit")&&m.push(["wᵢ",(n==="imit"?"mᵢ ":"")+"exp(uᵢ / T)"]),n==="bnn"&&m.push(["gᵢ","[uᵢ − ū]₊"]),n==="smith"&&m.push(["gᵢⱼ","[uᵢ − uⱼ]₊"]),(n==="ftrl"||n==="prox")&&m.push(["wᵢ","mᵢ exp(η "+(n==="prox"?"u_i^+":"uᵢ")+")"]),ne.kind==="prism"){const[p,g,y]=ne.gains.g;m.push(["Δv_y",bs([[p-y,"p"],[g-y,"q"],[y,""]])])}t(m,!0),(["entropy","imit","smith","projection"].includes(n)||Xe())&&e.append(Ie(mn()?"m = (p, q, r)":"m = (p, q, 1 − p − q)"))}const i=M.game.coordinates.split(",");return e.append(Ie(xn().map((a,c)=>a+" = Pr("+i[c][0].toUpperCase()+i[c].slice(1)+")").join("  ·  "))),!mn()&&["entropy","imit","ftrl","prox"].includes(n)&&e.append(Ie("ℓ(t) = log(t / (1 − t))")),n==="projection"&&e.append(Ie("Π projects onto the tangent cone T. A share at zero can grow but cannot decrease.")),n==="br"&&(mn()||e.append(Ie("B(d) is {0} for d < 0, [0, 1] for d = 0 and {1} for d > 0.")),(mn()||Wt())&&e.append(Ie("BR(u) contains all mixtures over actions with maximal payoff. Its components use the same mixture.")),e.append(Ie("At ties, GameSeer chooses the closest admissible target in full strategy shares. Nash equilibria stay fixed."))),n==="pg"&&e.append(Ie(Wt()||mn()?"Π is Euclidean projection. Δ is the probability simplex.":"Π clips each share to [0, 1].")),n==="entropy"&&e.append(Ie("Setting λ to 0 recovers the replicator dynamics.")),!mn()&&["logit","imit"].includes(n)&&e.append(Ie("σ(t) = 1 / (1 + exp(−t))")),["smith","bnn"].includes(n)&&e.append(Ie("[a]₊ = max(a, 0)")),e}function ny(e,n){const{input:t,dropdown:r,eye:o,label:s,segments:i,range:a,num:c,textField:u,toggle:l,layerToggle:d}=e,{open:f,toTab:m,toggleFly:p,change:g,update:y,inspector:h,resetTime:b,repaint:k}=n;let _=an(),x=[],w="",v=null,S={adjT:6};const z=()=>v?.kind??an();let O=0,P=0;const N=()=>M.game.preset??M.game,E=new Map;function j(D=!1){D?E.clear():E.set(N(),{game:M.game,heading:M.heading,axes:M.axes,expr:M.expr,p:M.p,file:M.file}),v=null,O=0,x=[],M.customList=void 0}function T(D){if(v=null,D==="games")_=an();else{if(D==="new"){const U="Untitled "+It[_][0],ee=new Set([M.game.name,...Array.from(E.values(),B=>B.game.name)]);let W=U;for(let B=2;ee.has(W);B++)W=U+" ("+B+")";v=j1(_,W)}w=(v??M.game).name,x=structuredClone((v??M.game).payoffs),P=v?0:O,S={adjT:M.game.kind==="cube"?M.game.adjT??6:6}}}const Z=(D=an())=>({R:D==="square"||D==="cube"?["Top","Bottom"]:["Top","Middle","Bottom"],C:D==="simplex"?["Left","Center","Right"]:["Left","Right"],T:["Front","Back"]});function F(D){const U=M.mode;A(D),m(U==="explore"?"Game":Ga())}function A(D){if(D===N())return;b(),j();const U=E.get(D);M.horizon===Zi(M.game.preset)&&(M.horizon=Zi(typeof D=="string"?D:D.preset)),M.game=U?.game??(typeof D=="string"?Li(D):D),M.file=U?.file??Zr(M.game.name),M.axes=U?.axes??[...xn()],M.heading=U?.heading??"",M.expr=U?.expr??xn().map(()=>""),M.p=U?.p??(typeof D=="string"?ot[D].p.slice():{square:[.64,.86],prism:[.2,.35,.6],cube:[.46,.79,.4],simplex:[.5,.2,.3]}[D.kind]),Object.assign(M,{group:"sample",highlight:0,...va(an()),eqIndex:60,view:"phase"}),M.starts=Os(M)}function C(){const D=Ue("ga-games");for(const[W,[B,he,,ve]]of Object.entries(It)){const Pe=Ne(null,"svg",{viewBox:W==="prism"?"0 0 40 40":"0 0 40 33","aria-hidden":!0});Ne(Pe,"path",{d:ve,stroke:"currentColor","stroke-width":1.45,fill:"none","stroke-linejoin":"round"});const Qe=De("",()=>{_=W,h()},"");Qe.append(Pe,K("span","",B)),Me(Qe,"data-tooltip",he),D.append(ln(Qe,_===W))}oe(Ae("Game type"),D,bt("New game",()=>f("new"),"edit"));const U=new Set;for(const{game:W}of E.values())!W.preset&&W.kind===_&&U.add(W);if(!M.game.preset&&an()===_&&U.add(M.game),U.size){const W=Ue("ga-list");for(const B of U){const he=De(B.name,()=>F(B),"");he.append(Xt(B===M.game?"check":"caret")),W.append(ln(he,B===M.game))}oe(Ae("Your games"),W,Ie("Save each game to reopen it in another session."))}const ee=Ue("ga-list");for(const W of Object.keys(ot))if(ot[W].shape===_){const B=ot[W],he=W===M.game.preset?M.game:E.get(W)?.game,ve=De((he?.name??B.name)+(he&&Br(he)?" · edited":""),()=>F(W),"");ve.append(Xt(W===M.game.preset?"check":"caret")),ee.append(ln(ve,W===M.game.preset))}oe($e(Ae("Examples"),Ie(It[_][1])),ee),_===an()&&oe(De("Edit current game",()=>f("edit"),"ga-soft","edit")).classList.add("ga-bottom")}function q(D){return(D<0?"−":D>0?"+":"")+Math.abs(D)}function G(D,U){U?P=D:O=D,ui(".ga-faces button").forEach((ee,W)=>ln(ee,W===D));for(const ee of ui(".ga-matrices table"))ee.inert=Number(ee.dataset.face)!==D}function Q(D=!1){if((D?z():an())!=="cube")return null;const U=rn(Ue("gs-segs ga-faces"),"Player 3 action");return Me(U,"role","group"),Z("cube").T.forEach((ee,W)=>{U.append(ln(De(ee,()=>G(W,D),""),W===(D?P:O)))}),U}function te(D=-1,U=0){const ee=D>=0,W=ee?z():an(),B=W==="cube",he=ee?x:_f(),{payoffIndex:ve}=yt(W),{R:Pe,C:Qe,T:en}=Z(W),Hn=B?en[U]:"",Pn=ee?"Player "+(D+1)+" payoffs":"Payoffs",Tn=rn(K("table","gs-pay"+(ee?" ga-editgrid":"")),Pn+(B?" · "+Hn:""));B&&(Tn.dataset.face=String(U),Tn.inert=U!==(ee?P:O));const yn=K("th");Me(yn,"aria-hidden",!0);const Te=(nn,Ir)=>{const pt=K("th","",nn);return pt.scope=Ir,pt},xt=K("tbody");Tn.append(K("thead","",K("tr","",yn,Qe.map(nn=>Te(nn,"col")))),xt);for(let nn=0;nn<Pe.length;nn++){const Ir=K("tr","",Te(Pe[nn],"row"));for(let pt=0;pt<Qe.length;pt++){const Yn=ve(nn,pt,U),On=K("td");if(ee){const Xn="Player "+(D+1)+", "+Pe[nn]+", "+Qe[pt]+(B?", "+Hn:""),An=t(Xn,he[D][Yn],"number",()=>{},-999,999);An.onchange=null,An.oninput=()=>{x[D][Yn]=An.checkValidity()?An.valueAsNumber:NaN},On.append(An)}else if(mn())On.append(q(he[0][Yn]));else if(B)On.className="ga-triple",On.append("("),he.forEach((Xn,An)=>{An&&On.append(", "),On.append(K("span","",String(Xn[Yn]).replace("-","−")))}),On.append(")");else{const Xn=q(he[0][Yn]),An=q(he[1][Yn]);On.append(K("b","",Xn),", ",K("em","",An)),Xn.length+An.length>8&&(On.style.fontSize=".86em")}Ir.append(On)}xt.append(Ir)}return Tn}function fe(D=-1){return(D>=0?z():an())!=="cube"?te(D):Ue("ga-matrices",te(D,0),te(D,1))}function je(){if(v||M.game.preset!=="adjacent")return;const D=s("t",t("Parameter t",S.adjT,"number",ee=>{S.adjT=ee},-100,100)),U=De("Fill from parameter",()=>{x=structuredClone(ot.adjacent.a),x[2][6]=S.adjT,h()},"ga-soft","matrix");oe(Ae("Game parameter"),vn(D,U))}function qe(D){const U=K("i","ga-player");return U.dataset.player=String(D+1),Me(U,"aria-hidden",!0),U}function ft(){const D=t("Game name",w,"text",()=>{});D.required=!0,D.oninput=()=>{w=D.value},oe(s("Game name",D),Q(!0)),je();for(let U=0;U<x.length;U++){const ee=Ae(x.length===1?"Payoff matrix":"Player "+(U+1)+" payoffs");x.length!==1&&ee.prepend(qe(U)),oe(ee,fe(U))}oe(vn(De(v?"Zero payoffs":M.game.preset?"Preset":"Revert",()=>{const U=v??(M.game.preset?Li(M.game.preset):M.game);x=structuredClone(U.payoffs),v||(w=U.name),S={adjT:6},h()}),De("Randomize",()=>{x=x.map(U=>U.map(()=>Math.floor(Math.random()*9)-4)),h()},"ga-soft","dice")),vn(De("Cancel",()=>f(v?"new":"edit")),bt(v?"Create game":"Apply",Ge)),Ie("Save applies these edits and downloads the experiment as JSON."))}function Ge(){const D=w.trim()||v?.name||"";if(!Ol.safeParse(D).success)return Jn("Enter a game name of 1–80 characters."),!1;if(x.flat().some(B=>!Number.isFinite(B))){Jn("Complete every payoff field with a number between −999 and 999.");const B=on(".ga-editgrid input:invalid"),he=B?.closest("table");return he?.inert&&G(Number(he.dataset.face),!0),B?.focus(),!1}const U=!!v,ee=structuredClone(x),W=U||JSON.stringify(M.game.payoffs)!==JSON.stringify(ee);return v&&A(v),O=P,(U||D!==M.game.name&&[Zr(M.game.name),"gameseer",M.game.name,""].includes(M.file))&&(M.file=Zr(D)),M.game.name=D,M.game.payoffs=ee,M.game.kind==="cube"&&M.game.preset==="adjacent"&&(M.game.adjT=S.adjT),W&&(M.group==="sample"&&(M.starts=Os(M)),b()),m("Game"),!0}function Sn(D){b(),M.p=D.slice(),Ft(),k(),wn()}function Ft(){for(const ee of ui("[data-coordinate]")){const W=Number(ee.dataset.coordinate),B=M.p[W];ee!==document.activeElement&&ee.valueAsNumber!==B&&(ee.value=ee.type==="number"?me(B,5).toFixed(Math.max(2,String(me(B,5)).split(".")[1]?.length||0)):String(B)),ee.type==="range"&&tr(ee)}const D=on("[data-third]");D&&(D.textContent=String(me(1-M.p[0]-M.p[1],4)));const U=on("[data-live-result]");U&&(U.textContent=po(M.p))}function kt(D=!1){const U=Ue("gs-sliders"),ee=Ae("Initial point");ee.prepend(K("i","gs-point")),xn().forEach((ve,Pe)=>{const Qe=K("span","",ve,K("sub","","0")),en=Tn=>{const yn=M.p.slice();if(yn[Pe]=Tn,Wt()&&Pe<2&&yn[0]+yn[1]>1&&(yn[1-Pe]=1-Tn),mn()){const Te=(Pe+1)%3,xt=(Pe+2)%3,nn=yn[Te]+yn[xt];yn[Te]=be(me((1-Tn)*(nn>0?yn[Te]/nn:.5),6),0,1-Tn),yn[xt]=Math.max(0,1-Tn-yn[Te])}Sn(yn)},Hn=a("p."+Pe,"Initial "+ve,0,1,.001,en),Pn=t("Initial "+ve+" value",M.p[Pe].toFixed(2),"number",en,0,1);Pn.oninput=()=>{Pn.checkValidity()&&en(Pn.valueAsNumber)},Pn.onblur=()=>{Pn.value=String(me(M.p[Pe],5))},Pn.onchange=()=>{Pn.checkValidity()||(Pn.value=String(M.p[Pe]))},Hn.dataset.coordinate=String(Pe),Pn.dataset.coordinate=String(Pe),U.append(Ue("gs-start",Qe,Hn,Pn))});const W=K("output");W.dataset.third="";const B=Wt()?Ie(["Pr("+Z().R[2]+") = 1 − p",K("sub","","0")," − q",K("sub","","0")," = ",W]):null,he=$e(ee,D?rn(tn("Settings",()=>m("Points"),"settings"),"Settings for initial points"):tn("Random",()=>{const ve=xn().map(()=>me(Math.random(),2));Wt()&&ve[0]+ve[1]>1&&(ve[0]=me(1-ve[0],2),ve[1]=me(1-ve[1],2)),Sn(mn()?yt(an()).safe(ve):ve)},"dice"));oe(he,U,B),Ft()}const no=()=>M.flow==="may"?ya:vl;function Ct(){const D=mn()?null:Ue("ga-players",Se(Kb()).map(B=>K("span","",qe(B),"Player "+(B+1))));oe($e(Ae("Payoff matrix"),tn("Edit",()=>f("edit"),"edit")),Ue("ga-paywrap",Q(),fe(),D)),oe($e(Ae("Dynamics"),rn(tn("Settings",()=>m("Dynamics"),"settings"),"Settings for dynamics")),Xe()?r("rule","",zs,g,"Learning rule"):r("flow","",no(),g,"Dynamics")),kt(!0);const U=De(ne.ne.length===1&&!ne.sets.length?"Nash equilibrium":"Nash equilibria",()=>m("Analysis"),"");U.prepend(zf("ne"));const ee=ne.sets.find(B=>B.region===ne.kind),W=ee?ee.name:ne.sets.length?ne.ne.length?ne.ne.length===1&&ne.sets.length===1&&!ne.sets[0].area?ne.sets[0].name==="Nash curve"?"1 point + curve":"1 point + segment":ne.ne.length+" isolated + continuum":"Continuum":ne.ne.length===1&&Ua()?mn()&&ne.ne[0].every(B=>B===1/3)?"(⅓, ⅓, ⅓)":po(ne.ne[0]):ne.ne.length?ne.ne.length+" shown":"None found";oe(Ue("ga-nash",U,K("span",ne.sets.length?"ga-count":"",W),o("ne"))).classList.add("ga-bottom")}function Pr(){const D=Xe(),U=!D&&M.flow==="custom";oe(Ue("ga-mode",K("span","ga-label","Time"),i("method",{flow:"Continuous",steps:"Discrete"})),D?r("rule","Learning rule",zs):r("flow","Dynamics",no())),D?oe(vn(c("step","Step size η",1e-4,2),c("iterations","Iterations",1,1e3,1)),vn(c("noise","Noise amplitude",0,10),c("randomSeed","Seed",1,9999,1))):(U&&oe(Ae("Vector field"),...xn().map((ee,W)=>u("expr."+W,"V"+ee,M.game.preset==="pennies"&&!Br(M.game)?W===0?"x (1−x) (4y−2)":"y (1−y) (2−4x)":"Component "+ee)),_t("Expression editor only. Inputs stay unevaluated.")),oe(M.flow==="entropy"?c("lambda","Regularization weight λ",0,100):["logit","imit"].includes(M.flow)?c("temp","Temperature T",.01,100):null,vn(c("horizon","Time horizon",.1,100),c("resolution","Samples",50,Nl,1)))),U||oe(Ae(D?"Update rule":"Equations of motion"),ey()),oe($e(tn("Calculation options",()=>m("Analysis"),"settings"),bt("Update graph",()=>{b(),y(),Jn(U?"Custom field stored for this experiment.":"Plot refreshed at the initial point.")}))).classList.add("ga-bottom")}function Un(D){return D.trim().replaceAll("{","").replaceAll("}",`
`).split(/[\n;]+/).map(ee=>ee.replace(/^[,\s]+|[,\s]+$/g,"")).filter(Boolean).map(ee=>ee.split(/[,\s]+/).map(Number))}function ir(){kt();const D={sample:"Example points",single:"Highlighted point only",grid:"Regular grid",interior:"Interior grid",random:"Random points",custom:"Custom list"},U=oe($e(Ae("Additional initial points"),o("start")),r("group","",D,g,"Initial point generator"));if(M.group==="random"&&U.append(vn(c("number","Count",1,ht,1),c("seed","Seed",1,9999,1)),tn("Resample",()=>g("seed",M.seed%9999+1),"dice")),["grid","interior"].includes(M.group)){const W=M.group==="interior",B=xn().slice(0,mn()?2:3).map((he,ve)=>c((W?["ix","iy","dz"]:["dx","dy","dz"])[ve],"d"+he,.025,W?.49:1));U.append(vn(...B.slice(0,2))),B.length>2&&U.append(vn(...B.slice(2))),W&&U.append(Ie("Half-step offsets · spacing 2d"))}if(M.group==="custom"){const W=rn(K("textarea"),"Custom initial points");W.rows=3,W.maxLength=ht*100,W.value=M.starts.map(B=>B.join(", ")).join(`
`),U.append(Ie("One point per line · "+xn().join(", ")),W,vn(De("Add current",()=>{if(Un(W.value).length>=ht)return Jn("The list can contain up to "+ht+" points.");W.value+=(W.value.trim()?`
`:"")+M.p.join(", ")}),bt("Apply list",()=>{const B=Un(W.value);if(B.length>ht||!B.every(yt(an()).validPoint))return Jn("Use up to "+ht+" valid points in "+xn().length+" coordinates"+(Wt()?" with p + q ≤ 1.":mn()?" with p + q + r = 1.":"."));M.starts=B,M.highlight=0,y()})))}const ee=ne.seeds.length;if(ee){M.highlight=be(M.highlight,0,ee-1);const W=Object.fromEntries(ne.seeds.map((B,he)=>[he,he+1+"   "+po(B)]));oe($e(Ae("Highlight a point"),Ie(ee+(ee===ht?" points (max)":" points"))),vn(r("highlight","",W,(B,he)=>{M.highlight=Number(he),Sn(ne.seeds[M.highlight]),h()},"Point index"),De("Use point",()=>{Sn(ne.seeds[M.highlight]),h()})),M.group!=="custom"?tn("Edit as a list",()=>{M.group="custom",M.highlight=0,y()},"edit"):null)}oe($e(tn("Orbit settings",()=>m("Dynamics"),"settings"),tn("Show layers",()=>p("layers"),"layers"))).classList.add("ga-bottom")}function Gn(D){if(!D.length)return Ie("No points found.");const U=Ue("ga-coords"),ee=W=>De(po(W),()=>Sn(W),"ga-soft","target","Use as initial point");if(U.append(...D.slice(0,12).map(ee)),D.length>12){const W=De("Show "+(D.length-12)+" more",()=>{const B=D.slice(12).map(ee);W.replaceWith(...B),B[0].focus()});U.append(W)}return U}function Or(D,U=!1){const ee=U&&Xe(),W=Fl(D.name,ee);if(D.region===ne.kind)return Ue("ga-point-set",$e(K("h3","",W),Ie(D.formula)));let B=M.eqIndex,he=B;const ve=()=>D.at(B/100,D.area?he/100:void 0),Pe=a("eqIndex",D.area?W+" first coordinate":ee?"Point on fixed set":U?"Point on rest segment":"Point on equilibrium curve",0,100,1,en=>{B=en,M.eqIndex=en,Sn(ve())}),Qe=D.area?a("eqIndex",W+" second coordinate",0,100,1,en=>{he=en,Sn(ve())}):null;return Ue("ga-point-set",$e(K("h3","",W),Ie(D.formula)),...(D.equations??[]).map(en=>Ue("ga-formula",en)),Pe,Qe)}function to(){oe(Ae("Calculate"),Ue("ga-border",l("orbits","Orbits"),d("field"),l("rest",Xe()?"Deterministic fixed points":"Rest points")),l("live","Live coordinates")),oe($e(Ae("Nash equilibria"),o("ne")),ne.ne.length||!ne.sets.length?Gn(ne.ne):null,...ne.sets.map(U=>Or(U))),M.rest&&oe($e(Ae(Kr("rest")),o("rest")),ne.restIncomplete?_t(Sf(Xe())):null,ne.diagnostic?Ie("Unavailable for this choice of dynamics."):ne.rest.length||!ne.restSets.length&&!ne.restIncomplete?Gn(ne.rest):null,...ne.restSets.map(U=>ne.sets.includes(U)?U.region===ne.kind?Ie(Xe()?"Every point is fixed.":"Every point is at rest."):Ie("Includes the "+U.name+" · "+U.formula):Or(U,!0))),ne.sets.some(U=>U.region===ne.kind)&&kt();const D=K("output","",po(M.p));D.dataset.liveResult="",oe(Ue("ga-line ga-numbers","Initial point",D,r("precision","Decimals",{2:"2",3:"3",4:"4",5:"5",6:"6"})),tn("View data",()=>{M.exportTab="Data",f("export")},"export")).classList.add("ga-bottom")}return{startEditor:T,editorKind:z,applyEditor:Ge,leaveGame:j,shapeChoice:C,payoffEditor:ft,gamePage:Ct,dynamicsPage:Pr,pointsPage:ir,analysisPage:to,movePoint:Sn}}function ty(e,n){const{open:t,toTab:r,toggleFly:o,change:s,update:i,repaint:a}=n,{segments:c,toggle:u,layerToggle:l,label:d,dropdown:f,input:m,num:p,textField:g,slide:y,eye:h}=e;function b(){const w=Ue("ga-layout"),v=M.width/M.height,S=()=>M.width>=M.height?me(M.width/M.height,2)+" ∶ 1":"1 ∶ "+me(M.height/M.width,2),z=u("locked","Lock aspect ratio"),O=K("output","",S());z.classList.add("ga-locked"),rn(z,"Lock aspect ratio"),z.insertBefore(O,z.lastChild);const P=Oo[M.format],N=P[1]===M.width&&P[2]===M.height?M.format:"custom";for(const[T,[Z,F,A]]of Object.entries(Oo)){const C=De("",()=>{if(T!=="custom"){const q=M.locked?me(F/v,3):A;if(q<30||q>500)return Jn("Unlock the aspect ratio to fit this width within the 30–500 mm height range.");M.width=F,M.height=q}M.format=T,i()},"");C.dataset.layout=T,C.append(K("i"),K("span","",Z,K("small","",T==="custom"?"Set size":F+" × "+A))),w.append(ln(C,T===N))}const E=m("Width (mm)",M.width,"number",()=>{},30,500),j=m("Height (mm)",M.height,"number",()=>{},30,500);for(const T of[E,j])T.oninput=()=>{if(!T.checkValidity())return;const Z=T===E?T.valueAsNumber:M.locked?me(T.valueAsNumber*v,3):M.width,F=T===j?T.valueAsNumber:M.locked?me(T.valueAsNumber/v,3):M.height;if(Math.min(Z,F)<30||Math.max(Z,F)>500)return Jn("Both dimensions must be between 30 and 500 mm.");Jn(),M.width=Z,M.height=F,M.format="custom";for(const A of w.querySelectorAll("button"))ln(A,A.dataset.layout===M.format);E!==T&&E.valueAsNumber!==Z&&(E.value=String(Z)),j!==T&&j.valueAsNumber!==F&&(j.value=String(F)),O.textContent=S(),wn()},T.onchange=()=>{const Z=T===E?M.width:M.height;T.valueAsNumber!==Z&&(T.value=String(Z),Jn("Both dimensions must be between 30 and 500 mm."))};oe(Ae("Canvas size"),w,vn(d("Width (mm)",E),d("Height (mm)",j)),z,y("padding","Margins",0,18,1,"%")),oe(Ae("Appearance"),f("background","",yo(["Paper","Ivory","Transparent"]),s,"Background"),u("mono","Monochrome"),u("caption","Include game and dynamics"),tn("Use figure defaults",()=>{Object.assign(M,$l(M.game.kind)),i()},"rewind","Restore the camera, layout, drawing styles and export settings")),oe($e(tn("Plot layers",()=>o("layers"),"layers"),bt("Export options",()=>t("export"),"export"))).classList.add("ga-bottom")}function k(){const w=u("labels","Show title");oe(Ae("Plot text"),g("heading","Title","Untitled plot",()=>{M.heading.trim()&&(M.labels=!0,ln(w,!0)),a()}),Ie("Use _ for subscripts and ^ for superscripts, as in x_0 or p^{12}."),w),Et()?oe(u("axisLabels","Axis labels"),vn(g("timeAxis","X axis",Xe()?"Iteration":"Time"),g("probAxis","Y axis","Probability")),u("ticks","Tick labels"),p("ytick","Grid spacing y",.05,1)):xf()?oe(u("axisLabels","Axis labels"),vn(g("axes.0","X axis","x"),g("axes.1","Y axis","y")),u("ticks","Tick labels"),vn(p("xtick","Grid spacing x",.05,1),p("ytick","Grid spacing y",.05,1))):oe(p("xtick","Grid spacing",.05,1),Ae("Strategy history"),Ie("Variable names"),vn(...xn().map((v,S)=>g("axes."+S,v,v)))),Et()||oe(l("payoffLabels")),oe(y("points","Type size",8,20,.5," pt"))}function _(){const w=M.layer,v=M.styles[w],S=["ne","rest","start","tracker"].includes(w),z=["payoffLabels","weight"].includes(w),O=Object.fromEntries(Object.keys(Zo).map(Z=>[Z,Kr(Z)])),P=ne.diagnostic&&["trace","orbits","field","rest","tracker"].includes(w)?"Unavailable for this choice of dynamics.":!M.orbits&&["orbits","trace","tracker"].includes(w)||!M.rest&&w==="rest"?"Calculation disabled in Plot → Data":"";oe($e(Ae("Plot element"),h(w,O[w])),f("layer","",O,s,"Plot element"),P?Ie(P):w==="tracker"&&Pt(w)?Ie("The marker shows the current position."):null,w==="trace"&&!Et()?u("style.initial","Show initial point"):null);const N=Ue("gs-palette"),E=["nbRed","nbGreen","nbBlue","purple","black","custom"];E.includes(v.ink)||E.unshift(v.ink);for(const Z of E){const F=De("",()=>{M.mono=!1,v.scheme="Flat",s("style.ink",Z)},"","check",Ri[Z]);F.dataset.paint=Z,F.style.setProperty("--sw",Z==="custom"?v.custom:Le(Z)),N.append(ln(F,Z===v.ink))}let j=null;if(v.ink==="custom"){const Z=rn(K("input","cursor-interaction"),"Custom color");Z.type="color",Z.value=v.custom;const F=rn(K("input"),"Hex color");F.type="text",F.maxLength=7,F.value=v.custom.toUpperCase(),F.spellcheck=!1;const A=N.lastElementChild,C=q=>{v.custom=q,M.mono=!1,v.scheme="Flat",A.style.setProperty("--sw",q),a(),wn()};Z.oninput=()=>{F.value=Z.value.toUpperCase(),C(Z.value)},F.oninput=()=>{const q="#"+F.value.replace(/^#/,"");/^#[0-9a-f]{6}$/i.test(q)&&(Z.value=q,C(q))},F.onblur=()=>{F.value=v.custom.toUpperCase()},j=Ue("ga-line ga-swatch-row",Ie("Custom"),Z,F)}const T=w==="response";oe($e(Ae(z?"Text color":"Color"),Ie(M.mono?"Monochrome":v.scheme==="Flat"?Ri[v.ink]:v.scheme+" · time")),N,j,["trace","orbits"].includes(w)?c("style.scheme",{Flat:"Uniform",Ocean:"Ocean",Solar:"Solar"}):null,y("style.alpha","Opacity",0,100,1,"%"),T?y("style.size","Head size",5,26,1," pt"):y("style.size",S?"Marker size":z?"Text size":"Line weight",S?1:z?9:.25,S?13:z?20:5,S||z?.5:.25," pt"),S?f("style.marker","Symbol",{ring:"Open circle",disc:"Filled circle",diamond:"Diamond",square:"Square"}):z||T?null:c("style.dash",{solid:"Solid",dashed:"Dashed",dotted:"Dotted"})),oe(u("mono","Monochrome"),$e(tn("Restore style",()=>{Object.assign(M.styles[w],kl()[w],{show:Pt(w)}),i()},"rewind"),tn("Layers",()=>o("layers"),"layers"))).classList.add("ga-bottom")}function x(){oe($e(Ae("Orbit arrows"),tn("Line styles",()=>{M.layer="orbits",r("Style")},"edit")),y("heads","Arrowheads per orbit",0,6),y("tip","Head size",3,18,.5," pt"),y("position","Position in segment",.05,.95,.01),u("stagger","Stagger across orbits")),oe($e(Ae(Kr("field")),h("field")),c("origin",{grid:"Uniform grid",seeds:"Initial points"}),M.origin==="grid"?y("density","Grid density",5,23,2):null,y("length","Vector length",4,32,1," pt"),y("vectorTip","Vector head size",2,18,.2," pt"),u("normalize","Normalize vectors"));const w=oe($e(Ae("Preference arrows"),h("response"))),v=rn(K("input"),"Preference arrow size"),S=K("output","",M.styles.response.size+" pt");v.type="range",v.min="5",v.max="26",v.value=String(M.styles.response.size),tr(v),v.oninput=()=>{M.styles.response.size=v.valueAsNumber,S.textContent=v.value+" pt",tr(v),a(),wn()},w.append(K("label","ga-setting",$e(K("span","ga-label","Head size"),S),v),$e("Payoff differences",h("weight"))),mn()&&w.append(Ie("Gains are evaluated at the edge midpoints."))}return{layoutPage:b,labelsPage:k,stylePage:_,arrowsPage:x}}let Ee="",gn="",ct=!1,qo=!1,qn=!1,xo=0,_o=0,hn=null,ye=null,vo=0,Pi=0,Fr=!0,Jt=null,gt=null;const Ys=Yb({change:br,layerSwitch:Va,repaint:Sr,resetTime:Xs,transport:Uo,inspector:vt}),{segments:as,toggle:na,dropdown:hr,input:ry,num:oy,textField:sy,range:iy,slide:ay}=Ys,Of={update:wt,inspector:vt,repaint:Sr,resetTime:Xs,change:br,open:Yt,toTab:Ht,toggleFly:Yr},{startEditor:cy,applyEditor:uy,editorKind:ly,leaveGame:If,shapeChoice:fy,payoffEditor:bu,gamePage:py,dynamicsPage:dy,pointsPage:my,analysisPage:hy,movePoint:yu}=ny(Ys,Of),{layoutPage:gy,labelsPage:by,stylePage:yy,arrowsPage:vy}=ty(Ys,Of),ys=on("#experiment-file"),vu=on("#file-error");function Co(e){vu.hidden=!e,vu.textContent=e instanceof Error?e.message:e?"Unable to read or save this experiment.":""}const Mo=()=>M.file.trim()||Zr(M.game.name);function Nf(){if(!((Ee==="edit"||Ee==="new")&&!uy()))try{qn&&(Kn(),At()),wn(),ql(Oa(M),Mo()+".json","application/json"),Co()}catch(e){Co(e)}}ys.onchange=async()=>{const e=ys.files?.[0];if(!e)return;ys.value="";let n;try{n=await H1(e)}catch(t){Co(t);return}Kn(),Co(),gt=null,hn=null,If(),Object.assign(M,n,{highlight:0,exportTab:"Plot",data:"Experiment"}),Ht(Ga())};function Ba(e=!1){ye?.cancelPreparation?.(),ye=ug(M,ne,{panel:Ee,focus:ct,rotating:e,movieMode:Mr,activeEdit:Tr,editCaption:wy})}function Ja(){ye?.preview&&Sr()}let Tr=null;function wy(e,n,t,r,o){if(Tr&&Tr.blur(),t?.isConnected||(t=cs.querySelector('[data-plot-key="'+e+'"]')),!t)return;const s=rn(K("input"),n);s.type="text",s.maxLength=80,s.value=String(En(e)),s.dataset.plotKey=e,ze.querySelector('[data-label="'+e+'"]')?.remove();const i=vr.clientWidth,a=vr.clientHeight,c=Math.min(i-16,Math.max(e==="heading"?220:156,(s.value.length+3)*11));s.style.width=c+"px",s.style.left=be(r-c/2,8,i-c-8)+"px",s.style.top=be(o-17,4,a-39)+"px";let u=!1;s.onkeydown=l=>{(l.key==="Escape"||l.key==="Enter")&&(l.preventDefault(),l.stopPropagation(),u=l.key==="Escape",s.blur())},s.onblur=()=>{if(Tr===s){if(Tr=null,!u){const l=s.value.trim();Dr(e,l);const d=Bt.querySelector('input[data-key="'+e+'"]');d&&(d.value=String(En(e))),wn()}Ba(),At()}},Tr=s,t.replaceWith(s),s.focus({preventScroll:!0}),s.select()}function Xs(){Kn(),M.time=0}function br(e,n){Dr(e,n),["flow","lambda","temp","method","rule","step","iterations","noise","randomSeed","horizon","resolution"].includes(e)&&Xs(),e==="layer"&&Et()&&!["trace","tracker","border","grid"].includes(String(n))&&(M.view="phase"),wt()}function Ht(e){Ee="",gn="",ct=!1,qo=!1,e==="Animation"?M.mode="experiment":e==="Layout"||e==="Labels"||e==="Style"||e==="Arrows"?(M.mode="figure",M.figure=e):(M.mode="explore",M.explore=e),wt()}function Yt(e){e==="export"&&Ja(),Ee=Ee===e?"":e,gn="",ct=!1,qo=!1,(Ee==="games"||Ee==="edit"||Ee==="new")&&cy(Ee),Ee==="export"&&(Kn(),Fr=!0,Hr()&&ye&&(gt={W:ye.W,H:ye.H,key:Ef(),scene:xu(M)})),wt()}function Va(e){M.styles[e].show=!Pt(e),wt()}const Hr=()=>Ee==="export"&&M.exportTab==="Plot",yr=()=>M.outputLayout==="view",js=()=>yr()?M.imageType:M.filetype,ky=()=>Mo()+"."+js().toLowerCase(),Ef=()=>JSON.stringify([M.game,M.view,M.p,M.time,M.theta,M.phi,M.roll,M.scale,M.depthCue,M.styles]);function Wa(){const e=++Pi;if(cancelAnimationFrame(vo),vo=0,Jt&&(Jt.preview.remove(),URL.revokeObjectURL(Jt.url),Jt=null),!Hr()){gt=null;return}gt&&(qn||Ef()!==gt.key)&&(gt=null);const n=on("[data-image-action]"),t=on("[data-image-status]"),r=on("[data-image-size]"),o=on("[data-image-bytes]"),s=gt??ye;if(!n||!t||!r||!o||!s)return;o.textContent="",n.disabled=!0;const i=Wf(M,s);if(r.textContent=i.label,qn||hn){t.textContent="Pause to capture the current frame.";return}t.textContent="Preparing image…",vo=requestAnimationFrame(async()=>{vo=0;try{const a=js();if(a==="PNG"&&i.width*i.height>16777216){t.textContent="Choose a lower resolution or SVG for this size.";return}const c=yr()&&gt?gt.scene.cloneNode(!0):xu(M),u=await Kf(c,i,a,Fr);if(e!==Pi||!Hr()){URL.revokeObjectURL(u.url);return}vr.append(u.preview),Jt=u,n.disabled=!1,o.textContent=u.bytes<1e6?me(u.bytes/1e3,1)+" KB":me(u.bytes/1e6,2)+" MB",t.textContent=""}catch(a){e===Pi&&(t.textContent=a instanceof Hf?a.message:"Unable to prepare this image. Try a smaller size or another format.")}})}function xy(){if(!Jt)return;const e=K("a");e.href=Jt.url,e.download=ky(),e.click()}function _y(){const e=M.exportTab==="Data",n=M.exportTab==="Movie",t=n?"mov":e?M.data==="Trajectory"?"csv":"json":js().toLowerCase(),r=K("span","ga-minor",Mo()+"."+t);if(!e&&!n&&oe(Ae("Source"),as("outputLayout",{view:"Current view",paper:"Print layout"})),oe(sy("file","File name",Zr(M.game.name),()=>{r.textContent=Mo()+"."+t;const s=Ts.querySelector("textarea");e&&s&&(s.value=fs(M,ne))})),e){const s=rn(K("textarea","ga-code"),"Data preview");s.readOnly=!0,s.spellcheck=!1,s.value=fs(M,ne),oe(hr("data","Contents",{Experiment:"Experiment settings · JSON",Trajectory:"Highlighted trajectory · CSV",Points:"Points and equilibria · JSON",Payoffs:"Payoff arrays · JSON"}),$e(Ae("Data preview"),tn("Select all",()=>{s.focus(),s.select()})),s,r);const i=M.data==="Experiment"?bt("Save experiment",Nf,"save"):bt("Download "+t.toUpperCase(),()=>ql(fs(M,ne),Mo()+"."+t,t==="csv"?"text/csv":"application/json"),"export");i.disabled=M.data==="Trajectory"&&!ne.active,oe(i,_t(Xb(M,ne)));return}if(n)oe(hr("movie","QuickTime codec",yo(["H.264","ProRes 422"])),vn(oy("seconds","Duration (s)",1,120,1),hr("fps","Frame rate",{24:"24 fps",30:"30 fps",60:"60 fps"})),hr("trail","Other orbits",yo(["Full orbit","Reveal over time"])));else{const s=js(),i=Ys.switchButton("Compact vector export",Fr,()=>{Fr=!Fr,ln(i,Fr),Wa()}),a=s==="PNG"?yr()?as("multiplier",{1:"1×",2:"2×",4:"4×"}):hr("dpi","Resolution",{150:"150 dpi",300:"300 dpi",600:"600 dpi",1200:"1200 dpi"}):null;oe(Ae("Format"),yr()?as("imageType",yo(["PNG","SVG"])):as("filetype",yo(["PDF","SVG","PNG"])),a,s==="PDF"?_t("Vector artwork with embedded fonts."):null,s!=="PNG"?i:null,s!=="PNG"?_t("Simplify solid curves to within 0.001 pt. Off keeps every point."):null);const c=K("output","ga-export-size"),u=_t("Preparing image…"),l=rn(K("output","ga-minor"),"File size");l.dataset.imageBytes="",c.dataset.imageSize="",u.dataset.imageStatus="",Me(u,"role","status");const d=bt("Download "+s,xy,"export");d.dataset.imageAction="",d.disabled=!0,oe($e(Ae(yr()?"Current view":"Print layout"),c),$e(l,Ie(M.background)));const f=Jl(M).points;oe(d,u,!yr()&&f<M.points?_t("Base type reduced to "+me(f,2)+" pt to fit this page. Increase the size or reduce margins for larger text."):null).classList.add("ga-bottom");return}const o=M.width+" × "+me(M.height,2)+" mm";oe($e(Ae("Output preview"),tn("Layout",()=>Ht("Layout"),"photo")),Ue("ga-values",$e("Size",K("output","",o)),$e("Background",K("output","",M.background)),$e("Color",K("output","",M.mono?"Monochrome":"Full color")),$e("Frames",K("output","",M.seconds*M.fps))),r),oe(bt(qn?"Pause preview":"Play preview",()=>{jf(),vt()},qn?"pause":"play"),_t("Movie preview only.")).classList.add("ga-bottom")}function My(){oe(Ae("Playback"),hr("speed","Speed",{.25:"0.25×",.5:"0.5×",1:"1×",2:"2×",4:"4×",8:"8×"}),na("loop","Loop playback"),na("live","Live coordinates")),oe(Ae("Game and data"),De("Choose a game",()=>Yt("games"),"ga-soft","book"),De("Inspect data",()=>{M.exportTab="Data",Yt("export")},"ga-soft","matrix"))}function zy(){oe(_t("Clear edited games, points and formatting?"),vn(De("Cancel",()=>{qo=!1,vt()}),bt("Reset all",()=>{Kn(),If(!0),Object.assign(M,jl(),ps,{highlight:0,exportTab:"Plot",data:"Experiment"}),Ht("Game")})))}function Sy(){const e=Ee==="new"?ly():an(),[n,t=e==="cube"?"trimatrix":"bimatrix"]=It[e][0].split(" "),r=Yf(n);r.append(K("span",""," "+t));const o=$e(r),s=!Ee&&M.mode==="explore";Ee?o.append(tn("Back",()=>Yt(Ee),"back")):(s&&o.append(tn("Reset",()=>{qo=!0,vt(),Ts.scrollTop=0},"rewind")),(s||M.mode==="figure")&&o.append(tn("Games",()=>Yt("games"),"book")));const i=Ee==="new"?"New game":M.game.name+(Br(M.game)?" *":""),a=s?De(i,()=>Yt("games"),"ga-name"):K("span","ga-name",i);if(s&&a.append(Xt("chevron")),Xo.replaceChildren(o,K("h1","ga-game-title",a)),Ee==="edit"&&Xo.append(Ie("Edit payoffs")),!Ee&&!s&&Xo.append(Ie(Vb())),!Ee&&M.mode==="figure"&&!Ua()&&!Et()){const c=hr("depthCue","Depth cue",xl,(u,l)=>{Dr(u,l),Sr(),wn()});c.classList.add("ga-depth"),Xo.append(c)}Bt.classList.toggle("ga-sym",e==="simplex")}function vt(){Bt.style.getPropertyValue("--tab-height")&&window.scrollY<=0&&Bt.style.removeProperty("--tab-height"),Ts.replaceChildren(),li.replaceChildren(),Jn();const e=M.mode==="figure",n=M.mode==="experiment";Bt.setAttribute("aria-label",Ee||Hb()+" settings"),Sy();const t=Ee==="export"?["Plot","Data","Movie"]:Ee||n?[]:e?["Layout","Labels","Style","Arrows"]:["Game","Dynamics","Points","Analysis"];li.hidden=!t.length;const r=Ee==="export"?M.exportTab:Ga();for(const s of t){const i=s==="Analysis"?"Data":s,a=()=>{if(window.scrollY>0){const{top:c,height:u}=Bt.getBoundingClientRect();Bt.style.setProperty("--tab-height",Math.min(u,window.innerHeight-c)+"px")}Ee==="export"?br("exportTab",s):Ht(s)};li.append(ln(De(i,a,""),r===s))}const o=Ee?{games:fy,edit:bu,new:bu,export:_y}[Ee]:{Game:py,Animation:My,Dynamics:dy,Points:my,Analysis:hy,Layout:gy,Labels:by,Style:yy,Arrows:vy}[r];qo?zy():o()}function Yr(e){gn=gn===e?"":e,Ka()}const Py=(e,n)=>me(Gl(e+n),12);function Oi(e,n){let t=M[e];const r=(c,u=!1)=>{c!==M[e]&&(M[e]=c,Ff(),Sr(u),wn())},o=ry(n+" in degrees",M[e],"number",r,0,360);o.dataset.angle=e,o.inputMode="decimal";const s=K("span","ga-angle-error","Use 0° to 360°.");Me(s,"role","alert"),s.hidden=!0,o.onfocus=()=>{t=M[e],o.select()},o.oninput=()=>{s.hidden=o.validity.valid,o.validity.valid&&r(o.valueAsNumber)},o.onchange=()=>{o.validity.valid&&r(o.valueAsNumber)},o.onblur=()=>{o.validity.valid||(o.value=String(t),r(t)),s.hidden=!0};const i=(c,u)=>{c.preventDefault(),r(Py(M[e],u*(c.shiftKey?10:1)))};o.onkeydown=c=>{if(o.validity.valid&&(c.key==="ArrowUp"||c.key==="ArrowDown"))return i(c,c.key==="ArrowUp"?1:-1);if(!(c.key!=="Enter"&&c.key!=="Escape")){if(c.preventDefault(),c.stopPropagation(),c.key==="Escape")o.value=String(t),r(t);else if(!o.validity.valid){s.hidden=!1;return}o.blur()}};const a=iy(e,n,0,360,"any",c=>{a.value=String(Math.round(c)),tr(a),r(a.valueAsNumber,a.matches(":active"))});return a.onchange=a.onpointerup=a.onpointercancel=a.onblur=Ja,a.onkeydown=c=>{const u={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[c.key];u&&i(c,u)},Ue("ga-setting",$e(K("span","ga-label",n),K("label","ga-degrees",o,"°")),s,a)}function Ka(){const e=gn==="camera";mt.hidden=!gn;for(const t of["layers","camera"])Me(dn(t),"aria-expanded",gn===t);if(mt.replaceChildren(),!gn)return;if(mt.classList.toggle("ga-camera",e),mt.append($e(Ae(e?"Projection":"Layers"),De("",()=>Yr(gn),"gs-action gs-plain","close","Close"))),e){mt.append(Ie(It[an()][1]),Oi("theta","θ · Tilt angle"),Oi("phi","φ · Azimuthal angle"),Oi("roll","ψ · Roll angle"),ay("scale","Zoom",.6,1.4,.05,"×"),na("signpost","Show signpost")),mt.append(De("Reset view",()=>{Object.assign(M,va(an())),wt()},"ga-soft","rewind"));return}const n=Et()?[["trace","tracker"],["border","grid"]]:[["trace","orbits","field","start","tracker"],["ne","rest"],["border","grid","payoffLabels","response","weight"]];for(const t of n){const r=Ue("gs-layers");for(const o of t){const s=Pt(o),[,i]=Zo[o],a=ln(De(Et()&&o==="trace"?"Strategies":Kr(o),()=>Va(o),""),s),c=K("span","gs-sign");o==="ne"||o==="rest"?c.append(zf(o)):(c.style.color=o==="grid"&&M.styles.grid.ink==="mesh"?"var(--quiet)":qa(o),c.append(Xt(i))),a.prepend(c),a.append(Xt(s?"eye":"off")),a.dataset.layer=o,r.append(a)}mt.append(r)}}function Mr(){return Ee==="export"&&M.exportTab==="Movie"}function Uo(){const e=dn("play");e.replaceChildren(Xt(qn?"pause":"play")),rn(e,qn?"Pause trajectory":"Play trajectory");const n=dn("speed");n.textContent=M.speed+"×",rn(n,"Playback speed, "+M.speed+"×"),ln(dn("loop"),M.loop);const t=on('[data-var="time"]');t.max=String(Ot()),t.step=Xe()?"1":".01",on(".gs-end").textContent=String(Ot()),on(".gs-time i").textContent=Xe()?"n":"t";for(const r of[e,dn("rewind"),t,dn("speed"),dn("loop")])r.disabled=!ne.active}function At(){const e=Xe()?Math.round(M.time):M.time,n=on('[data-var="time"]');if(n.valueAsNumber!==e&&(n.value=String(e)),tr(n),on('[data-read="time"]').textContent=Xe()?String(e):e.toFixed(2),ye?.playMarker(),Ee==="export"&&M.exportTab==="Data"&&M.data==="Experiment"&&!qn&&!hn){const r=Ts.querySelector("textarea");r&&(r.value=fs(M,ne))}(Hr()||vo||Jt||gt)&&Wa();const t=on(".ga-live");if(!t.hidden){const r=Wb(ne);t.replaceChildren(...xn().map((o,s)=>Gi(K("span"),(M.axes[s]||o)+" = "+r[s].toFixed(M.precision))))}}function Kn(){Xe()&&(M.time=Math.round(M.time)),qn=!1,xo=0,_o&&cancelAnimationFrame(_o),_o=0,Uo()}function $f(e){if(!qn)return;const n=xo?Math.min(.1,(e-xo)/1e3):0;xo=e;const t=Mr()?Ot()/M.seconds:M.speed*(Xe()?6:1);M.time+=n*t,M.time>=Ot()&&(M.loop?M.time%=Ot():(M.time=Ot(),Kn(),wn(),Mr()&&vt())),At(),qn&&(_o=requestAnimationFrame($f))}function jf(){ne.active&&(qn?Kn():(M.time>=Ot()&&(M.time=0),qn=!0,xo=0,_o=requestAnimationFrame($f)),Uo(),At(),wn())}function Sr(e=!1){const n=ne.active;ea(),n!==ne.active&&(ne.active?Uo():Kn()),oa.style.setProperty("--trace",qa("trace"));const t=Mr()||Hr()&&!yr();on(".gs-main").classList.toggle("ga-paper-grid",t),vr.style.setProperty("--ratio",String(M.width/M.height)),vr.classList.toggle("ga-flat",M.background==="Ivory"),vr.classList.toggle("ga-transparent",M.background==="Transparent");const r=on(".ga-warning");r.textContent=Pf(M,ne,Mr()),ne.timedOut&&r.append(" ",tn("Run anyway",()=>{ea(!0),wt()},void 0,"Run without a time limit. The tab may be unresponsive until the calculation finishes.")),r.hidden=!r.textContent,on(".ga-live").hidden=!M.live||!ne.active,Ba(e),At()}function wt(e=!0){M.time=be(M.time,0,Ot()),Xe()&&(M.time=Math.round(M.time)),Ua()||Et()?(dn("camera").hidden=!0,gn==="camera"&&(gn="")):dn("camera").hidden=!1,oa.classList.toggle("is-focus",ct);const n=Ee==="export"?"export":M.mode;for(const t of["explore","experiment","figure","export"])ln(dn(t),n===t);for(const t of["phase","history"])ln(dn(t),M.view===t);ln(dn("grid"),Pt("grid")),ln(dn("focus"),ct),dn("focus").replaceChildren(Xt(ct?"contract":"focus")),rn(dn("focus"),ct?"Show inspector":"Focus on plot"),dn("focus").dataset.tooltip=dn("focus").getAttribute("aria-label"),ea(),ne.active||Kn(),vt(),Ka(),Uo(),Sr(),e&&wn()}const Oy={save:Nf,load:()=>ys.click(),explore:()=>Ht(M.explore),experiment:()=>Ht("Animation"),figure:()=>Ht(M.figure),export:()=>{Ee!=="export"&&(M.exportTab="Plot"),Yt("export")},phase:()=>{gn="",br("view","phase")},history:()=>{gn="",br("view","history")},layers:()=>Yr("layers"),camera:()=>Yr("camera"),grid:()=>Va("grid"),focus:()=>{ct=!ct,gn="",wt()},play:jf,rewind:()=>{Xs(),At(),Mr()&&vt(),wn()},loop:()=>br("loop",!M.loop),speed:()=>{const e=[.25,.5,1,2,4,8];br("speed",e[(e.indexOf(M.speed)+1)%e.length])}};for(const[e,n]of Object.entries(Oy)){const t=dn(e);t.classList.add("cursor-interaction"),t.onclick=n}const wu=on('[data-var="time"]');wu.oninput=()=>{Kn(),M.time=wu.valueAsNumber,At(),Mr()&&vt(),wn()};document.addEventListener("keydown",e=>{if(e.key==="Escape")if(gn){const n=gn;Yr(n),dn(n).focus()}else ct?(ct=!1,wt()):Ee&&Yt(Ee)});Jf.addEventListener("pointerdown",e=>{gn&&e.target instanceof Element&&!mt.contains(e.target)&&!e.target.closest('[data-act="layers"],[data-act="camera"],.ga-signpost')&&(gn="",Ka())});function Ha(e){if(e.currentTarget===$n||ye?.cameraFrame)return[e.clientX,e.clientY];const n=new DOMPoint(e.clientX,e.clientY).matrixTransform(ze.getScreenCTM().inverse());return[n.x,n.y]}function Tf([e,n,t]){M.theta=me(e,3)%360,M.phi=me(n,3)%360,M.roll=me(t,3)%360,Sr(!!hn?.rotate),Ff()}function Af(e){if(!hn||!ye||hn.id!==e.pointerId||hn.source!==e.currentTarget)return;const[n,t]=Ha(e);if(Et())M.time=be((n-ye.left)/ye.span)*Ot(),Xe()&&(M.time=Math.round(M.time)),At();else if(ye.triangle){const r=yt(an()).safe(ye.fromTriangle(n,t));yu(r)}else ye.planar?yu([me(be((n-ye.left)/ye.span),3),me(be(1-(t-ye.yt)/ye.rise),3)]):Tf(hn.rotate(n-hn.x,t-hn.y))}function Iy(e){if(e.button!==0||!ye||hn)return;const[n,t]=Ha(e);ye.planar&&(n<ye.left-6||n>ye.left+ye.span+6||t<ye.yt-6||t>ye.yt+ye.rise+6)||ye.triangle&&ye.fromTriangle(n,t).some(r=>r<-.03)||(ze.setPointerCapture(e.pointerId),e.preventDefault(),Kn(),hn={x:n,y:t,id:e.pointerId,source:ze,rotate:ye.cameraFrame&&ng(ye.cameraFrame,ye.zoom)},ye.planar&&Af(e))}let ta=!1;function Ff(){if(gn==="camera")for(const e of["theta","phi","roll"]){const n=mt.querySelector('[data-key="'+e+'"]'),t=mt.querySelector('[data-angle="'+e+'"]');n&&(n.value=String(M[e]),tr(n)),t&&t.valueAsNumber!==M[e]&&(t.value=String(M[e]))}}function Ny(e){if(e.button!==0||!e.isPrimary||hn||!ye?.cameraFrame)return;const[n,t]=Ha(e),r=Ia(ye.cameraFrame.cam,.9);ta=!1,$n.setPointerCapture(e.pointerId),e.preventDefault(),Kn(),hn={x:n,y:t,source:$n,id:e.pointerId,rotate:(o,s)=>(Math.hypot(o,s)>2&&(ta=!0),r(o,s))}}$n.onclick=e=>{(!e.detail||!ta)&&Yr("camera")};$n.onkeydown=e=>{const n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(!n||!ye?.cameraFrame)return;e.preventDefault();const t=Ia(ye.cameraFrame.cam,e.shiftKey?10:1);Tf(t(n[0],n[1])),wn()};for(const e of[ze,$n]){const n=e===ze?Iy:Ny;e.onpointerdown=n,e.onpointermove=t=>{if(hn)return Af(t);t.pointerType==="mouse"&&t.button===0&&t.buttons===1&&n(t)};for(const t of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(t,r=>{!(r instanceof PointerEvent)||!hn||hn.id!==r.pointerId||hn.source!==e||(hn=null,Ja(),Ee==="export"&&(vt(),Hr()&&Wa()),wn())})}oa.style.setProperty("--accent",wl);try{await Vf()}catch{Co(new Error("Could not load Gentium. The plot is using a fallback font."))}wt(!1);let ku=0;new ResizeObserver(()=>{cancelAnimationFrame(ku),ku=requestAnimationFrame(()=>{const{width:e,height:n}=ze.getBoundingClientRect();e===ye?.W&&n===ye.H||(Ba(),At())})}).observe(vr);
