(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const ja=()=>{};var $s={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fo={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const v=function(n,e){if(!n)throw Ct(e)},Ct=function(n){return new Error("Firebase Database ("+Fo.SDK_VERSION+") INTERNAL ASSERT FAILED: "+n)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bo=function(n){const e=[];let t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&i+1<n.length&&(n.charCodeAt(i+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++i)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Qa=function(n){const e=[];let t=0,i=0;for(;t<n.length;){const s=n[t++];if(s<128)e[i++]=String.fromCharCode(s);else if(s>191&&s<224){const o=n[t++];e[i++]=String.fromCharCode((s&31)<<6|o&63)}else if(s>239&&s<365){const o=n[t++],r=n[t++],a=n[t++],l=((s&7)<<18|(o&63)<<12|(r&63)<<6|a&63)-65536;e[i++]=String.fromCharCode(55296+(l>>10)),e[i++]=String.fromCharCode(56320+(l&1023))}else{const o=n[t++],r=n[t++];e[i++]=String.fromCharCode((s&15)<<12|(o&63)<<6|r&63)}}return e.join("")},qi={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let s=0;s<n.length;s+=3){const o=n[s],r=s+1<n.length,a=r?n[s+1]:0,l=s+2<n.length,c=l?n[s+2]:0,d=o>>2,u=(o&3)<<4|a>>4;let h=(a&15)<<2|c>>6,_=c&63;l||(_=64,r||(h=64)),i.push(t[d],t[u],t[h],t[_])}return i.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Bo(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Qa(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let s=0;s<n.length;){const o=t[n.charAt(s++)],a=s<n.length?t[n.charAt(s)]:0;++s;const c=s<n.length?t[n.charAt(s)]:64;++s;const u=s<n.length?t[n.charAt(s)]:64;if(++s,o==null||a==null||c==null||u==null)throw new Ya;const h=o<<2|a>>4;if(i.push(h),c!==64){const _=a<<4&240|c>>2;if(i.push(_),u!==64){const b=c<<6&192|u;i.push(b)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Ya extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Vo=function(n){const e=Bo(n);return qi.encodeByteArray(e,!0)},xn=function(n){return Vo(n).replace(/\./g,"")},Si=function(n){try{return qi.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xa(n){return Uo(void 0,n)}function Uo(n,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const t=e;return new Date(t.getTime());case Object:n===void 0&&(n={});break;case Array:n=[];break;default:return e}for(const t in e)!e.hasOwnProperty(t)||!Ja(t)||(n[t]=Uo(n[t],e[t]));return n}function Ja(n){return n!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Za(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const el=()=>Za().__FIREBASE_DEFAULTS__,tl=()=>{if(typeof process>"u"||typeof $s>"u")return;const n=$s.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},nl=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Si(n[1]);return e&&JSON.parse(e)},Wo=()=>{try{return ja()||el()||tl()||nl()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},il=n=>{var e,t;return(t=(e=Wo())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},sl=n=>{const e=il(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},Ho=()=>{var n;return(n=Wo())===null||n===void 0?void 0:n.config};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zn{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ki(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ol(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rl(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},i=e||"demo-project",s=n.iat||0,o=n.sub||n.user_id;if(!o)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const r=Object.assign({iss:`https://securetoken.google.com/${i}`,aud:i,iat:s,exp:s+3600,auth_time:s,sub:o,user_id:o,firebase:{sign_in_provider:"custom",identities:{}}},n);return[xn(JSON.stringify(t)),xn(JSON.stringify(r)),""].join(".")}const Vt={};function al(){const n={prod:[],emulator:[]};for(const e of Object.keys(Vt))Vt[e]?n.emulator.push(e):n.prod.push(e);return n}function ll(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Ls=!1;function cl(n,e){if(typeof window>"u"||typeof document>"u"||!Ki(window.location.host)||Vt[n]===e||Vt[n]||Ls)return;Vt[n]=e;function t(h){return`__firebase__banner__${h}`}const i="__firebase__banner",o=al().prod.length>0;function r(){const h=document.getElementById(i);h&&h.remove()}function a(h){h.style.display="flex",h.style.background="#7faaf0",h.style.position="fixed",h.style.bottom="5px",h.style.left="5px",h.style.padding=".5em",h.style.borderRadius="5px",h.style.alignItems="center"}function l(h,_){h.setAttribute("width","24"),h.setAttribute("id",_),h.setAttribute("height","24"),h.setAttribute("viewBox","0 0 24 24"),h.setAttribute("fill","none"),h.style.marginLeft="-6px"}function c(){const h=document.createElement("span");return h.style.cursor="pointer",h.style.marginLeft="16px",h.style.fontSize="24px",h.innerHTML=" &times;",h.onclick=()=>{Ls=!0,r()},h}function d(h,_){h.setAttribute("id",_),h.innerText="Learn more",h.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",h.setAttribute("target","__blank"),h.style.paddingLeft="5px",h.style.textDecoration="underline"}function u(){const h=ll(i),_=t("text"),b=document.getElementById(_)||document.createElement("span"),C=t("learnmore"),g=document.getElementById(C)||document.createElement("a"),Y=t("preprendIcon"),U=document.getElementById(Y)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(h.created){const E=h.element;a(E),d(g,C);const ee=c();l(U,Y),E.append(U,b,g,ee),document.body.appendChild(E)}o?(b.innerText="Preview backend disconnected.",U.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(U.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,b.innerText="Preview backend running in this workspace."),b.setAttribute("id",_)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",u):u()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dl(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function zo(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(dl())}function ul(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function hl(){return Fo.NODE_ADMIN===!0}function fl(){try{return typeof indexedDB=="object"}catch{return!1}}function pl(){return new Promise((n,e)=>{try{let t=!0;const i="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(i);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(i),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var o;e(((o=s.error)===null||o===void 0?void 0:o.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ml="FirebaseError";class sn extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=ml,Object.setPrototypeOf(this,sn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,qo.prototype.create)}}class qo{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){const i=t[0]||{},s=`${this.service}/${e}`,o=this.errors[e],r=o?gl(o,i):"Error",a=`${this.serviceName}: ${r} (${s}).`;return new sn(s,a,i)}}function gl(n,e){return n.replace(_l,(t,i)=>{const s=e[i];return s!=null?String(s):`<${i}?>`})}const _l=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kt(n){return JSON.parse(n)}function ne(n){return JSON.stringify(n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ko=function(n){let e={},t={},i={},s="";try{const o=n.split(".");e=Kt(Si(o[0])||""),t=Kt(Si(o[1])||""),s=o[2],i=t.d||{},delete t.d}catch{}return{header:e,claims:t,data:i,signature:s}},yl=function(n){const e=Ko(n),t=e.claims;return!!t&&typeof t=="object"&&t.hasOwnProperty("iat")},vl=function(n){const e=Ko(n).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fe(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function bt(n,e){if(Object.prototype.hasOwnProperty.call(n,e))return n[e]}function Fs(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Tn(n,e,t){const i={};for(const s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[s]=e.call(t,n[s],s,n));return i}function Sn(n,e){if(n===e)return!0;const t=Object.keys(n),i=Object.keys(e);for(const s of t){if(!i.includes(s))return!1;const o=n[s],r=e[s];if(Bs(o)&&Bs(r)){if(!Sn(o,r))return!1}else if(o!==r)return!1}for(const s of i)if(!t.includes(s))return!1;return!0}function Bs(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bl(n){const e=[];for(const[t,i]of Object.entries(n))Array.isArray(i)?i.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wl{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);const i=this.W_;if(typeof e=="string")for(let u=0;u<16;u++)i[u]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let u=0;u<16;u++)i[u]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let u=16;u<80;u++){const h=i[u-3]^i[u-8]^i[u-14]^i[u-16];i[u]=(h<<1|h>>>31)&4294967295}let s=this.chain_[0],o=this.chain_[1],r=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,d;for(let u=0;u<80;u++){u<40?u<20?(c=a^o&(r^a),d=1518500249):(c=o^r^a,d=1859775393):u<60?(c=o&r|a&(o|r),d=2400959708):(c=o^r^a,d=3395469782);const h=(s<<5|s>>>27)+c+l+d+i[u]&4294967295;l=a,a=r,r=(o<<30|o>>>2)&4294967295,o=s,s=h}this.chain_[0]=this.chain_[0]+s&4294967295,this.chain_[1]=this.chain_[1]+o&4294967295,this.chain_[2]=this.chain_[2]+r&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,t){if(e==null)return;t===void 0&&(t=e.length);const i=t-this.blockSize;let s=0;const o=this.buf_;let r=this.inbuf_;for(;s<t;){if(r===0)for(;s<=i;)this.compress_(e,s),s+=this.blockSize;if(typeof e=="string"){for(;s<t;)if(o[r]=e.charCodeAt(s),++r,++s,r===this.blockSize){this.compress_(o),r=0;break}}else for(;s<t;)if(o[r]=e[s],++r,++s,r===this.blockSize){this.compress_(o),r=0;break}}this.inbuf_=r,this.total_+=t}digest(){const e=[];let t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let s=this.blockSize-1;s>=56;s--)this.buf_[s]=t&255,t/=256;this.compress_(this.buf_);let i=0;for(let s=0;s<5;s++)for(let o=24;o>=0;o-=8)e[i]=this.chain_[s]>>o&255,++i;return e}}function Gi(n,e){return`${n} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xl=function(n){const e=[];let t=0;for(let i=0;i<n.length;i++){let s=n.charCodeAt(i);if(s>=55296&&s<=56319){const o=s-55296;i++,v(i<n.length,"Surrogate pair missing trail surrogate.");const r=n.charCodeAt(i)-56320;s=65536+(o<<10)+r}s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):s<65536?(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},qn=function(n){let e=0;for(let t=0;t<n.length;t++){const i=n.charCodeAt(t);i<128?e++:i<2048?e+=2:i>=55296&&i<=56319?(e+=4,t++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kt(n){return n&&n._delegate?n._delegate:n}class Gt{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Je="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tl{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const i=new zn;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&i.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const i=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(i)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:i})}catch(o){if(s)return null;throw o}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Cl(e))try{this.getOrInitializeService({instanceIdentifier:Je})}catch{}for(const[t,i]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const o=this.getOrInitializeService({instanceIdentifier:s});i.resolve(o)}catch{}}}}clearInstance(e=Je){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Je){return this.instances.has(e)}getOptions(e=Je){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:i,options:t});for(const[o,r]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(o);i===a&&r.resolve(s)}return s}onInit(e,t){var i;const s=this.normalizeInstanceIdentifier(t),o=(i=this.onInitCallbacks.get(s))!==null&&i!==void 0?i:new Set;o.add(e),this.onInitCallbacks.set(s,o);const r=this.instances.get(s);return r&&e(r,s),()=>{o.delete(e)}}invokeOnInitCallbacks(e,t){const i=this.onInitCallbacks.get(t);if(i)for(const s of i)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:Sl(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=Je){return this.component?this.component.multipleInstances?e:Je:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Sl(n){return n===Je?void 0:n}function Cl(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Tl(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var B;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(B||(B={}));const El={debug:B.DEBUG,verbose:B.VERBOSE,info:B.INFO,warn:B.WARN,error:B.ERROR,silent:B.SILENT},Il=B.INFO,Al={[B.DEBUG]:"log",[B.VERBOSE]:"log",[B.INFO]:"info",[B.WARN]:"warn",[B.ERROR]:"error"},Rl=(n,e,...t)=>{if(e<n.logLevel)return;const i=new Date().toISOString(),s=Al[e];if(s)console[s](`[${i}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Go{constructor(e){this.name=e,this._logLevel=Il,this._logHandler=Rl,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in B))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?El[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,B.DEBUG,...e),this._logHandler(this,B.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,B.VERBOSE,...e),this._logHandler(this,B.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,B.INFO,...e),this._logHandler(this,B.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,B.WARN,...e),this._logHandler(this,B.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,B.ERROR,...e),this._logHandler(this,B.ERROR,...e)}}const Nl=(n,e)=>e.some(t=>n instanceof t);let Vs,Us;function Ol(){return Vs||(Vs=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Dl(){return Us||(Us=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const jo=new WeakMap,Ci=new WeakMap,Qo=new WeakMap,si=new WeakMap,ji=new WeakMap;function Ml(n){const e=new Promise((t,i)=>{const s=()=>{n.removeEventListener("success",o),n.removeEventListener("error",r)},o=()=>{t(Ue(n.result)),s()},r=()=>{i(n.error),s()};n.addEventListener("success",o),n.addEventListener("error",r)});return e.then(t=>{t instanceof IDBCursor&&jo.set(t,n)}).catch(()=>{}),ji.set(e,n),e}function Pl(n){if(Ci.has(n))return;const e=new Promise((t,i)=>{const s=()=>{n.removeEventListener("complete",o),n.removeEventListener("error",r),n.removeEventListener("abort",r)},o=()=>{t(),s()},r=()=>{i(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",o),n.addEventListener("error",r),n.addEventListener("abort",r)});Ci.set(n,e)}let ki={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ci.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Qo.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ue(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function $l(n){ki=n(ki)}function Ll(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const i=n.call(oi(this),e,...t);return Qo.set(i,e.sort?e.sort():[e]),Ue(i)}:Dl().includes(n)?function(...e){return n.apply(oi(this),e),Ue(jo.get(this))}:function(...e){return Ue(n.apply(oi(this),e))}}function Fl(n){return typeof n=="function"?Ll(n):(n instanceof IDBTransaction&&Pl(n),Nl(n,Ol())?new Proxy(n,ki):n)}function Ue(n){if(n instanceof IDBRequest)return Ml(n);if(si.has(n))return si.get(n);const e=Fl(n);return e!==n&&(si.set(n,e),ji.set(e,n)),e}const oi=n=>ji.get(n);function Bl(n,e,{blocked:t,upgrade:i,blocking:s,terminated:o}={}){const r=indexedDB.open(n,e),a=Ue(r);return i&&r.addEventListener("upgradeneeded",l=>{i(Ue(r.result),l.oldVersion,l.newVersion,Ue(r.transaction),l)}),t&&r.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),a.then(l=>{o&&l.addEventListener("close",()=>o()),s&&l.addEventListener("versionchange",c=>s(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const Vl=["get","getKey","getAll","getAllKeys","count"],Ul=["put","add","delete","clear"],ri=new Map;function Ws(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ri.get(e))return ri.get(e);const t=e.replace(/FromIndex$/,""),i=e!==t,s=Ul.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(s||Vl.includes(t)))return;const o=async function(r,...a){const l=this.transaction(r,s?"readwrite":"readonly");let c=l.store;return i&&(c=c.index(a.shift())),(await Promise.all([c[t](...a),s&&l.done]))[0]};return ri.set(e,o),o}$l(n=>({...n,get:(e,t,i)=>Ws(e,t)||n.get(e,t,i),has:(e,t)=>!!Ws(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wl{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Hl(t)){const i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}}function Hl(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Ei="@firebase/app",Hs="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $e=new Go("@firebase/app"),zl="@firebase/app-compat",ql="@firebase/analytics-compat",Kl="@firebase/analytics",Gl="@firebase/app-check-compat",jl="@firebase/app-check",Ql="@firebase/auth",Yl="@firebase/auth-compat",Xl="@firebase/database",Jl="@firebase/data-connect",Zl="@firebase/database-compat",ec="@firebase/functions",tc="@firebase/functions-compat",nc="@firebase/installations",ic="@firebase/installations-compat",sc="@firebase/messaging",oc="@firebase/messaging-compat",rc="@firebase/performance",ac="@firebase/performance-compat",lc="@firebase/remote-config",cc="@firebase/remote-config-compat",dc="@firebase/storage",uc="@firebase/storage-compat",hc="@firebase/firestore",fc="@firebase/ai",pc="@firebase/firestore-compat",mc="firebase",gc="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ii="[DEFAULT]",_c={[Ei]:"fire-core",[zl]:"fire-core-compat",[Kl]:"fire-analytics",[ql]:"fire-analytics-compat",[jl]:"fire-app-check",[Gl]:"fire-app-check-compat",[Ql]:"fire-auth",[Yl]:"fire-auth-compat",[Xl]:"fire-rtdb",[Jl]:"fire-data-connect",[Zl]:"fire-rtdb-compat",[ec]:"fire-fn",[tc]:"fire-fn-compat",[nc]:"fire-iid",[ic]:"fire-iid-compat",[sc]:"fire-fcm",[oc]:"fire-fcm-compat",[rc]:"fire-perf",[ac]:"fire-perf-compat",[lc]:"fire-rc",[cc]:"fire-rc-compat",[dc]:"fire-gcs",[uc]:"fire-gcs-compat",[hc]:"fire-fst",[pc]:"fire-fst-compat",[fc]:"fire-vertex","fire-js":"fire-js",[mc]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cn=new Map,yc=new Map,Ai=new Map;function zs(n,e){try{n.container.addComponent(e)}catch(t){$e.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function kn(n){const e=n.name;if(Ai.has(e))return $e.debug(`There were multiple attempts to register component ${e}.`),!1;Ai.set(e,n);for(const t of Cn.values())zs(t,n);for(const t of yc.values())zs(t,n);return!0}function vc(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function bc(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wc={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},We=new qo("app","Firebase",wc);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xc{constructor(e,t,i){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new Gt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw We.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tc=gc;function Yo(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const i=Object.assign({name:Ii,automaticDataCollectionEnabled:!0},e),s=i.name;if(typeof s!="string"||!s)throw We.create("bad-app-name",{appName:String(s)});if(t||(t=Ho()),!t)throw We.create("no-options");const o=Cn.get(s);if(o){if(Sn(t,o.options)&&Sn(i,o.config))return o;throw We.create("duplicate-app",{appName:s})}const r=new kl(s);for(const l of Ai.values())r.addComponent(l);const a=new xc(t,i,r);return Cn.set(s,a),a}function Sc(n=Ii){const e=Cn.get(n);if(!e&&n===Ii&&Ho())return Yo();if(!e)throw We.create("no-app",{appName:n});return e}function pt(n,e,t){var i;let s=(i=_c[n])!==null&&i!==void 0?i:n;t&&(s+=`-${t}`);const o=s.match(/\s|\//),r=e.match(/\s|\//);if(o||r){const a=[`Unable to register library "${s}" with version "${e}":`];o&&a.push(`library name "${s}" contains illegal characters (whitespace or "/")`),o&&r&&a.push("and"),r&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),$e.warn(a.join(" "));return}kn(new Gt(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cc="firebase-heartbeat-database",kc=1,jt="firebase-heartbeat-store";let ai=null;function Xo(){return ai||(ai=Bl(Cc,kc,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(jt)}catch(t){console.warn(t)}}}}).catch(n=>{throw We.create("idb-open",{originalErrorMessage:n.message})})),ai}async function Ec(n){try{const t=(await Xo()).transaction(jt),i=await t.objectStore(jt).get(Jo(n));return await t.done,i}catch(e){if(e instanceof sn)$e.warn(e.message);else{const t=We.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});$e.warn(t.message)}}}async function qs(n,e){try{const i=(await Xo()).transaction(jt,"readwrite");await i.objectStore(jt).put(e,Jo(n)),await i.done}catch(t){if(t instanceof sn)$e.warn(t.message);else{const i=We.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});$e.warn(i.message)}}}function Jo(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ic=1024,Ac=30;class Rc{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Oc(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=Ks();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(r=>r.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:s}),this._heartbeatsCache.heartbeats.length>Ac){const r=Dc(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(i){$e.warn(i)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Ks(),{heartbeatsToSend:i,unsentEntries:s}=Nc(this._heartbeatsCache.heartbeats),o=xn(JSON.stringify({version:2,heartbeats:i}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(t){return $e.warn(t),""}}}function Ks(){return new Date().toISOString().substring(0,10)}function Nc(n,e=Ic){const t=[];let i=n.slice();for(const s of n){const o=t.find(r=>r.agent===s.agent);if(o){if(o.dates.push(s.date),Gs(t)>e){o.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Gs(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}class Oc{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return fl()?pl().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Ec(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return qs(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return qs(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Gs(n){return xn(JSON.stringify({version:2,heartbeats:n})).length}function Dc(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let i=1;i<n.length;i++)n[i].date<t&&(t=n[i].date,e=i);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mc(n){kn(new Gt("platform-logger",e=>new Wl(e),"PRIVATE")),kn(new Gt("heartbeat",e=>new Rc(e),"PRIVATE")),pt(Ei,Hs,n),pt(Ei,Hs,"esm2017"),pt("fire-js","")}Mc("");var Pc="firebase",$c="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */pt(Pc,$c,"app");var js={};const Qs="@firebase/database",Ys="1.0.20";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Zo="";function Lc(n){Zo=n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fc{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),ne(t))}get(e){const t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:Kt(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bc{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return Fe(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const er=function(n){try{if(typeof window<"u"&&typeof window[n]<"u"){const e=window[n];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new Fc(e)}}catch{}return new Bc},et=er("localStorage"),Vc=er("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mt=new Go("@firebase/database"),Uc=(function(){let n=1;return function(){return n++}})(),tr=function(n){const e=xl(n),t=new wl;t.update(e);const i=t.digest();return qi.encodeByteArray(i)},on=function(...n){let e="";for(let t=0;t<n.length;t++){const i=n[t];Array.isArray(i)||i&&typeof i=="object"&&typeof i.length=="number"?e+=on.apply(null,i):typeof i=="object"?e+=ne(i):e+=i,e+=" "}return e};let Ut=null,Xs=!0;const Wc=function(n,e){v(!0,"Can't turn on custom loggers persistently."),mt.logLevel=B.VERBOSE,Ut=mt.log.bind(mt)},le=function(...n){if(Xs===!0&&(Xs=!1,Ut===null&&Vc.get("logging_enabled")===!0&&Wc()),Ut){const e=on.apply(null,n);Ut(e)}},rn=function(n){return function(...e){le(n,...e)}},Ri=function(...n){const e="FIREBASE INTERNAL ERROR: "+on(...n);mt.error(e)},Le=function(...n){const e=`FIREBASE FATAL ERROR: ${on(...n)}`;throw mt.error(e),new Error(e)},me=function(...n){const e="FIREBASE WARNING: "+on(...n);mt.warn(e)},Hc=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&me("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},nr=function(n){return typeof n=="number"&&(n!==n||n===Number.POSITIVE_INFINITY||n===Number.NEGATIVE_INFINITY)},zc=function(n){if(document.readyState==="complete")n();else{let e=!1;const t=function(){if(!document.body){setTimeout(t,Math.floor(10));return}e||(e=!0,n())};document.addEventListener?(document.addEventListener("DOMContentLoaded",t,!1),window.addEventListener("load",t,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&t()}),window.attachEvent("onload",t))}},wt="[MIN_NAME]",ot="[MAX_NAME]",Et=function(n,e){if(n===e)return 0;if(n===wt||e===ot)return-1;if(e===wt||n===ot)return 1;{const t=Js(n),i=Js(e);return t!==null?i!==null?t-i===0?n.length-e.length:t-i:-1:i!==null?1:n<e?-1:1}},qc=function(n,e){return n===e?0:n<e?-1:1},Dt=function(n,e){if(e&&n in e)return e[n];throw new Error("Missing required key ("+n+") in object: "+ne(e))},Qi=function(n){if(typeof n!="object"||n===null)return ne(n);const e=[];for(const i in n)e.push(i);e.sort();let t="{";for(let i=0;i<e.length;i++)i!==0&&(t+=","),t+=ne(e[i]),t+=":",t+=Qi(n[e[i]]);return t+="}",t},ir=function(n,e){const t=n.length;if(t<=e)return[n];const i=[];for(let s=0;s<t;s+=e)s+e>t?i.push(n.substring(s,t)):i.push(n.substring(s,s+e));return i};function ge(n,e){for(const t in n)n.hasOwnProperty(t)&&e(t,n[t])}const sr=function(n){v(!nr(n),"Invalid JSON number");const e=11,t=52,i=(1<<e-1)-1;let s,o,r,a,l;n===0?(o=0,r=0,s=1/n===-1/0?1:0):(s=n<0,n=Math.abs(n),n>=Math.pow(2,1-i)?(a=Math.min(Math.floor(Math.log(n)/Math.LN2),i),o=a+i,r=Math.round(n*Math.pow(2,t-a)-Math.pow(2,t))):(o=0,r=Math.round(n/Math.pow(2,1-i-t))));const c=[];for(l=t;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);for(l=e;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);c.push(s?1:0),c.reverse();const d=c.join("");let u="";for(l=0;l<64;l+=8){let h=parseInt(d.substr(l,8),2).toString(16);h.length===1&&(h="0"+h),u=u+h}return u.toLowerCase()},Kc=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},Gc=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function jc(n,e){let t="Unknown Error";n==="too_big"?t="The data requested exceeds the maximum size that can be accessed with a single request.":n==="permission_denied"?t="Client doesn't have permission to access the desired data.":n==="unavailable"&&(t="The service is unavailable");const i=new Error(n+" at "+e._path.toString()+": "+t);return i.code=n.toUpperCase(),i}const Qc=new RegExp("^-?(0*)\\d{1,10}$"),Yc=-2147483648,Xc=2147483647,Js=function(n){if(Qc.test(n)){const e=Number(n);if(e>=Yc&&e<=Xc)return e}return null},It=function(n){try{n()}catch(e){setTimeout(()=>{const t=e.stack||"";throw me("Exception was thrown by user callback.",t),e},Math.floor(0))}},Jc=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Wt=function(n,e){const t=setTimeout(n,e);return typeof t=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(t):typeof t=="object"&&t.unref&&t.unref(),t};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zc{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,bc(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t==null?void 0:t.getImmediate({optional:!0}),this.appCheck||t==null||t.get().then(i=>this.appCheck=i)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,i)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){var t;(t=this.appCheckProvider)===null||t===void 0||t.get().then(i=>i.addTokenListener(e))}notifyForInvalidToken(){me(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ed{constructor(e,t,i){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=i,this.auth_=null,this.auth_=i.getImmediate({optional:!0}),this.auth_||i.onInit(s=>this.auth_=s)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(t=>t&&t.code==="auth/token-not-initialized"?(le("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(t)):new Promise((t,i)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,i):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',me(e)}}class vn{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}vn.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yi="5",or="v",rr="s",ar="r",lr="f",cr=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,dr="ls",ur="p",Ni="ac",hr="websocket",fr="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pr{constructor(e,t,i,s,o=!1,r="",a=!1,l=!1,c=null){this.secure=t,this.namespace=i,this.webSocketOnly=s,this.nodeAdmin=o,this.persistenceKey=r,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=et.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&et.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}}function td(n){return n.host!==n.internalHost||n.isCustomHost()||n.includeNamespaceInQueryParams}function mr(n,e,t){v(typeof e=="string","typeof type must == string"),v(typeof t=="object","typeof params must == object");let i;if(e===hr)i=(n.secure?"wss://":"ws://")+n.internalHost+"/.ws?";else if(e===fr)i=(n.secure?"https://":"http://")+n.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);td(n)&&(t.ns=n.namespace);const s=[];return ge(t,(o,r)=>{s.push(o+"="+r)}),i+s.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nd{constructor(){this.counters_={}}incrementCounter(e,t=1){Fe(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return Xa(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const li={},ci={};function Xi(n){const e=n.toString();return li[e]||(li[e]=new nd),li[e]}function id(n,e){const t=n.toString();return ci[t]||(ci[t]=e()),ci[t]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sd{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){const i=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let s=0;s<i.length;++s)i[s]&&It(()=>{this.onMessage_(i[s])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zs="start",od="close",rd="pLPCommand",ad="pRTLPCB",gr="id",_r="pw",yr="ser",ld="cb",cd="seg",dd="ts",ud="d",hd="dframe",vr=1870,br=30,fd=vr-br,pd=25e3,md=3e4;class ft{constructor(e,t,i,s,o,r,a){this.connId=e,this.repoInfo=t,this.applicationId=i,this.appCheckToken=s,this.authToken=o,this.transportSessionId=r,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=rn(e),this.stats_=Xi(t),this.urlFn=l=>(this.appCheckToken&&(l[Ni]=this.appCheckToken),mr(t,fr,l))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new sd(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(md)),zc(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Ji((...o)=>{const[r,a,l,c,d]=o;if(this.incrementIncomingBytes_(o),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,r===Zs)this.id=a,this.password=l;else if(r===od)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+r)},(...o)=>{const[r,a]=o;this.incrementIncomingBytes_(o),this.myPacketOrderer.handleResponse(r,a)},()=>{this.onClosed_()},this.urlFn);const i={};i[Zs]="t",i[yr]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(i[ld]=this.scriptTagHolder.uniqueCallbackIdentifier),i[or]=Yi,this.transportSessionId&&(i[rr]=this.transportSessionId),this.lastSessionId&&(i[dr]=this.lastSessionId),this.applicationId&&(i[ur]=this.applicationId),this.appCheckToken&&(i[Ni]=this.appCheckToken),typeof location<"u"&&location.hostname&&cr.test(location.hostname)&&(i[ar]=lr);const s=this.urlFn(i);this.log_("Connecting via long-poll to "+s),this.scriptTagHolder.addTag(s,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){ft.forceAllow_=!0}static forceDisallow(){ft.forceDisallow_=!0}static isAvailable(){return ft.forceAllow_?!0:!ft.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!Kc()&&!Gc()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const t=ne(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const i=Vo(t),s=ir(i,fd);for(let o=0;o<s.length;o++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,s.length,s[o]),this.curSegmentNum++}addDisconnectPingFrame(e,t){this.myDisconnFrame=document.createElement("iframe");const i={};i[hd]="t",i[gr]=e,i[_r]=t,this.myDisconnFrame.src=this.urlFn(i),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const t=ne(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}}class Ji{constructor(e,t,i,s){this.onDisconnect=i,this.urlFn=s,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=Uc(),window[rd+this.uniqueCallbackIdentifier]=e,window[ad+this.uniqueCallbackIdentifier]=t,this.myIFrame=Ji.createIFrame_();let o="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(o='<script>document.domain="'+document.domain+'";<\/script>');const r="<html><body>"+o+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(r),this.myIFrame.doc.close()}catch(a){le("frame writing exception"),a.stack&&le(a.stack),le(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||le("No IE domain setting required")}catch{const i=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+i+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[gr]=this.myID,e[_r]=this.myPW,e[yr]=this.currentSerial;let t=this.urlFn(e),i="",s=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+br+i.length<=vr;){const r=this.pendingSegs.shift();i=i+"&"+cd+s+"="+r.seg+"&"+dd+s+"="+r.ts+"&"+ud+s+"="+r.d,s++}return t=t+i,this.addLongPollTag_(t,this.currentSerial),!0}else return!1}enqueueSegment(e,t,i){this.pendingSegs.push({seg:e,ts:t,d:i}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);const i=()=>{this.outstandingRequests.delete(t),this.newRequest_()},s=setTimeout(i,Math.floor(pd)),o=()=>{clearTimeout(s),i()};this.addTag(e,o)}addTag(e,t){setTimeout(()=>{try{if(!this.sendNewPolls)return;const i=this.myIFrame.doc.createElement("script");i.type="text/javascript",i.async=!0,i.src=e,i.onload=i.onreadystatechange=function(){const s=i.readyState;(!s||s==="loaded"||s==="complete")&&(i.onload=i.onreadystatechange=null,i.parentNode&&i.parentNode.removeChild(i),t())},i.onerror=()=>{le("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(i)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gd=16384,_d=45e3;let En=null;typeof MozWebSocket<"u"?En=MozWebSocket:typeof WebSocket<"u"&&(En=WebSocket);class Te{constructor(e,t,i,s,o,r,a){this.connId=e,this.applicationId=i,this.appCheckToken=s,this.authToken=o,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=rn(this.connId),this.stats_=Xi(t),this.connURL=Te.connectionURL_(t,r,a,s,i),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,i,s,o){const r={};return r[or]=Yi,typeof location<"u"&&location.hostname&&cr.test(location.hostname)&&(r[ar]=lr),t&&(r[rr]=t),i&&(r[dr]=i),s&&(r[Ni]=s),o&&(r[ur]=o),mr(e,hr,r)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,et.set("previous_websocket_failure",!0);try{let i;hl(),this.mySock=new En(this.connURL,[],i)}catch(i){this.log_("Error instantiating WebSocket.");const s=i.message||i.data;s&&this.log_(s),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=i=>{this.handleIncomingFrame(i)},this.mySock.onerror=i=>{this.log_("WebSocket error.  Closing connection.");const s=i.message||i.data;s&&this.log_(s),this.onClosed_()}}start(){}static forceDisallow(){Te.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const t=/Android ([0-9]{0,}\.[0-9]{0,})/,i=navigator.userAgent.match(t);i&&i.length>1&&parseFloat(i[1])<4.4&&(e=!0)}return!e&&En!==null&&!Te.forceDisallow_}static previouslyFailed(){return et.isInMemoryStorage||et.get("previous_websocket_failure")===!0}markConnectionHealthy(){et.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const t=this.frames.join("");this.frames=null;const i=Kt(t);this.onMessage(i)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(v(this.frames===null,"We already have a frame buffer"),e.length<=6){const t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{const i=this.extractFrameCount_(t);i!==null&&this.appendFrame_(i)}}send(e){this.resetKeepAlive();const t=ne(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const i=ir(t,gd);i.length>1&&this.sendString_(String(i.length));for(let s=0;s<i.length;s++)this.sendString_(i[s])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(_d))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Te.responsesRequiredToBeHealthy=2;Te.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt{static get ALL_TRANSPORTS(){return[ft,Te]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const t=Te&&Te.isAvailable();let i=t&&!Te.previouslyFailed();if(e.webSocketOnly&&(t||me("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),i=!0),i)this.transports_=[Te];else{const s=this.transports_=[];for(const o of Qt.ALL_TRANSPORTS)o&&o.isAvailable()&&s.push(o);Qt.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Qt.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yd=6e4,vd=5e3,bd=10*1024,wd=100*1024,di="t",eo="d",xd="s",to="r",Td="e",no="o",io="a",so="n",oo="p",Sd="h";class Cd{constructor(e,t,i,s,o,r,a,l,c,d){this.id=e,this.repoInfo_=t,this.applicationId_=i,this.appCheckToken_=s,this.authToken_=o,this.onMessage_=r,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=d,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=rn("c:"+this.id+":"),this.transportManager_=new Qt(t),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.conn_),i=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,i)},Math.floor(0));const s=e.healthyTimeout||0;s>0&&(this.healthyTimeout_=Wt(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>wd?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>bd?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(s)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){const t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(di in e){const t=e[di];t===io?this.upgradeIfSecondaryHealthy_():t===to?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===no&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const t=Dt("t",e),i=Dt("d",e);if(t==="c")this.onSecondaryControl_(i);else if(t==="d")this.pendingDataMessages.push(i);else throw new Error("Unknown protocol layer: "+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:oo,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:io,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:so,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const t=Dt("t",e),i=Dt("d",e);t==="c"?this.onControl_(i):t==="d"&&this.onDataMessage_(i)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const t=Dt(di,e);if(eo in e){const i=e[eo];if(t===Sd){const s=Object.assign({},i);this.repoInfo_.isUsingEmulator&&(s.h=this.repoInfo_.host),this.onHandshake_(s)}else if(t===so){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let s=0;s<this.pendingDataMessages.length;++s)this.onDataMessage_(this.pendingDataMessages[s]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===xd?this.onConnectionShutdown_(i):t===to?this.onReset_(i):t===Td?Ri("Server Error: "+i):t===no?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):Ri("Unknown control packet command: "+t)}}onHandshake_(e){const t=e.ts,i=e.v,s=e.h;this.sessionId=e.s,this.repoInfo_.host=s,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),Yi!==i&&me("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.secondaryConn_),i=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,i),Wt(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(yd))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Wt(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(vd))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:oo,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(et.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wr{put(e,t,i,s){}merge(e,t,i,s){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,i){}onDisconnectMerge(e,t,i){}onDisconnectCancel(e,t){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xr{constructor(e){this.allowedEvents_=e,this.listeners_={},v(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const i=[...this.listeners_[e]];for(let s=0;s<i.length;s++)i[s].callback.apply(i[s].context,t)}}on(e,t,i){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:i});const s=this.getInitialEvent(e);s&&t.apply(i,s)}off(e,t,i){this.validateEventType_(e);const s=this.listeners_[e]||[];for(let o=0;o<s.length;o++)if(s[o].callback===t&&(!i||i===s[o].context)){s.splice(o,1);return}}validateEventType_(e){v(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class In extends xr{static getInstance(){return new In}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!zo()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return v(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ro=32,ao=768;class L{constructor(e,t){if(t===void 0){this.pieces_=e.split("/");let i=0;for(let s=0;s<this.pieces_.length;s++)this.pieces_[s].length>0&&(this.pieces_[i]=this.pieces_[s],i++);this.pieces_.length=i,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==""&&(e+="/"+this.pieces_[t]);return e||"/"}}function O(){return new L("")}function I(n){return n.pieceNum_>=n.pieces_.length?null:n.pieces_[n.pieceNum_]}function Ke(n){return n.pieces_.length-n.pieceNum_}function V(n){let e=n.pieceNum_;return e<n.pieces_.length&&e++,new L(n.pieces_,e)}function Tr(n){return n.pieceNum_<n.pieces_.length?n.pieces_[n.pieces_.length-1]:null}function kd(n){let e="";for(let t=n.pieceNum_;t<n.pieces_.length;t++)n.pieces_[t]!==""&&(e+="/"+encodeURIComponent(String(n.pieces_[t])));return e||"/"}function Sr(n,e=0){return n.pieces_.slice(n.pieceNum_+e)}function Cr(n){if(n.pieceNum_>=n.pieces_.length)return null;const e=[];for(let t=n.pieceNum_;t<n.pieces_.length-1;t++)e.push(n.pieces_[t]);return new L(e,0)}function ie(n,e){const t=[];for(let i=n.pieceNum_;i<n.pieces_.length;i++)t.push(n.pieces_[i]);if(e instanceof L)for(let i=e.pieceNum_;i<e.pieces_.length;i++)t.push(e.pieces_[i]);else{const i=e.split("/");for(let s=0;s<i.length;s++)i[s].length>0&&t.push(i[s])}return new L(t,0)}function R(n){return n.pieceNum_>=n.pieces_.length}function de(n,e){const t=I(n),i=I(e);if(t===null)return e;if(t===i)return de(V(n),V(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+n+")")}function Zi(n,e){if(Ke(n)!==Ke(e))return!1;for(let t=n.pieceNum_,i=e.pieceNum_;t<=n.pieces_.length;t++,i++)if(n.pieces_[t]!==e.pieces_[i])return!1;return!0}function Se(n,e){let t=n.pieceNum_,i=e.pieceNum_;if(Ke(n)>Ke(e))return!1;for(;t<n.pieces_.length;){if(n.pieces_[t]!==e.pieces_[i])return!1;++t,++i}return!0}class Ed{constructor(e,t){this.errorPrefix_=t,this.parts_=Sr(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let i=0;i<this.parts_.length;i++)this.byteLength_+=qn(this.parts_[i]);kr(this)}}function Id(n,e){n.parts_.length>0&&(n.byteLength_+=1),n.parts_.push(e),n.byteLength_+=qn(e),kr(n)}function Ad(n){const e=n.parts_.pop();n.byteLength_-=qn(e),n.parts_.length>0&&(n.byteLength_-=1)}function kr(n){if(n.byteLength_>ao)throw new Error(n.errorPrefix_+"has a key path longer than "+ao+" bytes ("+n.byteLength_+").");if(n.parts_.length>ro)throw new Error(n.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+ro+") or object contains a cycle "+Ze(n))}function Ze(n){return n.parts_.length===0?"":"in property '"+n.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class es extends xr{static getInstance(){return new es}constructor(){super(["visible"]);let e,t;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(t="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(t="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(t="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{const i=!document[e];i!==this.visible_&&(this.visible_=i,this.trigger("visible",i))},!1)}getInitialEvent(e){return v(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mt=1e3,Rd=300*1e3,lo=30*1e3,Nd=1.3,Od=3e4,Dd="server_kill",co=3;class Pe extends wr{constructor(e,t,i,s,o,r,a,l){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=i,this.onConnectStatus_=s,this.onServerInfoUpdate_=o,this.authTokenProvider_=r,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=Pe.nextPersistentConnectionId_++,this.log_=rn("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Mt,this.maxReconnectDelay_=Rd,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");es.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&In.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,i){const s=++this.requestNumber_,o={r:s,a:e,b:t};this.log_(ne(o)),v(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(o),i&&(this.requestCBHash_[s]=i)}get(e){this.initConnection_();const t=new zn,s={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:r=>{const a=r.d;r.s==="ok"?t.resolve(a):t.reject(a)}};this.outstandingGets_.push(s),this.outstandingGetCount_++;const o=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(o),t.promise}listen(e,t,i,s){this.initConnection_();const o=e._queryIdentifier,r=e._path.toString();this.log_("Listen called for "+r+" "+o),this.listens.has(r)||this.listens.set(r,new Map),v(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),v(!this.listens.get(r).has(o),"listen() called twice for same path/queryId.");const a={onComplete:s,hashFn:t,query:e,tag:i};this.listens.get(r).set(o,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const t=this.outstandingGets_[e];this.sendRequest("g",t.request,i=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(i)})}sendListen_(e){const t=e.query,i=t._path.toString(),s=t._queryIdentifier;this.log_("Listen on "+i+" for "+s);const o={p:i},r="q";e.tag&&(o.q=t._queryObject,o.t=e.tag),o.h=e.hashFn(),this.sendRequest(r,o,a=>{const l=a.d,c=a.s;Pe.warnOnListenWarnings_(l,t),(this.listens.get(i)&&this.listens.get(i).get(s))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(i,s),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,t){if(e&&typeof e=="object"&&Fe(e,"w")){const i=bt(e,"w");if(Array.isArray(i)&&~i.indexOf("no_index")){const s='".indexOn": "'+t._queryParams.getIndex().toString()+'"',o=t._path.toString();me(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${s} at ${o} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||vl(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=lo)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,t=yl(e)?"auth":"gauth",i={cred:e};this.authOverride_===null?i.noauth=!0:typeof this.authOverride_=="object"&&(i.authvar=this.authOverride_),this.sendRequest(t,i,s=>{const o=s.s,r=s.d||"error";this.authToken_===e&&(o==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(o,r))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const t=e.s,i=e.d||"error";t==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,i)})}unlisten(e,t){const i=e._path.toString(),s=e._queryIdentifier;this.log_("Unlisten called for "+i+" "+s),v(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(i,s)&&this.connected_&&this.sendUnlisten_(i,s,e._queryObject,t)}sendUnlisten_(e,t,i,s){this.log_("Unlisten on "+e+" for "+t);const o={p:e},r="n";s&&(o.q=i,o.t=s),this.sendRequest(r,o)}onDisconnectPut(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:i})}onDisconnectMerge(e,t,i){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,i):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:i})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,i,s){const o={p:t,d:i};this.log_("onDisconnect "+e,o),this.sendRequest(e,o,r=>{s&&setTimeout(()=>{s(r.s,r.d)},Math.floor(0))})}put(e,t,i,s){this.putInternal("p",e,t,i,s)}merge(e,t,i,s){this.putInternal("m",e,t,i,s)}putInternal(e,t,i,s,o){this.initConnection_();const r={p:t,d:i};o!==void 0&&(r.h=o),this.outstandingPuts_.push({action:e,request:r,onComplete:s}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+t)}sendPut_(e){const t=this.outstandingPuts_[e].action,i=this.outstandingPuts_[e].request,s=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,i,o=>{this.log_(t+" response",o),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),s&&s(o.s,o.d)})}reportStats(e){if(this.connected_){const t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,i=>{if(i.s!=="ok"){const o=i.d;this.log_("reportStats","Error sending stats: "+o)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+ne(e));const t=e.r,i=this.requestCBHash_[t];i&&(delete this.requestCBHash_[t],i(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),e==="d"?this.onDataUpdate_(t.p,t.d,!1,t.t):e==="m"?this.onDataUpdate_(t.p,t.d,!0,t.t):e==="c"?this.onListenRevoked_(t.p,t.q):e==="ac"?this.onAuthRevoked_(t.s,t.d):e==="apc"?this.onAppCheckRevoked_(t.s,t.d):e==="sd"?this.onSecurityDebugPacket_(t):Ri("Unrecognized action received from server: "+ne(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){v(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Mt,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Mt,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>Od&&(this.reconnectDelay_=Mt),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*Nd)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),i=this.onRealtimeDisconnect_.bind(this),s=this.id+":"+Pe.nextConnectionId_++,o=this.lastSessionId;let r=!1,a=null;const l=function(){a?a.close():(r=!0,i())},c=function(u){v(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(u)};this.realtime_={close:l,sendRequest:c};const d=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[u,h]=await Promise.all([this.authTokenProvider_.getToken(d),this.appCheckTokenProvider_.getToken(d)]);r?le("getToken() completed but was canceled"):(le("getToken() completed. Creating connection."),this.authToken_=u&&u.accessToken,this.appCheckToken_=h&&h.token,a=new Cd(s,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,i,_=>{me(_+" ("+this.repoInfo_.toString()+")"),this.interrupt(Dd)},o))}catch(u){this.log_("Failed to get token: "+u),r||(this.repoInfo_.nodeAdmin&&me(u),l())}}}interrupt(e){le("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){le("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Fs(this.interruptReasons_)&&(this.reconnectDelay_=Mt,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const t=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let i;t?i=t.map(o=>Qi(o)).join("$"):i="default";const s=this.removeListen_(e,i);s&&s.onComplete&&s.onComplete("permission_denied")}removeListen_(e,t){const i=new L(e).toString();let s;if(this.listens.has(i)){const o=this.listens.get(i);s=o.get(t),o.delete(t),o.size===0&&this.listens.delete(i)}else s=void 0;return s}onAuthRevoked_(e,t){le("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=co&&(this.reconnectDelay_=lo,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){le("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=co&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let t="js";e["sdk."+t+"."+Zo.replace(/\./g,"-")]=1,zo()?e["framework.cordova"]=1:ul()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=In.getInstance().currentlyOnline();return Fs(this.interruptReasons_)&&e}}Pe.nextPersistentConnectionId_=0;Pe.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new A(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kn{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){const i=new A(wt,e),s=new A(wt,t);return this.compare(i,s)!==0}minPost(){return A.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let pn;class Er extends Kn{static get __EMPTY_NODE(){return pn}static set __EMPTY_NODE(e){pn=e}compare(e,t){return Et(e.name,t.name)}isDefinedOn(e){throw Ct("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return A.MIN}maxPost(){return new A(ot,pn)}makePost(e,t){return v(typeof e=="string","KeyIndex indexValue must always be a string."),new A(e,pn)}toString(){return".key"}}const gt=new Er;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mn{constructor(e,t,i,s,o=null){this.isReverse_=s,this.resultGenerator_=o,this.nodeStack_=[];let r=1;for(;!e.isEmpty();)if(e=e,r=t?i(e.key,t):1,s&&(r*=-1),r<0)this.isReverse_?e=e.left:e=e.right;else if(r===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(this.resultGenerator_?t=this.resultGenerator_(e.key,e.value):t={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class re{constructor(e,t,i,s,o){this.key=e,this.value=t,this.color=i??re.RED,this.left=s??pe.EMPTY_NODE,this.right=o??pe.EMPTY_NODE}copy(e,t,i,s,o){return new re(e??this.key,t??this.value,i??this.color,s??this.left,o??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let s=this;const o=i(e,s.key);return o<0?s=s.copy(null,null,null,s.left.insert(e,t,i),null):o===0?s=s.copy(null,t,null,null,null):s=s.copy(null,null,null,null,s.right.insert(e,t,i)),s.fixUp_()}removeMin_(){if(this.left.isEmpty())return pe.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let i,s;if(i=this,t(e,i.key)<0)!i.left.isEmpty()&&!i.left.isRed_()&&!i.left.left.isRed_()&&(i=i.moveRedLeft_()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed_()&&(i=i.rotateRight_()),!i.right.isEmpty()&&!i.right.isRed_()&&!i.right.left.isRed_()&&(i=i.moveRedRight_()),t(e,i.key)===0){if(i.right.isEmpty())return pe.EMPTY_NODE;s=i.right.min_(),i=i.copy(s.key,s.value,null,null,i.right.removeMin_())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,re.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,re.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}re.RED=!0;re.BLACK=!1;class Md{copy(e,t,i,s,o){return this}insert(e,t,i){return new re(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class pe{constructor(e,t=pe.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new pe(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,re.BLACK,null,null))}remove(e){return new pe(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,re.BLACK,null,null))}get(e){let t,i=this.root_;for(;!i.isEmpty();){if(t=this.comparator_(e,i.key),t===0)return i.value;t<0?i=i.left:t>0&&(i=i.right)}return null}getPredecessorKey(e){let t,i=this.root_,s=null;for(;!i.isEmpty();)if(t=this.comparator_(e,i.key),t===0){if(i.left.isEmpty())return s?s.key:null;for(i=i.left;!i.right.isEmpty();)i=i.right;return i.key}else t<0?i=i.left:t>0&&(s=i,i=i.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new mn(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new mn(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new mn(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new mn(this.root_,null,this.comparator_,!0,e)}}pe.EMPTY_NODE=new Md;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pd(n,e){return Et(n.name,e.name)}function ts(n,e){return Et(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Oi;function $d(n){Oi=n}const Ir=function(n){return typeof n=="number"?"number:"+sr(n):"string:"+n},Ar=function(n){if(n.isLeafNode()){const e=n.val();v(typeof e=="string"||typeof e=="number"||typeof e=="object"&&Fe(e,".sv"),"Priority must be a string or number.")}else v(n===Oi||n.isEmpty(),"priority of unexpected type.");v(n===Oi||n.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let uo;class oe{static set __childrenNodeConstructor(e){uo=e}static get __childrenNodeConstructor(){return uo}constructor(e,t=oe.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,v(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),Ar(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new oe(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:oe.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return R(e)?this:I(e)===".priority"?this.priorityNode_:oe.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return e===".priority"?this.updatePriority(t):t.isEmpty()&&e!==".priority"?this:oe.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){const i=I(e);return i===null?t:t.isEmpty()&&i!==".priority"?this:(v(i!==".priority"||Ke(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(i,oe.__childrenNodeConstructor.EMPTY_NODE.updateChild(V(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+Ir(this.priorityNode_.val())+":");const t=typeof this.value_;e+=t+":",t==="number"?e+=sr(this.value_):e+=this.value_,this.lazyHash_=tr(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===oe.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof oe.__childrenNodeConstructor?-1:(v(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const t=typeof e.value_,i=typeof this.value_,s=oe.VALUE_TYPE_ORDER.indexOf(t),o=oe.VALUE_TYPE_ORDER.indexOf(i);return v(s>=0,"Unknown leaf type: "+t),v(o>=0,"Unknown leaf type: "+i),s===o?i==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:o-s}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}else return!1}}oe.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Rr,Nr;function Ld(n){Rr=n}function Fd(n){Nr=n}class Bd extends Kn{compare(e,t){const i=e.node.getPriority(),s=t.node.getPriority(),o=i.compareTo(s);return o===0?Et(e.name,t.name):o}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return A.MIN}maxPost(){return new A(ot,new oe("[PRIORITY-POST]",Nr))}makePost(e,t){const i=Rr(e);return new A(t,new oe("[PRIORITY-POST]",i))}toString(){return".priority"}}const Q=new Bd;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vd=Math.log(2);class Ud{constructor(e){const t=o=>parseInt(Math.log(o)/Vd,10),i=o=>parseInt(Array(o+1).join("1"),2);this.count=t(e+1),this.current_=this.count-1;const s=i(this.count);this.bits_=e+1&s}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const An=function(n,e,t,i){n.sort(e);const s=function(l,c){const d=c-l;let u,h;if(d===0)return null;if(d===1)return u=n[l],h=t?t(u):u,new re(h,u.node,re.BLACK,null,null);{const _=parseInt(d/2,10)+l,b=s(l,_),C=s(_+1,c);return u=n[_],h=t?t(u):u,new re(h,u.node,re.BLACK,b,C)}},o=function(l){let c=null,d=null,u=n.length;const h=function(b,C){const g=u-b,Y=u;u-=b;const U=s(g+1,Y),E=n[g],ee=t?t(E):E;_(new re(ee,E.node,C,null,U))},_=function(b){c?(c.left=b,c=b):(d=b,c=b)};for(let b=0;b<l.count;++b){const C=l.nextBitIsOne(),g=Math.pow(2,l.count-(b+1));C?h(g,re.BLACK):(h(g,re.BLACK),h(g,re.RED))}return d},r=new Ud(n.length),a=o(r);return new pe(i||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ui;const ut={};class Me{static get Default(){return v(ut&&Q,"ChildrenNode.ts has not been loaded"),ui=ui||new Me({".priority":ut},{".priority":Q}),ui}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){const t=bt(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof pe?t:null}hasIndex(e){return Fe(this.indexSet_,e.toString())}addIndex(e,t){v(e!==gt,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const i=[];let s=!1;const o=t.getIterator(A.Wrap);let r=o.getNext();for(;r;)s=s||e.isDefinedOn(r.node),i.push(r),r=o.getNext();let a;s?a=An(i,e.getCompare()):a=ut;const l=e.toString(),c=Object.assign({},this.indexSet_);c[l]=e;const d=Object.assign({},this.indexes_);return d[l]=a,new Me(d,c)}addToIndexes(e,t){const i=Tn(this.indexes_,(s,o)=>{const r=bt(this.indexSet_,o);if(v(r,"Missing index implementation for "+o),s===ut)if(r.isDefinedOn(e.node)){const a=[],l=t.getIterator(A.Wrap);let c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),An(a,r.getCompare())}else return ut;else{const a=t.get(e.name);let l=s;return a&&(l=l.remove(new A(e.name,a))),l.insert(e,e.node)}});return new Me(i,this.indexSet_)}removeFromIndexes(e,t){const i=Tn(this.indexes_,s=>{if(s===ut)return s;{const o=t.get(e.name);return o?s.remove(new A(e.name,o)):s}});return new Me(i,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Pt;class S{static get EMPTY_NODE(){return Pt||(Pt=new S(new pe(ts),null,Me.Default))}constructor(e,t,i){this.children_=e,this.priorityNode_=t,this.indexMap_=i,this.lazyHash_=null,this.priorityNode_&&Ar(this.priorityNode_),this.children_.isEmpty()&&v(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Pt}updatePriority(e){return this.children_.isEmpty()?this:new S(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const t=this.children_.get(e);return t===null?Pt:t}}getChild(e){const t=I(e);return t===null?this:this.getImmediateChild(t).getChild(V(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,t){if(v(t,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(t);{const i=new A(e,t);let s,o;t.isEmpty()?(s=this.children_.remove(e),o=this.indexMap_.removeFromIndexes(i,this.children_)):(s=this.children_.insert(e,t),o=this.indexMap_.addToIndexes(i,this.children_));const r=s.isEmpty()?Pt:this.priorityNode_;return new S(s,r,o)}}updateChild(e,t){const i=I(e);if(i===null)return t;{v(I(e)!==".priority"||Ke(e)===1,".priority must be the last token in a path");const s=this.getImmediateChild(i).updateChild(V(e),t);return this.updateImmediateChild(i,s)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const t={};let i=0,s=0,o=!0;if(this.forEachChild(Q,(r,a)=>{t[r]=a.val(e),i++,o&&S.INTEGER_REGEXP_.test(r)?s=Math.max(s,Number(r)):o=!1}),!e&&o&&s<2*i){const r=[];for(const a in t)r[a]=t[a];return r}else return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+Ir(this.getPriority().val())+":"),this.forEachChild(Q,(t,i)=>{const s=i.hash();s!==""&&(e+=":"+t+":"+s)}),this.lazyHash_=e===""?"":tr(e)}return this.lazyHash_}getPredecessorChildName(e,t,i){const s=this.resolveIndex_(i);if(s){const o=s.getPredecessorKey(new A(e,t));return o?o.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const t=this.resolveIndex_(e);if(t){const i=t.minKey();return i&&i.name}else return this.children_.minKey()}getFirstChild(e){const t=this.getFirstChildName(e);return t?new A(t,this.children_.get(t)):null}getLastChildName(e){const t=this.resolveIndex_(e);if(t){const i=t.maxKey();return i&&i.name}else return this.children_.maxKey()}getLastChild(e){const t=this.getLastChildName(e);return t?new A(t,this.children_.get(t)):null}forEachChild(e,t){const i=this.resolveIndex_(e);return i?i.inorderTraversal(s=>t(s.name,s.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){const i=this.resolveIndex_(t);if(i)return i.getIteratorFrom(e,s=>s);{const s=this.children_.getIteratorFrom(e.name,A.Wrap);let o=s.peek();for(;o!=null&&t.compare(o,e)<0;)s.getNext(),o=s.peek();return s}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){const i=this.resolveIndex_(t);if(i)return i.getReverseIteratorFrom(e,s=>s);{const s=this.children_.getReverseIteratorFrom(e.name,A.Wrap);let o=s.peek();for(;o!=null&&t.compare(o,e)>0;)s.getNext(),o=s.peek();return s}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===an?-1:0}withIndex(e){if(e===gt||this.indexMap_.hasIndex(e))return this;{const t=this.indexMap_.addIndex(e,this.children_);return new S(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===gt||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const t=e;if(this.getPriority().equals(t.getPriority()))if(this.children_.count()===t.children_.count()){const i=this.getIterator(Q),s=t.getIterator(Q);let o=i.getNext(),r=s.getNext();for(;o&&r;){if(o.name!==r.name||!o.node.equals(r.node))return!1;o=i.getNext(),r=s.getNext()}return o===null&&r===null}else return!1;else return!1}}resolveIndex_(e){return e===gt?null:this.indexMap_.get(e.toString())}}S.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class Wd extends S{constructor(){super(new pe(ts),S.EMPTY_NODE,Me.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return S.EMPTY_NODE}isEmpty(){return!1}}const an=new Wd;Object.defineProperties(A,{MIN:{value:new A(wt,S.EMPTY_NODE)},MAX:{value:new A(ot,an)}});Er.__EMPTY_NODE=S.EMPTY_NODE;oe.__childrenNodeConstructor=S;$d(an);Fd(an);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hd=!0;function ae(n,e=null){if(n===null)return S.EMPTY_NODE;if(typeof n=="object"&&".priority"in n&&(e=n[".priority"]),v(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof n=="object"&&".value"in n&&n[".value"]!==null&&(n=n[".value"]),typeof n!="object"||".sv"in n){const t=n;return new oe(t,ae(e))}if(!(n instanceof Array)&&Hd){const t=[];let i=!1;if(ge(n,(r,a)=>{if(r.substring(0,1)!=="."){const l=ae(a);l.isEmpty()||(i=i||!l.getPriority().isEmpty(),t.push(new A(r,l)))}}),t.length===0)return S.EMPTY_NODE;const o=An(t,Pd,r=>r.name,ts);if(i){const r=An(t,Q.getCompare());return new S(o,ae(e),new Me({".priority":r},{".priority":Q}))}else return new S(o,ae(e),Me.Default)}else{let t=S.EMPTY_NODE;return ge(n,(i,s)=>{if(Fe(n,i)&&i.substring(0,1)!=="."){const o=ae(s);(o.isLeafNode()||!o.isEmpty())&&(t=t.updateImmediateChild(i,o))}}),t.updatePriority(ae(e))}}Ld(ae);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zd extends Kn{constructor(e){super(),this.indexPath_=e,v(!R(e)&&I(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){const i=this.extractChild(e.node),s=this.extractChild(t.node),o=i.compareTo(s);return o===0?Et(e.name,t.name):o}makePost(e,t){const i=ae(e),s=S.EMPTY_NODE.updateChild(this.indexPath_,i);return new A(t,s)}maxPost(){const e=S.EMPTY_NODE.updateChild(this.indexPath_,an);return new A(ot,e)}toString(){return Sr(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qd extends Kn{compare(e,t){const i=e.node.compareTo(t.node);return i===0?Et(e.name,t.name):i}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return A.MIN}maxPost(){return A.MAX}makePost(e,t){const i=ae(e);return new A(t,i)}toString(){return".value"}}const Kd=new qd;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Or(n){return{type:"value",snapshotNode:n}}function xt(n,e){return{type:"child_added",snapshotNode:e,childName:n}}function Yt(n,e){return{type:"child_removed",snapshotNode:e,childName:n}}function Xt(n,e,t){return{type:"child_changed",snapshotNode:e,childName:n,oldSnap:t}}function Gd(n,e){return{type:"child_moved",snapshotNode:e,childName:n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ns{constructor(e){this.index_=e}updateChild(e,t,i,s,o,r){v(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(t);return a.getChild(s).equals(i.getChild(s))&&a.isEmpty()===i.isEmpty()||(r!=null&&(i.isEmpty()?e.hasChild(t)?r.trackChildChange(Yt(t,a)):v(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?r.trackChildChange(xt(t,i)):r.trackChildChange(Xt(t,i,a))),e.isLeafNode()&&i.isEmpty())?e:e.updateImmediateChild(t,i).withIndex(this.index_)}updateFullNode(e,t,i){return i!=null&&(e.isLeafNode()||e.forEachChild(Q,(s,o)=>{t.hasChild(s)||i.trackChildChange(Yt(s,o))}),t.isLeafNode()||t.forEachChild(Q,(s,o)=>{if(e.hasChild(s)){const r=e.getImmediateChild(s);r.equals(o)||i.trackChildChange(Xt(s,o,r))}else i.trackChildChange(xt(s,o))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?S.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jt{constructor(e){this.indexedFilter_=new ns(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Jt.getStartPost_(e),this.endPost_=Jt.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,i=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&i}updateChild(e,t,i,s,o,r){return this.matches(new A(t,i))||(i=S.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,i,s,o,r)}updateFullNode(e,t,i){t.isLeafNode()&&(t=S.EMPTY_NODE);let s=t.withIndex(this.index_);s=s.updatePriority(S.EMPTY_NODE);const o=this;return t.forEachChild(Q,(r,a)=>{o.matches(new A(r,a))||(s=s.updateImmediateChild(r,S.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jd{constructor(e){this.withinDirectionalStart=t=>this.reverse_?this.withinEndPost(t):this.withinStartPost(t),this.withinDirectionalEnd=t=>this.reverse_?this.withinStartPost(t):this.withinEndPost(t),this.withinStartPost=t=>{const i=this.index_.compare(this.rangedFilter_.getStartPost(),t);return this.startIsInclusive_?i<=0:i<0},this.withinEndPost=t=>{const i=this.index_.compare(t,this.rangedFilter_.getEndPost());return this.endIsInclusive_?i<=0:i<0},this.rangedFilter_=new Jt(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,i,s,o,r){return this.rangedFilter_.matches(new A(t,i))||(i=S.EMPTY_NODE),e.getImmediateChild(t).equals(i)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,i,s,o,r):this.fullLimitUpdateChild_(e,t,i,o,r)}updateFullNode(e,t,i){let s;if(t.isLeafNode()||t.isEmpty())s=S.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<t.numChildren()&&t.isIndexed(this.index_)){s=S.EMPTY_NODE.withIndex(this.index_);let o;this.reverse_?o=t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):o=t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let r=0;for(;o.hasNext()&&r<this.limit_;){const a=o.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))s=s.updateImmediateChild(a.name,a.node),r++;else break;else continue}}else{s=t.withIndex(this.index_),s=s.updatePriority(S.EMPTY_NODE);let o;this.reverse_?o=s.getReverseIterator(this.index_):o=s.getIterator(this.index_);let r=0;for(;o.hasNext();){const a=o.getNext();r<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?r++:s=s.updateImmediateChild(a.name,S.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,s,i)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,i,s,o){let r;if(this.reverse_){const u=this.index_.getCompare();r=(h,_)=>u(_,h)}else r=this.index_.getCompare();const a=e;v(a.numChildren()===this.limit_,"");const l=new A(t,i),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),d=this.rangedFilter_.matches(l);if(a.hasChild(t)){const u=a.getImmediateChild(t);let h=s.getChildAfterChild(this.index_,c,this.reverse_);for(;h!=null&&(h.name===t||a.hasChild(h.name));)h=s.getChildAfterChild(this.index_,h,this.reverse_);const _=h==null?1:r(h,l);if(d&&!i.isEmpty()&&_>=0)return o!=null&&o.trackChildChange(Xt(t,i,u)),a.updateImmediateChild(t,i);{o!=null&&o.trackChildChange(Yt(t,u));const C=a.updateImmediateChild(t,S.EMPTY_NODE);return h!=null&&this.rangedFilter_.matches(h)?(o!=null&&o.trackChildChange(xt(h.name,h.node)),C.updateImmediateChild(h.name,h.node)):C}}else return i.isEmpty()?e:d&&r(c,l)>=0?(o!=null&&(o.trackChildChange(Yt(c.name,c.node)),o.trackChildChange(xt(t,i))),a.updateImmediateChild(t,i).updateImmediateChild(c.name,S.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class is{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Q}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return v(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return v(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:wt}hasEnd(){return this.endSet_}getIndexEndValue(){return v(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return v(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:ot}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return v(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Q}copy(){const e=new is;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function Qd(n){return n.loadsAllData()?new ns(n.getIndex()):n.hasLimit()?new jd(n):new Jt(n)}function ho(n){const e={};if(n.isDefault())return e;let t;if(n.index_===Q?t="$priority":n.index_===Kd?t="$value":n.index_===gt?t="$key":(v(n.index_ instanceof zd,"Unrecognized index type!"),t=n.index_.toString()),e.orderBy=ne(t),n.startSet_){const i=n.startAfterSet_?"startAfter":"startAt";e[i]=ne(n.indexStartValue_),n.startNameSet_&&(e[i]+=","+ne(n.indexStartName_))}if(n.endSet_){const i=n.endBeforeSet_?"endBefore":"endAt";e[i]=ne(n.indexEndValue_),n.endNameSet_&&(e[i]+=","+ne(n.indexEndName_))}return n.limitSet_&&(n.isViewFromLeft()?e.limitToFirst=n.limit_:e.limitToLast=n.limit_),e}function fo(n){const e={};if(n.startSet_&&(e.sp=n.indexStartValue_,n.startNameSet_&&(e.sn=n.indexStartName_),e.sin=!n.startAfterSet_),n.endSet_&&(e.ep=n.indexEndValue_,n.endNameSet_&&(e.en=n.indexEndName_),e.ein=!n.endBeforeSet_),n.limitSet_){e.l=n.limit_;let t=n.viewFrom_;t===""&&(n.isViewFromLeft()?t="l":t="r"),e.vf=t}return n.index_!==Q&&(e.i=n.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rn extends wr{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return t!==void 0?"tag$"+t:(v(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,i,s){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=i,this.appCheckTokenProvider_=s,this.log_=rn("p:rest:"),this.listens_={}}listen(e,t,i,s){const o=e._path.toString();this.log_("Listen called for "+o+" "+e._queryIdentifier);const r=Rn.getListenId_(e,i),a={};this.listens_[r]=a;const l=ho(e._queryParams);this.restRequest_(o+".json",l,(c,d)=>{let u=d;if(c===404&&(u=null,c=null),c===null&&this.onDataUpdate_(o,u,!1,i),bt(this.listens_,r)===a){let h;c?c===401?h="permission_denied":h="rest_error:"+c:h="ok",s(h,null)}})}unlisten(e,t){const i=Rn.getListenId_(e,t);delete this.listens_[i]}get(e){const t=ho(e._queryParams),i=e._path.toString(),s=new zn;return this.restRequest_(i+".json",t,(o,r)=>{let a=r;o===404&&(a=null,o=null),o===null?(this.onDataUpdate_(i,a,!1,null),s.resolve(a)):s.reject(new Error(a))}),s.promise}refreshAuthToken(e){}restRequest_(e,t={},i){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([s,o])=>{s&&s.accessToken&&(t.auth=s.accessToken),o&&o.token&&(t.ac=o.token);const r=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+bl(t);this.log_("Sending REST request for "+r);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(i&&a.readyState===4){this.log_("REST Response for "+r+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=Kt(a.responseText)}catch{me("Failed to parse JSON response for "+r+": "+a.responseText)}i(null,l)}else a.status!==401&&a.status!==404&&me("Got unsuccessful REST response for "+r+" Status: "+a.status),i(a.status);i=null}},a.open("GET",r,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yd{constructor(){this.rootNode_=S.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nn(){return{value:null,children:new Map}}function Dr(n,e,t){if(R(e))n.value=t,n.children.clear();else if(n.value!==null)n.value=n.value.updateChild(e,t);else{const i=I(e);n.children.has(i)||n.children.set(i,Nn());const s=n.children.get(i);e=V(e),Dr(s,e,t)}}function Di(n,e,t){n.value!==null?t(e,n.value):Xd(n,(i,s)=>{const o=new L(e.toString()+"/"+i);Di(s,o,t)})}function Xd(n,e){n.children.forEach((t,i)=>{e(i,t)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jd{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),t=Object.assign({},e);return this.last_&&ge(this.last_,(i,s)=>{t[i]=t[i]-s}),this.last_=e,t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const po=10*1e3,Zd=30*1e3,eu=300*1e3;class tu{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new Jd(e);const i=po+(Zd-po)*Math.random();Wt(this.reportStats_.bind(this),Math.floor(i))}reportStats_(){const e=this.statsListener_.get(),t={};let i=!1;ge(e,(s,o)=>{o>0&&Fe(this.statsToReport_,s)&&(t[s]=o,i=!0)}),i&&this.server_.reportStats(t),Wt(this.reportStats_.bind(this),Math.floor(Math.random()*2*eu))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ce;(function(n){n[n.OVERWRITE=0]="OVERWRITE",n[n.MERGE=1]="MERGE",n[n.ACK_USER_WRITE=2]="ACK_USER_WRITE",n[n.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Ce||(Ce={}));function Mr(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function ss(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function os(n){return{fromUser:!1,fromServer:!0,queryId:n,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class On{constructor(e,t,i){this.path=e,this.affectedTree=t,this.revert=i,this.type=Ce.ACK_USER_WRITE,this.source=Mr()}operationForChild(e){if(R(this.path)){if(this.affectedTree.value!=null)return v(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const t=this.affectedTree.subtree(new L(e));return new On(O(),t,this.revert)}}else return v(I(this.path)===e,"operationForChild called for unrelated child."),new On(V(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zt{constructor(e,t){this.source=e,this.path=t,this.type=Ce.LISTEN_COMPLETE}operationForChild(e){return R(this.path)?new Zt(this.source,O()):new Zt(this.source,V(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(e,t,i){this.source=e,this.path=t,this.snap=i,this.type=Ce.OVERWRITE}operationForChild(e){return R(this.path)?new rt(this.source,O(),this.snap.getImmediateChild(e)):new rt(this.source,V(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class en{constructor(e,t,i){this.source=e,this.path=t,this.children=i,this.type=Ce.MERGE}operationForChild(e){if(R(this.path)){const t=this.children.subtree(new L(e));return t.isEmpty()?null:t.value?new rt(this.source,O(),t.value):new en(this.source,O(),t)}else return v(I(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new en(this.source,V(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ge{constructor(e,t,i){this.node_=e,this.fullyInitialized_=t,this.filtered_=i}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(R(e))return this.isFullyInitialized()&&!this.filtered_;const t=I(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nu{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function iu(n,e,t,i){const s=[],o=[];return e.forEach(r=>{r.type==="child_changed"&&n.index_.indexedValueChanged(r.oldSnap,r.snapshotNode)&&o.push(Gd(r.childName,r.snapshotNode))}),$t(n,s,"child_removed",e,i,t),$t(n,s,"child_added",e,i,t),$t(n,s,"child_moved",o,i,t),$t(n,s,"child_changed",e,i,t),$t(n,s,"value",e,i,t),s}function $t(n,e,t,i,s,o){const r=i.filter(a=>a.type===t);r.sort((a,l)=>ou(n,a,l)),r.forEach(a=>{const l=su(n,a,o);s.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,n.query_))})})}function su(n,e,t){return e.type==="value"||e.type==="child_removed"||(e.prevName=t.getPredecessorChildName(e.childName,e.snapshotNode,n.index_)),e}function ou(n,e,t){if(e.childName==null||t.childName==null)throw Ct("Should only compare child_ events.");const i=new A(e.childName,e.snapshotNode),s=new A(t.childName,t.snapshotNode);return n.index_.compare(i,s)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gn(n,e){return{eventCache:n,serverCache:e}}function Ht(n,e,t,i){return Gn(new Ge(e,t,i),n.serverCache)}function Pr(n,e,t,i){return Gn(n.eventCache,new Ge(e,t,i))}function Dn(n){return n.eventCache.isFullyInitialized()?n.eventCache.getNode():null}function at(n){return n.serverCache.isFullyInitialized()?n.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let hi;const ru=()=>(hi||(hi=new pe(qc)),hi);class W{static fromObject(e){let t=new W(null);return ge(e,(i,s)=>{t=t.set(new L(i),s)}),t}constructor(e,t=ru()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:O(),value:this.value};if(R(e))return null;{const i=I(e),s=this.children.get(i);if(s!==null){const o=s.findRootMostMatchingPathAndValue(V(e),t);return o!=null?{path:ie(new L(i),o.path),value:o.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(R(e))return this;{const t=I(e),i=this.children.get(t);return i!==null?i.subtree(V(e)):new W(null)}}set(e,t){if(R(e))return new W(t,this.children);{const i=I(e),o=(this.children.get(i)||new W(null)).set(V(e),t),r=this.children.insert(i,o);return new W(this.value,r)}}remove(e){if(R(e))return this.children.isEmpty()?new W(null):new W(null,this.children);{const t=I(e),i=this.children.get(t);if(i){const s=i.remove(V(e));let o;return s.isEmpty()?o=this.children.remove(t):o=this.children.insert(t,s),this.value===null&&o.isEmpty()?new W(null):new W(this.value,o)}else return this}}get(e){if(R(e))return this.value;{const t=I(e),i=this.children.get(t);return i?i.get(V(e)):null}}setTree(e,t){if(R(e))return t;{const i=I(e),o=(this.children.get(i)||new W(null)).setTree(V(e),t);let r;return o.isEmpty()?r=this.children.remove(i):r=this.children.insert(i,o),new W(this.value,r)}}fold(e){return this.fold_(O(),e)}fold_(e,t){const i={};return this.children.inorderTraversal((s,o)=>{i[s]=o.fold_(ie(e,s),t)}),t(e,this.value,i)}findOnPath(e,t){return this.findOnPath_(e,O(),t)}findOnPath_(e,t,i){const s=this.value?i(t,this.value):!1;if(s)return s;if(R(e))return null;{const o=I(e),r=this.children.get(o);return r?r.findOnPath_(V(e),ie(t,o),i):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,O(),t)}foreachOnPath_(e,t,i){if(R(e))return this;{this.value&&i(t,this.value);const s=I(e),o=this.children.get(s);return o?o.foreachOnPath_(V(e),ie(t,s),i):new W(null)}}foreach(e){this.foreach_(O(),e)}foreach_(e,t){this.children.inorderTraversal((i,s)=>{s.foreach_(ie(e,i),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,i)=>{i.value&&e(t,i.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ke{constructor(e){this.writeTree_=e}static empty(){return new ke(new W(null))}}function zt(n,e,t){if(R(e))return new ke(new W(t));{const i=n.writeTree_.findRootMostValueAndPath(e);if(i!=null){const s=i.path;let o=i.value;const r=de(s,e);return o=o.updateChild(r,t),new ke(n.writeTree_.set(s,o))}else{const s=new W(t),o=n.writeTree_.setTree(e,s);return new ke(o)}}}function mo(n,e,t){let i=n;return ge(t,(s,o)=>{i=zt(i,ie(e,s),o)}),i}function go(n,e){if(R(e))return ke.empty();{const t=n.writeTree_.setTree(e,new W(null));return new ke(t)}}function Mi(n,e){return lt(n,e)!=null}function lt(n,e){const t=n.writeTree_.findRootMostValueAndPath(e);return t!=null?n.writeTree_.get(t.path).getChild(de(t.path,e)):null}function _o(n){const e=[],t=n.writeTree_.value;return t!=null?t.isLeafNode()||t.forEachChild(Q,(i,s)=>{e.push(new A(i,s))}):n.writeTree_.children.inorderTraversal((i,s)=>{s.value!=null&&e.push(new A(i,s.value))}),e}function He(n,e){if(R(e))return n;{const t=lt(n,e);return t!=null?new ke(new W(t)):new ke(n.writeTree_.subtree(e))}}function Pi(n){return n.writeTree_.isEmpty()}function Tt(n,e){return $r(O(),n.writeTree_,e)}function $r(n,e,t){if(e.value!=null)return t.updateChild(n,e.value);{let i=null;return e.children.inorderTraversal((s,o)=>{s===".priority"?(v(o.value!==null,"Priority writes must always be leaf nodes"),i=o.value):t=$r(ie(n,s),o,t)}),!t.getChild(n).isEmpty()&&i!==null&&(t=t.updateChild(ie(n,".priority"),i)),t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jn(n,e){return Vr(e,n)}function au(n,e,t,i,s){v(i>n.lastWriteId,"Stacking an older write on top of newer ones"),s===void 0&&(s=!0),n.allWrites.push({path:e,snap:t,writeId:i,visible:s}),s&&(n.visibleWrites=zt(n.visibleWrites,e,t)),n.lastWriteId=i}function lu(n,e){for(let t=0;t<n.allWrites.length;t++){const i=n.allWrites[t];if(i.writeId===e)return i}return null}function cu(n,e){const t=n.allWrites.findIndex(a=>a.writeId===e);v(t>=0,"removeWrite called with nonexistent writeId.");const i=n.allWrites[t];n.allWrites.splice(t,1);let s=i.visible,o=!1,r=n.allWrites.length-1;for(;s&&r>=0;){const a=n.allWrites[r];a.visible&&(r>=t&&du(a,i.path)?s=!1:Se(i.path,a.path)&&(o=!0)),r--}if(s){if(o)return uu(n),!0;if(i.snap)n.visibleWrites=go(n.visibleWrites,i.path);else{const a=i.children;ge(a,l=>{n.visibleWrites=go(n.visibleWrites,ie(i.path,l))})}return!0}else return!1}function du(n,e){if(n.snap)return Se(n.path,e);for(const t in n.children)if(n.children.hasOwnProperty(t)&&Se(ie(n.path,t),e))return!0;return!1}function uu(n){n.visibleWrites=Lr(n.allWrites,hu,O()),n.allWrites.length>0?n.lastWriteId=n.allWrites[n.allWrites.length-1].writeId:n.lastWriteId=-1}function hu(n){return n.visible}function Lr(n,e,t){let i=ke.empty();for(let s=0;s<n.length;++s){const o=n[s];if(e(o)){const r=o.path;let a;if(o.snap)Se(t,r)?(a=de(t,r),i=zt(i,a,o.snap)):Se(r,t)&&(a=de(r,t),i=zt(i,O(),o.snap.getChild(a)));else if(o.children){if(Se(t,r))a=de(t,r),i=mo(i,a,o.children);else if(Se(r,t))if(a=de(r,t),R(a))i=mo(i,O(),o.children);else{const l=bt(o.children,I(a));if(l){const c=l.getChild(V(a));i=zt(i,O(),c)}}}else throw Ct("WriteRecord should have .snap or .children")}}return i}function Fr(n,e,t,i,s){if(!i&&!s){const o=lt(n.visibleWrites,e);if(o!=null)return o;{const r=He(n.visibleWrites,e);if(Pi(r))return t;if(t==null&&!Mi(r,O()))return null;{const a=t||S.EMPTY_NODE;return Tt(r,a)}}}else{const o=He(n.visibleWrites,e);if(!s&&Pi(o))return t;if(!s&&t==null&&!Mi(o,O()))return null;{const r=function(c){return(c.visible||s)&&(!i||!~i.indexOf(c.writeId))&&(Se(c.path,e)||Se(e,c.path))},a=Lr(n.allWrites,r,e),l=t||S.EMPTY_NODE;return Tt(a,l)}}}function fu(n,e,t){let i=S.EMPTY_NODE;const s=lt(n.visibleWrites,e);if(s)return s.isLeafNode()||s.forEachChild(Q,(o,r)=>{i=i.updateImmediateChild(o,r)}),i;if(t){const o=He(n.visibleWrites,e);return t.forEachChild(Q,(r,a)=>{const l=Tt(He(o,new L(r)),a);i=i.updateImmediateChild(r,l)}),_o(o).forEach(r=>{i=i.updateImmediateChild(r.name,r.node)}),i}else{const o=He(n.visibleWrites,e);return _o(o).forEach(r=>{i=i.updateImmediateChild(r.name,r.node)}),i}}function pu(n,e,t,i,s){v(i||s,"Either existingEventSnap or existingServerSnap must exist");const o=ie(e,t);if(Mi(n.visibleWrites,o))return null;{const r=He(n.visibleWrites,o);return Pi(r)?s.getChild(t):Tt(r,s.getChild(t))}}function mu(n,e,t,i){const s=ie(e,t),o=lt(n.visibleWrites,s);if(o!=null)return o;if(i.isCompleteForChild(t)){const r=He(n.visibleWrites,s);return Tt(r,i.getNode().getImmediateChild(t))}else return null}function gu(n,e){return lt(n.visibleWrites,e)}function _u(n,e,t,i,s,o,r){let a;const l=He(n.visibleWrites,e),c=lt(l,O());if(c!=null)a=c;else if(t!=null)a=Tt(l,t);else return[];if(a=a.withIndex(r),!a.isEmpty()&&!a.isLeafNode()){const d=[],u=r.getCompare(),h=o?a.getReverseIteratorFrom(i,r):a.getIteratorFrom(i,r);let _=h.getNext();for(;_&&d.length<s;)u(_,i)!==0&&d.push(_),_=h.getNext();return d}else return[]}function yu(){return{visibleWrites:ke.empty(),allWrites:[],lastWriteId:-1}}function Mn(n,e,t,i){return Fr(n.writeTree,n.treePath,e,t,i)}function rs(n,e){return fu(n.writeTree,n.treePath,e)}function yo(n,e,t,i){return pu(n.writeTree,n.treePath,e,t,i)}function Pn(n,e){return gu(n.writeTree,ie(n.treePath,e))}function vu(n,e,t,i,s,o){return _u(n.writeTree,n.treePath,e,t,i,s,o)}function as(n,e,t){return mu(n.writeTree,n.treePath,e,t)}function Br(n,e){return Vr(ie(n.treePath,e),n.writeTree)}function Vr(n,e){return{treePath:n,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bu{constructor(){this.changeMap=new Map}trackChildChange(e){const t=e.type,i=e.childName;v(t==="child_added"||t==="child_changed"||t==="child_removed","Only child changes supported for tracking"),v(i!==".priority","Only non-priority child changes can be tracked.");const s=this.changeMap.get(i);if(s){const o=s.type;if(t==="child_added"&&o==="child_removed")this.changeMap.set(i,Xt(i,e.snapshotNode,s.snapshotNode));else if(t==="child_removed"&&o==="child_added")this.changeMap.delete(i);else if(t==="child_removed"&&o==="child_changed")this.changeMap.set(i,Yt(i,s.oldSnap));else if(t==="child_changed"&&o==="child_added")this.changeMap.set(i,xt(i,e.snapshotNode));else if(t==="child_changed"&&o==="child_changed")this.changeMap.set(i,Xt(i,e.snapshotNode,s.oldSnap));else throw Ct("Illegal combination of changes: "+e+" occurred after "+s)}else this.changeMap.set(i,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wu{getCompleteChild(e){return null}getChildAfterChild(e,t,i){return null}}const Ur=new wu;class ls{constructor(e,t,i=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=i}getCompleteChild(e){const t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{const i=this.optCompleteServerCache_!=null?new Ge(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return as(this.writes_,e,i)}}getChildAfterChild(e,t,i){const s=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:at(this.viewCache_),o=vu(this.writes_,s,t,1,i,e);return o.length===0?null:o[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xu(n){return{filter:n}}function Tu(n,e){v(e.eventCache.getNode().isIndexed(n.filter.getIndex()),"Event snap not indexed"),v(e.serverCache.getNode().isIndexed(n.filter.getIndex()),"Server snap not indexed")}function Su(n,e,t,i,s){const o=new bu;let r,a;if(t.type===Ce.OVERWRITE){const c=t;c.source.fromUser?r=$i(n,e,c.path,c.snap,i,s,o):(v(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!R(c.path),r=$n(n,e,c.path,c.snap,i,s,a,o))}else if(t.type===Ce.MERGE){const c=t;c.source.fromUser?r=ku(n,e,c.path,c.children,i,s,o):(v(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),r=Li(n,e,c.path,c.children,i,s,a,o))}else if(t.type===Ce.ACK_USER_WRITE){const c=t;c.revert?r=Au(n,e,c.path,i,s,o):r=Eu(n,e,c.path,c.affectedTree,i,s,o)}else if(t.type===Ce.LISTEN_COMPLETE)r=Iu(n,e,t.path,i,o);else throw Ct("Unknown operation type: "+t.type);const l=o.getChanges();return Cu(e,r,l),{viewCache:r,changes:l}}function Cu(n,e,t){const i=e.eventCache;if(i.isFullyInitialized()){const s=i.getNode().isLeafNode()||i.getNode().isEmpty(),o=Dn(n);(t.length>0||!n.eventCache.isFullyInitialized()||s&&!i.getNode().equals(o)||!i.getNode().getPriority().equals(o.getPriority()))&&t.push(Or(Dn(e)))}}function Wr(n,e,t,i,s,o){const r=e.eventCache;if(Pn(i,t)!=null)return e;{let a,l;if(R(t))if(v(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=at(e),d=c instanceof S?c:S.EMPTY_NODE,u=rs(i,d);a=n.filter.updateFullNode(e.eventCache.getNode(),u,o)}else{const c=Mn(i,at(e));a=n.filter.updateFullNode(e.eventCache.getNode(),c,o)}else{const c=I(t);if(c===".priority"){v(Ke(t)===1,"Can't have a priority with additional path components");const d=r.getNode();l=e.serverCache.getNode();const u=yo(i,t,d,l);u!=null?a=n.filter.updatePriority(d,u):a=r.getNode()}else{const d=V(t);let u;if(r.isCompleteForChild(c)){l=e.serverCache.getNode();const h=yo(i,t,r.getNode(),l);h!=null?u=r.getNode().getImmediateChild(c).updateChild(d,h):u=r.getNode().getImmediateChild(c)}else u=as(i,c,e.serverCache);u!=null?a=n.filter.updateChild(r.getNode(),c,u,d,s,o):a=r.getNode()}}return Ht(e,a,r.isFullyInitialized()||R(t),n.filter.filtersNodes())}}function $n(n,e,t,i,s,o,r,a){const l=e.serverCache;let c;const d=r?n.filter:n.filter.getIndexedFilter();if(R(t))c=d.updateFullNode(l.getNode(),i,null);else if(d.filtersNodes()&&!l.isFiltered()){const _=l.getNode().updateChild(t,i);c=d.updateFullNode(l.getNode(),_,null)}else{const _=I(t);if(!l.isCompleteForPath(t)&&Ke(t)>1)return e;const b=V(t),g=l.getNode().getImmediateChild(_).updateChild(b,i);_===".priority"?c=d.updatePriority(l.getNode(),g):c=d.updateChild(l.getNode(),_,g,b,Ur,null)}const u=Pr(e,c,l.isFullyInitialized()||R(t),d.filtersNodes()),h=new ls(s,u,o);return Wr(n,u,t,s,h,a)}function $i(n,e,t,i,s,o,r){const a=e.eventCache;let l,c;const d=new ls(s,e,o);if(R(t))c=n.filter.updateFullNode(e.eventCache.getNode(),i,r),l=Ht(e,c,!0,n.filter.filtersNodes());else{const u=I(t);if(u===".priority")c=n.filter.updatePriority(e.eventCache.getNode(),i),l=Ht(e,c,a.isFullyInitialized(),a.isFiltered());else{const h=V(t),_=a.getNode().getImmediateChild(u);let b;if(R(h))b=i;else{const C=d.getCompleteChild(u);C!=null?Tr(h)===".priority"&&C.getChild(Cr(h)).isEmpty()?b=C:b=C.updateChild(h,i):b=S.EMPTY_NODE}if(_.equals(b))l=e;else{const C=n.filter.updateChild(a.getNode(),u,b,h,d,r);l=Ht(e,C,a.isFullyInitialized(),n.filter.filtersNodes())}}}return l}function vo(n,e){return n.eventCache.isCompleteForChild(e)}function ku(n,e,t,i,s,o,r){let a=e;return i.foreach((l,c)=>{const d=ie(t,l);vo(e,I(d))&&(a=$i(n,a,d,c,s,o,r))}),i.foreach((l,c)=>{const d=ie(t,l);vo(e,I(d))||(a=$i(n,a,d,c,s,o,r))}),a}function bo(n,e,t){return t.foreach((i,s)=>{e=e.updateChild(i,s)}),e}function Li(n,e,t,i,s,o,r,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;R(t)?c=i:c=new W(null).setTree(t,i);const d=e.serverCache.getNode();return c.children.inorderTraversal((u,h)=>{if(d.hasChild(u)){const _=e.serverCache.getNode().getImmediateChild(u),b=bo(n,_,h);l=$n(n,l,new L(u),b,s,o,r,a)}}),c.children.inorderTraversal((u,h)=>{const _=!e.serverCache.isCompleteForChild(u)&&h.value===null;if(!d.hasChild(u)&&!_){const b=e.serverCache.getNode().getImmediateChild(u),C=bo(n,b,h);l=$n(n,l,new L(u),C,s,o,r,a)}}),l}function Eu(n,e,t,i,s,o,r){if(Pn(s,t)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(i.value!=null){if(R(t)&&l.isFullyInitialized()||l.isCompleteForPath(t))return $n(n,e,t,l.getNode().getChild(t),s,o,a,r);if(R(t)){let c=new W(null);return l.getNode().forEachChild(gt,(d,u)=>{c=c.set(new L(d),u)}),Li(n,e,t,c,s,o,a,r)}else return e}else{let c=new W(null);return i.foreach((d,u)=>{const h=ie(t,d);l.isCompleteForPath(h)&&(c=c.set(d,l.getNode().getChild(h)))}),Li(n,e,t,c,s,o,a,r)}}function Iu(n,e,t,i,s){const o=e.serverCache,r=Pr(e,o.getNode(),o.isFullyInitialized()||R(t),o.isFiltered());return Wr(n,r,t,i,Ur,s)}function Au(n,e,t,i,s,o){let r;if(Pn(i,t)!=null)return e;{const a=new ls(i,e,s),l=e.eventCache.getNode();let c;if(R(t)||I(t)===".priority"){let d;if(e.serverCache.isFullyInitialized())d=Mn(i,at(e));else{const u=e.serverCache.getNode();v(u instanceof S,"serverChildren would be complete if leaf node"),d=rs(i,u)}d=d,c=n.filter.updateFullNode(l,d,o)}else{const d=I(t);let u=as(i,d,e.serverCache);u==null&&e.serverCache.isCompleteForChild(d)&&(u=l.getImmediateChild(d)),u!=null?c=n.filter.updateChild(l,d,u,V(t),a,o):e.eventCache.getNode().hasChild(d)?c=n.filter.updateChild(l,d,S.EMPTY_NODE,V(t),a,o):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(r=Mn(i,at(e)),r.isLeafNode()&&(c=n.filter.updateFullNode(c,r,o)))}return r=e.serverCache.isFullyInitialized()||Pn(i,O())!=null,Ht(e,c,r,n.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ru{constructor(e,t){this.query_=e,this.eventRegistrations_=[];const i=this.query_._queryParams,s=new ns(i.getIndex()),o=Qd(i);this.processor_=xu(o);const r=t.serverCache,a=t.eventCache,l=s.updateFullNode(S.EMPTY_NODE,r.getNode(),null),c=o.updateFullNode(S.EMPTY_NODE,a.getNode(),null),d=new Ge(l,r.isFullyInitialized(),s.filtersNodes()),u=new Ge(c,a.isFullyInitialized(),o.filtersNodes());this.viewCache_=Gn(u,d),this.eventGenerator_=new nu(this.query_)}get query(){return this.query_}}function Nu(n){return n.viewCache_.serverCache.getNode()}function Ou(n){return Dn(n.viewCache_)}function Du(n,e){const t=at(n.viewCache_);return t&&(n.query._queryParams.loadsAllData()||!R(e)&&!t.getImmediateChild(I(e)).isEmpty())?t.getChild(e):null}function wo(n){return n.eventRegistrations_.length===0}function Mu(n,e){n.eventRegistrations_.push(e)}function xo(n,e,t){const i=[];if(t){v(e==null,"A cancel should cancel all event registrations.");const s=n.query._path;n.eventRegistrations_.forEach(o=>{const r=o.createCancelEvent(t,s);r&&i.push(r)})}if(e){let s=[];for(let o=0;o<n.eventRegistrations_.length;++o){const r=n.eventRegistrations_[o];if(!r.matches(e))s.push(r);else if(e.hasAnyCallback()){s=s.concat(n.eventRegistrations_.slice(o+1));break}}n.eventRegistrations_=s}else n.eventRegistrations_=[];return i}function To(n,e,t,i){e.type===Ce.MERGE&&e.source.queryId!==null&&(v(at(n.viewCache_),"We should always have a full cache before handling merges"),v(Dn(n.viewCache_),"Missing event cache, even though we have a server cache"));const s=n.viewCache_,o=Su(n.processor_,s,e,t,i);return Tu(n.processor_,o.viewCache),v(o.viewCache.serverCache.isFullyInitialized()||!s.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),n.viewCache_=o.viewCache,Hr(n,o.changes,o.viewCache.eventCache.getNode(),null)}function Pu(n,e){const t=n.viewCache_.eventCache,i=[];return t.getNode().isLeafNode()||t.getNode().forEachChild(Q,(o,r)=>{i.push(xt(o,r))}),t.isFullyInitialized()&&i.push(Or(t.getNode())),Hr(n,i,t.getNode(),e)}function Hr(n,e,t,i){const s=i?[i]:n.eventRegistrations_;return iu(n.eventGenerator_,e,t,s)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ln;class zr{constructor(){this.views=new Map}}function $u(n){v(!Ln,"__referenceConstructor has already been defined"),Ln=n}function Lu(){return v(Ln,"Reference.ts has not been loaded"),Ln}function Fu(n){return n.views.size===0}function cs(n,e,t,i){const s=e.source.queryId;if(s!==null){const o=n.views.get(s);return v(o!=null,"SyncTree gave us an op for an invalid query."),To(o,e,t,i)}else{let o=[];for(const r of n.views.values())o=o.concat(To(r,e,t,i));return o}}function qr(n,e,t,i,s){const o=e._queryIdentifier,r=n.views.get(o);if(!r){let a=Mn(t,s?i:null),l=!1;a?l=!0:i instanceof S?(a=rs(t,i),l=!1):(a=S.EMPTY_NODE,l=!1);const c=Gn(new Ge(a,l,!1),new Ge(i,s,!1));return new Ru(e,c)}return r}function Bu(n,e,t,i,s,o){const r=qr(n,e,i,s,o);return n.views.has(e._queryIdentifier)||n.views.set(e._queryIdentifier,r),Mu(r,t),Pu(r,t)}function Vu(n,e,t,i){const s=e._queryIdentifier,o=[];let r=[];const a=je(n);if(s==="default")for(const[l,c]of n.views.entries())r=r.concat(xo(c,t,i)),wo(c)&&(n.views.delete(l),c.query._queryParams.loadsAllData()||o.push(c.query));else{const l=n.views.get(s);l&&(r=r.concat(xo(l,t,i)),wo(l)&&(n.views.delete(s),l.query._queryParams.loadsAllData()||o.push(l.query)))}return a&&!je(n)&&o.push(new(Lu())(e._repo,e._path)),{removed:o,events:r}}function Kr(n){const e=[];for(const t of n.views.values())t.query._queryParams.loadsAllData()||e.push(t);return e}function ze(n,e){let t=null;for(const i of n.views.values())t=t||Du(i,e);return t}function Gr(n,e){if(e._queryParams.loadsAllData())return Qn(n);{const i=e._queryIdentifier;return n.views.get(i)}}function jr(n,e){return Gr(n,e)!=null}function je(n){return Qn(n)!=null}function Qn(n){for(const e of n.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Fn;function Uu(n){v(!Fn,"__referenceConstructor has already been defined"),Fn=n}function Wu(){return v(Fn,"Reference.ts has not been loaded"),Fn}let Hu=1;class So{constructor(e){this.listenProvider_=e,this.syncPointTree_=new W(null),this.pendingWriteTree_=yu(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Qr(n,e,t,i,s){return au(n.pendingWriteTree_,e,t,i,s),s?cn(n,new rt(Mr(),e,t)):[]}function tt(n,e,t=!1){const i=lu(n.pendingWriteTree_,e);if(cu(n.pendingWriteTree_,e)){let o=new W(null);return i.snap!=null?o=o.set(O(),!0):ge(i.children,r=>{o=o.set(new L(r),!0)}),cn(n,new On(i.path,o,t))}else return[]}function ln(n,e,t){return cn(n,new rt(ss(),e,t))}function zu(n,e,t){const i=W.fromObject(t);return cn(n,new en(ss(),e,i))}function qu(n,e){return cn(n,new Zt(ss(),e))}function Ku(n,e,t){const i=us(n,t);if(i){const s=hs(i),o=s.path,r=s.queryId,a=de(o,e),l=new Zt(os(r),a);return fs(n,o,l)}else return[]}function Bn(n,e,t,i,s=!1){const o=e._path,r=n.syncPointTree_.get(o);let a=[];if(r&&(e._queryIdentifier==="default"||jr(r,e))){const l=Vu(r,e,t,i);Fu(r)&&(n.syncPointTree_=n.syncPointTree_.remove(o));const c=l.removed;if(a=l.events,!s){const d=c.findIndex(h=>h._queryParams.loadsAllData())!==-1,u=n.syncPointTree_.findOnPath(o,(h,_)=>je(_));if(d&&!u){const h=n.syncPointTree_.subtree(o);if(!h.isEmpty()){const _=Qu(h);for(let b=0;b<_.length;++b){const C=_[b],g=C.query,Y=Zr(n,C);n.listenProvider_.startListening(qt(g),tn(n,g),Y.hashFn,Y.onComplete)}}}!u&&c.length>0&&!i&&(d?n.listenProvider_.stopListening(qt(e),null):c.forEach(h=>{const _=n.queryToTagMap.get(Yn(h));n.listenProvider_.stopListening(qt(h),_)}))}Yu(n,c)}return a}function Yr(n,e,t,i){const s=us(n,i);if(s!=null){const o=hs(s),r=o.path,a=o.queryId,l=de(r,e),c=new rt(os(a),l,t);return fs(n,r,c)}else return[]}function Gu(n,e,t,i){const s=us(n,i);if(s){const o=hs(s),r=o.path,a=o.queryId,l=de(r,e),c=W.fromObject(t),d=new en(os(a),l,c);return fs(n,r,d)}else return[]}function Fi(n,e,t,i=!1){const s=e._path;let o=null,r=!1;n.syncPointTree_.foreachOnPath(s,(h,_)=>{const b=de(h,s);o=o||ze(_,b),r=r||je(_)});let a=n.syncPointTree_.get(s);a?(r=r||je(a),o=o||ze(a,O())):(a=new zr,n.syncPointTree_=n.syncPointTree_.set(s,a));let l;o!=null?l=!0:(l=!1,o=S.EMPTY_NODE,n.syncPointTree_.subtree(s).foreachChild((_,b)=>{const C=ze(b,O());C&&(o=o.updateImmediateChild(_,C))}));const c=jr(a,e);if(!c&&!e._queryParams.loadsAllData()){const h=Yn(e);v(!n.queryToTagMap.has(h),"View does not exist, but we have a tag");const _=Xu();n.queryToTagMap.set(h,_),n.tagToQueryMap.set(_,h)}const d=jn(n.pendingWriteTree_,s);let u=Bu(a,e,t,d,o,l);if(!c&&!r&&!i){const h=Gr(a,e);u=u.concat(Ju(n,e,h))}return u}function ds(n,e,t){const s=n.pendingWriteTree_,o=n.syncPointTree_.findOnPath(e,(r,a)=>{const l=de(r,e),c=ze(a,l);if(c)return c});return Fr(s,e,o,t,!0)}function ju(n,e){const t=e._path;let i=null;n.syncPointTree_.foreachOnPath(t,(c,d)=>{const u=de(c,t);i=i||ze(d,u)});let s=n.syncPointTree_.get(t);s?i=i||ze(s,O()):(s=new zr,n.syncPointTree_=n.syncPointTree_.set(t,s));const o=i!=null,r=o?new Ge(i,!0,!1):null,a=jn(n.pendingWriteTree_,e._path),l=qr(s,e,a,o?r.getNode():S.EMPTY_NODE,o);return Ou(l)}function cn(n,e){return Xr(e,n.syncPointTree_,null,jn(n.pendingWriteTree_,O()))}function Xr(n,e,t,i){if(R(n.path))return Jr(n,e,t,i);{const s=e.get(O());t==null&&s!=null&&(t=ze(s,O()));let o=[];const r=I(n.path),a=n.operationForChild(r),l=e.children.get(r);if(l&&a){const c=t?t.getImmediateChild(r):null,d=Br(i,r);o=o.concat(Xr(a,l,c,d))}return s&&(o=o.concat(cs(s,n,i,t))),o}}function Jr(n,e,t,i){const s=e.get(O());t==null&&s!=null&&(t=ze(s,O()));let o=[];return e.children.inorderTraversal((r,a)=>{const l=t?t.getImmediateChild(r):null,c=Br(i,r),d=n.operationForChild(r);d&&(o=o.concat(Jr(d,a,l,c)))}),s&&(o=o.concat(cs(s,n,i,t))),o}function Zr(n,e){const t=e.query,i=tn(n,t);return{hashFn:()=>(Nu(e)||S.EMPTY_NODE).hash(),onComplete:s=>{if(s==="ok")return i?Ku(n,t._path,i):qu(n,t._path);{const o=jc(s,t);return Bn(n,t,null,o)}}}}function tn(n,e){const t=Yn(e);return n.queryToTagMap.get(t)}function Yn(n){return n._path.toString()+"$"+n._queryIdentifier}function us(n,e){return n.tagToQueryMap.get(e)}function hs(n){const e=n.indexOf("$");return v(e!==-1&&e<n.length-1,"Bad queryKey."),{queryId:n.substr(e+1),path:new L(n.substr(0,e))}}function fs(n,e,t){const i=n.syncPointTree_.get(e);v(i,"Missing sync point for query tag that we're tracking");const s=jn(n.pendingWriteTree_,e);return cs(i,t,s,null)}function Qu(n){return n.fold((e,t,i)=>{if(t&&je(t))return[Qn(t)];{let s=[];return t&&(s=Kr(t)),ge(i,(o,r)=>{s=s.concat(r)}),s}})}function qt(n){return n._queryParams.loadsAllData()&&!n._queryParams.isDefault()?new(Wu())(n._repo,n._path):n}function Yu(n,e){for(let t=0;t<e.length;++t){const i=e[t];if(!i._queryParams.loadsAllData()){const s=Yn(i),o=n.queryToTagMap.get(s);n.queryToTagMap.delete(s),n.tagToQueryMap.delete(o)}}}function Xu(){return Hu++}function Ju(n,e,t){const i=e._path,s=tn(n,e),o=Zr(n,t),r=n.listenProvider_.startListening(qt(e),s,o.hashFn,o.onComplete),a=n.syncPointTree_.subtree(i);if(s)v(!je(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((c,d,u)=>{if(!R(c)&&d&&je(d))return[Qn(d).query];{let h=[];return d&&(h=h.concat(Kr(d).map(_=>_.query))),ge(u,(_,b)=>{h=h.concat(b)}),h}});for(let c=0;c<l.length;++c){const d=l[c];n.listenProvider_.stopListening(qt(d),tn(n,d))}}return r}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ps{constructor(e){this.node_=e}getImmediateChild(e){const t=this.node_.getImmediateChild(e);return new ps(t)}node(){return this.node_}}class ms{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){const t=ie(this.path_,e);return new ms(this.syncTree_,t)}node(){return ds(this.syncTree_,this.path_)}}const Zu=function(n){return n=n||{},n.timestamp=n.timestamp||new Date().getTime(),n},Co=function(n,e,t){if(!n||typeof n!="object")return n;if(v(".sv"in n,"Unexpected leaf node or priority contents"),typeof n[".sv"]=="string")return eh(n[".sv"],e,t);if(typeof n[".sv"]=="object")return th(n[".sv"],e);v(!1,"Unexpected server value: "+JSON.stringify(n,null,2))},eh=function(n,e,t){switch(n){case"timestamp":return t.timestamp;default:v(!1,"Unexpected server value: "+n)}},th=function(n,e,t){n.hasOwnProperty("increment")||v(!1,"Unexpected server value: "+JSON.stringify(n,null,2));const i=n.increment;typeof i!="number"&&v(!1,"Unexpected increment value: "+i);const s=e.node();if(v(s!==null&&typeof s<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!s.isLeafNode())return i;const r=s.getValue();return typeof r!="number"?i:r+i},nh=function(n,e,t,i){return gs(e,new ms(t,n),i)},ea=function(n,e,t){return gs(n,new ps(e),t)};function gs(n,e,t){const i=n.getPriority().val(),s=Co(i,e.getImmediateChild(".priority"),t);let o;if(n.isLeafNode()){const r=n,a=Co(r.getValue(),e,t);return a!==r.getValue()||s!==r.getPriority().val()?new oe(a,ae(s)):n}else{const r=n;return o=r,s!==r.getPriority().val()&&(o=o.updatePriority(new oe(s))),r.forEachChild(Q,(a,l)=>{const c=gs(l,e.getImmediateChild(a),t);c!==l&&(o=o.updateImmediateChild(a,c))}),o}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _s{constructor(e="",t=null,i={children:{},childCount:0}){this.name=e,this.parent=t,this.node=i}}function ys(n,e){let t=e instanceof L?e:new L(e),i=n,s=I(t);for(;s!==null;){const o=bt(i.node.children,s)||{children:{},childCount:0};i=new _s(s,i,o),t=V(t),s=I(t)}return i}function At(n){return n.node.value}function ta(n,e){n.node.value=e,Bi(n)}function na(n){return n.node.childCount>0}function ih(n){return At(n)===void 0&&!na(n)}function Xn(n,e){ge(n.node.children,(t,i)=>{e(new _s(t,n,i))})}function ia(n,e,t,i){t&&e(n),Xn(n,s=>{ia(s,e,!0)})}function sh(n,e,t){let i=n.parent;for(;i!==null;){if(e(i))return!0;i=i.parent}return!1}function dn(n){return new L(n.parent===null?n.name:dn(n.parent)+"/"+n.name)}function Bi(n){n.parent!==null&&oh(n.parent,n.name,n)}function oh(n,e,t){const i=ih(t),s=Fe(n.node.children,e);i&&s?(delete n.node.children[e],n.node.childCount--,Bi(n)):!i&&!s&&(n.node.children[e]=t.node,n.node.childCount++,Bi(n))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rh=/[\[\].#$\/\u0000-\u001F\u007F]/,ah=/[\[\].#$\u0000-\u001F\u007F]/,fi=10*1024*1024,sa=function(n){return typeof n=="string"&&n.length!==0&&!rh.test(n)},oa=function(n){return typeof n=="string"&&n.length!==0&&!ah.test(n)},lh=function(n){return n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),oa(n)},ch=function(n,e,t,i){vs(Gi(n,"value"),e,t)},vs=function(n,e,t){const i=t instanceof L?new Ed(t,n):t;if(e===void 0)throw new Error(n+"contains undefined "+Ze(i));if(typeof e=="function")throw new Error(n+"contains a function "+Ze(i)+" with contents = "+e.toString());if(nr(e))throw new Error(n+"contains "+e.toString()+" "+Ze(i));if(typeof e=="string"&&e.length>fi/3&&qn(e)>fi)throw new Error(n+"contains a string greater than "+fi+" utf8 bytes "+Ze(i)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let s=!1,o=!1;if(ge(e,(r,a)=>{if(r===".value")s=!0;else if(r!==".priority"&&r!==".sv"&&(o=!0,!sa(r)))throw new Error(n+" contains an invalid key ("+r+") "+Ze(i)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);Id(i,r),vs(n,a,i),Ad(i)}),s&&o)throw new Error(n+' contains ".value" child '+Ze(i)+" in addition to actual children.")}},ra=function(n,e,t,i){if(!oa(t))throw new Error(Gi(n,e)+'was an invalid path = "'+t+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},dh=function(n,e,t,i){t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),ra(n,e,t)},aa=function(n,e){if(I(e)===".info")throw new Error(n+" failed = Can't modify data under /.info/")},uh=function(n,e){const t=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!sa(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||t.length!==0&&!lh(t))throw new Error(Gi(n,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hh{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function bs(n,e){let t=null;for(let i=0;i<e.length;i++){const s=e[i],o=s.getPath();t!==null&&!Zi(o,t.path)&&(n.eventLists_.push(t),t=null),t===null&&(t={events:[],path:o}),t.events.push(s)}t&&n.eventLists_.push(t)}function la(n,e,t){bs(n,t),ca(n,i=>Zi(i,e))}function Re(n,e,t){bs(n,t),ca(n,i=>Se(i,e)||Se(e,i))}function ca(n,e){n.recursionDepth_++;let t=!0;for(let i=0;i<n.eventLists_.length;i++){const s=n.eventLists_[i];if(s){const o=s.path;e(o)?(fh(n.eventLists_[i]),n.eventLists_[i]=null):t=!1}}t&&(n.eventLists_=[]),n.recursionDepth_--}function fh(n){for(let e=0;e<n.events.length;e++){const t=n.events[e];if(t!==null){n.events[e]=null;const i=t.getEventRunner();Ut&&le("event: "+t.toString()),It(i)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ph="repo_interrupt",mh=25;class gh{constructor(e,t,i,s){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=i,this.appCheckProvider_=s,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new hh,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Nn(),this.transactionQueueTree_=new _s,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function _h(n,e,t){if(n.stats_=Xi(n.repoInfo_),n.forceRestClient_||Jc())n.server_=new Rn(n.repoInfo_,(i,s,o,r)=>{ko(n,i,s,o,r)},n.authTokenProvider_,n.appCheckProvider_),setTimeout(()=>Eo(n,!0),0);else{if(typeof t<"u"&&t!==null){if(typeof t!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{ne(t)}catch(i){throw new Error("Invalid authOverride provided: "+i)}}n.persistentConnection_=new Pe(n.repoInfo_,e,(i,s,o,r)=>{ko(n,i,s,o,r)},i=>{Eo(n,i)},i=>{vh(n,i)},n.authTokenProvider_,n.appCheckProvider_,t),n.server_=n.persistentConnection_}n.authTokenProvider_.addTokenChangeListener(i=>{n.server_.refreshAuthToken(i)}),n.appCheckProvider_.addTokenChangeListener(i=>{n.server_.refreshAppCheckToken(i.token)}),n.statsReporter_=id(n.repoInfo_,()=>new tu(n.stats_,n.server_)),n.infoData_=new Yd,n.infoSyncTree_=new So({startListening:(i,s,o,r)=>{let a=[];const l=n.infoData_.getNode(i._path);return l.isEmpty()||(a=ln(n.infoSyncTree_,i._path,l),setTimeout(()=>{r("ok")},0)),a},stopListening:()=>{}}),xs(n,"connected",!1),n.serverSyncTree_=new So({startListening:(i,s,o,r)=>(n.server_.listen(i,o,s,(a,l)=>{const c=r(a,l);Re(n.eventQueue_,i._path,c)}),[]),stopListening:(i,s)=>{n.server_.unlisten(i,s)}})}function yh(n){const t=n.infoData_.getNode(new L(".info/serverTimeOffset")).val()||0;return new Date().getTime()+t}function ws(n){return Zu({timestamp:yh(n)})}function ko(n,e,t,i,s){n.dataUpdateCount++;const o=new L(e);t=n.interceptServerDataCallback_?n.interceptServerDataCallback_(e,t):t;let r=[];if(s)if(i){const l=Tn(t,c=>ae(c));r=Gu(n.serverSyncTree_,o,l,s)}else{const l=ae(t);r=Yr(n.serverSyncTree_,o,l,s)}else if(i){const l=Tn(t,c=>ae(c));r=zu(n.serverSyncTree_,o,l)}else{const l=ae(t);r=ln(n.serverSyncTree_,o,l)}let a=o;r.length>0&&(a=Zn(n,o)),Re(n.eventQueue_,a,r)}function Eo(n,e){xs(n,"connected",e),e===!1&&xh(n)}function vh(n,e){ge(e,(t,i)=>{xs(n,t,i)})}function xs(n,e,t){const i=new L("/.info/"+e),s=ae(t);n.infoData_.updateSnapshot(i,s);const o=ln(n.infoSyncTree_,i,s);Re(n.eventQueue_,i,o)}function da(n){return n.nextWriteId_++}function bh(n,e,t){const i=ju(n.serverSyncTree_,e);return i!=null?Promise.resolve(i):n.server_.get(e).then(s=>{const o=ae(s).withIndex(e._queryParams.getIndex());Fi(n.serverSyncTree_,e,t,!0);let r;if(e._queryParams.loadsAllData())r=ln(n.serverSyncTree_,e._path,o);else{const a=tn(n.serverSyncTree_,e);r=Yr(n.serverSyncTree_,e._path,o,a)}return Re(n.eventQueue_,e._path,r),Bn(n.serverSyncTree_,e,t,null,!0),o},s=>(Jn(n,"get for query "+ne(e)+" failed: "+s),Promise.reject(new Error(s))))}function wh(n,e,t,i,s){Jn(n,"set",{path:e.toString(),value:t,priority:i});const o=ws(n),r=ae(t,i),a=ds(n.serverSyncTree_,e),l=ea(r,a,o),c=da(n),d=Qr(n.serverSyncTree_,e,l,c,!0);bs(n.eventQueue_,d),n.server_.put(e.toString(),r.val(!0),(h,_)=>{const b=h==="ok";b||me("set at "+e+" failed: "+h);const C=tt(n.serverSyncTree_,c,!b);Re(n.eventQueue_,e,C),Ch(n,s,h,_)});const u=ma(n,e);Zn(n,u),Re(n.eventQueue_,u,[])}function xh(n){Jn(n,"onDisconnectEvents");const e=ws(n),t=Nn();Di(n.onDisconnect_,O(),(s,o)=>{const r=nh(s,o,n.serverSyncTree_,e);Dr(t,s,r)});let i=[];Di(t,O(),(s,o)=>{i=i.concat(ln(n.serverSyncTree_,s,o));const r=ma(n,s);Zn(n,r)}),n.onDisconnect_=Nn(),Re(n.eventQueue_,O(),i)}function Th(n,e,t){let i;I(e._path)===".info"?i=Fi(n.infoSyncTree_,e,t):i=Fi(n.serverSyncTree_,e,t),la(n.eventQueue_,e._path,i)}function Io(n,e,t){let i;I(e._path)===".info"?i=Bn(n.infoSyncTree_,e,t):i=Bn(n.serverSyncTree_,e,t),la(n.eventQueue_,e._path,i)}function Sh(n){n.persistentConnection_&&n.persistentConnection_.interrupt(ph)}function Jn(n,...e){let t="";n.persistentConnection_&&(t=n.persistentConnection_.id+":"),le(t,...e)}function Ch(n,e,t,i){e&&It(()=>{if(t==="ok")e(null);else{const s=(t||"error").toUpperCase();let o=s;i&&(o+=": "+i);const r=new Error(o);r.code=s,e(r)}})}function ua(n,e,t){return ds(n.serverSyncTree_,e,t)||S.EMPTY_NODE}function Ts(n,e=n.transactionQueueTree_){if(e||ei(n,e),At(e)){const t=fa(n,e);v(t.length>0,"Sending zero length transaction queue"),t.every(s=>s.status===0)&&kh(n,dn(e),t)}else na(e)&&Xn(e,t=>{Ts(n,t)})}function kh(n,e,t){const i=t.map(c=>c.currentWriteId),s=ua(n,e,i);let o=s;const r=s.hash();for(let c=0;c<t.length;c++){const d=t[c];v(d.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),d.status=1,d.retryCount++;const u=de(e,d.path);o=o.updateChild(u,d.currentOutputSnapshotRaw)}const a=o.val(!0),l=e;n.server_.put(l.toString(),a,c=>{Jn(n,"transaction put response",{path:l.toString(),status:c});let d=[];if(c==="ok"){const u=[];for(let h=0;h<t.length;h++)t[h].status=2,d=d.concat(tt(n.serverSyncTree_,t[h].currentWriteId)),t[h].onComplete&&u.push(()=>t[h].onComplete(null,!0,t[h].currentOutputSnapshotResolved)),t[h].unwatcher();ei(n,ys(n.transactionQueueTree_,e)),Ts(n,n.transactionQueueTree_),Re(n.eventQueue_,e,d);for(let h=0;h<u.length;h++)It(u[h])}else{if(c==="datastale")for(let u=0;u<t.length;u++)t[u].status===3?t[u].status=4:t[u].status=0;else{me("transaction at "+l.toString()+" failed: "+c);for(let u=0;u<t.length;u++)t[u].status=4,t[u].abortReason=c}Zn(n,e)}},r)}function Zn(n,e){const t=ha(n,e),i=dn(t),s=fa(n,t);return Eh(n,s,i),i}function Eh(n,e,t){if(e.length===0)return;const i=[];let s=[];const r=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],c=de(t,l.path);let d=!1,u;if(v(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)d=!0,u=l.abortReason,s=s.concat(tt(n.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=mh)d=!0,u="maxretry",s=s.concat(tt(n.serverSyncTree_,l.currentWriteId,!0));else{const h=ua(n,l.path,r);l.currentInputSnapshot=h;const _=e[a].update(h.val());if(_!==void 0){vs("transaction failed: Data returned ",_,l.path);let b=ae(_);typeof _=="object"&&_!=null&&Fe(_,".priority")||(b=b.updatePriority(h.getPriority()));const g=l.currentWriteId,Y=ws(n),U=ea(b,h,Y);l.currentOutputSnapshotRaw=b,l.currentOutputSnapshotResolved=U,l.currentWriteId=da(n),r.splice(r.indexOf(g),1),s=s.concat(Qr(n.serverSyncTree_,l.path,U,l.currentWriteId,l.applyLocally)),s=s.concat(tt(n.serverSyncTree_,g,!0))}else d=!0,u="nodata",s=s.concat(tt(n.serverSyncTree_,l.currentWriteId,!0))}Re(n.eventQueue_,t,s),s=[],d&&(e[a].status=2,(function(h){setTimeout(h,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(u==="nodata"?i.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):i.push(()=>e[a].onComplete(new Error(u),!1,null))))}ei(n,n.transactionQueueTree_);for(let a=0;a<i.length;a++)It(i[a]);Ts(n,n.transactionQueueTree_)}function ha(n,e){let t,i=n.transactionQueueTree_;for(t=I(e);t!==null&&At(i)===void 0;)i=ys(i,t),e=V(e),t=I(e);return i}function fa(n,e){const t=[];return pa(n,e,t),t.sort((i,s)=>i.order-s.order),t}function pa(n,e,t){const i=At(e);if(i)for(let s=0;s<i.length;s++)t.push(i[s]);Xn(e,s=>{pa(n,s,t)})}function ei(n,e){const t=At(e);if(t){let i=0;for(let s=0;s<t.length;s++)t[s].status!==2&&(t[i]=t[s],i++);t.length=i,ta(e,t.length>0?t:void 0)}Xn(e,i=>{ei(n,i)})}function ma(n,e){const t=dn(ha(n,e)),i=ys(n.transactionQueueTree_,e);return sh(i,s=>{pi(n,s)}),pi(n,i),ia(i,s=>{pi(n,s)}),t}function pi(n,e){const t=At(e);if(t){const i=[];let s=[],o=-1;for(let r=0;r<t.length;r++)t[r].status===3||(t[r].status===1?(v(o===r-1,"All SENT items should be at beginning of queue."),o=r,t[r].status=3,t[r].abortReason="set"):(v(t[r].status===0,"Unexpected transaction status in abort"),t[r].unwatcher(),s=s.concat(tt(n.serverSyncTree_,t[r].currentWriteId,!0)),t[r].onComplete&&i.push(t[r].onComplete.bind(null,new Error("set"),!1,null))));o===-1?ta(e,void 0):t.length=o+1,Re(n.eventQueue_,dn(e),s);for(let r=0;r<i.length;r++)It(i[r])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ih(n){let e="";const t=n.split("/");for(let i=0;i<t.length;i++)if(t[i].length>0){let s=t[i];try{s=decodeURIComponent(s.replace(/\+/g," "))}catch{}e+="/"+s}return e}function Ah(n){const e={};n.charAt(0)==="?"&&(n=n.substring(1));for(const t of n.split("&")){if(t.length===0)continue;const i=t.split("=");i.length===2?e[decodeURIComponent(i[0])]=decodeURIComponent(i[1]):me(`Invalid query segment '${t}' in query '${n}'`)}return e}const Ao=function(n,e){const t=Rh(n),i=t.namespace;t.domain==="firebase.com"&&Le(t.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!i||i==="undefined")&&t.domain!=="localhost"&&Le("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),t.secure||Hc();const s=t.scheme==="ws"||t.scheme==="wss";return{repoInfo:new pr(t.host,t.secure,i,s,e,"",i!==t.subdomain),path:new L(t.pathString)}},Rh=function(n){let e="",t="",i="",s="",o="",r=!0,a="https",l=443;if(typeof n=="string"){let c=n.indexOf("//");c>=0&&(a=n.substring(0,c-1),n=n.substring(c+2));let d=n.indexOf("/");d===-1&&(d=n.length);let u=n.indexOf("?");u===-1&&(u=n.length),e=n.substring(0,Math.min(d,u)),d<u&&(s=Ih(n.substring(d,u)));const h=Ah(n.substring(Math.min(n.length,u)));c=e.indexOf(":"),c>=0?(r=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;const _=e.slice(0,c);if(_.toLowerCase()==="localhost")t="localhost";else if(_.split(".").length<=2)t=_;else{const b=e.indexOf(".");i=e.substring(0,b).toLowerCase(),t=e.substring(b+1),o=i}"ns"in h&&(o=h.ns)}return{host:e,port:l,domain:t,subdomain:i,secure:r,scheme:a,pathString:s,namespace:o}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nh{constructor(e,t,i,s){this.eventType=e,this.eventRegistration=t,this.snapshot=i,this.prevName=s}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+ne(this.snapshot.exportVal())}}class Oh{constructor(e,t,i){this.eventRegistration=e,this.error=t,this.path=i}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ga{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return v(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ss{constructor(e,t,i,s){this._repo=e,this._path=t,this._queryParams=i,this._orderByCalled=s}get key(){return R(this._path)?null:Tr(this._path)}get ref(){return new Be(this._repo,this._path)}get _queryIdentifier(){const e=fo(this._queryParams),t=Qi(e);return t==="{}"?"default":t}get _queryObject(){return fo(this._queryParams)}isEqual(e){if(e=kt(e),!(e instanceof Ss))return!1;const t=this._repo===e._repo,i=Zi(this._path,e._path),s=this._queryIdentifier===e._queryIdentifier;return t&&i&&s}toJSON(){return this.toString()}toString(){return this._repo.toString()+kd(this._path)}}class Be extends Ss{constructor(e,t){super(e,t,new is,!1)}get parent(){const e=Cr(this._path);return e===null?null:new Be(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class nn{constructor(e,t,i){this._node=e,this.ref=t,this._index=i}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const t=new L(e),i=Vi(this.ref,e);return new nn(this._node.getChild(t),i,Q)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(i,s)=>e(new nn(s,Vi(this.ref,i),Q)))}hasChild(e){const t=new L(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function H(n,e){return n=kt(n),n._checkNotDeleted("ref"),e!==void 0?Vi(n._root,e):n._root}function Vi(n,e){return n=kt(n),I(n._path)===null?dh("child","path",e):ra("child","path",e),new Be(n._repo,ie(n._path,e))}function Dh(n){return aa("remove",n._path),J(n,null)}function J(n,e){n=kt(n),aa("set",n._path),ch("set",e,n._path);const t=new zn;return wh(n._repo,n._path,e,null,t.wrapCallback(()=>{})),t.promise}function Mh(n){n=kt(n);const e=new ga(()=>{}),t=new ti(e);return bh(n._repo,n,t).then(i=>new nn(i,new Be(n._repo,n._path),n._queryParams.getIndex()))}class ti{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,t){const i=t._queryParams.getIndex();return new Nh("value",this,new nn(e.snapshotNode,new Be(t._repo,t._path),i))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new Oh(this,e,t):null}matches(e){return e instanceof ti?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function Ph(n,e,t,i,s){let o;if(typeof i=="object"&&(o=void 0,s=i),typeof i=="function"&&(o=i),s&&s.onlyOnce){const l=t,c=(d,u)=>{Io(n._repo,n,a),l(d,u)};c.userCallback=t.userCallback,c.context=t.context,t=c}const r=new ga(t,o||void 0),a=new ti(r);return Th(n._repo,n,a),()=>Io(n._repo,n,a)}function Ui(n,e,t,i){return Ph(n,"value",e,t,i)}$u(Be);Uu(Be);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $h="FIREBASE_DATABASE_EMULATOR_HOST",Wi={};let Lh=!1;function Fh(n,e,t,i){const s=e.lastIndexOf(":"),o=e.substring(0,s),r=Ki(o);n.repoInfo_=new pr(e,r,n.repoInfo_.namespace,n.repoInfo_.webSocketOnly,n.repoInfo_.nodeAdmin,n.repoInfo_.persistenceKey,n.repoInfo_.includeNamespaceInQueryParams,!0,t),i&&(n.authTokenProvider_=i)}function Bh(n,e,t,i,s){let o=i||n.options.databaseURL;o===void 0&&(n.options.projectId||Le("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),le("Using default host for project ",n.options.projectId),o=`${n.options.projectId}-default-rtdb.firebaseio.com`);let r=Ao(o,s),a=r.repoInfo,l;typeof process<"u"&&js&&(l=js[$h]),l?(o=`http://${l}?ns=${a.namespace}`,r=Ao(o,s),a=r.repoInfo):r.repoInfo.secure;const c=new ed(n.name,n.options,e);uh("Invalid Firebase Database URL",r),R(r.path)||Le("Database URL must point to the root of a Firebase Database (not including a child path).");const d=Uh(a,n,c,new Zc(n,t));return new Wh(d,n)}function Vh(n,e){const t=Wi[e];(!t||t[n.key]!==n)&&Le(`Database ${e}(${n.repoInfo_}) has already been deleted.`),Sh(n),delete t[n.key]}function Uh(n,e,t,i){let s=Wi[e.name];s||(s={},Wi[e.name]=s);let o=s[n.toURLString()];return o&&Le("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),o=new gh(n,Lh,t,i),s[n.toURLString()]=o,o}class Wh{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(_h(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Be(this._repo,O())),this._rootInternal}_delete(){return this._rootInternal!==null&&(Vh(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Le("Cannot call "+e+" on a deleted database.")}}function Hh(n=Sc(),e){const t=vc(n,"database").getImmediate({identifier:e});if(!t._instanceStarted){const i=sl("database");i&&zh(t,...i)}return t}function zh(n,e,t,i={}){n=kt(n),n._checkNotDeleted("useEmulator");const s=`${e}:${t}`,o=n._repoInternal;if(n._instanceStarted){if(s===n._repoInternal.repoInfo_.host&&Sn(i,o.repoInfo_.emulatorOptions))return;Le("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let r;if(o.repoInfo_.nodeAdmin)i.mockUserToken&&Le('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),r=new vn(vn.OWNER);else if(i.mockUserToken){const a=typeof i.mockUserToken=="string"?i.mockUserToken:rl(i.mockUserToken,n.app.options.projectId);r=new vn(a)}Ki(e)&&(ol(e),cl("Database",!0)),Fh(o,s,i,r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qh(n){Lc(Tc),kn(new Gt("database",(e,{instanceIdentifier:t})=>{const i=e.getProvider("app").getImmediate(),s=e.getProvider("auth-internal"),o=e.getProvider("app-check-internal");return Bh(i,s,o,t)},"PUBLIC").setMultipleInstances(!0)),pt(Qs,Ys,n),pt(Qs,Ys,"esm2017")}Pe.prototype.simpleListen=function(n,e){this.sendRequest("q",{p:n},e)};Pe.prototype.echo=function(n,e){this.sendRequest("echo",{d:n},e)};qh();const ve={switchRoot:"SWITCH_CONTROL",motorRoot:"MOTOR_CONTROL",alarmRoot:"ALARM_CONTROLS",layoutRoot:"HOME_CONSOLE_LAYOUT",switchCount:40,motorCount:10,alarmCount:10,switchPrefix:"SW",motorPrefix:"M",alarmPrefix:"alarm",onTimingSuffix:"-ON_TIMING",offTimingSuffix:"-OFF_TIMING",pushSuffix:"-PUSH"};function mi(n,e){return Array.from({length:e},(t,i)=>`${n}${i+1}`)}function Ro(n,e,t,i){const s=[];for(let o=1;o<=e;o++)s.push(`${n}${o}${t}`,`${n}${o}${i}`);return s}function No(n,e,t){return Array.from({length:e},(i,s)=>`${n}${s+1}${t}`)}function _a(n){const e={...ve,...n},t=Math.max(1,parseInt(e.switchCount,10)||40),i=Math.max(1,parseInt(e.motorCount,10)||10),s=Math.max(1,parseInt(e.alarmCount,10)||10);return{switches:{root:e.switchRoot,toggles:mi(e.switchPrefix,t),timings:Ro(e.switchPrefix,t,e.onTimingSuffix,e.offTimingSuffix)},motors:{root:e.motorRoot,toggles:mi(e.motorPrefix,i),timings:Ro(e.motorPrefix,i,e.onTimingSuffix,e.offTimingSuffix),pushes:No(e.motorPrefix,i,e.pushSuffix)},alarms:{root:e.alarmRoot,toggles:mi(e.alarmPrefix,s),pushes:No(e.alarmPrefix,s,e.pushSuffix)},meta:{switchCount:t,motorCount:i,alarmCount:s,switchPrefix:e.switchPrefix,motorPrefix:e.motorPrefix,alarmPrefix:e.alarmPrefix,onTimingSuffix:e.onTimingSuffix,offTimingSuffix:e.offTimingSuffix,pushSuffix:e.pushSuffix}}}let Cs=_a(ve);function ks(n){Cs=_a(n)}function z(){return Cs}function P(n,e){return`${n}/${e}`}function gi(){const n=Cs;return[n.switches.root,n.motors.root,n.alarms.root]}const Bt={apiKey:"AIzaSyDEMO_DUMMY_KEY_0000000000000000000",authDomain:"nexsys-demo-app.firebaseapp.com",databaseURL:"https://nexsys-demo-app-default-rtdb.firebaseio.com",projectId:"nexsys-demo-app",storageBucket:"nexsys-demo-app.firebasestorage.app",messagingSenderId:"000000000000",appId:"1:000000000000:android:0000000000000000000000"},Es="lumina-dev-config";function ni(){try{const n=localStorage.getItem(Es);return n?JSON.parse(n):null}catch{return null}}function Kh(){const n=ni(),e={...ve,...(n==null?void 0:n.paths)||{}};return ks(e),{paths:e,firebase:Is()}}function Is(){const n=ni(),e=(n==null?void 0:n.firebase)||{};return{...Bt,...e,apiKey:e.apiKey||Bt.apiKey,databaseURL:e.databaseURL||Bt.databaseURL,appId:e.appId||Bt.appId}}function ya(){var e;const n=ni();return((e=n==null?void 0:n.paths)==null?void 0:e.layoutRoot)||ve.layoutRoot}function As(){const n=ni();return{firebase:{apiKey:"",authDomain:"",databaseURL:"",projectId:"",storageBucket:"",messagingSenderId:"",appId:"",...Bt,...(n==null?void 0:n.firebase)||{}},paths:{...ve,...(n==null?void 0:n.paths)||{}},useFileFirebase:!(n!=null&&n.firebase)||Object.keys(n.firebase).length===0}}function va({firebase:n,paths:e}){const t={version:1,updatedAt:Date.now(),firebase:{apiKey:String(n.apiKey||"").trim(),authDomain:String(n.authDomain||"").trim(),databaseURL:String(n.databaseURL||"").trim(),projectId:String(n.projectId||"").trim(),storageBucket:String(n.storageBucket||"").trim(),messagingSenderId:String(n.messagingSenderId||"").trim(),appId:String(n.appId||"").trim()},paths:{switchRoot:String(e.switchRoot||ve.switchRoot).trim(),motorRoot:String(e.motorRoot||ve.motorRoot).trim(),alarmRoot:String(e.alarmRoot||ve.alarmRoot).trim(),layoutRoot:String(e.layoutRoot||ve.layoutRoot).trim(),switchCount:_i(e.switchCount,1,64,ve.switchCount),motorCount:_i(e.motorCount,1,32,ve.motorCount),alarmCount:_i(e.alarmCount,1,32,ve.alarmCount),switchPrefix:String(e.switchPrefix||"SW").trim(),motorPrefix:String(e.motorPrefix||"M").trim(),alarmPrefix:String(e.alarmPrefix||"alarm").trim(),onTimingSuffix:String(e.onTimingSuffix||"-ON_TIMING").trim(),offTimingSuffix:String(e.offTimingSuffix||"-OFF_TIMING").trim(),pushSuffix:String(e.pushSuffix||"-PUSH").trim()}};return localStorage.setItem(Es,JSON.stringify(t)),ks(t.paths),t}function ba(){localStorage.removeItem(Es),ks(ve)}function _i(n,e,t,i){const s=parseInt(n,10);return Number.isNaN(s)?i:Math.min(t,Math.max(e,s))}function wa(){const n=Is();return(n==null?void 0:n.apiKey)&&!String(n.apiKey).includes("YOUR_")&&(n==null?void 0:n.appId)&&!String(n.appId).includes("YOUR_")&&(n==null?void 0:n.databaseURL)}function it(n,e,t,i){return{key:e,root:n,kind:t,defaultLabel:i??xa(e,t)}}function gn(n,e){if(!n.startsWith(e))return null;const t=n.slice(e.length).match(/^(\d+)/);return t?t[1]:null}function xa(n,e){const{meta:t}=z();if(e==="switch"||n.startsWith(t.switchPrefix)){const i=gn(n,t.switchPrefix);return i?`Switch ${i}`:n}if(e==="motor"||n.startsWith(t.motorPrefix)){const i=gn(n,t.motorPrefix);return i?`Motor ${i}`:n}if(e==="alarm"||n.startsWith(t.alarmPrefix)||n.startsWith("ALRM")){let i=gn(n,t.alarmPrefix);return!i&&n.startsWith("ALRM")&&(i=gn(n,"ALRM")),i?`Alarm ${i}`:n}return n}function Ta(n,e,t){return n.endsWith(e)?"timing-on":n.endsWith(t)?"timing-off":null}function Gh(){const{switches:n,meta:e}=z(),{root:t,toggles:i,timings:s}=n;return[...i.map(o=>it(t,o,"switch")),...s.map(o=>{const r=Ta(o,e.onTimingSuffix,e.offTimingSuffix);return r?it(t,o,r,o):null}).filter(Boolean)]}function jh(){const{motors:n,meta:e}=z(),{root:t,toggles:i,timings:s,pushes:o}=n;return[...i.map(r=>it(t,r,"motor")),...o.map(r=>it(t,r,"motor-push",r)),...s.map(r=>{const a=Ta(r,e.onTimingSuffix,e.offTimingSuffix);return a?it(t,r,a,r):null}).filter(Boolean)]}function Qh(){const{alarms:n}=z(),{root:e,toggles:t,pushes:i}=n;return[...t.map(s=>it(e,s,"alarm")),...i.map(s=>it(e,s,"alarm-push",s))]}let Hi=null;function Rs(){Hi={switch:Gh(),motor:jh(),alarm:Qh()}}function Sa(){return Hi||Rs(),Hi}function _t(n){const e=Sa();return n==="switch"?e.switch:n==="motor"?e.motor:e.alarm}function Ca(n){return n==="switch"?_t("switch").filter(e=>e.kind==="switch"):n==="motor"?_t("motor").filter(e=>e.kind==="motor"):_t("alarm").filter(e=>e.kind==="alarm")}function Ve(n){const{onTimingSuffix:e,offTimingSuffix:t}=z().meta;return{on:`${n}${e}`,off:`${n}${t}`}}function ka(n){return n==="switch"||n==="motor"}function yt(n){const e=Sa();return e.switch.find(t=>t.key===n)||e.motor.find(t=>t.key===n)||e.alarm.find(t=>t.key===n)}function Yh(n){return n==="timing-on"||n==="timing-off"}function nt(n){return`${n}${z().meta.pushSuffix}`}const Ea="lumina-room-layout-v4",Ns=25,Vn=1+Ns;let bn=null;function Xh(n){bn=n}function Ia(){return`id-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}function Un(){return{switchRooms:[{id:"switch-main",name:"Switches",devices:[]}],motorRooms:[{id:"motor-main",name:"Motors",devices:[]}],alarmRooms:[{id:"alarm-security",name:"Security",devices:[]}]}}function Jh(n,e,t){const i=xa(e,t),s=String(n||"").trim();if(!s||s===e||s.toLowerCase()===e.toLowerCase())return i;const o=s.toLowerCase(),r=i.toLowerCase();return o===r||o===`${t} ${r}`||o===`${t} ${e.toLowerCase()}`||t==="alarm"&&/^alarm\s+/i.test(s)&&o.includes(e.toLowerCase())||t==="switch"&&/^switch\s+/i.test(s)&&o.includes(e.toLowerCase())||t==="motor"&&/^motor\s+/i.test(s)&&o.includes(e.toLowerCase())?i:s}function Zh(n){return!n||typeof n!="object"?null:{id:n.id||Ia(),name:String(n.name||"Room"),devices:Array.isArray(n.devices)?n.devices.filter(e=>e&&e.firebaseKey&&!ef(e.firebaseKey)).map(e=>{const t=e.kind||tf(e.firebaseKey);return{firebaseKey:e.firebaseKey,label:Jh(e.label,e.firebaseKey,t),kind:t,controlMode:Aa(e.controlMode,t)}}):[]}}function ef(n){const{meta:e}=z();return n.endsWith(e.onTimingSuffix)||n.endsWith(e.offTimingSuffix)||n.endsWith(e.pushSuffix)}function tf(n){const{meta:e}=z();return n.endsWith(e.onTimingSuffix)?"timing-on":n.endsWith(e.offTimingSuffix)?"timing-off":n.startsWith(e.switchPrefix)?"switch":n.startsWith(e.motorPrefix)?n.endsWith(e.pushSuffix)?"motor-push":"motor":n.startsWith(e.alarmPrefix)||n.startsWith("ALRM")?n.endsWith(e.pushSuffix)?"alarm-push":"alarm":"switch"}function Aa(n,e){return e==="switch"?"toggle":n==="push"||n==="toggle"?n:e==="motor"||e==="alarm"?"push":"toggle"}function st(n){return(n==null?void 0:n.controlMode)==="push"}function Ra(n){return n==="motor"||n==="alarm"}function Na(n){const e=Un();if(!n||typeof n!="object")return e;const t=(i,s)=>Array.isArray(i)?i.map(Zh).filter(Boolean):s;return{switchRooms:t(n.switchRooms,e.switchRooms),motorRooms:t(n.motorRooms,e.motorRooms),alarmRooms:t(n.alarmRooms,e.alarmRooms)}}function nf(){try{const n=localStorage.getItem(Ea);return n?Na(JSON.parse(n)):Un()}catch{return Un()}}function sf(n){try{localStorage.setItem(Ea,JSON.stringify(n))}catch{}}function Qe(n){sf(n),bn==null||bn(n)}function Rt(n,e){return e==="switch"?n.switchRooms:e==="motor"?n.motorRooms:n.alarmRooms}function Oa(n,e){return Rt(n,e).length}function wn(n,e){return Oa(n,e)<Vn}function Ne(n,e,t){return Rt(n,e).find(i=>i.id===t)}function of(n,e,t){const i=Rt(n,e);if(i.length>=Vn)return{room:null,error:`Limit reached: max ${Ns} additional rooms (${Vn} total per type).`};const s={id:Ia(),name:t.trim()||"New Room",devices:[]};return i.push(s),Qe(n),{room:s,error:null}}function rf(n,e,t){const i=Rt(n,e);if(i.length<=1)return{error:"Keep at least one room in this category."};const s=i.findIndex(o=>o.id===t);return s>=0&&i.splice(s,1),Qe(n),{error:null}}function af(n,e,t,i){const s=Ne(n,e,t);s&&(s.name=i.trim()||s.name),Qe(n)}function lf(n,e,t,i,s){const o=Ne(n,e,t),r=o==null?void 0:o.devices.find(a=>a.firebaseKey===i);r&&(r.label=s.trim()||r.label),Qe(n)}function cf(n,e,t,i,s="toggle"){const o=Ne(n,e,t),r=Ca(e).find(a=>a.key===i);return!o||!r||o.devices.some(a=>a.firebaseKey===i)?!1:(o.devices.push({firebaseKey:r.key,label:r.defaultLabel,kind:r.kind,controlMode:Aa(s,r.kind)}),Qe(n),!0)}function df(n,e,t,i){const s=Ne(n,e,t);s&&(s.devices=s.devices.filter(o=>o.firebaseKey!==i),Qe(n))}function Da(n,e){const t=Ca(e),i=new Set;for(const s of Rt(n,e))for(const o of s.devices)i.add(o.firebaseKey);return t.filter(s=>!i.has(s.key))}let Oo=null;function uf(n,e,t){const i=ya();return Ui(H(n,i),s=>{const o=s.val();if(o&&typeof o=="object"&&(o.switchRooms||o.motorRooms||o.alarmRooms))e(Na(o));else{const r=nf();e(r),Ma(n,r)}},s=>t==null?void 0:t(s))}function Ma(n,e,t={}){if(!n)return;const i=ya();clearTimeout(Oo),Oo=setTimeout(()=>{J(H(n,i),{version:4,updatedAt:Date.now(),switchRooms:e.switchRooms,motorRooms:e.motorRooms,alarmRooms:e.alarmRooms}).then(()=>{var s;return(s=t.onOk)==null?void 0:s.call(t)}).catch(s=>{var o;return(o=t.onErr)==null?void 0:o.call(t,s)})},350)}function hf(){const n=z();return[{root:n.switches.root,allowed:new Set([...n.switches.toggles,...n.switches.timings])},{root:n.motors.root,allowed:new Set([...n.motors.toggles,...n.motors.timings,...n.motors.pushes])},{root:n.alarms.root,allowed:new Set([...n.alarms.toggles,...n.alarms.pushes])}]}async function Pa(n){const e=hf(),t=[];for(const{root:i,allowed:s}of e){const r=(await Mh(H(n,i))).val();if(!(!r||typeof r!="object"))for(const a of Object.keys(r))s.has(a)||(await Dh(H(n,P(i,a))),t.push(`${i}/${a}`))}return t}function zi(n){const e=new Set([..._t("switch").map(t=>t.key),..._t("motor").map(t=>t.key),..._t("alarm").map(t=>t.key)]);for(const t of["switch","motor","alarm"])for(const i of Rt(n,t))i.devices=i.devices.filter(s=>e.has(s.firebaseKey));return n}async function ff(n,e){await Pa(n);const t=zi(e);return Qe(t),t}function q(n){if(n==null||n==="")return{hour12:7,minute:0,am:!0};const e=String(n).trim(),t=e.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);if(t){let o=parseInt(t[1],10);const r=parseInt(t[2],10),a=t[3].toUpperCase()==="PM";return o===12?o=a?12:0:a&&(o+=12),yi(o%24,r)}const i=e.match(/^(\d{1,2}):(\d{2})$/);if(i)return yi(parseInt(i[1],10)%24,parseInt(i[2],10));const s=parseInt(e,10);return!Number.isNaN(s)&&s>=0&&s<1440?yi(Math.floor(s/60)%24,s%60):{hour12:7,minute:0,am:!0}}function yi(n,e){const t=n<12;let i=n%12;return i===0&&(i=12),{hour12:i,minute:e,am:t}}function Lt({hour12:n,minute:e,am:t}){const i=pf(n,t),s=String(i).padStart(2,"0"),o=String(e).padStart(2,"0");return`${s}:${o}`}function Z({hour12:n,minute:e,am:t}){const i=String(e).padStart(2,"0");return`${n}:${i} ${t?"AM":"PM"}`}function pf(n,e){return e?n===12?0:n:n===12?12:n+12}function Os(n){return n===12?12:n}function mf(n,e,t,i){const s=t-n,o=i-e;let r=Math.atan2(o,s)*180/Math.PI+90;return r<0&&(r+=360),r}function gf(n){let e=Math.round(n/30)%12;return e===0&&(e=12),e}function _f(n){return Math.round(n/6)%60}function Ds(n,e){return e==="minute"?n.minute*6:Os(n.hour12)%12*30}Kh();Rs();const yf=localStorage.getItem("nexsys-theme")||"dark";yf==="light"?document.body.classList.add("theme-light"):document.body.classList.remove("theme-light");const Do=new Set(["1","ON","on","true","TRUE",!0,1]);function ce(n){return n==null?!1:Do.has(n)||Do.has(String(n).trim())}function vf(n){return ce(n)?"0":"1"}function w(n){return String(n).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}function bf(){return"Welcome Back!"}function $a(n,e){const t=[],i=[],s=[];for(const o of e.motorRooms)for(const r of o.devices){const a=Ae(r.firebaseKey,n),c=!(a.amp!==void 0&&a.amp!==null&&a.amp!=="")||a.amp==="offline"||a.amp==="OFFLINE";let d=!1;if(!c){const u=parseFloat(a.amp),_=st(r)?.6:.5;!isNaN(u)&&u>_&&(d=!0)}d&&t.push({key:r.firebaseKey,label:r.label,roomName:o.name,roomId:o.id,on:d,status:"Running",icon:"🚰",amp:a.amp})}for(const o of e.switchRooms)for(const r of o.devices){const a=qe(r.firebaseKey),l=a?ce(n[a]):!1;l&&i.push({key:r.firebaseKey,label:r.label,roomName:o.name,roomId:o.id,on:l,status:"ON",icon:"🔘"})}for(const o of e.alarmRooms)for(const r of o.devices){const a=qe(r.firebaseKey),l=a?ce(n[a]):!1;l&&s.push({key:r.firebaseKey,label:r.label,roomName:o.name,roomId:o.id,on:l,status:"Triggered",icon:"🚨"})}return{pumps:t,switches:i,alarms:s}}const La="nexsys-paused-timers";function vt(){try{const n=localStorage.getItem(La);return n?JSON.parse(n):{}}catch{return{}}}function vi(n){try{localStorage.setItem(La,JSON.stringify(n))}catch{}}function Wn(n,e){const t=[],i=new Date,s=vt(),o=l=>{const c=q(l),d=new Date(i);let u=c.hour12;return c.am&&u===12&&(u=0),!c.am&&u!==12&&(u+=12),d.setHours(u,c.minute,0,0),d},r=l=>{let c=l.getTime()-i.getTime();return c<0&&(c+=1440*60*1e3),c},a=l=>{const c=Math.floor(l/6e4),d=Math.floor(c/60),u=c%60;return d>0?`${d}h ${u}m`:`${u}m`};for(const l of e.motorRooms)for(const c of l.devices){const d=Ae(c.firebaseKey,n),u=!!d.onTime,h=!!d.offTime;if(u||h){let _="",b="",C=null;if(u&&h){const U=o(d.onTime),E=o(d.offTime),ee=r(U),se=r(E);ee<se?(_=d.onTime,b="ON",C=U):(_=d.offTime,b="OFF",C=E)}else u?(_=d.onTime,b="ON",C=o(d.onTime)):(_=d.offTime,b="OFF",C=o(d.offTime));const g=r(C),Y=Math.max(0,Math.min(100,(1-g/(1440*60*1e3))*100));t.push({firebaseKey:c.firebaseKey,label:c.label,roomName:l.name,roomId:l.id,roomType:"motor",nextEvent:b,timeStr:_,remainingMs:g,remainingText:`${b} in ${a(g)}`,progressPercent:Y,onTime:d.onTime||"",offTime:d.offTime||"",isPaused:!1})}else if(s[c.firebaseKey]){const _=s[c.firebaseKey];t.push({firebaseKey:c.firebaseKey,label:c.label,roomName:l.name,roomId:l.id,roomType:"motor",nextEvent:_.onTime?"ON":"OFF",timeStr:_.onTime||_.offTime||"",remainingMs:1/0,remainingText:"PAUSED",progressPercent:0,onTime:_.onTime||"",offTime:_.offTime||"",isPaused:!0})}}for(const l of e.switchRooms)for(const c of l.devices){const d=St(c.firebaseKey,n),u=!!d.onTime,h=!!d.offTime;if(u||h){let _="",b="",C=null;if(u&&h){const U=o(d.onTime),E=o(d.offTime),ee=r(U),se=r(E);ee<se?(_=d.onTime,b="ON",C=U):(_=d.offTime,b="OFF",C=E)}else u?(_=d.onTime,b="ON",C=o(d.onTime)):(_=d.offTime,b="OFF",C=o(d.offTime));const g=r(C),Y=Math.max(0,Math.min(100,(1-g/(1440*60*1e3))*100));t.push({firebaseKey:c.firebaseKey,label:c.label,roomName:l.name,roomId:l.id,roomType:"switch",nextEvent:b,timeStr:_,remainingMs:g,remainingText:`${b} in ${a(g)}`,progressPercent:Y,onTime:d.onTime||"",offTime:d.offTime||"",isPaused:!1})}else if(s[c.firebaseKey]){const _=s[c.firebaseKey];t.push({firebaseKey:c.firebaseKey,label:c.label,roomName:l.name,roomId:l.id,roomType:"switch",nextEvent:_.onTime?"ON":"OFF",timeStr:_.onTime||_.offTime||"",remainingMs:1/0,remainingText:"PAUSED",progressPercent:0,onTime:_.onTime||"",offTime:_.offTime||"",isPaused:!0})}}return t.sort((l,c)=>l.remainingMs-c.remainingMs),t}function Ae(n,e){var a,l;const t=z().motors.root,i=e[P(t,n)];if(i&&typeof i=="object")return{state:i.STATE,amp:i.AMP,onTime:(a=i.TIMER)==null?void 0:a.ON_TIME,offTime:(l=i.TIMER)==null?void 0:l.OFF_TIME,isNested:!0};const s=Ve(n),o=e[P(t,s.on)],r=e[P(t,s.off)];return{state:i,amp:void 0,onTime:o,offTime:r,isNested:!1}}function St(n,e){const t=z().switches.root,i=Ve(n),s=e[P(t,i.on)],o=e[P(t,i.off)];return{onTime:s||"",offTime:o||""}}function wf(n){const e=z();for(const t of e.motors.toggles){const i=Ae(t,n);if(i.isNested){if(i.onTime!==void 0&&i.onTime!==null&&i.onTime!==""||i.offTime!==void 0&&i.offTime!==null&&i.offTime!==""){const s=i.onTime!==void 0&&i.onTime!==""?Z(q(i.onTime)):"—",o=i.offTime!==void 0&&i.offTime!==""?Z(q(i.offTime)):"—";return`${t} · ON ${s} · OFF ${o}`}}else{const s=Ve(t),o=n[P(e.motors.root,s.on)],r=n[P(e.motors.root,s.off)];if(o||r){const a=o?Z(q(o)):"—",l=r?Z(q(r)):"—";return`${t} · ON ${a} · OFF ${l}`}}}for(const t of e.switches.toggles){const i=St(t,n);if(i.onTime||i.offTime){const s=i.onTime?Z(q(i.onTime)):"—",o=i.offTime?Z(q(i.offTime)):"—";return`${t} · ON ${s} · OFF ${o}`}}return"Set ON/OFF times on motors or switches from room view"}function qe(n){const e=yt(n);return e?P(e.root,n):null}function Fa(n,e){return n.devices.filter(t=>{if(Yh(t.kind))return!1;if(t.kind==="motor"){const s=Ae(t.firebaseKey,e);if(!(s.amp!==void 0&&s.amp!==null&&s.amp!=="")||s.amp==="offline"||s.amp==="OFFLINE")return!1;const a=parseFloat(s.amp);if(isNaN(a))return!1;const c=st(t)?.6:.5;return a>c}const i=qe(t.firebaseKey);return i&&ce(e[i])}).length}const Ms=(n=32)=>`<svg width="${n}" height="${n}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="NexSys" role="img">
    <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 34,70 L 34,30 L 66,70 L 66,30" fill="none" stroke="#3b82f6" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="34" cy="70" r="5.5" fill="#4ade80"/>
    <circle cx="66" cy="30" r="5.5" fill="#4ade80"/>
  </svg>`;function xf(){return`
    <div class="shell shell--setup shell--dev-only">
      <main class="setup-card setup-card--wide" style="text-align:center;">
        <div style="display:flex;align-items:center;justify-content:center;gap:0.55rem;margin-bottom:1.1rem;">
          <span style="color:var(--text);display:flex;">${Ms(44)}</span>
          <p class="brand" style="font-size:1.5rem;letter-spacing:-0.03em;margin:0;">
            <span class="brand__lumina">Nex</span><span class="brand__slash">Sys</span>
          </p>
        </div>
        <h1>Connect Firebase</h1>
        <p>Add credentials below (saved in this browser), then <strong>Save &amp; reload</strong>.</p>
      </main>
    </div>
  `}function Ba(n){const e=n.ui.timeModal.time,t=n.ui.timeModal.picking;return(t==="minute"?[0,5,10,15,20,25,30,35,40,45,50,55]:[12,1,2,3,4,5,6,7,8,9,10,11]).map((s,o)=>{const r=o*30-90,a=50+40*Math.cos(r*Math.PI/180),l=50+40*Math.sin(r*Math.PI/180),c=t==="minute"?e.minute===s||s===0&&e.minute===0:Os(e.hour12)===s,d=t==="minute"?String(s).padStart(2,"0"):s===12?"12":String(s).padStart(2,"0");return`<button type="button" class="clock-num ${c?"clock-num--sel":""}"
        data-action="pick-clock-val" data-val="${s}"
        style="left:${a}%;top:${l}%">${d}</button>`}).join("")}function Tf(n){const e=n.ui.timeModal;if(!e)return"";const t=e.time,i=e.kind==="timing-on"?"Set ON time":"Set OFF time",s=e.picking==="hour",o=Ds(t,e.picking),r=s?"Drag the hand or tap an hour":"Drag the hand or tap minutes (00–55)";return`
    <div class="modal-backdrop" data-action="backdrop-close">
      <div class="modal modal__panel modal--time" role="dialog" aria-modal="true">
        <header class="modal__head">
          <h2>${w(i)}</h2>
          <button type="button" class="modal__close" data-action="close-modal" aria-label="Close">×</button>
        </header>
        <p class="modal__device">${w(e.label)} · <code>${w(e.firebaseKey)}</code></p>
        <div class="digital-time">
          <button type="button" class="digital-time__part ${s?"digital-time__part--active":""}" data-action="pick-mode" data-mode="hour" data-digital-hour>${String(t.hour12).padStart(2,"0")}</button>
          <span class="digital-time__sep">:</span>
          <button type="button" class="digital-time__part ${s?"":"digital-time__part--active"}" data-action="pick-mode" data-mode="minute" data-digital-minute>${String(t.minute).padStart(2,"0")}</button>
        </div>
        <p class="clock-hint">${r}</p>
        <div class="clock-face" data-clock-face>
          <div class="clock-face__dial"></div>
          ${Ba(n)}
          <div class="clock-hand" data-clock-hand style="transform: rotate(${o}deg)"></div>
          <div class="clock-hand-hit" data-clock-hand-hit style="transform: rotate(${o}deg)"></div>
          <div class="clock-center"></div>
        </div>
        <div class="ampm">
          <button type="button" class="ampm__btn ${t.am?"ampm__btn--on":""}" data-action="set-ampm" data-am="1">AM</button>
          <button type="button" class="ampm__btn ${t.am?"":"ampm__btn--on"}" data-action="set-ampm" data-am="0">PM</button>
        </div>
        <div class="minute-row">
          <label>Minutes</label>
          <input type="range" min="0" max="59" value="${t.minute}" data-action="minute-range" data-minute-slider />
          <span data-minute-label>${String(t.minute).padStart(2,"0")}</span>
        </div>
        <footer class="modal__foot modal__foot--spread">
          ${e.hasTime?'<button type="button" class="btn-outline btn-outline--danger" data-action="clear-time">Turn off timing</button>':"<span></span>"}
          <div class="modal__foot-actions">
            <button type="button" class="btn-ghost" data-action="close-modal">Cancel</button>
            <button type="button" class="btn-primary" data-action="save-time">Set time</button>
          </div>
        </footer>
      </div>
    </div>
  `}function Sf(n){return n.ui.toast?`<div class="toast" role="status">${w(n.ui.toast)}</div>`:""}function Cf(n,e){var r;const t=e==="switch"?"switch":e==="motor"?"motor":"alarm",i=((r=n.ui.draft)==null?void 0:r.newRoomName)??"",s=Oa(n.layout,e),o=!wn(n.layout,e);return`
    <div class="modal-backdrop" data-action="backdrop-close">
      <div class="modal modal--sm modal__panel">
        <header class="modal__head"><h2>Add ${t} room</h2>
          <button type="button" class="modal__close" data-action="close-modal">×</button>
        </header>
        <p class="modal__hint">${s}/${Vn} rooms · up to ${Ns} additional saved to Firebase</p>
        <label class="field-label">Room name</label>
        <input class="field-input" id="new-room-name" data-draft="newRoomName" value="${w(i)}" placeholder="e.g. Living Room" ${o?"disabled":""} />
        ${o?'<p class="modal__warn">Room limit reached for this category.</p>':""}
        <footer class="modal__foot">
          <button type="button" class="btn-ghost" data-action="close-modal">Cancel</button>
          <button type="button" class="btn-primary" data-action="confirm-add-room" ${o?"disabled":""}>Create room</button>
        </footer>
      </div>
    </div>
  `}function kf(n,e,t){var d,u;const i=Da(n.layout,e);if(!i.length)return`
      <div class="modal-backdrop" data-action="backdrop-close">
        <div class="modal modal--sm modal__panel">
          <p>All channels are used in other rooms. Remove a device from another room first, then add it here.</p>
          <footer class="modal__foot"><button type="button" class="btn-primary" data-action="close-modal">OK</button></footer>
        </div>
      </div>`;const s=((d=n.ui.draft)==null?void 0:d.addDeviceKey)??i[0].key,o=((u=n.ui.draft)==null?void 0:u.addDeviceControlMode)??"toggle",r=Ra(e),a=i.map(h=>{const _=h.key===s?" selected":"",b=e==="alarm"?h.defaultLabel:`${h.defaultLabel} (${h.key})`;return`<option value="${w(h.key)}"${_}>${w(b)}</option>`}).join(""),l=r?`
        <p class="field-label">Control type</p>
        <div class="control-mode-picker" role="radiogroup" aria-label="Control type">
          <label class="control-mode-picker__option">
            <input type="radio" name="add-device-control" value="toggle" data-draft="addDeviceControlMode"
              ${o==="toggle"?"checked":""} />
            <span class="control-mode-picker__box">
              <span class="control-mode-picker__title">Toggle</span>
              <span class="control-mode-picker__desc">On/off switch · uses main channel key</span>
            </span>
          </label>
          <label class="control-mode-picker__option">
            <input type="radio" name="add-device-control" value="push" data-draft="addDeviceControlMode"
              ${o==="push"?"checked":""} />
            <span class="control-mode-picker__box">
              <span class="control-mode-picker__title">Push button</span>
              <span class="control-mode-picker__desc">Momentary · creates <code>${w(nt(s))}</code> in Firebase</span>
            </span>
          </label>
        </div>`:'<p class="modal__hint">Switch channels use an on/off toggle. ON/OFF schedules are added automatically.</p>',c=r?"Motors and alarms can use a toggle or a momentary push button. ON/OFF schedules are added for motors.":"";return`
    <div class="modal-backdrop" data-action="backdrop-close">
      <div class="modal modal--sm modal__panel">
        <header class="modal__head"><h2>Add device</h2>
          <button type="button" class="modal__close" data-action="close-modal">×</button>
        </header>
        ${c?`<p class="modal__hint">${c}</p>`:""}
        <label class="field-label">Channel</label>
        <select class="field-input" id="add-device-key" data-draft="addDeviceKey">${a}</select>
        ${l}
        <footer class="modal__foot">
          <button type="button" class="btn-ghost" data-action="close-modal">Cancel</button>
          <button type="button" class="btn-primary" data-action="confirm-add-device" data-room-id="${w(t)}">Add</button>
        </footer>
      </div>
    </div>
  `}function bi(n,e,t){return`
    <button type="button" class="pill-switch ${t?"pill-switch--on":""}" data-action="toggle"
      data-group="${w((n==null?void 0:n.root)??"")}" data-key="${w(e.firebaseKey)}">
      <span class="pill-switch__knob"></span>
    </button>`}function Mo(n,e){const t=nt(e.firebaseKey);return`
    <button type="button" class="push-btn" data-action="push-hold"
      data-group="${w((n==null?void 0:n.root)??"")}" data-key="${w(t)}"
      aria-label="Push ${w(e.label)}">
      <span class="push-btn__bezel" aria-hidden="true">
        <span class="push-btn__cap">PUSH</span>
      </span>
    </button>`}function Ef(n,e,t,i){const s=`${e.firebaseKey}-ON_PUSH`,o=`${e.firebaseKey}-OFF_PUSH`;return`
    <div class="motor-push-container" style="display: flex; gap: 0.75rem; align-items: center;">
      <button type="button" class="push-btn push-btn--green ${t?"push-btn--active":""}" data-action="push-hold"
        data-group="${w((n==null?void 0:n.root)??"")}" data-key="${w(s)}"
        aria-label="ON Push ${w(e.label)}">
        <span class="push-btn__bezel" aria-hidden="true">
          <span class="push-btn__cap">ON</span>
        </span>
      </button>
      <button type="button" class="push-btn push-btn--red ${i?"push-btn--active":""}" data-action="push-hold"
        data-group="${w((n==null?void 0:n.root)??"")}" data-key="${w(o)}"
        aria-label="OFF Push ${w(e.label)}">
        <span class="push-btn__bezel" aria-hidden="true">
          <span class="push-btn__cap">OFF</span>
        </span>
      </button>
    </div>`}function Po({timingKey:n,kind:e,label:t,values:i,root:s}){const o=i[P(s,n)],r=!!o,a=r?Z(q(o)):"Off";return`
    <button type="button" class="schedule-btn${r?"":" schedule-btn--off"}" data-action="open-time"
      data-key="${w(n)}" data-kind="${e}" data-label="${w(t)}">
      <span class="schedule-btn__k">${e==="timing-on"?"ON":"OFF"}</span>
      <span class="schedule-btn__v">${w(a)}</span>
    </button>`}function _n(n){return n==="switch"?"Tap name to rename switch":n==="motor"?"Tap name to rename":"Tap name to rename alarm"}function Va(n,e,t,i,s){const o=yt(n.firebaseKey);if(i==="motor"){const E=Ae(n.firebaseKey,t),ee=st(n),se=ee&&o?P(o.root,`${n.firebaseKey}-ON_PUSH`):"",Ee=ee&&o?P(o.root,`${n.firebaseKey}-OFF_PUSH`):"",ct=se?s.ui.pushHeld.has(se)||ce(t[se]):!1,Oe=Ee?s.ui.pushHeld.has(Ee)||ce(t[Ee]):!1,Ye=E.amp!==void 0&&E.amp!==null&&E.amp!=="",be=!Ye||E.amp==="offline"||E.amp==="OFFLINE",D=Ye?parseFloat(E.amp):0,un=ee?.6:.5,we=!be&&!isNaN(D)&&D>un,Nt=ee?Ef(o,n,ct,Oe):bi(o,n,ce(E.state)),Ot=we?"var(--green)":"var(--error)",dt=be?"--":E.amp,hn=be?"Sensor Offline":"Live Current",Ie=vt()[n.firebaseKey],fn=E.onTime!==void 0&&E.onTime!==null&&E.onTime!==""?`ON: ${Z(q(E.onTime))}`:Ie&&Ie.onTime?`ON: ${Z(q(Ie.onTime))} (Paused)`:"—",ii=E.offTime!==void 0&&E.offTime!==null&&E.offTime!==""?`OFF: ${Z(q(E.offTime))}`:Ie&&Ie.offTime?`OFF: ${Z(q(Ie.offTime))} (Paused)`:"—",p=ee?` · push · ${n.firebaseKey}-ON_PUSH / ${n.firebaseKey}-OFF_PUSH`:" · toggle";return`
      <div class="device-block ${we?"device-block--on":""} ${ct||Oe?"device-block--push":""}">
        <div class="device-row-wrap">
          <div class="device-row">
            <button type="button" class="device-row__edit" data-action="edit-label" data-key="${w(n.firebaseKey)}" title="Tap name to rename">
              <span class="device-row__title" style="display: flex; align-items: center; gap: 0.5rem;">
                <span class="motor-dot" style="color: ${Ot}; font-size: 1.15rem; line-height: 1;">●</span>
                <span>${w(n.label)}</span>
              </span>
              <span class="device-row__hint">Tap name to rename · <code>${w(n.firebaseKey)}</code>${p}</span>
            </button>
            ${Nt}
          </div>
          <button type="button" class="icon-btn" title="Remove from room" data-action="remove-device" data-key="${w(n.firebaseKey)}">−</button>
        </div>
        
        <div class="current-display-card ${we&&!be?"current-display-card--active":""} ${be?"current-display-card--offline":""}">
          <div class="current-display-card__label">${w(hn)}</div>
          <div class="current-display-card__value-wrap">
            <span class="current-display-card__value">${w(dt)}</span>
            <span class="current-display-card__unit">A</span>
          </div>
          <div class="current-display-card__wave"></div>
        </div>

        <div class="timer-control-row" style="margin-top: 0.35rem; padding-left: 0.25rem;">
          <button type="button" class="timer-control-btn" data-action="open-timer-control"
            data-key="${w(n.firebaseKey)}" data-label="${w(n.label)}">
            <span class="timer-control-btn__label">⏰ Timer Control</span>
            <span class="timer-control-btn__val">${w(fn)} · ${w(ii)}</span>
          </button>
        </div>
      </div>`}if(i==="switch"){const E=qe(n.firebaseKey),ee=E?t[E]:"",se=st(n),Ee=se&&o?P(o.root,nt(n.firebaseKey)):"",ct=Ee?ce(t[Ee]):!1,Oe=se?ct:ce(ee),Ye=se?Mo(o,n):bi(o,n,Oe),be=Oe?"var(--green)":"var(--error)",D=St(n.firebaseKey,t),we=vt()[n.firebaseKey],Nt=D.onTime?`ON: ${Z(q(D.onTime))}`:we&&we.onTime?`ON: ${Z(q(we.onTime))} (Paused)`:"—",Ot=D.offTime?`OFF: ${Z(q(D.offTime))}`:we&&we.offTime?`OFF: ${Z(q(we.offTime))} (Paused)`:"—",dt=se?` · push · ${nt(n.firebaseKey)}`:" · toggle";return`
      <div class="device-block ${Oe?se?"device-block--push":"device-block--on":""}">
        <div class="device-row-wrap">
          <div class="device-row">
            <button type="button" class="device-row__edit" data-action="edit-label" data-key="${w(n.firebaseKey)}" title="${w(_n(i))}">
              <span class="device-row__title" style="display: flex; align-items: center; gap: 0.5rem;">
                <span class="motor-dot" style="color: ${be}; font-size: 1.15rem; line-height: 1;">●</span>
                <span>${w(n.label)}</span>
              </span>
              <span class="device-row__meta">${w(e.name)}</span>
              <span class="device-row__hint">${w(_n(i))} · <code>${w(n.firebaseKey)}</code>${dt}</span>
            </button>
            ${Ye}
          </div>
          <button type="button" class="icon-btn" title="Remove from room" data-action="remove-device" data-key="${w(n.firebaseKey)}">−</button>
        </div>
        <div class="timer-control-row" style="margin-top: 0.35rem; padding-left: 0.25rem;">
          <button type="button" class="timer-control-btn" data-action="open-timer-control"
            data-key="${w(n.firebaseKey)}" data-label="${w(n.label)}">
            <span class="timer-control-btn__label">⏰ Timer Control</span>
            <span class="timer-control-btn__val">${w(Nt)} · ${w(Ot)}</span>
          </button>
        </div>
      </div>`}const l=qe(n.firebaseKey),c=l?t[l]:"",d=st(n),u=d&&o?P(o.root,nt(n.firebaseKey)):"",h=u?ce(t[u]):!1,_=d?h:ce(c),b=ka(n.kind)?Ve(n.firebaseKey):null,C=d?Mo(o,n):bi(o,n,_),g=b?`<div class="schedule-pair">
        ${Po({timingKey:b.on,kind:"timing-on",label:`${n.label} ON`,values:t,root:o.root})}
        ${Po({timingKey:b.off,kind:"timing-off",label:`${n.label} OFF`,values:t,root:o.root})}
      </div>`:"",Y=d?` · push · ${nt(n.firebaseKey)}`:" · toggle";return`
    <div class="device-block ${_?d?"device-block--push":"device-block--on":""}">
      <div class="device-row-wrap">
        <div class="device-row">
          <button type="button" class="device-row__edit" data-action="edit-label" data-key="${w(n.firebaseKey)}" title="${w(_n(i))}">
            <span class="device-row__title">${w(n.label)}</span>
            <span class="device-row__meta">${w(e.name)}</span>
            <span class="device-row__hint">${w(_n(i))} · <code>${w(n.firebaseKey)}</code>${Y}${b?" · ON/OFF timing":""}</span>
          </button>
          ${C}
        </div>
        <button type="button" class="icon-btn" title="Remove from room" data-action="remove-device" data-key="${w(n.firebaseKey)}">−</button>
      </div>
      ${g}
    </div>`}function If(n){const{roomType:e,roomId:t}=n.ui,i=Ne(n.layout,e,t);if(!i)return"";const s=Fa(i,n.values),o=e==="switch"?"Switches":e==="motor"?"Motors":"Alarm";let r=i.devices;n.ui.filterActiveTimers&&(r=i.devices.filter(c=>{if(e==="motor"){const d=Ae(c.firebaseKey,n.values);return!!(d.onTime||d.offTime)}else if(e==="switch"){const d=St(c.firebaseKey,n.values);return!!(d.onTime||d.offTime)}return!1}));const a=r.map(c=>Va(c,i,n.values,e,n)).join(""),l=n.ui.filterActiveTimers?`
      <div class="room-filter-banner">
        <span class="room-filter-banner__text">Showing active timers only</span>
        <button type="button" class="room-filter-banner__btn" data-action="clear-room-filter">Show all devices</button>
      </div>`:"";return`
    <section class="room-detail">
      <button type="button" class="back-link" data-action="go-spaces">← My Spaces</button>
      <div class="room-detail__head">
        <div>
          <span class="room-detail__type">${o}</span>
          <h1 class="room-detail__title" data-action="edit-room-name" data-room-id="${i.id}">${w(i.name)}</h1>
          <p class="room-detail__sub">${s} active · ${i.devices.length} devices</p>
        </div>
        <div class="room-detail__actions">
          <button type="button" class="btn-outline" data-action="open-add-device" data-room-id="${i.id}">+ Add device</button>
          <button type="button" class="btn-outline btn-outline--danger" data-action="delete-room" data-room-id="${i.id}">Delete room</button>
        </div>
      </div>
      ${l}
      <div class="device-list">${a||(n.ui.filterActiveTimers?'<p class="empty">No active timers in this room.</p>':'<p class="empty">No devices — add SW/Motor channels from Firebase.</p>')}</div>
    </section>`}const xe={home:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="33" y="8" width="5" height="10" fill="#9a3412"/><rect x="32" y="7" width="7" height="2" rx="0.5" fill="#7c2d12"/><polygon points="24,5 44,20 4,20" fill="#c2410c"/><polygon points="24,5 44,20 4,20" fill="none" stroke="#9a3412" stroke-width="1"/><rect x="6" y="20" width="36" height="22" fill="#fed7aa"/><rect x="9" y="24" width="9" height="8" rx="0.5" fill="#bfdbfe"/><line x1="13.5" y1="24" x2="13.5" y2="32" stroke="#93c5fd" stroke-width="0.7"/><line x1="9" y1="28" x2="18" y2="28" stroke="#93c5fd" stroke-width="0.7"/><rect x="30" y="24" width="9" height="8" rx="0.5" fill="#bfdbfe"/><line x1="34.5" y1="24" x2="34.5" y2="32" stroke="#93c5fd" stroke-width="0.7"/><line x1="30" y1="28" x2="39" y2="28" stroke="#93c5fd" stroke-width="0.7"/><rect x="19" y="30" width="10" height="12" rx="0.5" fill="#7c2d12"/><rect x="20" y="31" width="3.5" height="5" rx="0.3" fill="#92400e" opacity="0.5"/><rect x="24.5" y="31" width="3.5" height="5" rx="0.3" fill="#92400e" opacity="0.5"/><circle cx="28" cy="36.5" r="0.8" fill="#fde68a"/><rect x="17" y="41.5" width="14" height="1.5" rx="0.3" fill="#c2410c"/><path d="M35.5 7 Q34 4 36 2 Q37 0 35 -1" stroke="#d1d5db" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.5"/></svg>',living:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="28" rx="1" fill="#fef3c7"/><rect x="2" y="30" width="44" height="16" rx="1" fill="#d4b483"/><rect x="13" y="5" width="22" height="14" rx="1" fill="#1e293b"/><rect x="14" y="6" width="20" height="12" rx="0.5" fill="#1d4ed8"/><polygon points="15,7 18,7 15,11" fill="rgba(255,255,255,0.08)"/><rect x="22" y="19" width="4" height="2" fill="#334155"/><rect x="20" y="21" width="8" height="1" rx="0.3" fill="#475569"/><rect x="5" y="31" width="38" height="12" rx="2" fill="#92400e"/><rect x="7" y="33" width="15" height="8" rx="1" fill="#d97706"/><rect x="26" y="33" width="15" height="8" rx="1" fill="#d97706"/><rect x="5" y="29" width="38" height="5" rx="2" fill="#78350f"/><rect x="5" y="29" width="5" height="14" rx="2" fill="#78350f"/><rect x="38" y="29" width="5" height="14" rx="2" fill="#78350f"/><rect x="13" y="30" width="6" height="5" rx="1" fill="#fbbf24"/><rect x="29" y="30" width="6" height="5" rx="1" fill="#fbbf24"/><rect x="14" y="43" width="20" height="3" rx="1" fill="#a16207" opacity="0.7"/></svg>',kitchen:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="48" fill="#f8fafc"/><line x1="2" y1="10" x2="46" y2="10" stroke="#e2e8f0" stroke-width="0.5"/><line x1="2" y1="18" x2="46" y2="18" stroke="#e2e8f0" stroke-width="0.5"/><line x1="14" y1="2" x2="14" y2="26" stroke="#e2e8f0" stroke-width="0.5"/><line x1="26" y1="2" x2="26" y2="26" stroke="#e2e8f0" stroke-width="0.5"/><line x1="38" y1="2" x2="38" y2="26" stroke="#e2e8f0" stroke-width="0.5"/><rect x="2" y="2" width="44" height="16" rx="1" fill="#fed7aa"/><rect x="3" y="3" width="19" height="14" rx="0.5" fill="#fde68a" stroke="#d97706" stroke-width="0.5"/><rect x="24" y="3" width="21" height="14" rx="0.5" fill="#fde68a" stroke="#d97706" stroke-width="0.5"/><line x1="9" y1="10" x2="15" y2="10" stroke="#d97706" stroke-width="1.2" stroke-linecap="round"/><line x1="30" y1="10" x2="36" y2="10" stroke="#d97706" stroke-width="1.2" stroke-linecap="round"/><rect x="2" y="26" width="44" height="3" rx="0.5" fill="#94a3b8"/><rect x="2" y="29" width="44" height="17" rx="1" fill="#dc2626"/><rect x="10" y="31" width="28" height="13" rx="0.5" fill="#7f1d1d"/><rect x="13" y="33" width="22" height="8" rx="0.5" fill="#450a0a"/><rect x="15" y="31.5" width="18" height="1.5" rx="0.75" fill="#f87171"/><ellipse cx="13" cy="27.5" rx="4" ry="2" fill="#334155" stroke="#1e293b" stroke-width="0.5"/><circle cx="13" cy="27.5" r="1.5" fill="#475569"/><circle cx="13" cy="27.5" r="0.6" fill="#ef4444"/><ellipse cx="35" cy="27.5" rx="4" ry="2" fill="#334155" stroke="#1e293b" stroke-width="0.5"/><circle cx="35" cy="27.5" r="1.5" fill="#475569"/><circle cx="35" cy="27.5" r="0.6" fill="#ef4444"/><rect x="9" y="24" width="8" height="4" rx="1" fill="#64748b"/><rect x="7.5" y="24" width="1.5" height="1" rx="0.3" fill="#94a3b8"/><rect x="17" y="24" width="1.5" height="1" rx="0.3" fill="#94a3b8"/><path d="M12 23 Q11 21 12 19" stroke="#94a3b8" stroke-width="0.7" fill="none" stroke-linecap="round" opacity="0.7"/><path d="M14 23 Q13 20 14 18" stroke="#94a3b8" stroke-width="0.7" fill="none" stroke-linecap="round" opacity="0.5"/></svg>',bedroom:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="44" fill="#fdf4ff"/><rect x="2" y="2" width="44" height="26" fill="#ede9fe"/><rect x="8" y="15" width="32" height="8" rx="2" fill="#4c1d95"/><rect x="11" y="17" width="10" height="4" rx="1" fill="#5b21b6"/><rect x="27" y="17" width="10" height="4" rx="1" fill="#5b21b6"/><rect x="6" y="22" width="36" height="20" rx="1" fill="#6d28d9"/><rect x="7" y="24" width="34" height="17" rx="1" fill="#a78bfa"/><rect x="7" y="24" width="34" height="5" rx="1" fill="#c4b5fd"/><rect x="9" y="22" width="12" height="6" rx="1.5" fill="#f5f3ff"/><rect x="27" y="22" width="12" height="6" rx="1.5" fill="#f5f3ff"/><rect x="7" y="41" width="3" height="4" rx="0.5" fill="#4c1d95"/><rect x="38" y="41" width="3" height="4" rx="0.5" fill="#4c1d95"/><rect x="2" y="28" width="7" height="10" rx="0.5" fill="#7c3aed"/><rect x="4" y="25" width="1.5" height="4" fill="#94a3b8"/><polygon points="3,25 7.5,25 5,21" fill="#fde68a"/><ellipse cx="5" cy="25" rx="2.5" ry="0.7" fill="#fbbf24" opacity="0.7"/><rect x="39" y="28" width="7" height="10" rx="0.5" fill="#7c3aed"/><path d="M41 22 A5 5 0 0 1 45 18 A7 7 0 1 0 41 26 A5 5 0 0 1 41 22 Z" fill="#fbbf24" opacity="0.6"/><circle cx="10" cy="6" r="0.6" fill="#fde68a"/><circle cx="38" cy="8" r="0.6" fill="#fde68a"/><circle cx="24" cy="5" r="0.8" fill="#fde68a"/></svg>',bathroom:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="44" fill="#f0f9ff"/><line x1="2" y1="14" x2="46" y2="14" stroke="#bae6fd" stroke-width="0.6"/><line x1="2" y1="26" x2="46" y2="26" stroke="#bae6fd" stroke-width="0.6"/><line x1="2" y1="38" x2="46" y2="38" stroke="#bae6fd" stroke-width="0.6"/><line x1="14" y1="2" x2="14" y2="46" stroke="#bae6fd" stroke-width="0.6"/><line x1="26" y1="2" x2="26" y2="46" stroke="#bae6fd" stroke-width="0.6"/><line x1="38" y1="2" x2="38" y2="46" stroke="#bae6fd" stroke-width="0.6"/><rect x="3" y="26" width="26" height="17" rx="3" fill="#0ea5e9"/><rect x="5" y="28" width="22" height="13" rx="2" fill="#38bdf8"/><rect x="5" y="33" width="22" height="8" rx="2" fill="#7dd3fc" opacity="0.75"/><path d="M7 36 Q11 34.5 15 36 Q19 37.5 23 36" stroke="#bae6fd" stroke-width="0.7" fill="none"/><rect x="13" y="23" width="6" height="5" rx="0.5" fill="#94a3b8"/><rect x="10" y="23.5" width="12" height="2" rx="1" fill="#cbd5e1"/><circle cx="10.5" cy="24.5" r="1.5" fill="#e2e8f0"/><circle cx="21.5" cy="24.5" r="1.5" fill="#e2e8f0"/><ellipse cx="7" cy="43.5" rx="1.5" ry="0.8" fill="#0369a1"/><ellipse cx="25" cy="43.5" rx="1.5" ry="0.8" fill="#0369a1"/><circle cx="16" cy="41" r="1" fill="#0369a1"/><rect x="34" y="29" width="11" height="14" rx="3" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1"/><ellipse cx="39.5" cy="36" rx="5" ry="6" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="0.8"/><rect x="33" y="23" width="13" height="7" rx="1.5" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1"/><circle cx="39.5" cy="26.5" r="1.2" fill="#bae6fd"/><rect x="33" y="6" width="13" height="9" rx="2" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="0.8"/><ellipse cx="39.5" cy="13" rx="4" ry="1.5" fill="#e0f2fe"/><rect x="38" y="3" width="3" height="5" rx="0.5" fill="#94a3b8"/><rect x="36" y="3.5" width="7" height="1.5" rx="0.75" fill="#cbd5e1"/><rect x="33" y="2" width="13" height="3" rx="0.5" fill="#bae6fd" opacity="0.6"/></svg>',dining:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="44" fill="#fef9f0"/><line x1="2" y1="16" x2="46" y2="16" stroke="#fde68a" stroke-width="0.5"/><line x1="2" y1="30" x2="46" y2="30" stroke="#fde68a" stroke-width="0.5"/><line x1="2" y1="44" x2="46" y2="44" stroke="#fde68a" stroke-width="0.5"/><line x1="24" y1="2" x2="24" y2="8" stroke="#92400e" stroke-width="1.5"/><ellipse cx="24" cy="9" rx="8" ry="2" fill="#f59e0b"/><circle cx="18" cy="10" r="1.5" fill="#fde68a"/><circle cx="24" cy="10" r="1.5" fill="#fde68a"/><circle cx="30" cy="10" r="1.5" fill="#fde68a"/><ellipse cx="24" cy="28" rx="16" ry="9" fill="#92400e"/><ellipse cx="24" cy="28" rx="14" ry="7.5" fill="#a16207"/><line x1="13" y1="35" x2="11" y2="44" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/><line x1="35" y1="35" x2="37" y2="44" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/><line x1="18" y1="36.5" x2="17" y2="44" stroke="#78350f" stroke-width="2" stroke-linecap="round"/><line x1="30" y1="36.5" x2="31" y2="44" stroke="#78350f" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="28" r="3.5" fill="#fef3c7" stroke="#d97706" stroke-width="0.8"/><circle cx="16" cy="28" r="2" fill="#fde68a"/><circle cx="32" cy="28" r="3.5" fill="#fef3c7" stroke="#d97706" stroke-width="0.8"/><circle cx="32" cy="28" r="2" fill="#fde68a"/><circle cx="24" cy="22" r="3.5" fill="#fef3c7" stroke="#d97706" stroke-width="0.8"/><circle cx="24" cy="22" r="2" fill="#fde68a"/><line x1="12" y1="26" x2="12" y2="30" stroke="#94a3b8" stroke-width="0.8"/><line x1="14" y1="26" x2="14" y2="30" stroke="#94a3b8" stroke-width="0.8"/><line x1="34" y1="26" x2="34" y2="30" stroke="#94a3b8" stroke-width="0.8"/><line x1="36" y1="26" x2="36" y2="30" stroke="#94a3b8" stroke-width="0.8"/><rect x="2" y="22" width="8" height="12" rx="2" fill="#d97706"/><rect x="2" y="19" width="8" height="4" rx="1.5" fill="#b45309"/><rect x="38" y="22" width="8" height="12" rx="2" fill="#d97706"/><rect x="38" y="19" width="8" height="4" rx="1.5" fill="#b45309"/><rect x="18" y="14" width="12" height="7" rx="2" fill="#d97706"/><rect x="18" y="12" width="12" height="3" rx="1.5" fill="#b45309"/><rect x="23" y="17" width="2" height="5" fill="#fde68a"/><ellipse cx="24" cy="17" rx="1" ry="0.5" fill="#f97316"/><path d="M24 16 Q23.5 14.5 24 13.5 Q24.5 14.5 24 16" fill="#fbbf24"/></svg>',study:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="46" fill="#f0fdf4"/><rect x="2" y="2" width="44" height="30" fill="#dcfce7"/><rect x="2" y="3" width="14" height="28" rx="0.5" fill="#78350f"/><rect x="2" y="11" width="14" height="1.5" fill="#92400e"/><rect x="2" y="19" width="14" height="1.5" fill="#92400e"/><rect x="2" y="27" width="14" height="1.5" fill="#92400e"/><rect x="3" y="4" width="2.5" height="7" rx="0.3" fill="#ef4444"/><rect x="6" y="4" width="2" height="7" rx="0.3" fill="#3b82f6"/><rect x="9" y="4" width="2.5" height="7" rx="0.3" fill="#f59e0b"/><rect x="12" y="5" width="2.5" height="6" rx="0.3" fill="#8b5cf6"/><rect x="3" y="12.5" width="2.5" height="6" rx="0.3" fill="#22c55e"/><rect x="6" y="12.5" width="2" height="6" rx="0.3" fill="#f97316"/><rect x="9" y="13" width="2.5" height="5.5" rx="0.3" fill="#ec4899"/><rect x="12" y="12.5" width="2.5" height="6" rx="0.3" fill="#06b6d4"/><rect x="3" y="20.5" width="3" height="6" rx="0.3" fill="#7c3aed"/><rect x="7" y="20.5" width="2" height="6" rx="0.3" fill="#dc2626"/><rect x="10" y="21" width="3.5" height="5.5" rx="0.3" fill="#0891b2"/><rect x="16" y="30" width="30" height="3" rx="0.5" fill="#78350f"/><rect x="17" y="33" width="2.5" height="10" rx="0.5" fill="#92400e"/><rect x="41.5" y="33" width="2.5" height="10" rx="0.5" fill="#92400e"/><rect x="33" y="30" width="12" height="8" rx="0.5" fill="#92400e"/><line x1="37" y1="34" x2="43" y2="34" stroke="#a16207" stroke-width="0.8"/><rect x="20" y="18" width="16" height="12" rx="1" fill="#1e293b"/><rect x="21" y="19" width="14" height="10" rx="0.5" fill="#166534"/><rect x="26" y="30" width="4" height="2" fill="#334155"/><rect x="24" y="32" width="8" height="1" rx="0.3" fill="#475569"/><rect x="39" y="25" width="1.5" height="6" fill="#94a3b8"/><path d="M40.5 25 Q42 22 38 21 L38 22.5 Q40 23 39.5 25 Z" fill="#fbbf24"/><ellipse cx="39" cy="25" rx="2" ry="0.8" fill="#fde68a" opacity="0.8"/><rect x="22" y="37" width="12" height="7" rx="1" fill="#16a34a"/><rect x="22" y="35" width="12" height="3" rx="1.5" fill="#15803d"/><line x1="23" y1="44" x2="22" y2="47" stroke="#166534" stroke-width="1.5" stroke-linecap="round"/><line x1="33" y1="44" x2="34" y2="47" stroke="#166534" stroke-width="1.5" stroke-linecap="round"/><rect x="19" y="29" width="9" height="1.2" rx="0.3" transform="rotate(-5 19 29)" fill="#fbbf24"/><polygon points="19,29.8 17.5,30.4 19,28.8" fill="#f97316" transform="rotate(-5 19 29)"/></svg>',hallway:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="2,2 2,46 14,38 14,10" fill="#fef3c7"/><polygon points="46,2 46,46 34,38 34,10" fill="#fde68a"/><polygon points="2,2 46,2 34,10 14,10" fill="#fffbeb"/><polygon points="2,46 46,46 34,38 14,38" fill="#d4b483"/><line x1="2" y1="46" x2="14" y2="38" stroke="#c9a96e" stroke-width="0.5"/><line x1="16" y1="46" x2="17.5" y2="38" stroke="#c9a96e" stroke-width="0.5"/><line x1="24" y1="46" x2="24" y2="38" stroke="#c9a96e" stroke-width="0.5"/><line x1="32" y1="46" x2="30.5" y2="38" stroke="#c9a96e" stroke-width="0.5"/><line x1="46" y1="46" x2="34" y2="38" stroke="#c9a96e" stroke-width="0.5"/><line x1="2" y1="43" x2="46" y2="43" stroke="#c9a96e" stroke-width="0.3"/><line x1="4" y1="41" x2="44" y2="41" stroke="#c9a96e" stroke-width="0.3"/><line x1="7" y1="39.5" x2="41" y2="39.5" stroke="#c9a96e" stroke-width="0.3"/><rect x="18" y="18" width="12" height="20" rx="0.5" fill="#7c2d12"/><rect x="17" y="17" width="14" height="21" rx="0.5" fill="none" stroke="#92400e" stroke-width="1.5"/><rect x="19" y="19" width="4" height="7" rx="0.3" fill="#9a3412" opacity="0.6"/><rect x="25" y="19" width="4" height="7" rx="0.3" fill="#9a3412" opacity="0.6"/><rect x="19" y="27" width="4" height="9" rx="0.3" fill="#9a3412" opacity="0.6"/><rect x="25" y="27" width="4" height="9" rx="0.3" fill="#9a3412" opacity="0.6"/><circle cx="26" cy="28" r="1" fill="#fde68a"/><rect x="3" y="14" width="4" height="6" rx="0.5" fill="#fde68a" opacity="0.9"/><rect x="3" y="12" width="4" height="2" rx="0.3" fill="#92400e"/><rect x="41" y="14" width="4" height="6" rx="0.5" fill="#fde68a" opacity="0.9"/><rect x="41" y="12" width="4" height="2" rx="0.3" fill="#92400e"/><ellipse cx="5" cy="17" rx="3" ry="2" fill="#fbbf24" opacity="0.2"/><ellipse cx="43" cy="17" rx="3" ry="2" fill="#fbbf24" opacity="0.2"/><polygon points="22,10 26,10 30,38 18,38" fill="#fde68a" opacity="0.08"/></svg>',garage:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="12" width="44" height="34" rx="1" fill="#334155"/><polygon points="24,2 44,12 4,12" fill="#1e293b"/><polygon points="24,2 44,12 4,12" fill="none" stroke="#475569" stroke-width="1"/><rect x="5" y="14" width="38" height="30" rx="0.5" fill="#e2e8f0"/><line x1="5" y1="21" x2="43" y2="21" stroke="#94a3b8" stroke-width="1.2"/><line x1="5" y1="28" x2="43" y2="28" stroke="#94a3b8" stroke-width="1.2"/><line x1="5" y1="35" x2="43" y2="35" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="14" x2="24" y2="44" stroke="#94a3b8" stroke-width="0.8"/><line x1="6" y1="15.5" x2="23" y2="15.5" stroke="#cbd5e1" stroke-width="0.5"/><line x1="25" y1="15.5" x2="42" y2="15.5" stroke="#cbd5e1" stroke-width="0.5"/><line x1="6" y1="22.5" x2="23" y2="22.5" stroke="#cbd5e1" stroke-width="0.5"/><line x1="25" y1="22.5" x2="42" y2="22.5" stroke="#cbd5e1" stroke-width="0.5"/><rect x="18" y="29.5" width="12" height="2" rx="1" fill="#64748b"/><rect x="4" y="14" width="1.5" height="30" rx="0.3" fill="#475569"/><rect x="42.5" y="14" width="1.5" height="30" rx="0.3" fill="#475569"/><path d="M10 44 L10 37 Q10 35 12 35 L16 33 Q20 31 24 31 Q28 31 32 33 L36 35 Q38 35 38 37 L38 44 Z" fill="#3b82f6"/><path d="M15 33 Q16 31 19 31 L24 31 L24 33.5 Z" fill="#bfdbfe"/><path d="M24 31 L29 31 Q32 31 33 33 L24 33.5 Z" fill="#bfdbfe"/><circle cx="15" cy="43" r="3.5" fill="#1e293b"/><circle cx="15" cy="43" r="1.5" fill="#475569"/><circle cx="33" cy="43" r="3.5" fill="#1e293b"/><circle cx="33" cy="43" r="1.5" fill="#475569"/><rect x="10" y="38" width="3" height="2" rx="0.5" fill="#fde68a"/><rect x="35" y="38" width="3" height="2" rx="0.5" fill="#fde68a"/><rect x="6" y="6" width="5" height="5" rx="0.5" fill="#bfdbfe"/><rect x="37" y="6" width="5" height="5" rx="0.5" fill="#bfdbfe"/></svg>',balcony:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="32" fill="#bfdbfe"/><ellipse cx="12" cy="9" rx="6" ry="3" fill="white" opacity="0.8"/><ellipse cx="16" cy="8" rx="5" ry="3.5" fill="white" opacity="0.8"/><ellipse cx="36" cy="12" rx="7" ry="3" fill="white" opacity="0.7"/><ellipse cx="40" cy="11" rx="5" ry="3" fill="white" opacity="0.7"/><circle cx="38" cy="7" r="4" fill="#fbbf24"/><line x1="38" y1="2" x2="38" y2="0" stroke="#fbbf24" stroke-width="1.2"/><line x1="43" y1="7" x2="45" y2="7" stroke="#fbbf24" stroke-width="1.2"/><line x1="41.5" y1="3.5" x2="43" y2="2" stroke="#fbbf24" stroke-width="1"/><rect x="2" y="34" width="44" height="12" rx="1" fill="#d4b483"/><line x1="2" y1="40" x2="46" y2="40" stroke="#c9a96e" stroke-width="0.7"/><line x1="14" y1="34" x2="14" y2="46" stroke="#c9a96e" stroke-width="0.7"/><line x1="26" y1="34" x2="26" y2="46" stroke="#c9a96e" stroke-width="0.7"/><line x1="38" y1="34" x2="38" y2="46" stroke="#c9a96e" stroke-width="0.7"/><rect x="2" y="30" width="44" height="2.5" rx="0.5" fill="#92400e"/><rect x="2" y="33" width="44" height="1.5" rx="0.5" fill="#78350f"/><rect x="5" y="30" width="1.5" height="6" rx="0.3" fill="#a16207"/><rect x="10" y="30" width="1.5" height="6" rx="0.3" fill="#a16207"/><rect x="15" y="30" width="1.5" height="6" rx="0.3" fill="#a16207"/><rect x="20" y="30" width="1.5" height="6" rx="0.3" fill="#a16207"/><rect x="25" y="30" width="1.5" height="6" rx="0.3" fill="#a16207"/><rect x="30" y="30" width="1.5" height="6" rx="0.3" fill="#a16207"/><rect x="35" y="30" width="1.5" height="6" rx="0.3" fill="#a16207"/><rect x="40" y="30" width="1.5" height="6" rx="0.3" fill="#a16207"/><rect x="45" y="30" width="1.5" height="6" rx="0.3" fill="#a16207"/><rect x="4" y="36" width="7" height="8" rx="1" fill="#d97706"/><rect x="5" y="36" width="5" height="1" fill="#b45309"/><path d="M7.5 36 Q5 29 8 26 Q11 29 7.5 36" fill="#16a34a"/><path d="M7.5 36 Q10 28 14 27 Q13 31 7.5 36" fill="#15803d"/><path d="M7.5 36 Q3 30 4 26 Q7 29 7.5 36" fill="#22c55e"/><rect x="37" y="36" width="7" height="8" rx="1" fill="#d97706"/><rect x="38" y="36" width="5" height="1" fill="#b45309"/><path d="M40.5 36 Q38 29 41 26 Q44 29 40.5 36" fill="#16a34a"/><path d="M40.5 36 Q43 28 47 27 Q46 31 40.5 36" fill="#22c55e"/><path d="M40.5 36 Q36 30 37 26 Q40 29 40.5 36" fill="#15803d"/><rect x="17" y="36" width="10" height="7" rx="1" fill="#0891b2"/><rect x="17" y="33" width="10" height="4" rx="1" fill="#0369a1"/><line x1="18" y1="43" x2="17" y2="46" stroke="#0369a1" stroke-width="1.5" stroke-linecap="round"/><line x1="26" y1="43" x2="27" y2="46" stroke="#0369a1" stroke-width="1.5" stroke-linecap="round"/><circle cx="31" cy="38" r="4" fill="#a16207"/><circle cx="31" cy="38" r="3" fill="#b45309"/><rect x="30" y="40" width="2" height="4" fill="#92400e"/></svg>',parking:'<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="44" height="44" rx="2" fill="#1e293b"/><line x1="2" y1="34" x2="46" y2="34" stroke="#f8fafc" stroke-width="2.5" opacity="0.8"/><line x1="2" y1="44" x2="46" y2="44" stroke="#f8fafc" stroke-width="2" opacity="0.6"/><line x1="14" y1="34" x2="14" y2="46" stroke="#f8fafc" stroke-width="2" opacity="0.6"/><line x1="34" y1="34" x2="34" y2="46" stroke="#f8fafc" stroke-width="2" opacity="0.6"/><rect x="8" y="4" width="22" height="28" rx="3" fill="#2563eb"/><text x="11" y="26" font-size="22" font-weight="900" fill="white" font-family="Arial, sans-serif">P</text><path d="M18 44 L18 37 Q18 35 20 35 L22 33 Q24 31 28 31 Q32 31 34 33 L36 35 Q38 35 38 37 L38 44 Z" fill="#3b82f6"/><path d="M22 33 Q23 31 26 31 L28 31 L28 33.5 Z" fill="#bfdbfe"/><path d="M28 31 Q31 31 33 33 L28 33.5 Z" fill="#bfdbfe"/><rect x="21" y="37" width="14" height="3" rx="0.5" fill="#bfdbfe" opacity="0.5"/><circle cx="22" cy="43" r="3.5" fill="#0f172a"/><circle cx="22" cy="43" r="1.5" fill="#475569"/><circle cx="34" cy="43" r="3.5" fill="#0f172a"/><circle cx="34" cy="43" r="1.5" fill="#475569"/><rect x="18" y="38" width="3" height="1.5" rx="0.3" fill="#fde68a"/><rect x="35" y="38" width="3" height="1.5" rx="0.3" fill="#fde68a"/><rect x="36" y="6" width="8" height="18" rx="1" fill="#334155"/><rect x="37" y="8" width="6" height="4" rx="0.3" fill="#1d4ed8"/><rect x="37" y="14" width="6" height="1" rx="0.3" fill="#94a3b8"/><rect x="37" y="16" width="6" height="1" rx="0.3" fill="#94a3b8"/><rect x="38" y="19" width="4" height="3" rx="0.3" fill="#0f172a"/><polygon points="8,38 12,34 12,36.5 14,36.5 14,39.5 12,39.5 12,42" fill="#fbbf24" opacity="0.7"/></svg>'};function Af(n){const e=String(n).toLowerCase();return e.includes("living")?xe.living:e.includes("kitchen")?xe.kitchen:e.includes("bedroom")?xe.bedroom:e.includes("bathroom")||e.includes("washroom")||e.includes("toilet")?xe.bathroom:e.includes("dining")?xe.dining:e.includes("study")||e.includes("office")||e.includes("work")?xe.study:e.includes("hallway")||e.includes("corridor")||e.includes("passage")?xe.hallway:e.includes("garage")?xe.garage:e.includes("balcony")||e.includes("terrace")?xe.balcony:e.includes("parking")||e.includes("car")?xe.parking:xe.home}function Rf(n,e,t,i){if(!(i.networkOnline&&i.connected))return"Offline";const o=Fa(n,t);return e==="alarm"?o>0?"Alert":"Idle":e==="motor"&&n.devices.length>0&&n.devices.every(a=>{const l=Ae(a.firebaseKey,t);return!(l.amp!==void 0&&l.amp!==null&&l.amp!=="")||l.amp==="offline"||l.amp==="OFFLINE"})?"Offline":o>0?"Active":"Idle"}function wi(n,e,t,i){return n.map(s=>{const o=s.devices.filter(l=>ka(l.kind)).length,r=Rf(s,e,t,i),a=Af(s.name);return`
        <button type="button" class="zone-card zone-card--${r.toLowerCase()}"
          data-action="open-room" data-room-type="${e}" data-room-id="${s.id}">
          <div class="zone-card__icon-wrap">${a}</div>
          <span class="zone-card__status-badge zone-card__status-badge--${r.toLowerCase()}">${r}</span>
          <h3 class="zone-card__name">${w(s.name)}</h3>
          <p class="zone-card__meta">${s.devices.length} devices · ${o} schedules</p>
          <span class="zone-card__arrow">↗</span>
        </button>`}).join("")}function Nf(n){const e=n.networkOnline&&n.connected;return`
    <header class="app-bar">
      <div class="app-bar__brand" style="display:flex;align-items:center;gap:0.45rem;">
        <span style="display:flex;align-items:center;color:var(--text);flex-shrink:0;">${Ms(26)}</span>
        <span class="nexsys-wordmark" style="font-family:var(--font);font-size:1.1rem;font-weight:800;letter-spacing:-0.03em;background:linear-gradient(130deg,#ffffff 30%,#4ade80 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1;">NexSys</span>
      </div>
      <button type="button" class="menu-btn" data-action="toggle-menu" style="display: none;"
        aria-label="${n.ui.menuOpen?"Close menu":"Open menu"}"
        aria-expanded="${n.ui.menuOpen?"true":"false"}">
        <span class="menu-btn__line" aria-hidden="true"></span>
        <span class="menu-btn__line" aria-hidden="true"></span>
        <span class="menu-btn__line" aria-hidden="true"></span>
      </button>
      <div class="app-bar__end">
        <div class="app-bar-status" title="${e?"System Online / Connected":"System Offline"}">
          <span class="app-bar-status__dot ${e?"app-bar-status__dot--online":"app-bar-status__dot--offline"}"></span>
          <span class="app-bar-status__label">${e?"Online":"Offline"}</span>
        </div>
      </div>
    </header>`}function Of(n){const{values:e,layout:t}=n;wf(e),n.networkOnline&&n.connected;const i=$a(e,t),s=i.pumps.filter(h=>h.on).length,o=i.switches.filter(h=>h.on).length,r=i.alarms.filter(h=>h.on).length,a=s+o+r;let l="All Devices Idle";if(a>0){const h=[];s>0&&h.push(`${s} Pump${s>1?"s":""}`),o>0&&h.push(`${o} Switch${o>1?"es":""}`),r>0&&h.push(`${r} Alert${r>1?"s":""}`),l=h.join(", ")+" Active"}const d=Wn(e,t).length,u=d>0?`${d} Schedule${d>1?"s":""} Pending`:"No Scheduled Tasks";return`
    <div class="dashboard-hero">
      <div class="dashboard-header-wrap">
        <div>
          <h1 class="dashboard-title">${bf()}</h1>
          <p class="dashboard-subtitle">System Synchronized</p>
        </div>
      </div>
      
      <div class="dashboard-stats-grid" style="grid-template-columns: repeat(2, 1fr);">
        <button type="button" class="dashboard-stat-card dashboard-stat-card--green" data-action="open-active-devices-sheet">
          <div class="dashboard-stat-card__icon-wrap">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="var(--green)" stroke-width="2" fill="none">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
            </svg>
          </div>
          <div class="dashboard-stat-card__content">
            <span class="dashboard-stat-card__val">${a}</span>
            <span class="dashboard-stat-card__title">Active Devices</span>
            <span class="dashboard-stat-card__desc">${w(l)}</span>
          </div>
          <span class="dashboard-stat-card__glow"></span>
        </button>
        
        <button type="button" class="dashboard-stat-card dashboard-stat-card--blue" data-action="open-active-timers-sheet">
          <div class="dashboard-stat-card__icon-wrap">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="var(--blue)" stroke-width="2" fill="none">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div class="dashboard-stat-card__content">
            <span class="dashboard-stat-card__val">${d}</span>
            <span class="dashboard-stat-card__title">Active Timers</span>
            <span class="dashboard-stat-card__desc">${w(u)}</span>
          </div>
          <span class="dashboard-stat-card__glow"></span>
        </button>
      </div>
    </div>
  `}function Df(n){const{values:e,layout:t}=n;return`
    <h1 class="spaces-title" style="margin-top:0.5rem; margin-bottom: 0.25rem; font-size: 2.2rem; font-weight: 700;">My Spaces</h1>
    <p class="spaces-subtitle" style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 1.5rem;">Manage switches, pumps, and alert zones across rooms.</p>
    
    <section class="section-block">
      <div class="section-head">
        <h2>Control Zones</h2>
        <button type="button" class="btn-text" data-action="open-add-room" data-room-type="switch" ${wn(t,"switch")?"":"disabled"}>+ Add room</button>
      </div>
      <div class="zone-grid">${wi(t.switchRooms,"switch",e,n)}</div>
    </section>
    
    <section class="section-block">
      <div class="section-head">
        <h2>Pump Control</h2>
        <button type="button" class="btn-text" data-action="open-add-room" data-room-type="motor" ${wn(t,"motor")?"":"disabled"}>+ Add room</button>
      </div>
      <div class="zone-grid">${wi(t.motorRooms,"motor",e,n)}</div>
    </section>
    
    <section class="section-block">
      <div class="section-head">
        <h2>Alert Zones</h2>
        <button type="button" class="btn-text" data-action="open-add-room" data-room-type="alarm" ${wn(t,"alarm")?"":"disabled"}>+ Add room</button>
      </div>
      <div class="zone-grid">${wi(t.alarmRooms,"alarm",e,n)}</div>
    </section>
  `}function te(n,e,t,i="text"){return`
    <label class="dev-field">
      <span class="dev-field__label">${w(e)}</span>
      <input class="dev-field__input" type="${i}" id="${n}" data-dev-field="${n}" value="${w(t??"")}" />
    </label>`}function Ua(n){const e=n.devDraft||As(),t=z(),i=n.ui.passcodeDraft||za(),s=n.ui.passcodeVisible?"text":"password",o=n.ui.passcodeVisible?"🙈":"👁️";return`
    <div class="settings-header">
      <button type="button" class="btn-back" data-action="go-settings">
        <span class="btn-back__icon">←</span> Settings
      </button>
      <h1 class="settings-title">Developer Option</h1>
    </div>
    <p class="dev-intro">Credentials and Firebase paths are stored in this browser. After saving, the page reloads to connect with new settings.</p>

    <section class="dev-panel">
      <h2>🔐 Super User Passcode Control</h2>
      <p class="dev-preview" style="margin-top: 0.4rem; margin-bottom: 0.9rem; color: #ef4444; font-weight: 700;">Changing this affects all deletion security operations</p>
      <div style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
        <input class="dev-field__input" type="${s}" id="dev-su-passcode" inputmode="numeric" pattern="[0-9]*" value="${w(i)}" placeholder="••••••••" style="max-width: 220px; letter-spacing: 0.18em; font-family: var(--mono);" />
        <button type="button" class="btn-ghost" data-action="toggle-passcode-visibility" title="Toggle passcode visibility">${o}</button>
        <button type="button" class="btn-primary" data-action="update-su-passcode">Update</button>
      </div>
    </section>

    <section class="dev-panel">
      <h2>Firebase credentials</h2>
      <div class="dev-grid">
        ${te("fb-apiKey","apiKey",e.firebase.apiKey)}
        ${te("fb-authDomain","authDomain",e.firebase.authDomain)}
        ${te("fb-databaseURL","databaseURL",e.firebase.databaseURL)}
        ${te("fb-projectId","projectId",e.firebase.projectId)}
        ${te("fb-storageBucket","storageBucket",e.firebase.storageBucket)}
        ${te("fb-messagingSenderId","messagingSenderId",e.firebase.messagingSenderId)}
        ${te("fb-appId","appId",e.firebase.appId)}
      </div>
    </section>

    <section class="dev-panel">
      <h2>Firebase paths & channel counts</h2>
      <div class="dev-grid">
        ${te("path-switchRoot","Switch root path",e.paths.switchRoot)}
        ${te("path-motorRoot","Motor root path",e.paths.motorRoot)}
        ${te("path-alarmRoot","Alarm root path",e.paths.alarmRoot)}
        ${te("path-layoutRoot","Room layout path",e.paths.layoutRoot)}
        ${te("path-switchCount","Switch count",e.paths.switchCount,"number")}
        ${te("path-motorCount","Motor count",e.paths.motorCount,"number")}
        ${te("path-alarmCount","Alarm count",e.paths.alarmCount,"number")}
        ${te("path-switchPrefix","Switch key prefix",e.paths.switchPrefix)}
        ${te("path-motorPrefix","Motor key prefix",e.paths.motorPrefix)}
        ${te("path-alarmPrefix","Alarm key prefix",e.paths.alarmPrefix)}
        ${te("path-onTimingSuffix","ON timing suffix",e.paths.onTimingSuffix)}
        ${te("path-offTimingSuffix","OFF timing suffix",e.paths.offTimingSuffix)}
      </div>
      <p class="dev-preview">Channels: ${w(t.switches.root)}/SW1–SW${t.meta.switchCount} · ${w(t.motors.root)}/M1–M${t.meta.motorCount} · ${w(t.alarms.root)}/${w(t.meta.alarmPrefix)}1–${w(t.meta.alarmPrefix)}${t.meta.alarmCount}. Lowering a count removes extra keys from Firebase on save.</p>
    </section>

    <footer class="dev-actions">
      ${wa()?'<button type="button" class="btn-ghost" data-action="go-overview">← My Home</button>':""}
      <button type="button" class="btn-ghost" data-action="reset-dev-config">Reset defaults</button>
      <button type="button" class="btn-primary" data-action="save-dev-config">Save & reload</button>
    </footer>`}function Wa(){const n=document.querySelectorAll("[data-dev-field]"),e={},t={};return n.forEach(i=>{const s=i.dataset.devField,o=i.type==="number"?i.value:i.value.trim();s.startsWith("fb-")&&(e[s.slice(3)]=o),s.startsWith("path-")&&(t[s.slice(5)]=o)}),{firebase:e,paths:t}}function Mf(){const n="nexsys-device-id";let e=localStorage.getItem(n);return e||(e="NEXSYS-"+Math.floor(1e3+Math.random()*9e3)+"-"+Math.floor(1e3+Math.random()*9e3),localStorage.setItem(n,e)),e}const Ha="nexsys-su-passcode-secure",$o="09092005",Hn="nexsys-su-key";function Pf(n){return btoa(unescape(encodeURIComponent(n)))}function $f(n){return decodeURIComponent(escape(atob(n)))}function Lf(n){const e=String(n??"");let t="";for(let i=0;i<e.length;i+=1)t+=String.fromCharCode(e.charCodeAt(i)^Hn.charCodeAt(i%Hn.length));return Pf(t)}function Ff(n){try{const e=$f(String(n??""));let t="";for(let i=0;i<e.length;i+=1)t+=String.fromCharCode(e.charCodeAt(i)^Hn.charCodeAt(i%Hn.length));return t}catch{return""}}function za(){const n=localStorage.getItem(Ha);return n&&Ff(n)||$o}function Bf(n){localStorage.setItem(Ha,Lf(n))}function Vf(n){const e=n.networkOnline&&n.connected,t=n.ui.theme,i=De(),s=Mf(),o=n.ui.expandedSettingsCategories||{general:!0,developer:!1},r=n.ui.lastSyncAt?new Date(n.ui.lastSyncAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"Not yet",a=o.general?"settings-accordion-item--expanded":"",l=o.developer?"settings-accordion-item--expanded":"";return`
    <h1 class="settings-title" style="margin-top: 0.5rem; margin-bottom: 0.25rem; font-size: 2.2rem; font-weight: 700;">Settings</h1>
    <p class="settings-intro" style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 1.5rem; font-weight: 600;">Configure system preferences and user experience features.</p>
    
    <div class="settings-accordion">
      <!-- ⚙️ GENERAL ACCORDION -->
      <div class="settings-accordion-item ${a}">
        <button type="button" class="settings-accordion-header" data-action="toggle-settings-accordion" data-category="general">
          <h2><span>⚙️</span> General</h2>
          <span class="settings-accordion-arrow">›</span>
        </button>
        <div class="settings-accordion-content" style="padding-top: 1rem;">
          <p class="settings-row-desc" style="margin-top: 0.1rem; margin-bottom: 0.85rem; font-weight: 600; font-size: 0.85rem; color: var(--text-muted);">System info, theme, and sound related settings.</p>
          <h3 style="font-size: 0.88rem; letter-spacing: 0.02em; color: var(--text); margin: 0.1rem 0 0.5rem 0; font-weight: 800;">📊 System Info</h3>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0;">
            <span style="font-size: 0.92rem; font-weight: 600; color: var(--text);">Firebase Sync</span>
            <span class="chip ${e?"status--ok":"status--error"}" style="padding: 0.25rem 0.65rem; border-radius: 99px; font-weight: 700;">
              <span class="chip__dot"></span>
              ${e?"Connected":"Disconnected"}
            </span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0; border-top: 1px solid var(--border);">
            <span style="font-size: 0.92rem; font-weight: 600; color: var(--text);">Last Sync Time</span>
            <span style="font-size: 0.88rem; color: var(--text-muted); font-weight: 700;">${r}</span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0; border-top: 1px solid var(--border);">
            <span style="font-size: 0.92rem; font-weight: 600; color: var(--text);">Device ID</span>
            <span style="font-size: 0.85rem; color: var(--text); font-family: var(--mono); font-weight: 700;">${s}</span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0; border-top: 1px solid var(--border);">
            <span style="font-size: 0.92rem; font-weight: 600; color: var(--text);">App Version</span>
            <span style="font-size: 0.88rem; color: var(--text-muted); font-weight: 700;">1.0.3</span>
          </div>
          <div style="height: 1px; background: var(--border); margin: 0.75rem 0;"></div>
          <h3 style="font-size: 0.88rem; letter-spacing: 0.02em; color: var(--text); margin: 0.1rem 0 0.5rem 0; font-weight: 800;">🎨 Design Theme</h3>
          <div class="theme-selector-group" style="margin-bottom: 0.75rem;">
            <button type="button" class="theme-option-card ${t==="dark"?"theme-option-card--active":""}" data-action="toggle-theme" data-theme="dark">
              <span class="theme-option-emoji">🌙</span>
              <span class="theme-option-name" style="font-size: 0.95rem; font-weight: 700;">Dark</span>
              <span class="theme-option-desc" style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Frosted glass & neon accents</span>
            </button>
            <button type="button" class="theme-option-card ${t==="light"?"theme-option-card--active":""}" data-action="toggle-theme" data-theme="light">
              <span class="theme-option-emoji">☀️</span>
              <span class="theme-option-name" style="font-size: 0.95rem; font-weight: 700;">Light</span>
              <span class="theme-option-desc" style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Clean bright dashboard style</span>
            </button>
          </div>
          <div style="height: 1px; background: var(--border); margin: 0.75rem 0;"></div>
          <h3 style="font-size: 0.88rem; letter-spacing: 0.02em; color: var(--text); margin: 0.1rem 0 0.5rem 0; font-weight: 800;">🔊 Sound Options</h3>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.65rem 0;">
            <div>
              <span style="font-weight: 700; font-size: 0.92rem; color: var(--text); display: block;">Sound Effects</span>
              <span style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600;">Audio feedback for toggles and buttons</span>
            </div>
            <button type="button" class="pill-switch ${i.enabled?"pill-switch--on":""}" data-action="toggle-sound-master">
              <span class="pill-switch__knob"></span>
            </button>
          </div>

          <div style="height: 1px; background: var(--border); margin: 0.5rem 0;"></div>

          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.65rem 0;">
            <div>
              <span style="font-weight: 700; font-size: 0.92rem; color: var(--text); display: block;">Notification Sound</span>
              <span style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600;">Sound alerts on system state changes</span>
            </div>
            <button type="button" class="pill-switch ${i.notificationSound?"pill-switch--on":""}" data-action="toggle-notification-sound">
              <span class="pill-switch__knob"></span>
            </button>
          </div>

          <div style="height: 1px; background: var(--border); margin: 0.5rem 0;"></div>

          <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.65rem 0;">
            <div>
              <span style="font-weight: 700; font-size: 0.92rem; color: var(--text); display: block;">Vibration Haptics</span>
              <span style="font-size: 0.78rem; color: var(--text-muted); font-weight: 600;">Physical vibration on tap interactions</span>
            </div>
            <button type="button" class="pill-switch ${i.vibration?"pill-switch--on":""}" data-action="toggle-vibration">
              <span class="pill-switch__knob"></span>
            </button>
          </div>

          <div style="height: 1px; background: var(--border); margin: 0.75rem 0;"></div>

          <button type="button" class="settings-menu-item" data-action="go-settings-sounds" style="width: 100%; text-align: left; background: var(--bg-card-hover); border-radius: var(--radius-sm); border: 1px solid var(--border); padding: 0.75rem 1rem; display: flex; justify-content: space-between; align-items: center;">
            <div class="settings-menu-item__info">
              <span class="settings-menu-item__title" style="font-weight: 700; font-size: 0.92rem; display: block; color: var(--text);">🔊 Sound Options</span>
              <span class="settings-menu-item__desc" style="font-size: 0.78rem; color: var(--text-muted);">Choose custom audio samples for clicks</span>
            </div>
            <span class="settings-menu-item__chevron" style="color: var(--text-muted); font-size: 1.25rem;">›</span>
          </button>
        </div>
      </div>

      <!-- 💻 DEVELOPER OPTION ACCORDION -->
      <div class="settings-accordion-item ${l}">
        <button type="button" class="settings-accordion-header" data-action="toggle-settings-accordion" data-category="developer">
          <h2><span>💻</span> Developer Option</h2>
          <span class="settings-accordion-arrow">›</span>
        </button>
        <div class="settings-accordion-content" style="padding-top: 1rem;">
          <p class="settings-row-desc" style="margin-top: 0.5rem; margin-bottom: 0.85rem; font-weight: 600; font-size: 0.85rem; color: var(--text-muted);">Advanced controls and Super User Passcode management only.</p>
          <button type="button" class="settings-menu-item" data-action="go-developer" style="width: 100%; text-align: left; background: var(--bg-card-hover); border-radius: var(--radius-sm); border: 1px solid var(--border); padding: 0.75rem 1rem; display: flex; justify-content: space-between; align-items: center;">
            <div class="settings-menu-item__info">
              <span class="settings-menu-item__title" style="font-weight: 700; font-size: 0.92rem; display: block; color: var(--text);">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -2px; margin-right: 0.35rem;">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                  <line x1="14" y1="4" x2="10" y2="20"></line>
                </svg>
                🔐 Super User Passcode
              </span>
              <span class="settings-menu-item__desc" style="font-size: 0.78rem; color: var(--text-muted);">Default: 09092005 · used for delete operations and developer access</span>
            </div>
            <span class="settings-menu-item__chevron" style="color: var(--text-muted); font-size: 1.25rem;">›</span>
          </button>
        </div>
      </div>
    </div>
  `}function Uf(n){const e=De();return`
    <div class="settings-header">
      <button type="button" class="btn-back" data-action="go-settings">
        <span class="btn-back__icon">←</span> Settings
      </button>
      <h1 class="settings-title">Sounds</h1>
    </div>
    <p class="settings-intro">Customize audio feedback for different user interface interactions.</p>
    
    <section class="settings-panel">
      <div class="settings-row">
        <div>
          <h3>Click Sound Effects</h3>
          <p class="settings-row-desc">Enable or disable audio feedback across the application</p>
        </div>
        <button type="button" class="pill-switch ${e.enabled?"pill-switch--on":""}" data-action="toggle-sound-master">
          <span class="pill-switch__knob"></span>
        </button>
      </div>
    </section>

    <div class="settings-panel--sounds ${e.enabled?"":"settings-panel--disabled"}">
      <section class="settings-panel">
        <h2>General Sound Track</h2>
        <p class="settings-row-desc" style="margin-bottom: 0.75rem;">Default sound for navigation and menu interactions</p>
        <div class="sound-select-row">
          <select class="field-input sound-select" data-action="change-sound-track" data-sound-type="general">
            ${xi.map(t=>`<option value="${t.id}" ${e.selectedSound===t.id?"selected":""}>${t.id}. ${w(t.name)}</option>`).join("")}
          </select>
          <button type="button" class="sound-option__preview-btn" data-action="preview-selected-sound" data-sound-type="general" title="Preview sound">▶</button>
        </div>
      </section>

      <section class="settings-panel">
        <h2>Push Button Sound</h2>
        <p class="settings-row-desc" style="margin-bottom: 0.75rem;">Sound played when pressing and holding momentary buttons</p>
        <div class="sound-select-row">
          <select class="field-input sound-select" data-action="change-sound-track" data-sound-type="push">
            ${xi.map(t=>`<option value="${t.id}" ${e.pushSound===t.id?"selected":""}>${t.id}. ${w(t.name)}</option>`).join("")}
          </select>
          <button type="button" class="sound-option__preview-btn" data-action="preview-selected-sound" data-sound-type="push" title="Preview sound">▶</button>
        </div>
      </section>

      <section class="settings-panel">
        <h2>Toggle Switch Sound</h2>
        <p class="settings-row-desc" style="margin-bottom: 0.75rem;">Sound played when turning switches on or off</p>
        <div class="sound-select-row">
          <select class="field-input sound-select" data-action="change-sound-track" data-sound-type="toggle">
            ${xi.map(t=>`<option value="${t.id}" ${e.toggleSound===t.id?"selected":""}>${t.id}. ${w(t.name)}</option>`).join("")}
          </select>
          <button type="button" class="sound-option__preview-btn" data-action="preview-selected-sound" data-sound-type="toggle" title="Preview sound">▶</button>
        </div>
      </section>
    </div>
  `}function Wf(n){const e=n.ui.view;return`
    <nav class="bottom-nav">
      <button type="button" class="bottom-nav__item ${e==="overview"||e==="dashboard"?"bottom-nav__item--active":""}" data-action="nav-dashboard">
        <svg class="bottom-nav__icon" viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        <span class="bottom-nav__label">Dashboard</span>
      </button>
      <button type="button" class="bottom-nav__item ${e==="spaces"||e==="room"?"bottom-nav__item--active":""}" data-action="nav-spaces">
        <svg class="bottom-nav__icon" viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="14" y="14" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
        </svg>
        <span class="bottom-nav__label">My Spaces</span>
      </button>
      <button type="button" class="bottom-nav__item ${e==="settings"||e==="settings-sounds"||e==="developer"?"bottom-nav__item--active":""}" data-action="nav-settings">
        <svg class="bottom-nav__icon" viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
        <span class="bottom-nav__label">Settings</span>
      </button>
    </nav>
  `}function Hf(n){const e=n.ui.view==="developer"?Ua(n):n.ui.view==="settings"?Vf(n):n.ui.view==="settings-sounds"?Uf():n.ui.view==="spaces"?Df(n):n.ui.view==="room"?If(n):Of(n);return`
    <div class="shell">
      ${Nf(n)}
      <main class="main">
        ${n.layoutSync==="saving"?'<p class="sync-banner sync-banner--saving">Saving layout to Firebase…</p>':""}
        ${n.layoutSync==="saved"?'<p class="sync-banner sync-banner--saved">Layout saved permanently</p>':""}
        ${n.layoutSync==="error"?'<p class="sync-banner sync-banner--error">Could not save layout — check Firebase rules</p>':""}
        ${e}
      </main>
      ${Wf(n)}
    </div>
    ${qf(n)}
    ${Kf(n)}
    ${Sf(n)}`}function zf(n,e,t){const i=e==="pumps"?"motor":e==="switches"?"switch":"alarm",s=Ne(t.layout,i,n.roomId);if(!s)return"";const o=s.devices.find(a=>a.firebaseKey===n.key);if(!o)return"";const r=Va(o,s,t.values,i,t);return`<div class="drawer-device-controls drawer-device-controls--${i}">${r}</div>`}function qf(n){const e=n.ui.activeDevicesSheetOpen,t=$a(n.values,n.layout),i=n.ui.expandedCategories||{pumps:!0,switches:!0,alarms:!0},s=t.pumps.length,o=t.switches.length,r=t.alarms.length,a=s+o+r,l=(d,u,h,_,b)=>{if(h.length===0)return"";const C=h.map(g=>{let Y="drawer-device-status-chip--idle",U="";g.on&&(_==="alarms"?(Y="drawer-device-status-chip--alert",U="drawer-device-row--alert"):(Y="drawer-device-status-chip--active",U="drawer-device-row--active"));const E=g.on?'<span class="pulse-indicator pulse-indicator--active"></span>':"",ee=_==="pumps"?'<svg viewBox="0 0 26 26" width="34" height="34" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="8" width="9" height="10" rx="1.5" fill="#64748b"/><rect x="16" y="8" width="1.5" height="10" fill="#94a3b8"/><rect x="19" y="8" width="1.5" height="10" fill="#94a3b8"/><rect x="13" y="11.5" width="1.5" height="3" fill="#475569"/><circle cx="9" cy="13" r="6" fill="#0ea5e9" opacity="0.85"/><circle cx="9" cy="13" r="3.5" fill="#0369a1" opacity="0.9"/><line x1="9" y1="9.5" x2="9" y2="13" stroke="#7dd3fc" stroke-width="1.2"/><line x1="12.5" y1="13" x2="9" y2="13" stroke="#7dd3fc" stroke-width="1.2"/><line x1="9" y1="16.5" x2="9" y2="13" stroke="#7dd3fc" stroke-width="1.2"/><line x1="5.5" y1="13" x2="9" y2="13" stroke="#7dd3fc" stroke-width="1.2"/><circle cx="9" cy="13" r="1.2" fill="#e0f2fe"/><rect x="7.5" y="1" width="3" height="6" rx="0.5" fill="#38bdf8"/><polygon points="6,4 9,1 12,4" fill="#0ea5e9"/><rect x="23" y="11.5" width="3" height="3" rx="0.5" fill="#38bdf8"/><polygon points="23,11 26,13 23,15" fill="#0ea5e9"/></svg>':_==="switches"?g.on?'<svg viewBox="0 0 24 24" width="34" height="34" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="9" width="20" height="11" rx="3" fill="#1e293b"/><rect x="3" y="10.5" width="18" height="8" rx="4" fill="#22c55e"/><circle cx="16.5" cy="14.5" r="3.5" fill="#ffffff"/><circle cx="16.5" cy="14.5" r="1.5" fill="#22c55e"/><text x="19" y="16.5" font-size="3" fill="white" font-family="sans-serif" font-weight="bold" opacity="0.8">1</text><text x="5.5" y="16.5" font-size="3" fill="white" font-family="sans-serif" opacity="0.5">0</text></svg>':'<svg viewBox="0 0 24 24" width="34" height="34" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="9" width="20" height="11" rx="3" fill="#1e293b"/><rect x="3" y="10.5" width="18" height="8" rx="4" fill="#475569"/><circle cx="7.5" cy="14.5" r="3.5" fill="#ffffff"/><circle cx="7.5" cy="14.5" r="1.5" fill="#475569"/><text x="19" y="16.5" font-size="3" fill="white" font-family="sans-serif" opacity="0.5">1</text><text x="5.5" y="16.5" font-size="3" fill="white" font-family="sans-serif" font-weight="bold" opacity="0.8">0</text></svg>':g.on?'<svg viewBox="0 0 24 24" width="34" height="34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 5.5 A8.5 8.5 0 0 0 3 11" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.5"/><path d="M6 7 A6 6 0 0 0 5 11" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.8"/><path d="M19.5 5.5 A8.5 8.5 0 0 1 21 11" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.5"/><path d="M18 7 A6 6 0 0 1 19 11" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.8"/><path d="M12 4 A6 6 0 0 1 18 10 C18 14.5 20 16 20 16 H4 C4 16 6 14.5 6 10 A6 6 0 0 1 12 4 Z" fill="#ef4444"/><path d="M10 5.5 A4 4 0 0 1 14 8" stroke="rgba(255,255,255,0.35)" stroke-width="1.5" stroke-linecap="round" fill="none"/><rect x="3.5" y="16" width="17" height="1.5" rx="0.75" fill="#dc2626"/><path d="M10.5 18 A2 2 0 0 0 13.5 18" stroke="#fca5a5" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="12" cy="18.5" r="0.8" fill="#fca5a5"/><rect x="11" y="2" width="2" height="2.5" rx="0.5" fill="#b91c1c"/></svg>':'<svg viewBox="0 0 24 24" width="34" height="34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4 A6 6 0 0 1 18 10 C18 14.5 20 16 20 16 H4 C4 16 6 14.5 6 10 A6 6 0 0 1 12 4 Z" fill="#64748b"/><path d="M10 5.5 A4 4 0 0 1 14 8" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" stroke-linecap="round" fill="none"/><rect x="3.5" y="16" width="17" height="1.5" rx="0.75" fill="#475569"/><path d="M10.5 18 A2 2 0 0 0 13.5 18" stroke="#94a3b8" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="12" cy="18.5" r="0.8" fill="#94a3b8"/><rect x="11" y="2" width="2" height="2.5" rx="0.5" fill="#475569"/></svg>',Ee=n.ui.expandedActiveDevices&&n.ui.expandedActiveDevices.has(g.key)?zf(g,_,n):"";return`
        <div style="margin-bottom: 0.75rem;">
          <div class="drawer-device-row ${U}" style="cursor: pointer;" data-action="toggle-device-inline-controls" data-key="${g.key}">
            <div class="drawer-device-info">
              <span class="drawer-device-icon">${ee}</span>
              <div>
                <span class="drawer-device-name" style="font-size: 0.95rem; font-weight: 700; color: var(--text);">${w(g.label)}</span>
                <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">${w(g.roomName)}</div>
              </div>
            </div>
            <span class="drawer-device-status-chip ${Y}">
              ${g.status}${E}
            </span>
          </div>
          ${Ee}
        </div>`}).join("");return`
      <div class="category-block ${b?"category-block--expanded":""}">
        <button type="button" class="category-header" data-action="toggle-sheet-category" data-category="${_}">
          <span class="category-header__title">
            <span class="category-header__icon">${u}</span>
            <span style="font-size:0.92rem; font-weight:700; color:var(--text);">${d} (${h.length} Active)</span>
          </span>
          <span class="category-header__arrow">›</span>
        </button>
        <div class="category-devices-list">
          ${C}
        </div>
      </div>
    `},c=a===0?`<div style="text-align: center; padding: 2.5rem 1.5rem; background: var(--bg-card); border-radius: var(--radius); border: 1px solid var(--border);">
        <span style="font-size: 2.5rem; display: block; margin-bottom: 0.75rem;">⚡</span>
        <h3 style="margin: 0 0 0.35rem 0; font-size: 1.05rem; color: var(--text);">No Active Devices Currently</h3>
        <p style="margin: 0; font-size: 0.82rem; color: var(--text-muted); line-height: 1.4;">
          All devices are idle or turned off.
        </p>
      </div>`:`
        ${l("Alarms","🚨",t.alarms,"alarms",i.alarms)}
        ${l("Water Pumps","🚰",t.pumps,"pumps",i.pumps)}
        ${l("Switches","🔘",t.switches,"switches",i.switches)}
      `;return`
    <div class="bottom-sheet-backdrop ${e?"bottom-sheet-backdrop--open":""}" data-action="close-active-devices-sheet"></div>
    <div class="bottom-sheet ${e?"bottom-sheet--open":""}">
      <div class="bottom-sheet__drag-handle"></div>
      <header class="bottom-sheet__header">
        <h2 class="bottom-sheet__title">⚡ Active Devices</h2>
        <button type="button" class="bottom-sheet__close" data-action="close-active-devices-sheet" aria-label="Close">×</button>
      </header>
      <div class="bottom-sheet__content" style="padding-bottom: 2rem;">
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0 0 1.25rem 0; font-weight: 600;">
          Categorized real-time system activity monitoring. Tap a device to view and control it inline.
        </p>
        ${c}
      </div>
    </div>
  `}function Kf(n){const e=n.ui.activeTimersSheetOpen,t=Wn(n.values,n.layout);let i="";return t.length===0?i=`
      <div style="text-align: center; padding: 2.5rem 1.5rem; background: var(--bg-card); border-radius: var(--radius); border: 1px solid var(--border);">
        <span style="font-size: 2.5rem; display: block; margin-bottom: 0.75rem;">⏱️</span>
        <h3 style="margin: 0 0 0.35rem 0; font-size: 1.05rem; color: var(--text);">No Active Timers</h3>
        <p style="margin: 0; font-size: 0.82rem; color: var(--text-muted); line-height: 1.4;">
          Configured motor schedules or switch timers will appear here with live countdowns. Set them from room detail views.
        </p>
      </div>`:i=`
      <div class="timer-carousel">
        ${t.map((s,o)=>{const a=2*Math.PI*24,l=a-s.progressPercent/100*a,c=`Schedule: ${s.nextEvent==="ON"?"ON at "+Z(q(s.onTime)):"OFF at "+Z(q(s.offTime))}`;return`
            <div class="${s.isPaused?"timer-card timer-card--paused":"timer-card"}" data-index="${o}">
              <div class="timer-card__header">
                <div>
                  <h3 class="timer-card__title" style="font-size: 1.15rem; font-weight: 700; color: var(--text);">${w(s.label)}</h3>
                  <span class="timer-card__room" style="cursor: pointer; text-decoration: underline; font-weight: 600;" data-action="go-to-timer-room" data-room-type="${s.roomType}" data-room-id="${s.roomId}">
                    ${w(s.roomName)} ↗
                  </span>
                </div>
                <span class="drawer-device-status-chip ${s.isPaused?"drawer-device-status-chip--idle":"drawer-device-status-chip--active"}" style="font-size: 0.7rem;">
                  ${s.isPaused?"Paused":"Active"}
                </span>
              </div>
              
              <div class="timer-card__content" style="margin: 0.5rem 0;">
                <div class="timer-card__countdown-container">
                  <svg class="timer-card__ring-svg" width="56" height="56">
                    <circle class="timer-card__ring-bg" cx="28" cy="28" r="24" stroke-width="3" fill="transparent" />
                    <circle class="timer-card__ring-progress" cx="28" cy="28" r="24" stroke-width="3" fill="transparent"
                      stroke-dasharray="${a}" stroke-dashoffset="${l}" stroke-linecap="round" />
                  </svg>
                  <span class="timer-card__countdown-icon">⏱️</span>
                </div>
                <div class="timer-card__time-info">
                  <div class="timer-card__time-remaining" style="font-size: 1.5rem; font-weight: 800; color: var(--text);">${w(s.remainingText)}</div>
                  <div class="timer-card__time-schedule" style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">${w(c)}</div>
                </div>
              </div>
              
              <div class="timer-card__actions" style="margin-top: 0.75rem;">
                <button type="button" class="timer-card__btn timer-card__btn--go" data-action="resume-timer-quick" data-key="${w(s.firebaseKey)}" data-type="${s.roomType}" ${s.isPaused?"":"disabled style='opacity: 0.4; cursor: not-allowed;'"}>
                  ▶️ Start
                </button>
                <button type="button" class="timer-card__btn timer-card__btn--pause" data-action="pause-timer-quick" data-key="${w(s.firebaseKey)}" data-type="${s.roomType}" ${s.isPaused?"disabled style='opacity: 0.4; cursor: not-allowed;'":""}>
                  ⏸️ Pause
                </button>
                <button type="button" class="timer-card__btn timer-card__btn--stop" data-action="stop-timer-quick" data-key="${w(s.firebaseKey)}" data-type="${s.roomType}">
                  🛑 Stop
                </button>
              </div>
            </div>`}).join("")}
      </div>
      <div class="timer-carousel-dots-container" style="display: flex; justify-content: center; gap: 0.35rem; margin-top: -0.5rem; margin-bottom: 0.5rem;">
        ${t.map((s,o)=>`<span class="timer-dot ${o===(n.ui.activeTimerIndex??0)?"timer-dot--active":""}" data-index="${o}"></span>`).join("")}
      </div>`,`
    <div class="bottom-sheet-backdrop ${e?"bottom-sheet-backdrop--open":""}" data-action="close-active-timers-sheet"></div>
    <div class="bottom-sheet ${e?"bottom-sheet--open":""}">
      <div class="bottom-sheet__drag-handle"></div>
      <header class="bottom-sheet__header">
        <h2 class="bottom-sheet__title">⏰ Active Timers</h2>
        <button type="button" class="bottom-sheet__close" data-action="close-active-timers-sheet" aria-label="Close">×</button>
      </header>
      <div class="bottom-sheet__content" style="padding-bottom: 2rem;">
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0 0 1.25rem 0; font-weight: 600;">
          Showing pending timers chronologically. Swipe left/right to browse multiple timers.
        </p>
        ${i}
      </div>
    </div>
  `}function Gf(n){return n.ui.deleteTarget?`
    <div class="modal-backdrop" data-action="backdrop-close">
      <div class="modal modal--sm modal__panel">
        <header class="modal__head">
          <h2>Confirm Delete</h2>
          <button type="button" class="modal__close" data-action="close-modal">×</button>
        </header>
        <p class="modal__hint" style="margin-top: 1.25rem; margin-bottom: 2rem; font-size: 0.95rem; color: var(--text); line-height: 1.4;">
          Are you sure you want to delete this item?
        </p>
        <footer class="modal__foot">
          <button type="button" class="btn-ghost" data-action="close-modal" style="display: flex; align-items: center; gap: 0.25rem;">❌ NO</button>
          <button type="button" class="btn-primary" data-action="confirm-delete-action" style="background: #ef4444; border-color: #ef4444; color: #ffffff; display: flex; align-items: center; gap: 0.25rem;">✅ YES</button>
        </footer>
      </div>
    </div>
  `:""}function jf(n){var t;const e=((t=n.ui.draft)==null?void 0:t.securityPasscode)??"";return`
    <div class="modal-backdrop" data-action="backdrop-close">
      <div class="modal modal--sm modal__panel">
        <header class="modal__head">
          <h2>Security Verification</h2>
          <button type="button" class="modal__close" data-action="close-modal" aria-label="Close">×</button>
        </header>
        <p class="modal__hint" style="margin-top: 1rem; margin-bottom: 1.25rem; font-size: 0.88rem; color: var(--text-muted); line-height: 1.4;">
          Please enter the security passcode to continue.
        </p>
        <div style="margin-bottom: 1.75rem;">
          <input type="password" id="security-passcode-input" class="field-input" data-draft="securityPasscode" value="${w(e)}" placeholder="••••••••" style="text-align: center; font-size: 1.5rem; letter-spacing: 0.25em; font-family: monospace; padding: 0.75rem;" />
        </div>
        <footer class="modal__foot">
          <button type="button" class="btn-ghost" data-action="close-modal">Cancel</button>
          <button type="button" class="btn-primary" data-action="verify-passcode" style="background: var(--blue); border-color: var(--blue);">Verify</button>
        </footer>
      </div>
    </div>
  `}function Qf(n){return`
    <div class="modal-backdrop" data-action="backdrop-close">
      <div class="modal modal--sm modal__panel">
        <header class="modal__head">
          <h2>Confirm</h2>
          <button type="button" class="modal__close" data-action="close-modal" aria-label="Close">×</button>
        </header>
        <p class="modal__hint" style="margin-top: 1.25rem; margin-bottom: 2rem; font-size: 0.95rem; color: var(--text); line-height: 1.4;">
          Enter Developer Options?
        </p>
        <footer class="modal__foot">
          <button type="button" class="btn-ghost" data-action="close-modal" style="display: flex; align-items: center; gap: 0.25rem;">❌ NO</button>
          <button type="button" class="btn-primary" data-action="confirm-developer-action" style="background: var(--blue); border-color: var(--blue); color: #ffffff; display: flex; align-items: center; gap: 0.25rem;">✅ YES</button>
        </footer>
      </div>
    </div>
  `}function Yf(n){return`
    <div class="modal-backdrop" data-action="backdrop-close">
      <div class="modal modal--sm modal__panel">
        <header class="modal__head">
          <h2>Confirm</h2>
          <button type="button" class="modal__close" data-action="close-modal" aria-label="Close">×</button>
        </header>
        <p class="modal__hint" style="margin-top: 1.25rem; margin-bottom: 2rem; font-size: 0.95rem; color: var(--text); line-height: 1.4;">
          Are you sure you want to update Super User Passcode?
        </p>
        <footer class="modal__foot">
          <button type="button" class="btn-ghost" data-action="close-modal" style="display: flex; align-items: center; gap: 0.25rem;">❌ NO</button>
          <button type="button" class="btn-primary" data-action="confirm-update-passcode-action" style="background: var(--blue); border-color: var(--blue); color: #ffffff; display: flex; align-items: center; gap: 0.25rem;">✅ YES</button>
        </footer>
      </div>
    </div>
  `}function Xf(n){const e=n.ui.timerModal;if(!e)return"";const t=e.activeTab??"on",i=e.onTime?Z(q(e.onTime)):"Not Set",s=e.offTime?Z(q(e.offTime)):"Not Set",o=n.ui.timeModal;if(!o)return"";const r=o.time,a=o.picking==="hour",l=Ds(r,o.picking),c=a?"Drag the hand or tap an hour":"Drag the hand or tap minutes (00–55)";return`
    <div class="modal-backdrop" data-action="backdrop-close">
      <div class="modal modal__panel modal--time" role="dialog" aria-modal="true">
        <header class="modal__head">
          <h2>Timer Control</h2>
          <button type="button" class="modal__close" data-action="close-modal" aria-label="Close">×</button>
        </header>
        <p class="modal__device">${w(e.label)} · <code>${w(e.firebaseKey)}</code></p>
        
        <div class="timer-tabs" style="display: flex; gap: 0.5rem; margin-bottom: 1.25rem; background: var(--bg-card); padding: 0.25rem; border-radius: var(--radius-md); border: 1px solid var(--border);">
          <button type="button" class="timer-tab-btn" data-action="switch-timer-tab" data-tab="on" style="flex: 1; padding: 0.6rem; border: none; border-radius: var(--radius-sm); font-size: 0.85rem; font-weight: 600; cursor: pointer; background: ${t==="on"?"var(--blue)":"transparent"}; color: ${t==="on"?"#ffffff":"var(--text-muted)"}; transition: all 0.15s;">
            ON Time: ${w(i)}
          </button>
          <button type="button" class="timer-tab-btn" data-action="switch-timer-tab" data-tab="off" style="flex: 1; padding: 0.6rem; border: none; border-radius: var(--radius-sm); font-size: 0.85rem; font-weight: 600; cursor: pointer; background: ${t==="off"?"var(--blue)":"transparent"}; color: ${t==="off"?"#ffffff":"var(--text-muted)"}; transition: all 0.15s;">
            OFF Time: ${w(s)}
          </button>
        </div>
        
        <div class="digital-time">
          <button type="button" class="digital-time__part ${a?"digital-time__part--active":""}" data-action="pick-mode" data-mode="hour" data-digital-hour>${String(r.hour12).padStart(2,"0")}</button>
          <span class="digital-time__sep">:</span>
          <button type="button" class="digital-time__part ${a?"":"digital-time__part--active"}" data-action="pick-mode" data-mode="minute" data-digital-minute>${String(r.minute).padStart(2,"0")}</button>
        </div>
        <p class="clock-hint">${c}</p>
        <div class="clock-face" data-clock-face>
          <div class="clock-face__dial"></div>
          ${Ba(n)}
          <div class="clock-hand" data-clock-hand style="transform: rotate(${l}deg)"></div>
          <div class="clock-hand-hit" data-clock-hand-hit style="transform: rotate(${l}deg)"></div>
          <div class="clock-center"></div>
        </div>
        <div class="ampm">
          <button type="button" class="ampm__btn ${r.am?"ampm__btn--on":""}" data-action="set-ampm" data-am="1">AM</button>
          <button type="button" class="ampm__btn ${r.am?"":"ampm__btn--on"}" data-action="set-ampm" data-am="0">PM</button>
        </div>
        <div class="minute-row">
          <label>Minutes</label>
          <input type="range" min="0" max="59" value="${r.minute}" data-action="minute-range" data-minute-slider />
          <span data-minute-label>${String(r.minute).padStart(2,"0")}</span>
        </div>
        
        <footer class="modal__foot modal__foot--spread">
          <button type="button" class="btn-outline btn-outline--danger" data-action="clear-active-timer" style="padding: 0.6rem 0.85rem; font-size: 0.85rem;">Clear Active</button>
          <div class="modal__foot-actions">
            <button type="button" class="btn-ghost" data-action="close-modal">Cancel</button>
            <button type="button" class="btn-primary" data-action="save-timer-control" data-key="${w(e.firebaseKey)}">Save</button>
          </div>
        </footer>
      </div>
    </div>
  `}function Jf(n){return n.ui.modal==="time"?Tf(n):n.ui.modal==="add-room"?Cf(n,n.ui.addRoomType):n.ui.modal==="add-device"?kf(n,n.ui.roomType,n.ui.roomId):n.ui.modal==="confirm-delete"?Gf(n):n.ui.modal==="timer-control"?Xf(n):n.ui.modal==="security-passcode"?jf(n):n.ui.modal==="confirm-developer"?Qf():n.ui.modal==="confirm-passcode"?Yf():""}function fe(n){var e;(e=n.ui.clockAbort)==null||e.abort(),n.ui.modal=null,n.ui.timeModal=null,n.ui.timerModal=null,n.ui.draft={}}async function qa(n,e,t){const i=yt(e);if(!i)return;const s=nt(e),o=P(i.root,s);(t[o]===void 0||t[o]===null)&&(await J(H(n,o),"0"),t[o]="0")}async function Zf(n,e,t,i,s){const o=Ne(e,t,i);if(o)for(const r of o.devices)st(r)&&await qa(n,r.firebaseKey,s)}async function Ka(n,e,t){var r,a;const i=z().motors.root,s=P(i,e),o=t[s];if(o==null||typeof o!="object"||o.AMP===void 0){const l=o&&typeof o!="object"?o:"0",c=o&&typeof o=="object"&&o!==null&&o.Status!==void 0?o.Status:"OFF",d=o&&typeof o=="object"&&o!==null&&((r=o.TIMER)==null?void 0:r.ON_TIME)!==void 0?o.TIMER.ON_TIME:"",u=o&&typeof o=="object"&&o!==null&&((a=o.TIMER)==null?void 0:a.OFF_TIME)!==void 0?o.TIMER.OFF_TIME:"",h={STATE:l,Status:c,TIMER:{ON_TIME:d,OFF_TIME:u},AMP:"0.00"};await J(H(n,s),h),t[s]=h}}async function ep(n,e,t,i,s){if(t!=="motor")return;const o=Ne(e,t,i);if(o)for(const r of o.devices)await Ka(n,r.firebaseKey,s)}const Ga="lumina-sound-settings",xi=[{id:1,name:"Classic Tactile Tick",desc:"Short sweep, high pitch, crisp digital click."},{id:2,name:"Bubbly Wet Pop",desc:"Fast upward frequency sweep. Wet, satisfying bubble burst."},{id:3,name:"Mechanical Switch",desc:"Triangle wave with white noise burst. Tactile micro-switch sound."},{id:4,name:"Organic Wood Tap",desc:"Decaying low-mid frequency sweep. Sounds like a small woodblock knock."},{id:5,name:"Futuristic UI Beep",desc:"Two-tone digital pitch shift. Clean high-tech indicator click."},{id:6,name:"Soft Guitar Pluck",desc:"Damped triangle pluck. Warm, musical acoustic tap."},{id:7,name:"Metallic Chime",desc:"Modulated clean frequencies. Metallic ring-modulated tap."},{id:8,name:"Digital Droplet",desc:"High frequency rapid slide downwards. Digital liquid bead."},{id:9,name:"Water Splash",desc:"Up-down pitch modulation. Soft drop of water hitting a pool."},{id:10,name:"Warm Bass Pulse",desc:"Low-pass filtered pulse. Deep, non-intrusive haptic touch."},{id:11,name:"Subtle Snip",desc:"High-pass filtered noise click. Sounds like scissors or a dry snap."},{id:12,name:"Double Blip",desc:"Two micro-beeps in rapid succession. Classic notification beep."},{id:13,name:"Card Flip",desc:"Low mechanical pitch snap. Sounds like a card slide or switch lever."},{id:14,name:"Glass Ping",desc:"Pure high sine wave. Extremely clean crystal-like long chime."},{id:15,name:"Haptic Buzz",desc:"Low frequency triangle vibrato. Simulates a mobile vibration haptic."},{id:16,name:"Radar Pulse",desc:"Resonant soft sweep. Premium radar sonar echo tap."},{id:17,name:"Space Zip",desc:"Ultra-fast cyber sweep. Quick laser-like tech feedback."},{id:18,name:"Spring Pop",desc:"Wobbly pitch slide down and up. Playful bouncing action."},{id:19,name:"Digital Chirp",desc:"Synthesized bird-like twin frequency chirp. Highly responsive."},{id:20,name:"Echo Tap",desc:"Tick click followed by a half-volume echo 50ms later."}];function De(){try{const n=localStorage.getItem(Ga);if(n){const e=JSON.parse(n);return e.selectedSound===void 0&&(e.selectedSound=14),e.pushSound===void 0&&(e.pushSound=1),e.toggleSound===void 0&&(e.toggleSound=12),e.notificationSound===void 0&&(e.notificationSound=!0),e.vibration===void 0&&(e.vibration=!1),e}}catch{}return{enabled:!0,selectedSound:14,pushSound:1,toggleSound:12,notificationSound:!0,vibration:!1}}function yn(n){try{localStorage.setItem(Ga,JSON.stringify(n))}catch{}}let ht=null;function Ti(n){try{const e=Array.isArray(n)?JSON.stringify(n):String(n);window.NativeAndroid&&typeof window.NativeAndroid.vibrate=="function"?window.NativeAndroid.vibrate(e):navigator.vibrate&&navigator.vibrate(n)}catch{}}function tp(){try{window.NativeAndroid&&typeof window.NativeAndroid.vibrateStart=="function"?window.NativeAndroid.vibrateStart():navigator.vibrate&&navigator.vibrate(8e3)}catch{}}function Lo(){try{window.NativeAndroid&&typeof window.NativeAndroid.vibrateStop=="function"?window.NativeAndroid.vibrateStop():navigator.vibrate&&navigator.vibrate(0)}catch{}}function Ft(n=null,e="general"){const t=De();if(!t.enabled&&n===null)return;let i;n!==null?i=n:e==="push"?i=t.pushSound!==void 0?t.pushSound:t.selectedSound:e==="toggle"?i=t.toggleSound!==void 0?t.toggleSound:t.selectedSound:i=t.selectedSound;try{ht||(ht=new(window.AudioContext||window.webkitAudioContext)),ht.state==="suspended"&&ht.resume();const s=ht.currentTime;np(i,ht,s)}catch(s){console.warn("Audio playback failed",s)}}function np(n,e,t){switch(n){case 1:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(1200,t),i.frequency.exponentialRampToValueAtTime(120,t+.06),s.gain.setValueAtTime(.08,t),s.gain.exponentialRampToValueAtTime(.001,t+.06),i.start(t),i.stop(t+.06);break}case 2:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(150,t),i.frequency.exponentialRampToValueAtTime(1800,t+.08),s.gain.setValueAtTime(.1,t),s.gain.exponentialRampToValueAtTime(.001,t+.08),i.start(t),i.stop(t+.08);break}case 3:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="triangle",i.frequency.setValueAtTime(600,t),i.frequency.setValueAtTime(100,t+.025),s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.03),i.start(t),i.stop(t+.03);const o=e.sampleRate*.015,r=e.createBuffer(1,o,e.sampleRate),a=r.getChannelData(0);for(let d=0;d<o;d++)a[d]=Math.random()*2-1;const l=e.createBufferSource();l.buffer=r;const c=e.createGain();c.gain.setValueAtTime(.02,t),c.gain.exponentialRampToValueAtTime(.001,t+.015),l.connect(c),c.connect(e.destination),l.start(t);break}case 4:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(800,t),i.frequency.exponentialRampToValueAtTime(80,t+.12),s.gain.setValueAtTime(.15,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),i.start(t),i.stop(t+.12);break}case 5:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="triangle",i.frequency.setValueAtTime(1400,t),i.frequency.setValueAtTime(2200,t+.04),s.gain.setValueAtTime(.05,t),s.gain.exponentialRampToValueAtTime(.001,t+.08),i.start(t),i.stop(t+.08);break}case 6:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="triangle",i.frequency.setValueAtTime(800,t),i.frequency.exponentialRampToValueAtTime(200,t+.15),s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.15),i.start(t),i.stop(t+.15);break}case 7:{const i=e.createGain();i.connect(e.destination),i.gain.setValueAtTime(.05,t),i.gain.exponentialRampToValueAtTime(.001,t+.18),[880,1200,1500].forEach(s=>{const o=e.createOscillator();o.connect(i),o.type="sine",o.frequency.setValueAtTime(s,t),o.start(t),o.stop(t+.18)});break}case 8:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(2500,t),i.frequency.exponentialRampToValueAtTime(1e3,t+.05),s.gain.setValueAtTime(.08,t),s.gain.exponentialRampToValueAtTime(.001,t+.05),i.start(t),i.stop(t+.05);break}case 9:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(600,t),i.frequency.exponentialRampToValueAtTime(2400,t+.04),i.frequency.exponentialRampToValueAtTime(800,t+.08),s.gain.setValueAtTime(.08,t),s.gain.exponentialRampToValueAtTime(.001,t+.08),i.start(t),i.stop(t+.08);break}case 10:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(150,t),i.frequency.exponentialRampToValueAtTime(50,t+.12),s.gain.setValueAtTime(.3,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),i.start(t),i.stop(t+.12);break}case 11:{const i=e.sampleRate*.015,s=e.createBuffer(1,i,e.sampleRate),o=s.getChannelData(0);for(let c=0;c<i;c++)o[c]=Math.random()*2-1;const r=e.createBufferSource();r.buffer=s;const a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=2500,a.Q.value=5;const l=e.createGain();l.gain.setValueAtTime(.06,t),l.gain.exponentialRampToValueAtTime(.001,t+.015),r.connect(a),a.connect(l),l.connect(e.destination),r.start(t);break}case 12:{const i=(s,o)=>{const r=e.createOscillator(),a=e.createGain();r.connect(a),a.connect(e.destination),r.type="sine",r.frequency.setValueAtTime(o,s),a.gain.setValueAtTime(.04,s),a.gain.exponentialRampToValueAtTime(.001,s+.03),r.start(s),r.stop(s+.03)};i(t,1800),i(t+.06,2e3);break}case 13:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sawtooth",i.frequency.setValueAtTime(220,t),i.frequency.exponentialRampToValueAtTime(40,t+.04);const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=800,i.disconnect(s),i.connect(o),o.connect(s),s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.04),i.start(t),i.stop(t+.04);break}case 14:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(3200,t),s.gain.setValueAtTime(.06,t),s.gain.exponentialRampToValueAtTime(.001,t+.2),i.start(t),i.stop(t+.2);break}case 15:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="triangle",i.frequency.setValueAtTime(70,t),i.frequency.setValueAtTime(65,t+.04),s.gain.setValueAtTime(.4,t),s.gain.exponentialRampToValueAtTime(.001,t+.045),i.start(t),i.stop(t+.045);break}case 16:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(1e3,t),i.frequency.exponentialRampToValueAtTime(800,t+.18),s.gain.setValueAtTime(.07,t),s.gain.exponentialRampToValueAtTime(.001,t+.18),i.start(t),i.stop(t+.18);break}case 17:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(3500,t),i.frequency.exponentialRampToValueAtTime(300,t+.045),s.gain.setValueAtTime(.08,t),s.gain.exponentialRampToValueAtTime(.001,t+.045),i.start(t),i.stop(t+.045);break}case 18:{const i=e.createOscillator(),s=e.createGain();i.connect(s),s.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(350,t),i.frequency.exponentialRampToValueAtTime(600,t+.04),i.frequency.exponentialRampToValueAtTime(150,t+.09),s.gain.setValueAtTime(.08,t),s.gain.exponentialRampToValueAtTime(.001,t+.09),i.start(t),i.stop(t+.09);break}case 19:{const i=e.createOscillator(),s=e.createOscillator(),o=e.createGain(),r=e.createGain();i.connect(o),o.connect(e.destination),s.connect(r),r.connect(e.destination),i.type="sine",i.frequency.setValueAtTime(1400,t),s.type="sine",s.frequency.setValueAtTime(850,t),o.gain.setValueAtTime(.05,t),o.gain.exponentialRampToValueAtTime(.001,t+.07),r.gain.setValueAtTime(.05,t),r.gain.exponentialRampToValueAtTime(.001,t+.07),i.start(t),i.stop(t+.07),s.start(t),s.stop(t+.07);break}case 20:{const i=(s,o)=>{const r=e.createOscillator(),a=e.createGain();r.connect(a),a.connect(e.destination),r.type="sine",r.frequency.setValueAtTime(1200,s),r.frequency.exponentialRampToValueAtTime(120,s+.05),a.gain.setValueAtTime(o,s),a.gain.exponentialRampToValueAtTime(.001,s+.05),r.start(s),r.stop(s+.05)};i(t,.08),i(t+.075,.03);break}}}function ip(n){const e=document.getElementById("app"),t={connected:!1,networkOnline:navigator.onLine,error:null,values:{},layout:Un(),layoutReady:!1,layoutSync:null,devDraft:null,ui:{view:"overview",roomType:"switch",roomId:null,modal:null,addRoomType:"switch",timeModal:null,draft:{},pushHeld:new Set,menuOpen:!1,theme:localStorage.getItem("nexsys-theme")||"dark",activeDevicesSheetOpen:!1,activeTimersSheetOpen:!1,expandedCategories:{pumps:!0,switches:!0,alarms:!0},expandedActiveDevices:new Set,expandedSettingsCategories:{general:!0,developer:!1},filterActiveTimers:!1,activeTimerIndex:0,passcodeVisible:!1,passcodeDraft:"",lastSyncAt:null}};t.ui.theme==="light"?document.body.classList.add("theme-light"):document.body.classList.remove("theme-light");let i=!0,s=null,o=null,r=!1,a=!1,l=0,c=null;const d=[];function u(p,y=null,m=null){const k={view:t.ui.view,roomType:t.ui.roomType,roomId:t.ui.roomId};(d.length===0||d[d.length-1].view!==k.view||d[d.length-1].roomId!==k.roomId)&&d.push(k),t.ui.view=p,p==="room"&&(t.ui.roomType=y,t.ui.roomId=m),t.ui.menuOpen=!1,t.ui.filterActiveTimers=!1,fe(t),g()}function h(){if(t.ui.modal){fe(t),g();return}if(t.ui.activeDevicesSheetOpen){t.ui.activeDevicesSheetOpen=!1,g();return}if(t.ui.activeTimersSheetOpen){t.ui.activeTimersSheetOpen=!1,g();return}if(d.length>0){const p=d.pop();t.ui.view=p.view,t.ui.roomType=p.roomType,t.ui.roomId=p.roomId,g()}else if(t.ui.view==="overview"){const p=Date.now();t.ui.lastBackTime&&p-t.ui.lastBackTime<2e3?window.navigator.app&&window.navigator.app.exitApp?window.navigator.app.exitApp():window.close():(t.ui.lastBackTime=p,D("Press back again to exit"))}else t.ui.view="overview",g()}const _=p=>{p.preventDefault(),h()};document.addEventListener("backbutton",_,!1),history.pushState(null,null,window.location.pathname);const b=p=>{p.preventDefault(),h(),history.pushState(null,null,window.location.pathname)};window.addEventListener("popstate",b,!1);function C(){s!=null&&s.isConnected&&(o!=null&&o.isConnected)||(e.innerHTML=`
      <div id="app-shell"></div>
      <div id="app-modal"></div>
      ${i?`
        <div class="splash-screen">
          <div class="splash-content">
            <div class="splash-logo-icon" style="display:flex;justify-content:center;margin-bottom:1.5rem;color:#ffffff;">${Ms(90)}</div>
            <h1 class="splash-title">NexSys</h1>
            <p class="splash-subtitle">Industrial Automation Control</p>
          </div>
        </div>
      `:""}
    `,s=document.getElementById("app-shell"),o=document.getElementById("app-modal"))}function g(){C(),s.innerHTML=Hf(t),o.innerHTML=Jf(t),Ee(),(t.ui.modal==="time"||t.ui.modal==="timer-control")&&ee(),Y()}function Y(){const p=document.querySelector(".timer-carousel");if(!p)return;const m=Wn(t.values,t.layout).length;if(m<=1||p.dataset.carouselBound==="1")return;p.dataset.carouselBound="1";function k(){const K=p.querySelector(".timer-card");if(!K)return p.scrollWidth/m;const X=parseFloat(getComputedStyle(p).gap)||16;return K.getBoundingClientRect().width+X}const N=t.ui.activeTimerIndex??0;N>0&&N<m&&requestAnimationFrame(()=>{p.scrollLeft=N*k()}),p.addEventListener("scroll",()=>{const K=k();if(K<=0)return;const X=Math.max(0,Math.min(m-1,Math.round(p.scrollLeft/K)));X!==t.ui.activeTimerIndex&&(t.ui.activeTimerIndex=X,document.querySelectorAll(".timer-dot").forEach(($,ue)=>{$.classList.toggle("timer-dot--active",ue===X)}))},{passive:!0})}function U(){const p=t.ui.timeModal;if(!p||!o)return;const y=p.time,m=Ds(y,p.picking),k=o.querySelector("[data-clock-hand]"),N=o.querySelector("[data-clock-hand-hit]");k&&(k.style.transform=`rotate(${m}deg)`),N&&(N.style.transform=`rotate(${m}deg)`);const K=o.querySelector("[data-digital-hour]"),X=o.querySelector("[data-digital-minute]");K&&(K.textContent=String(y.hour12).padStart(2,"0")),X&&(X.textContent=String(y.minute).padStart(2,"0"));const $=o.querySelector("[data-minute-slider]"),ue=o.querySelector("[data-minute-label]");if($&&($.value=String(y.minute)),ue&&(ue.textContent=String(y.minute).padStart(2,"0")),o.querySelectorAll(".clock-num").forEach(_e=>{const he=parseInt(_e.dataset.val,10),f=p.picking==="minute"?y.minute===he:Os(y.hour12)===he;_e.classList.toggle("clock-num--sel",f)}),o.querySelectorAll(".digital-time__part").forEach(_e=>{const he=_e.dataset.mode==="hour";_e.classList.toggle("digital-time__part--active",he?p.picking==="hour":p.picking==="minute")}),t.ui.modal==="timer-control"){const _e=t.ui.timerModal.activeTab,he=Z(y),f=o.querySelector("[data-tab='on']"),x=o.querySelector("[data-tab='off']");_e==="on"&&f?f.textContent=`ON Time: ${he}`:_e==="off"&&x&&(x.textContent=`OFF Time: ${he}`)}}function E(p,y){const m=t.ui.timeModal,k=o==null?void 0:o.querySelector("[data-clock-face]");if(!m||!k)return;const N=k.getBoundingClientRect(),K=N.left+N.width/2,X=N.top+N.height/2,$=mf(K,X,p,y);if(m.picking==="minute"?m.time.minute=_f($):m.time.hour12=gf($),t.ui.modal==="timer-control"){const ue=Lt(m.time);t.ui.timerModal.activeTab==="on"?t.ui.timerModal.onTime=ue:t.ui.timerModal.offTime=ue,m.hasTime=!0}U()}function ee(){var X;(X=t.ui.clockAbort)==null||X.abort();const p=new AbortController;t.ui.clockAbort=p;const{signal:y}=p,m=o==null?void 0:o.querySelector("[data-clock-face]");if(!m)return;const k=$=>{$.target.closest(".clock-num")||($.preventDefault(),m.setPointerCapture($.pointerId),m.classList.add("clock-face--dragging"),E($.clientX,$.clientY))},N=$=>{m.hasPointerCapture($.pointerId)&&($.preventDefault(),E($.clientX,$.clientY))},K=$=>{m.hasPointerCapture($.pointerId)&&(m.releasePointerCapture($.pointerId),m.classList.remove("clock-face--dragging"))};m.addEventListener("pointerdown",k,{signal:y}),m.addEventListener("pointermove",N,{signal:y}),m.addEventListener("pointerup",K,{signal:y}),m.addEventListener("pointercancel",K,{signal:y})}function se(){r||(r=!0,requestAnimationFrame(()=>{if(r=!1,a||t.ui.modal){ct();return}g()}))}function Ee(){t.ui.modal==="add-room"?requestAnimationFrame(()=>{const p=o==null?void 0:o.querySelector("#new-room-name");p==null||p.focus()}):t.ui.modal==="security-passcode"&&requestAnimationFrame(()=>{const p=o==null?void 0:o.querySelector("#security-passcode-input");p==null||p.focus()})}function ct(){s&&(s.querySelectorAll("[data-action='toggle']").forEach(p=>{var N,K;const y=p.dataset.group===z().motors.root,m=y?`${p.dataset.group}/${p.dataset.key}/STATE`:P(p.dataset.group,p.dataset.key),k=ce(t.values[m]);p.classList.toggle("pill-switch--on",k),y||((N=p.closest(".device-block"))==null||N.classList.toggle("device-block--on",k),(K=p.closest(".device-row-wrap"))==null||K.classList.toggle("device-row-wrap--on",k))}),s.querySelectorAll("[data-action='push-hold']").forEach(p=>{var k;const y=P(p.dataset.group,p.dataset.key),m=t.ui.pushHeld.has(y)||ce(t.values[y]);p.classList.toggle("push-btn--active",m),p.closest(".motor-push-container")||(k=p.closest(".device-block"))==null||k.classList.toggle("device-block--push",m)}),s.querySelectorAll(".device-block").forEach(p=>{const y=p.querySelector(".device-row__edit");if(!y)return;const m=y.dataset.key,k=yt(m);if((k==null?void 0:k.kind)==="motor"){const N=Ae(m,t.values),K=N.amp!==void 0&&N.amp!==null&&N.amp!=="",X=!K||N.amp==="offline"||N.amp==="OFFLINE",$=K?parseFloat(N.amp):0;let ue=p.querySelector(".motor-push-container")!==null;if(!ue&&t.layout&&t.layout.motorRooms)for(const T of t.layout.motorRooms){const M=T.devices.find(G=>G.firebaseKey===m);if(M){ue=st(M);break}}const _e=ue?.6:.5,he=!X&&!isNaN($)&&$>_e,f=p.querySelector(".motor-dot");f&&(f.style.color=he?"var(--green)":"var(--error)");const x=p.querySelector(".current-display-card");if(x){x.className=`current-display-card ${he&&!X?"current-display-card--active":""} ${X?"current-display-card--offline":""}`;const T=x.querySelector(".current-display-card__label");T&&(T.textContent=X?"Sensor Offline":"Live Current");const M=x.querySelector(".current-display-card__value");M&&(M.textContent=X?"--":N.amp)}p.classList.toggle("device-block--on",he)}}))}async function Oe(p,y){var k;if(!p)return;const m=P(p.dataset.group,p.dataset.key);(k=p.closest(".device-block"))==null||k.classList.toggle("device-block--push",y),y?t.ui.pushHeld.add(m):t.ui.pushHeld.delete(m);try{await J(H(n,m),y?"1":"0")}catch(N){t.error=N.message,g()}}async function Ye(p){var m;if(!c)return;const y=c;(p==null?void 0:p.pointerId)!=null&&((m=y.hasPointerCapture)!=null&&m.call(y,p.pointerId))&&y.releasePointerCapture(p.pointerId),c=null,await Oe(y,!1)}function be(){const p=o==null?void 0:o.querySelector("#new-room-name");p&&(t.ui.draft.newRoomName=p.value);const y=o==null?void 0:o.querySelector("#add-device-key");y&&(t.ui.draft.addDeviceKey=y.value);const m=o==null?void 0:o.querySelector('input[name="add-device-control"]:checked');m&&(t.ui.draft.addDeviceControlMode=m.value)}function D(p,y=3500){t.ui.toast=p,g(),clearTimeout(t.ui.toastTimer),t.ui.toastTimer=setTimeout(()=>{t.ui.toast=null,g()},y)}function un(){t.layoutSync="saving",clearTimeout(t.layoutSyncTimer),t.layoutSyncTimer=setTimeout(()=>{t.layoutSync==="saving"&&g()},50)}function we(){t.layoutSync="saved",t.ui.lastSyncAt=Date.now(),g(),clearTimeout(t.layoutSyncTimer),t.layoutSyncTimer=setTimeout(()=>{t.layoutSync=null,g()},2e3)}Xh(p=>{l=Date.now()+900,un(),Ma(n,p,{onOk:()=>we(),onErr:()=>{t.layoutSync="error",D("Firebase could not save rooms. Add HOME_CONSOLE_LAYOUT to database rules."),g()}})}),(async()=>{try{await Pa(n),t.layout=zi(t.layout),Qe(t.layout),g()}catch(p){D(`Channel sync: ${p.message}`)}})(),uf(n,p=>{Date.now()<l||(t.layout=zi(p),t.layoutReady=!0,g())},()=>{t.layoutSync="error",D("Cannot load room layout from Firebase. Using local backup."),g()});const Nt=()=>{console.log("Reconnected"),t.networkOnline=!0,D("Connection Restored"),g()},Ot=()=>{console.log("Disconnected"),t.networkOnline=!1,D("Connection Lost"),g()};t.ui.networkAbort=new AbortController;const{signal:dt}=t.ui.networkAbort;window.addEventListener("online",Nt,{signal:dt}),window.addEventListener("offline",Ot,{signal:dt});const hn=H(n,".info/connected"),Ps=Ui(hn,p=>{p.val()===!0?(console.log("Connected"),Ie.size>=gi().length&&(t.connected=!0)):(console.log("Firebase unavailable"),t.connected=!1),se()});g();const Ie=new Set;for(const p of gi())Ui(H(n,p),y=>{const m=y.val()||{};for(const[k,N]of Object.entries(m))t.values[P(p,k)]=N;Ie.add(p),Ie.size>=gi().length&&(t.connected=!0),se()},y=>{t.error=y.message,se()});let fn=0;e.addEventListener("pointerdown",async p=>{const y=p.target.closest("[data-action='push-hold']");if(y){if(!t.networkOnline||!t.connected){D("Action disabled: System Offline");return}fn=Date.now(),tp(),Ft(null,"push"),p.preventDefault(),c=y,y.setPointerCapture(p.pointerId),await Oe(y,!0)}}),e.addEventListener("pointerup",p=>{Lo(),Ye(p)}),e.addEventListener("pointercancel",p=>{Lo(),Ye(p)}),e.addEventListener("keydown",p=>{if(p.key==="Enter"&&t.ui.modal==="security-passcode"){p.preventDefault();const y=o==null?void 0:o.querySelector("[data-action='verify-passcode']");y==null||y.click()}}),e.addEventListener("input",p=>{var m;const y=(m=p.target.dataset)==null?void 0:m.draft;if(y&&t.ui.draft&&(t.ui.draft[y]=p.target.value),p.target.matches("#add-device-key")&&t.ui.modal==="add-device"){t.ui.draft.addDeviceKey=p.target.value,g();return}if(p.target.matches("#dev-su-passcode")){t.ui.passcodeDraft=p.target.value;return}if(p.target.matches("[data-action='minute-range']")&&t.ui.timeModal){if(t.ui.timeModal.time.minute=parseInt(p.target.value,10),t.ui.timeModal.picking="minute",t.ui.modal==="timer-control"){const k=Lt(t.ui.timeModal.time);t.ui.timerModal.activeTab==="on"?t.ui.timerModal.onTime=k:t.ui.timerModal.offTime=k,t.ui.timeModal.hasTime=!0}U()}}),e.addEventListener("change",p=>{const y=p.target;if(y.matches("[data-action='change-sound-track']")){const m=y.dataset.soundType,k=parseInt(y.value,10),N=De();m==="general"?N.selectedSound=k:m==="push"?N.pushSound=k:m==="toggle"&&(N.toggleSound=k),yn(N),Ft(k),g()}}),e.addEventListener("click",async p=>{var $,ue,_e,he;const y=p.target.closest("[data-action]");if(!y)return;const m=y.dataset.action;if(p.target.closest('[data-action="push-hold"]'))return;if(new Set(["toggle","confirm-add-room","delete-room","confirm-delete-action","confirm-add-device","remove-device","edit-room-name","edit-label","save-time","clear-time","save-timer-control"]).has(m)&&(!t.networkOnline||!t.connected)){D("Action disabled: System Offline");return}const K=Date.now()-fn<500;if(m==="toggle"?Ft(null,"toggle"):m==="preview-selected-sound"||m==="go-settings-sounds"||m==="go-settings"||K||Ft(null,"general"),De().vibration&&m!=="toggle"&&!K&&Ti(40),m==="backdrop-close"){if(p.target!==y)return;fe(t),g();return}if(m==="toggle-menu"){t.ui.menuOpen=!t.ui.menuOpen,g();return}if(m==="close-menu"){t.ui.menuOpen=!1,g();return}if(m==="go-overview"||m==="nav-dashboard"){u("overview");return}if(m==="nav-spaces"){u("spaces");return}if(m==="go-spaces"){h();return}if(m==="nav-settings"||m==="go-settings"){u("settings");return}if(m==="go-developer"){t.ui.passcodeVisible=!1,t.ui.modal="security-passcode",t.ui.securityTarget={actionType:"go-developer"},t.ui.draft={securityPasscode:""},g();return}if(m==="go-settings-sounds"){u("settings-sounds");return}if(m==="toggle-sound-master"){const f=De();f.enabled=!f.enabled,yn(f),g();return}if(m==="preview-selected-sound"){const f=y.dataset.soundType,x=De();let T=1;f==="general"?T=x.selectedSound:f==="push"?T=x.pushSound:f==="toggle"&&(T=x.toggleSound),Ft(T);return}if(m==="save-dev-config"){va(Wa()),Rs();try{await ff(n,t.layout)}catch(f){t.error=f.message,D(`Settings saved; prune failed: ${f.message}`),g();return}location.reload();return}if(m==="reset-dev-config"){confirm("Reset all developer settings to defaults?")&&(ba(),location.reload());return}if(m==="open-room"){u("room",y.dataset.roomType,y.dataset.roomId),Zf(n,t.layout,t.ui.roomType,t.ui.roomId,t.values),t.ui.roomType==="motor"&&ep(n,t.layout,t.ui.roomType,t.ui.roomId,t.values);return}if(m==="open-add-room"){be(),t.ui.modal="add-room",t.ui.addRoomType=y.dataset.roomType,t.ui.draft={newRoomName:""},g();return}if(m==="confirm-add-room"){p.preventDefault(),be();const f=(($=t.ui.draft.newRoomName)==null?void 0:$.trim())||"New Room",{room:x,error:T}=of(t.layout,t.ui.addRoomType,f);if(T){D(T);return}fe(t),u("room",t.ui.addRoomType,x.id),D(`Room "${x.name}" saved permanently`);return}if(m==="delete-room"){t.ui.modal="security-passcode",t.ui.securityTarget={actionType:"delete-room",roomId:y.dataset.roomId,roomType:t.ui.roomType},t.ui.draft={securityPasscode:""},g();return}if(m==="confirm-delete-action"){const f=t.ui.deleteTarget;if(f)if(f.type==="room"){const{error:x}=rf(t.layout,f.roomType,f.roomId);if(x){D(x);return}u("overview"),D("Room deleted")}else f.type==="device"&&(df(t.layout,f.roomType,f.roomId,f.deviceKey),D("Device deleted"));fe(t),g();return}if(m==="verify-passcode"){const f=(((ue=t.ui.draft)==null?void 0:ue.securityPasscode)??"").trim(),x=t.ui.securityTarget;f===za()?x&&(x.actionType==="delete-room"?(t.ui.modal="confirm-delete",t.ui.deleteTarget={type:"room",roomId:x.roomId,roomType:x.roomType},g()):x.actionType==="delete-switch"?(t.ui.modal="confirm-delete",t.ui.deleteTarget={type:"device",deviceKey:x.deviceKey,roomId:x.roomId,roomType:x.roomType},g()):x.actionType==="go-developer"&&(t.ui.modal="confirm-developer",g())):(D("❌ Unauthorized command"),fe(t),g());return}if(m==="toggle-passcode-visibility"){t.ui.passcodeVisible=!t.ui.passcodeVisible,g();return}if(m==="update-su-passcode"){const f=String(t.ui.passcodeDraft??"").trim();if(!f||!/^\d+$/.test(f)){D("Passcode must be numeric");return}t.ui.passcodeDraft=f,t.ui.modal="confirm-passcode",g();return}if(m==="confirm-update-passcode-action"){const f=String(t.ui.passcodeDraft??"").trim();if(!f||!/^\d+$/.test(f)){D("Passcode must be numeric"),fe(t),g();return}Bf(f),fe(t),t.ui.passcodeDraft="",t.ui.passcodeVisible=!1,D("Super user passcode updated"),g();return}if(m==="confirm-developer-action"){fe(t),t.devDraft=As(),u("developer");return}if(m==="open-add-device"){be();const f=Da(t.layout,t.ui.roomType);t.ui.modal="add-device",t.ui.roomId=y.dataset.roomId,t.ui.draft={addDeviceKey:((_e=f[0])==null?void 0:_e.key)??"",addDeviceControlMode:(Ra(t.ui.roomType),"toggle")},g();return}if(m==="confirm-add-device"){p.preventDefault(),be();const f=t.ui.draft.addDeviceKey,x=t.ui.draft.addDeviceControlMode??"toggle";f&&cf(t.layout,t.ui.roomType,t.ui.roomId,f,x)&&(x==="push"&&qa(n,f,t.values).catch(T=>{console.error(T),t.error=T.message,g()}),t.ui.roomType==="motor"&&Ka(n,f,t.values).catch(T=>{console.error(T),t.error=T.message,g()})),fe(t),g();return}if(m==="close-modal"){fe(t),g();return}if(m==="edit-room-name"){a=!0;const f=Ne(t.layout,t.ui.roomType,t.ui.roomId),x=prompt("Room name",(f==null?void 0:f.name)??"");a=!1,x!=null&&af(t.layout,t.ui.roomType,t.ui.roomId,x),g();return}if(m==="edit-label"){p.stopPropagation(),a=!0;const f=y.dataset.key,x=Ne(t.layout,t.ui.roomType,t.ui.roomId),T=x==null?void 0:x.devices.find(j=>j.firebaseKey===f),M=t.ui.roomType==="switch"?"Switch display name":t.ui.roomType==="motor"?"Motor display name":"Alarm display name",G=prompt(M,(T==null?void 0:T.label)??f);a=!1,G!=null&&lf(t.layout,t.ui.roomType,t.ui.roomId,f,G),g();return}if(m==="remove-device"){t.ui.roomType==="switch"?(t.ui.modal="security-passcode",t.ui.securityTarget={actionType:"delete-switch",deviceKey:y.dataset.key,roomId:t.ui.roomId,roomType:t.ui.roomType},t.ui.draft={securityPasscode:""},g()):(t.ui.modal="confirm-delete",t.ui.deleteTarget={type:"device",deviceKey:y.dataset.key,roomId:t.ui.roomId,roomType:t.ui.roomType},g());return}if(m==="toggle"){const f=y.dataset.group===z().motors.root,x=f?`${y.dataset.group}/${y.dataset.key}/STATE`:P(y.dataset.group,y.dataset.key);try{const T=f?(he=t.values[`${y.dataset.group}/${y.dataset.key}`])==null?void 0:he.STATE:t.values[x],M=f?!ce(T):vf(T),G=f?M===!0:ce(M);Ti(G?[60,40,80]:40),await J(H(n,x),M)}catch(T){t.error=T.message,g()}return}if(m==="open-timer-control"){const f=y.dataset.key,x=y.dataset.label,T=yt(f),M=(T==null?void 0:T.kind)==="motor";let G="",j="";if(M){const F=Ae(f,t.values);G=F.onTime!==void 0&&F.onTime!==null?F.onTime:"",j=F.offTime!==void 0&&F.offTime!==null?F.offTime:""}else{const F=St(f,t.values);G=F.onTime!==void 0&&F.onTime!==null?F.onTime:"",j=F.offTime!==void 0&&F.offTime!==null?F.offTime:""}t.ui.modal="timer-control",t.ui.timerModal={firebaseKey:f,label:x,activeTab:"on",onTime:G,offTime:j},t.ui.timeModal={firebaseKey:f,kind:"timer-on",label:x,time:q(t.ui.timerModal.onTime),hasTime:!!t.ui.timerModal.onTime,picking:"hour"},g();return}if(m==="switch-timer-tab"){const f=y.dataset.tab;t.ui.timerModal.activeTab=f;const x=f==="on"?t.ui.timerModal.onTime:t.ui.timerModal.offTime;t.ui.timeModal.kind=f==="on"?"timer-on":"timer-off",t.ui.timeModal.time=q(x),t.ui.timeModal.hasTime=!!x,t.ui.timeModal.picking="hour",g();return}if(m==="clear-active-timer"){t.ui.timerModal.activeTab==="on"?t.ui.timerModal.onTime="":t.ui.timerModal.offTime="",t.ui.timeModal.time=q(""),t.ui.timeModal.hasTime=!1,g();return}if(m==="save-timer-control"){const f=y.dataset.key,x=t.ui.timerModal.onTime??"",T=t.ui.timerModal.offTime??"",M=yt(f);if((M==null?void 0:M.kind)==="motor"){const F=`${z().motors.root}/${f}/TIMER`;try{await J(H(n,F),{ON_TIME:x,OFF_TIME:T})}catch(ye){t.error=ye.message}}else{const j=z().switches.root,F=Ve(f);try{await J(H(n,P(j,F.on)),x),await J(H(n,P(j,F.off)),T)}catch(ye){t.error=ye.message}}fe(t),g();return}if(m==="open-time"){const f=qe(y.dataset.key),x=f?t.values[f]:"";t.ui.modal="time",t.ui.timeModal={firebaseKey:y.dataset.key,kind:y.dataset.kind,label:y.dataset.label,time:q(x),hasTime:!!x,picking:"hour"},g();return}if(m==="pick-clock-val"){const f=parseInt(y.dataset.val,10);if(t.ui.timeModal.picking==="minute"?t.ui.timeModal.time.minute=f:t.ui.timeModal.time.hour12=f===0?12:f,t.ui.modal==="timer-control"){const x=Lt(t.ui.timeModal.time);t.ui.timerModal.activeTab==="on"?t.ui.timerModal.onTime=x:t.ui.timerModal.offTime=x}U();return}if(m==="pick-mode"){t.ui.timeModal.picking=y.dataset.mode,g();return}if(m==="set-ampm"){if(t.ui.timeModal.time.am=y.dataset.am==="1",t.ui.modal==="timer-control"){const f=Lt(t.ui.timeModal.time);t.ui.timerModal.activeTab==="on"?t.ui.timerModal.onTime=f:t.ui.timerModal.offTime=f}U();return}if(m==="save-time"){const f=t.ui.timeModal,x=qe(f.firebaseKey);if(x)try{await J(H(n,x),Lt(f.time))}catch(T){t.error=T.message}fe(t),g();return}if(m==="clear-time"){const f=t.ui.timeModal,x=qe(f.firebaseKey);if(x)try{await J(H(n,x),"")}catch(T){t.error=T.message}fe(t),g();return}if(m==="toggle-theme"){const f=y.dataset.theme;t.ui.theme=f,localStorage.setItem("nexsys-theme",f),f==="light"?document.body.classList.add("theme-light"):document.body.classList.remove("theme-light"),D(`Switched to ${f==="light"?"Clean Light Theme":"Dark Glassmorphism Theme"}`),g();return}if(m==="open-active-devices-sheet"){t.ui.activeDevicesSheetOpen=!0,g();return}if(m==="close-active-devices-sheet"){t.ui.activeDevicesSheetOpen=!1,g();return}if(m==="open-active-timers-sheet"){const f=Wn(t.values,t.layout);f.length===1?(t.ui.filterActiveTimers=!0,u("room",f[0].roomType,f[0].roomId)):(t.ui.activeTimersSheetOpen=!0,t.ui.activeTimerIndex=0,g());return}if(m==="close-active-timers-sheet"){t.ui.activeTimersSheetOpen=!1,g();return}if(m==="toggle-sheet-category"){const f=y.dataset.category;t.ui.expandedCategories||(t.ui.expandedCategories={pumps:!0,switches:!0,alarms:!0}),t.ui.expandedCategories[f]=!t.ui.expandedCategories[f],g();return}if(m==="go-to-device-room"||m==="go-to-timer-room"){t.ui.filterActiveTimers=m==="go-to-timer-room",t.ui.activeDevicesSheetOpen=!1,t.ui.activeTimersSheetOpen=!1,u("room",y.dataset.roomType,y.dataset.roomId);return}if(m==="clear-room-filter"){t.ui.filterActiveTimers=!1,g();return}if(m==="stop-timer-quick"){const f=y.dataset.key;if(y.dataset.type==="motor"){const G=`${z().motors.root}/${f}/TIMER`;try{await J(H(n,G),{ON_TIME:"",OFF_TIME:""}),D(`Timer cleared for ${f}`)}catch(j){t.error=j.message}}else{const M=z().switches.root,G=Ve(f);try{await J(H(n,P(M,G.on)),""),await J(H(n,P(M,G.off)),""),D(`Timer cleared for ${f}`)}catch(j){t.error=j.message}}const T=vt();T[f]&&(delete T[f],vi(T)),g();return}if(m==="toggle-settings-accordion"){const f=y.dataset.category;t.ui.expandedSettingsCategories||(t.ui.expandedSettingsCategories={general:!0,developer:!1}),t.ui.expandedSettingsCategories[f]=!t.ui.expandedSettingsCategories[f],g();return}if(m==="toggle-notification-sound"){const f=De();f.notificationSound=!f.notificationSound,yn(f),g();return}if(m==="toggle-vibration"){const f=De();f.vibration=!f.vibration,yn(f),g();return}if(m==="toggle-device-inline-controls"){const f=y.dataset.key;t.ui.expandedActiveDevices||(t.ui.expandedActiveDevices=new Set),t.ui.expandedActiveDevices.has(f)?t.ui.expandedActiveDevices.delete(f):t.ui.expandedActiveDevices.add(f),g();return}if(m==="pause-timer-quick"){const f=y.dataset.key,x=y.dataset.type;let T="",M="";if(x==="motor"){const j=Ae(f,t.values);T=j.onTime||"",M=j.offTime||"";const ye=`${z().motors.root}/${f}/TIMER`;try{await J(H(n,ye),{ON_TIME:"",OFF_TIME:""})}catch(Xe){t.error=Xe.message}}else{const j=St(f,t.values);T=j.onTime||"",M=j.offTime||"";const F=z().switches.root,ye=Ve(f);try{await J(H(n,P(F,ye.on)),""),await J(H(n,P(F,ye.off)),"")}catch(Xe){t.error=Xe.message}}const G=vt();G[f]={onTime:T,offTime:M},vi(G),D(`Timer paused for ${f}`),g();return}if(m==="resume-timer-quick"){const f=y.dataset.key,x=y.dataset.type,T=vt(),M=T[f];if(M){const G=M.onTime||"",j=M.offTime||"";if(x==="motor"){const ye=`${z().motors.root}/${f}/TIMER`;try{await J(H(n,ye),{ON_TIME:G,OFF_TIME:j})}catch(Xe){t.error=Xe.message}}else{const F=z().switches.root,ye=Ve(f);try{await J(H(n,P(F,ye.on)),G),await J(H(n,P(F,ye.off)),j)}catch(Xe){t.error=Xe.message}}delete T[f],vi(T),D(`Timer resumed for ${f}`)}g();return}});const ii=setInterval(()=>{t.ui.activeTimersSheetOpen&&g()},1e4);return setTimeout(()=>{const p=document.querySelector(".splash-screen");p&&p.classList.add("splash-screen--fade-out")},2600),setTimeout(()=>{i=!1;const p=document.querySelector(".splash-screen");p&&p.remove()},3e3),function(){t.ui.networkAbort.abort(),Ps(),clearInterval(ii),document.removeEventListener("backbutton",_),window.removeEventListener("popstate",b)}}function sp(){var e,t;if(!localStorage.getItem("nexsys-defaults-initialized-v3")){const i={enabled:!0,selectedSound:14,pushSound:1,toggleSound:12,notificationSound:!0,vibration:!1};localStorage.setItem("lumina-sound-settings",JSON.stringify(i)),localStorage.setItem("nexsys-theme","dark"),localStorage.setItem("nexsys-defaults-initialized-v3","true")}const n=document.getElementById("app");if(!wa()){n.innerHTML=xf()+'<div id="dev-mount"></div>';const i=document.getElementById("dev-mount"),s={ui:{view:"developer"},devDraft:As()};i.innerHTML=Ua(s),(e=i.querySelector('[data-action="save-dev-config"]'))==null||e.addEventListener("click",()=>{va(Wa()),location.reload()}),(t=i.querySelector('[data-action="reset-dev-config"]'))==null||t.addEventListener("click",()=>{confirm("Reset to defaults?")&&(ba(),location.reload())});return}ip(Hh(Yo(Is())))}sp();
