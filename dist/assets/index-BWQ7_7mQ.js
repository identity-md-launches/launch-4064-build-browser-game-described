(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var U_={exports:{}},uh={},F_={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hl=Symbol.for("react.element"),rM=Symbol.for("react.portal"),sM=Symbol.for("react.fragment"),oM=Symbol.for("react.strict_mode"),aM=Symbol.for("react.profiler"),lM=Symbol.for("react.provider"),uM=Symbol.for("react.context"),cM=Symbol.for("react.forward_ref"),hM=Symbol.for("react.suspense"),fM=Symbol.for("react.memo"),dM=Symbol.for("react.lazy"),z0=Symbol.iterator;function pM(n){return n===null||typeof n!="object"?null:(n=z0&&n[z0]||n["@@iterator"],typeof n=="function"?n:null)}var O_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},k_=Object.assign,z_={};function da(n,e,t){this.props=n,this.context=e,this.refs=z_,this.updater=t||O_}da.prototype.isReactComponent={};da.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};da.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function B_(){}B_.prototype=da.prototype;function Jp(n,e,t){this.props=n,this.context=e,this.refs=z_,this.updater=t||O_}var Qp=Jp.prototype=new B_;Qp.constructor=Jp;k_(Qp,da.prototype);Qp.isPureReactComponent=!0;var B0=Array.isArray,G_=Object.prototype.hasOwnProperty,jp={current:null},H_={key:!0,ref:!0,__self:!0,__source:!0};function V_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)G_.call(e,i)&&!H_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Hl,type:n,key:s,ref:o,props:r,_owner:jp.current}}function mM(n,e){return{$$typeof:Hl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function em(n){return typeof n=="object"&&n!==null&&n.$$typeof===Hl}function gM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var G0=/\/+/g;function Oh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?gM(""+n.key):e.toString(36)}function ec(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Hl:case rM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Oh(o,0):i,B0(r)?(t="",n!=null&&(t=n.replace(G0,"$&/")+"/"),ec(r,e,t,"",function(u){return u})):r!=null&&(em(r)&&(r=mM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(G0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",B0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Oh(s,a);o+=ec(s,e,t,l,r)}else if(l=pM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Oh(s,a++),o+=ec(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Jl(n,e,t){if(n==null)return n;var i=[],r=0;return ec(n,i,"","",function(s){return e.call(t,s,r++)}),i}function vM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Xn={current:null},tc={transition:null},_M={ReactCurrentDispatcher:Xn,ReactCurrentBatchConfig:tc,ReactCurrentOwner:jp};function W_(){throw Error("act(...) is not supported in production builds of React.")}vt.Children={map:Jl,forEach:function(n,e,t){Jl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Jl(n,function(){e++}),e},toArray:function(n){return Jl(n,function(e){return e})||[]},only:function(n){if(!em(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};vt.Component=da;vt.Fragment=sM;vt.Profiler=aM;vt.PureComponent=Jp;vt.StrictMode=oM;vt.Suspense=hM;vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_M;vt.act=W_;vt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=k_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=jp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)G_.call(e,l)&&!H_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Hl,type:n.type,key:r,ref:s,props:i,_owner:o}};vt.createContext=function(n){return n={$$typeof:uM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:lM,_context:n},n.Consumer=n};vt.createElement=V_;vt.createFactory=function(n){var e=V_.bind(null,n);return e.type=n,e};vt.createRef=function(){return{current:null}};vt.forwardRef=function(n){return{$$typeof:cM,render:n}};vt.isValidElement=em;vt.lazy=function(n){return{$$typeof:dM,_payload:{_status:-1,_result:n},_init:vM}};vt.memo=function(n,e){return{$$typeof:fM,type:n,compare:e===void 0?null:e}};vt.startTransition=function(n){var e=tc.transition;tc.transition={};try{n()}finally{tc.transition=e}};vt.unstable_act=W_;vt.useCallback=function(n,e){return Xn.current.useCallback(n,e)};vt.useContext=function(n){return Xn.current.useContext(n)};vt.useDebugValue=function(){};vt.useDeferredValue=function(n){return Xn.current.useDeferredValue(n)};vt.useEffect=function(n,e){return Xn.current.useEffect(n,e)};vt.useId=function(){return Xn.current.useId()};vt.useImperativeHandle=function(n,e,t){return Xn.current.useImperativeHandle(n,e,t)};vt.useInsertionEffect=function(n,e){return Xn.current.useInsertionEffect(n,e)};vt.useLayoutEffect=function(n,e){return Xn.current.useLayoutEffect(n,e)};vt.useMemo=function(n,e){return Xn.current.useMemo(n,e)};vt.useReducer=function(n,e,t){return Xn.current.useReducer(n,e,t)};vt.useRef=function(n){return Xn.current.useRef(n)};vt.useState=function(n){return Xn.current.useState(n)};vt.useSyncExternalStore=function(n,e,t){return Xn.current.useSyncExternalStore(n,e,t)};vt.useTransition=function(){return Xn.current.useTransition()};vt.version="18.3.1";F_.exports=vt;var Qa=F_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xM=Qa,yM=Symbol.for("react.element"),MM=Symbol.for("react.fragment"),SM=Object.prototype.hasOwnProperty,wM=xM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,EM={key:!0,ref:!0,__self:!0,__source:!0};function X_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)SM.call(e,i)&&!EM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:yM,type:n,key:s,ref:o,props:r,_owner:wM.current}}uh.Fragment=MM;uh.jsx=X_;uh.jsxs=X_;U_.exports=uh;var Y_=U_.exports;const nc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},TM="arcade-sdk",AM="arcade-host",q_=2,td=/^[a-z][a-z0-9-]{1,23}$/,$_=4096;let ic={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:nc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},H0=!1,nd=new Set,id="",rd=null,ja=!1,sd=null,Ga=!1,rc="",Ha=null;function Cs(n){window.parent!==window&&window.parent.postMessage({ns:TM,v:q_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==AM||e.v!==q_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(nd=new Set(e.owned.filter(t=>typeof t=="string"&&td.test(t))),typeof e.saved=="string"&&e.saved.length<=$_&&(id=e.saved),Ga=e.store===!0,rc=typeof e.coin=="string"&&td.test(e.coin)?e.coin:"",Ha==null||Ha(),Ha=null):e.type==="continue"&&ja&&rd?(ja=!1,rd()):e.type==="pause"&&sd&&sd())});function bM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Ha=()=>{window.clearTimeout(t),e()},Cs({type:"hello"})})}const An={ready(){H0||(H0=!0,Cs({type:"ready"}))},gameplayStart(){ja=!1,Cs({type:"gameplayStart"})},gameOver(n,e){ja=!e,Cs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){ic=n},owns(n){return nd.has(n)},setOwnedForPreview(n){nd=new Set(n.filter(e=>td.test(e)))},onContinue(n){rd=n},onPause(n){sd=n},hasStore(){return Ga},hasContinue(){return Ga&&rc!==""},openStore(){Ga&&Cs({type:"store"})},offerContinue(){Ga&&rc&&ja&&Cs({type:"store",item:rc})},loadSaved(){return id},save(n){n.length>$_||(id=n,Cs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...ic,stats:{...ic.stats},camera:[...ic.camera]}),writable:!1,configurable:!1});var K_={exports:{}},mi={},Z_={exports:{}},J_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(q,H){var K=q.length;q.push(H);e:for(;0<K;){var $=K-1>>>1,we=q[$];if(0<r(we,H))q[$]=H,q[K]=we,K=$;else break e}}function t(q){return q.length===0?null:q[0]}function i(q){if(q.length===0)return null;var H=q[0],K=q.pop();if(K!==H){q[0]=K;e:for(var $=0,we=q.length,He=we>>>1;$<He;){var Z=2*($+1)-1,Se=q[Z],ve=Z+1,be=q[ve];if(0>r(Se,K))ve<we&&0>r(be,Se)?(q[$]=be,q[ve]=K,$=ve):(q[$]=Se,q[Z]=K,$=Z);else if(ve<we&&0>r(be,K))q[$]=be,q[ve]=K,$=ve;else break e}}return H}function r(q,H){var K=q.sortIndex-H.sortIndex;return K!==0?K:q.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,f=null,h=3,d=!1,g=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(q){for(var H=t(u);H!==null;){if(H.callback===null)i(u);else if(H.startTime<=q)i(u),H.sortIndex=H.expirationTime,e(l,H);else break;H=t(u)}}function M(q){if(x=!1,_(q),!g)if(t(l)!==null)g=!0,j(T);else{var H=t(u);H!==null&&B(M,H.startTime-q)}}function T(q,H){g=!1,x&&(x=!1,p(S),S=-1),d=!0;var K=h;try{for(_(H),f=t(l);f!==null&&(!(f.expirationTime>H)||q&&!I());){var $=f.callback;if(typeof $=="function"){f.callback=null,h=f.priorityLevel;var we=$(f.expirationTime<=H);H=n.unstable_now(),typeof we=="function"?f.callback=we:f===t(l)&&i(l),_(H)}else i(l);f=t(l)}if(f!==null)var He=!0;else{var Z=t(u);Z!==null&&B(M,Z.startTime-H),He=!1}return He}finally{f=null,h=K,d=!1}}var w=!1,y=null,S=-1,P=5,C=-1;function I(){return!(n.unstable_now()-C<P)}function N(){if(y!==null){var q=n.unstable_now();C=q;var H=!0;try{H=y(!0,q)}finally{H?W():(w=!1,y=null)}}else w=!1}var W;if(typeof m=="function")W=function(){m(N)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,z=L.port2;L.port1.onmessage=N,W=function(){z.postMessage(null)}}else W=function(){v(N,0)};function j(q){y=q,w||(w=!0,W())}function B(q,H){S=v(function(){q(n.unstable_now())},H)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(q){q.callback=null},n.unstable_continueExecution=function(){g||d||(g=!0,j(T))},n.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<q?Math.floor(1e3/q):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(q){switch(h){case 1:case 2:case 3:var H=3;break;default:H=h}var K=h;h=H;try{return q()}finally{h=K}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(q,H){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var K=h;h=q;try{return H()}finally{h=K}},n.unstable_scheduleCallback=function(q,H,K){var $=n.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?$+K:$):K=$,q){case 1:var we=-1;break;case 2:we=250;break;case 5:we=1073741823;break;case 4:we=1e4;break;default:we=5e3}return we=K+we,q={id:c++,callback:H,priorityLevel:q,startTime:K,expirationTime:we,sortIndex:-1},K>$?(q.sortIndex=K,e(u,q),t(l)===null&&q===t(u)&&(x?(p(S),S=-1):x=!0,B(M,K-$))):(q.sortIndex=we,e(l,q),g||d||(g=!0,j(T))),q},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(q){var H=h;return function(){var K=h;h=H;try{return q.apply(this,arguments)}finally{h=K}}}})(J_);Z_.exports=J_;var CM=Z_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var RM=Qa,fi=CM;function De(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Q_=new Set,fl={};function Zs(n,e){Jo(n,e),Jo(n+"Capture",e)}function Jo(n,e){for(fl[n]=e,n=0;n<e.length;n++)Q_.add(e[n])}var Ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),od=Object.prototype.hasOwnProperty,PM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,V0={},W0={};function LM(n){return od.call(W0,n)?!0:od.call(V0,n)?!1:PM.test(n)?W0[n]=!0:(V0[n]=!0,!1)}function IM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function NM(n,e,t,i){if(e===null||typeof e>"u"||IM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Yn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Mn[n]=new Yn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Mn[e]=new Yn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Mn[n]=new Yn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Mn[n]=new Yn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Mn[n]=new Yn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Mn[n]=new Yn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Mn[n]=new Yn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Mn[n]=new Yn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Mn[n]=new Yn(n,5,!1,n.toLowerCase(),null,!1,!1)});var tm=/[\-:]([a-z])/g;function nm(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(tm,nm);Mn[e]=new Yn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(tm,nm);Mn[e]=new Yn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(tm,nm);Mn[e]=new Yn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Mn[n]=new Yn(n,1,!1,n.toLowerCase(),null,!1,!1)});Mn.xlinkHref=new Yn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Mn[n]=new Yn(n,1,!1,n.toLowerCase(),null,!0,!0)});function im(n,e,t,i){var r=Mn.hasOwnProperty(e)?Mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(NM(e,t,r,i)&&(t=null),i||r===null?LM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Lr=RM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ql=Symbol.for("react.element"),Po=Symbol.for("react.portal"),Lo=Symbol.for("react.fragment"),rm=Symbol.for("react.strict_mode"),ad=Symbol.for("react.profiler"),j_=Symbol.for("react.provider"),ex=Symbol.for("react.context"),sm=Symbol.for("react.forward_ref"),ld=Symbol.for("react.suspense"),ud=Symbol.for("react.suspense_list"),om=Symbol.for("react.memo"),Yr=Symbol.for("react.lazy"),tx=Symbol.for("react.offscreen"),X0=Symbol.iterator;function ya(n){return n===null||typeof n!="object"?null:(n=X0&&n[X0]||n["@@iterator"],typeof n=="function"?n:null)}var qt=Object.assign,kh;function Va(n){if(kh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);kh=e&&e[1]||""}return`
`+kh+n}var zh=!1;function Bh(n,e){if(!n||zh)return"";zh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{zh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Va(n):""}function DM(n){switch(n.tag){case 5:return Va(n.type);case 16:return Va("Lazy");case 13:return Va("Suspense");case 19:return Va("SuspenseList");case 0:case 2:case 15:return n=Bh(n.type,!1),n;case 11:return n=Bh(n.type.render,!1),n;case 1:return n=Bh(n.type,!0),n;default:return""}}function cd(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Lo:return"Fragment";case Po:return"Portal";case ad:return"Profiler";case rm:return"StrictMode";case ld:return"Suspense";case ud:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case ex:return(n.displayName||"Context")+".Consumer";case j_:return(n._context.displayName||"Context")+".Provider";case sm:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case om:return e=n.displayName||null,e!==null?e:cd(n.type)||"Memo";case Yr:e=n._payload,n=n._init;try{return cd(n(e))}catch{}}return null}function UM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return cd(e);case 8:return e===rm?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function hs(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function nx(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function FM(n){var e=nx(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function jl(n){n._valueTracker||(n._valueTracker=FM(n))}function ix(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=nx(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Tc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function hd(n,e){var t=e.checked;return qt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Y0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=hs(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function rx(n,e){e=e.checked,e!=null&&im(n,"checked",e,!1)}function fd(n,e){rx(n,e);var t=hs(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?dd(n,e.type,t):e.hasOwnProperty("defaultValue")&&dd(n,e.type,hs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function q0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function dd(n,e,t){(e!=="number"||Tc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Wa=Array.isArray;function Ho(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+hs(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function pd(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(De(91));return qt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function $0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(De(92));if(Wa(t)){if(1<t.length)throw Error(De(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:hs(t)}}function sx(n,e){var t=hs(e.value),i=hs(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function K0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function ox(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function md(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?ox(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var eu,ax=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(eu=eu||document.createElement("div"),eu.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=eu.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function dl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var el={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},OM=["Webkit","ms","Moz","O"];Object.keys(el).forEach(function(n){OM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),el[e]=el[n]})});function lx(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||el.hasOwnProperty(n)&&el[n]?(""+e).trim():e+"px"}function ux(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=lx(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var kM=qt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gd(n,e){if(e){if(kM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(De(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(De(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(De(61))}if(e.style!=null&&typeof e.style!="object")throw Error(De(62))}}function vd(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _d=null;function am(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var xd=null,Vo=null,Wo=null;function Z0(n){if(n=Xl(n)){if(typeof xd!="function")throw Error(De(280));var e=n.stateNode;e&&(e=ph(e),xd(n.stateNode,n.type,e))}}function cx(n){Vo?Wo?Wo.push(n):Wo=[n]:Vo=n}function hx(){if(Vo){var n=Vo,e=Wo;if(Wo=Vo=null,Z0(n),e)for(n=0;n<e.length;n++)Z0(e[n])}}function fx(n,e){return n(e)}function dx(){}var Gh=!1;function px(n,e,t){if(Gh)return n(e,t);Gh=!0;try{return fx(n,e,t)}finally{Gh=!1,(Vo!==null||Wo!==null)&&(dx(),hx())}}function pl(n,e){var t=n.stateNode;if(t===null)return null;var i=ph(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(De(231,e,typeof t));return t}var yd=!1;if(Ar)try{var Ma={};Object.defineProperty(Ma,"passive",{get:function(){yd=!0}}),window.addEventListener("test",Ma,Ma),window.removeEventListener("test",Ma,Ma)}catch{yd=!1}function zM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var tl=!1,Ac=null,bc=!1,Md=null,BM={onError:function(n){tl=!0,Ac=n}};function GM(n,e,t,i,r,s,o,a,l){tl=!1,Ac=null,zM.apply(BM,arguments)}function HM(n,e,t,i,r,s,o,a,l){if(GM.apply(this,arguments),tl){if(tl){var u=Ac;tl=!1,Ac=null}else throw Error(De(198));bc||(bc=!0,Md=u)}}function Js(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function mx(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function J0(n){if(Js(n)!==n)throw Error(De(188))}function VM(n){var e=n.alternate;if(!e){if(e=Js(n),e===null)throw Error(De(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return J0(r),n;if(s===i)return J0(r),e;s=s.sibling}throw Error(De(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(De(189))}}if(t.alternate!==i)throw Error(De(190))}if(t.tag!==3)throw Error(De(188));return t.stateNode.current===t?n:e}function gx(n){return n=VM(n),n!==null?vx(n):null}function vx(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=vx(n);if(e!==null)return e;n=n.sibling}return null}var _x=fi.unstable_scheduleCallback,Q0=fi.unstable_cancelCallback,WM=fi.unstable_shouldYield,XM=fi.unstable_requestPaint,Zt=fi.unstable_now,YM=fi.unstable_getCurrentPriorityLevel,lm=fi.unstable_ImmediatePriority,xx=fi.unstable_UserBlockingPriority,Cc=fi.unstable_NormalPriority,qM=fi.unstable_LowPriority,yx=fi.unstable_IdlePriority,ch=null,tr=null;function $M(n){if(tr&&typeof tr.onCommitFiberRoot=="function")try{tr.onCommitFiberRoot(ch,n,void 0,(n.current.flags&128)===128)}catch{}}var Gi=Math.clz32?Math.clz32:JM,KM=Math.log,ZM=Math.LN2;function JM(n){return n>>>=0,n===0?32:31-(KM(n)/ZM|0)|0}var tu=64,nu=4194304;function Xa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Rc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Xa(a):(s&=o,s!==0&&(i=Xa(s)))}else o=t&~r,o!==0?i=Xa(o):s!==0&&(i=Xa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Gi(e),r=1<<t,i|=n[t],e&=~r;return i}function QM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Gi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=QM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Sd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Mx(){var n=tu;return tu<<=1,!(tu&4194240)&&(tu=64),n}function Hh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Vl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Gi(e),n[e]=t}function eS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Gi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function um(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Gi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Ct=0;function Sx(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var wx,cm,Ex,Tx,Ax,wd=!1,iu=[],ns=null,is=null,rs=null,ml=new Map,gl=new Map,Kr=[],tS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function j0(n,e){switch(n){case"focusin":case"focusout":ns=null;break;case"dragenter":case"dragleave":is=null;break;case"mouseover":case"mouseout":rs=null;break;case"pointerover":case"pointerout":ml.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":gl.delete(e.pointerId)}}function Sa(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Xl(e),e!==null&&cm(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function nS(n,e,t,i,r){switch(e){case"focusin":return ns=Sa(ns,n,e,t,i,r),!0;case"dragenter":return is=Sa(is,n,e,t,i,r),!0;case"mouseover":return rs=Sa(rs,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ml.set(s,Sa(ml.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,gl.set(s,Sa(gl.get(s)||null,n,e,t,i,r)),!0}return!1}function bx(n){var e=Ns(n.target);if(e!==null){var t=Js(e);if(t!==null){if(e=t.tag,e===13){if(e=mx(t),e!==null){n.blockedOn=e,Ax(n.priority,function(){Ex(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function sc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Ed(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);_d=i,t.target.dispatchEvent(i),_d=null}else return e=Xl(t),e!==null&&cm(e),n.blockedOn=t,!1;e.shift()}return!0}function eg(n,e,t){sc(n)&&t.delete(e)}function iS(){wd=!1,ns!==null&&sc(ns)&&(ns=null),is!==null&&sc(is)&&(is=null),rs!==null&&sc(rs)&&(rs=null),ml.forEach(eg),gl.forEach(eg)}function wa(n,e){n.blockedOn===e&&(n.blockedOn=null,wd||(wd=!0,fi.unstable_scheduleCallback(fi.unstable_NormalPriority,iS)))}function vl(n){function e(r){return wa(r,n)}if(0<iu.length){wa(iu[0],n);for(var t=1;t<iu.length;t++){var i=iu[t];i.blockedOn===n&&(i.blockedOn=null)}}for(ns!==null&&wa(ns,n),is!==null&&wa(is,n),rs!==null&&wa(rs,n),ml.forEach(e),gl.forEach(e),t=0;t<Kr.length;t++)i=Kr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Kr.length&&(t=Kr[0],t.blockedOn===null);)bx(t),t.blockedOn===null&&Kr.shift()}var Xo=Lr.ReactCurrentBatchConfig,Pc=!0;function rS(n,e,t,i){var r=Ct,s=Xo.transition;Xo.transition=null;try{Ct=1,hm(n,e,t,i)}finally{Ct=r,Xo.transition=s}}function sS(n,e,t,i){var r=Ct,s=Xo.transition;Xo.transition=null;try{Ct=4,hm(n,e,t,i)}finally{Ct=r,Xo.transition=s}}function hm(n,e,t,i){if(Pc){var r=Ed(n,e,t,i);if(r===null)Qh(n,e,i,Lc,t),j0(n,i);else if(nS(r,n,e,t,i))i.stopPropagation();else if(j0(n,i),e&4&&-1<tS.indexOf(n)){for(;r!==null;){var s=Xl(r);if(s!==null&&wx(s),s=Ed(n,e,t,i),s===null&&Qh(n,e,i,Lc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Qh(n,e,i,null,t)}}var Lc=null;function Ed(n,e,t,i){if(Lc=null,n=am(i),n=Ns(n),n!==null)if(e=Js(n),e===null)n=null;else if(t=e.tag,t===13){if(n=mx(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Lc=n,null}function Cx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(YM()){case lm:return 1;case xx:return 4;case Cc:case qM:return 16;case yx:return 536870912;default:return 16}default:return 16}}var jr=null,fm=null,oc=null;function Rx(){if(oc)return oc;var n,e=fm,t=e.length,i,r="value"in jr?jr.value:jr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return oc=r.slice(n,1<i?1-i:void 0)}function ac(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function ru(){return!0}function tg(){return!1}function gi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ru:tg,this.isPropagationStopped=tg,this}return qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ru)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ru)},persist:function(){},isPersistent:ru}),e}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dm=gi(pa),Wl=qt({},pa,{view:0,detail:0}),oS=gi(Wl),Vh,Wh,Ea,hh=qt({},Wl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pm,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ea&&(Ea&&n.type==="mousemove"?(Vh=n.screenX-Ea.screenX,Wh=n.screenY-Ea.screenY):Wh=Vh=0,Ea=n),Vh)},movementY:function(n){return"movementY"in n?n.movementY:Wh}}),ng=gi(hh),aS=qt({},hh,{dataTransfer:0}),lS=gi(aS),uS=qt({},Wl,{relatedTarget:0}),Xh=gi(uS),cS=qt({},pa,{animationName:0,elapsedTime:0,pseudoElement:0}),hS=gi(cS),fS=qt({},pa,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),dS=gi(fS),pS=qt({},pa,{data:0}),ig=gi(pS),mS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _S(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=vS[n])?!!e[n]:!1}function pm(){return _S}var xS=qt({},Wl,{key:function(n){if(n.key){var e=mS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=ac(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?gS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pm,charCode:function(n){return n.type==="keypress"?ac(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ac(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),yS=gi(xS),MS=qt({},hh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rg=gi(MS),SS=qt({},Wl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pm}),wS=gi(SS),ES=qt({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),TS=gi(ES),AS=qt({},hh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),bS=gi(AS),CS=[9,13,27,32],mm=Ar&&"CompositionEvent"in window,nl=null;Ar&&"documentMode"in document&&(nl=document.documentMode);var RS=Ar&&"TextEvent"in window&&!nl,Px=Ar&&(!mm||nl&&8<nl&&11>=nl),sg=" ",og=!1;function Lx(n,e){switch(n){case"keyup":return CS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ix(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Io=!1;function PS(n,e){switch(n){case"compositionend":return Ix(e);case"keypress":return e.which!==32?null:(og=!0,sg);case"textInput":return n=e.data,n===sg&&og?null:n;default:return null}}function LS(n,e){if(Io)return n==="compositionend"||!mm&&Lx(n,e)?(n=Rx(),oc=fm=jr=null,Io=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Px&&e.locale!=="ko"?null:e.data;default:return null}}var IS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ag(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!IS[n.type]:e==="textarea"}function Nx(n,e,t,i){cx(i),e=Ic(e,"onChange"),0<e.length&&(t=new dm("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var il=null,_l=null;function NS(n){Wx(n,0)}function fh(n){var e=Uo(n);if(ix(e))return n}function DS(n,e){if(n==="change")return e}var Dx=!1;if(Ar){var Yh;if(Ar){var qh="oninput"in document;if(!qh){var lg=document.createElement("div");lg.setAttribute("oninput","return;"),qh=typeof lg.oninput=="function"}Yh=qh}else Yh=!1;Dx=Yh&&(!document.documentMode||9<document.documentMode)}function ug(){il&&(il.detachEvent("onpropertychange",Ux),_l=il=null)}function Ux(n){if(n.propertyName==="value"&&fh(_l)){var e=[];Nx(e,_l,n,am(n)),px(NS,e)}}function US(n,e,t){n==="focusin"?(ug(),il=e,_l=t,il.attachEvent("onpropertychange",Ux)):n==="focusout"&&ug()}function FS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return fh(_l)}function OS(n,e){if(n==="click")return fh(e)}function kS(n,e){if(n==="input"||n==="change")return fh(e)}function zS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Vi=typeof Object.is=="function"?Object.is:zS;function xl(n,e){if(Vi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!od.call(e,r)||!Vi(n[r],e[r]))return!1}return!0}function cg(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function hg(n,e){var t=cg(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=cg(t)}}function Fx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Fx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Ox(){for(var n=window,e=Tc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Tc(n.document)}return e}function gm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function BS(n){var e=Ox(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Fx(t.ownerDocument.documentElement,t)){if(i!==null&&gm(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=hg(t,s);var o=hg(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var GS=Ar&&"documentMode"in document&&11>=document.documentMode,No=null,Td=null,rl=null,Ad=!1;function fg(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ad||No==null||No!==Tc(i)||(i=No,"selectionStart"in i&&gm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),rl&&xl(rl,i)||(rl=i,i=Ic(Td,"onSelect"),0<i.length&&(e=new dm("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=No)))}function su(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Do={animationend:su("Animation","AnimationEnd"),animationiteration:su("Animation","AnimationIteration"),animationstart:su("Animation","AnimationStart"),transitionend:su("Transition","TransitionEnd")},$h={},kx={};Ar&&(kx=document.createElement("div").style,"AnimationEvent"in window||(delete Do.animationend.animation,delete Do.animationiteration.animation,delete Do.animationstart.animation),"TransitionEvent"in window||delete Do.transitionend.transition);function dh(n){if($h[n])return $h[n];if(!Do[n])return n;var e=Do[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in kx)return $h[n]=e[t];return n}var zx=dh("animationend"),Bx=dh("animationiteration"),Gx=dh("animationstart"),Hx=dh("transitionend"),Vx=new Map,dg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ps(n,e){Vx.set(n,e),Zs(e,[n])}for(var Kh=0;Kh<dg.length;Kh++){var Zh=dg[Kh],HS=Zh.toLowerCase(),VS=Zh[0].toUpperCase()+Zh.slice(1);ps(HS,"on"+VS)}ps(zx,"onAnimationEnd");ps(Bx,"onAnimationIteration");ps(Gx,"onAnimationStart");ps("dblclick","onDoubleClick");ps("focusin","onFocus");ps("focusout","onBlur");ps(Hx,"onTransitionEnd");Jo("onMouseEnter",["mouseout","mouseover"]);Jo("onMouseLeave",["mouseout","mouseover"]);Jo("onPointerEnter",["pointerout","pointerover"]);Jo("onPointerLeave",["pointerout","pointerover"]);Zs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Zs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Zs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Zs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Zs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Zs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ya="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ya));function pg(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,HM(i,e,void 0,n),n.currentTarget=null}function Wx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;pg(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;pg(r,a,u),s=l}}}if(bc)throw n=Md,bc=!1,Md=null,n}function Dt(n,e){var t=e[Ld];t===void 0&&(t=e[Ld]=new Set);var i=n+"__bubble";t.has(i)||(Xx(e,n,2,!1),t.add(i))}function Jh(n,e,t){var i=0;e&&(i|=4),Xx(t,n,i,e)}var ou="_reactListening"+Math.random().toString(36).slice(2);function yl(n){if(!n[ou]){n[ou]=!0,Q_.forEach(function(t){t!=="selectionchange"&&(WS.has(t)||Jh(t,!1,n),Jh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[ou]||(e[ou]=!0,Jh("selectionchange",!1,e))}}function Xx(n,e,t,i){switch(Cx(e)){case 1:var r=rS;break;case 4:r=sS;break;default:r=hm}t=r.bind(null,e,t,n),r=void 0,!yd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Qh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Ns(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}px(function(){var u=s,c=am(t),f=[];e:{var h=Vx.get(n);if(h!==void 0){var d=dm,g=n;switch(n){case"keypress":if(ac(t)===0)break e;case"keydown":case"keyup":d=yS;break;case"focusin":g="focus",d=Xh;break;case"focusout":g="blur",d=Xh;break;case"beforeblur":case"afterblur":d=Xh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=ng;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=lS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=wS;break;case zx:case Bx:case Gx:d=hS;break;case Hx:d=TS;break;case"scroll":d=oS;break;case"wheel":d=bS;break;case"copy":case"cut":case"paste":d=dS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=rg}var x=(e&4)!==0,v=!x&&n==="scroll",p=x?h!==null?h+"Capture":null:h;x=[];for(var m=u,_;m!==null;){_=m;var M=_.stateNode;if(_.tag===5&&M!==null&&(_=M,p!==null&&(M=pl(m,p),M!=null&&x.push(Ml(m,M,_)))),v)break;m=m.return}0<x.length&&(h=new d(h,g,null,t,c),f.push({event:h,listeners:x}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",h&&t!==_d&&(g=t.relatedTarget||t.fromElement)&&(Ns(g)||g[br]))break e;if((d||h)&&(h=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,d?(g=t.relatedTarget||t.toElement,d=u,g=g?Ns(g):null,g!==null&&(v=Js(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(d=null,g=u),d!==g)){if(x=ng,M="onMouseLeave",p="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(x=rg,M="onPointerLeave",p="onPointerEnter",m="pointer"),v=d==null?h:Uo(d),_=g==null?h:Uo(g),h=new x(M,m+"leave",d,t,c),h.target=v,h.relatedTarget=_,M=null,Ns(c)===u&&(x=new x(p,m+"enter",g,t,c),x.target=_,x.relatedTarget=v,M=x),v=M,d&&g)t:{for(x=d,p=g,m=0,_=x;_;_=no(_))m++;for(_=0,M=p;M;M=no(M))_++;for(;0<m-_;)x=no(x),m--;for(;0<_-m;)p=no(p),_--;for(;m--;){if(x===p||p!==null&&x===p.alternate)break t;x=no(x),p=no(p)}x=null}else x=null;d!==null&&mg(f,h,d,x,!1),g!==null&&v!==null&&mg(f,v,g,x,!0)}}e:{if(h=u?Uo(u):window,d=h.nodeName&&h.nodeName.toLowerCase(),d==="select"||d==="input"&&h.type==="file")var T=DS;else if(ag(h))if(Dx)T=kS;else{T=FS;var w=US}else(d=h.nodeName)&&d.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(T=OS);if(T&&(T=T(n,u))){Nx(f,T,t,c);break e}w&&w(n,h,u),n==="focusout"&&(w=h._wrapperState)&&w.controlled&&h.type==="number"&&dd(h,"number",h.value)}switch(w=u?Uo(u):window,n){case"focusin":(ag(w)||w.contentEditable==="true")&&(No=w,Td=u,rl=null);break;case"focusout":rl=Td=No=null;break;case"mousedown":Ad=!0;break;case"contextmenu":case"mouseup":case"dragend":Ad=!1,fg(f,t,c);break;case"selectionchange":if(GS)break;case"keydown":case"keyup":fg(f,t,c)}var y;if(mm)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Io?Lx(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(Px&&t.locale!=="ko"&&(Io||S!=="onCompositionStart"?S==="onCompositionEnd"&&Io&&(y=Rx()):(jr=c,fm="value"in jr?jr.value:jr.textContent,Io=!0)),w=Ic(u,S),0<w.length&&(S=new ig(S,n,null,t,c),f.push({event:S,listeners:w}),y?S.data=y:(y=Ix(t),y!==null&&(S.data=y)))),(y=RS?PS(n,t):LS(n,t))&&(u=Ic(u,"onBeforeInput"),0<u.length&&(c=new ig("onBeforeInput","beforeinput",null,t,c),f.push({event:c,listeners:u}),c.data=y))}Wx(f,e)})}function Ml(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Ic(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=pl(n,t),s!=null&&i.unshift(Ml(n,s,r)),s=pl(n,e),s!=null&&i.push(Ml(n,s,r))),n=n.return}return i}function no(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function mg(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=pl(t,s),l!=null&&o.unshift(Ml(t,l,a))):r||(l=pl(t,s),l!=null&&o.push(Ml(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var XS=/\r\n?/g,YS=/\u0000|\uFFFD/g;function gg(n){return(typeof n=="string"?n:""+n).replace(XS,`
`).replace(YS,"")}function au(n,e,t){if(e=gg(e),gg(n)!==e&&t)throw Error(De(425))}function Nc(){}var bd=null,Cd=null;function Rd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Pd=typeof setTimeout=="function"?setTimeout:void 0,qS=typeof clearTimeout=="function"?clearTimeout:void 0,vg=typeof Promise=="function"?Promise:void 0,$S=typeof queueMicrotask=="function"?queueMicrotask:typeof vg<"u"?function(n){return vg.resolve(null).then(n).catch(KS)}:Pd;function KS(n){setTimeout(function(){throw n})}function jh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),vl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);vl(e)}function ss(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function _g(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var ma=Math.random().toString(36).slice(2),ji="__reactFiber$"+ma,Sl="__reactProps$"+ma,br="__reactContainer$"+ma,Ld="__reactEvents$"+ma,ZS="__reactListeners$"+ma,JS="__reactHandles$"+ma;function Ns(n){var e=n[ji];if(e)return e;for(var t=n.parentNode;t;){if(e=t[br]||t[ji]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=_g(n);n!==null;){if(t=n[ji])return t;n=_g(n)}return e}n=t,t=n.parentNode}return null}function Xl(n){return n=n[ji]||n[br],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Uo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(De(33))}function ph(n){return n[Sl]||null}var Id=[],Fo=-1;function ms(n){return{current:n}}function Ft(n){0>Fo||(n.current=Id[Fo],Id[Fo]=null,Fo--)}function Nt(n,e){Fo++,Id[Fo]=n.current,n.current=e}var fs={},Dn=ms(fs),Qn=ms(!1),Gs=fs;function Qo(n,e){var t=n.type.contextTypes;if(!t)return fs;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function jn(n){return n=n.childContextTypes,n!=null}function Dc(){Ft(Qn),Ft(Dn)}function xg(n,e,t){if(Dn.current!==fs)throw Error(De(168));Nt(Dn,e),Nt(Qn,t)}function Yx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(De(108,UM(n)||"Unknown",r));return qt({},t,i)}function Uc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||fs,Gs=Dn.current,Nt(Dn,n),Nt(Qn,Qn.current),!0}function yg(n,e,t){var i=n.stateNode;if(!i)throw Error(De(169));t?(n=Yx(n,e,Gs),i.__reactInternalMemoizedMergedChildContext=n,Ft(Qn),Ft(Dn),Nt(Dn,n)):Ft(Qn),Nt(Qn,t)}var vr=null,mh=!1,ef=!1;function qx(n){vr===null?vr=[n]:vr.push(n)}function QS(n){mh=!0,qx(n)}function gs(){if(!ef&&vr!==null){ef=!0;var n=0,e=Ct;try{var t=vr;for(Ct=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}vr=null,mh=!1}catch(r){throw vr!==null&&(vr=vr.slice(n+1)),_x(lm,gs),r}finally{Ct=e,ef=!1}}return null}var Oo=[],ko=0,Fc=null,Oc=0,xi=[],yi=0,Hs=null,_r=1,xr="";function Rs(n,e){Oo[ko++]=Oc,Oo[ko++]=Fc,Fc=n,Oc=e}function $x(n,e,t){xi[yi++]=_r,xi[yi++]=xr,xi[yi++]=Hs,Hs=n;var i=_r;n=xr;var r=32-Gi(i)-1;i&=~(1<<r),t+=1;var s=32-Gi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,_r=1<<32-Gi(e)+r|t<<r|i,xr=s+n}else _r=1<<s|t<<r|i,xr=n}function vm(n){n.return!==null&&(Rs(n,1),$x(n,1,0))}function _m(n){for(;n===Fc;)Fc=Oo[--ko],Oo[ko]=null,Oc=Oo[--ko],Oo[ko]=null;for(;n===Hs;)Hs=xi[--yi],xi[yi]=null,xr=xi[--yi],xi[yi]=null,_r=xi[--yi],xi[yi]=null}var hi=null,ci=null,Ot=!1,ki=null;function Kx(n,e){var t=Si(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Mg(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,hi=n,ci=ss(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,hi=n,ci=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Hs!==null?{id:_r,overflow:xr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Si(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,hi=n,ci=null,!0):!1;default:return!1}}function Nd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Dd(n){if(Ot){var e=ci;if(e){var t=e;if(!Mg(n,e)){if(Nd(n))throw Error(De(418));e=ss(t.nextSibling);var i=hi;e&&Mg(n,e)?Kx(i,t):(n.flags=n.flags&-4097|2,Ot=!1,hi=n)}}else{if(Nd(n))throw Error(De(418));n.flags=n.flags&-4097|2,Ot=!1,hi=n}}}function Sg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;hi=n}function lu(n){if(n!==hi)return!1;if(!Ot)return Sg(n),Ot=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Rd(n.type,n.memoizedProps)),e&&(e=ci)){if(Nd(n))throw Zx(),Error(De(418));for(;e;)Kx(n,e),e=ss(e.nextSibling)}if(Sg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(De(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ci=ss(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ci=null}}else ci=hi?ss(n.stateNode.nextSibling):null;return!0}function Zx(){for(var n=ci;n;)n=ss(n.nextSibling)}function jo(){ci=hi=null,Ot=!1}function xm(n){ki===null?ki=[n]:ki.push(n)}var jS=Lr.ReactCurrentBatchConfig;function Ta(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(De(309));var i=t.stateNode}if(!i)throw Error(De(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(De(284));if(!t._owner)throw Error(De(290,n))}return n}function uu(n,e){throw n=Object.prototype.toString.call(e),Error(De(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function wg(n){var e=n._init;return e(n._payload)}function Jx(n){function e(p,m){if(n){var _=p.deletions;_===null?(p.deletions=[m],p.flags|=16):_.push(m)}}function t(p,m){if(!n)return null;for(;m!==null;)e(p,m),m=m.sibling;return null}function i(p,m){for(p=new Map;m!==null;)m.key!==null?p.set(m.key,m):p.set(m.index,m),m=m.sibling;return p}function r(p,m){return p=us(p,m),p.index=0,p.sibling=null,p}function s(p,m,_){return p.index=_,n?(_=p.alternate,_!==null?(_=_.index,_<m?(p.flags|=2,m):_):(p.flags|=2,m)):(p.flags|=1048576,m)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,m,_,M){return m===null||m.tag!==6?(m=lf(_,p.mode,M),m.return=p,m):(m=r(m,_),m.return=p,m)}function l(p,m,_,M){var T=_.type;return T===Lo?c(p,m,_.props.children,M,_.key):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Yr&&wg(T)===m.type)?(M=r(m,_.props),M.ref=Ta(p,m,_),M.return=p,M):(M=pc(_.type,_.key,_.props,null,p.mode,M),M.ref=Ta(p,m,_),M.return=p,M)}function u(p,m,_,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=uf(_,p.mode,M),m.return=p,m):(m=r(m,_.children||[]),m.return=p,m)}function c(p,m,_,M,T){return m===null||m.tag!==7?(m=ks(_,p.mode,M,T),m.return=p,m):(m=r(m,_),m.return=p,m)}function f(p,m,_){if(typeof m=="string"&&m!==""||typeof m=="number")return m=lf(""+m,p.mode,_),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ql:return _=pc(m.type,m.key,m.props,null,p.mode,_),_.ref=Ta(p,null,m),_.return=p,_;case Po:return m=uf(m,p.mode,_),m.return=p,m;case Yr:var M=m._init;return f(p,M(m._payload),_)}if(Wa(m)||ya(m))return m=ks(m,p.mode,_,null),m.return=p,m;uu(p,m)}return null}function h(p,m,_,M){var T=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return T!==null?null:a(p,m,""+_,M);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Ql:return _.key===T?l(p,m,_,M):null;case Po:return _.key===T?u(p,m,_,M):null;case Yr:return T=_._init,h(p,m,T(_._payload),M)}if(Wa(_)||ya(_))return T!==null?null:c(p,m,_,M,null);uu(p,_)}return null}function d(p,m,_,M,T){if(typeof M=="string"&&M!==""||typeof M=="number")return p=p.get(_)||null,a(m,p,""+M,T);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Ql:return p=p.get(M.key===null?_:M.key)||null,l(m,p,M,T);case Po:return p=p.get(M.key===null?_:M.key)||null,u(m,p,M,T);case Yr:var w=M._init;return d(p,m,_,w(M._payload),T)}if(Wa(M)||ya(M))return p=p.get(_)||null,c(m,p,M,T,null);uu(m,M)}return null}function g(p,m,_,M){for(var T=null,w=null,y=m,S=m=0,P=null;y!==null&&S<_.length;S++){y.index>S?(P=y,y=null):P=y.sibling;var C=h(p,y,_[S],M);if(C===null){y===null&&(y=P);break}n&&y&&C.alternate===null&&e(p,y),m=s(C,m,S),w===null?T=C:w.sibling=C,w=C,y=P}if(S===_.length)return t(p,y),Ot&&Rs(p,S),T;if(y===null){for(;S<_.length;S++)y=f(p,_[S],M),y!==null&&(m=s(y,m,S),w===null?T=y:w.sibling=y,w=y);return Ot&&Rs(p,S),T}for(y=i(p,y);S<_.length;S++)P=d(y,p,S,_[S],M),P!==null&&(n&&P.alternate!==null&&y.delete(P.key===null?S:P.key),m=s(P,m,S),w===null?T=P:w.sibling=P,w=P);return n&&y.forEach(function(I){return e(p,I)}),Ot&&Rs(p,S),T}function x(p,m,_,M){var T=ya(_);if(typeof T!="function")throw Error(De(150));if(_=T.call(_),_==null)throw Error(De(151));for(var w=T=null,y=m,S=m=0,P=null,C=_.next();y!==null&&!C.done;S++,C=_.next()){y.index>S?(P=y,y=null):P=y.sibling;var I=h(p,y,C.value,M);if(I===null){y===null&&(y=P);break}n&&y&&I.alternate===null&&e(p,y),m=s(I,m,S),w===null?T=I:w.sibling=I,w=I,y=P}if(C.done)return t(p,y),Ot&&Rs(p,S),T;if(y===null){for(;!C.done;S++,C=_.next())C=f(p,C.value,M),C!==null&&(m=s(C,m,S),w===null?T=C:w.sibling=C,w=C);return Ot&&Rs(p,S),T}for(y=i(p,y);!C.done;S++,C=_.next())C=d(y,p,S,C.value,M),C!==null&&(n&&C.alternate!==null&&y.delete(C.key===null?S:C.key),m=s(C,m,S),w===null?T=C:w.sibling=C,w=C);return n&&y.forEach(function(N){return e(p,N)}),Ot&&Rs(p,S),T}function v(p,m,_,M){if(typeof _=="object"&&_!==null&&_.type===Lo&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Ql:e:{for(var T=_.key,w=m;w!==null;){if(w.key===T){if(T=_.type,T===Lo){if(w.tag===7){t(p,w.sibling),m=r(w,_.props.children),m.return=p,p=m;break e}}else if(w.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Yr&&wg(T)===w.type){t(p,w.sibling),m=r(w,_.props),m.ref=Ta(p,w,_),m.return=p,p=m;break e}t(p,w);break}else e(p,w);w=w.sibling}_.type===Lo?(m=ks(_.props.children,p.mode,M,_.key),m.return=p,p=m):(M=pc(_.type,_.key,_.props,null,p.mode,M),M.ref=Ta(p,m,_),M.return=p,p=M)}return o(p);case Po:e:{for(w=_.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){t(p,m.sibling),m=r(m,_.children||[]),m.return=p,p=m;break e}else{t(p,m);break}else e(p,m);m=m.sibling}m=uf(_,p.mode,M),m.return=p,p=m}return o(p);case Yr:return w=_._init,v(p,m,w(_._payload),M)}if(Wa(_))return g(p,m,_,M);if(ya(_))return x(p,m,_,M);uu(p,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,m!==null&&m.tag===6?(t(p,m.sibling),m=r(m,_),m.return=p,p=m):(t(p,m),m=lf(_,p.mode,M),m.return=p,p=m),o(p)):t(p,m)}return v}var ea=Jx(!0),Qx=Jx(!1),kc=ms(null),zc=null,zo=null,ym=null;function Mm(){ym=zo=zc=null}function Sm(n){var e=kc.current;Ft(kc),n._currentValue=e}function Ud(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Yo(n,e){zc=n,ym=zo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Jn=!0),n.firstContext=null)}function Ti(n){var e=n._currentValue;if(ym!==n)if(n={context:n,memoizedValue:e,next:null},zo===null){if(zc===null)throw Error(De(308));zo=n,zc.dependencies={lanes:0,firstContext:n}}else zo=zo.next=n;return e}var Ds=null;function wm(n){Ds===null?Ds=[n]:Ds.push(n)}function jx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,wm(e)):(t.next=r.next,r.next=t),e.interleaved=t,Cr(n,i)}function Cr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var qr=!1;function Em(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ey(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function wr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function os(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,wt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Cr(n,t)}return r=i.interleaved,r===null?(e.next=e,wm(i)):(e.next=r.next,r.next=e),i.interleaved=e,Cr(n,t)}function lc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,um(n,t)}}function Eg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Bc(n,e,t,i){var r=n.updateQueue;qr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,c=u=l=null,a=s;do{var h=a.lane,d=a.eventTime;if((i&h)===h){c!==null&&(c=c.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,x=a;switch(h=e,d=t,x.tag){case 1:if(g=x.payload,typeof g=="function"){f=g.call(d,f,h);break e}f=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,h=typeof g=="function"?g.call(d,f,h):g,h==null)break e;f=qt({},f,h);break e;case 2:qr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else d={eventTime:d,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=d,l=f):c=c.next=d,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(c===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ws|=o,n.lanes=o,n.memoizedState=f}}function Tg(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(De(191,r));r.call(i)}}}var Yl={},nr=ms(Yl),wl=ms(Yl),El=ms(Yl);function Us(n){if(n===Yl)throw Error(De(174));return n}function Tm(n,e){switch(Nt(El,e),Nt(wl,n),Nt(nr,Yl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:md(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=md(e,n)}Ft(nr),Nt(nr,e)}function ta(){Ft(nr),Ft(wl),Ft(El)}function ty(n){Us(El.current);var e=Us(nr.current),t=md(e,n.type);e!==t&&(Nt(wl,n),Nt(nr,t))}function Am(n){wl.current===n&&(Ft(nr),Ft(wl))}var Ht=ms(0);function Gc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var tf=[];function bm(){for(var n=0;n<tf.length;n++)tf[n]._workInProgressVersionPrimary=null;tf.length=0}var uc=Lr.ReactCurrentDispatcher,nf=Lr.ReactCurrentBatchConfig,Vs=0,Xt=null,tn=null,un=null,Hc=!1,sl=!1,Tl=0,ew=0;function bn(){throw Error(De(321))}function Cm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Vi(n[t],e[t]))return!1;return!0}function Rm(n,e,t,i,r,s){if(Vs=s,Xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,uc.current=n===null||n.memoizedState===null?rw:sw,n=t(i,r),sl){s=0;do{if(sl=!1,Tl=0,25<=s)throw Error(De(301));s+=1,un=tn=null,e.updateQueue=null,uc.current=ow,n=t(i,r)}while(sl)}if(uc.current=Vc,e=tn!==null&&tn.next!==null,Vs=0,un=tn=Xt=null,Hc=!1,e)throw Error(De(300));return n}function Pm(){var n=Tl!==0;return Tl=0,n}function Zi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?Xt.memoizedState=un=n:un=un.next=n,un}function Ai(){if(tn===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=tn.next;var e=un===null?Xt.memoizedState:un.next;if(e!==null)un=e,tn=n;else{if(n===null)throw Error(De(310));tn=n,n={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},un===null?Xt.memoizedState=un=n:un=un.next=n}return un}function Al(n,e){return typeof e=="function"?e(n):e}function rf(n){var e=Ai(),t=e.queue;if(t===null)throw Error(De(311));t.lastRenderedReducer=n;var i=tn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Vs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var f={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Xt.lanes|=c,Ws|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Vi(i,e.memoizedState)||(Jn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Xt.lanes|=s,Ws|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function sf(n){var e=Ai(),t=e.queue;if(t===null)throw Error(De(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Vi(s,e.memoizedState)||(Jn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function ny(){}function iy(n,e){var t=Xt,i=Ai(),r=e(),s=!Vi(i.memoizedState,r);if(s&&(i.memoizedState=r,Jn=!0),i=i.queue,Lm(oy.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||un!==null&&un.memoizedState.tag&1){if(t.flags|=2048,bl(9,sy.bind(null,t,i,r,e),void 0,null),cn===null)throw Error(De(349));Vs&30||ry(t,e,r)}return r}function ry(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function sy(n,e,t,i){e.value=t,e.getSnapshot=i,ay(e)&&ly(n)}function oy(n,e,t){return t(function(){ay(e)&&ly(n)})}function ay(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Vi(n,t)}catch{return!0}}function ly(n){var e=Cr(n,1);e!==null&&Hi(e,n,1,-1)}function Ag(n){var e=Zi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Al,lastRenderedState:n},e.queue=n,n=n.dispatch=iw.bind(null,Xt,n),[e.memoizedState,n]}function bl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function uy(){return Ai().memoizedState}function cc(n,e,t,i){var r=Zi();Xt.flags|=n,r.memoizedState=bl(1|e,t,void 0,i===void 0?null:i)}function gh(n,e,t,i){var r=Ai();i=i===void 0?null:i;var s=void 0;if(tn!==null){var o=tn.memoizedState;if(s=o.destroy,i!==null&&Cm(i,o.deps)){r.memoizedState=bl(e,t,s,i);return}}Xt.flags|=n,r.memoizedState=bl(1|e,t,s,i)}function bg(n,e){return cc(8390656,8,n,e)}function Lm(n,e){return gh(2048,8,n,e)}function cy(n,e){return gh(4,2,n,e)}function hy(n,e){return gh(4,4,n,e)}function fy(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function dy(n,e,t){return t=t!=null?t.concat([n]):null,gh(4,4,fy.bind(null,e,n),t)}function Im(){}function py(n,e){var t=Ai();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Cm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function my(n,e){var t=Ai();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Cm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function gy(n,e,t){return Vs&21?(Vi(t,e)||(t=Mx(),Xt.lanes|=t,Ws|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Jn=!0),n.memoizedState=t)}function tw(n,e){var t=Ct;Ct=t!==0&&4>t?t:4,n(!0);var i=nf.transition;nf.transition={};try{n(!1),e()}finally{Ct=t,nf.transition=i}}function vy(){return Ai().memoizedState}function nw(n,e,t){var i=ls(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},_y(n))xy(e,t);else if(t=jx(n,e,t,i),t!==null){var r=Hn();Hi(t,n,i,r),yy(t,e,i)}}function iw(n,e,t){var i=ls(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(_y(n))xy(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Vi(a,o)){var l=e.interleaved;l===null?(r.next=r,wm(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=jx(n,e,r,i),t!==null&&(r=Hn(),Hi(t,n,i,r),yy(t,e,i))}}function _y(n){var e=n.alternate;return n===Xt||e!==null&&e===Xt}function xy(n,e){sl=Hc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function yy(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,um(n,t)}}var Vc={readContext:Ti,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},rw={readContext:Ti,useCallback:function(n,e){return Zi().memoizedState=[n,e===void 0?null:e],n},useContext:Ti,useEffect:bg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,cc(4194308,4,fy.bind(null,e,n),t)},useLayoutEffect:function(n,e){return cc(4194308,4,n,e)},useInsertionEffect:function(n,e){return cc(4,2,n,e)},useMemo:function(n,e){var t=Zi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Zi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=nw.bind(null,Xt,n),[i.memoizedState,n]},useRef:function(n){var e=Zi();return n={current:n},e.memoizedState=n},useState:Ag,useDebugValue:Im,useDeferredValue:function(n){return Zi().memoizedState=n},useTransition:function(){var n=Ag(!1),e=n[0];return n=tw.bind(null,n[1]),Zi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Xt,r=Zi();if(Ot){if(t===void 0)throw Error(De(407));t=t()}else{if(t=e(),cn===null)throw Error(De(349));Vs&30||ry(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,bg(oy.bind(null,i,s,n),[n]),i.flags|=2048,bl(9,sy.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Zi(),e=cn.identifierPrefix;if(Ot){var t=xr,i=_r;t=(i&~(1<<32-Gi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Tl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=ew++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},sw={readContext:Ti,useCallback:py,useContext:Ti,useEffect:Lm,useImperativeHandle:dy,useInsertionEffect:cy,useLayoutEffect:hy,useMemo:my,useReducer:rf,useRef:uy,useState:function(){return rf(Al)},useDebugValue:Im,useDeferredValue:function(n){var e=Ai();return gy(e,tn.memoizedState,n)},useTransition:function(){var n=rf(Al)[0],e=Ai().memoizedState;return[n,e]},useMutableSource:ny,useSyncExternalStore:iy,useId:vy,unstable_isNewReconciler:!1},ow={readContext:Ti,useCallback:py,useContext:Ti,useEffect:Lm,useImperativeHandle:dy,useInsertionEffect:cy,useLayoutEffect:hy,useMemo:my,useReducer:sf,useRef:uy,useState:function(){return sf(Al)},useDebugValue:Im,useDeferredValue:function(n){var e=Ai();return tn===null?e.memoizedState=n:gy(e,tn.memoizedState,n)},useTransition:function(){var n=sf(Al)[0],e=Ai().memoizedState;return[n,e]},useMutableSource:ny,useSyncExternalStore:iy,useId:vy,unstable_isNewReconciler:!1};function Fi(n,e){if(n&&n.defaultProps){e=qt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Fd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:qt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var vh={isMounted:function(n){return(n=n._reactInternals)?Js(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=ls(n),s=wr(i,r);s.payload=e,t!=null&&(s.callback=t),e=os(n,s,r),e!==null&&(Hi(e,n,r,i),lc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=ls(n),s=wr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=os(n,s,r),e!==null&&(Hi(e,n,r,i),lc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Hn(),i=ls(n),r=wr(t,i);r.tag=2,e!=null&&(r.callback=e),e=os(n,r,i),e!==null&&(Hi(e,n,i,t),lc(e,n,i))}};function Cg(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!xl(t,i)||!xl(r,s):!0}function My(n,e,t){var i=!1,r=fs,s=e.contextType;return typeof s=="object"&&s!==null?s=Ti(s):(r=jn(e)?Gs:Dn.current,i=e.contextTypes,s=(i=i!=null)?Qo(n,r):fs),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=vh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Rg(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&vh.enqueueReplaceState(e,e.state,null)}function Od(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Em(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ti(s):(s=jn(e)?Gs:Dn.current,r.context=Qo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Fd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&vh.enqueueReplaceState(r,r.state,null),Bc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function na(n,e){try{var t="",i=e;do t+=DM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function of(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function kd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var aw=typeof WeakMap=="function"?WeakMap:Map;function Sy(n,e,t){t=wr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Xc||(Xc=!0,$d=i),kd(n,e)},t}function wy(n,e,t){t=wr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){kd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){kd(n,e),typeof i!="function"&&(as===null?as=new Set([this]):as.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Pg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new aw;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=Mw.bind(null,n,e,t),e.then(n,n))}function Lg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Ig(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=wr(-1,1),e.tag=2,os(t,e,1))),t.lanes|=1),n)}var lw=Lr.ReactCurrentOwner,Jn=!1;function Gn(n,e,t,i){e.child=n===null?Qx(e,null,t,i):ea(e,n.child,t,i)}function Ng(n,e,t,i,r){t=t.render;var s=e.ref;return Yo(e,r),i=Rm(n,e,t,i,s,r),t=Pm(),n!==null&&!Jn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Rr(n,e,r)):(Ot&&t&&vm(e),e.flags|=1,Gn(n,e,i,r),e.child)}function Dg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Bm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Ey(n,e,s,i,r)):(n=pc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:xl,t(o,i)&&n.ref===e.ref)return Rr(n,e,r)}return e.flags|=1,n=us(s,i),n.ref=e.ref,n.return=e,e.child=n}function Ey(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(xl(s,i)&&n.ref===e.ref)if(Jn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Jn=!0);else return e.lanes=n.lanes,Rr(n,e,r)}return zd(n,e,t,i,r)}function Ty(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(Go,oi),oi|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Nt(Go,oi),oi|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Nt(Go,oi),oi|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Nt(Go,oi),oi|=i;return Gn(n,e,r,t),e.child}function Ay(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function zd(n,e,t,i,r){var s=jn(t)?Gs:Dn.current;return s=Qo(e,s),Yo(e,r),t=Rm(n,e,t,i,s,r),i=Pm(),n!==null&&!Jn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Rr(n,e,r)):(Ot&&i&&vm(e),e.flags|=1,Gn(n,e,t,r),e.child)}function Ug(n,e,t,i,r){if(jn(t)){var s=!0;Uc(e)}else s=!1;if(Yo(e,r),e.stateNode===null)hc(n,e),My(e,t,i),Od(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=Ti(u):(u=jn(t)?Gs:Dn.current,u=Qo(e,u));var c=t.getDerivedStateFromProps,f=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Rg(e,o,i,u),qr=!1;var h=e.memoizedState;o.state=h,Bc(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Qn.current||qr?(typeof c=="function"&&(Fd(e,t,c,i),l=e.memoizedState),(a=qr||Cg(e,t,a,i,h,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,ey(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Fi(e.type,a),o.props=u,f=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ti(l):(l=jn(t)?Gs:Dn.current,l=Qo(e,l));var d=t.getDerivedStateFromProps;(c=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&Rg(e,o,i,l),qr=!1,h=e.memoizedState,o.state=h,Bc(e,i,o,r);var g=e.memoizedState;a!==f||h!==g||Qn.current||qr?(typeof d=="function"&&(Fd(e,t,d,i),g=e.memoizedState),(u=qr||Cg(e,t,u,i,h,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return Bd(n,e,t,i,s,r)}function Bd(n,e,t,i,r,s){Ay(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&yg(e,t,!1),Rr(n,e,s);i=e.stateNode,lw.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=ea(e,n.child,null,s),e.child=ea(e,null,a,s)):Gn(n,e,a,s),e.memoizedState=i.state,r&&yg(e,t,!0),e.child}function by(n){var e=n.stateNode;e.pendingContext?xg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&xg(n,e.context,!1),Tm(n,e.containerInfo)}function Fg(n,e,t,i,r){return jo(),xm(r),e.flags|=256,Gn(n,e,t,i),e.child}var Gd={dehydrated:null,treeContext:null,retryLane:0};function Hd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Cy(n,e,t){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Nt(Ht,r&1),n===null)return Dd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=yh(o,i,0,null),n=ks(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Hd(t),e.memoizedState=Gd,n):Nm(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return uw(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=us(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=us(a,s):(s=ks(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Hd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Gd,i}return s=n.child,n=s.sibling,i=us(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Nm(n,e){return e=yh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function cu(n,e,t,i){return i!==null&&xm(i),ea(e,n.child,null,t),n=Nm(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function uw(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=of(Error(De(422))),cu(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=yh({mode:"visible",children:i.children},r,0,null),s=ks(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ea(e,n.child,null,o),e.child.memoizedState=Hd(o),e.memoizedState=Gd,s);if(!(e.mode&1))return cu(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(De(419)),i=of(s,i,void 0),cu(n,e,o,i)}if(a=(o&n.childLanes)!==0,Jn||a){if(i=cn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Cr(n,r),Hi(i,n,r,-1))}return zm(),i=of(Error(De(421))),cu(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=Sw.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ci=ss(r.nextSibling),hi=e,Ot=!0,ki=null,n!==null&&(xi[yi++]=_r,xi[yi++]=xr,xi[yi++]=Hs,_r=n.id,xr=n.overflow,Hs=e),e=Nm(e,i.children),e.flags|=4096,e)}function Og(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Ud(n.return,e,t)}function af(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Ry(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Gn(n,e,i.children,t),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Og(n,t,e);else if(n.tag===19)Og(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Nt(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Gc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),af(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Gc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}af(e,!0,t,null,s);break;case"together":af(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function hc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Rr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ws|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(De(153));if(e.child!==null){for(n=e.child,t=us(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=us(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function cw(n,e,t){switch(e.tag){case 3:by(e),jo();break;case 5:ty(e);break;case 1:jn(e.type)&&Uc(e);break;case 4:Tm(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Nt(kc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Nt(Ht,Ht.current&1),e.flags|=128,null):t&e.child.childLanes?Cy(n,e,t):(Nt(Ht,Ht.current&1),n=Rr(n,e,t),n!==null?n.sibling:null);Nt(Ht,Ht.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Ry(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nt(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,Ty(n,e,t)}return Rr(n,e,t)}var Py,Vd,Ly,Iy;Py=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Vd=function(){};Ly=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Us(nr.current);var s=null;switch(t){case"input":r=hd(n,r),i=hd(n,i),s=[];break;case"select":r=qt({},r,{value:void 0}),i=qt({},i,{value:void 0}),s=[];break;case"textarea":r=pd(n,r),i=pd(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Nc)}gd(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(fl.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(fl.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Dt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Iy=function(n,e,t,i){t!==i&&(e.flags|=4)};function Aa(n,e){if(!Ot)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Cn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function hw(n,e,t){var i=e.pendingProps;switch(_m(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Cn(e),null;case 1:return jn(e.type)&&Dc(),Cn(e),null;case 3:return i=e.stateNode,ta(),Ft(Qn),Ft(Dn),bm(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(lu(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ki!==null&&(Jd(ki),ki=null))),Vd(n,e),Cn(e),null;case 5:Am(e);var r=Us(El.current);if(t=e.type,n!==null&&e.stateNode!=null)Ly(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(De(166));return Cn(e),null}if(n=Us(nr.current),lu(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[ji]=e,i[Sl]=s,n=(e.mode&1)!==0,t){case"dialog":Dt("cancel",i),Dt("close",i);break;case"iframe":case"object":case"embed":Dt("load",i);break;case"video":case"audio":for(r=0;r<Ya.length;r++)Dt(Ya[r],i);break;case"source":Dt("error",i);break;case"img":case"image":case"link":Dt("error",i),Dt("load",i);break;case"details":Dt("toggle",i);break;case"input":Y0(i,s),Dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Dt("invalid",i);break;case"textarea":$0(i,s),Dt("invalid",i)}gd(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&au(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&au(i.textContent,a,n),r=["children",""+a]):fl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Dt("scroll",i)}switch(t){case"input":jl(i),q0(i,s,!0);break;case"textarea":jl(i),K0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Nc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ox(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[ji]=e,n[Sl]=i,Py(n,e,!1,!1),e.stateNode=n;e:{switch(o=vd(t,i),t){case"dialog":Dt("cancel",n),Dt("close",n),r=i;break;case"iframe":case"object":case"embed":Dt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ya.length;r++)Dt(Ya[r],n);r=i;break;case"source":Dt("error",n),r=i;break;case"img":case"image":case"link":Dt("error",n),Dt("load",n),r=i;break;case"details":Dt("toggle",n),r=i;break;case"input":Y0(n,i),r=hd(n,i),Dt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=qt({},i,{value:void 0}),Dt("invalid",n);break;case"textarea":$0(n,i),r=pd(n,i),Dt("invalid",n);break;default:r=i}gd(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?ux(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&ax(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&dl(n,l):typeof l=="number"&&dl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(fl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Dt("scroll",n):l!=null&&im(n,s,l,o))}switch(t){case"input":jl(n),q0(n,i,!1);break;case"textarea":jl(n),K0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+hs(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Ho(n,!!i.multiple,s,!1):i.defaultValue!=null&&Ho(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Nc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Cn(e),null;case 6:if(n&&e.stateNode!=null)Iy(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(De(166));if(t=Us(El.current),Us(nr.current),lu(e)){if(i=e.stateNode,t=e.memoizedProps,i[ji]=e,(s=i.nodeValue!==t)&&(n=hi,n!==null))switch(n.tag){case 3:au(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&au(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ji]=e,e.stateNode=i}return Cn(e),null;case 13:if(Ft(Ht),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ot&&ci!==null&&e.mode&1&&!(e.flags&128))Zx(),jo(),e.flags|=98560,s=!1;else if(s=lu(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(De(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(De(317));s[ji]=e}else jo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Cn(e),s=!1}else ki!==null&&(Jd(ki),ki=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ht.current&1?nn===0&&(nn=3):zm())),e.updateQueue!==null&&(e.flags|=4),Cn(e),null);case 4:return ta(),Vd(n,e),n===null&&yl(e.stateNode.containerInfo),Cn(e),null;case 10:return Sm(e.type._context),Cn(e),null;case 17:return jn(e.type)&&Dc(),Cn(e),null;case 19:if(Ft(Ht),s=e.memoizedState,s===null)return Cn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Aa(s,!1);else{if(nn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Gc(n),o!==null){for(e.flags|=128,Aa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Nt(Ht,Ht.current&1|2),e.child}n=n.sibling}s.tail!==null&&Zt()>ia&&(e.flags|=128,i=!0,Aa(s,!1),e.lanes=4194304)}else{if(!i)if(n=Gc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Aa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ot)return Cn(e),null}else 2*Zt()-s.renderingStartTime>ia&&t!==1073741824&&(e.flags|=128,i=!0,Aa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Zt(),e.sibling=null,t=Ht.current,Nt(Ht,i?t&1|2:t&1),e):(Cn(e),null);case 22:case 23:return km(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?oi&1073741824&&(Cn(e),e.subtreeFlags&6&&(e.flags|=8192)):Cn(e),null;case 24:return null;case 25:return null}throw Error(De(156,e.tag))}function fw(n,e){switch(_m(e),e.tag){case 1:return jn(e.type)&&Dc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ta(),Ft(Qn),Ft(Dn),bm(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Am(e),null;case 13:if(Ft(Ht),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(De(340));jo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ft(Ht),null;case 4:return ta(),null;case 10:return Sm(e.type._context),null;case 22:case 23:return km(),null;case 24:return null;default:return null}}var hu=!1,In=!1,dw=typeof WeakSet=="function"?WeakSet:Set,qe=null;function Bo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Kt(n,e,i)}else t.current=null}function Wd(n,e,t){try{t()}catch(i){Kt(n,e,i)}}var kg=!1;function pw(n,e){if(bd=Pc,n=Ox(),gm(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,f=n,h=null;t:for(;;){for(var d;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(d=f.firstChild)!==null;)h=f,f=d;for(;;){if(f===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++c===i&&(l=o),(d=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=d}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Cd={focusedElem:n,selectionRange:t},Pc=!1,qe=e;qe!==null;)if(e=qe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,qe=n;else for(;qe!==null;){e=qe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,v=g.memoizedState,p=e.stateNode,m=p.getSnapshotBeforeUpdate(e.elementType===e.type?x:Fi(e.type,x),v);p.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(De(163))}}catch(M){Kt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,qe=n;break}qe=e.return}return g=kg,kg=!1,g}function ol(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Wd(e,t,s)}r=r.next}while(r!==i)}}function _h(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Xd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Ny(n){var e=n.alternate;e!==null&&(n.alternate=null,Ny(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ji],delete e[Sl],delete e[Ld],delete e[ZS],delete e[JS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Dy(n){return n.tag===5||n.tag===3||n.tag===4}function zg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Dy(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Yd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Nc));else if(i!==4&&(n=n.child,n!==null))for(Yd(n,e,t),n=n.sibling;n!==null;)Yd(n,e,t),n=n.sibling}function qd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(qd(n,e,t),n=n.sibling;n!==null;)qd(n,e,t),n=n.sibling}var dn=null,Oi=!1;function Ur(n,e,t){for(t=t.child;t!==null;)Uy(n,e,t),t=t.sibling}function Uy(n,e,t){if(tr&&typeof tr.onCommitFiberUnmount=="function")try{tr.onCommitFiberUnmount(ch,t)}catch{}switch(t.tag){case 5:In||Bo(t,e);case 6:var i=dn,r=Oi;dn=null,Ur(n,e,t),dn=i,Oi=r,dn!==null&&(Oi?(n=dn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):dn.removeChild(t.stateNode));break;case 18:dn!==null&&(Oi?(n=dn,t=t.stateNode,n.nodeType===8?jh(n.parentNode,t):n.nodeType===1&&jh(n,t),vl(n)):jh(dn,t.stateNode));break;case 4:i=dn,r=Oi,dn=t.stateNode.containerInfo,Oi=!0,Ur(n,e,t),dn=i,Oi=r;break;case 0:case 11:case 14:case 15:if(!In&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Wd(t,e,o),r=r.next}while(r!==i)}Ur(n,e,t);break;case 1:if(!In&&(Bo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Kt(t,e,a)}Ur(n,e,t);break;case 21:Ur(n,e,t);break;case 22:t.mode&1?(In=(i=In)||t.memoizedState!==null,Ur(n,e,t),In=i):Ur(n,e,t);break;default:Ur(n,e,t)}}function Bg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new dw),e.forEach(function(i){var r=ww.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Li(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:dn=a.stateNode,Oi=!1;break e;case 3:dn=a.stateNode.containerInfo,Oi=!0;break e;case 4:dn=a.stateNode.containerInfo,Oi=!0;break e}a=a.return}if(dn===null)throw Error(De(160));Uy(s,o,r),dn=null,Oi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Kt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Fy(e,n),e=e.sibling}function Fy(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Li(e,n),Yi(n),i&4){try{ol(3,n,n.return),_h(3,n)}catch(x){Kt(n,n.return,x)}try{ol(5,n,n.return)}catch(x){Kt(n,n.return,x)}}break;case 1:Li(e,n),Yi(n),i&512&&t!==null&&Bo(t,t.return);break;case 5:if(Li(e,n),Yi(n),i&512&&t!==null&&Bo(t,t.return),n.flags&32){var r=n.stateNode;try{dl(r,"")}catch(x){Kt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&rx(r,s),vd(a,o);var u=vd(a,s);for(o=0;o<l.length;o+=2){var c=l[o],f=l[o+1];c==="style"?ux(r,f):c==="dangerouslySetInnerHTML"?ax(r,f):c==="children"?dl(r,f):im(r,c,f,u)}switch(a){case"input":fd(r,s);break;case"textarea":sx(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?Ho(r,!!s.multiple,d,!1):h!==!!s.multiple&&(s.defaultValue!=null?Ho(r,!!s.multiple,s.defaultValue,!0):Ho(r,!!s.multiple,s.multiple?[]:"",!1))}r[Sl]=s}catch(x){Kt(n,n.return,x)}}break;case 6:if(Li(e,n),Yi(n),i&4){if(n.stateNode===null)throw Error(De(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Kt(n,n.return,x)}}break;case 3:if(Li(e,n),Yi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{vl(e.containerInfo)}catch(x){Kt(n,n.return,x)}break;case 4:Li(e,n),Yi(n);break;case 13:Li(e,n),Yi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Fm=Zt())),i&4&&Bg(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(In=(u=In)||c,Li(e,n),In=u):Li(e,n),Yi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(qe=n,c=n.child;c!==null;){for(f=qe=c;qe!==null;){switch(h=qe,d=h.child,h.tag){case 0:case 11:case 14:case 15:ol(4,h,h.return);break;case 1:Bo(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){Kt(i,t,x)}}break;case 5:Bo(h,h.return);break;case 22:if(h.memoizedState!==null){Hg(f);continue}}d!==null?(d.return=h,qe=d):Hg(f)}c=c.sibling}e:for(c=null,f=n;;){if(f.tag===5){if(c===null){c=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=lx("display",o))}catch(x){Kt(n,n.return,x)}}}else if(f.tag===6){if(c===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(x){Kt(n,n.return,x)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;c===f&&(c=null),f=f.return}c===f&&(c=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Li(e,n),Yi(n),i&4&&Bg(n);break;case 21:break;default:Li(e,n),Yi(n)}}function Yi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Dy(t)){var i=t;break e}t=t.return}throw Error(De(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(dl(r,""),i.flags&=-33);var s=zg(n);qd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=zg(n);Yd(n,a,o);break;default:throw Error(De(161))}}catch(l){Kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function mw(n,e,t){qe=n,Oy(n)}function Oy(n,e,t){for(var i=(n.mode&1)!==0;qe!==null;){var r=qe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||hu;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||In;a=hu;var u=In;if(hu=o,(In=l)&&!u)for(qe=r;qe!==null;)o=qe,l=o.child,o.tag===22&&o.memoizedState!==null?Vg(r):l!==null?(l.return=o,qe=l):Vg(r);for(;s!==null;)qe=s,Oy(s),s=s.sibling;qe=r,hu=a,In=u}Gg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,qe=s):Gg(n)}}function Gg(n){for(;qe!==null;){var e=qe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:In||_h(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!In)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Fi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Tg(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Tg(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var f=c.dehydrated;f!==null&&vl(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(De(163))}In||e.flags&512&&Xd(e)}catch(h){Kt(e,e.return,h)}}if(e===n){qe=null;break}if(t=e.sibling,t!==null){t.return=e.return,qe=t;break}qe=e.return}}function Hg(n){for(;qe!==null;){var e=qe;if(e===n){qe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,qe=t;break}qe=e.return}}function Vg(n){for(;qe!==null;){var e=qe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{_h(4,e)}catch(l){Kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Kt(e,r,l)}}var s=e.return;try{Xd(e)}catch(l){Kt(e,s,l)}break;case 5:var o=e.return;try{Xd(e)}catch(l){Kt(e,o,l)}}}catch(l){Kt(e,e.return,l)}if(e===n){qe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,qe=a;break}qe=e.return}}var gw=Math.ceil,Wc=Lr.ReactCurrentDispatcher,Dm=Lr.ReactCurrentOwner,Ei=Lr.ReactCurrentBatchConfig,wt=0,cn=null,jt=null,xn=0,oi=0,Go=ms(0),nn=0,Cl=null,Ws=0,xh=0,Um=0,al=null,Zn=null,Fm=0,ia=1/0,gr=null,Xc=!1,$d=null,as=null,fu=!1,es=null,Yc=0,ll=0,Kd=null,fc=-1,dc=0;function Hn(){return wt&6?Zt():fc!==-1?fc:fc=Zt()}function ls(n){return n.mode&1?wt&2&&xn!==0?xn&-xn:jS.transition!==null?(dc===0&&(dc=Mx()),dc):(n=Ct,n!==0||(n=window.event,n=n===void 0?16:Cx(n.type)),n):1}function Hi(n,e,t,i){if(50<ll)throw ll=0,Kd=null,Error(De(185));Vl(n,t,i),(!(wt&2)||n!==cn)&&(n===cn&&(!(wt&2)&&(xh|=t),nn===4&&Zr(n,xn)),ei(n,i),t===1&&wt===0&&!(e.mode&1)&&(ia=Zt()+500,mh&&gs()))}function ei(n,e){var t=n.callbackNode;jM(n,e);var i=Rc(n,n===cn?xn:0);if(i===0)t!==null&&Q0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Q0(t),e===1)n.tag===0?QS(Wg.bind(null,n)):qx(Wg.bind(null,n)),$S(function(){!(wt&6)&&gs()}),t=null;else{switch(Sx(i)){case 1:t=lm;break;case 4:t=xx;break;case 16:t=Cc;break;case 536870912:t=yx;break;default:t=Cc}t=Xy(t,ky.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function ky(n,e){if(fc=-1,dc=0,wt&6)throw Error(De(327));var t=n.callbackNode;if(qo()&&n.callbackNode!==t)return null;var i=Rc(n,n===cn?xn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=qc(n,i);else{e=i;var r=wt;wt|=2;var s=By();(cn!==n||xn!==e)&&(gr=null,ia=Zt()+500,Os(n,e));do try{xw();break}catch(a){zy(n,a)}while(!0);Mm(),Wc.current=s,wt=r,jt!==null?e=0:(cn=null,xn=0,e=nn)}if(e!==0){if(e===2&&(r=Sd(n),r!==0&&(i=r,e=Zd(n,r))),e===1)throw t=Cl,Os(n,0),Zr(n,i),ei(n,Zt()),t;if(e===6)Zr(n,i);else{if(r=n.current.alternate,!(i&30)&&!vw(r)&&(e=qc(n,i),e===2&&(s=Sd(n),s!==0&&(i=s,e=Zd(n,s))),e===1))throw t=Cl,Os(n,0),Zr(n,i),ei(n,Zt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(De(345));case 2:Ps(n,Zn,gr);break;case 3:if(Zr(n,i),(i&130023424)===i&&(e=Fm+500-Zt(),10<e)){if(Rc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Hn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Pd(Ps.bind(null,n,Zn,gr),e);break}Ps(n,Zn,gr);break;case 4:if(Zr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Gi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Zt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*gw(i/1960))-i,10<i){n.timeoutHandle=Pd(Ps.bind(null,n,Zn,gr),i);break}Ps(n,Zn,gr);break;case 5:Ps(n,Zn,gr);break;default:throw Error(De(329))}}}return ei(n,Zt()),n.callbackNode===t?ky.bind(null,n):null}function Zd(n,e){var t=al;return n.current.memoizedState.isDehydrated&&(Os(n,e).flags|=256),n=qc(n,e),n!==2&&(e=Zn,Zn=t,e!==null&&Jd(e)),n}function Jd(n){Zn===null?Zn=n:Zn.push.apply(Zn,n)}function vw(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Vi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Zr(n,e){for(e&=~Um,e&=~xh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Gi(e),i=1<<t;n[t]=-1,e&=~i}}function Wg(n){if(wt&6)throw Error(De(327));qo();var e=Rc(n,0);if(!(e&1))return ei(n,Zt()),null;var t=qc(n,e);if(n.tag!==0&&t===2){var i=Sd(n);i!==0&&(e=i,t=Zd(n,i))}if(t===1)throw t=Cl,Os(n,0),Zr(n,e),ei(n,Zt()),t;if(t===6)throw Error(De(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ps(n,Zn,gr),ei(n,Zt()),null}function Om(n,e){var t=wt;wt|=1;try{return n(e)}finally{wt=t,wt===0&&(ia=Zt()+500,mh&&gs())}}function Xs(n){es!==null&&es.tag===0&&!(wt&6)&&qo();var e=wt;wt|=1;var t=Ei.transition,i=Ct;try{if(Ei.transition=null,Ct=1,n)return n()}finally{Ct=i,Ei.transition=t,wt=e,!(wt&6)&&gs()}}function km(){oi=Go.current,Ft(Go)}function Os(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,qS(t)),jt!==null)for(t=jt.return;t!==null;){var i=t;switch(_m(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Dc();break;case 3:ta(),Ft(Qn),Ft(Dn),bm();break;case 5:Am(i);break;case 4:ta();break;case 13:Ft(Ht);break;case 19:Ft(Ht);break;case 10:Sm(i.type._context);break;case 22:case 23:km()}t=t.return}if(cn=n,jt=n=us(n.current,null),xn=oi=e,nn=0,Cl=null,Um=xh=Ws=0,Zn=al=null,Ds!==null){for(e=0;e<Ds.length;e++)if(t=Ds[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Ds=null}return n}function zy(n,e){do{var t=jt;try{if(Mm(),uc.current=Vc,Hc){for(var i=Xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Hc=!1}if(Vs=0,un=tn=Xt=null,sl=!1,Tl=0,Dm.current=null,t===null||t.return===null){nn=1,Cl=e,jt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=xn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,f=c.tag;if(!(c.mode&1)&&(f===0||f===11||f===15)){var h=c.alternate;h?(c.updateQueue=h.updateQueue,c.memoizedState=h.memoizedState,c.lanes=h.lanes):(c.updateQueue=null,c.memoizedState=null)}var d=Lg(o);if(d!==null){d.flags&=-257,Ig(d,o,a,s,e),d.mode&1&&Pg(s,u,e),e=d,l=u;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if(!(e&1)){Pg(s,u,e),zm();break e}l=Error(De(426))}}else if(Ot&&a.mode&1){var v=Lg(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Ig(v,o,a,s,e),xm(na(l,a));break e}}s=l=na(l,a),nn!==4&&(nn=2),al===null?al=[s]:al.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=Sy(s,l,e);Eg(s,p);break e;case 1:a=l;var m=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(as===null||!as.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=wy(s,a,e);Eg(s,M);break e}}s=s.return}while(s!==null)}Hy(t)}catch(T){e=T,jt===t&&t!==null&&(jt=t=t.return);continue}break}while(!0)}function By(){var n=Wc.current;return Wc.current=Vc,n===null?Vc:n}function zm(){(nn===0||nn===3||nn===2)&&(nn=4),cn===null||!(Ws&268435455)&&!(xh&268435455)||Zr(cn,xn)}function qc(n,e){var t=wt;wt|=2;var i=By();(cn!==n||xn!==e)&&(gr=null,Os(n,e));do try{_w();break}catch(r){zy(n,r)}while(!0);if(Mm(),wt=t,Wc.current=i,jt!==null)throw Error(De(261));return cn=null,xn=0,nn}function _w(){for(;jt!==null;)Gy(jt)}function xw(){for(;jt!==null&&!WM();)Gy(jt)}function Gy(n){var e=Wy(n.alternate,n,oi);n.memoizedProps=n.pendingProps,e===null?Hy(n):jt=e,Dm.current=null}function Hy(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=fw(t,e),t!==null){t.flags&=32767,jt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{nn=6,jt=null;return}}else if(t=hw(t,e,oi),t!==null){jt=t;return}if(e=e.sibling,e!==null){jt=e;return}jt=e=n}while(e!==null);nn===0&&(nn=5)}function Ps(n,e,t){var i=Ct,r=Ei.transition;try{Ei.transition=null,Ct=1,yw(n,e,t,i)}finally{Ei.transition=r,Ct=i}return null}function yw(n,e,t,i){do qo();while(es!==null);if(wt&6)throw Error(De(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(De(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(eS(n,s),n===cn&&(jt=cn=null,xn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||fu||(fu=!0,Xy(Cc,function(){return qo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ei.transition,Ei.transition=null;var o=Ct;Ct=1;var a=wt;wt|=4,Dm.current=null,pw(n,t),Fy(t,n),BS(Cd),Pc=!!bd,Cd=bd=null,n.current=t,mw(t),XM(),wt=a,Ct=o,Ei.transition=s}else n.current=t;if(fu&&(fu=!1,es=n,Yc=r),s=n.pendingLanes,s===0&&(as=null),$M(t.stateNode),ei(n,Zt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Xc)throw Xc=!1,n=$d,$d=null,n;return Yc&1&&n.tag!==0&&qo(),s=n.pendingLanes,s&1?n===Kd?ll++:(ll=0,Kd=n):ll=0,gs(),null}function qo(){if(es!==null){var n=Sx(Yc),e=Ei.transition,t=Ct;try{if(Ei.transition=null,Ct=16>n?16:n,es===null)var i=!1;else{if(n=es,es=null,Yc=0,wt&6)throw Error(De(331));var r=wt;for(wt|=4,qe=n.current;qe!==null;){var s=qe,o=s.child;if(qe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(qe=u;qe!==null;){var c=qe;switch(c.tag){case 0:case 11:case 15:ol(8,c,s)}var f=c.child;if(f!==null)f.return=c,qe=f;else for(;qe!==null;){c=qe;var h=c.sibling,d=c.return;if(Ny(c),c===u){qe=null;break}if(h!==null){h.return=d,qe=h;break}qe=d}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}qe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,qe=o;else e:for(;qe!==null;){if(s=qe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ol(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,qe=p;break e}qe=s.return}}var m=n.current;for(qe=m;qe!==null;){o=qe;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,qe=_;else e:for(o=m;qe!==null;){if(a=qe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:_h(9,a)}}catch(T){Kt(a,a.return,T)}if(a===o){qe=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,qe=M;break e}qe=a.return}}if(wt=r,gs(),tr&&typeof tr.onPostCommitFiberRoot=="function")try{tr.onPostCommitFiberRoot(ch,n)}catch{}i=!0}return i}finally{Ct=t,Ei.transition=e}}return!1}function Xg(n,e,t){e=na(t,e),e=Sy(n,e,1),n=os(n,e,1),e=Hn(),n!==null&&(Vl(n,1,e),ei(n,e))}function Kt(n,e,t){if(n.tag===3)Xg(n,n,t);else for(;e!==null;){if(e.tag===3){Xg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(as===null||!as.has(i))){n=na(t,n),n=wy(e,n,1),e=os(e,n,1),n=Hn(),e!==null&&(Vl(e,1,n),ei(e,n));break}}e=e.return}}function Mw(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Hn(),n.pingedLanes|=n.suspendedLanes&t,cn===n&&(xn&t)===t&&(nn===4||nn===3&&(xn&130023424)===xn&&500>Zt()-Fm?Os(n,0):Um|=t),ei(n,e)}function Vy(n,e){e===0&&(n.mode&1?(e=nu,nu<<=1,!(nu&130023424)&&(nu=4194304)):e=1);var t=Hn();n=Cr(n,e),n!==null&&(Vl(n,e,t),ei(n,t))}function Sw(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Vy(n,t)}function ww(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(De(314))}i!==null&&i.delete(e),Vy(n,t)}var Wy;Wy=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Qn.current)Jn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Jn=!1,cw(n,e,t);Jn=!!(n.flags&131072)}else Jn=!1,Ot&&e.flags&1048576&&$x(e,Oc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;hc(n,e),n=e.pendingProps;var r=Qo(e,Dn.current);Yo(e,t),r=Rm(null,e,i,n,r,t);var s=Pm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,jn(i)?(s=!0,Uc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Em(e),r.updater=vh,e.stateNode=r,r._reactInternals=e,Od(e,i,n,t),e=Bd(null,e,i,!0,s,t)):(e.tag=0,Ot&&s&&vm(e),Gn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(hc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Tw(i),n=Fi(i,n),r){case 0:e=zd(null,e,i,n,t);break e;case 1:e=Ug(null,e,i,n,t);break e;case 11:e=Ng(null,e,i,n,t);break e;case 14:e=Dg(null,e,i,Fi(i.type,n),t);break e}throw Error(De(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),zd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),Ug(n,e,i,r,t);case 3:e:{if(by(e),n===null)throw Error(De(387));i=e.pendingProps,s=e.memoizedState,r=s.element,ey(n,e),Bc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=na(Error(De(423)),e),e=Fg(n,e,i,t,r);break e}else if(i!==r){r=na(Error(De(424)),e),e=Fg(n,e,i,t,r);break e}else for(ci=ss(e.stateNode.containerInfo.firstChild),hi=e,Ot=!0,ki=null,t=Qx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(jo(),i===r){e=Rr(n,e,t);break e}Gn(n,e,i,t)}e=e.child}return e;case 5:return ty(e),n===null&&Dd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Rd(i,r)?o=null:s!==null&&Rd(i,s)&&(e.flags|=32),Ay(n,e),Gn(n,e,o,t),e.child;case 6:return n===null&&Dd(e),null;case 13:return Cy(n,e,t);case 4:return Tm(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ea(e,null,i,t):Gn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),Ng(n,e,i,r,t);case 7:return Gn(n,e,e.pendingProps,t),e.child;case 8:return Gn(n,e,e.pendingProps.children,t),e.child;case 12:return Gn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Nt(kc,i._currentValue),i._currentValue=o,s!==null)if(Vi(s.value,o)){if(s.children===r.children&&!Qn.current){e=Rr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=wr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Ud(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(De(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Ud(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Gn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Yo(e,t),r=Ti(r),i=i(r),e.flags|=1,Gn(n,e,i,t),e.child;case 14:return i=e.type,r=Fi(i,e.pendingProps),r=Fi(i.type,r),Dg(n,e,i,r,t);case 15:return Ey(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),hc(n,e),e.tag=1,jn(i)?(n=!0,Uc(e)):n=!1,Yo(e,t),My(e,i,r),Od(e,i,r,t),Bd(null,e,i,!0,n,t);case 19:return Ry(n,e,t);case 22:return Ty(n,e,t)}throw Error(De(156,e.tag))};function Xy(n,e){return _x(n,e)}function Ew(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Si(n,e,t,i){return new Ew(n,e,t,i)}function Bm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Tw(n){if(typeof n=="function")return Bm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===sm)return 11;if(n===om)return 14}return 2}function us(n,e){var t=n.alternate;return t===null?(t=Si(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function pc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Bm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Lo:return ks(t.children,r,s,e);case rm:o=8,r|=8;break;case ad:return n=Si(12,t,e,r|2),n.elementType=ad,n.lanes=s,n;case ld:return n=Si(13,t,e,r),n.elementType=ld,n.lanes=s,n;case ud:return n=Si(19,t,e,r),n.elementType=ud,n.lanes=s,n;case tx:return yh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case j_:o=10;break e;case ex:o=9;break e;case sm:o=11;break e;case om:o=14;break e;case Yr:o=16,i=null;break e}throw Error(De(130,n==null?n:typeof n,""))}return e=Si(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ks(n,e,t,i){return n=Si(7,n,i,e),n.lanes=t,n}function yh(n,e,t,i){return n=Si(22,n,i,e),n.elementType=tx,n.lanes=t,n.stateNode={isHidden:!1},n}function lf(n,e,t){return n=Si(6,n,null,e),n.lanes=t,n}function uf(n,e,t){return e=Si(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function Aw(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Hh(0),this.expirationTimes=Hh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Gm(n,e,t,i,r,s,o,a,l){return n=new Aw(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Si(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Em(s),n}function bw(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Po,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Yy(n){if(!n)return fs;n=n._reactInternals;e:{if(Js(n)!==n||n.tag!==1)throw Error(De(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(jn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(De(171))}if(n.tag===1){var t=n.type;if(jn(t))return Yx(n,t,e)}return e}function qy(n,e,t,i,r,s,o,a,l){return n=Gm(t,i,!0,n,r,s,o,a,l),n.context=Yy(null),t=n.current,i=Hn(),r=ls(t),s=wr(i,r),s.callback=e??null,os(t,s,r),n.current.lanes=r,Vl(n,r,i),ei(n,i),n}function Mh(n,e,t,i){var r=e.current,s=Hn(),o=ls(r);return t=Yy(t),e.context===null?e.context=t:e.pendingContext=t,e=wr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=os(r,e,o),n!==null&&(Hi(n,r,o,s),lc(n,r,o)),o}function $c(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Yg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Hm(n,e){Yg(n,e),(n=n.alternate)&&Yg(n,e)}function Cw(){return null}var $y=typeof reportError=="function"?reportError:function(n){console.error(n)};function Vm(n){this._internalRoot=n}Sh.prototype.render=Vm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(De(409));Mh(n,e,null,null)};Sh.prototype.unmount=Vm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Xs(function(){Mh(null,n,null,null)}),e[br]=null}};function Sh(n){this._internalRoot=n}Sh.prototype.unstable_scheduleHydration=function(n){if(n){var e=Tx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Kr.length&&e!==0&&e<Kr[t].priority;t++);Kr.splice(t,0,n),t===0&&bx(n)}};function Wm(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function wh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function qg(){}function Rw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=$c(o);s.call(u)}}var o=qy(e,i,n,0,null,!1,!1,"",qg);return n._reactRootContainer=o,n[br]=o.current,yl(n.nodeType===8?n.parentNode:n),Xs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=$c(l);a.call(u)}}var l=Gm(n,0,!1,null,null,!1,!1,"",qg);return n._reactRootContainer=l,n[br]=l.current,yl(n.nodeType===8?n.parentNode:n),Xs(function(){Mh(e,l,t,i)}),l}function Eh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=$c(o);a.call(l)}}Mh(e,o,n,r)}else o=Rw(t,e,n,r,i);return $c(o)}wx=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Xa(e.pendingLanes);t!==0&&(um(e,t|1),ei(e,Zt()),!(wt&6)&&(ia=Zt()+500,gs()))}break;case 13:Xs(function(){var i=Cr(n,1);if(i!==null){var r=Hn();Hi(i,n,1,r)}}),Hm(n,1)}};cm=function(n){if(n.tag===13){var e=Cr(n,134217728);if(e!==null){var t=Hn();Hi(e,n,134217728,t)}Hm(n,134217728)}};Ex=function(n){if(n.tag===13){var e=ls(n),t=Cr(n,e);if(t!==null){var i=Hn();Hi(t,n,e,i)}Hm(n,e)}};Tx=function(){return Ct};Ax=function(n,e){var t=Ct;try{return Ct=n,e()}finally{Ct=t}};xd=function(n,e,t){switch(e){case"input":if(fd(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=ph(i);if(!r)throw Error(De(90));ix(i),fd(i,r)}}}break;case"textarea":sx(n,t);break;case"select":e=t.value,e!=null&&Ho(n,!!t.multiple,e,!1)}};fx=Om;dx=Xs;var Pw={usingClientEntryPoint:!1,Events:[Xl,Uo,ph,cx,hx,Om]},ba={findFiberByHostInstance:Ns,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Lw={bundleType:ba.bundleType,version:ba.version,rendererPackageName:ba.rendererPackageName,rendererConfig:ba.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Lr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=gx(n),n===null?null:n.stateNode},findFiberByHostInstance:ba.findFiberByHostInstance||Cw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var du=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!du.isDisabled&&du.supportsFiber)try{ch=du.inject(Lw),tr=du}catch{}}mi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Pw;mi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wm(e))throw Error(De(200));return bw(n,e,null,t)};mi.createRoot=function(n,e){if(!Wm(n))throw Error(De(299));var t=!1,i="",r=$y;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Gm(n,1,!1,null,null,t,!1,i,r),n[br]=e.current,yl(n.nodeType===8?n.parentNode:n),new Vm(e)};mi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(De(188)):(n=Object.keys(n).join(","),Error(De(268,n)));return n=gx(e),n=n===null?null:n.stateNode,n};mi.flushSync=function(n){return Xs(n)};mi.hydrate=function(n,e,t){if(!wh(e))throw Error(De(200));return Eh(null,n,e,!0,t)};mi.hydrateRoot=function(n,e,t){if(!Wm(n))throw Error(De(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=$y;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=qy(e,null,n,1,t??null,r,!1,s,o),n[br]=e.current,yl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Sh(e)};mi.render=function(n,e,t){if(!wh(e))throw Error(De(200));return Eh(null,n,e,!1,t)};mi.unmountComponentAtNode=function(n){if(!wh(n))throw Error(De(40));return n._reactRootContainer?(Xs(function(){Eh(null,null,n,!1,function(){n._reactRootContainer=null,n[br]=null})}),!0):!1};mi.unstable_batchedUpdates=Om;mi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!wh(t))throw Error(De(200));if(n==null||n._reactInternals===void 0)throw Error(De(38));return Eh(n,e,t,!1,i)};mi.version="18.3.1-next-f1338f8080-20240426";function Ky(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ky)}catch(n){console.error(n)}}Ky(),K_.exports=mi;var Iw=K_.exports,Zy,$g=Iw;Zy=$g.createRoot,$g.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xm="187",Nw=0,Kg=1,Dw=2,mc=1,Jy=2,qa=3,Ys=0,Nn=1,kt=2,zs=0,ul=1,ra=2,Zg=3,Jg=4,Uw=5,To=100,Fw=101,Ow=102,kw=103,zw=104,Bw=200,Gw=201,Hw=202,Vw=203,Qy=204,jy=205,Ww=206,Xw=207,Yw=208,qw=209,$w=210,Kw=211,Zw=212,Jw=213,Qw=214,Qd=0,jd=1,ep=2,Rl=3,tp=4,np=5,ip=6,rp=7,Th=0,jw=1,eE=2,Er=0,Ym=1,qm=2,$m=3,Ah=4,Km=5,Zm=6,Jm=7,e1=300,sa=301,Pl=302,cf=303,hf=304,Ll=1e3,yr=1001,sp=1002,gn=1003,tE=1004,pu=1005,vn=1006,ff=1007,Mr=1008,li=1009,t1=1010,n1=1011,Il=1012,Qm=1013,ir=1014,zi=1015,Vn=1016,jm=1017,e0=1018,oa=1020,i1=35902,r1=35899,s1=1021,o1=1022,wi=1023,ds=1026,ts=1027,t0=1028,n0=1029,qs=1030,i0=1031,r0=1033,gc=33776,vc=33777,_c=33778,xc=33779,op=35840,ap=35841,lp=35842,up=35843,cp=36196,hp=37492,fp=37496,dp=37488,pp=37489,Kc=37490,mp=37491,gp=37808,vp=37809,_p=37810,xp=37811,yp=37812,Mp=37813,Sp=37814,wp=37815,Ep=37816,Tp=37817,Ap=37818,bp=37819,Cp=37820,Rp=37821,Pp=36492,Lp=36494,Ip=36495,Np=36283,Dp=36284,Zc=36285,Up=36286,nE=3200,aa=0,iE=1,Jr="",Kn="srgb",Jc="srgb-linear",Qc="linear",At="srgb",df=7680,rE=519,sE=512,oE=513,aE=514,a1=515,lE=516,uE=517,l1=518,u1=519,c1=35044,Bs=35048,Qg="300 es",Bi=2e3,Nl=2001;function cE(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function jc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hE(){const n=jc("canvas");return n.style.display="block",n}const jg={};function eh(...n){const e="THREE."+n.shift();console.log(e,...n)}function h1(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=h1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function St(...n){n=h1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yc(...n){const e=n.join(" ");e in jg||(jg[e]=!0,rt(...n))}function fE(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const dE={[Qd]:Qd,[ep]:ip,[tp]:tp,[Rl]:np,[jd]:jd,[ip]:ep,[rp]:rp,[np]:Rl};class Qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=Math.PI/180,Fp=180/Math.PI;function vs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function pE(n,e){return(n%e+e)%e}function mf(n,e,t){return(1-t)*n+t*e}function mE(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function f1(n,e){if(e.constructor===Float32Array)return n;const t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function d1(n,e){if(e.constructor===Float32Array)return n;const t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const D0=class D0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};D0.prototype.isVector2=!0;let Me=D0;class Un{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],f=i[r+3],h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(f!==x||l!==h||u!==d||c!==g){let v=l*h+u*d+c*g+f*x;v<0&&(h=-h,d=-d,g=-g,x=-x,v=-v);let p=1-a;if(v<.9995){const m=Math.acos(v),_=Math.sin(m);p=Math.sin(p*m)/_,a=Math.sin(a*m)/_,l=l*p+h*a,u=u*p+d*a,c=c*p+g*a,f=f*p+x*a}else{l=l*p+h*a,u=u*p+d*a,c=c*p+g*a,f=f*p+x*a;const m=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=m,u*=m,c*=m,f*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+c*f+l*d-u*h,e[t+1]=l*g+c*h+u*f-a*d,e[t+2]=u*g+c*d+a*h-l*f,e[t+3]=c*g-a*f-l*h-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),f=a(s/2),h=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*c*f+u*d*g,this._y=u*d*f-h*c*g,this._z=u*c*g+h*d*f,this._w=u*c*f-h*d*g;break;case"YXZ":this._x=h*c*f+u*d*g,this._y=u*d*f-h*c*g,this._z=u*c*g-h*d*f,this._w=u*c*f+h*d*g;break;case"ZXY":this._x=h*c*f-u*d*g,this._y=u*d*f+h*c*g,this._z=u*c*g+h*d*f,this._w=u*c*f-h*d*g;break;case"ZYX":this._x=h*c*f-u*d*g,this._y=u*d*f+h*c*g,this._z=u*c*g-h*d*f,this._w=u*c*f+h*d*g;break;case"YZX":this._x=h*c*f+u*d*g,this._y=u*d*f+h*c*g,this._z=u*c*g-h*d*f,this._w=u*c*f-h*d*g;break;case"XZY":this._x=h*c*f-u*d*g,this._y=u*d*f-h*c*g,this._z=u*c*g+h*d*f,this._w=u*c*f+h*d*g;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],f=t[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-u)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(c-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+u)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-u)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const U0=class U0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ev.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ev.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*u+o*f-a*c,this.y=i+l*c+a*u-s*f,this.z=r+l*f+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gf.copy(this).projectOnVector(e),this.sub(gf)}reflect(e){return this.sub(gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};U0.prototype.isVector3=!0;let R=U0;const gf=new R,ev=new Un,F0=class F0{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],h=i[2],d=i[5],g=i[8],x=r[0],v=r[3],p=r[6],m=r[1],_=r[4],M=r[7],T=r[2],w=r[5],y=r[8];return s[0]=o*x+a*m+l*T,s[3]=o*v+a*_+l*w,s[6]=o*p+a*M+l*y,s[1]=u*x+c*m+f*T,s[4]=u*v+c*_+f*w,s[7]=u*p+c*M+f*y,s[2]=h*x+d*m+g*T,s[5]=h*v+d*_+g*w,s[8]=h*p+d*M+g*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*o-a*u,h=a*l-c*s,d=u*s-o*l,g=t*f+i*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=f*x,e[1]=(r*u-c*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(c*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-u*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return yc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vf.makeScale(e,t)),this}rotate(e){return yc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vf.makeRotation(-e)),this}translate(e,t){return yc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};F0.prototype.isMatrix3=!0;let lt=F0;const vf=new lt,tv=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nv=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gE(){const n={enabled:!0,workingColorSpace:Jc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=$o(r.r),r.g=$o(r.g),r.b=$o(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Jr?Qc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jc]:{primaries:e,whitePoint:i,transfer:Qc,toXYZ:tv,fromXYZ:nv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:tv,fromXYZ:nv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),n}const yt=gE();function Tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let io;class vE{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{io===void 0&&(io=jc("canvas")),io.width=e.width,io.height=e.height;const r=io.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=io}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=jc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Tr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tr(t[i]/255)*255):t[i]=Tr(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _E=0;class s0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_E++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_f(r[o].image)):s.push(_f(r[o]))}else s=_f(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function _f(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vE.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}let xE=0;const xf=new R;class yn extends Qs{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,i=yr,r=yr,s=vn,o=Mr,a=wi,l=li,u=yn.DEFAULT_ANISOTROPY,c=Jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xE++}),this.uuid=vs(),this.name="",this.source=new s0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xf).x}get height(){return this.source.getSize(xf).y}get depth(){return this.source.getSize(xf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==e1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ll:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case sp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ll:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case sp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=e1;yn.DEFAULT_ANISOTROPY=1;const O0=class O0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],f=l[8],h=l[1],d=l[5],g=l[9],x=l[2],v=l[6],p=l[10];if(Math.abs(c-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-v)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+v)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(u+1)/2,M=(d+1)/2,T=(p+1)/2,w=(c+h)/4,y=(f+x)/4,S=(g+v)/4;return _>M&&_>T?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=y/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=y/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(f-x)*(f-x)+(h-c)*(h-c));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(f-x)/m,this.z=(h-c)/m,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};O0.prototype.isVector4=!0;let zt=O0;class yE extends Qs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new yn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new s0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends yE{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class p1 extends yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ME extends yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const lh=class lh{constructor(e,t,i,r,s,o,a,l,u,c,f,h,d,g,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,f,h,d,g,x,v)}set(e,t,i,r,s,o,a,l,u,c,f,h,d,g,x,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lh().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),s=1/ro.setFromMatrixColumn(e,1).length(),o=1/ro.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*c,d=o*f,g=a*c,x=a*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=d+g*u,t[5]=h-x*u,t[9]=-a*l,t[2]=x-h*u,t[6]=g+d*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*c,d=l*f,g=u*c,x=u*f;t[0]=h+x*a,t[4]=g*a-d,t[8]=o*u,t[1]=o*f,t[5]=o*c,t[9]=-a,t[2]=d*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*c,d=l*f,g=u*c,x=u*f;t[0]=h-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*c,t[9]=x-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*c,d=o*f,g=a*c,x=a*f;t[0]=l*c,t[4]=g*u-d,t[8]=h*u+x,t[1]=l*f,t[5]=x*u+h,t[9]=d*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,d=o*u,g=a*l,x=a*u;t[0]=l*c,t[4]=x-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*f+g,t[10]=h-x*f}else if(e.order==="XZY"){const h=o*l,d=o*u,g=a*l,x=a*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=h*f+x,t[5]=o*c,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*c,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(SE,e,wE)}lookAt(e,t,i){const r=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Fr.crossVectors(i,ri),Fr.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Fr.crossVectors(i,ri)),Fr.normalize(),mu.crossVectors(ri,Fr),r[0]=Fr.x,r[4]=mu.x,r[8]=ri.x,r[1]=Fr.y,r[5]=mu.y,r[9]=ri.y,r[2]=Fr.z,r[6]=mu.z,r[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],h=i[9],d=i[13],g=i[2],x=i[6],v=i[10],p=i[14],m=i[3],_=i[7],M=i[11],T=i[15],w=r[0],y=r[4],S=r[8],P=r[12],C=r[1],I=r[5],N=r[9],W=r[13],L=r[2],z=r[6],j=r[10],B=r[14],q=r[3],H=r[7],K=r[11],$=r[15];return s[0]=o*w+a*C+l*L+u*q,s[4]=o*y+a*I+l*z+u*H,s[8]=o*S+a*N+l*j+u*K,s[12]=o*P+a*W+l*B+u*$,s[1]=c*w+f*C+h*L+d*q,s[5]=c*y+f*I+h*z+d*H,s[9]=c*S+f*N+h*j+d*K,s[13]=c*P+f*W+h*B+d*$,s[2]=g*w+x*C+v*L+p*q,s[6]=g*y+x*I+v*z+p*H,s[10]=g*S+x*N+v*j+p*K,s[14]=g*P+x*W+v*B+p*$,s[3]=m*w+_*C+M*L+T*q,s[7]=m*y+_*I+M*z+T*H,s[11]=m*S+_*N+M*j+T*K,s[15]=m*P+_*W+M*B+T*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],h=e[10],d=e[14],g=e[3],x=e[7],v=e[11],p=e[15],m=l*d-u*h,_=a*d-u*f,M=a*h-l*f,T=o*d-u*c,w=o*h-l*c,y=o*f-a*c;return t*(x*m-v*_+p*M)-i*(g*m-v*T+p*w)+r*(g*_-x*T+p*y)-s*(g*M-x*w+v*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],h=e[10],d=e[11],g=e[12],x=e[13],v=e[14],p=e[15],m=t*a-i*o,_=t*l-r*o,M=t*u-s*o,T=i*l-r*a,w=i*u-s*a,y=r*u-s*l,S=c*x-f*g,P=c*v-h*g,C=c*p-d*g,I=f*v-h*x,N=f*p-d*x,W=h*p-d*v,L=m*W-_*N+M*I+T*C-w*P+y*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/L;return e[0]=(a*W-l*N+u*I)*z,e[1]=(r*N-i*W-s*I)*z,e[2]=(x*y-v*w+p*T)*z,e[3]=(h*w-f*y-d*T)*z,e[4]=(l*C-o*W-u*P)*z,e[5]=(t*W-r*C+s*P)*z,e[6]=(v*M-g*y-p*_)*z,e[7]=(c*y-h*M+d*_)*z,e[8]=(o*N-a*C+u*S)*z,e[9]=(i*C-t*N-s*S)*z,e[10]=(g*w-x*M+p*m)*z,e[11]=(f*M-c*w-d*m)*z,e[12]=(a*P-o*I-l*S)*z,e[13]=(t*I-i*P+r*S)*z,e[14]=(x*_-g*T-v*m)*z,e[15]=(c*T-f*_+h*m)*z,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,f=a+a,h=s*u,d=s*c,g=s*f,x=o*c,v=o*f,p=a*f,m=l*u,_=l*c,M=l*f,T=i.x,w=i.y,y=i.z;return r[0]=(1-(x+p))*T,r[1]=(d+M)*T,r[2]=(g-_)*T,r[3]=0,r[4]=(d-M)*w,r[5]=(1-(h+p))*w,r[6]=(v+m)*w,r[7]=0,r[8]=(g+_)*y,r[9]=(v-m)*y,r[10]=(1-(h+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ro.set(r[0],r[1],r[2]).length();const a=ro.set(r[4],r[5],r[6]).length(),l=ro.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ii.copy(this);const u=1/o,c=1/a,f=1/l;return Ii.elements[0]*=u,Ii.elements[1]*=u,Ii.elements[2]*=u,Ii.elements[4]*=c,Ii.elements[5]*=c,Ii.elements[6]*=c,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,t.setFromRotationMatrix(Ii),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Bi,l=!1){const u=this.elements,c=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Bi)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Nl)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Bi,l=!1){const u=this.elements,c=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r);let g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Bi)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Nl)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};lh.prototype.isMatrix4=!0;let gt=lh;const ro=new R,Ii=new gt,SE=new R(0,0,0),wE=new R(1,1,1),Fr=new R,mu=new R,ri=new R,iv=new gt,rv=new Un;class Wi{constructor(e=0,t=0,i=0,r=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return iv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rv.setFromEuler(this),this.setFromQuaternion(rv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class m1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let EE=0;const sv=new R,so=new Un,lr=new gt,gu=new R,Ca=new R,TE=new R,AE=new Un,ov=new R(1,0,0),av=new R(0,1,0),lv=new R(0,0,1),uv={type:"added"},bE={type:"removed"},oo={type:"childadded",child:null},yf={type:"childremoved",child:null};class Yt extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new R,t=new Wi,i=new Un,r=new R(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new lt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new m1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(ov,e)}rotateY(e){return this.rotateOnAxis(av,e)}rotateZ(e){return this.rotateOnAxis(lv,e)}translateOnAxis(e,t){return sv.copy(e).applyQuaternion(this.quaternion),this.position.add(sv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ov,e)}translateY(e){return this.translateOnAxis(av,e)}translateZ(e){return this.translateOnAxis(lv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gu.copy(e):gu.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Ca,gu,this.up):lr.lookAt(gu,Ca,this.up),this.quaternion.setFromRotationMatrix(lr),r&&(lr.extractRotation(r.matrixWorld),so.setFromRotationMatrix(lr),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(St("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uv),oo.child=e,this.dispatchEvent(oo),oo.child=null):St("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bE),yf.child=e,this.dispatchEvent(yf),yf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uv),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,TE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,AE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yt.DEFAULT_UP=new R(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class _n extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const CE={type:"move"};class Mf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,i),p=this._getHandJoint(u,x);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],h=c.position.distanceTo(f.position),d=.02,g=.005;u.inputState.pinching&&h>d+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=d-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(CE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const g1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},vu={h:0,s:0,l:0};function Sf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=yt.workingColorSpace){if(e=pE(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Sf(o,s,e+1/3),this.g=Sf(o,s,e),this.b=Sf(o,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Kn){function i(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){const i=g1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=$o(e.r),this.g=$o(e.g),this.b=$o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return yt.workingToColorSpace(Pn.copy(this),e),Math.round(mt(Pn.r*255,0,255))*65536+Math.round(mt(Pn.g*255,0,255))*256+Math.round(mt(Pn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Pn.copy(this),t);const i=Pn.r,r=Pn.g,s=Pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Kn){yt.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,i=Pn.g,r=Pn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(vu);const i=mf(Or.h,vu.h,t),r=mf(Or.s,vu.s,t),s=mf(Or.l,vu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new ye;ye.NAMES=g1;class o0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new o0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class a0 extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ni=new R,ur=new R,wf=new R,cr=new R,ao=new R,lo=new R,cv=new R,Ef=new R,Tf=new R,Af=new R,bf=new zt,Cf=new zt,Rf=new zt;class Mi{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ni.subVectors(e,t),r.cross(Ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ni.subVectors(r,t),ur.subVectors(i,t),wf.subVectors(e,t);const o=Ni.dot(Ni),a=Ni.dot(ur),l=Ni.dot(wf),u=ur.dot(ur),c=ur.dot(wf),f=o*u-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(u*l-a*c)*h,g=(o*c-a*l)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(o,cr.y),l.addScaledVector(a,cr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return bf.setScalar(0),Cf.setScalar(0),Rf.setScalar(0),bf.fromBufferAttribute(e,t),Cf.fromBufferAttribute(e,i),Rf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(bf,s.x),o.addScaledVector(Cf,s.y),o.addScaledVector(Rf,s.z),o}static isFrontFacing(e,t,i,r){return Ni.subVectors(i,t),ur.subVectors(e,t),Ni.cross(ur).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),Ni.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Mi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;ao.subVectors(r,i),lo.subVectors(s,i),Ef.subVectors(e,i);const l=ao.dot(Ef),u=lo.dot(Ef);if(l<=0&&u<=0)return t.copy(i);Tf.subVectors(e,r);const c=ao.dot(Tf),f=lo.dot(Tf);if(c>=0&&f<=c)return t.copy(r);const h=l*f-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(ao,o);Af.subVectors(e,s);const d=ao.dot(Af),g=lo.dot(Af);if(g>=0&&d<=g)return t.copy(s);const x=d*u-l*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(lo,a);const v=c*g-d*f;if(v<=0&&f-c>=0&&d-g>=0)return cv.subVectors(s,r),a=(f-c)/(f-c+(d-g)),t.copy(r).addScaledVector(cv,a);const p=1/(v+x+h);return o=x*p,a=h*p,t.copy(i).addScaledVector(ao,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ir{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(s,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_u.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_u.copy(i.boundingBox)),_u.applyMatrix4(e.matrixWorld),this.union(_u)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),xu.subVectors(this.max,Ra),uo.subVectors(e.a,Ra),co.subVectors(e.b,Ra),ho.subVectors(e.c,Ra),kr.subVectors(co,uo),zr.subVectors(ho,co),Es.subVectors(uo,ho);let t=[0,-kr.z,kr.y,0,-zr.z,zr.y,0,-Es.z,Es.y,kr.z,0,-kr.x,zr.z,0,-zr.x,Es.z,0,-Es.x,-kr.y,kr.x,0,-zr.y,zr.x,0,-Es.y,Es.x,0];return!Pf(t,uo,co,ho,xu)||(t=[1,0,0,0,1,0,0,0,1],!Pf(t,uo,co,ho,xu))?!1:(yu.crossVectors(kr,zr),t=[yu.x,yu.y,yu.z],Pf(t,uo,co,ho,xu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hr=[new R,new R,new R,new R,new R,new R,new R,new R],Di=new R,_u=new Ir,uo=new R,co=new R,ho=new R,kr=new R,zr=new R,Es=new R,Ra=new R,xu=new R,yu=new R,Ts=new R;function Pf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ts.fromArray(n,s);const a=r.x*Math.abs(Ts.x)+r.y*Math.abs(Ts.y)+r.z*Math.abs(Ts.z),l=e.dot(Ts),u=t.dot(Ts),c=i.dot(Ts);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Qt=new R,Mu=new Me;let RE=0;class bt extends Qs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:RE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=c1,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mu.fromBufferAttribute(this,t),Mu.applyMatrix3(e),this.setXY(t,Mu.x,Mu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):f1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):d1(e,this.array)}}class v1 extends bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class _1 extends bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ze extends bt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const PE=new Ir,Pa=new R,Lf=new R;class _s{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):PE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);const t=Pa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(Lf)),this.expandByPoint(Pa.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let LE=0;const _i=new gt,If=new Yt,fo=new R,si=new Ir,La=new Ir,ln=new R;class ft extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cE(e)?_1:v1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new lt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return If.lookAt(e),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];si.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&St('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];La.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(si.min,La.min),si.expandByPoint(ln),ln.addVectors(si.max,La.max),si.expandByPoint(ln)):(si.expandByPoint(La.min),si.expandByPoint(La.max))}si.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)ln.fromBufferAttribute(a,u),l&&(fo.fromBufferAttribute(e,u),ln.add(fo)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&St('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){St("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new bt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new R,l[P]=new R;const c=new R,f=new R,h=new R,d=new Me,g=new Me,x=new Me,v=new R,p=new R;function m(P,C,I){u[P]=u[C]=u[I]=1,c.fromBufferAttribute(i,P),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,I),d.fromBufferAttribute(s,P),g.fromBufferAttribute(s,C),x.fromBufferAttribute(s,I),f.sub(c),h.sub(c),g.sub(d),x.sub(d);const N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(v.copy(f).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(N),p.copy(h).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(N),a[P].add(v),a[C].add(v),a[I].add(v),l[P].add(p),l[C].add(p),l[I].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,C=_.length;P<C;++P){const I=_[P],N=I.start,W=I.count;for(let L=N,z=N+W;L<z;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new R,T=new R,w=new R,y=new R;function S(P){w.fromBufferAttribute(r,P),y.copy(w);const C=a[P];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),T.crossVectors(y,C);const N=T.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,N)}for(let P=0,C=i.count;P<C;++P)u[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new R,s=new R,o=new R,a=new R,l=new R,u=new R,c=new R,f=new R;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),x=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,h=new u.constructor(l.length*c);let d=0,g=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*c;for(let p=0;p<c;p++)h[g++]=u[d++]}return new bt(h,c,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ft,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,f=u.length;c<f;c++){const h=u[c],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,h=u.length;f<h;f++){const d=u[f];c.push(d.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],f=s[u];for(let h=0,d=f.length;h<d;h++)c.push(f[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class IE{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=c1,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=hv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=hv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function hv(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=vs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const On=new R;class th{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?bh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){eh("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new th(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){eh("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):f1(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):d1(e,this.data.array)}}const Nf=new R,NE=new R,DE=new lt;class $r{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Nf.subVectors(i,t).cross(NE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Nf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||DE.getNormalMatrix(e),r=this.coplanarPoint(Nf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let UE=0;class Xi extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:UE++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=ul,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qy,this.blendDst=jy,this.blendEquation=To,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=df,this.stencilZFail=df,this.stencilZPass=df,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $r().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class l0 extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let po;const Ia=new R,mo=new R,go=new R,vo=new Me,Na=new Me,x1=new gt,Su=new R,Da=new R,wu=new R,fv=new Me,Df=new Me,dv=new Me;class y1 extends Yt{constructor(e=new l0){if(super(),this.isSprite=!0,this.type="Sprite",po===void 0){po=new ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new IE(t,5);po.setIndex([0,1,2,0,2,3]),po.setAttribute("position",new th(i,3,0,!1)),po.setAttribute("uv",new th(i,2,3,!1))}this.geometry=po,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&St('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mo.setFromMatrixScale(this.matrixWorld),x1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),go.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mo.multiplyScalar(-go.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Eu(Su.set(-.5,-.5,0),go,o,mo,r,s),Eu(Da.set(.5,-.5,0),go,o,mo,r,s),Eu(wu.set(.5,.5,0),go,o,mo,r,s),fv.set(0,0),Df.set(1,0),dv.set(1,1);let a=e.ray.intersectTriangle(Su,Da,wu,!1,Ia);if(a===null&&(Eu(Da.set(-.5,.5,0),go,o,mo,r,s),Df.set(0,1),a=e.ray.intersectTriangle(Su,wu,Da,!1,Ia),a===null))return;const l=e.ray.origin.distanceTo(Ia);l<e.near||l>e.far||t.push({distance:l,point:Ia.clone(),uv:Mi.getInterpolation(Ia,Su,Da,wu,fv,Df,dv,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Eu(n,e,t,i,r,s){vo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Na.x=s*vo.x-r*vo.y,Na.y=r*vo.x+s*vo.y):Na.copy(vo),n.copy(e),n.x+=Na.x,n.y+=Na.y,n.applyMatrix4(x1)}const fr=new R,Uf=new R,Tu=new R,Au=new R;class u0{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Uf.copy(e).add(t).multiplyScalar(.5),Tu.copy(t).sub(e).normalize(),Au.copy(this.origin).sub(Uf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Tu),a=Au.dot(this.direction),l=-Au.dot(Tu),u=Au.lengthSq(),c=Math.abs(1-o*o);let f,h,d,g;if(c>0)if(f=o*l-a,h=o*a-l,g=s*c,f>=0)if(h>=-g)if(h<=g){const x=1/c;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+u}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+u;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+u;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+u):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+u):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+u);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Uf).addScaledVector(Tu,h),d}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,g=t.x-o.x,x=t.y-o.y,v=t.z-o.z,p=i.x-o.x,m=i.y-o.y,_=i.z-o.z,M=Math.abs(l),T=Math.abs(u),w=Math.abs(c);let y,S,P,C,I,N,W,L,z,j,B,q;if(M>=T&&M>=w?(P=l,N=f,z=g,q=p,l>=0?(y=u,S=c,C=h,I=d,W=x,L=v,j=m,B=_):(y=c,S=u,C=d,I=h,W=v,L=x,j=_,B=m)):T>=w?(P=u,N=h,z=x,q=m,u>=0?(y=c,S=l,C=d,I=f,W=v,L=g,j=_,B=p):(y=l,S=c,C=f,I=d,W=g,L=v,j=p,B=_)):(P=c,N=d,z=v,q=_,c>=0?(y=l,S=u,C=f,I=h,W=g,L=x,j=p,B=m):(y=u,S=l,C=h,I=f,W=x,L=g,j=m,B=p)),P===0)return null;const H=y/P,K=S/P,$=1/P,we=C-H*N,He=I-K*N,Z=W-H*z,Se=L-K*z,ve=j-H*q,be=B-K*q,Ce=ve*Se-be*Z,Ee=we*be-He*ve,te=Z*He-Se*we;if(r){if(Ce<0||Ee<0||te<0)return null}else if((Ce<0||Ee<0||te<0)&&(Ce>0||Ee>0||te>0))return null;const V=Ce+Ee+te;if(V===0)return null;const ne=$*(Ce*N+Ee*z+te*q);return(V>0?ne<0:ne>0)?null:this.at(ne/V,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $s extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pv=new gt,As=new u0,bu=new _s,mv=new R,Cu=new R,Ru=new R,Pu=new R,Ff=new R,Lu=new R,gv=new R,Iu=new R;class ot extends Yt{constructor(e=new ft,t=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Lu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],f=s[l];c!==0&&(Ff.fromBufferAttribute(f,e),o?Lu.addScaledVector(Ff,c):Lu.addScaledVector(Ff.sub(t),c))}t.add(Lu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bu.copy(i.boundingSphere),bu.applyMatrix4(s),As.copy(e.ray).recast(e.near),!(bu.containsPoint(As.origin)===!1&&(As.intersectSphere(bu,mv)===null||As.origin.distanceToSquared(mv)>(e.far-e.near)**2))&&(pv.copy(s).invert(),As.copy(e.ray).applyMatrix4(pv),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){const v=h[g],p=o[v.materialIndex],m=Math.max(v.start,d.start),_=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let M=m,T=_;M<T;M+=3){const w=a.getX(M),y=a.getX(M+1),S=a.getX(M+2);r=Nu(this,p,e,i,u,c,f,w,y,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let v=g,p=x;v<p;v+=3){const m=a.getX(v),_=a.getX(v+1),M=a.getX(v+2);r=Nu(this,o,e,i,u,c,f,m,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){const v=h[g],p=o[v.materialIndex],m=Math.max(v.start,d.start),_=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let M=m,T=_;M<T;M+=3){const w=M,y=M+1,S=M+2;r=Nu(this,p,e,i,u,c,f,w,y,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let v=g,p=x;v<p;v+=3){const m=v,_=v+1,M=v+2;r=Nu(this,o,e,i,u,c,f,m,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function FE(n,e,t,i,r,s,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ys,a),l===null)return null;Iu.copy(a),Iu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Iu);return u<t.near||u>t.far?null:{distance:u,point:Iu.clone(),object:n}}function Nu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Cu),n.getVertexPosition(l,Ru),n.getVertexPosition(u,Pu);const c=FE(n,e,t,i,Cu,Ru,Pu,gv);if(c){const f=new R;Mi.getBarycoord(gv,Cu,Ru,Pu,f),r&&(c.uv=Mi.getInterpolatedAttribute(r,a,l,u,f,new Me)),s&&(c.uv1=Mi.getInterpolatedAttribute(s,a,l,u,f,new Me)),o&&(c.normal=Mi.getInterpolatedAttribute(o,a,l,u,f,new R),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new R,materialIndex:0};Mi.getNormal(Cu,Ru,Pu,h.normal),c.face=h,c.barycoord=f}return c}class Ch extends yn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=gn,c=gn,f,h){super(null,o,a,l,u,c,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class la extends bt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _o=new gt,vv=new gt,Du=[],_v=new Ir,OE=new gt,Ua=new ot,Fa=new _s;class pn extends ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,OE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ir),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),_v.copy(e.boundingBox).applyMatrix4(_o),this.boundingBox.union(_v)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),Fa.copy(e.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(Fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(i),e.ray.intersectsSphere(Fa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_o),vv.multiplyMatrices(i,_o),Ua.matrixWorld=vv,Ua.raycast(e,Du);for(let o=0,a=Du.length;o<a;o++){const l=Du[o];l.instanceId=s,l.object=this,t.push(l)}Du.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ch(new Float32Array(r*this.count),r,this.count,t0,zi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bs=new _s,kE=new Me(.5,.5),Uu=new R;class Dl{constructor(e=new $r,t=new $r,i=new $r,r=new $r,s=new $r,o=new $r){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],f=s[5],h=s[6],d=s[7],g=s[8],x=s[9],v=s[10],p=s[11],m=s[12],_=s[13],M=s[14],T=s[15];if(r[0].setComponents(u-o,d-c,p-g,T-m).normalize(),r[1].setComponents(u+o,d+c,p+g,T+m).normalize(),r[2].setComponents(u+a,d+f,p+x,T+_).normalize(),r[3].setComponents(u-a,d-f,p-x,T-_).normalize(),i)r[4].setComponents(l,h,v,M).normalize(),r[5].setComponents(u-l,d-h,p-v,T-M).normalize();else if(r[4].setComponents(u-l,d-h,p-v,T-M).normalize(),t===Bi)r[5].setComponents(u+l,d+h,p+v,T+M).normalize();else if(t===Nl)r[5].setComponents(l,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);const t=kE.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Uu.x=r.normal.x>0?e.max.x:e.min.x,Uu.y=r.normal.y>0?e.max.y:e.min.y,Uu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xv=new gt;class c0{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];xv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Dl),i[r].setFromProjectionMatrix(xv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Dl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new c0().copy(this)}}class zE extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const nh=new R,ih=new R,yv=new gt,Oa=new u0,Fu=new _s,Of=new R,Mv=new R;class BE extends Yt{constructor(e=new ft,t=new zE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)nh.fromBufferAttribute(t,r-1),ih.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=nh.distanceTo(ih);e.setAttribute("lineDistance",new ze(i,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fu.copy(i.boundingSphere),Fu.applyMatrix4(r),Fu.radius+=s,e.ray.intersectsSphere(Fu)===!1)return;yv.copy(r).invert(),Oa.copy(e.ray).applyMatrix4(yv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let x=d,v=g-1;x<v;x+=u){const p=c.getX(x),m=c.getX(x+1),_=Ou(this,e,Oa,l,p,m,x);_&&t.push(_)}if(this.isLineLoop){const x=c.getX(g-1),v=c.getX(d),p=Ou(this,e,Oa,l,x,v,g-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,v=g-1;x<v;x+=u){const p=Ou(this,e,Oa,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Ou(this,e,Oa,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ou(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(nh.fromBufferAttribute(a,r),ih.fromBufferAttribute(a,s),t.distanceSqToSegment(nh,ih,Of,Mv)>i)return;Of.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Of);if(!(u<e.near||u>e.far))return{distance:u,point:Mv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Sv=new R,wv=new R;class GE extends BE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Sv.fromBufferAttribute(t,r),wv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Sv.distanceTo(wv);e.setAttribute("lineDistance",new ze(i,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class HE extends Xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ev=new gt,Op=new u0,ku=new _s,zu=new R;class kp extends Yt{constructor(e=new ft,t=new HE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ku.copy(i.boundingSphere),ku.applyMatrix4(r),ku.radius+=s,e.ray.intersectsSphere(ku)===!1)return;Ev.copy(r).invert(),Op.copy(e.ray).applyMatrix4(Ev);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,f=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=h,x=d;g<x;g++){const v=u.getX(g);zu.fromBufferAttribute(f,v),Tv(zu,v,l,r,e,t,this)}}else{const h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=h,x=d;g<x;g++)zu.fromBufferAttribute(f,g),Tv(zu,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Tv(n,e,t,i,r,s,o){const a=Op.distanceSqToPoint(n);if(a<t){const l=new R;Op.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class M1 extends yn{constructor(e=[],t=sa,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class VE extends yn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ua extends yn{constructor(e,t,i=ir,r,s,o,a=gn,l=gn,u,c=ds,f=1){if(c!==ds&&c!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new s0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class S1 extends ua{constructor(e,t=ir,i=sa,r,s,o=gn,a=gn,l,u=ds){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class w1 extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ui extends ft{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(f,2));function g(x,v,p,m,_,M,T,w,y,S,P){const C=M/y,I=T/S,N=M/2,W=T/2,L=w/2,z=y+1,j=S+1;let B=0,q=0;const H=new R;for(let K=0;K<j;K++){const $=K*I-W;for(let we=0;we<z;we++){const He=we*C-N;H[x]=He*m,H[v]=$*_,H[p]=L,u.push(H.x,H.y,H.z),H[x]=0,H[v]=0,H[p]=w>0?1:-1,c.push(H.x,H.y,H.z),f.push(we/y),f.push(1-K/S),B+=1}}for(let K=0;K<S;K++)for(let $=0;$<y;$++){const we=h+$+z*K,He=h+$+z*(K+1),Z=h+($+1)+z*(K+1),Se=h+($+1)+z*K;l.push(we,He,Se),l.push(He,Z,Se),q+=6}a.addGroup(d,q,P),d+=q,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class h0 extends ft{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,f=Math.PI/2*e,h=t,d=2*f+h,g=i*2+s,x=r+1,v=new R,p=new R;for(let m=0;m<=g;m++){let _=0,M=0,T=0,w=0;if(m<=i){const P=m/i,C=P*Math.PI/2;M=-c-e*Math.cos(C),T=e*Math.sin(C),w=-e*Math.cos(C),_=P*f}else if(m<=i+s){const P=(m-i)/s;M=-c+P*t,T=e,w=0,_=f+P*h}else{const P=(m-i-s)/i,C=P*Math.PI/2;M=c+e*Math.sin(C),T=e*Math.cos(C),w=e*Math.sin(C),_=f+h+P*f}const y=Math.max(0,Math.min(1,_/d));let S=0;m===0?S=.5/r:m===g&&(S=-.5/r);for(let P=0;P<=r;P++){const C=P/r,I=C*Math.PI*2,N=Math.sin(I),W=Math.cos(I);p.x=-T*W,p.y=M,p.z=T*N,a.push(p.x,p.y,p.z),v.set(-T*W,w,T*N),v.normalize(),l.push(v.x,v.y,v.z),u.push(C+S,y)}if(m>0){const P=(m-1)*x;for(let C=0;C<r;C++){const I=P+C,N=P+C+1,W=m*x+C,L=m*x+C+1;o.push(I,N,W),o.push(N,L,W)}}}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new h0(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Rh extends ft{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new R,c=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=i+f/t*r;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bi extends ft{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],f=[],h=[],d=[];let g=0;const x=[],v=i/2;let p=0;m(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function m(){const M=new R,T=new R;let w=0;const y=(t-e)/i;for(let S=0;S<=s;S++){const P=[],C=S/s,I=C*(t-e)+e;for(let N=0;N<=r;N++){const W=N/r,L=W*l+a,z=Math.sin(L),j=Math.cos(L);T.x=I*z,T.y=-C*i+v,T.z=I*j,f.push(T.x,T.y,T.z),M.set(z,y,j).normalize(),h.push(M.x,M.y,M.z),d.push(W,1-C),P.push(g++)}x.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){const C=x[P][S],I=x[P+1][S],N=x[P+1][S+1],W=x[P][S+1];(e>0||P!==0)&&(c.push(C,I,W),w+=3),(t>0||P!==s-1)&&(c.push(I,N,W),w+=3)}u.addGroup(p,w,0),p+=w}function _(M){const T=g,w=new Me,y=new R;let S=0;const P=M===!0?e:t,C=M===!0?1:-1;for(let N=1;N<=r;N++)f.push(0,v*C,0),h.push(0,C,0),d.push(.5,.5),g++;const I=g;for(let N=0;N<=r;N++){const L=N/r*l+a,z=Math.cos(L),j=Math.sin(L);y.x=P*j,y.y=v*C,y.z=P*z,f.push(y.x,y.y,y.z),h.push(0,C,0),w.x=z*.5+.5,w.y=j*.5*C+.5,d.push(w.x,w.y),g++}for(let N=0;N<r;N++){const W=T+N,L=I+N;M===!0?c.push(L,L+1,W):c.push(L+1,L,W),S+=3}u.addGroup(p,S,M===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ph extends bi{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ph(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lh extends ft{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(s.slice(),3)),this.setAttribute("uv",new ze(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new R,M=new R,T=new R;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],M),d(t[w+2],T),l(_,M,T,m)}function l(m,_,M,T){const w=T+1,y=[];for(let S=0;S<=w;S++){y[S]=[];const P=m.clone().lerp(M,S/w),C=_.clone().lerp(M,S/w),I=w-S;for(let N=0;N<=I;N++)N===0&&S===w?y[S][N]=P:y[S][N]=P.clone().lerp(C,N/I)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){const C=Math.floor(P/2);P%2===0?(h(y[S][C+1]),h(y[S+1][C]),h(y[S][C])):(h(y[S][C+1]),h(y[S+1][C+1]),h(y[S+1][C]))}}function u(m){const _=new R;for(let M=0;M<s.length;M+=3)_.x=s[M+0],_.y=s[M+1],_.z=s[M+2],_.normalize().multiplyScalar(m),s[M+0]=_.x,s[M+1]=_.y,s[M+2]=_.z}function c(){const m=new R;for(let _=0;_<s.length;_+=3){m.x=s[_+0],m.y=s[_+1],m.z=s[_+2];const M=v(m)/2/Math.PI+.5,T=p(m)/Math.PI+.5;o.push(M,1-T)}g(),f()}function f(){for(let m=0;m<o.length;m+=6){const _=o[m+0],M=o[m+2],T=o[m+4],w=Math.max(_,M,T),y=Math.min(_,M,T);w>.9&&y<.1&&(_<.2&&(o[m+0]+=1),M<.2&&(o[m+2]+=1),T<.2&&(o[m+4]+=1))}}function h(m){s.push(m.x,m.y,m.z)}function d(m,_){const M=m*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function g(){const m=new R,_=new R,M=new R,T=new R,w=new Me,y=new Me,S=new Me;for(let P=0,C=0;P<s.length;P+=9,C+=6){m.set(s[P+0],s[P+1],s[P+2]),_.set(s[P+3],s[P+4],s[P+5]),M.set(s[P+6],s[P+7],s[P+8]),w.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),T.copy(m).add(_).add(M).divideScalar(3);const I=v(T);x(w,C+0,m,I),x(y,C+2,_,I),x(S,C+4,M,I)}}function x(m,_,M,T){T<0&&m.x===1&&(o[_]=m.x-1),M.x===0&&M.z===0&&(o[_]=T/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function p(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lh(e.vertices,e.indices,e.radius,e.detail)}}class rr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],h=i[r+1]-c,d=(o-c)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Me:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new R,r=[],s=[],o=[],a=new R,l=new gt;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new R)}s[0]=new R,o[0]=new R;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(mt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(mt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class f0 extends rr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=u-this.aY;l=h*c-d*f+this.aX,u=h*f+d*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class WE extends f0{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function d0(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,f){let h=(o-s)/u-(a-s)/(u+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+f)+(l-a)/f;h*=c,d*=c,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Av=new R,bv=new R,kf=new d0,zf=new d0,Bf=new d0;class p0 extends rr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(bv.subVectors(r[0],r[1]).add(r[0]),u=bv);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Av.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Av),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(c),d);x<1e-4&&(x=1),g<1e-4&&(g=x),v<1e-4&&(v=x),kf.initNonuniformCatmullRom(u.x,f.x,h.x,c.x,g,x,v),zf.initNonuniformCatmullRom(u.y,f.y,h.y,c.y,g,x,v),Bf.initNonuniformCatmullRom(u.z,f.z,h.z,c.z,g,x,v)}else this.curveType==="catmullrom"&&(kf.initCatmullRom(u.x,f.x,h.x,c.x,this.tension),zf.initCatmullRom(u.y,f.y,h.y,c.y,this.tension),Bf.initCatmullRom(u.z,f.z,h.z,c.z,this.tension));return i.set(kf.calc(l),zf.calc(l),Bf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Cv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function XE(n,e){const t=1-n;return t*t*e}function YE(n,e){return 2*(1-n)*n*e}function qE(n,e){return n*n*e}function cl(n,e,t,i){return XE(n,e)+YE(n,t)+qE(n,i)}function $E(n,e){const t=1-n;return t*t*t*e}function KE(n,e){const t=1-n;return 3*t*t*n*e}function ZE(n,e){return 3*(1-n)*n*n*e}function JE(n,e){return n*n*n*e}function hl(n,e,t,i,r){return $E(n,e)+KE(n,t)+ZE(n,i)+JE(n,r)}class E1 extends rr{constructor(e=new Me,t=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Me){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(hl(e,r.x,s.x,o.x,a.x),hl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class QE extends rr{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(hl(e,r.x,s.x,o.x,a.x),hl(e,r.y,s.y,o.y,a.y),hl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class T1 extends rr{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jE extends rr{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class A1 extends rr{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(cl(e,r.x,s.x,o.x),cl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class b1 extends rr{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(cl(e,r.x,s.x,o.x),cl(e,r.y,s.y,o.y),cl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class C1 extends rr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Cv(a,l.x,u.x,c.x,f.x),Cv(a,l.y,u.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Me().fromArray(r))}return this}}var rh=Object.freeze({__proto__:null,ArcCurve:WE,CatmullRomCurve3:p0,CubicBezierCurve:E1,CubicBezierCurve3:QE,EllipseCurve:f0,LineCurve:T1,LineCurve3:jE,QuadraticBezierCurve:A1,QuadraticBezierCurve3:b1,SplineCurve:C1});class eT extends rr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new rh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class zp extends eT{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new T1(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new A1(this.currentPoint.clone(),new Me(e,t),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new E1(this.currentPoint.clone(),new Me(e,t),new Me(i,r),new Me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new C1(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new f0(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ih extends zp{constructor(e){super(e),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new zp().fromJSON(r))}return this}}function tT(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=R1(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=oT(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,f=l;for(let h=t;h<r;h+=t){const d=n[h],g=n[h+1];d<a&&(a=d),g<l&&(l=g),d>c&&(c=d),g>f&&(f=g)}u=Math.max(c-a,f-l),u=u!==0?32767/u:0}return Ul(s,o,t,a,l,u,0),o}function R1(n,e,t,i,r){let s;if(r===vT(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Rv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Rv(o/i|0,n[o],n[o+1],s);return s&&ca(s,s.next)&&(Ol(s),s=s.next),s}function Ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ca(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Ol(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ul(n,e,t,i,r,s,o){if(!n)return;!o&&s&&hT(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?iT(n,i,r,s):nT(n)){e.push(l.i,n.i,u.i),Ol(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=rT(Ks(n),e),Ul(n,e,t,i,r,s,2)):o===2&&sT(n,e,t,i,r,s):Ul(Ks(n),e,t,i,r,s,1);break}}}function nT(n){const e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),f=Math.min(a,l,u),h=Math.max(r,s,o),d=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=h&&g.y>=f&&g.y<=d&&$a(r,a,s,l,o,u,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function iT(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Vt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,f=s.y,h=o.y,d=Math.min(a,l,u),g=Math.min(c,f,h),x=Math.max(a,l,u),v=Math.max(c,f,h),p=Bp(d,g,e,t,i),m=Bp(x,v,e,t,i);let _=n.prevZ,M=n.nextZ;for(;_&&_.z>=p&&M&&M.z<=m;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&$a(a,c,l,f,u,h,_.x,_.y)&&Vt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=v&&M!==r&&M!==o&&$a(a,c,l,f,u,h,M.x,M.y)&&Vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&$a(a,c,l,f,u,h,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=m;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=v&&M!==r&&M!==o&&$a(a,c,l,f,u,h,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function rT(n,e){let t=n;do{const i=t.prev,r=t.next.next;!ca(i,r)&&L1(i,t,t.next,r)&&Fl(i,r)&&Fl(r,i)&&(e.push(i.i,t.i,r.i),Ol(t),Ol(t.next),t=n=r),t=t.next}while(t!==n);return Ks(t)}function sT(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pT(o,a)){let l=I1(o,a);o=Ks(o,o.next),l=Ks(l,l.next),Ul(o,e,t,i,r,s,0),Ul(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function oT(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=R1(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(dT(u))}r.sort(aT);for(let s=0;s<r.length;s++)t=lT(r[s],t);return t}function aT(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function lT(n,e){const t=uT(n,e);if(!t)return e;const i=I1(t,n);return Ks(i,i.next),Ks(t,t.next)}function uT(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(ca(n,t))return t;do{if(ca(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&P1(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Fl(t,n)&&(f<c||f===c&&(t.x>o.x||t.x===o.x&&cT(o,t)))&&(o=t,c=f)}t=t.next}while(t!==a);return o}function cT(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function hT(n,e,t,i){let r=n;do r.z===0&&(r.z=Bp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,fT(r)}function fT(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Bp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function dT(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function P1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function $a(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&P1(n,e,t,i,r,s,o,a)}function pT(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!mT(n,e)&&(Fl(n,e)&&Fl(e,n)&&gT(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||ca(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ca(n,e){return n.x===e.x&&n.y===e.y}function L1(n,e,t,i){const r=Gu(Vt(n,e,t)),s=Gu(Vt(n,e,i)),o=Gu(Vt(t,i,n)),a=Gu(Vt(t,i,e));return!!(r!==s&&o!==a||r===0&&Bu(n,t,e)||s===0&&Bu(n,i,e)||o===0&&Bu(t,n,i)||a===0&&Bu(t,e,i))}function Bu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Gu(n){return n>0?1:n<0?-1:0}function mT(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&L1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Fl(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function gT(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function I1(n,e){const t=Gp(n.i,n.x,n.y),i=Gp(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Rv(n,e,t,i){const r=Gp(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ol(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vT(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class _T{static triangulate(e,t,i=2){return tT(e,t,i)}}class Sr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Sr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Pv(e),Lv(i,e);let o=e.length;t.forEach(Pv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Lv(i,t[l]);const a=_T.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Pv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Lv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class m0 extends ft{constructor(e=new Ih([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new ze(r,3)),this.setAttribute("uv",new ze(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:xT;let _,M=!1,T,w,y,S;if(p){_=p.getSpacedPoints(c),M=!0,h=!1;const X=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(c,X),w=new R,y=new R,S=new R}h||(v=0,d=0,g=0,x=0);const P=a.extractPoints(u);let C=P.shape;const I=P.holes;if(!Sr.isClockWise(C)){C=C.reverse();for(let X=0,oe=I.length;X<oe;X++){const se=I[X];Sr.isClockWise(se)&&(I[X]=se.reverse())}}function W(X){const se=10000000000000001e-36;let ue=X[0];for(let ce=1;ce<=X.length;ce++){const Xe=ce%X.length,Oe=X[Xe],Je=Oe.x-ue.x,et=Oe.y-ue.y,st=Je*Je+et*et,k=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(ue.x),Math.abs(ue.y)),Tt=se*k*k;if(st<=Tt){X.splice(Xe,1),ce--;continue}ue=Oe}}W(C),I.forEach(W);const L=I.length,z=C;for(let X=0;X<L;X++){const oe=I[X];C=C.concat(oe)}function j(X,oe,se){return oe||St("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(oe,se)}const B=C.length;function q(X,oe,se){let ue,ce,Xe;const Oe=X.x-oe.x,Je=X.y-oe.y,et=se.x-X.x,st=se.y-X.y,k=Oe*Oe+Je*Je,Tt=Oe*st-Je*et;if(Math.abs(Tt)>Number.EPSILON){const nt=Math.sqrt(k),_e=Math.sqrt(et*et+st*st),he=oe.x-Je/nt,Fe=oe.y+Oe/nt,ge=se.x-st/_e,Ie=se.y+et/_e,b=((ge-he)*st-(Ie-Fe)*et)/(Oe*st-Je*et);ue=he+Oe*b-X.x,ce=Fe+Je*b-X.y;const E=ue*ue+ce*ce;if(E<=2)return new Me(ue,ce);Xe=Math.sqrt(E/2)}else{let nt=!1;Oe>Number.EPSILON?et>Number.EPSILON&&(nt=!0):Oe<-Number.EPSILON?et<-Number.EPSILON&&(nt=!0):Math.sign(Je)===Math.sign(st)&&(nt=!0),nt?(ue=-Je,ce=Oe,Xe=Math.sqrt(k)):(ue=Oe,ce=Je,Xe=Math.sqrt(k/2))}return new Me(ue/Xe,ce/Xe)}const H=[];for(let X=0,oe=z.length,se=oe-1,ue=X+1;X<oe;X++,se++,ue++)se===oe&&(se=0),ue===oe&&(ue=0),H[X]=q(z[X],z[se],z[ue]);const K=[];let $,we=H.concat();for(let X=0,oe=L;X<oe;X++){const se=I[X];$=[];for(let ue=0,ce=se.length,Xe=ce-1,Oe=ue+1;ue<ce;ue++,Xe++,Oe++)Xe===ce&&(Xe=0),Oe===ce&&(Oe=0),$[ue]=q(se[ue],se[Xe],se[Oe]);K.push($),we=we.concat($)}let He;if(v===0)He=Sr.triangulateShape(z,I);else{const X=[],oe=[];for(let se=0;se<v;se++){const ue=se/v,ce=d*Math.cos(ue*Math.PI/2),Xe=g*Math.sin(ue*Math.PI/2)+x;for(let Oe=0,Je=z.length;Oe<Je;Oe++){const et=j(z[Oe],H[Oe],Xe);Ee(et.x,et.y,-ce),ue===0&&X.push(et)}for(let Oe=0,Je=L;Oe<Je;Oe++){const et=I[Oe];$=K[Oe];const st=[];for(let k=0,Tt=et.length;k<Tt;k++){const nt=j(et[k],$[k],Xe);Ee(nt.x,nt.y,-ce),ue===0&&st.push(nt)}ue===0&&oe.push(st)}}He=Sr.triangulateShape(X,oe)}const Z=He.length,Se=g+x;for(let X=0;X<B;X++){const oe=h?j(C[X],we[X],Se):C[X];M?(y.copy(T.normals[0]).multiplyScalar(oe.x),w.copy(T.binormals[0]).multiplyScalar(oe.y),S.copy(_[0]).add(y).add(w),Ee(S.x,S.y,S.z)):Ee(oe.x,oe.y,0)}for(let X=1;X<=c;X++)for(let oe=0;oe<B;oe++){const se=h?j(C[oe],we[oe],Se):C[oe];M?(y.copy(T.normals[X]).multiplyScalar(se.x),w.copy(T.binormals[X]).multiplyScalar(se.y),S.copy(_[X]).add(y).add(w),Ee(S.x,S.y,S.z)):Ee(se.x,se.y,f/c*X)}for(let X=v-1;X>=0;X--){const oe=X/v,se=d*Math.cos(oe*Math.PI/2),ue=g*Math.sin(oe*Math.PI/2)+x;for(let ce=0,Xe=z.length;ce<Xe;ce++){const Oe=j(z[ce],H[ce],ue);Ee(Oe.x,Oe.y,f+se)}for(let ce=0,Xe=I.length;ce<Xe;ce++){const Oe=I[ce];$=K[ce];for(let Je=0,et=Oe.length;Je<et;Je++){const st=j(Oe[Je],$[Je],ue);M?Ee(st.x,st.y+_[c-1].y,_[c-1].x+se):Ee(st.x,st.y,f+se)}}}ve(),be();function ve(){const X=r.length/3;if(h){let oe=0,se=B*oe;for(let ue=0;ue<Z;ue++){const ce=He[ue];te(ce[2]+se,ce[1]+se,ce[0]+se)}oe=c+v*2,se=B*oe;for(let ue=0;ue<Z;ue++){const ce=He[ue];te(ce[0]+se,ce[1]+se,ce[2]+se)}}else{for(let oe=0;oe<Z;oe++){const se=He[oe];te(se[2],se[1],se[0])}for(let oe=0;oe<Z;oe++){const se=He[oe];te(se[0]+B*c,se[1]+B*c,se[2]+B*c)}}i.addGroup(X,r.length/3-X,0)}function be(){const X=r.length/3;let oe=0;Ce(z,oe),oe+=z.length;for(let se=0,ue=I.length;se<ue;se++){const ce=I[se];Ce(ce,oe),oe+=ce.length}i.addGroup(X,r.length/3-X,1)}function Ce(X,oe){let se=X.length;for(;--se>=0;){const ue=se;let ce=se-1;ce<0&&(ce=X.length-1);for(let Xe=0,Oe=c+v*2;Xe<Oe;Xe++){const Je=B*Xe,et=B*(Xe+1),st=oe+ue+Je,k=oe+ce+Je,Tt=oe+ce+et,nt=oe+ue+et;V(st,k,Tt,nt)}}}function Ee(X,oe,se){l.push(X),l.push(oe),l.push(se)}function te(X,oe,se){ne(X),ne(oe),ne(se);const ue=r.length/3,ce=m.generateTopUV(i,r,ue-3,ue-2,ue-1);le(ce[0]),le(ce[1]),le(ce[2])}function V(X,oe,se,ue){ne(X),ne(oe),ne(ue),ne(oe),ne(se),ne(ue);const ce=r.length/3,Xe=m.generateSideWallUV(i,r,ce-6,ce-3,ce-2,ce-1);le(Xe[0]),le(Xe[1]),le(Xe[3]),le(Xe[1]),le(Xe[2]),le(Xe[3])}function ne(X){r.push(l[X*3+0]),r.push(l[X*3+1]),r.push(l[X*3+2])}function le(X){s.push(X.x),s.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return yT(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new rh[r.type]().fromJSON(r)),new m0(i,e.options)}}const xT={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new Me(s,o),new Me(a,l),new Me(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],f=e[i*3+2],h=e[r*3],d=e[r*3+1],g=e[r*3+2],x=e[s*3],v=e[s*3+1],p=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new Me(o,1-l),new Me(u,1-f),new Me(h,1-g),new Me(x,1-p)]:[new Me(a,1-l),new Me(c,1-f),new Me(d,1-g),new Me(v,1-p)]}};function yT(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class g0 extends Lh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new g0(e.radius,e.detail)}}class sh extends ft{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=mt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,f=new R,h=new Me,d=new R,g=new R,x=new R;let v=0,p=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,d.x=p*1,d.y=-v,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:v=e[m+1].x-e[m].x,p=e[m+1].y-e[m].y,d.x=p*1,d.y=-v,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let m=0;m<=t;m++){const _=i+m*c*r,M=Math.sin(_),T=Math.cos(_);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*M,f.y=e[w].y,f.z=e[w].x*T,o.push(f.x,f.y,f.z),h.x=m/t,h.y=w/(e.length-1),a.push(h.x,h.y);const y=l[3*w+0]*M,S=l[3*w+1],P=l[3*w+0]*T;u.push(y,S,P)}}for(let m=0;m<t;m++)for(let _=0;_<e.length-1;_++){const M=_+m*e.length,T=M,w=M+e.length,y=M+e.length+1,S=M+1;s.push(T,w,S),s.push(y,S,w)}this.setIndex(s),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sh(e.points,e.segments,e.phiStart,e.phiLength)}}class v0 extends Lh{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new v0(e.radius,e.detail)}}class js extends ft{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,f=e/a,h=t/l,d=[],g=[],x=[],v=[];for(let p=0;p<c;p++){const m=p*h-o;for(let _=0;_<u;_++){const M=_*f-s;g.push(M,-m,0),x.push(0,0,1),v.push(_/a),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<a;m++){const _=m+u*p,M=m+u*(p+1),T=m+1+u*(p+1),w=m+1+u*p;d.push(_,M,w),d.push(M,T,w)}this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.width,e.height,e.widthSegments,e.heightSegments)}}class _0 extends ft{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let f=e;const h=(t-e)/r,d=new R,g=new Me;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const p=s+v/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),u.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,c.push(g.x,g.y)}f+=h}for(let x=0;x<r;x++){const v=x*(i+1);for(let p=0;p<i;p++){const m=p+v,_=m,M=m+i+1,T=m+i+2,w=m+1;a.push(_,M,w),a.push(M,T,w)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _0(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class x0 extends ft{constructor(e=new Ih([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(s,3)),this.setAttribute("uv",new ze(o,2));function u(c){const f=r.length/3,h=c.extractPoints(t);let d=h.shape;const g=h.holes;Sr.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,p=g.length;v<p;v++){const m=g[v];Sr.isClockWise(m)===!0&&(g[v]=m.reverse())}const x=Sr.triangulateShape(d,g);for(let v=0,p=g.length;v<p;v++){const m=g[v];d=d.concat(m)}for(let v=0,p=d.length;v<p;v++){const m=d[v];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let v=0,p=x.length;v<p;v++){const m=x[v],_=m[0]+f,M=m[1]+f,T=m[2]+f;i.push(_,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return MT(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new x0(i,e.curveSegments)}}function MT(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Wt extends ft{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],f=new R,h=new R,d=[],g=[],x=[],v=[];for(let p=0;p<=i;p++){const m=[],_=p/i,M=o+_*a,T=e*Math.cos(M),w=Math.sqrt(e*e-T*T);let y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){const P=S/t,C=r+P*s;f.x=-w*Math.cos(C),f.y=T,f.z=w*Math.sin(C),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),v.push(P+y,1-_),m.push(u++)}c.push(m)}for(let p=0;p<i;p++)for(let m=0;m<t;m++){const _=c[p][m+1],M=c[p][m],T=c[p+1][m],w=c[p+1][m+1];(p!==0||o>0)&&d.push(_,M,w),(p!==i-1||l<Math.PI)&&d.push(M,T,w)}this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ls extends ft{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],f=[],h=new R,d=new R,g=new R;for(let x=0;x<=i;x++){const v=o+x/i*a;for(let p=0;p<=r;p++){const m=p/r*s;d.x=(e+t*Math.cos(v))*Math.cos(m),d.y=(e+t*Math.cos(v))*Math.sin(m),d.z=t*Math.sin(v),u.push(d.x,d.y,d.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),g.subVectors(d,h).normalize(),c.push(g.x,g.y,g.z),f.push(p/r),f.push(x/i)}}for(let x=1;x<=i;x++)for(let v=1;v<=r;v++){const p=(r+1)*x+v-1,m=(r+1)*(x-1)+v-1,_=(r+1)*(x-1)+v,M=(r+1)*x+v;l.push(p,m,M),l.push(m,_,M)}this.setIndex(l),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class y0 extends ft{constructor(e=new b1(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,u=new Me;let c=new R;const f=[],h=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function x(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),m(),p()}function v(_){c=e.getPointAt(_/t,c);const M=o.normals[_],T=o.binormals[_];for(let w=0;w<=r;w++){const y=w/r*Math.PI*2,S=Math.sin(y),P=-Math.cos(y);l.x=P*M.x+S*T.x,l.y=P*M.y+S*T.y,l.z=P*M.z+S*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let M=1;M<=r;M++){const T=(r+1)*(_-1)+(M-1),w=(r+1)*_+(M-1),y=(r+1)*_+M,S=(r+1)*(_-1)+M;g.push(T,w,S),g.push(w,y,S)}}function m(){for(let _=0;_<=t;_++)for(let M=0;M<=r;M++)u.x=_/t,u.y=M/r,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new y0(new rh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ha(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Iv(r))r.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Iv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Bn(n){const e={};for(let t=0;t<n.length;t++){const i=ha(n[t]);for(const r in i)e[r]=i[r]}return e}function Iv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ST(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function N1(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const kl={clone:ha,merge:Bn};var wT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ET=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wT,this.fragmentShader=ET,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=ST(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new R().fromArray(r.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class D1 extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ht extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TT extends Xi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ye(16777215),this.specular=new ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nv extends Xi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ye(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class AT extends Xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class U1 extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bT extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Nh extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class F1 extends Nh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Gf=new gt,Dv=new R,Uv=new R;class O1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dl,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Dv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dv),Uv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Nl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Hu=new R,Vu=new Un,qi=new R;class k1 extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hu,Vu,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hu,Vu,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Hu,Vu,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hu,Vu,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Br=new R,Fv=new Me,Ov=new Me;class ai extends k1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fp*2*Math.atan(Math.tan(pf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,t){return this.getViewBounds(e,Fv,Ov),t.subVectors(Ov,Fv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class CT extends O1{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0}}class z1 extends Nh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new CT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class M0 extends k1{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class RT extends O1{constructor(){super(new M0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hp extends Nh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new RT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const xo=-90,yo=1;class Vp extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ai(xo,yo,e,t);r.layers=this.layers,this.add(r);const s=new ai(xo,yo,e,t);s.layers=this.layers,this.add(s);const o=new ai(xo,yo,e,t);o.layers=this.layers,this.add(o);const a=new ai(xo,yo,e,t);a.layers=this.layers,this.add(a);const l=new ai(xo,yo,e,t);l.layers=this.layers,this.add(l);const u=new ai(xo,yo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Nl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class PT extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class LT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=IT.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function IT(){this._document.hidden===!1&&this.reset()}function kv(n,e,t,i){const r=NT(i);switch(t){case s1:return n*e;case t0:return n*e/r.components*r.byteLength;case n0:return n*e/r.components*r.byteLength;case qs:return n*e*2/r.components*r.byteLength;case i0:return n*e*2/r.components*r.byteLength;case o1:return n*e*3/r.components*r.byteLength;case wi:return n*e*4/r.components*r.byteLength;case r0:return n*e*4/r.components*r.byteLength;case gc:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ap:case up:return Math.max(n,16)*Math.max(e,8)/4;case op:case lp:return Math.max(n,8)*Math.max(e,8)/2;case cp:case hp:case dp:case pp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fp:case Kc:case mp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _p:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ep:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ap:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Cp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pp:case Lp:case Ip:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Np:case Dp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zc:case Up:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function NT(n){switch(n){case li:case t1:return{byteLength:1,components:1};case Il:case n1:case Vn:return{byteLength:2,components:1};case jm:case e0:return{byteLength:2,components:4};case ir:case Qm:case zi:return{byteLength:4,components:1};case i1:case r1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xm}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function B1(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function DT(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,f=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,c);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const x=f[d];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var UT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,OT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,BT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,HT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,WT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$T=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,KT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ZT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,JT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,r2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,s2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,o2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c2="gl_FragColor = linearToOutputTexel( gl_FragColor );",h2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,d2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,m2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,v2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,S2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,A2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,b2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,I2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,N2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,D2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,O2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,W2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,J2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_A=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,SA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,EA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,CA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,RA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,PA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,LA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,IA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,NA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,GA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,HA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,VA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$A=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,KA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ib=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ob=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ab=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,db=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:UT,alphahash_pars_fragment:FT,alphamap_fragment:OT,alphamap_pars_fragment:kT,alphatest_fragment:zT,alphatest_pars_fragment:BT,aomap_fragment:GT,aomap_pars_fragment:HT,batching_pars_vertex:VT,batching_vertex:WT,begin_vertex:XT,beginnormal_vertex:YT,bsdfs:qT,iridescence_fragment:$T,bumpmap_pars_fragment:KT,clipping_planes_fragment:ZT,clipping_planes_pars_fragment:JT,clipping_planes_pars_vertex:QT,clipping_planes_vertex:jT,color_fragment:e2,color_pars_fragment:t2,color_pars_vertex:n2,color_vertex:i2,common:r2,defaultnormal_vertex:s2,displacementmap_pars_vertex:o2,displacementmap_vertex:a2,emissivemap_fragment:l2,emissivemap_pars_fragment:u2,colorspace_fragment:c2,colorspace_pars_fragment:h2,envmap_fragment:f2,envmap_common_pars_fragment:d2,envmap_pars_fragment:p2,envmap_pars_vertex:m2,envmap_physical_pars_fragment:A2,envmap_vertex:g2,fog_vertex:v2,fog_pars_vertex:_2,fog_fragment:x2,fog_pars_fragment:y2,gradientmap_pars_fragment:M2,lightmap_pars_fragment:S2,lights_lambert_fragment:w2,lights_lambert_pars_fragment:E2,lights_pars_begin:T2,lights_toon_fragment:b2,lights_toon_pars_fragment:C2,lights_phong_fragment:R2,lights_phong_pars_fragment:P2,lights_physical_fragment:L2,lights_physical_pars_fragment:I2,lights_fragment_begin:N2,lights_fragment_maps:D2,lights_fragment_end:U2,lightprobes_pars_fragment:F2,logdepthbuf_fragment:O2,logdepthbuf_pars_fragment:k2,logdepthbuf_pars_vertex:z2,logdepthbuf_vertex:B2,map_fragment:G2,map_pars_fragment:H2,map_particle_fragment:V2,map_particle_pars_fragment:W2,metalnessmap_fragment:X2,metalnessmap_pars_fragment:Y2,morphinstance_vertex:q2,morphcolor_vertex:$2,morphnormal_vertex:K2,morphtarget_pars_vertex:Z2,morphtarget_vertex:J2,normal_fragment_begin:Q2,normal_fragment_maps:j2,normal_pars_fragment:eA,normal_pars_vertex:tA,normal_vertex:nA,normalmap_pars_fragment:iA,clearcoat_normal_fragment_begin:rA,clearcoat_normal_fragment_maps:sA,clearcoat_pars_fragment:oA,iridescence_pars_fragment:aA,opaque_fragment:lA,packing:uA,premultiplied_alpha_fragment:cA,project_vertex:hA,dithering_fragment:fA,dithering_pars_fragment:dA,roughnessmap_fragment:pA,roughnessmap_pars_fragment:mA,shadowmap_pars_fragment:gA,shadowmap_pars_vertex:vA,shadowmap_vertex:_A,shadowmask_pars_fragment:xA,skinbase_vertex:yA,skinning_pars_vertex:MA,skinning_vertex:SA,skinnormal_vertex:wA,specularmap_fragment:EA,specularmap_pars_fragment:TA,tonemapping_fragment:AA,tonemapping_pars_fragment:bA,transmission_fragment:CA,transmission_pars_fragment:RA,uv_pars_fragment:PA,uv_pars_vertex:LA,uv_vertex:IA,worldpos_vertex:NA,background_vert:DA,background_frag:UA,backgroundCube_vert:FA,backgroundCube_frag:OA,cube_vert:kA,cube_frag:zA,depth_vert:BA,depth_frag:GA,distance_vert:HA,distance_frag:VA,equirect_vert:WA,equirect_frag:XA,linedashed_vert:YA,linedashed_frag:qA,meshbasic_vert:$A,meshbasic_frag:KA,meshlambert_vert:ZA,meshlambert_frag:JA,meshmatcap_vert:QA,meshmatcap_frag:jA,meshnormal_vert:eb,meshnormal_frag:tb,meshphong_vert:nb,meshphong_frag:ib,meshphysical_vert:rb,meshphysical_frag:sb,meshtoon_vert:ob,meshtoon_frag:ab,points_vert:lb,points_frag:ub,shadow_vert:cb,shadow_frag:hb,sprite_vert:fb,sprite_frag:db},Ve={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Qi={basic:{uniforms:Bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Bn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Bn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ye(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Bn([Ve.points,Ve.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Bn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Bn([Ve.common,Ve.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Bn([Ve.sprite,Ve.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Bn([Ve.common,Ve.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Bn([Ve.lights,Ve.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Qi.physical={uniforms:Bn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Wu={r:0,b:0,g:0},pb=new gt,G1=new lt;G1.set(-1,0,0,0,1,0,0,0,1);function mb(n,e,t,i,r,s){const o=new ye(0);let a=r===!0?0:1,l,u,c=null,f=0,h=null;function d(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){const M=m.backgroundBlurriness>0;_=e.get(_,M)}return _}function g(m){let _=!1;const M=d(m);M===null?v(o,a):M&&M.isColor&&(v(M,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(m,_){const M=d(_);M&&M.isCubeTexture?(u===void 0&&(u=new ot(new ui(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:ha(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pb.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(G1),u.material.toneMapped=yt.getTransfer(M.colorSpace)!==At,(c!==M||f!==M.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,f=M.version,h=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ot(new js(2,2),new rn({name:"BackgroundMaterial",uniforms:ha(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=yt.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||f!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,f=M.version,h=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,_){m.getRGB(Wu,N1(n)),t.buffers.color.setClear(Wu.r,Wu.g,Wu.b,_,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:x,dispose:p}}function gb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(I,N,W,L,z){let j=!1;const B=f(I,L,W,N);s!==B&&(s=B,u(s.object)),j=d(I,L,W,z),j&&g(I,L,W,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,M(I,N,W,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function f(I,N,W,L){const z=L.wireframe===!0;let j=i[N.id];j===void 0&&(j={},i[N.id]=j);const B=I.isInstancedMesh===!0?I.id:0;let q=j[B];q===void 0&&(q={},j[B]=q);let H=q[W.id];H===void 0&&(H={},q[W.id]=H);let K=H[z];return K===void 0&&(K=h(l()),H[z]=K),K}function h(I){const N=[],W=[],L=[];for(let z=0;z<t;z++)N[z]=0,W[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,N,W,L){const z=s.attributes,j=N.attributes;let B=0;const q=W.getAttributes();for(const H in q)if(q[H].location>=0){const $=z[H];let we=j[H];if(we===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(we=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(we=I.instanceColor)),$===void 0||$.attribute!==we||we&&$.data!==we.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function g(I,N,W,L){const z={},j=N.attributes;let B=0;const q=W.getAttributes();for(const H in q)if(q[H].location>=0){let $=j[H];$===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&($=I.instanceColor));const we={};we.attribute=$,$&&$.data&&(we.data=$.data),z[H]=we,B++}s.attributes=z,s.attributesNum=B,s.index=L}function x(){const I=s.newAttributes;for(let N=0,W=I.length;N<W;N++)I[N]=0}function v(I){p(I,0)}function p(I,N){const W=s.newAttributes,L=s.enabledAttributes,z=s.attributeDivisors;W[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),z[I]!==N&&(n.vertexAttribDivisor(I,N),z[I]=N)}function m(){const I=s.newAttributes,N=s.enabledAttributes;for(let W=0,L=N.length;W<L;W++)N[W]!==I[W]&&(n.disableVertexAttribArray(W),N[W]=0)}function _(I,N,W,L,z,j,B){B===!0?n.vertexAttribIPointer(I,N,W,z,j):n.vertexAttribPointer(I,N,W,L,z,j)}function M(I,N,W,L){x();const z=L.attributes,j=W.getAttributes(),B=N.defaultAttributeValues;for(const q in j){const H=j[q];if(H.location>=0){let K=z[q];if(K===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){const $=K.normalized,we=K.itemSize,He=e.get(K);if(He===void 0)continue;const Z=He.buffer,Se=He.type,ve=He.bytesPerElement,be=Se===n.INT||Se===n.UNSIGNED_INT||K.gpuType===Qm;if(K.isInterleavedBufferAttribute){const Ce=K.data,Ee=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,te=K.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let V=0;V<H.locationSize;V++)p(H.location+V,Ce.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let V=0;V<H.locationSize;V++)v(H.location+V);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let V=0;V<H.locationSize;V++)_(H.location+V,we/H.locationSize,Se,$,Ee*ve,(te+we/H.locationSize*V)*ve,be)}else{if(K.isInstancedBufferAttribute){for(let Ce=0;Ce<H.locationSize;Ce++)p(H.location+Ce,K.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ce=0;Ce<H.locationSize;Ce++)v(H.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ce=0;Ce<H.locationSize;Ce++)_(H.location+Ce,we/H.locationSize,Se,$,we*ve,we/H.locationSize*Ce*ve,be)}}else if(B!==void 0){const $=B[q];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(H.location,$);break;case 3:n.vertexAttrib3fv(H.location,$);break;case 4:n.vertexAttrib4fv(H.location,$);break;default:n.vertexAttrib1fv(H.location,$)}}}}m()}function T(){P();for(const I in i){const N=i[I];for(const W in N){const L=N[W];for(const z in L){const j=L[z];for(const B in j)c(j[B].object),delete j[B];delete L[z]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;const N=i[I.id];for(const W in N){const L=N[W];for(const z in L){const j=L[z];for(const B in j)c(j[B].object),delete j[B];delete L[z]}}delete i[I.id]}function y(I){for(const N in i){const W=i[N];for(const L in W){const z=W[L];if(z[I.id]===void 0)continue;const j=z[I.id];for(const B in j)c(j[B].object),delete j[B];delete z[I.id]}}}function S(I){for(const N in i){const W=i[N],L=I.isInstancedMesh===!0?I.id:0,z=W[L];if(z!==void 0){for(const j in z){const B=z[j];for(const q in B)c(B[q].object),delete B[q];delete z[j]}delete W[L],Object.keys(W).length===0&&delete i[N]}}}function P(){C(),o=!0,s!==r&&(s=r,u(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:v,disableUnusedAttributes:m}}function vb(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let d=0;d<c;d++)h+=u[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function _b(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==wi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const S=y===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==li&&y!==zi&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(rt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:M,maxSamples:T,samples:w}}function xb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new $r,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=c(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,x=f.clipIntersection,v=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!v)s?c(null):u();else{const m=s?0:i,_=m*4;let M=p.clippingState||null;l.value=M,M=c(g,h,_,d);for(let T=0;T!==_;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,h,d,g){const x=f!==null?f.length:0;let v=null;if(x!==0){if(v=l.value,g!==!0||v===null){const p=d+x*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<p)&&(v=new Float32Array(p));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(f[_]).applyMatrix4(m,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}class S0 extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new M1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ui(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:zs});s.uniforms.tEquirect.value=t;const o=new ot(r,s),a=t.minFilter;return t.minFilter===Mr&&(t.minFilter=vn),new Vp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const zv=256,yb=3,Mb=20,H1=256,V1=16,Sb=3,wb=new R,Eb=new ye;class zl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vp(1,10,null),this._boxMesh=new ot(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=wb}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Eb));const v=new Vp(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zv,mE(e))}_fromTexture(e,t){e.mapping===sa||e.mapping===Pl?this._setSize(e.image.length===0?zv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Bv(e,!1,!1),i=Math.log2(e)-yb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===sa||e.mapping===Pl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tb(),this._integrationMaterial=Ab());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/V1);for(let o=0;o<=i;o++){const a=zl.lodToRoughness(o,i);if(o>i-Sb)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(H1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Bv(n,e,t){return new S0(n,{minFilter:Mr,generateMipmaps:e,type:Vn,colorSpace:Jc,depthBuffer:t})}function ql(n,e,t){return new rn({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Nn,blending:zs,depthTest:!1,depthWrite:!1})}function Tb(){return ql("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${H1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ab(){return ql("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bb(){return ql("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gv(){return ql("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hv(){return ql("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===cf||d===hf)if(e.has(h)){const g=e.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const x=new S0(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",u),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,g=d===cf||d===hf,x=d===sa||d===Pl;if(g||x){let v=t.get(h);const p=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new zl(n)),v=g?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const m=h.image;return g&&m&&m.height>0||x&&m&&l(m)?(i===null&&(i=new zl(n)),v=g?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function a(h,d){return d===cf?h.mapping=sa:d===hf&&(h.mapping=Pl),h}function l(h){let d=0;const g=6;for(let x=0;x<g;x++)h[x]!==void 0&&d++;return d===g}function u(h){const d=h.target;d.removeEventListener("dispose",u);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(h){const d=h.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function Rb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&yc("WebGLRenderer: "+i+" extension not supported."),r}}}function Pb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function c(g){const x=g.attributes;for(const v in x)e.update(x[v],n.ARRAY_BUFFER)}function f(g){const x=g.index,v=g.attributes.position;let p=0;if(v===void 0)return;const m=x!==null?x.array.length:v.array.length/3-1,_=v.count>=65535?_1:v1,M=new _(Math.ceil(m/3)*6,1),T=M.array;if(x!==null){const y=x.array;p=x.version;for(let S=0,P=0;S<m;S+=3){const C=y[S+0],I=y[S+1],N=y[S+2];T[P++]=C,T[P++]=I,T[P++]=I,T[P++]=N,T[P++]=N,T[P++]=C}}else{p=v.version;for(let y=0,S=0;y<m;y+=3){const P=y+0,C=y+1,I=y+2;T[S++]=P,T[S++]=C,T[S++]=C,T[S++]=I,T[S++]=I,T[S++]=P}}M.version=p;const w=s.get(g);w&&e.remove(w),s.set(g,M)}function h(g){const x=s.get(g);if(x){const v=g.index;v!==null&&x.version<v.version&&f(g)}else f(g);return s.get(g)}function d(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:h,dispose:d}}function Lb(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function u(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*o,d),t.update(h,i,d))}function c(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let x=0;for(let v=0;v<d;v++)x+=h[v];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function Ib(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:St("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Nb(n,e,t){const i=new WeakMap,r=new zt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let C=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var d=C;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let T=a.attributes.position.count*M,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const y=new Float32Array(T*w*4*f),S=new p1(y,T,w,f);S.type=zi,S.needsUpdate=!0;const P=M*4;for(let I=0;I<f;I++){const N=p[I],W=m[I],L=_[I],z=T*w*4*I;for(let j=0;j<N.count;j++){const B=j*P;g===!0&&(r.fromBufferAttribute(N,j),y[z+B+0]=r.x,y[z+B+1]=r.y,y[z+B+2]=r.z,y[z+B+3]=0),x===!0&&(r.fromBufferAttribute(W,j),y[z+B+4]=r.x,y[z+B+5]=r.y,y[z+B+6]=r.z,y[z+B+7]=0),v===!0&&(r.fromBufferAttribute(L,j),y[z+B+8]=r.x,y[z+B+9]=r.y,y[z+B+10]=r.z,y[z+B+11]=L.itemSize===4?r.w:1)}}h={count:f,texture:S,size:new Me(T,w)},i.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Db(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,f=u.geometry,h=e.get(u,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const d=u.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const Ub={[Ym]:"LINEAR_TONE_MAPPING",[qm]:"REINHARD_TONE_MAPPING",[$m]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Zm]:"AGX_TONE_MAPPING",[Jm]:"NEUTRAL_TONE_MAPPING",[Km]:"CUSTOM_TONE_MAPPING"};function Fb(n,e,t,i,r,s){const o=new Wn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new ft;c.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ze([0,2,0,0,2,0],2));const f=new D1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ot(c,f),d=new M0(-1,1,1,-1,0,1);let g=null,x=null,v=!1,p,m=null,_=[],M=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let y=0;y<_.length;y++){const S=_[y];S.setSize&&S.setSize(T,w)}},this.setEffects=function(T){_=T,M=_.length>0&&_[0].isRenderPass===!0;const w=o.width,y=o.height;_.length>0&&a===null&&(a=new Wn(w,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(w,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&_.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new ua(w,y),s===!0&&(u.format=ts,u.type=oa)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<_.length;P++){const C=_[P];C.setSize&&C.setSize(w,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(T,w){if(v||T.toneMapping===Er&&_.length===0)return!1;if(m=w,w!==null){const y=w.width,S=w.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return M===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=Er,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=p,v=!0;let y=o,S=a;for(let P=0;P<_.length;P++){const C=_[P];C.enabled!==!1&&(C.render(T,S,y,w),C.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,f.defines={},yt.getTransfer(g)===At&&(f.defines.SRGB_TRANSFER="");const P=Ub[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(m),T.render(h,d),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}const W1=new yn,X1=new ua(1,1),Y1=new S1(1),q1=new p1,$1=new ME,K1=new M1,Vv=[],Wv=[],Xv=new Float32Array(16),Yv=new Float32Array(9),qv=new Float32Array(4);function ga(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Vv[r];if(s===void 0&&(s=new Float32Array(r),Vv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dh(n,e){let t=Wv[e];t===void 0&&(t=new Int32Array(e),Wv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ob(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function zb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function Bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function Gb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;qv.set(i),n.uniformMatrix2fv(this.addr,!1,qv),on(t,i)}}function Hb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;Yv.set(i),n.uniformMatrix3fv(this.addr,!1,Yv),on(t,i)}}function Vb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;Xv.set(i),n.uniformMatrix4fv(this.addr,!1,Xv),on(t,i)}}function Wb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Xb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function Yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function qb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function $b(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function Zb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function Jb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function Uh(n){return n.version===0&&(n.compareFunction=u1,n.needsUpdate=!0),n}function Qb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Uh(X1):s=W1,t.setTexture2D(e||s,r)}function jb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||$1,r)}function e3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Uh(Y1):s=K1,t.setTextureCube(e||s,r)}function t3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||q1,r)}function n3(n){switch(n){case 5126:return Ob;case 35664:return kb;case 35665:return zb;case 35666:return Bb;case 35674:return Gb;case 35675:return Hb;case 35676:return Vb;case 5124:case 35670:return Wb;case 35667:case 35671:return Xb;case 35668:case 35672:return Yb;case 35669:case 35673:return qb;case 5125:return $b;case 36294:return Kb;case 36295:return Zb;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return e3;case 36289:case 36303:case 36311:case 36292:return t3}}function i3(n,e){n.uniform1fv(this.addr,e)}function r3(n,e){const t=ga(e,this.size,2);n.uniform2fv(this.addr,t)}function s3(n,e){const t=ga(e,this.size,3);n.uniform3fv(this.addr,t)}function o3(n,e){const t=ga(e,this.size,4);n.uniform4fv(this.addr,t)}function a3(n,e){const t=ga(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function l3(n,e){const t=ga(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function u3(n,e){const t=ga(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c3(n,e){n.uniform1iv(this.addr,e)}function h3(n,e){n.uniform2iv(this.addr,e)}function f3(n,e){n.uniform3iv(this.addr,e)}function d3(n,e){n.uniform4iv(this.addr,e)}function p3(n,e){n.uniform1uiv(this.addr,e)}function m3(n,e){n.uniform2uiv(this.addr,e)}function g3(n,e){n.uniform3uiv(this.addr,e)}function v3(n,e){n.uniform4uiv(this.addr,e)}function _3(n,e,t){const i=this.cache,r=e.length,s=Dh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Uh(X1):o=W1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function x3(n,e,t){const i=this.cache,r=e.length,s=Dh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||$1,s[o])}function y3(n,e,t){const i=this.cache,r=e.length,s=Dh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Uh(Y1):o=K1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function M3(n,e,t){const i=this.cache,r=e.length,s=Dh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||q1,s[o])}function S3(n){switch(n){case 5126:return i3;case 35664:return r3;case 35665:return s3;case 35666:return o3;case 35674:return a3;case 35675:return l3;case 35676:return u3;case 5124:case 35670:return c3;case 35667:case 35671:return h3;case 35668:case 35672:return f3;case 35669:case 35673:return d3;case 5125:return p3;case 36294:return m3;case 36295:return g3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return _3;case 35679:case 36299:case 36307:return x3;case 35680:case 36300:case 36308:case 36293:return y3;case 36289:case 36303:case 36311:case 36292:return M3}}class w3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=n3(t.type)}}class E3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S3(t.type)}}class T3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Hf=/(\w+)(\])?(\[|\.)?/g;function $v(n,e){n.seq.push(e),n.map[e.id]=e}function A3(n,e,t){const i=n.name,r=i.length;for(Hf.lastIndex=0;;){const s=Hf.exec(i),o=Hf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){$v(t,u===void 0?new w3(a,n,e):new E3(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new T3(a),$v(t,f)),t=f}}}class Mc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);A3(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Kv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const b3=37297;let C3=0;function R3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Zv=new lt;function P3(n){yt._getMatrix(Zv,yt.workingColorSpace,n);const e=`mat3( ${Zv.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Qc:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+R3(n.getShaderSource(e),a)}else return s}function L3(n,e){const t=P3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const I3={[Ym]:"Linear",[qm]:"Reinhard",[$m]:"Cineon",[Ah]:"ACESFilmic",[Zm]:"AgX",[Jm]:"Neutral",[Km]:"Custom"};function N3(n,e){const t=I3[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xu=new R;function D3(){yt.getLuminanceCoefficients(Xu);const n=Xu.x.toFixed(4),e=Xu.y.toFixed(4),t=Xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function F3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function O3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ka(n){return n!==""}function Qv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const k3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wp(n){return n.replace(k3,z3)}function z3(n,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wp(t)}const B3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e_(n){return n.replace(B3,G3)}function G3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function t_(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const H3={[mc]:"SHADOWMAP_TYPE_PCF",[qa]:"SHADOWMAP_TYPE_VSM"};function V3(n){return H3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const W3={[Pl]:"ENVMAP_MODE_REFRACTION"};function X3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Y3={[Th]:"ENVMAP_BLENDING_MULTIPLY",[jw]:"ENVMAP_BLENDING_MIX",[eE]:"ENVMAP_BLENDING_ADD"};function q3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Y3[n.combine]||"ENVMAP_BLENDING_NONE"}function $3(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=V3(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=X3(t),f=q3(t),h=U3(t),d=F3(s),g=r.createProgram();let x,v,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ka).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ka).join(`
`),v.length>0&&(v+=`
`)):(x=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),v=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?ct.tonemapping_pars_fragment:"",t.toneMapping!==Er?N3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,L3("linearToOutputTexel",t.outputColorSpace),D3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),o=Wp(o),o=Qv(o,t),o=jv(o,t),a=Wp(a),a=Qv(a,t),a=jv(a,t),o=e_(o),a=e_(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",t.glslVersion===Qg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=p+x+o,_=p+v+a,M=Kv(r,r.VERTEX_SHADER,m),T=Kv(r,r.FRAGMENT_SHADER,_);r.attachShader(g,M),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(C){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(g)||"",N=r.getShaderInfoLog(M)||"",W=r.getShaderInfoLog(T)||"",L=I.trim(),z=N.trim(),j=W.trim();let B=!0,q=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,T);else{const H=Jv(r,M,"vertex"),K=Jv(r,T,"fragment");St("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+H+`
`+K)}else L!==""?rt("WebGLProgram: Program Info Log:",L):(z===""||j==="")&&(q=!1);q&&(C.diagnostics={runnable:B,programLog:L,vertexShader:{log:z,prefix:x},fragmentShader:{log:j,prefix:v}})}r.deleteShader(M),r.deleteShader(T),y=new Mc(r,g),S=O3(r,g)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,b3)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let K3=0;class Z3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new J3(e),t.set(e,i)),i}}class J3{constructor(e){this.id=K3++,this.code=e,this.usedTimes=0}}function Q3(n){return n===qs||n===Kc||n===Zc}function j3(n,e,t,i,r,s){const o=new m1,a=new Z3,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,P,C,I,N){const W=C.fog,L=I.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||z,j),q=h[y.type];let H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&rt("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));const K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=K!==void 0?K.length:0;let we=0;L.morphAttributes.position!==void 0&&(we=1),L.morphAttributes.normal!==void 0&&(we=2),L.morphAttributes.color!==void 0&&(we=3);let He,Z,Se,ve;if(q){const F=Qi[q];He=F.vertexShader,Z=F.fragmentShader}else{He=y.vertexShader,Z=y.fragmentShader;const F=a.getVertexShaderStage(y),Ae=a.getFragmentShaderStage(y);a.update(y,F,Ae),Se=F.id,ve=Ae.id}const be=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Ee=I.isInstancedMesh===!0,te=I.isBatchedMesh===!0,V=!!y.map,ne=!!y.matcap,le=!!B,X=le&&B.isPMREMTexture===!0,oe=!!y.aoMap,se=!!y.lightMap,ue=!!y.bumpMap&&y.wireframe===!1,ce=!!y.normalMap,Xe=!!y.displacementMap,Oe=!!y.emissiveMap,Je=!!y.metalnessMap,et=!!y.roughnessMap,st=y.anisotropy>0,k=y.clearcoat>0,Tt=y.diffuseRoughness>0,nt=y.dispersion>0,_e=y.retroreflectivity>0,he=y.iridescence>0,Fe=y.sheen>0,ge=y.transmission>0,Ie=st&&!!y.anisotropyMap,b=k&&!!y.clearcoatMap,E=k&&!!y.clearcoatNormalMap,G=k&&!!y.clearcoatRoughnessMap,me=Tt&&!!y.diffuseRoughnessMap,de=he&&!!y.iridescenceMap,Re=he&&!!y.iridescenceThicknessMap,Te=Fe&&!!y.sheenColorMap,ie=Fe&&!!y.sheenRoughnessMap,fe=!!y.specularMap,Le=!!y.specularColorMap,D=!!y.specularIntensityMap,pe=ge&&!!y.transmissionMap,ae=ge&&!!y.thicknessMap,Ue=!!y.gradientMap,Ne=!!y.alphaMap,U=y.alphaTest>0,J=!!y.alphaHash,xe=!!y.extensions;let Y=Er;y.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Y=n.toneMapping);const Pe=X?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ye={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:Z,defines:y.defines,customVertexShaderID:Se,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:te,batchingColor:te&&I._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&I.instanceColor!==null,instancingMorph:Ee&&I.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:V,matcap:ne,envMap:le,envMapMode:le&&B.mapping,envMapPMREM:X,envMapMaxLod:X?Pe.length-1:null,envMapSize:X?Pe[0].width:null,aoMap:oe,lightMap:se,bumpMap:ue,normalMap:ce,displacementMap:Xe,emissiveMap:Oe,normalMapObjectSpace:ce&&y.normalMapType===iE,normalMapTangentSpace:ce&&y.normalMapType===aa,packedNormalMap:ce&&y.normalMapType===aa&&Q3(y.normalMap.format),metalnessMap:Je,roughnessMap:et,anisotropy:st,anisotropyMap:Ie,clearcoat:k,clearcoatMap:b,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Tt,diffuseRoughnessMap:me,dispersion:nt,retroreflection:_e,iridescence:he,iridescenceMap:de,iridescenceThicknessMap:Re,sheen:Fe,sheenColorMap:Te,sheenRoughnessMap:ie,specularMap:fe,specularColorMap:Le,specularIntensityMap:D,transmission:ge,transmissionMap:pe,thicknessMap:ae,gradientMap:Ue,opaque:y.transparent===!1&&y.blending===ul&&y.alphaToCoverage===!1,alphaMap:Ne,alphaTest:U,alphaHash:J,combine:y.combine,mapUv:V&&d(y.map.channel),aoMapUv:oe&&d(y.aoMap.channel),lightMapUv:se&&d(y.lightMap.channel),bumpMapUv:ue&&d(y.bumpMap.channel),normalMapUv:ce&&d(y.normalMap.channel),displacementMapUv:Xe&&d(y.displacementMap.channel),emissiveMapUv:Oe&&d(y.emissiveMap.channel),metalnessMapUv:Je&&d(y.metalnessMap.channel),roughnessMapUv:et&&d(y.roughnessMap.channel),anisotropyMapUv:Ie&&d(y.anisotropyMap.channel),clearcoatMapUv:b&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(y.sheenRoughnessMap.channel),specularMapUv:fe&&d(y.specularMap.channel),specularColorMapUv:Le&&d(y.specularColorMap.channel),specularIntensityMapUv:D&&d(y.specularIntensityMap.channel),transmissionMapUv:pe&&d(y.transmissionMap.channel),thicknessMapUv:ae&&d(y.thicknessMap.channel),alphaMapUv:Ne&&d(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ce||st),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(V||Ne),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ce,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:we,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(F=>F.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:V&&y.map.isVideoTexture===!0&&yt.getTransfer(y.map.colorSpace)===At,decodeVideoTextureEmissive:Oe&&y.emissiveMap.isVideoTexture===!0&&yt.getTransfer(y.emissiveMap.colorSpace)===At,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kt,flipSided:y.side===Nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&y.extensions.multiDraw===!0||te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(v(S,y),p(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function p(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function m(y){const S=h[y.type];let P;if(S){const C=Qi[S];P=kl.clone(C.uniforms)}else P=y.uniforms;return P}function _(y,S){let P=c.get(S);return P!==void 0?++P.usedTimes:(P=new $3(n,S,y,r),u.push(P),c.set(S,P)),P}function M(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),c.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:m,acquireProgram:_,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:w}}function eC(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function tC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function n_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function i_(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,x,v,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:v,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=g,m.materialVariant=o(h),m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=v,m.group=p),e++,m}function l(h,d,g,x,v,p,m){m.reversedDepth===!0&&(v=-v);const _=a(h,d,g,x,v,p);g.transmission>0?i.push(_):g.transparent===!0?r.push(_):t.push(_)}function u(h,d,g,x,v,p){const m=a(h,d,g,x,v,p);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||tC),i.length>1&&i.sort(d||n_),r.length>1&&r.sort(d||n_)}function f(){for(let h=e,d=n.length;h<d;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:f,sort:c}}function nC(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new i_,n.set(i,[o])):r>=s.length?(o=new i_,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function iC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new ye};break;case"SpotLight":t={position:new R,direction:new R,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function rC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let sC=0;function oC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function aC(n){const e=new iC,t=rC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new R);const r=new R,s=new gt,o=new gt;function a(u){let c=0,f=0,h=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,g=0,x=0,v=0,p=0,m=0,_=0,M=0,T=0,w=0,y=0,S=0,P=0,C=0;u.sort(oC);for(let N=0,W=u.length;N<W;N++){const L=u[N],z=L.color,j=L.intensity,B=L.distance;let q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===qs?q=L.shadow.map.texture:q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=z.r*j,f+=z.g*j,h+=z.b*j;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],j);C++}else if(L.isSunLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,$=t.get(L);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=$,i.sunShadowMap[g]=q;const we=K.getViewportCount();for(let He=0;He<we;He++)i.sunShadowMatrix[x+He]=K.getMatrix(He),i.sunShadowCascade[x+He]=K._cascadeData[He];x+=we,g++}i.sun[d]=H,d++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,$=t.get(L);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,i.directionalShadow[v]=$,i.directionalShadowMap[v]=q,i.directionalShadowMatrix[v]=L.shadow.matrix,T++}i.directional[v]=H,v++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(z).multiplyScalar(j),H.distance=B,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[m]=H;const K=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,K.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[m]=K.matrix,L.castShadow){const $=t.get(L);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,i.spotShadow[m]=$,i.spotShadowMap[m]=q,y++}m++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(z).multiplyScalar(j),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=H,_++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const K=L.shadow,$=t.get(L);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=q,i.pointShadowMatrix[p]=L.shadow.matrix,w++}i.point[p]=H,p++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(j),H.groundColor.copy(L.groundColor).multiplyScalar(j),i.hemi[M]=H,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=h;const I=i.hash;(I.sunLength!==d||I.directionalLength!==v||I.pointLength!==p||I.spotLength!==m||I.rectAreaLength!==_||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==y||I.numSpotMaps!==S||I.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=v,i.spot.length=m,i.rectArea.length=_,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,I.sunLength=d,I.directionalLength=v,I.pointLength=p,I.spotLength=m,I.rectAreaLength=_,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=y,I.numSpotMaps=S,I.numLightProbes=C,i.version=sC++)}function l(u,c){let f=0,h=0,d=0,g=0,x=0,v=0;const p=c.matrixWorldInverse;for(let m=0,_=u.length;m<_;m++){const M=u[m];if(M.isSunLight){const T=i.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),f++}else if(M.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),h++}else if(M.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const T=i.hemi[v];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function r_(n){const e=new aC(n),t=[],i=[],r=[];function s(f){c.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function u(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function lC(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new r_(n),e.set(r,[a])):s>=o.length?(a=new r_(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const uC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hC=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],fC=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],s_=new gt,ka=new R,Vf=new R;function dC(n,e,t){let i=new Dl;const r=new Me,s=new Me,o=new zt,a=new U1,l=new bT,u={},c=t.maxTextureSize,f={[Ys]:Nn,[Nn]:Ys,[kt]:kt},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:uC,fragmentShader:cC}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new ft;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ot(g,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let p=this.type;this.render=function(w,y,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===Jy&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mc);const P=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(zs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const W=p!==this.type;W&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=w.length;L<z;L++){const j=w[L],B=j.shadow;if(B===void 0){rt("WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const q=B.getFrameExtents();r.multiply(q),s.copy(B.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/q.x),r.x=s.x*q.x,B.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/q.y),r.y=s.y*q.y,B.mapSize.y=s.y));const H=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||W===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===qa){if(j.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Wn(r.x,r.y,{format:qs,type:Vn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),B.map.texture.name=j.name+".shadowMap",B.map.depthTexture=new ua(r.x,r.y,zi),B.map.depthTexture.name=j.name+".shadowMapDepth",B.map.depthTexture.format=ds,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gn,B.map.depthTexture.magFilter=gn}else j.isPointLight?(B.map=new S0(r.x),B.map.depthTexture=new S1(r.x,ir)):(B.map=new Wn(r.x,r.y),B.map.depthTexture=new ua(r.x,r.y,ir)),B.map.depthTexture.name=j.name+".shadowMap",B.map.depthTexture.format=ds,this.type===mc?(B.map.depthTexture.compareFunction=H?l1:a1,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gn,B.map.depthTexture.magFilter=gn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();j.isPointLight!==!0&&B.updateMatrices(j,S);const $=B.camera.layers.mask&4294967294?B.camera.layers:S.layers;for(let we=0;we<K;we++){const He=B.getCamera(we);if(j.isPointLight){const Z=B.camera,Se=B.matrix,ve=j.distance||Z.far;ve!==Z.far&&(Z.far=ve,Z.updateProjectionMatrix()),ka.setFromMatrixPosition(j.matrixWorld),Z.position.copy(ka),Vf.copy(Z.position),Vf.add(hC[we]),Z.up.copy(fC[we]),Z.lookAt(Vf),Z.updateMatrixWorld(),Se.makeTranslation(-ka.x,-ka.y,-ka.z),s_.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(s_,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,we),n.clear();else{we===0&&(n.setRenderTarget(B.map),n.clear());const Z=B.getViewport(we);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),N.viewport(o)}i=B.getFrustum(we),M(y,S,He,j,$,this.type)}B.isPointLightShadow!==!0&&this.type===qa&&m(B,S),B.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(P,C,I)};function m(w,y){const S=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wn(r.x,r.y,{format:qs,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,S,h,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,S,d,x,null)}function _(w,y,S,P){let C=null;const I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const N=C.uuid,W=y.uuid;let L=u[N];L===void 0&&(L={},u[N]=L);let z=L[W];z===void 0&&(z=C.clone(),L[W]=z,y.addEventListener("dispose",T)),C=z}if(C.visible=y.visible,C.wireframe=y.wireframe,P===qa?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:f[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const N=n.properties.get(C);N.light=S}return C}function M(w,y,S,P,C,I){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===qa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=e.update(w),z=w.material;if(Array.isArray(z)){const j=L.groups;for(let B=0,q=j.length;B<q;B++){const H=j[B],K=z[H.materialIndex];if(K&&K.visible){const $=_(w,K,P,I);w.onBeforeShadow(n,w,y,S,L,$,H),n.renderBufferDirect(S,null,L,$,w,H),w.onAfterShadow(n,w,y,S,L,$,H)}}}else if(z.visible){const j=_(w,z,P,I);w.onBeforeShadow(n,w,y,S,L,j,null),n.renderBufferDirect(S,null,L,j,w,null),w.onAfterShadow(n,w,y,S,L,j,null)}}const W=w.children;for(let L=0,z=W.length;L<z;L++)M(W[L],y,S,P,C,I)}function T(w){w.target.removeEventListener("dispose",T);for(const S in u){const P=u[S],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function pC(n,e){function t(){let D=!1;const pe=new zt;let ae=null;const Ue=new zt(0,0,0,0);return{setMask:function(Ne){ae!==Ne&&!D&&(n.colorMask(Ne,Ne,Ne,Ne),ae=Ne)},setLocked:function(Ne){D=Ne},setClear:function(Ne,U,J,xe,Y){Y===!0&&(Ne*=xe,U*=xe,J*=xe),pe.set(Ne,U,J,xe),Ue.equals(pe)===!1&&(n.clearColor(Ne,U,J,xe),Ue.copy(pe))},reset:function(){D=!1,ae=null,Ue.set(-1,0,0,0)}}}function i(){let D=!1,pe=!1,ae=null,Ue=null,Ne=null;return{setReversed:function(U){if(pe!==U){const J=e.get("EXT_clip_control");U?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),pe=U;const xe=Ne;Ne=null,this.setClear(xe)}},getReversed:function(){return pe},setTest:function(U){U?Ce(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(U){ae!==U&&!D&&(n.depthMask(U),ae=U)},setFunc:function(U){if(pe&&(U=dE[U]),Ue!==U){switch(U){case Qd:n.depthFunc(n.NEVER);break;case jd:n.depthFunc(n.ALWAYS);break;case ep:n.depthFunc(n.LESS);break;case Rl:n.depthFunc(n.LEQUAL);break;case tp:n.depthFunc(n.EQUAL);break;case np:n.depthFunc(n.GEQUAL);break;case ip:n.depthFunc(n.GREATER);break;case rp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=U}},setLocked:function(U){D=U},setClear:function(U){Ne!==U&&(Ne=U,pe&&(U=1-U),n.clearDepth(U))},reset:function(){D=!1,ae=null,Ue=null,Ne=null,pe=!1}}}function r(){let D=!1,pe=null,ae=null,Ue=null,Ne=null,U=null,J=null,xe=null,Y=null;return{setTest:function(Pe){D||(Pe?Ce(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(Pe){pe!==Pe&&!D&&(n.stencilMask(Pe),pe=Pe)},setFunc:function(Pe,Ye,F){(ae!==Pe||Ue!==Ye||Ne!==F)&&(n.stencilFunc(Pe,Ye,F),ae=Pe,Ue=Ye,Ne=F)},setOp:function(Pe,Ye,F){(U!==Pe||J!==Ye||xe!==F)&&(n.stencilOp(Pe,Ye,F),U=Pe,J=Ye,xe=F)},setLocked:function(Pe){D=Pe},setClear:function(Pe){Y!==Pe&&(n.clearStencil(Pe),Y=Pe)},reset:function(){D=!1,pe=null,ae=null,Ue=null,Ne=null,U=null,J=null,xe=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},f={},h={},d=new WeakMap,g=[],x=null,v=!1,p=null,m=null,_=null,M=null,T=null,w=null,y=null,S=new ye(0,0,0),P=0,C=!1,I=null,N=null,W=null,L=null,z=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=q>=2);let K=null,$={};const we=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),Z=new zt().fromArray(we),Se=new zt().fromArray(He);function ve(D,pe,ae,Ue){const Ne=new Uint8Array(4),U=n.createTexture();n.bindTexture(D,U),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ae;J++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(pe+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return U}const be={};be[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ce(n.DEPTH_TEST),o.setFunc(Rl),ue(!1),ce(Kg),Ce(n.CULL_FACE),oe(zs);function Ce(D){c[D]!==!0&&(n.enable(D),c[D]=!0)}function Ee(D){c[D]!==!1&&(n.disable(D),c[D]=!1)}function te(D,pe){return h[D]!==pe?(n.bindFramebuffer(D,pe),h[D]=pe,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pe),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function V(D,pe){let ae=g,Ue=!1;if(D){ae=d.get(pe),ae===void 0&&(ae=[],d.set(pe,ae));const Ne=D.textures;if(ae.length!==Ne.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let U=0,J=Ne.length;U<J;U++)ae[U]=n.COLOR_ATTACHMENT0+U;ae.length=Ne.length,Ue=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(ae)}function ne(D){return x!==D?(n.useProgram(D),x=D,!0):!1}const le={[To]:n.FUNC_ADD,[Fw]:n.FUNC_SUBTRACT,[Ow]:n.FUNC_REVERSE_SUBTRACT};le[kw]=n.MIN,le[zw]=n.MAX;const X={[Bw]:n.ZERO,[Gw]:n.ONE,[Hw]:n.SRC_COLOR,[Qy]:n.SRC_ALPHA,[$w]:n.SRC_ALPHA_SATURATE,[Yw]:n.DST_COLOR,[Ww]:n.DST_ALPHA,[Vw]:n.ONE_MINUS_SRC_COLOR,[jy]:n.ONE_MINUS_SRC_ALPHA,[qw]:n.ONE_MINUS_DST_COLOR,[Xw]:n.ONE_MINUS_DST_ALPHA,[Kw]:n.CONSTANT_COLOR,[Zw]:n.ONE_MINUS_CONSTANT_COLOR,[Jw]:n.CONSTANT_ALPHA,[Qw]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(D,pe,ae,Ue,Ne,U,J,xe,Y,Pe){if(D===zs){v===!0&&(Ee(n.BLEND),v=!1);return}if(v===!1&&(Ce(n.BLEND),v=!0),D!==Uw){if(D!==p||Pe!==C){if((m!==To||T!==To)&&(n.blendEquation(n.FUNC_ADD),m=To,T=To),Pe)switch(D){case ul:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.ONE,n.ONE);break;case Zg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:St("WebGLState: Invalid blending: ",D);break}else switch(D){case ul:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zg:St("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jg:St("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:St("WebGLState: Invalid blending: ",D);break}_=null,M=null,w=null,y=null,S.set(0,0,0),P=0,p=D,C=Pe}return}Ne=Ne||pe,U=U||ae,J=J||Ue,(pe!==m||Ne!==T)&&(n.blendEquationSeparate(le[pe],le[Ne]),m=pe,T=Ne),(ae!==_||Ue!==M||U!==w||J!==y)&&(n.blendFuncSeparate(X[ae],X[Ue],X[U],X[J]),_=ae,M=Ue,w=U,y=J),(xe.equals(S)===!1||Y!==P)&&(n.blendColor(xe.r,xe.g,xe.b,Y),S.copy(xe),P=Y),p=D,C=!1}function se(D,pe){D.side===kt?Ee(n.CULL_FACE):Ce(n.CULL_FACE);let ae=D.side===Nn;pe&&(ae=!ae),ue(ae),D.blending===ul&&D.transparent===!1?oe(zs):oe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const Ue=D.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function ce(D){D!==Nw?(Ce(n.CULL_FACE),D!==N&&(D===Kg?n.cullFace(n.BACK):D===Dw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),N=D}function Xe(D){D!==W&&(B&&n.lineWidth(D),W=D)}function Oe(D,pe,ae){D?(Ce(n.POLYGON_OFFSET_FILL),(L!==pe||z!==ae)&&(L=pe,z=ae,o.getReversed()&&(pe=-pe,ae=-ae),n.polygonOffset(pe,ae))):Ee(n.POLYGON_OFFSET_FILL)}function Je(D){D?Ce(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function et(D){D===void 0&&(D=n.TEXTURE0+j-1),K!==D&&(n.activeTexture(D),K=D)}function st(D,pe,ae){ae===void 0&&(K===null?ae=n.TEXTURE0+j-1:ae=K);let Ue=$[ae];Ue===void 0&&(Ue={type:void 0,texture:void 0},$[ae]=Ue),(Ue.type!==D||Ue.texture!==pe)&&(K!==ae&&(n.activeTexture(ae),K=ae),n.bindTexture(D,pe||be[D]),Ue.type=D,Ue.texture=pe)}function k(){const D=$[K];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(D){St("WebGLState:",D)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(D){St("WebGLState:",D)}}function _e(){try{n.texSubImage2D(...arguments)}catch(D){St("WebGLState:",D)}}function he(){try{n.texSubImage3D(...arguments)}catch(D){St("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(D){St("WebGLState:",D)}}function ge(){try{n.compressedTexSubImage3D(...arguments)}catch(D){St("WebGLState:",D)}}function Ie(){try{n.texStorage2D(...arguments)}catch(D){St("WebGLState:",D)}}function b(){try{n.texStorage3D(...arguments)}catch(D){St("WebGLState:",D)}}function E(){try{n.texImage2D(...arguments)}catch(D){St("WebGLState:",D)}}function G(){try{n.texImage3D(...arguments)}catch(D){St("WebGLState:",D)}}function me(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function de(D,pe){f[D]!==pe&&(n.pixelStorei(D,pe),f[D]=pe)}function Re(D){Z.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function Te(D){Se.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Se.copy(D))}function ie(D,pe){let ae=u.get(pe);ae===void 0&&(ae=new WeakMap,u.set(pe,ae));let Ue=ae.get(D);Ue===void 0&&(Ue=n.getUniformBlockIndex(pe,D.name),n.uniformBlockBinding(pe,Ue,Ue),ae.set(D,Ue))}function fe(D,pe,ae){const Ne=u.get(pe).get(D);l[Ne]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ne,ae),l[Ne]=ae)}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},K=null,$={},h={},l={},d=new WeakMap,g=[],x=null,v=!1,p=null,m=null,_=null,M=null,T=null,w=null,y=null,S=new ye(0,0,0),P=0,C=!1,I=null,N=null,W=null,L=null,z=null,Z.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Ce,disable:Ee,bindFramebuffer:te,drawBuffers:V,useProgram:ne,setBlending:oe,setMaterial:se,setFlipSided:ue,setCullFace:ce,setLineWidth:Xe,setPolygonOffset:Oe,setScissorTest:Je,activeTexture:et,bindTexture:st,unbindTexture:k,compressedTexImage2D:Tt,compressedTexImage3D:nt,texImage2D:E,texImage3D:G,pixelStorei:de,getParameter:me,updateUBOMapping:ie,uniformBlockBinding:fe,texStorage2D:Ie,texStorage3D:b,texSubImage2D:_e,texSubImage3D:he,compressedTexSubImage2D:Fe,compressedTexSubImage3D:ge,scissor:Re,viewport:Te,reset:Le}}function mC(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Me,c=new WeakMap,f=new Set;let h;const d=new WeakMap,g=new Set,x=new FinalizationRegistry(b=>g.delete(b));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,E){return v?new OffscreenCanvas(b,E):jc("canvas")}function m(b,E,G){let me=1;const de=Ie(b);if((de.width>G||de.height>G)&&(me=G/Math.max(de.width,de.height)),me<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Re=Math.floor(me*de.width),Te=Math.floor(me*de.height);h===void 0&&(h=p(Re,Te));const ie=E?p(Re,Te):h;return ie.width=Re,ie.height=Te,ie.getContext("2d").drawImage(b,0,0,Re,Te),rt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Re+"x"+Te+")."),ie}else return"data"in b&&rt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),b;return b}function _(b){return b.generateMipmaps}function M(b){n.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(b,E,G,me,de,Re=!1){if(b!==null){if(n[b]!==void 0)return n[b];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Te;me&&(Te=e.get("EXT_texture_norm16"),Te||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=E;if(E===n.RED&&(G===n.FLOAT&&(ie=n.R32F),G===n.HALF_FLOAT&&(ie=n.R16F),G===n.UNSIGNED_BYTE&&(ie=n.R8),G===n.UNSIGNED_SHORT&&Te&&(ie=Te.R16_EXT),G===n.SHORT&&Te&&(ie=Te.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.R8UI),G===n.UNSIGNED_SHORT&&(ie=n.R16UI),G===n.UNSIGNED_INT&&(ie=n.R32UI),G===n.BYTE&&(ie=n.R8I),G===n.SHORT&&(ie=n.R16I),G===n.INT&&(ie=n.R32I)),E===n.RG&&(G===n.FLOAT&&(ie=n.RG32F),G===n.HALF_FLOAT&&(ie=n.RG16F),G===n.UNSIGNED_BYTE&&(ie=n.RG8),G===n.UNSIGNED_SHORT&&Te&&(ie=Te.RG16_EXT),G===n.SHORT&&Te&&(ie=Te.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.RG8UI),G===n.UNSIGNED_SHORT&&(ie=n.RG16UI),G===n.UNSIGNED_INT&&(ie=n.RG32UI),G===n.BYTE&&(ie=n.RG8I),G===n.SHORT&&(ie=n.RG16I),G===n.INT&&(ie=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),G===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),G===n.UNSIGNED_INT&&(ie=n.RGB32UI),G===n.BYTE&&(ie=n.RGB8I),G===n.SHORT&&(ie=n.RGB16I),G===n.INT&&(ie=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),G===n.UNSIGNED_INT&&(ie=n.RGBA32UI),G===n.BYTE&&(ie=n.RGBA8I),G===n.SHORT&&(ie=n.RGBA16I),G===n.INT&&(ie=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&Te&&(ie=Te.RGB16_EXT),G===n.SHORT&&Te&&(ie=Te.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),E===n.RGBA){const fe=Re?Qc:yt.getTransfer(de);G===n.FLOAT&&(ie=n.RGBA32F),G===n.HALF_FLOAT&&(ie=n.RGBA16F),G===n.UNSIGNED_BYTE&&(ie=fe===At?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Te&&(ie=Te.RGBA16_EXT),G===n.SHORT&&Te&&(ie=Te.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(b,E){let G;return b?E===null||E===ir||E===oa?G=n.DEPTH24_STENCIL8:E===zi?G=n.DEPTH32F_STENCIL8:E===Il&&(G=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ir||E===oa?G=n.DEPTH_COMPONENT24:E===zi?G=n.DEPTH_COMPONENT32F:E===Il&&(G=n.DEPTH_COMPONENT16),G}function S(b,E){return _(b)===!0||b.isFramebufferTexture&&b.minFilter!==gn&&b.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function P(b){const E=new WeakRef(b);i.get(b).__ref=E,g.add(E),x.register(b,E,E)}function C(b){const E=i.get(b).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function I(b){W(b.target)}function N(b){L(b.target)}function W(b){b.removeEventListener("dispose",I),C(b),j(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&f.delete(b)}function L(b){b.removeEventListener("dispose",N),C(b),q(b)}function z(){for(const b of g){const E=b.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):W(E))}g.clear(),f.clear()}function j(b){const E=i.get(b);if(E.__webglInit===void 0)return;const G=b.source,me=d.get(G);if(me){const de=me[E.__cacheKey];de.usedTimes--,de.usedTimes===0&&B(b),Object.keys(me).length===0&&d.delete(G)}i.remove(b)}function B(b){const E=i.get(b);n.deleteTexture(E.__webglTexture);const G=b.source,me=d.get(G);delete me[E.__cacheKey],o.memory.textures--}function q(b){const E=i.get(b);E.__depthDisposeCallback&&E.__depthDisposeCallback();const G=b.depthTexture;if(G&&G.renderTarget===b&&W(G),b.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(E.__webglFramebuffer[de]))for(let Re=0;Re<E.__webglFramebuffer[de].length;Re++)n.deleteFramebuffer(E.__webglFramebuffer[de][Re]);else n.deleteFramebuffer(E.__webglFramebuffer[de]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[de])}else{if(Array.isArray(E.__webglFramebuffer))for(let de=0;de<E.__webglFramebuffer.length;de++)n.deleteFramebuffer(E.__webglFramebuffer[de]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let de=0;de<E.__webglColorRenderbuffer.length;de++)E.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[de]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const me=b.textures;for(let de=0,Re=me.length;de<Re;de++){const Te=i.get(me[de]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),o.memory.textures--),i.remove(me[de])}i.remove(b)}let H=0;function K(){H=0}function $(){return H}function we(b){H=b}function He(){const b=H;return b>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,b}function Z(b){const E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.mipmapsAutoUpdate),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function Se(b,E){const G=i.get(b);if(b.isVideoTexture&&Fe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&G.__version!==b.version){const me=b.image;if(me===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{se(G,b,E);return}}else b.isExternalTexture&&(G.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function ve(b,E){const G=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&G.__version!==b.version){se(G,b,E);return}else b.isExternalTexture&&(G.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function be(b,E){const G=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&G.__version!==b.version){se(G,b,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function Ce(b,E){const G=i.get(b);if(b.version>0&&G.__version!==b.version){ue(G,b,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}const Ee={[Ll]:n.REPEAT,[yr]:n.CLAMP_TO_EDGE,[sp]:n.MIRRORED_REPEAT},te={[gn]:n.NEAREST,[tE]:n.NEAREST_MIPMAP_NEAREST,[pu]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[ff]:n.LINEAR_MIPMAP_NEAREST,[Mr]:n.LINEAR_MIPMAP_LINEAR},V={[sE]:n.NEVER,[u1]:n.ALWAYS,[oE]:n.LESS,[a1]:n.LEQUAL,[aE]:n.EQUAL,[l1]:n.GEQUAL,[lE]:n.GREATER,[uE]:n.NOTEQUAL};function ne(b,E){if(E.type===zi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===vn||E.magFilter===ff||E.magFilter===pu||E.magFilter===Mr||E.minFilter===vn||E.minFilter===ff||E.minFilter===pu||E.minFilter===Mr)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Ee[E.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Ee[E.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Ee[E.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,te[E.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,te[E.minFilter]),E.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,V[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===gn||E.minFilter!==pu&&E.minFilter!==Mr||E.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function le(b,E){let G=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",I),P(E));const me=E.source;let de=d.get(me);de===void 0&&(de={},d.set(me,de));const Re=Z(E);if(Re!==b.__cacheKey){de[Re]===void 0&&(de[Re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),de[Re].usedTimes++;const Te=de[b.__cacheKey];Te!==void 0&&(de[b.__cacheKey].usedTimes--,Te.usedTimes===0&&B(E)),b.__cacheKey=Re,b.__webglTexture=de[Re].texture}return G}function X(b,E,G){return Math.floor(Math.floor(b/G)/E)}function oe(b,E,G,me){const Re=b.updateRanges;if(Re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,me,E.data);else{Re.sort((D,pe)=>D.start-pe.start);let Te=0;for(let D=1;D<Re.length;D++){const pe=Re[Te],ae=Re[D],Ue=pe.start+pe.count,Ne=X(ae.start,E.width,4),U=X(pe.start,E.width,4);ae.start<=Ue+1&&Ne===U&&X(ae.start+ae.count-1,E.width,4)===Ne?pe.count=Math.max(pe.count,ae.start+ae.count-pe.start):(++Te,Re[Te]=ae)}Re.length=Te+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),fe=t.getParameter(n.UNPACK_SKIP_PIXELS),Le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let D=0,pe=Re.length;D<pe;D++){const ae=Re[D],Ue=Math.floor(ae.start/4),Ne=Math.ceil(ae.count/4),U=Ue%E.width,J=Math.floor(Ue/E.width),xe=Ne,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,U,J,xe,Y,G,me,E.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function se(b,E,G){let me=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(me=n.TEXTURE_3D);const de=le(b,E),Re=E.source;t.bindTexture(me,b.__webglTexture,n.TEXTURE0+G);const Te=i.get(Re);if(Re.version!==Te.__version||de===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const Y=yt.getPrimaries(yt.workingColorSpace),Pe=E.colorSpace===Jr?null:yt.getPrimaries(E.colorSpace),Ye=E.colorSpace===Jr||Y===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let fe=m(E.image,!1,r.maxTextureSize);fe=ge(E,fe);const Le=s.convert(E.format,E.colorSpace),D=s.convert(E.type);let pe=w(E.internalFormat,Le,D,E.normalized,E.colorSpace,E.isVideoTexture);ne(me,E);let ae;const Ue=E.mipmaps,Ne=E.isVideoTexture!==!0,U=Te.__version===void 0||de===!0,J=Re.dataReady,xe=S(E,fe);if(E.isDepthTexture)pe=y(E.format===ts,E.type),U&&(Ne?t.texStorage2D(n.TEXTURE_2D,1,pe,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,pe,fe.width,fe.height,0,Le,D,null));else if(E.isDataTexture)if(Ue.length>0){Ne&&U&&t.texStorage2D(n.TEXTURE_2D,xe,pe,Ue[0].width,Ue[0].height);for(let Y=0,Pe=Ue.length;Y<Pe;Y++)ae=Ue[Y],Ne?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ae.width,ae.height,Le,D,ae.data):t.texImage2D(n.TEXTURE_2D,Y,pe,ae.width,ae.height,0,Le,D,ae.data);E.generateMipmaps=!1}else Ne?(U&&t.texStorage2D(n.TEXTURE_2D,xe,pe,fe.width,fe.height),J&&oe(E,fe,Le,D)):t.texImage2D(n.TEXTURE_2D,0,pe,fe.width,fe.height,0,Le,D,fe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ne&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,pe,Ue[0].width,Ue[0].height,fe.depth);for(let Y=0,Pe=Ue.length;Y<Pe;Y++)if(ae=Ue[Y],E.format!==wi)if(Le!==null)if(Ne){if(J)if(E.layerUpdates.size>0){const Ye=kv(ae.width,ae.height,E.format,E.type);for(const F of E.layerUpdates){const Ae=ae.data.subarray(F*Ye/ae.data.BYTES_PER_ELEMENT,(F+1)*Ye/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,F,ae.width,ae.height,1,Le,Ae)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ae.width,ae.height,fe.depth,Le,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,pe,ae.width,ae.height,fe.depth,0,ae.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ae.width,ae.height,fe.depth,Le,D,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,pe,ae.width,ae.height,fe.depth,0,Le,D,ae.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ne&&U&&t.texStorage2D(n.TEXTURE_2D,xe,pe,Ue[0].width,Ue[0].height);for(let Y=0,Pe=Ue.length;Y<Pe;Y++)ae=Ue[Y],E.format!==wi?Le!==null?Ne?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ae.width,ae.height,Le,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,pe,ae.width,ae.height,0,ae.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ae.width,ae.height,Le,D,ae.data):t.texImage2D(n.TEXTURE_2D,Y,pe,ae.width,ae.height,0,Le,D,ae.data)}else if(E.isDataArrayTexture)if(Ne){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,pe,fe.width,fe.height,fe.depth),J)if(E.layerUpdates.size>0){const Y=kv(fe.width,fe.height,E.format,E.type);for(const Pe of E.layerUpdates){const Ye=fe.data.subarray(Pe*Y/fe.data.BYTES_PER_ELEMENT,(Pe+1)*Y/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,fe.width,fe.height,1,Le,D,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Le,D,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,fe.width,fe.height,fe.depth,0,Le,D,fe.data);else if(E.isData3DTexture)Ne?(U&&t.texStorage3D(n.TEXTURE_3D,xe,pe,fe.width,fe.height,fe.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Le,D,fe.data)):t.texImage3D(n.TEXTURE_3D,0,pe,fe.width,fe.height,fe.depth,0,Le,D,fe.data);else if(E.isFramebufferTexture){if(U)if(Ne)t.texStorage2D(n.TEXTURE_2D,xe,pe,fe.width,fe.height);else{let Y=fe.width,Pe=fe.height;for(let Ye=0;Ye<xe;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,pe,Y,Pe,0,Le,D,null),Y>>=1,Pe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),fe.parentNode!==Y){Y.appendChild(fe),f.add(E),Y.onpaint=Pe=>{const Ye=Pe.changedElements;for(const F of f)Ye.includes(F.image)&&(F.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,fe);else{const Ye=n.RGBA,F=n.RGBA,Ae=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,F,Ae,fe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Ne&&U){const Y=Ie(Ue[0]);t.texStorage2D(n.TEXTURE_2D,xe,pe,Y.width,Y.height)}for(let Y=0,Pe=Ue.length;Y<Pe;Y++)ae=Ue[Y],Ne?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Le,D,ae):t.texImage2D(n.TEXTURE_2D,Y,pe,Le,D,ae);E.generateMipmaps=!1}else if(Ne){if(U){const Y=Ie(fe);t.texStorage2D(n.TEXTURE_2D,xe,pe,Y.width,Y.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,D,fe)}else t.texImage2D(n.TEXTURE_2D,0,pe,Le,D,fe);_(E)&&E.mipmapsAutoUpdate===!0&&M(me),Te.__version=Re.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function ue(b,E,G){if(E.image.length!==6)return;const me=le(b,E),de=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+G);const Re=i.get(de);if(de.version!==Re.__version||me===!0){t.activeTexture(n.TEXTURE0+G);const Te=yt.getPrimaries(yt.workingColorSpace),ie=E.colorSpace===Jr?null:yt.getPrimaries(E.colorSpace),fe=E.colorSpace===Jr||Te===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Le=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,pe=[];for(let F=0;F<6;F++)!Le&&!D?pe[F]=m(E.image[F],!0,r.maxCubemapSize):pe[F]=D?E.image[F].image:E.image[F],pe[F]=ge(E,pe[F]);const ae=pe[0],Ue=s.convert(E.format,E.colorSpace),Ne=s.convert(E.type);let U=w(E.internalFormat,Ue,Ne,E.normalized,E.colorSpace);const J=E.isVideoTexture!==!0,xe=Re.__version===void 0||me===!0,Y=de.dataReady;let Pe=S(E,ae);ne(n.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(U=y(E.format===ts,E.type),xe)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,ae.width,ae.height);else for(let F=0;F<6;F++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,U,ae.width,ae.height,0,Ue,Ne,null)}else if(Le){J&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,U,ae.width,ae.height);for(let F=0;F<6;F++){Ye=pe[F].mipmaps;for(let Ae=0;Ae<Ye.length;Ae++){const it=Ye[Ae];E.format!==wi?Ue!==null?J?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae,0,0,it.width,it.height,Ue,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae,U,it.width,it.height,0,it.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae,0,0,it.width,it.height,Ue,Ne,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae,U,it.width,it.height,0,Ue,Ne,it.data)}}}else{if(Ye=E.mipmaps,J&&xe){Ye.length>0&&Pe++;const F=Ie(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,U,F.width,F.height)}for(let F=0;F<6;F++)if(D){J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,pe[F].width,pe[F].height,Ue,Ne,pe[F].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,U,pe[F].width,pe[F].height,0,Ue,Ne,pe[F].data);for(let Ae=0;Ae<Ye.length;Ae++){const dt=Ye[Ae].image[F].image;J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae+1,0,0,dt.width,dt.height,Ue,Ne,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae+1,U,dt.width,dt.height,0,Ue,Ne,dt.data)}}else{J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Ue,Ne,pe[F]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,U,Ue,Ne,pe[F]);for(let Ae=0;Ae<Ye.length;Ae++){const it=Ye[Ae];J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae+1,0,0,Ue,Ne,it.image[F]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae+1,U,Ue,Ne,it.image[F])}}}_(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Re.__version=de.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function ce(b,E,G,me,de,Re){const Te=s.convert(G.format,G.colorSpace),ie=s.convert(G.type),fe=w(G.internalFormat,Te,ie,G.normalized,G.colorSpace),Le=i.get(E),D=i.get(G);if(D.__renderTarget=E,!Le.__hasExternalTextures){const pe=Math.max(1,E.width>>Re),ae=Math.max(1,E.height>>Re);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,Re,fe,pe,ae,E.depth,0,Te,ie,null):t.texImage2D(de,Re,fe,pe,ae,0,Te,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),he(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,de,D.__webglTexture,0,_e(E)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,de,D.__webglTexture,Re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(b,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,b),E.depthBuffer){const me=E.depthTexture,de=me&&me.isDepthTexture?me.type:null,Re=y(E.stencilBuffer,de),Te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;he(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(E),Re,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(E),Re,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Re,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,b)}else{const me=E.textures;for(let de=0;de<me.length;de++){const Re=me[de],Te=s.convert(Re.format,Re.colorSpace),ie=s.convert(Re.type),fe=w(Re.internalFormat,Te,ie,Re.normalized,Re.colorSpace);he(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(E),fe,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(E),fe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,fe,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(b,E,G){const me=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const de=i.get(E.depthTexture);de.__renderTarget=E;const Re=me?E.depthTexture.image[0]:E.depthTexture.image;(!de.__webglTexture||Re.width!==E.width||Re.height!==E.height)&&(Re.width=E.width,Re.height=E.height,E.depthTexture.needsUpdate=!0),me?Ce(E.depthTexture,0):Se(E.depthTexture,0);const Te=de.__webglTexture,ie=_e(E),fe=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,Le=E.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ds)he(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,fe,Te,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Le,fe,Te,0);else if(E.depthTexture.format===ts)he(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,fe,Te,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Le,fe,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(b){const E=i.get(b),G=b.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==b.depthTexture){const me=b.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),me){const de=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,me.removeEventListener("dispose",de)};me.addEventListener("dispose",de),E.__depthDisposeCallback=de}E.__boundDepthTexture=me}if(b.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let me=0;me<6;me++)Oe(E.__webglFramebuffer[me],b,me);else b.texture.mipmaps.length>0?Oe(E.__webglFramebuffer[0],b,0):Oe(E.__webglFramebuffer,b,0);else if(G){E.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[me]),E.__webglDepthbuffer[me]===void 0)E.__webglDepthbuffer[me]=n.createRenderbuffer(),Xe(E.__webglDepthbuffer[me],b,!1);else{const de=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Re)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Xe(E.__webglDepthbuffer,b,!1);else{const de=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(b,E,G){const me=i.get(b);E!==void 0&&ce(me.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Je(b)}function st(b){const E=b.texture,G=i.get(b),me=i.get(E);b.addEventListener("dispose",N),P(b);const de=b.textures,Re=b.isWebGLCubeRenderTarget===!0,Te=de.length>1;if(Te||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=E.version,o.memory.textures++),Re){G.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0){G.__webglFramebuffer[ie]=[];for(let fe=0;fe<E.mipmaps.length;fe++)G.__webglFramebuffer[ie][fe]=n.createFramebuffer()}else G.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ie=0;ie<E.mipmaps.length;ie++)G.__webglFramebuffer[ie]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ie=0,fe=de.length;ie<fe;ie++){const Le=i.get(de[ie]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&he(b)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ie=0;ie<de.length;ie++){const fe=de[ie];G.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);const Le=s.convert(fe.format,fe.colorSpace),D=s.convert(fe.type),pe=w(fe.internalFormat,Le,D,fe.normalized,fe.colorSpace,b.isXRRenderTarget===!0),ae=_e(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,pe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,G.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(G.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Re){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E);for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0)for(let fe=0;fe<E.mipmaps.length;fe++)ce(G.__webglFramebuffer[ie][fe],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe);else ce(G.__webglFramebuffer[ie],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ie=0,fe=de.length;ie<fe;ie++){const Le=de[ie],D=i.get(Le);let pe=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(pe=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,D.__webglTexture),ne(pe,Le),ce(G.__webglFramebuffer,b,Le,n.COLOR_ATTACHMENT0+ie,pe,0),_(Le)&&M(pe)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ie=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,me.__webglTexture),ne(ie,E),E.mipmaps.length>0)for(let fe=0;fe<E.mipmaps.length;fe++)ce(G.__webglFramebuffer[fe],b,E,n.COLOR_ATTACHMENT0,ie,fe);else ce(G.__webglFramebuffer,b,E,n.COLOR_ATTACHMENT0,ie,0);_(E)?M(ie):E.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Je(b)}function k(b){const E=b.textures;for(let G=0,me=E.length;G<me;G++){const de=E[G];if(_(de)&&de.mipmapsAutoUpdate===!0){const Re=T(b),Te=i.get(de).__webglTexture;t.bindTexture(Re,Te),M(Re),t.unbindTexture()}}}const Tt=[];function nt(b){if(b.samples>0){if(he(b)===!1){const E=b.textures,G=b.width,me=b.height;let de=n.COLOR_BUFFER_BIT;const Re=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(b),ie=E.length>1;if(ie)for(let Le=0;Le<E.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Le=0;Le<E.length;Le++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);const D=i.get(E[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,G,me,0,0,G,me,de,n.NEAREST),l===!0&&(Tt.length=0,Tt.push(n.COLOR_ATTACHMENT0+Le),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Tt.push(Re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Le=0;Le<E.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);const D=i.get(E[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const E=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function _e(b){return Math.min(r.maxSamples,b.samples)}function he(b){const E=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Fe(b){const E=o.render.frame;c.get(b)!==E&&(c.set(b,E),b.update())}function ge(b,E){const G=b.colorSpace,me=b.format,de=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||G!==Jc&&G!==Jr&&(yt.getTransfer(G)===At?(me!==wi||de!==li)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):St("WebGLTextures: Unsupported texture color space:",G)),E}function Ie(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=He,this.resetTextureUnits=K,this.getTextureUnits=$,this.setTextureUnits=we,this.setTexture2D=Se,this.setTexture2DArray=ve,this.setTexture3D=be,this.setTextureCube=Ce,this.rebindTextures=et,this.setupRenderTarget=st,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=he,this.dispose=z}function gC(n,e){function t(i,r=Jr){let s;const o=yt.getTransfer(r);if(i===li)return n.UNSIGNED_BYTE;if(i===jm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===e0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===i1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===r1)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===t1)return n.BYTE;if(i===n1)return n.SHORT;if(i===Il)return n.UNSIGNED_SHORT;if(i===Qm)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===s1)return n.ALPHA;if(i===o1)return n.RGB;if(i===wi)return n.RGBA;if(i===ds)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===t0)return n.RED;if(i===n0)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===i0)return n.RG_INTEGER;if(i===r0)return n.RGBA_INTEGER;if(i===gc||i===vc||i===_c||i===xc)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===gc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===gc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===op||i===ap||i===lp||i===up)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===op)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ap)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===up)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cp||i===hp||i===fp||i===dp||i===pp||i===Kc||i===mp)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===cp||i===hp)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===dp)return s.COMPRESSED_R11_EAC;if(i===pp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Kc)return s.COMPRESSED_RG11_EAC;if(i===mp)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gp||i===vp||i===_p||i===xp||i===yp||i===Mp||i===Sp||i===wp||i===Ep||i===Tp||i===Ap||i===bp||i===Cp||i===Rp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_p)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ep)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ap)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rp)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pp||i===Lp||i===Ip)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Pp)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ip)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Np||i===Dp||i===Zc||i===Up)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Np)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Dp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Up)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const vC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_C=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class xC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new w1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new rn({vertexShader:vC,fragmentShader:_C,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yC extends Qs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,f=null,h=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",v=new xC,p={},m=t.getContextAttributes();let _=null,M=null;const T=[],w=[],y=new Me;let S=null,P=null;const C=new ai;C.viewport=new zt;const I=new ai;I.viewport=new zt;const N=[C,I],W=new PT;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Se=T[Z];return Se===void 0&&(Se=new Mf,T[Z]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(Z){let Se=T[Z];return Se===void 0&&(Se=new Mf,T[Z]=Se),Se.getGripSpace()},this.getHand=function(Z){let Se=T[Z];return Se===void 0&&(Se=new Mf,T[Z]=Se),Se.getHandSpace()};function j(Z){const Se=w.indexOf(Z.inputSource);if(Se===-1)return;const ve=T[Se];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,u||o),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",q);for(let Z=0;Z<T.length;Z++){const Se=w[Z];Se!==null&&(w[Z]=null,T[Z].disconnect(Se))}L=null,z=null,v.reset();for(const Z in p)delete p[Z];if(e.setRenderTarget(_),d=null,h=null,f=null,r=null,M=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),P!==null){const Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",B),r.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,Ce=null;m.depth&&(Ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?ts:ds,be=m.stencil?oa:ir);const Ee={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Ee),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Wn(h.textureWidth,h.textureHeight,{format:wi,type:li,depthTexture:new ua(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Wn(d.framebufferWidth,d.framebufferHeight,{format:wi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Z){for(let Se=0;Se<Z.removed.length;Se++){const ve=Z.removed[Se],be=w.indexOf(ve);be>=0&&(w[be]=null,T[be].disconnect(ve))}for(let Se=0;Se<Z.added.length;Se++){const ve=Z.added[Se];let be=w.indexOf(ve);if(be===-1){for(let Ee=0;Ee<T.length;Ee++)if(Ee>=w.length){w.push(ve),be=Ee;break}else if(w[Ee]===null){w[Ee]=ve,be=Ee;break}if(be===-1)break}const Ce=T[be];Ce&&Ce.connect(ve)}}function H(Z,Se){Se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let Se=Z.near,ve=Z.far;v.texture!==null&&(v.depthNear>0&&(Se=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),W.near=I.near=C.near=Se,W.far=I.far=C.far=ve,(L!==W.near||z!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,z=W.far),W.layers.mask=Z.layers.mask|6,C.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;const be=Z.parent,Ce=W.cameras;H(W,be);for(let Ee=0;Ee<Ce.length;Ee++)H(Ce[Ee],be);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,W,be)};function K(Z,Se,ve){ve===null?Z.matrix.copy(Se.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Se.projectionMatrix),Z.projectionMatrixInverse.copy(Se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fp*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(W)},this.getCameraTexture=function(Z){return p[Z]};let $=null;function we(Z,Se){if(c=Se.getViewerPose(u||o),g=Se,c!==null){const ve=c.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let be=!1;ve.length!==W.cameras.length&&(W.cameras.length=0,be=!0);for(let V=0;V<ve.length;V++){const ne=ve[V];let le=null;if(d!==null)le=d.getViewport(ne);else{const oe=f.getViewSubImage(h,ne);le=oe.viewport,V===0&&(e.setRenderTargetTextures(M,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(M))}let X=N[V];X===void 0&&(X=new ai,X.layers.enable(V),X.viewport=new zt,N[V]=X),X.matrix.fromArray(ne.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ne.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(le.x,le.y,le.width,le.height),V===0&&(W.matrix.copy(X.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),be===!0&&W.cameras.push(X)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const V=f.getDepthInformation(ve[0]);V&&V.isValid&&V.texture&&v.init(V,r.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let V=0;V<ve.length;V++){const ne=ve[V].camera;if(ne){let le=p[ne];le||(le=new w1,p[ne]=le);const X=f.getCameraImage(ne);le.sourceTexture=X}}}}for(let ve=0;ve<T.length;ve++){const be=w[ve],Ce=T[ve];be!==null&&Ce!==void 0&&Ce.update(be,Se,u||o)}$&&$(Z,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),g=null}const He=new B1;He.setAnimationLoop(we),this.setAnimationLoop=function(Z){$=Z},this.dispose=function(){}}}const MC=new gt,Z1=new lt;Z1.set(-1,0,0,0,1,0,0,0,1);function SC(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,N1(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function r(v,p,m,_,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(v,p):p.isMeshLambertMaterial?(s(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(v,p),f(v,p)):p.isMeshPhongMaterial?(s(v,p),c(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(v,p),h(v,p),p.isMeshPhysicalMaterial&&d(v,p,M)):p.isMeshMatcapMaterial?(s(v,p),g(v,p)):p.isMeshDepthMaterial?s(v,p):p.isMeshDistanceMaterial?(s(v,p),x(v,p)):p.isMeshNormalMaterial?s(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?l(v,p,m,_):p.isSpriteMaterial?u(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===Nn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===Nn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const m=e.get(p),_=m.envMap,M=m.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(MC.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Z1),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,m,_){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*m,v.scale.value=_*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function f(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function h(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,m){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,p){p.matcap&&(v.matcap.value=p.matcap)}function x(v,p){const m=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wC(n,e,t,i){let r={},s={};function o(m,_){const M=_.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,_){let M=r[m.id];M===void 0&&(g(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",v));const T=_.program;i.updateUBOMapping(m,T);const w=e.render.frame;s[m.id]!==w&&(u(m),s[m.id]=w)}function l(m){const _=n.createBuffer(),M=m.__size,T=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function u(m){const _=r[m.id],M=m.uniforms,T=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,y=M.length;w<y;w++){const S=M[w];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)c(S[P],w,P,T);else c(S,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,_,M,T){if(h(m,_,M,T)===!0){const w=m.__offset,y=m.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){const C=y[P],I=x(C,!0);f(C,m.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,m.__data)}}function f(m,_,M){typeof m=="number"||typeof m=="boolean"?_[M]=m:m.isMatrix3?(_[M]=m.elements[0],_[M+1]=m.elements[1],_[M+2]=m.elements[2],_[M+3]=0,_[M+4]=m.elements[3],_[M+5]=m.elements[4],_[M+6]=m.elements[5],_[M+7]=0,_[M+8]=m.elements[6],_[M+9]=m.elements[7],_[M+10]=m.elements[8],_[M+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-M),M):m.toArray(_,M)}function h(m,_,M,T){const w=m.value,y=_+"_"+M;if(Array.isArray(w)){T[y]===void 0&&(T[y]=[]);const S=T[y];let P=!1;for(let C=0;C<w.length;C++)d(w[C],S,C)===!0&&(P=!0);return P}return d(w,T,y)}function d(m,_,M){if(_[M]===void 0)return typeof m=="number"||typeof m=="boolean"?_[M]=m:ArrayBuffer.isView(m)?_[M]=m.slice():_[M]=m.clone(),!0;{const T=_[M];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return _[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function g(m){const _=m.uniforms;let M=0;const T=16;for(let y=0,S=_.length;y<S;y++){const P=Array.isArray(_[y])?_[y]:[_[y]];for(let C=0,I=P.length;C<I;C++){const N=P[C],W=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(_[y])||Array.isArray(N.value);let z=M;for(let B=0,q=W.length;B<q;B++){const H=W[B],K=x(H,L),$=M%T,we=$%K.boundary,He=$+we;M+=we,He!==0&&T-He<K.storage&&(M+=T-He),B===0&&(z=M),M+=K.storage}const j=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new j((M-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}const w=M%T;return w>0&&(M+=T-w),m.__size=M,m.__cache={},this}function x(m,_){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(m){const _=m.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:p}}const EC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $i=null;function TC(){return $i===null&&($i=new Ch(EC,16,16,qs,Vn),$i.name="DFG_LUT",$i.minFilter=vn,$i.magFilter=vn,$i.wrapS=yr,$i.wrapT=yr,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}class AC{constructor(e={}){const{canvas:t=hE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=li}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const x=d,v=new Set([r0,i0,n0]),p=new Set([li,ir,Il,oa,jm,e0]),m=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,w=null;const y=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,N=null,W=null,L=null,z=null;this._outputColorSpace=Kn;let j=0,B=0,q=null,H=-1,K=null;const $=new zt,we=new zt;let He=null;const Z=new ye(0);let Se=0,ve=t.width,be=t.height,Ce=1,Ee=null,te=null;const V=new zt(0,0,ve,be),ne=new zt(0,0,ve,be);let le=!1;const X=new Dl,oe=new c0;let se=!1,ue=!1;const ce=new gt,Xe=new R,Oe=new zt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function st(){return q===null?Ce:1}let k=i;function Tt(A,O){return t.getContext(A,O)}let nt,_e,he,Fe,ge,Ie,b,E,G,me,de,Re,Te,ie,fe,Le,D,pe,ae,Ue,Ne,U,J;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xm}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",F,!1),k===null){const O="webgl2";if(k=Tt(O,A),k===null)throw Tt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",F,!1),St("WebGLRenderer: "+A.message),A}function xe(){nt=new Rb(k),nt.init(),Ne=new gC(k,nt),_e=new _b(k,nt,e,Ne),he=new pC(k,nt),_e.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),W=k.createFramebuffer(),L=k.createFramebuffer(),z=k.createFramebuffer(),Fe=new Ib(k),ge=new eC,Ie=new mC(k,nt,he,ge,_e,Ne,Fe),b=new Cb(C),E=new DT(k),U=new gb(k,E),G=new Pb(k,E,Fe,U),me=new Db(k,G,E,U,Fe),pe=new Nb(k,_e,Ie),fe=new xb(ge),de=new j3(C,b,nt,_e,U,fe),Re=new SC(C,ge),Te=new nC,ie=new lC(nt),D=new mb(C,b,he,me,g,l),Le=new dC(C,me,_e),J=new wC(k,Fe,_e,he),ae=new vb(k,nt,Fe),Ue=new Lb(k,nt,Fe),Fe.programs=de.programs,C.capabilities=_e,C.extensions=nt,C.properties=ge,C.renderLists=Te,C.shadowMap=Le,C.state=he,C.info=Fe}x!==li&&(P=new Fb(x,t.width,t.height,a,r,s));const Y=new yC(C,k);this.xr=Y,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(A){A!==void 0&&(Ce=A,this.setSize(ve,be,!1))},this.getSize=function(A){return A.set(ve,be)},this.setSize=function(A,O,re=!0){if(Y.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=A,be=O,t.width=Math.floor(A*Ce),t.height=Math.floor(O*Ce),re===!0&&(t.style.width=A+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(ve*Ce,be*Ce).floor()},this.setDrawingBufferSize=function(A,O,re){ve=A,be=O,Ce=re,t.width=Math.floor(A*re),t.height=Math.floor(O*re),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(x===li){St("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(V)},this.setViewport=function(A,O,re,Q){A.isVector4?V.set(A.x,A.y,A.z,A.w):V.set(A,O,re,Q),he.viewport($.copy(V).multiplyScalar(st()).round())},this.getScissor=function(A){return A.copy(ne)},this.setScissor=function(A,O,re,Q){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,O,re,Q),he.scissor(we.copy(ne).multiplyScalar(st()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(A){he.setScissorTest(le=A)},this.setOpaqueSort=function(A){Ee=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,re=!0){let Q=0;if(A){let ee=!1;if(q!==null){const Be=q.texture.format;ee=v.has(Be)}if(ee){const Be=q.texture.type,$e=p.has(Be),ke=D.getClearColor(),We=D.getClearAlpha(),je=ke.r,ut=ke.g,_t=ke.b;$e?(m[0]=je,m[1]=ut,m[2]=_t,m[3]=We,k.clearBufferuiv(k.COLOR,0,m)):(_[0]=je,_[1]=ut,_[2]=_t,_[3]=We,k.clearBufferiv(k.COLOR,0,_))}else Q|=k.COLOR_BUFFER_BIT}O&&(Q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",F,!1),D.dispose(),Te.dispose(),ie.dispose(),Ie.dispose(),ge.dispose(),b.dispose(),me.dispose(),G.dispose(),U.dispose(),J.dispose(),de.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ni),Y.removeEventListener("sessionend",vi),Bt.stop()};function Pe(A){A.preventDefault(),eh("WebGLRenderer: Context Lost."),I=!0}function Ye(){eh("WebGLRenderer: Context Restored."),I=!1;const A=Fe.autoReset,O=Le.enabled,re=Le.autoUpdate,Q=Le.needsUpdate,ee=Le.type;xe(),Fe.autoReset=A,Le.enabled=O,Le.autoUpdate=re,Le.needsUpdate=Q,Le.type=ee}function F(A){St("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ae(A){const O=A.target;O.removeEventListener("dispose",Ae),it(O)}function it(A){dt(A),ge.remove(A)}function dt(A){const O=ge.get(A).programs;O!==void 0&&(O.forEach(function(re){de.releaseProgram(re)}),A.isShaderMaterial&&de.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,re,Q,ee,Be){O===null&&(O=Je);const $e=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,ke=Nr(A,O,re,Q,ee);he.setMaterial(Q,$e);let We=re.index,je=1;if(Q.wireframe===!0){if(We=G.getWireframeAttribute(re),We===void 0)return;je=2}const ut=re.drawRange,_t=re.attributes.position;let Ke=ut.start*je,xt=(ut.start+ut.count)*je;Be!==null&&(Ke=Math.max(Ke,Be.start*je),xt=Math.min(xt,(Be.start+Be.count)*je)),We!==null?(Ke=Math.max(Ke,0),xt=Math.min(xt,We.count)):_t!=null&&(Ke=Math.max(Ke,0),xt=Math.min(xt,_t.count));const Jt=xt-Ke;if(Jt<0||Jt===1/0)return;U.setup(ee,Q,ke,re,We);let It,Pt=ae;if(We!==null&&(It=E.get(We),Pt=Ue,Pt.setIndex(It)),ee.isMesh)Q.wireframe===!0?(he.setLineWidth(Q.wireframeLinewidth*st()),Pt.setMode(k.LINES)):Pt.setMode(k.TRIANGLES);else if(ee.isLine){let En=Q.linewidth;En===void 0&&(En=1),he.setLineWidth(En*st()),ee.isLineSegments?Pt.setMode(k.LINES):ee.isLineLoop?Pt.setMode(k.LINE_LOOP):Pt.setMode(k.LINE_STRIP)}else ee.isPoints?Pt.setMode(k.POINTS):ee.isSprite&&Pt.setMode(k.TRIANGLES);if(ee.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const En=ee._multiDrawStarts,Ze=ee._multiDrawCounts,Fn=ee._multiDrawCount,Et=We?E.get(We).bytesPerElement:1,Ss=ge.get(Q).currentProgram.getUniforms();for(let Tn=0;Tn<Fn;Tn++)Ss.setValue(k,"_gl_DrawID",Tn),Pt.render(En[Tn]/Et,Ze[Tn])}else if(ee.isInstancedMesh)Pt.renderInstances(Ke,Jt,ee.count);else if(re.isInstancedBufferGeometry){const En=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ze=Math.min(re.instanceCount,En);Pt.renderInstances(Ke,Jt,Ze)}else Pt.render(Ke,Jt)};function $t(A,O,re,Q){N!==null&&A.isNodeMaterial&&N.setObject(Q,A),se===!0&&fe.setState(A,re,!1),A.transparent===!0&&A.side===kt&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,or(A,O,Q),A.side=Ys,A.needsUpdate=!0,or(A,O,Q),A.side=kt):or(A,O,Q)}this.compile=function(A,O,re=null){re===null&&(re=A),N!==null&&N.renderStart(A,O,re),w=ie.get(re),w.init(O),S.push(w),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(O.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),A!==re&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(O.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),ue=this.localClippingEnabled,se=fe.init(this.clippingPlanes,ue),se===!0&&fe.setGlobalState(this.clippingPlanes,O),N!==null&&Le.render(w.state.shadowsArray,re,O);const Q=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Be=ee.material;if(Be)if(Array.isArray(Be))for(let $e=0;$e<Be.length;$e++){const ke=Be[$e];$t(ke,re,O,ee),Q.add(ke)}else $t(Be,re,O,ee),Q.add(Be)}),w=S.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(A,O,re=null){const Q=this.compile(A,O,re);return new Promise(ee=>{function Be(){if(Q.forEach(function($e){const We=ge.get($e).currentProgram;(We===void 0||We.isReady())&&Q.delete($e)}),Q.size===0){ee(A);return}setTimeout(Be,10)}nt.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let hn=null;function Sn(A){hn&&hn(A)}function ni(){Bt.stop()}function vi(){Bt.start()}const Bt=new B1;Bt.setAnimationLoop(Sn),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(A){hn=A,Y.setAnimationLoop(A),A===null?Bt.stop():Bt.start()},Y.addEventListener("sessionstart",ni),Y.addEventListener("sessionend",vi),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){St("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(A,O);const re=Y.enabled===!0&&Y.isPresenting===!0,Q=P!==null&&(q===null||re)&&P.begin(C,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,O,q),w=ie.get(A,S.length),w.init(O),w.state.textureUnits=Ie.getTextureUnits(),S.push(w),ce.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?oe.setFromArrayCamera(O):X.setFromProjectionMatrix(ce,Bi,O.reversedDepth),ue=this.localClippingEnabled,se=fe.init(this.clippingPlanes,ue),T=Te.get(A,y.length),T.init(),y.push(T),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const $e=C.xr.getDepthSensingMesh();$e!==null&&wn($e,O,-1/0,C.sortObjects)}wn(A,O,0,C.sortObjects),T.finish(),N!==null&&N.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(Ee,te),et=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,et&&D.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),se===!0&&fe.beginShadows();const ee=w.state.shadowsArray;if(Le.render(ee,A,O),se===!0&&fe.endShadows(),(Q&&P.hasRenderPass())===!1){const $e=T.opaque,ke=T.transmissive;if(w.setupLights(),O.isArrayCamera){const We=O.cameras;if(ke.length>0)for(let je=0,ut=We.length;je<ut;je++){const _t=We[je];qn($e,ke,A,_t)}et&&D.render(A);for(let je=0,ut=We.length;je<ut;je++){const _t=We[je];ii(T,A,_t,_t.viewport)}}else ke.length>0&&qn($e,ke,A,O),et&&D.render(A),ii(T,A,O)}q!==null&&B===0&&(Ie.updateMultisampleRenderTarget(q),Ie.updateRenderTargetMipmap(q)),Q&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,O),U.resetDefaultState(),H=-1,K=null,S.pop(),S.length>0?(w=S[S.length-1],Ie.setTextureUnits(w.state.textureUnits),se===!0&&fe.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,N!==null&&N.renderEnd()};function wn(A,O,re,Q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const $e=O.isArrayCamera?oe:X;if(!A.frustumCulled||A.intersectsFrustum($e)){Q&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);const ke=me.update(A),We=A.material;We.visible&&T.push(A,ke,We,re,Oe.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){const $e=O.isArrayCamera?oe:X;if(!A.frustumCulled||A.intersectsFrustum($e)){const ke=me.update(A),We=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Oe.copy(ke.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(We)){const je=ke.groups;for(let ut=0,_t=je.length;ut<_t;ut++){const Ke=je[ut],xt=We[Ke.materialIndex];xt&&xt.visible&&T.push(A,ke,xt,re,Oe.z,Ke,O)}}else We.visible&&T.push(A,ke,We,re,Oe.z,null,O)}}}const Be=A.children;for(let $e=0,ke=Be.length;$e<ke;$e++)wn(Be[$e],O,re,Q)}function ii(A,O,re,Q){const{opaque:ee,transmissive:Be,transparent:$e}=A;w.setupLightsView(re),se===!0&&fe.setGlobalState(C.clippingPlanes,re),Q&&he.viewport($.copy(Q)),ee.length>0&&en(ee,O,re),Be.length>0&&en(Be,O,re),$e.length>0&&en($e,O,re),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function qn(A,O,re,Q){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){const Ke=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new Wn(1,1,{generateMipmaps:!0,type:Ke?Vn:li,minFilter:Mr,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}const Be=w.state.transmissionRenderTarget[Q.id],$e=Q.viewport||$;Be.setSize($e.z*C.transmissionResolutionScale,$e.w*C.transmissionResolutionScale);const ke=C.getRenderTarget(),We=C.getActiveCubeFace(),je=C.getActiveMipmapLevel();C.setRenderTarget(Be),C.getClearColor(Z),Se=C.getClearAlpha(),Se<1&&C.setClearColor(16777215,.5),C.clear(),et&&D.render(re);const ut=C.toneMapping;C.toneMapping=Er;const _t=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),se===!0&&fe.setGlobalState(C.clippingPlanes,Q),en(A,re,Q),Ie.updateMultisampleRenderTarget(Be),Ie.updateRenderTargetMipmap(Be),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let xt=0,Jt=O.length;xt<Jt;xt++){const It=O[xt],{object:Pt,geometry:En,material:Ze,group:Fn}=It;if(Ze.side===kt&&Pt.layers.test(Q.layers)){const Et=Ze.side;Ze.side=Nn,Ze.needsUpdate=!0,_a(Pt,re,Q,En,Ze,Fn),Ze.side=Et,Ze.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ie.updateMultisampleRenderTarget(Be),Ie.updateRenderTargetMipmap(Be))}C.setRenderTarget(ke,We,je),C.setClearColor(Z,Se),_t!==void 0&&(Q.viewport=_t),C.toneMapping=ut}function en(A,O,re){const Q=O.isScene===!0?O.overrideMaterial:null;for(let ee=0,Be=A.length;ee<Be;ee++){const $e=A[ee],{object:ke,geometry:We,group:je}=$e;let ut=$e.material;ut.allowOverride===!0&&Q!==null&&(ut=Q),ke.layers.test(re.layers)&&_a(ke,O,re,We,ut,je)}}function _a(A,O,re,Q,ee,Be){N!==null&&ee.isNodeMaterial&&N.setObject(A,ee),A.onBeforeRender(C,O,re,Q,ee,Be),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(C,O,re,Q,A,Be),ee.transparent===!0&&ee.side===kt&&ee.forceSinglePass===!1?(ee.side=Nn,ee.needsUpdate=!0,C.renderBufferDirect(re,O,Q,ee,A,Be),ee.side=Ys,ee.needsUpdate=!0,C.renderBufferDirect(re,O,Q,ee,A,Be),ee.side=kt):C.renderBufferDirect(re,O,Q,ee,A,Be),A.onAfterRender(C,O,re,Q,ee,Be)}function xs(A){let O=0;for(const re of A)re.texture!==null&&O++;return O}function or(A,O,re){O.isScene!==!0&&(O=Je);const Q=ge.get(A),ee=w.state.lights,Be=w.state.shadowsArray,$e=ee.state.version,ke=de.getParameters(A,ee.state,Be,O,re,w.state.lightProbeGridArray),We=de.getProgramCacheKey(ke);let je=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,Q.fog=O.fog;const ut=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=b.get(A.envMap||Q.environment,ut),Q.envMapRotation=Q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,je===void 0&&(A.addEventListener("dispose",Ae),je=new Map,Q.programs=je,Q.programVariants=new Map);let _t=je.get(We);if(_t!==void 0){if(Q.currentProgram===_t&&Q.lightsStateVersion===$e)return eo(A,ke),_t}else ke.uniforms=de.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,re,ke),A.onBeforeCompile(ke,C),_t=de.acquireProgram(ke,We),je.set(We,_t),Q.uniforms=ke.uniforms;const Ke=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=fe.uniform),eo(A,ke),Q.needsLights=Kl(A),Q.lightsStateVersion=$e,Q.needsLights&&(Ke.ambientLightColor.value=ee.state.ambient,Ke.lightProbe.value=ee.state.probe,Ke.sunLights.value=ee.state.sun,Ke.sunLightShadows.value=ee.state.sunShadow,Ke.directionalLights.value=ee.state.directional,Ke.directionalLightShadows.value=ee.state.directionalShadow,Ke.spotLights.value=ee.state.spot,Ke.spotLightShadows.value=ee.state.spotShadow,Ke.rectAreaLights.value=ee.state.rectArea,Ke.ltc_1.value=ee.state.rectAreaLTC1,Ke.ltc_2.value=ee.state.rectAreaLTC2,Ke.pointLights.value=ee.state.point,Ke.pointLightShadows.value=ee.state.pointShadow,Ke.hemisphereLights.value=ee.state.hemi,Ke.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ke.sunShadowCascade.value=ee.state.sunShadowCascade,Ke.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ke.spotLightMatrix.value=ee.state.spotLightMatrix,Ke.spotLightMap.value=ee.state.spotLightMap,Ke.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=xs(w.state.lightProbeGridArray),Q.currentProgram=_t,Q.uniformsList=null,_t}function ys(A,O,re,Q,ee){const Be=ge.get(A),$e=Be.currentProgram.id+","+Q+","+ee;let ke=Be.programVariants.get($e);return ke===void 0?(ke=or(A,O,re),Be.programVariants.set($e,ke)):(Be.currentProgram=ke,Be.uniformsList=null,Be.outputColorSpace=Q,Be.toneMapping=ee),ke}function xa(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Mc.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function eo(A,O){const re=ge.get(A);re.outputColorSpace=O.outputColorSpace,re.batching=O.batching,re.batchingColor=O.batchingColor,re.instancing=O.instancing,re.instancingColor=O.instancingColor,re.instancingMorph=O.instancingMorph,re.skinning=O.skinning,re.morphTargets=O.morphTargets,re.morphNormals=O.morphNormals,re.morphColors=O.morphColors,re.morphTargetsCount=O.morphTargetsCount,re.numClippingPlanes=O.numClippingPlanes,re.numIntersection=O.numClipIntersection,re.vertexAlphas=O.vertexAlphas,re.vertexTangents=O.vertexTangents,re.toneMapping=O.toneMapping}function Nr(A,O,re,Q,ee){O.isScene!==!0&&(O=Je),Ie.resetTextureUnits();const Be=O.fog,$e=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?O.environment:null,ke=q===null?C.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:yt.workingColorSpace,We=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,je=b.get(Q.envMap||$e,We),ut=Q.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,_t=!!re.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ke=!!re.morphAttributes.position,xt=!!re.morphAttributes.normal,Jt=!!re.morphAttributes.color;let It=Er;Q.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(It=C.toneMapping);const Pt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,En=Pt!==void 0?Pt.length:0,Ze=ge.get(Q),Fn=w.state.lights;if(se===!0&&(ue===!0||A!==K)){const Gt=A===K&&Q.id===H;fe.setState(Q,A,Gt)}let Et=!1,Ss=!1;Q.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Fn.state.version||ee.isBatchedMesh&&Ze.batching===!1||!ee.isBatchedMesh&&Ze.batching===!0||ee.isBatchedMesh&&Ze.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ze.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ze.instancing===!1||!ee.isInstancedMesh&&Ze.instancing===!0||ee.isSkinnedMesh&&Ze.skinning===!1||!ee.isSkinnedMesh&&Ze.skinning===!0||ee.isInstancedMesh&&Ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ze.instancingMorph===!1&&ee.morphTexture!==null||Ze.envMap!==je||Q.fog===!0&&Ze.fog!==Be||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==fe.numPlanes||Ze.numIntersection!==fe.numIntersection)||Ze.vertexAlphas!==ut||Ze.vertexTangents!==_t||Ze.morphTargets!==Ke||Ze.morphNormals!==xt||Ze.morphColors!==Jt||Ze.morphTargetsCount!==En||Ze.numLightProbeGrids!==xs(w.state.lightProbeGridArray)?Et=!0:(Ze.outputColorSpace!==ke||Ze.toneMapping!==It)&&(Ss=!0):(Et=!0,Ze.__version=Q.version);let Tn=Ze.currentProgram;(Et===!0||Ss===!0)&&(Tn=Ss===!0?ys(Q,O,ee,ke,It):or(Q,O,ee),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,Tn,Ze));let Zl=!1,Dr=!1,ws=!1;const Mt=Tn.getUniforms(),fn=Ze.uniforms;if(he.useProgram(Tn.program)&&(Zl=!0,Dr=!0,ws=!0),Q.id!==H&&(H=Q.id,Dr=!0),Zl||K!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Mt.setValue(k,"projectionMatrix",A.projectionMatrix),Mt.setValue(k,"viewMatrix",A.matrixWorldInverse);const an=Mt.map.cameraPosition;an!==void 0&&an.setValue(k,Xe.setFromMatrixPosition(A.matrixWorld)),_e.logarithmicDepthBuffer&&Mt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Mt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,Dr=!0,ws=!0)}if(Ze.needsLights&&(Fn.state.sunShadowMap.length>0&&Mt.setValue(k,"sunShadowMap",Fn.state.sunShadowMap,Ie),Fn.state.directionalShadowMap.length>0&&Mt.setValue(k,"directionalShadowMap",Fn.state.directionalShadowMap,Ie),Fn.state.spotShadowMap.length>0&&Mt.setValue(k,"spotShadowMap",Fn.state.spotShadowMap,Ie),Fn.state.pointShadowMap.length>0&&Mt.setValue(k,"pointShadowMap",Fn.state.pointShadowMap,Ie)),ee.isSkinnedMesh){Mt.setOptional(k,ee,"bindMatrix"),Mt.setOptional(k,ee,"bindMatrixInverse");const Gt=ee.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Mt.setValue(k,"boneTexture",Gt.boneTexture,Ie))}ee.isBatchedMesh&&(Mt.setOptional(k,ee,"batchingTexture"),Mt.setValue(k,"batchingTexture",ee._matricesTexture,Ie),Mt.setOptional(k,ee,"batchingIdTexture"),Mt.setValue(k,"batchingIdTexture",ee._indirectTexture,Ie),Mt.setOptional(k,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Mt.setValue(k,"batchingColorTexture",ee._colorsTexture,Ie));const Pi=re.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&pe.update(ee,re,Tn),(Dr||Ze.receiveShadow!==ee.receiveShadow)&&(Ze.receiveShadow=ee.receiveShadow,Mt.setValue(k,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&O.environment!==null&&(fn.envMapIntensity.value=O.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=TC()),Dr){if(Mt.setValue(k,"toneMappingExposure",C.toneMappingExposure),Ze.needsLights&&Ms(fn,ws),Be&&Q.fog===!0&&Re.refreshFogUniforms(fn,Be),Re.refreshMaterialUniforms(fn,Q,Ce,be,w.state.transmissionRenderTarget[A.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){const Gt=M;let an=0;for(const ar of w.state.lightProbeGridArray)ar.texture!==null&&(Gt.textures[an]=ar.texture,Gt.min[an]=ar.boundingBox.min,Gt.max[an]=ar.boundingBox.max,Gt.resolution[an]=ar.resolution,an++);for(const ar in Gt)Gt[ar].length=an;fn.probesSH.value=Gt.textures,fn.probesMin.value=Gt.min,fn.probesMax.value=Gt.max,fn.probesResolution.value=Gt.resolution}Mc.upload(k,xa(Ze),fn,Ie)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Mc.upload(k,xa(Ze),fn,Ie),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Mt.setValue(k,"center",ee.center),Mt.setValue(k,"modelViewMatrix",ee.modelViewMatrix),Mt.setValue(k,"normalMatrix",ee.normalMatrix),Mt.setValue(k,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const Gt=Q.uniformsGroups;for(let an=0,ar=Gt.length;an<ar;an++){const k0=Gt[an];J.update(k0,Tn),J.bind(k0,Tn)}}return Tn}function Ms(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Kl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,O,re){const Q=ge.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ge.get(A.texture).__webglTexture=O,ge.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:re,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const re=ge.get(A);re.__webglFramebuffer=O,re.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,re=0){q=A,j=O,B=re;let Q=null,ee=!1,Be=!1;if(A){const ke=ge.get(A);if(ke.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(k.FRAMEBUFFER,ke.__webglFramebuffer),$.copy(A.viewport),we.copy(A.scissor),He=A.scissorTest,he.viewport($),he.scissor(we),he.setScissorTest(He),H=-1;return}else if(ke.__webglFramebuffer===void 0)Ie.setupRenderTarget(A);else if(ke.__hasExternalTextures)Ie.rebindTextures(A,ge.get(A.texture).__webglTexture,ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ut=A.depthTexture;if(ke.__boundDepthTexture!==ut){if(ut!==null&&ge.has(ut)&&(A.width!==ut.image.width||A.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(A)}}const We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Be=!0);const je=ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[O])?Q=je[O][re]:Q=je[O],ee=!0):A.samples>0&&Ie.useMultisampledRTT(A)===!1?Q=ge.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?Q=je[re]:Q=je,$.copy(A.viewport),we.copy(A.scissor),He=A.scissorTest}else $.copy(V).multiplyScalar(Ce).floor(),we.copy(ne).multiplyScalar(Ce).floor(),He=le;if(re!==0&&(Q=W),he.bindFramebuffer(k.FRAMEBUFFER,Q)&&he.drawBuffers(A,Q),he.viewport($),he.scissor(we),he.setScissorTest(He),ee){const ke=ge.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,ke.__webglTexture,re)}else if(Be){const ke=O;for(let We=0;We<A.textures.length;We++){const je=ge.get(A.textures[We]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+We,je.__webglTexture,re,ke)}}else if(A!==null&&re!==0){const ke=ge.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ke.__webglTexture,re)}H=-1};function to(A){const O=ge.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=_e.textureFormatReadable(A.format),O.__typeReadable=_e.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,re,Q,ee,Be,$e,ke=0){if(!(A&&A.isWebGLRenderTarget)){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e],Array.isArray(We)&&(We=We[0])),We){he.bindFramebuffer(k.FRAMEBUFFER,We);try{const je=A.textures[ke],ut=je.format,_t=je.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ke);const Ke=to(je);if(Ke.__formatReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Q&&re>=0&&re<=A.height-ee&&k.readPixels(O,re,Q,ee,Ne.convert(ut),Ne.convert(_t),Be)}finally{const je=q!==null?ge.get(q).__webglFramebuffer:null;he.bindFramebuffer(k.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(A,O,re,Q,ee,Be,$e,ke=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e],Array.isArray(We)&&(We=We[0])),We)if(O>=0&&O<=A.width-Q&&re>=0&&re<=A.height-ee){he.bindFramebuffer(k.FRAMEBUFFER,We);const je=A.textures[ke],ut=je.format,_t=je.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ke);const Ke=to(je);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,xt),k.bufferData(k.PIXEL_PACK_BUFFER,Be.byteLength,k.STREAM_READ),k.readPixels(O,re,Q,ee,Ne.convert(ut),Ne.convert(_t),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Jt=q!==null?ge.get(q).__webglFramebuffer:null;he.bindFramebuffer(k.FRAMEBUFFER,Jt);const It=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await fE(k,It,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,xt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Be),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(xt),k.deleteSync(It),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,re=0){const Q=Math.pow(2,-re),ee=Math.floor(A.image.width*Q),Be=Math.floor(A.image.height*Q),$e=O!==null?O.x:0,ke=O!==null?O.y:0;Ie.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,re,0,0,$e,ke,ee,Be),he.unbindTexture()},this.copyTextureToTexture=function(A,O,re=null,Q=null,ee=0,Be=0){let $e,ke,We,je,ut,_t,Ke,xt,Jt;const It=A.isCompressedTexture?A.mipmaps[Be]:A.image;if(re!==null)$e=re.max.x-re.min.x,ke=re.max.y-re.min.y,We=re.isBox3?re.max.z-re.min.z:1,je=re.min.x,ut=re.min.y,_t=re.isBox3?re.min.z:0;else{const Mt=Math.pow(2,-ee);$e=Math.floor(It.width*Mt),ke=Math.floor(It.height*Mt),A.isDataArrayTexture?We=It.depth:A.isData3DTexture?We=Math.floor(It.depth*Mt):We=1,je=0,ut=0,_t=0}Q!==null?(Ke=Q.x,xt=Q.y,Jt=Q.z):(Ke=0,xt=0,Jt=0);const Pt=Ne.convert(O.format),En=Ne.convert(O.type);let Ze;O.isData3DTexture?(Ie.setTexture3D(O,0),Ze=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ie.setTexture2DArray(O,0),Ze=k.TEXTURE_2D_ARRAY):(Ie.setTexture2D(O,0),Ze=k.TEXTURE_2D),he.activeTexture(k.TEXTURE0),he.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),he.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),he.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);const Fn=he.getParameter(k.UNPACK_ROW_LENGTH),Et=he.getParameter(k.UNPACK_IMAGE_HEIGHT),Ss=he.getParameter(k.UNPACK_SKIP_PIXELS),Tn=he.getParameter(k.UNPACK_SKIP_ROWS),Zl=he.getParameter(k.UNPACK_SKIP_IMAGES);he.pixelStorei(k.UNPACK_ROW_LENGTH,It.width),he.pixelStorei(k.UNPACK_IMAGE_HEIGHT,It.height),he.pixelStorei(k.UNPACK_SKIP_PIXELS,je),he.pixelStorei(k.UNPACK_SKIP_ROWS,ut),he.pixelStorei(k.UNPACK_SKIP_IMAGES,_t);const Dr=A.isDataArrayTexture||A.isData3DTexture,ws=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const Mt=ge.get(A),fn=ge.get(O),Pi=ge.get(Mt.__renderTarget),Gt=ge.get(fn.__renderTarget);he.bindFramebuffer(k.READ_FRAMEBUFFER,Pi.__webglFramebuffer),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let an=0;an<We;an++)Dr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.get(A).__webglTexture,ee,_t+an),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.get(O).__webglTexture,Be,Jt+an)),k.blitFramebuffer(je,ut,je+$e,ut+ke,Ke,xt,Ke+$e,xt+ke,k.DEPTH_BUFFER_BIT,k.NEAREST);he.bindFramebuffer(k.READ_FRAMEBUFFER,null),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||ge.has(A)){const Mt=ge.get(A),fn=ge.get(O);he.bindFramebuffer(k.READ_FRAMEBUFFER,L),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let Pi=0;Pi<We;Pi++)Dr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.__webglTexture,ee,_t+Pi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mt.__webglTexture,ee),ws?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fn.__webglTexture,Be,Jt+Pi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fn.__webglTexture,Be),ee!==0?k.blitFramebuffer(je,ut,je+$e,ut+ke,Ke,xt,Ke+$e,xt+ke,k.COLOR_BUFFER_BIT,k.NEAREST):ws?k.copyTexSubImage3D(Ze,Be,Ke,xt,Jt+Pi,je,ut,$e,ke):k.copyTexSubImage2D(Ze,Be,Ke,xt,je,ut,$e,ke);he.bindFramebuffer(k.READ_FRAMEBUFFER,null),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ws?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ze,Be,Ke,xt,Jt,$e,ke,We,Pt,En,It.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Ze,Be,Ke,xt,Jt,$e,ke,We,Pt,It.data):k.texSubImage3D(Ze,Be,Ke,xt,Jt,$e,ke,We,Pt,En,It):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Be,Ke,xt,$e,ke,Pt,En,It.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Be,Ke,xt,It.width,It.height,Pt,It.data):k.texSubImage2D(k.TEXTURE_2D,Be,Ke,xt,$e,ke,Pt,En,It);he.pixelStorei(k.UNPACK_ROW_LENGTH,Fn),he.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Et),he.pixelStorei(k.UNPACK_SKIP_PIXELS,Ss),he.pixelStorei(k.UNPACK_SKIP_ROWS,Tn),he.pixelStorei(k.UNPACK_SKIP_IMAGES,Zl),Be===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Ze),he.unbindTexture()},this.initRenderTarget=function(A){ge.get(A).__webglFramebuffer===void 0&&Ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ie.setTextureCube(A,0):A.isData3DTexture?Ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ie.setTexture2DArray(A,0):Ie.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){j=0,B=0,q=null,he.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}function sr(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const tt=(n,e,t)=>Math.max(e,Math.min(t,n)),pt=(n,e,t)=>n+(e-n)*t;function Qe(n,e,t){const i=tt((t-n)/(e-n),0,1);return i*i*(3-2*i)}const Lt=(n,e)=>1-Math.exp(-n*e);function Yu(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function at(n,e,t=0){const i=Math.floor(n),r=Math.floor(e),s=n-i,o=e-r,a=s*s*(3-2*s),l=o*o*(3-2*o),u=g=>t>0?(g%t+t)%t:g,c=u(i),f=u(i+1),h=u(r),d=u(r+1);return pt(pt(Yu(c,h),Yu(f,h),a),pt(Yu(c,d),Yu(f,d),a),l)}function Ci(n,e,t,i=0){let r=0,s=.5,o=0,a=1;for(let l=0;l<t;l+=1)r+=at(n*a,e*a,i*a)*s,o+=s,s*=.5,a*=2;return r/o}const bC=`
attribute vec3 aSeed;
attribute float aEnd;
uniform vec3 uAt;
uniform float uTime;
uniform float uRain;
varying float vAlpha;
void main() {
  vec3 box = vec3(34.0, 26.0, 34.0);
  float speed = 30.0 + aSeed.x * 9.0;
  vec3 p = aSeed * box;
  p.y -= uTime * speed;
  p.x -= uTime * 2.4;
  p = mod(p - uAt, box) - box * 0.5 + uAt;
  p += vec3(0.055, 0.72, 0.0) * aEnd * (0.7 + aSeed.z * 0.6);
  float shown = step(fract(aSeed.y * 7.13 + aSeed.x * 3.7), uRain);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vAlpha = shown * (0.12 + 0.2 * aEnd) * smoothstep(1.2, 4.0, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,CC=`
uniform vec3 uTint;
varying float vAlpha;
void main() {
  if (vAlpha < 0.004) discard;
  gl_FragColor = vec4(uTint, vAlpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,RC=`
attribute vec3 aSeed;
uniform vec3 uAt;
uniform float uTime;
uniform float uScale;
uniform float uAmount;
varying float vAlpha;
void main() {
  vec3 box = vec3(26.0, 16.0, 26.0);
  vec3 p = aSeed * box + vec3(uTime * 0.35 + sin(uTime * 0.4 + aSeed.y * 40.0) * 0.6, sin(uTime * 0.3 + aSeed.x * 50.0) * 0.8, cos(uTime * 0.33 + aSeed.z * 40.0) * 0.6);
  p = mod(p - uAt, box) - box * 0.5 + uAt;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float glitter = 0.5 + 0.5 * sin(uTime * (0.8 + aSeed.x) + aSeed.z * 30.0);
  vAlpha = uAmount * glitter * smoothstep(0.8, 3.0, -mv.z) * smoothstep(15.0, 8.0, -mv.z);
  gl_PointSize = (0.035 + aSeed.y * 0.05) * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,PC=`
uniform vec3 uTint;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.1, d) * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uTint, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,LC=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vTint;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vTint = aColor;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,IC=`
varying vec4 vTint;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  if (a * vTint.a < 0.004) discard;
  gl_FragColor = vec4(vTint.rgb, a * a * vTint.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ki=420;class NC{constructor(e,t,i){this.rain={uAt:{value:new R},uTime:{value:0},uRain:{value:0},uTint:{value:new ye}},this.motes={uAt:{value:new R},uTime:{value:0},uScale:{value:600},uAmount:{value:0},uTint:{value:new ye}},this.sparks={uScale:{value:600}},this.place=new Float32Array(Ki*3),this.speed=new Float32Array(Ki*3),this.size=new Float32Array(Ki),this.tint=new Float32Array(Ki*4),this.life=new Float32Array(Ki),this.span=new Float32Array(Ki).fill(1),this.fall=new Float32Array(Ki),this.next=0,this.shown=new Float32Array(Ki),this.moths=[];const r=e.quality==="low"?.4:1,s=Math.round(1500*r),o=new Float32Array(s*6),a=new Float32Array(s*2);for(let M=0;M<s;M+=1){const T=[Math.random(),Math.random(),Math.random()];o.set(T,M*6),o.set(T,M*6+3),a[M*2+1]=1}const l=new ft;l.setAttribute("position",new bt(new Float32Array(s*6),3)),l.setAttribute("aSeed",new bt(o,3)),l.setAttribute("aEnd",new bt(a,1)),this.rainLines=new GE(l,new rn({uniforms:this.rain,vertexShader:bC,fragmentShader:CC,transparent:!0,depthWrite:!1})),this.rainLines.frustumCulled=!1,t.add(this.rainLines);const u=Math.round(320*r),c=new ft,f=new Float32Array(u*3);for(let M=0;M<f.length;M+=1)f[M]=Math.random();c.setAttribute("position",new bt(new Float32Array(u*3),3)),c.setAttribute("aSeed",new bt(f,3));const h=new kp(c,new rn({uniforms:this.motes,vertexShader:RC,fragmentShader:PC,transparent:!0,depthWrite:!1}));h.frustumCulled=!1,t.add(h);const d=new ft;this.placeAttribute=new bt(this.place,3).setUsage(Bs),this.sizeAttribute=new bt(this.shown,1).setUsage(Bs),this.tintAttribute=new bt(this.tint,4).setUsage(Bs),d.setAttribute("position",this.placeAttribute),d.setAttribute("aSize",this.sizeAttribute),d.setAttribute("aColor",this.tintAttribute);const g=new kp(d,new rn({uniforms:this.sparks,vertexShader:LC,fragmentShader:IC,transparent:!0,depthWrite:!1}));g.frustumCulled=!1,g.renderOrder=4,t.add(g);const x=new Ih;x.moveTo(0,0),x.bezierCurveTo(.1,.26,.42,.36,.44,.16),x.bezierCurveTo(.46,.02,.3,-.02,.24,-.02),x.bezierCurveTo(.36,-.1,.28,-.3,.14,-.26),x.bezierCurveTo(.06,-.22,.02,-.1,0,0);const v=new x0(x,8).rotateX(-Math.PI/2),p=v.clone().scale(-1,1,1),m=new ht({color:16446431,roughness:.7,side:kt,bumpMap:i,bumpScale:.3,emissive:16446431,emissiveIntensity:.12}),_=new ht({color:6048312,roughness:.9,bumpMap:i,bumpScale:.3});for(let M=0;M<4;M+=1){const T=new _n,w=new ot(v,m),y=new ot(p,m),S=new ot(new h0(.028,.26,4,8).rotateX(Math.PI/2),_);T.add(w,y,S),T.scale.setScalar(.95),T.visible=!1;for(const P of[w,y,S])P.castShadow=!0;t.add(T),this.moths.push({flower:null,group:T,left:y,right:w,at:new R(-20+M*13,17,10),goal:new R(0,12,6),rest:0,phase:M*2.1,here:0})}}spark(e,t,i,r,s,o,a,l,u,c,f=1){const h=this.next;this.next=(this.next+1)%Ki,this.place.set([e,t,i],h*3),this.speed.set([r,s,o],h*3),this.life[h]=a,this.span[h]=a,this.size[h]=l,this.fall[h]=c,this.tint.set([u.r,u.g,u.b,f],h*4)}burst(e,t,i,r,s,o,a){for(let l=0;l<t;l+=1){const u=Math.random()*Math.PI*2,c=i*(.4+Math.random()*.6);this.spark(e.x,e.y,e.z,Math.cos(u)*c,(.3+Math.random()*.8)*c,Math.sin(u)*c*.5+.3*c,r*(.6+Math.random()*.5),s*(.6+Math.random()*.7),o,a)}}clear(){this.life.fill(0)}update(e,t,i,r,s,o,a,l,u,c){const f=a/(2*Math.tan(o.fov*Math.PI/360));this.rain.uAt.value.copy(o.position),this.rain.uTime.value=t%1e3,this.rain.uRain.value=i,this.rain.uTint.value.setRGB(.72,.8,.86),this.rainLines.visible=i>.01,this.motes.uAt.value.copy(o.position),this.motes.uTime.value=t%1e3,this.motes.uScale.value=f,this.motes.uAmount.value=r*.75,this.motes.uTint.value.copy(s).multiplyScalar(1.5),this.sparks.uScale.value=f;for(let h=0;h<Ki;h+=1){if(this.life[h]<=0){this.shown[h]=0;continue}this.life[h]-=e,this.speed[h*3+1]-=this.fall[h]*e;for(let g=0;g<3;g+=1)this.place[h*3+g]+=this.speed[h*3+g]*e;const d=Math.max(0,this.life[h]/this.span[h]);this.shown[h]=this.size[h]*(.4+d*.6)*Math.min(1,d*4)}this.placeAttribute.needsUpdate=!0,this.sizeAttribute.needsUpdate=!0,this.tintAttribute.needsUpdate=!0,this.moths.forEach((h,d)=>{const g=l>4+d*16&&i<.15?1:0;if(h.here+=(g-h.here)*Lt(.5,e),h.group.visible=h.here>.03,!h.group.visible)return;h.rest-=e;const x=h.at.distanceTo(h.goal)<.25;if(h.rest<=0&&(x||Math.random()<e*.05)){x&&h.flower&&h.here>.6&&c(h.flower);const m=u();h.flower=m,m&&h.goal.set(m.x,m.y+.3,m.z+.12),h.rest=x?2.5+Math.random()*3:0}const v=x&&h.rest>0;if(!v){const m=h.at.distanceTo(h.goal),_=Math.min(1,m),M=Math.min(1,e*2.3/Math.max(.3,m)),T=h.goal.x-h.at.x,w=h.goal.z-h.at.z;h.at.x+=T*M+(at(t*1.6,h.phase)-.5)*e*3.4*_,h.at.y+=(h.goal.y-h.at.y)*M+(Math.sin(t*5+h.phase)*.5+.12)*e*2.4*_,h.at.z+=w*M+((at(h.phase,t*1.6)-.5)*2+.55*_)*e*1.6,h.group.rotation.y+=Math.sin(Math.atan2(-T,-w)-h.group.rotation.y)*Lt(4,e)}h.group.position.copy(h.at);const p=v?.75+Math.sin(t*1.6+h.phase)*.5:Math.sin(t*21+h.phase)*.95+.25;h.right.rotation.z=p,h.left.rotation.z=-p,h.group.scale.setScalar(pt(.01,.95,h.here))})}}const DC=[{id:"drips",label:"Drips",goal:5,line:"Five drips reached. The moss has all the water it wants."},{id:"flowers",label:"Flowers",goal:150,line:"A hundred and fifty flowers are open."},{id:"plants",label:"Plants",goal:4,line:"Four seeds are planted. Watch what they turn into."},{id:"naps",label:"Naps",goal:2,line:"The snail has slept twice in the moss."},{id:"fireflies",label:"Fireflies",goal:5,line:"Five fireflies are going about with you."}];class UC{constructor(){this.list=DC.map(e=>({...e,have:0,met:!1})),this.roomy=!0}clear(){for(const e of this.list)e.have=0,e.met=!1}get met(){return this.list.filter(e=>e.met).length}isMet(e){return this.list.some(t=>t.id===e&&t.met)}update(e,t){const i=[];for(const o of this.list)o.have=e[o.id],!o.met&&o.have>=o.goal&&(o.met=!0,i.push(o));const r=t.layout().shape==="wide",s=i.length>0||r!==this.roomy;if(this.roomy=r,s)for(const o of this.list)t.counter(o.id,"",null);for(const o of this.list)t.counter(o.id,o.met&&r?`${o.label} done`:o.label,o.met&&r?String(o.have):`${o.have}/${o.goal}`);return i}}function FC(n){return n<.1?"Dawn":n<.32?"Morning":n<.52?"Midday":n<.76?"Afternoon":n<.93?"Evening":"Dusk"}const Sc=174.61,o_=[0,2,4,7,9,12,14,16,19,21,24,26,28],Rt=(n,e=0)=>Sc*Math.pow(2,o_[tt(Math.round(n),0,o_.length-1)]/12+e),OC=[[0,7,12,16],[-3,4,9,14],[-5,2,7,14],[-8,4,7,12]],kC=[[-3,4,9,12],[-8,-1,4,7],[-5,2,4,9],[-10,-3,2,7]],Wf=[{steps:[0,2,1,3],beats:[1,1,1,3]},{steps:[0,1,3,2,0],beats:[1,.5,1.5,1,3]},{steps:[0,-1,1,2],beats:[1.5,.5,1,3]},{steps:[0,3,2,1,2],beats:[1,1,.5,.5,3]}],Xf=9,zC=.75;function BC(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=4,i.attack.value=.01,i.release.value=.25,i.connect(t);const r=e.createGain();r.gain.value=1.3,r.connect(i);const s=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let te=0;te<2;te+=1){const V=s.getChannelData(te);let ne=0;for(let le=0;le<V.length;le+=1){const X=le/V.length;ne+=(Math.random()*2-1-ne)*pt(.75,.16,X),V[le]=ne*Math.pow(1-X,3.2)}}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.62,o.connect(a).connect(i);const l=e.createBuffer(1,e.sampleRate*4,e.sampleRate),u=l.getChannelData(0);for(let te=0;te<u.length;te+=1)u[te]=Math.random()*2-1;const c=(te,V,ne,le=0)=>{const X=e.createBufferSource();X.buffer=l,X.loop=!0;const oe=e.createBiquadFilter();oe.type=te,oe.frequency.value=V,oe.Q.value=ne;const se=e.createGain();se.gain.value=0;const ue=e.createStereoPanner();return ue.pan.value=le,X.connect(oe).connect(se).connect(ue).connect(r),X.start(0,Math.random()*3),{gain:se,filter:oe}},f=c("bandpass",340,.6,-.25),h=c("bandpass",2600,.5,.35),d=c("highpass",2400,.3,-.7),g=c("highpass",3100,.3,.7),x=c("lowpass",620,.4),v=c("bandpass",1500,1.1),p=c("bandpass",1250,3.2,.15),m=(te,V,ne,le,X,oe,se,ue)=>{const ce=e.createOscillator();ce.type=te,ce.frequency.value=V;const Xe=e.createGain();Xe.gain.setValueAtTime(1e-4,ne),Xe.gain.linearRampToValueAtTime(oe,ne+le),Xe.gain.exponentialRampToValueAtTime(1e-4,ne+le+X);const Oe=e.createStereoPanner();if(Oe.pan.value=tt(se,-1,1),ce.connect(Xe).connect(Oe),Oe.connect(r),ue>0){const Je=e.createGain();Je.gain.value=ue,Oe.connect(Je).connect(o)}ce.start(ne),ce.stop(ne+le+X+.05)},_=e.createBiquadFilter();_.type="lowpass",_.frequency.value=900,_.Q.value=.3;const M=e.createGain();M.gain.value=.7,_.connect(r),_.connect(M).connect(o);const T=(te,V,ne,le,X)=>{const oe=e.createGain();oe.gain.setValueAtTime(0,V),oe.gain.linearRampToValueAtTime(le,V+ne*.38),oe.gain.linearRampToValueAtTime(le*.8,V+ne*.62),oe.gain.linearRampToValueAtTime(0,V+ne);const se=e.createStereoPanner();se.pan.value=X,oe.connect(se).connect(_);for(const ue of[-4,4]){const ce=e.createOscillator();ce.type="triangle",ce.frequency.value=te,ce.detune.value=ue,ce.connect(oe),ce.start(V),ce.stop(V+ne+.05)}},w=(te,V,ne,le)=>{m("sine",te,V,.006,1.5,ne,le,.8),m("sine",te*3.01,V,.003,.22,ne*.28,le,.3)},y=(te,V,ne,le)=>{m("sine",te,V,.05,2.8,ne*.9,le,1),m("sine",te*2.002,V,.09,1.7,ne*.2,-le,1)},S=(te,V,ne,le)=>{const X=e.createOscillator();X.frequency.setValueAtTime(te*.72,V),X.frequency.exponentialRampToValueAtTime(te*1.5,V+.06);const oe=e.createGain();oe.gain.setValueAtTime(1e-4,V),oe.gain.linearRampToValueAtTime(ne,V+.008),oe.gain.exponentialRampToValueAtTime(1e-4,V+.2);const se=e.createStereoPanner();se.pan.value=tt(le,-1,1),X.connect(oe).connect(se),se.connect(r),se.connect(o),X.start(V),X.stop(V+.25),m("sine",te*1.5,V+.05,.01,.9,ne*.35,le,1)},P=(te,V,ne)=>{const le=2300+Math.random()*1700,X=2+Math.floor(Math.random()*5),oe=Math.random();for(let se=0;se<X;se+=1){const ue=te+se*(.09+oe*.08),ce=e.createOscillator(),Xe=le*(1+Math.sin(se*1.9+oe*6)*.16);ce.frequency.setValueAtTime(Xe,ue),ce.frequency.exponentialRampToValueAtTime(Xe*(oe>.5?1.25:.8),ue+.07);const Oe=e.createGain();Oe.gain.setValueAtTime(1e-4,ue),Oe.gain.linearRampToValueAtTime(ne,ue+.015),Oe.gain.exponentialRampToValueAtTime(1e-4,ue+.09);const Je=e.createStereoPanner();Je.pan.value=V,ce.connect(Oe).connect(Je),Je.connect(r),Je.connect(o),ce.start(ue),ce.stop(ue+.12)}},C=(te,V,ne)=>{for(let le=0;le<3;le+=1)m("triangle",4300+V*260,te+le*.055,.008,.04,ne,V,.15)},I=(te,V,ne)=>{const le=e.createOscillator();le.type="sawtooth";const X=e.createBiquadFilter();X.type="lowpass",X.frequency.value=680;const oe=e.createGain(),se=e.createStereoPanner(),ue=3.2+Math.random()*1.6,ce=182+Math.random()*34;le.frequency.setValueAtTime(ce*1.03,te);for(let Xe=1;Xe<=8;Xe+=1)le.frequency.linearRampToValueAtTime(ce*(1.03-Xe*.008+(Math.random()-.5)*.05),te+ue*Xe/8);oe.gain.setValueAtTime(0,te),oe.gain.linearRampToValueAtTime(ne,te+ue*.5),oe.gain.linearRampToValueAtTime(0,te+ue),se.pan.setValueAtTime(V,te),se.pan.linearRampToValueAtTime(-V*.8,te+ue),le.connect(X).connect(oe).connect(se).connect(r),le.start(te),le.stop(te+ue+.05)},N=(te,V,ne,le)=>{const X=e.createOscillator();X.frequency.setValueAtTime(372,te),X.frequency.linearRampToValueAtTime(392,te+V*.3),X.frequency.linearRampToValueAtTime(349,te+V);const oe=e.createGain();oe.gain.setValueAtTime(0,te),oe.gain.linearRampToValueAtTime(ne,te+.09),oe.gain.linearRampToValueAtTime(ne*.8,te+V*.6),oe.gain.linearRampToValueAtTime(0,te+V);const se=e.createStereoPanner();se.pan.value=le,X.connect(oe).connect(se),se.connect(o),X.start(te),X.stop(te+V+.05)},W=(te,V,ne,le,X)=>{const oe=e.createBufferSource();oe.buffer=l;const se=e.createBiquadFilter();se.type="bandpass",se.frequency.value=V,se.Q.value=.8;const ue=e.createGain();ue.gain.setValueAtTime(0,te),ue.gain.linearRampToValueAtTime(le,te+ne*.3),ue.gain.linearRampToValueAtTime(0,te+ne);const ce=e.createStereoPanner();ce.pan.value=tt(X,-1,1),oe.connect(se).connect(ue).connect(ce).connect(r),oe.start(te,Math.random()*3),oe.stop(te+ne+.05)};let L=0,z=.6,j=0,B=1.5,q=.5,H=0,K=6,$=3,we=0,He=Wf[0],Z=4,Se=0,ve=0,be=0,Ce=0;const Ee=(te,V)=>{const ne=j%4;if(ne===1&&(He=Wf[Math.floor(Math.random()*Wf.length)],Z=3+Math.floor(Math.random()*4)),ne===0&&Math.random()<.6)return;const le=Qe(.8,.92,V.day),X=le>.5?y:w,oe=zC*pt(1,1.35,le);let se=te+oe*(Math.random()<.5?1:2);if(He.steps.forEach((ue,ce)=>{const Xe=ce===He.steps.length-1,Oe=ne===3&&Xe?ue-1:ue,Je=Math.sin(ce*1.7+j)*.45,et=(.036+V.life*.014)*(ce===0?1.1:.92);X(Rt(Z+Oe),se,et,Je),Xe&&V.life>.25&&X(Rt(Z+Oe+2),se+.02,et*.6,-Je),se+=oe*He.beats[ce]}),V.life>.4)for(const[ue,ce]of[[0,4],[1,3]])X(Rt(Z+ce,1),se+oe*ue,.017,.5-ue)};return{update(te,V){L+=te;const ne=e.currentTime,le=(se,ue)=>{se.setTargetAtTime(ue,ne,.3)},X=.5+.5*Math.sin(L*.23)*Math.sin(L*.41+1),oe=Qe(.8,.95,V.day);if(le(f.gain.gain,.034+X*.042+V.rain*.03),le(f.filter.frequency,250+X*270),le(h.gain.gain,(.004+X*X*.02)*(1-oe*.6)),le(d.gain.gain,V.rain*(.036+X*.01)),le(g.gain.gain,V.rain*(.04-X*.008)),le(x.gain.gain,V.rain*.1),le(p.gain.gain,V.water*V.water*(.02+.008*Math.sin(L*5.3)*Math.sin(L*3.1))),le(p.filter.frequency,1150+Math.sin(L*2.3)*190+Math.sin(L*7.1)*90),le(_.frequency,pt(820+V.life*420,620,oe)),le(v.gain.gain,V.creep*.008),V.creep>.12&&L>=we&&(we=L+.05+Math.random()*.13,W(ne+.01,900+Math.random()*2100,.05+Math.random()*.07,V.creep*(.02+Math.random()*.03),(Math.random()-.5)*.7)),L>=z){const se=(V.day>.8?kC:OC)[j%4];j+=1,z=L+Xf,se.forEach((ue,ce)=>{ce===3&&V.life<.12||T((ce===0?Sc/2:Sc)*Math.pow(2,ue/12),ne+.02+ce*.2,Xf+2.6,ce===0?.026:.017,(ce-1.5)*.4)}),V.asleep&&T(Sc/2,ne+.02,Xf,.022,0),Ee(ne+.02,V)}if(V.rain>.15&&L>=H&&(H=L+(.07+Math.random()*.24)/Math.max(.3,V.rain),m("sine",Rt(4+Math.random()*8,1),ne+.01,.003,.09,.006+Math.random()*.009,Math.random()*1.8-.9,.35)),L>=B){const se=V.day<.14?1-V.day*4:V.day>.78&&V.day<.94?.5:.22;B=L+(.7+Math.random()*3.2)/Math.max(.12,se),V.rain<.3&&V.day<.95&&P(ne+.02,Math.random()*1.8-.9,.01+Math.random()*.018)}if(L>=K){K=L+7+Math.random()*9;const se=V.flowers*Qe(.18,.3,V.day)*(1-Qe(.72,.8,V.day))*(1-V.rain);se>.1&&I(ne+.02,Math.random()<.5?-.9:.9,.016*pt(.5,1,se))}if(L>=q){q=L+.5+Math.random()*.35;const se=tt((V.day-.84)*8,0,1)*(1-V.rain);se>.05&&C(ne+.02,Math.random()<.5?-.6:.5,.012*se)}V.day>.9&&L>=$&&($=L+12+Math.random()*8,N(ne+.02,.55,.09,.6),N(ne+1.15,.24,.06,.6),N(ne+1.5,.95,.09,.6))},drip(te,V,ne){V<=.02||S(Rt(4+te,1),e.currentTime+.01,.1*V,ne)},play(te){const V=e.currentTime+.01;if(te==="bud"){if(V-Se<.07)return;Se=V,m("sine",Rt(3+Math.random()*5,1),V,.005,.18,.024,Math.random()-.5,.4)}else if(te==="open"){if(V-Se<.09)return;Se=V,w(Rt(5+Math.random()*7,1),V,.03,(Math.random()-.5)*1.2)}else if(te==="join"){[0,2,3,5,7,10].forEach((ne,le)=>w(Rt(ne),V+le*.11,.09,(le-2.5)*.22)),m("triangle",Rt(0,-1),V,.5,3.4,.07,0,.6);for(let ne=0;ne<5;ne+=1)S(Rt(6+ne,1),V+.1+ne*.13,.03,(ne-2)*.3)}else if(te==="found")[7,9,12].forEach((ne,le)=>w(Rt(ne),V+le*.14,.07,.1*le)),m("sine",Rt(12,1),V+.42,.01,2.2,.02,.2,1);else if(te==="tuck")W(V,700,.9,.05,0),[7,5,3,0].forEach((ne,le)=>w(Rt(ne),V+le*.24,.065,0)),m("sine",Rt(0,-1),V+.4,.8,3,.08,0,.5);else if(te==="wake")[3,5,8].forEach((ne,le)=>w(Rt(ne),V+le*.16,.05,.2));else if(te==="dusk")[0,3,5,8,10].forEach((ne,le)=>y(Rt(ne),V+le*.5,.075,(le-2)*.2)),m("triangle",Rt(0,-1),V,2,7,.08,0,.8);else if(te==="dew"){if(V-ve<.05)return;ve=V,be=(be+1)%6,S(Rt(5+be,1),V,.045,(Math.random()-.5)*.8)}else if(te==="seed")[6,8,11].forEach((ne,le)=>w(Rt(ne),V+le*.08,.05,(le-1)*.3)),W(V,3200,.35,.02,0);else if(te==="plant")W(V,420,.3,.12,0),[2,0].forEach((ne,le)=>m("triangle",Rt(ne,-1),V+le*.13,.012,.5,.11,0,.3)),[5,7,9].forEach((ne,le)=>w(Rt(ne),V+.45+le*.12,.05,(le-1)*.25));else if(te==="grown")[0,3,5,7,9,12].forEach((ne,le)=>w(Rt(ne),V+le*.17,.06,(le-2.5)*.2)),m("triangle",Rt(3,-1),V,.9,3,.05,0,.7);else if(te==="aim")[[0,5],[3,8],[5,10],[7,12]].forEach((ne,le)=>ne.forEach(X=>w(Rt(X),V+le*.2,.06,(le-1.5)*.25))),m("triangle",Rt(0,-1),V,.4,4,.08,0,.8);else if(te==="firefly")Ce=(Ce+1)%6,y(Rt(4+Ce,1),V,.045,Math.random()-.5),y(Rt(6+Ce,1),V+.16,.03,Math.random()-.5);else if(te==="wings")for(let ne=0;ne<22;ne+=1)W(V+ne*.062,1300+ne%2*500,.055,.045*Math.sin(ne/21*Math.PI),.7-ne*.03);else if(te==="wren")for(let ne=0;ne<17;ne+=1){const le=ne>6&&ne<14;m("sine",le?3500+ne%2*520:2700+ne*7%5*330,V+ne*(le?.062:.095)+(le?.2:0),.008,le?.045:.075,.022,.25,.5)}else m("sine",Rt(0),V,.01,.25,.03,0,.3)}}}const Gr=(n,e,t,i,r,s)=>({at:n,zenith:new ye(e),horizon:new ye(t),sun:new ye(i),power:r,fill:s}),qu=[Gr(0,6058393,15775124,16760986,2.5,1.05),Gr(.12,7314116,16046516,16766632,3.2,1.05),Gr(.35,5214155,13624294,16773334,3.5,1.1),Gr(.6,5016004,14083295,16773592,3.4,1.1),Gr(.74,6391988,15980198,16764298,3.1,1),Gr(.83,5530255,15902840,16755048,2.5,.9),Gr(.91,3753850,12155018,14711398,1.05,.78),Gr(1,1911381,5592703,11122924,.75,.82)],GC=new ye(7767439),HC=new ye(11122360),VC=new ye(4870704),WC=()=>({sun:new R,sunColor:new ye,sunPower:1,zenith:new ye,horizon:new ye,bounce:new ye,fill:1,night:0});function XC(n,e,t){let i=0;for(;i<qu.length-2&&n>qu[i+1].at;)i+=1;const r=qu[i],s=qu[i+1],o=tt((n-r.at)/(s.at-r.at),0,1),a=pt(.16,Math.PI-.1,n);t.sun.set(Math.cos(a)*1.15,Math.sin(a)*.95+.08,.85).normalize(),t.sunColor.copy(r.sun).lerp(s.sun,o),t.sunPower=pt(r.power,s.power,o)*(1-e*.82);const l=pt(1,.72,Qe(.8,1,n));t.zenith.copy(r.zenith).lerp(s.zenith,o),t.horizon.copy(r.horizon).lerp(s.horizon,o);const u=e*.8;t.zenith.lerp(GC,u).multiplyScalar(pt(1,l,u)),t.horizon.lerp(HC,u).multiplyScalar(pt(1,l,u)),t.bounce.copy(VC).lerp(t.horizon,.25),t.fill=pt(r.fill,s.fill,o)*(1-e*.1),t.night=Qe(.82,.97,n)}function a_(n){const e=.25+n()*.05,t=.55+n()*.05;return[{from:e,to:e+.13},{from:t,to:t+.14}]}function Yf(n,e){let t=0,i=0;for(const r of e)t=Math.max(t,Qe(r.from,r.from+.02,n)*(1-Qe(r.to-.025,r.to,n))),i=Math.max(i,Qe(r.from-.05,r.from+.01,n)*(1-Qe(r.to-.02,r.to+.04,n)));return{rain:t,cloud:i}}function YC(n,e){const t=e[e.length-1];return t?Qe(t.to-.03,t.to+.02,n)*(1-Qe(t.to+.07,t.to+.13,n)):0}const Ut=26,mn=13,Ui=1.3,J1=Ui*Math.PI/2,Ao=4.2,Bl=mn+J1,oh=Bl+Ao,ti=oh+J1,w0=ti+mn,cs=.6,Gl=oh+.5,di=Ut-1;function Q1(n,e){if(n<=mn)e.y=n,e.z=Ao/2+Ui+(mn-n)*.06,e.ny=.06,e.nz=1;else if(n<Bl){const i=(n-mn)/Ui;e.y=mn+Math.sin(i)*Ui,e.z=Ao/2+Math.cos(i)*Ui,e.ny=Math.sin(i),e.nz=Math.cos(i)}else if(n<=oh)e.y=mn+Ui,e.z=Ao/2-(n-Bl),e.ny=1,e.nz=0;else if(n<ti){const i=(n-oh)/Ui;e.y=mn+Math.cos(i)*Ui,e.z=-Ao/2-Math.sin(i)*Ui,e.ny=Math.cos(i),e.nz=-Math.sin(i)}else e.y=mn-(n-ti),e.z=-Ao/2-Ui-(n-ti)*.06,e.ny=.06,e.nz=-1}function Fh(n){return 1+Math.sin(n*.23+.8)*.022-Qe(16.5,25,n)*.34-Qe(19.5,20.6,n)*.05}const Xp=[];{const n=sr(4117),e=(r,s,o,a)=>{const l=[-Ut-3],u=[];for(;l[l.length-1]<Ut+3;)l.push(l[l.length-1]+pt(o,a,n())),u.push(n());Xp.push({v0:r,v1:s,joints:l,tones:u})},t=[2.5,1.7,2.3,1.5,2.1,1.3,1.4];let i=-.4;for(t.forEach((r,s)=>{e(s===0?-3:i,i+r,2.2+r*.5,3.4+r*1.3),i+=r}),e(i,ti+.4,3.6,5.6),i=ti+.4;i<w0+1;){const r=1.5+n();e(i,i+r,3,6),i+=r}}function Is(n,e,t){const i=n+(at(n*.4+9,e*.4)-.5)*1.2,r=e+(at(n*.24+60,e*.22)-.5)*1.9*Qe(0,3,e)*Qe(ti,mn,e)+(at(n*.7+20,e*.6)-.5)*.35;let s=Xp[0];for(const x of Xp)r>=x.v0&&(s=x);let o=0;for(;o<s.tones.length-1&&i>s.joints[o+1];)o+=1;const a=Math.min(i-s.joints[o],s.joints[o+1]-i),l=Math.min(r-s.v0,s.v1-r),u=.55,c=a<u&&l<u?u-Math.hypot(u-a,u-l):Math.min(a,l),f=Qe(.04,.34,c);t.tone=s.tones[o],t.joint=1-f;const h=(Ci(n*.9+3,e*.9+7,3)-.5)*.36,d=(i-(s.joints[o]+s.joints[o+1])/2)*(t.tone*5.1%1-.5)*.12,g=tt(r-(s.v0+s.v1)/2,-1.4,1.4)*(t.tone*9.7%1-.5)*.3;return t.h=pt(-.3,t.tone*7.3%1*.42-.06+Qe(0,1.2,c)*.08+d+g,f)+h,t}const er={y:0,z:0,ny:0,nz:1},bo={h:0,tone:0,joint:0};function E0(n,e,t,i=0){Q1(e,er);const r=Is(n,e,bo).h+i;return t.set(n,(er.y+er.ny*r)*Fh(n),er.z+er.nz*r)}function T0(n,e,t,i=0){let r=Is(n,e,bo).h*2;return r+=Is(n+.45,e,bo).h+Is(n-.45,e,bo).h+Is(n,e+.45,bo).h+Is(n,e-.45,bo).h,r=r/6+i,Q1(e,er),t.set(n,(er.y+er.ny*r)*Fh(n),er.z+er.nz*r)}const Ri=()=>({position:new R,normal:new R,along:new R,up:new R}),l_=new R;function pi(n,e,t,i,r=0){const s=i?.6:.22,o=i?T0:E0;return t.along.copy(o(n+s,e,t.position)).sub(o(n-s,e,l_)).normalize(),t.up.copy(o(n,e+s,t.position)).sub(o(n,e-s,l_)).normalize(),t.normal.crossVectors(t.along,t.up).normalize(),t.up.crossVectors(t.normal,t.along).normalize(),o(n,e,t.position,r),t}const u_=new gt;function Pr(n,e,t){const i=Math.cos(e),r=Math.sin(e),s=new R().copy(n.along).multiplyScalar(i).addScaledVector(n.up,r),o=new R().crossVectors(s,n.normal).normalize();return u_.makeBasis(s,n.normal,o),t.setFromRotationMatrix(u_)}const Ko=n=>tt(Qe(mn-1.5,Bl+.4,n),0,1);class qC{constructor(e,t,i,r){this.beads=[],this.matrix=new gt,this.size=new R,this.stale=!0,this.dry=0;const s=sr(313),o=e.quality==="low"?120:190,a=new ht({color:14085362,roughness:.03,metalness:.35,transparent:!0,opacity:.78,envMapIntensity:3,emissive:10274e3,emissiveIntensity:.18,bumpMap:i.relief,bumpScale:.02});this.mesh=new pn(new Wt(.13,14,10),a,o),this.mesh.frustumCulled=!1,t.add(this.mesh);const l=Ri();for(let u=0;u<o*12&&this.beads.length<o;u+=1){const c=this.beads.length<o*.3,f=c?r.u+(s()+s()-1)*8:(s()*2-1)*di,h=c?r.v+(s()+s()-1)*4:cs+s()*(Gl-cs);Math.abs(f)>di||h<cs||at(f*.8+3,h*.8)<.42||Math.hypot(f-r.u,h-r.v)<1.5||(pi(f,h,l,!1,.04),this.beads.push({u:f,v:h,at:l.position.clone(),turn:Pr(l,0,new Un),size:.45+s()*s()*1.05,drunk:0}))}this.mesh.count=this.beads.length}clear(){for(const e of this.beads)e.drunk=0;this.stale=!0,this.dry=0}drink(e,t,i,r){if(!(this.dry>.9))for(const s of this.beads)s.drunk===0&&Math.hypot(s.u-e,s.v-t)<i&&(s.drunk=.001,r(s.at,s.size))}nearest(e,t){let i=null,r=12;for(const s of this.beads){const o=Math.hypot(s.u-e,s.v-t);s.drunk===0&&s.size>.7&&o<r&&(r=o,i=s.at)}return i}update(e,t){const i=Qe(.15,.25,t);i!==this.dry&&(this.dry=i,this.stale=!0),this.mesh.visible=i<1,this.mesh.visible&&(this.beads.forEach((r,s)=>{if(r.drunk>0&&r.drunk<1&&(r.drunk=Math.min(1,r.drunk+e*4),this.stale=!0),!this.stale)return;const o=r.size*tt(1-r.drunk+Math.sin(r.drunk*Math.PI)*.5,.001,2)*Math.max(.001,1-i);this.matrix.compose(r.at,r.turn,this.size.set(o,o*.72,o)),this.mesh.setMatrixAt(s,this.matrix)}),this.stale&&(this.mesh.instanceMatrix.needsUpdate=!0,this.stale=!1))}}function Fs(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new ft;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const f=n[c];let h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(f.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+c);c+=n[h].attributes.position.count}l.setIndex(f)}for(const c in s){const f=c_(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in o){const f=o[c][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<f;++h){const d=[];for(let x=0;x<o[c].length;++x)d.push(o[c][x][h]);const g=c_(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function c_(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new bt(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const f=l/t;for(let h=0,d=c.count;h<d;h++)for(let g=0;g<t;g++){const x=c.getComponent(h,g);a.setComponent(h+f,g,x)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function A0(n,e){return n.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  #if NUM_DIR_LIGHTS > 0
    float behind = max(0.0, -dot(normal, directionalLights[0].direction));
    reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.12, 1.08, 0.72) * directionalLights[0].color * behind * ${e.toFixed(3)} * RECIPROCAL_PI;
    reflectedLight.indirectDiffuse += diffuseColor.rgb * hemisphereLights[0].skyColor * ${(e*.3).toFixed(3)} * RECIPROCAL_PI;
  #endif`)}const Zo=4,$u=2.4,$C=6.5,b0=`
uniform vec4 uPulse[${Zo}];
uniform vec3 uPulseColor[${Zo}];
vec3 pulseLight(vec3 at) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${Zo}; i++) {
    float d = distance(at, uPulse[i].xyz) - uPulse[i].w;
    sum += uPulseColor[i] * exp(-d * d * (d > 0.0 ? 3.0 : 0.55));
  }
  return sum;
}`;class KC{constructor(){this.uniforms={uPulse:{value:[]},uPulseColor:{value:[]}},this.ages=[],this.tints=[],this.powers=[],this.next=0;for(let e=0;e<Zo;e+=1)this.uniforms.uPulse.value.push(new zt(0,-99,0,0)),this.uniforms.uPulseColor.value.push(new ye(0,0,0)),this.ages.push($u),this.tints.push(new ye),this.powers.push(0)}send(e,t,i){const r=this.next;this.next=(this.next+1)%Zo,this.ages[r]=0,this.powers[r]=i,this.tints[r].copy(t),this.uniforms.uPulse.value[r].set(e.x,e.y,e.z,0)}clear(){this.ages.fill($u)}update(e){for(let t=0;t<Zo;t+=1){this.ages[t]=Math.min($u,this.ages[t]+e);const i=1-this.ages[t]/$u;this.uniforms.uPulse.value[t].w=Math.pow(this.ages[t],.8)*$C,this.uniforms.uPulseColor.value[t].copy(this.tints[t]).multiplyScalar(i*i*this.powers[t])}}}const qf=[11775650,10000015,12432028,8818064,10788754,13024940].map(n=>new ye(n)),ZC=new ye(4999229),JC=new ye(13225392),QC=new ye(12755804);function jC(n,e,t){const i=Math.round(Ut*2/t),r=Math.round((e-n)/t),s=(i+1)*(r+1),o=new Float32Array(s*3),a=new Float32Array(s*3),l=new Float32Array(s*2),u=new Float32Array(s*2),c=[],f=new R,h=new ye,d={h:0,tone:0,joint:0};for(let x=0;x<=r;x+=1){const v=pt(n,e,x/r);for(let p=0;p<=i;p+=1){const m=pt(-Ut,Ut,p/i),_=x*(i+1)+p;E0(m,v,f).toArray(o,_*3),Is(m,v,d),h.copy(qf[Math.floor(d.tone*qf.length)%qf.length]),h.multiplyScalar(.8+d.tone*13.7%1*.36);const M=at(m*.55+20,v*.55+4);h.lerp(JC,Qe(.62,.72,M+(at(m*3,v*3)-.5)*.24)*.6),h.lerp(QC,Qe(.68,.78,Ci(m*.8+90,v*.8,3))*.5),h.lerp(ZC,d.joint*.85),h.multiplyScalar(.72+.28*Qe(0,2.4,f.y)),h.toArray(a,_*3),l[_*2]=m/4.5,l[_*2+1]=v/4.5,u[_*2]=(m+Ut)/(Ut*2),u[_*2+1]=v/ti,p<i&&x<r&&c.push(_,_+1,_+i+1,_+1,_+i+2,_+i+1)}}const g=new ft;return g.setAttribute("position",new bt(o,3)),g.setAttribute("color",new bt(a,3)),g.setAttribute("uv",new bt(l,2)),g.setAttribute("aCell",new bt(u,2)),g.setIndex(c),g.computeVertexNormals(),g}function h_(n){const e=[n,mn*.5*Fh(n),0],t=[0,.5],i=[],r=new R,s=60;for(let a=0;a<=s;a+=1)E0(n,w0*a/s,r),e.push(r.x,r.y,r.z),t.push(r.z/5,r.y/5),a<s&&(n>0?i.push(0,a+2,a+1):i.push(0,a+1,a+2));const o=new ft;return o.setAttribute("position",new ze(e,3)),o.setAttribute("uv",new ze(t,2)),o.setIndex(i),o.computeVertexNormals(),o}function Xr(n,e,t,i){const r=n.attributes.position;for(let s=0;s<r.count;s+=1){const o=r.getX(s),a=r.getY(s),l=r.getZ(s),u=(Ci(o*t+i+l*.7,a*t+i*2,3)+Ci(l*t+i*3,o*t+a*.8,3)-1)*e,c=Math.hypot(o,a,l)||1;r.setXYZ(s,o+o/c*u,a+a/c*u,l+l/c*u)}return n.computeVertexNormals(),n}function Yp(n,e){const t=n.index?n.toNonIndexed():n,i=t.attributes.position,r=new Float32Array(i.count*2),[s,o,a]=[new R,new R,new R];for(let l=0;l<i.count;l+=3){s.fromBufferAttribute(i,l),o.fromBufferAttribute(i,l+1).sub(s),a.fromBufferAttribute(i,l+2).sub(s),o.cross(a);const[u,c,f]=[Math.abs(o.x),Math.abs(o.y),Math.abs(o.z)];for(let h=l;h<l+3;h+=1){const d=i.getX(h),g=i.getY(h),x=i.getZ(h),v=c>=u&&c>=f;r[h*2]=(v?d:u>f?x:d)/e,r[h*2+1]=(v?x:g)/e}}return t.setAttribute("uv",new bt(r,2)),t}function eR(n,e,t,i,r){const s=new ht({map:t.map,bumpMap:t.relief,bumpScale:1.7,roughness:.92,metalness:0,vertexColors:!0}),o={value:i.map};s.onBeforeCompile=h=>{h.uniforms.uCover=r.uCover,h.uniforms.uWet=r.uWet,h.uniforms.uPlain=r.uPlain,h.uniforms.uPile=o,h.uniforms.uPulse=r.uPulse,h.uniforms.uPulseColor=r.uPulseColor,h.vertexShader=`attribute vec2 aCell;
varying vec2 vCell;
varying vec3 vStone;
${h.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  vCell = aCell;
  vStone = position;`),h.fragmentShader=`uniform sampler2D uCover;
uniform sampler2D uPile;
uniform float uWet;
uniform float uPlain;
varying vec2 vCell;
varying vec3 vStone;
${b0}
${h.fragmentShader}`.replace("#include <map_fragment>",`
  vec3 stepX = dFdx(vStone);
  vec3 stepY = dFdy(vStone);
  vec3 faces = abs(cross(stepX, stepY));
  bool level = faces.y > faces.x * 1.2 && faces.y > faces.z * 1.2;
  bool sideways = !level && faces.x > faces.z * 1.2;
  vec2 stoneAt = (level ? vStone.xz : sideways ? vStone.zy : vStone.xy) / 4.5;
  vec2 stoneX = (level ? stepX.xz : sideways ? stepX.zy : stepX.xy) / 4.5;
  vec2 stoneY = (level ? stepY.xz : sideways ? stepY.zy : stepY.xy) / 4.5;
  diffuseColor *= textureGrad(map, stoneAt, stoneX, stoneY);`).replace("#include <color_fragment>",`#include <color_fragment>
  vec4 cover = texture2D(uCover, vCell);
  // The same grain again, finer, so the stone holds up close to.
  float fine = textureGrad(map, stoneAt.yx * 6.3, stoneX.yx * 6.3, stoneY.yx * 6.3).g * 0.6 + textureGrad(map, stoneAt * 17.0, stoneX * 17.0, stoneY * 17.0).g * 0.4;
  diffuseColor.rgb *= 0.42 + fine * 0.78;
  vec3 pile = texture2D(uPile, vMapUv * 2.4).rgb;
  float green = smoothstep(0.16, 0.5, cover.r + (pile.g - 0.55) * 0.35);
  float damp = clamp(max(cover.g * 0.95, uWet * 0.75), 0.0, 1.0);
  float silver = cover.b * (0.55 + 0.45 * sin(vMapUv.x * 90.0 + vMapUv.y * 70.0));
  float seep = smoothstep(0.12, 0.95, cover.g + (pile.g - 0.6) * 0.55) * step(0.02, cover.g);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.5, 0.57, 0.45), seep * (1.0 - green));
  diffuseColor.rgb *= mix(1.0, 0.6, uWet * (1.0 - green * 0.7));
  diffuseColor.rgb = mix(diffuseColor.rgb, pile * vec3(0.17, 0.27, 0.06), green);
  diffuseColor.rgb += vec3(0.16, 0.18, 0.2) * silver * (1.0 - green);`).replace("#include <normal_fragment_maps>",`
  {
    float close = smoothstep(40.0, 7.0, length(vViewPosition)) * (1.0 - uPlain);
    float height = mix(textureGrad(bumpMap, stoneAt, stoneX, stoneY).x * bumpScale + fine * 1.7 * close, pile.g * 2.0 * close, green);
    normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(height), dFdy(height)), faceDirection);
  }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += pulseLight(vStone) * (0.05 + green * 0.3) * pile;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, 0.3, damp * (1.0 - green) * 0.85);
  roughnessFactor = mix(roughnessFactor, 0.2, silver * (1.0 - green));`)};const a=n.quality==="high"?.15:n.quality==="medium"?.19:.26;for(const[h,d,g]of[[0,ti+.6,a],[ti+.6,w0,.6]]){const x=new ot(jC(h,d,g),s);x.castShadow=!0,x.receiveShadow=!0,x.renderOrder=-5,e.add(x)}const l=new ht({map:t.map,bumpMap:t.relief,bumpScale:2.5,roughness:.95,color:11182222}),u=(h,d,g,x,v=!1)=>{const p=new ot(v?h:Yp(h,4.5),l);return p.position.set(d,g,x),p.castShadow=!0,p.receiveShadow=!0,e.add(p),p};u(h_(Ut),0,0,0,!0),u(h_(-Ut),0,0,0,!0),u(Xr(new ui(6,5.4,9,10,10,14),.5,.35,3),-28.6,2.4,0),u(Xr(new ui(5.7,5.4,8.6,10,10,14),.5,.35,11),-28.5,7.7,.1),u(Xr(new ui(5.8,5.2,8.7,10,10,14),.5,.35,19),-28.6,12.9,-.1),u(Xr(new ui(7.4,1.3,10.4,12,3,16),.35,.4,23),-28.6,16.1,0),u(Xr(new bi(1.5,2.3,1.2,24,2),.1,.6,5),-28.6,17.2,0),u(Xr(new Wt(2.6,32,20),.25,.4,8),-28.6,19.9,0);const c=sr(91),f=[[28.3,1.9,.6,2.9],[28,5.2,-1.2,2.3],[31.4,1.2,2.6,2.1],[30.6,1.4,-2.6,2.5],[27.6,7.3,.9,1.4],[33.8,.8,-.6,1.6],[29.6,3.9,1.6,1.5],[27.4,.8,5.2,1.3],[35.6,.5,3.4,1.1],[24.8,.4,6.6,.9],[31.2,.4,6.8,1.2]];for(const[h,d,g,x]of f)u(Xr(new ui(x*1.7,x*1.2,x*1.5,8,7,8),x*.42,.9/x,h),h,d,g).rotation.set((c()-.5)*.9,c()*3,(c()-.5)*.9)}const tR=n=>(mn+Ui)*Fh(n),Qr=new R(3,21.4,.4),Ln={x:-34,z:-66,r:24};function mr(n,e){const t=Math.hypot(n*.6,e),i=(Ci(n*.018+5,e*.018+3,3)-.45)*13*Qe(14,90,t),r=1-Qe(Ln.r-2,Ln.r+16,Math.hypot(n-Ln.x,e-Ln.z)),s=pt(i+(at(n*.3,e*.3)-.5)*.5,-1.6,r),o=Math.hypot(n,e);return o<=150?s:s+Qe(150,430,o)*(18+62*Ci(n/o*2.6+8,e/o*2.6+o*.004,3))}const nR=new ye(8361032),iR=new ye(11118170),rR=new ye(5072440),sR=new ye(5984822);function f_(n,e,t){return t.copy(nR).lerp(iR,Qe(.35,.7,Ci(n*.03+50,e*.03,3))),t.lerp(rR,Qe(.45,.6,at(n*.02+9,e*.02+30))*Qe(120,200,Math.hypot(n,e))),t.lerp(sR,(1-Qe(3,9,Math.abs(e)))*(1-Qe(Ut,Ut+12,Math.abs(n)))*.8)}const ah=8,d_=(n,e)=>Math.floor((Math.atan2(e,n)/Math.PI+1)/2*ah)%ah;function p_(n,e){const t=n.onBeforeCompile;n.onBeforeCompile=(i,r)=>{t(i,r),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize(vNormal);`)},n.customProgramCacheKey=()=>e}function Mo(n,e,t,i){const r=t.toFixed(4),s=i.toFixed(2);n.onBeforeCompile=o=>{o.uniforms.uTime=e.uTime,o.uniforms.uWind=e.uWind,o.uniforms.uFocus=e.uFocus,o.vertexShader=`uniform float uTime;
uniform float uWind;
uniform vec3 uFocus;
${o.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  vec3 root = instanceMatrix[3].xyz;
  float gust = sin(uTime * 1.1 + root.x * 0.21 + root.z * 0.17) + 0.5 * sin(uTime * 2.7 + root.x * 0.9 + root.y);
  float lean = gust * (0.5 + uWind) * ${r} * pow(max(position.y, 0.0), ${s});
  transformed.x += lean;
  transformed.z += lean * 0.4;
  // Whatever would stand against the lens, or between it and the growing tip, lies down out of the way.
  vec3 sight = uFocus - cameraPosition;
  float along = clamp(dot(root - cameraPosition, sight) / max(0.01, dot(sight, sight)), 0.0, 1.0);
  float beside = distance(root + vec3(0.0, 0.5, 0.0), cameraPosition + sight * along);
  float parted = max(smoothstep(1.3, 3.2, beside), smoothstep(0.96, 1.0, along));
  transformed *= smoothstep(2.6, 5.6, distance(cameraPosition, root)) * mix(0.16, 1.0, parted);`),o.fragmentShader=A0(o.fragmentShader,.55)},n.customProgramCacheKey=()=>`sway ${r} ${s}`}function m_(n,e,t,i,r=8){const s=new p0(n),o=Math.max(8,n.length*r),a=10,l=new y0(s,o,1,a,!1),u=l.attributes.position,c=new R;for(let h=0;h<=o;h+=1){const d=h/o;s.getPointAt(d,c);const g=pt(e,t,Math.pow(d,.8));for(let x=0;x<=a;x+=1){const v=h*(a+1)+x,p=g*(.88+.26*at(d*14+i,x%a*.8));u.setXYZ(v,c.x+(u.getX(v)-c.x)*p,c.y+(u.getY(v)-c.y)*p,c.z+(u.getZ(v)-c.z)*p)}}const f=l.attributes.uv;for(let h=0;h<f.count;h+=1)f.setXY(h,f.getY(h)*2,f.getX(h)*s.getLength()/6);return l.computeVertexNormals(),l}function oR(n,e,t,i){const r=[],s=[],o=[],a=[],l=[],u=n.reduce((p,m)=>p.add(m.at),new R).divideScalar(n.length),c=new R,f=new R,h=new R,d=new R,g=new R,x=new R;for(let p=0;p<e;p+=1){const m=n[p%n.length];c.set(i()*2-1,i()*2-.72,i()*2-1).normalize(),f.copy(m.at).addScaledVector(c,m.r*(.72+i()*.34)),h.set(i()-.5,i()-.5,i()-.5).cross(c).normalize(),d.crossVectors(c,h).addScaledVector(c,(i()-.5)*1.1).normalize();const _=t*(.75+i()*.5),M=.52+.5*Qe(-.7,.9,c.y)+.12*(i()-.5),T=r.length/3;for(const[w,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.copy(f).addScaledVector(h,w*_).addScaledVector(d,y*_),r.push(g.x,g.y,g.z),x.copy(g).sub(u).normalize().addScaledVector(c,.7).normalize(),s.push(x.x,x.y,x.z),o.push(M,M,M),a.push(w*.5+.5,y*.5+.5);l.push(T,T+1,T+2,T,T+2,T+3)}const v=new ft;return v.setAttribute("position",new ze(r,3)),v.setAttribute("normal",new ze(s,3)),v.setAttribute("color",new ze(o,3)),v.setAttribute("uv",new ze(a,2)),v.setIndex(l),v}const aR=`
varying vec3 vDirection;
void main() {
  vDirection = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,lR=`
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uSunColor;
uniform vec3 uSun;
uniform float uCloud;
uniform float uNight;
uniform float uTime;
uniform float uBow;
varying vec3 vDirection;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cloudy(vec2 p) {
  float s = 0.0; float a = 0.5;
  for (int i = 0; i < 5; i++) { s += vnoise(p) * a; p = p * 2.03 + 11.3; a *= 0.5; }
  return s;
}
void main() {
  vec3 d = normalize(vDirection);
  float up = max(d.y, 0.0);
  vec3 sky = mix(uHorizon, uZenith, pow(smoothstep(0.0, 0.75, up), 0.6));
  float toSun = max(dot(d, uSun), 0.0);
  float open = 1.0 - uCloud;
  sky += uSunColor * (pow(toSun, 6.0) * 0.16 + pow(toSun, 60.0) * 0.35) * open;
  sky += uSunColor * smoothstep(0.9993, 0.9997, toSun) * 7.0 * open;
  vec2 plane = d.xz / (up + 0.16) * 1.5 + uTime * vec2(0.006, 0.002);
  float body = cloudy(plane);
  float amount = smoothstep(mix(0.52, 0.18, uCloud), mix(0.82, 0.62, uCloud), body) * smoothstep(0.02, 0.2, up);
  float lit = smoothstep(0.75, 0.35, cloudy(plane + uSun.xz * 0.18));
  vec3 cloud = mix(uHorizon * 0.78, mix(uHorizon, uSunColor, 0.45 * open) * 1.12, lit);
  sky = mix(sky, cloud, amount * mix(0.8, 0.9, uCloud));
  vec2 cell = floor(d.xz / (up + 0.4) * 90.0);
  vec2 spot = fract(d.xz / (up + 0.4) * 90.0) - 0.5 + (vec2(h21(cell + 3.0), h21(cell + 9.0)) - 0.5) * 0.6;
  float star = step(0.975, h21(cell)) * smoothstep(0.16, 0.02, length(spot)) * uNight * (1.0 - amount) * smoothstep(0.12, 0.5, up);
  sky += vec3(0.9, 0.92, 1.0) * star * 0.9;
  // The rainbow stands opposite the sun, held a little higher than a real one so the wall never hides it.
  float off = acos(clamp(dot(d, normalize(vec3(-uSun.x * 0.7, -0.16, -uSun.z))), -1.0, 1.0));
  float band = (off - 0.56) / 0.085;
  vec3 bow = clamp(vec3(1.5 - abs(band - 0.95) * 2.6, 1.35 - abs(band - 0.52) * 3.0, 1.4 - abs(band - 0.12) * 3.2), 0.0, 1.0);
  sky += bow * step(0.0, band + 0.4) * uBow * 0.27 * smoothstep(-0.02, 0.1, d.y);
  sky += vec3(0.05) * smoothstep(0.56, 0.4, off) * uBow;
  // The moon comes up as the light goes.
  vec3 toMoon = normalize(vec3(0.09, 0.3, -0.95));
  float moon = dot(d, toMoon);
  float dark = smoothstep(0.99935, 0.9996, dot(d, normalize(toMoon + vec3(0.017, 0.011, 0.0))));
  float face = smoothstep(0.9993, 0.99945, moon);
  float cloudless = 1.0 - amount * 0.75;
  sky += (vec3(1.0, 0.96, 0.84) * face * (1.0 - dark) * 1.5 + vec3(0.5, 0.56, 0.75) * (pow(max(moon, 0.0), 260.0) * 0.4 + face * 0.05)) * uNight * cloudless;
  gl_FragColor = vec4(sky, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function uR(n,e,t,i,r){const{turf:s,bark:o,stone:a}=i,l=sr(2024),u=n.quality==="high"?1:n.quality==="medium"?.65:.35,c=new Yt,f=new ye,h={uZenith:{value:new ye},uHorizon:{value:new ye},uSunColor:{value:new ye},uSun:{value:new R(0,1,0)},uCloud:{value:0},uNight:{value:0},uBow:{value:0},uTime:t.uTime},d=new ot(new Wt(900,32,20),new rn({uniforms:h,vertexShader:aR,fragmentShader:lR,side:Nn,depthWrite:!1,fog:!1}));d.renderOrder=10,d.frustumCulled=!1,e.add(d);const g=70,x=96,v=[],p=[],m=[],_=[];for(let _e=0;_e<=g;_e+=1){const he=520*Math.pow(_e/g,2.1);for(let Fe=0;Fe<=x;Fe+=1){const ge=Fe/x*Math.PI*2,Ie=Math.cos(ge)*he,b=Math.sin(ge)*he;if(v.push(Ie,mr(Ie,b),b),f_(Ie,b,f),f.toArray(p,p.length),m.push(Ie/14,b/14),_e<g&&Fe<x){const E=_e*(x+1)+Fe;_.push(E,E+1,E+x+1,E+1,E+x+2,E+x+1)}}}const M=new ft;M.setAttribute("position",new ze(v,3)),M.setAttribute("color",new ze(p,3)),M.setAttribute("uv",new ze(m,2)),M.setIndex(_),M.computeVertexNormals();const T=new ot(M,new ht({map:s.map,bumpMap:s.relief,bumpScale:1.3,vertexColors:!0,roughness:.96}));T.receiveShadow=!0,e.add(T);const w=new ht({color:4020832,roughness:.08,metalness:.55,bumpMap:s.relief,bumpScale:.15,envMapIntensity:2.4}),y=new ot(new Rh(Ln.r+6,48).rotateX(-Math.PI/2),w);y.position.set(Ln.x,-.9,Ln.z),e.add(y);const S=new ht({map:o.map,bumpMap:o.relief,bumpScale:4,color:10521716,roughness:.95}),P=new ht({map:i.leaves,vertexColors:!0,roughness:.85,side:kt,alphaTest:.42,envMapIntensity:.6});Mo(P,t,.011,1),p_(P,"crown");const C=new ht({map:s.map,bumpMap:s.relief,bumpScale:2,roughness:1,color:5859386}),I=[];for(let _e=0;_e<900&&I.length<66;_e+=1){const he=l()*Math.PI*2,Fe=62+Math.pow(l(),.8)*210,ge=Math.cos(he)*Fe,Ie=Math.sin(he)*Fe;Math.hypot(ge-Ln.x,Ie-Ln.z)<Ln.r+14||Math.abs(ge)<34&&Ie>0&&Ie<96||Math.abs(ge+12)<30&&Ie<0&&Ie>-130||I.some(b=>Math.hypot(b.x-ge,b.z-Ie)<15)||I.push({x:ge,z:Ie,s:.75+l()*.75})}for(let _e=0;_e<3;_e+=1){const he=[],Fe=_e===1?6:9;for(let E=0;E<Fe;E+=1){const G=E/(Fe-1)*Math.PI*2+l(),me=E===0?0:(_e===0?5:7)+l()*2.5;_e===1?he.push({at:new R(Math.cos(G)*1.4,12+E*4.6,Math.sin(G)*1.4),r:5.4-Math.abs(E-1.4)*.85}):he.push({at:new R(Math.cos(G)*me,(_e===0?20:17)+l()*6+(E===0?6:0),Math.sin(G)*me),r:(_e===0?5:4.3)+l()*1.8})}const ge=Fs(he.map(E=>{const G=new g0(E.r*.8,1);return Yp(G.translate(E.at.x,E.at.y,E.at.z),5)})),Ie=oR(he,Math.round(120+120*u),2.8,l),b=m_([new R(0,-2,0),new R(.4,5,.2),new R(-.2,13,.3),new R(.2,22,0)],1.5,.5,_e,2);for(let E=0;E<ah;E+=1){const G=I.filter((Te,ie)=>ie%3===_e&&d_(Te.x,Te.z)===E);if(G.length===0)continue;const me=new pn(Ie,P,G.length),de=new pn(ge,C,G.length),Re=new pn(b,S,G.length);G.forEach((Te,ie)=>{c.position.set(Te.x,mr(Te.x,Te.z),Te.z),c.rotation.set(0,l()*6.28,0),c.scale.set(Te.s,Te.s*(.9+l()*.25),Te.s),c.updateMatrix(),me.setMatrixAt(ie,c.matrix),de.setMatrixAt(ie,c.matrix),Re.setMatrixAt(ie,c.matrix),me.setColorAt(ie,f.setHSL(.19+l()*.1,.42+l()*.18,.36+l()*.16))}),e.add(me,de,Re)}}r.spread([...I.map(_e=>({x:_e.x,z:_e.z,r:11*_e.s})),{x:12,z:-13,r:7}],mr);const N=(_e,he,Fe)=>new R(_e,he,Fe),W=[[N(12,-1,-13),N(11.4,7,-12.4),N(12.4,14,-12),N(11.6,21,-11.4),N(12.4,30,-12)],[N(11.8,19,-11.6),N(9.4,23,-8.4),N(6.4,24,-4),N(4.2,23.2,-1.2),N(Qr.x,Qr.y+.2,Qr.z)],[N(12,21,-11.6),N(15.6,25.5,-9.6),N(19,27,-6),N(22,26,-3.4)],[N(12,25,-11.8),N(9,31,-14),N(4,34,-15.4),N(-1,34,-14)],[N(12.2,27,-12),N(16,33,-14),N(20,36,-17)],[N(6.4,24,-4),N(3.4,27,-4.4),N(0,28,-3.4),N(-3,27,-3)],[N(15.6,25.5,-9.6),N(15,29,-5.6),N(14.4,30,-2.4)]],L=[[2.1,1.05],[.9,.13],[.8,.14],[.8,.2],[.76,.2],[.42,.1],[.5,.1]],z=Fs(W.map((_e,he)=>m_(_e,L[he][0],L[he][1],he*5))),j=new ot(z,S);j.castShadow=!0,j.receiveShadow=!0,e.add(j);const B=new ft;B.setAttribute("position",new ze([0,0,0,-.27,.28,.07,0,.32,-.04,.27,.28,.07,-.25,.68,.09,0,.7,-.02,.25,.68,.09,0,1.08,.12],3)),B.setAttribute("uv",new ze([.1,0,.04,.06,.1,.06,.16,.06,.04,.14,.1,.14,.16,.14,.1,.2],2)),B.setIndex([0,2,1,0,3,2,1,2,4,2,5,4,2,3,5,3,6,5,4,5,7,5,6,7]),B.computeVertexNormals();const q=new ht({map:s.map,bumpMap:s.relief,bumpScale:1,side:kt,roughness:.62});Mo(q,t,.1,1);const H=Math.round(3e3*(.4+u*.6)),K=new pn(B,q,H),$=W.slice(1).map(_e=>new p0(_e)),we=new R;for(let _e=0;_e<H;_e+=1){const he=$[_e%$.length],Fe=.3+Math.pow(l(),.7)*.7;he.getPointAt(Fe,we);const ge=_e%$.length===0?pt(3.4,.8,Fe):3.1,Ie=Math.floor(Fe*9)+_e%$.length*20;we.x+=(at(Ie,1)-.5)*3+(l()+l()-1)*ge,we.y+=(at(Ie,5)-.35)*2.4+(l()+l()-1)*ge*.7,we.z+=(at(Ie,9)-.5)*3+(l()+l()-1)*ge,we.y<19&&Math.abs(we.z)<5&&(we.y+=4),c.position.copy(we),c.rotation.set(1.3+l()*1.6,l()*6.28,(l()-.5)*1.4),c.scale.setScalar(.85+l()*.75),c.updateMatrix(),K.setMatrixAt(_e,c.matrix),K.setColorAt(_e,f.setHSL(.2+l()*.07,.5+l()*.2,.34+l()*.2))}K.castShadow=!0,K.receiveShadow=!0,K.frustumCulled=!1,e.add(K);const He=new ft;He.setAttribute("position",new ze([-.07,0,0,.07,0,0,-.055,.45,.03,.055,.45,.03,-.03,.8,.12,.03,.8,.12,0,1.05,.26],3)),He.setAttribute("normal",new ze([0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6],3)),He.setAttribute("uv",new ze([0,0,.02,0,0,.1,.02,.1,0,.18,.02,.18,.01,.24],2)),He.setAttribute("color",new ze([.35,.4,.3,.35,.4,.3,.75,.8,.7,.75,.8,.7,1,1,.9,1,1,.9,1.15,1.1,.9],3)),He.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]);const Z=new ht({map:s.map,bumpMap:s.relief,bumpScale:.6,vertexColors:!0,side:kt,roughness:.7});Mo(Z,t,.12,1.6);const Se=Math.round(11e3*u),ve=new pn(He,Z,Se);for(let _e=0;_e<Se;_e+=1){const he=l()<.68,Fe=Math.pow(l(),1.7)*(he?38:46),ge=(l()*2-1)*(Ut+14);let Ie=he?4.4+Fe:-4.6-Fe;Ie>7.5&&Ie<16&&l()<.8&&(Ie=4.3+l()*2.6);const b=at(ge*.4+70,Ie*.4+70),E=1-Qe(0,5,Fe);c.position.set(ge,mr(ge,Ie)-.05,Ie),c.rotation.set((l()-.5)*.5,l()*6.28,(l()-.5)*.4);const G=(.45+b*.75+E*.55+Qe(14,26,Fe)*1.1)*(.7+l()*.6);c.scale.set(1.1+l()*.8,G,1),c.updateMatrix(),ve.setMatrixAt(_e,c.matrix),ve.setColorAt(_e,f.setHSL(.18+b*.08+l()*.02,.42+l()*.2,.3+l()*.18))}ve.receiveShadow=!0,ve.frustumCulled=!1,e.add(ve);const be=Fs([0,1.05,2.1].map(_e=>new js(2.6,1.7).translate(0,.8,0).rotateY(_e))),Ce=be.attributes.normal,Ee=new Float32Array(Ce.count*3);for(let _e=0;_e<Ce.count;_e+=1)Ce.setXYZ(_e,0,1,0),Ee.fill(be.attributes.position.getY(_e)>.5?1.12:.5,_e*3,_e*3+3);be.setAttribute("color",new bt(Ee,3));const te=new ht({map:i.grass,vertexColors:!0,side:kt,roughness:.85,alphaTest:.4,envMapIntensity:.6});Mo(te,t,.09,1.4),p_(te,"meadow");const V=Math.round(5200*u),ne=Array.from({length:ah},()=>[]);let le=0;for(let _e=0;_e<V*6&&le<V;_e+=1){const he=l()*Math.PI*2,Fe=12+Math.pow(l(),.85)*88,ge=Math.cos(he)*Fe,Ie=Math.sin(he)*Fe;if(Math.abs(Ie)<7.5&&Math.abs(ge)<Ut+12||Ie>0&&Ie<24&&Math.abs(ge)<Ut+4||Math.hypot(ge-Ln.x,Ie-Ln.z)<Ln.r+5)continue;const b=at(ge*.09+12,Ie*.09+80);l()>.25+Qe(.3,.62,b)||(c.position.set(ge,mr(ge,Ie)-.12,Ie),c.rotation.set(0,l()*6.28,0),c.scale.set(.9+l()*.7,.55+b*.8+l()*.4,.9+l()*.7),c.updateMatrix(),ne[d_(ge,Ie)].push({matrix:c.matrix.clone(),color:f_(ge,Ie,new ye).multiplyScalar(1.05+l()*.4)}),le+=1)}const X=ne.map(_e=>{const he=new pn(be,te,Math.max(1,_e.length));return _e.forEach((Fe,ge)=>{he.setMatrixAt(ge,Fe.matrix),he.setColorAt(ge,Fe.color)}),he.count=_e.length,he.computeBoundingSphere(),e.add(he),he}),oe=cR(),se=new ht({vertexColors:!0,bumpMap:s.relief,bumpScale:.2,side:kt,roughness:.6});Mo(se,t,.1,1.2);const ue=Math.round(900*u),ce=new pn(oe,se,ue);for(let _e=0;_e<ue;_e+=1){const he=Math.floor(l()*26),Fe=he%3===0?1:-1,ge=(at(he*7.1,3)-.5)*130+(l()+l()-1)*9,Ie=Fe*((Fe>0?27:13)+at(he*3.3,9)*44)+(l()+l()-1)*6;c.position.set(ge,mr(ge,Ie)-.05,Ie),c.rotation.set((l()-.5)*.5,l()*6.28,(l()-.5)*.5),c.scale.setScalar(Math.hypot(ge-Ln.x,Ie-Ln.z)<Ln.r+4?0:.8+l()*.5),c.updateMatrix(),ce.setMatrixAt(_e,c.matrix),ce.setColorAt(_e,he%4===1?f.setRGB(1,.78,.16):f.setRGB(1,.98,.94))}ce.frustumCulled=!1,e.add(ce);const Xe=[];for(let _e=0;_e<9;_e+=1){const he=_e/9*Math.PI*2+l()*.4,Fe=2.6+l()*1.4,ge=[],Ie=[],b=[],E=30;for(let me=0;me<E;me+=1){const de=me/(E-1),Re=de*Fe*.9,Te=Math.sin(de*2.2)*Fe*.62,ie=Math.sin(Math.min(1,de*1.05+.14)*Math.PI)*.74+.03,fe=ge.length/3,Le=Fe*.9/(E-1),D=Math.sin((de+1/(E-1))*2.2)*Fe*.62;ge.push(Re,Te,0,Re+Le*2.6,Te-ie*.28,ie,Re+Le*2.6,Te-ie*.28,-ie,Re+Le*.8,Te+(D-Te)*.8,0),Ie.push(.1,de*.2,.2,de*.2,0,de*.2,.1,de*.2+.01),b.push(fe,fe+1,fe+3,fe,fe+3,fe+2)}const G=new ft;G.setAttribute("position",new ze(ge,3)),G.setAttribute("uv",new ze(Ie,2)),G.setIndex(b),G.rotateY(he),Xe.push(G)}const Oe=Fs(Xe);Oe.computeVertexNormals();const Je=new ht({map:s.map,bumpMap:s.relief,bumpScale:1,side:kt,roughness:.75});Mo(Je,t,.04,1.3);const et=[[-23,5.2,1],[-15.5,5.4,.8],[-1.2,5.6,1.1],[8.6,5.2,.85],[17.6,5.6,1.15],[26.5,7.4,1],[-28,6.6,1.2],[-9,-5,1],[19,-5.4,1.1]],st=new pn(Oe,Je,et.length);et.forEach(([_e,he,Fe],ge)=>{c.position.set(_e,mr(_e,he),he),c.rotation.set(0,l()*6.28,0),c.scale.setScalar(Fe),c.updateMatrix(),st.setMatrixAt(ge,c.matrix),st.setColorAt(ge,f.setHSL(.24+l()*.03,.45,.33+l()*.08))}),st.castShadow=!0,st.receiveShadow=!0,e.add(st);const k=new pn(Yp(Xr(new Wt(.6,16,11),.35,.9,4),2.6),new ht({map:a.map,bumpMap:a.relief,bumpScale:1.6,color:11577496,roughness:.93}),46);for(let _e=0;_e<46;_e+=1){const he=(l()*2-1)*34,Fe=(l()<.75?1:-1)*(5+l()*12);c.position.set(he,mr(he,Fe)+.05,Fe),c.rotation.set(l()*3,l()*3,l()*3),c.scale.setScalar(.4+l()*l()*1.5),c.updateMatrix(),k.setMatrixAt(_e,c.matrix)}k.castShadow=!0,k.receiveShadow=!0,e.add(k);const Tt={low:.35,medium:.65,high:1},nt=[K,ve,ce,...X].map(_e=>({mesh:_e,all:_e.count,least:_e===K?.6:0}));return{update(_e,he,Fe,ge){const Ie=Math.min(1,Tt[n.quality]/u);for(const{mesh:b,all:E,least:G}of nt)b.count=Math.round(E*pt(G,1,Ie));d.position.copy(ge.position),h.uZenith.value.copy(_e.zenith),h.uHorizon.value.copy(_e.horizon),h.uSunColor.value.copy(_e.sunColor),h.uSun.value.copy(_e.sun),h.uCloud.value=tt(he,0,1),h.uNight.value=_e.night,h.uBow.value=Fe,w.emissive.copy(_e.horizon).lerp(_e.zenith,.35).multiplyScalar(.5*_e.night)}}}function cR(){const n=[-.025,0,0,.025,0,0,0,.9,0],e=[.2,.3,.08,.2,.3,.08,.3,.42,.12],t=[0,1,2],i=n.length/3;n.push(0,.96,0),e.push(1,.66,.12);for(let s=0;s<14;s+=1){const o=s/14*Math.PI*2,a=s%2===0?.24:.13;n.push(Math.cos(o)*a,.9,Math.sin(o)*a),e.push(1,1,1),t.push(i,i+1+(s+1)%14,i+1+s)}const r=new ft;return r.setAttribute("position",new ze(n,3)),r.setAttribute("color",new ze(e,3)),r.setAttribute("uv",new ze(n.filter((s,o)=>o%3!==1),2)),r.setIndex(t),r.computeVertexNormals(),r}const j1=[{u:-4.4,from:9.4,to:6.2,color:16777215,shade:"white"},{u:5.6,from:11.6,to:8.8,color:16757711,shade:"pink"},{u:-13.4,from:7.6,to:4.2,color:16769146,shade:"yellow"},{u:3,from:16.7,to:16.7,color:12176639,shade:"pale blue"},{u:14.4,from:7.8,to:4.6,color:16751997,shade:"coral"},{u:-20.6,from:12.4,to:9.9,color:13214450,shade:"violet"},{u:21.8,from:9.9,to:7.4,color:15761320,shade:"rose"}],Ku=j1.length,$f=1.5;class hR{constructor(e,t,i,r){this.moss=t,this.list=[],this.parts=[],this.frame=Ri(),this.turn=new Un;const s=new ht({color:12574954,roughness:.04,metalness:.35,transparent:!0,opacity:.82,envMapIntensity:2.6,emissive:8369348,emissiveIntensity:.25,bumpMap:r,bumpScale:.05}),o=new Wt(.12,16,12),a=o.attributes.position;for(let u=0;u<a.count;u+=1){const c=a.getY(u)/.12,f=c>0?1-c*c*.75:1;a.setXYZ(u,a.getX(u)*f,a.getY(u)*(c>0?1.7:1),a.getZ(u)*f)}o.computeVertexNormals();const l=new _0(.93,1,48).rotateX(-Math.PI/2);j1.forEach((u,c)=>{const f={u:u.u,v:u.to,at:new R,color:new ye(u.color),shade:u.shade,note:c,reached:!1};pi(u.u,u.to,this.frame,!0),f.at.copy(this.frame.position),Pr(this.frame,0,this.turn);const h=(m,_)=>{m.position.copy(this.frame.position).addScaledVector(this.frame.normal,_),m.quaternion.copy(this.turn),e.add(m)},d=new $s({color:14676981,transparent:!0,opacity:0,depthWrite:!1,side:kt}),g=new ot(l,d);h(g,.24);const x=new l0({map:i,color:13627125,transparent:!0,opacity:0,blending:ra,depthWrite:!1}),v=new y1(x);v.position.copy(this.frame.position).addScaledVector(this.frame.normal,.5),e.add(v);const p=new ot(o,s);e.add(p),this.list.push(f),this.parts.push({drip:f,from:u.from,drop:p,ring:g,ringMaterial:d,glint:v,glintMaterial:x,clock:c*.9,every:3+c%3*.55,sinceLanding:9,swell:0})})}clear(){for(const e of this.list)e.reached=!1;for(const e of this.parts)this.wetRun(e,1)}wetRun(e,t){const{drip:i,from:r}=e;for(let s=r;s>Math.max(.2,i.v-3.4);s-=.3)this.moss.moisten(i.u+Math.sin(s*1.7)*.18,s,s>i.v?.7:1.05-(i.v-s)*.13,t)}nearest(e,t,i){let r=null,s=1/0;for(const o of this.list){const a=Math.hypot(o.u-e,o.v-t);i(o)&&a<s&&(s=a,r=o)}return r}update(e,t,i,r){for(const s of this.parts){const{drip:o,drop:a}=s;s.clock+=e*(1+i*.8);const l=s.clock,u=l-$f;if(u<0){const h=Math.max(.01,l/$f);a.scale.setScalar(h*h*(1+Math.sin(t*9)*.04)),this.placeDrop(s,0)}else{const h=Math.min(1,u*u/(s.from===o.v?.55:.62));this.placeDrop(s,h),a.scale.set(.9,1.15,.9),h>=1&&(s.clock=0,s.clock-=Math.max(0,s.every-$f-.8),s.sinceLanding=0,this.wetRun(s,1),r.land(o))}a.visible=s.clock>0,s.sinceLanding+=e;const c=s.sinceLanding/.9;s.ring.visible=c<1,c<1&&(s.ring.scale.setScalar(.1+c*.5),s.ringMaterial.opacity=(1-c)*.4);const f=o.reached?.12:.3+.5*Math.exp(-s.sinceLanding*2.4)+Math.sin(t*1.7+o.note)*.08;s.glintMaterial.opacity+=(f-s.glintMaterial.opacity)*Lt(8,e),s.glint.scale.setScalar(o.reached?.8:1.4)}}placeDrop(e,t){const{drip:i,drop:r,from:s}=e;if(s===i.v){r.position.set(Qr.x,Qr.y-.2+(i.at.y+.2-Qr.y)*t,Qr.z+(i.at.z-Qr.z)*t);return}const o=s+(i.v-s)*t;T0(i.u+Math.sin(o*1.7)*.18,o,r.position,.16)}}function fR(n){const e=n.aimsMet===n.aims?"A full day, well spent":n.drips===n.dripsAll?"Water from end to end":n.grown>=5?"A garden on a wall":n.flowers>300?"A wall in flower":n.naps>2?"Good company":"A quiet day",t=n.fireflies>1?`${n.fireflies} fireflies are still about you`:"The first stars are out",i=n.snailAsleep?"and the snail is asleep in the moss.":"and the stone is still warm.",r=n.finds===0?"":n.finds===n.findsAll?" You found everything that was lost here.":` You found ${n.finds===1?"one lost thing":`${n.finds} lost things`}.`;return{won:!0,title:e,reason:`The sun is down. ${t}, ${i}${r}`,results:[{label:"Aims met",value:`${n.aimsMet} of ${n.aims}`},{label:"Wall covered",value:`${Math.round(n.share*100)}%`},{label:"Drips reached",value:`${n.drips} of ${n.dripsAll}`},{label:"Flowers opened",value:String(n.flowers)},{label:"Plants grown",value:n.planted===0?"None":`${n.grown} of ${n.planted} set`},{label:"Snail naps",value:String(n.naps)}]}}class dR{constructor(e,t){this.scene=e,this.shape=new js(2,2).rotateX(-Math.PI/2),this.material=new $s({map:t,color:0,transparent:!0,opacity:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6})}patch(){const e=new ot(this.shape,this.material);return e.renderOrder=1,e.visible=!1,this.scene.add(e),e}spread(e,t){const i=new pn(this.shape,this.material,e.length),r=new R(0,1,0),s=new R,o=new Yt;e.forEach(({x:a,z:l,r:u},c)=>{s.set(t(a-u,l)-t(a+u,l),u*2,t(a,l-u)-t(a,l+u)).normalize(),o.position.set(a,t(a,l)+.12,l),o.quaternion.setFromUnitVectors(r,s),o.scale.set(u,1,u),o.updateMatrix(),i.setMatrixAt(c,o.matrix)}),i.renderOrder=1,i.frustumCulled=!1,this.scene.add(i)}}function C0(n,e,t,i,r){n.visible=!0,n.position.copy(e.position).addScaledVector(e.normal,.05),n.quaternion.copy(t),n.scale.set(i,1,r)}class pR{constructor(e,t,i,r){this.list=[],this.kept=[];const s=t.relief,o=(m,_)=>new ht({color:m,metalness:.85,roughness:_,bumpMap:s,bumpScale:.5,envMapIntensity:1.8}),a=(m,_)=>new ht({color:m,roughness:_,map:t.map,bumpMap:s,bumpScale:.5,envMapIntensity:1.2}),l=o(13804108,.34),u=o(13225168,.3),c=[new ot(new Wt(.42,32,24),new ht({color:3111096,roughness:.05,metalness:.15,bumpMap:s,bumpScale:.02,envMapIntensity:2.2,emissive:866918,emissiveIntensity:.5})),new ot(new Ls(.38,.055,10,40,4).rotateX(.6),new ht({color:15922410,roughness:.12,bumpMap:s,bumpScale:.02}))],f=[new ot(Fs([new Ls(.26,.06,10,28).translate(-.62,0,0),new bi(.055,.055,1.05,12).rotateZ(Math.PI/2).translate(.14,0,0),new ui(.11,.24,.06).translate(.6,-.14,0),new ui(.1,.18,.06).translate(.42,-.11,0),new Ls(.075,.03,8,16).rotateY(Math.PI/2).translate(-.3,0,0)]).rotateX(-Math.PI/2),l)],h=new Ih;h.absarc(0,0,.42,0,Math.PI*2);for(const[m,_]of[[.11,.11],[-.11,.11],[.11,-.11],[-.11,-.11]]){const M=new zp;M.absarc(m,_,.055,0,Math.PI*2),h.holes.push(M)}const d=[new ot(new m0(h,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:32}).rotateX(-Math.PI/2),a(13189690,.35)),new ot(new Ls(.36,.05,10,40).rotateX(-Math.PI/2).translate(0,.08,0),a(14243402,.35))],g=[new ot(new Wt(.27,20,16).scale(1,1.35,1),a(12156988,.36)),new ot(new Wt(.32,20,10,0,Math.PI*2,0,Math.PI*.46).scale(1,.8,1).translate(0,.1,0),a(7164724,.95)),new ot(new bi(.03,.045,.2,8).translate(0,.43,0),a(7164724,.95))];for(const m of g)m.rotation.z=1.15;const x=[new ot(new sh([[0,.62],[.17,.6],[.24,.5],[.29,.2],[.32,.02],[.36,0],[.34,-.05],[.29,-.02],[.24,.3]].map(([m,_])=>new Me(m,_)),28),u)],v=[new ot(new sh([[0,.5],[.12,.48],[.2,.36],[.24,.14],[.36,0],[.34,-.03],[.2,.1]].map(([m,_])=>new Me(m,_)),28),l),new ot(new Ls(.09,.03,8,18).translate(0,.56,0),l),new ot(new Wt(.08,12,10).translate(0,-.04,0),u)],p=(m,_,M,T,w,y)=>{const S=pi(m,_,Ri(),!0,T),P=new _n;for(const W of w)W.castShadow=!0,W.receiveShadow=!0,P.add(W);P.position.copy(S.position),Pr(S,M,P.quaternion);const C=new l0({map:i,color:16769696,transparent:!0,opacity:0,blending:ra,depthWrite:!1}),I=new y1(C);I.position.set(0,.55,0),I.scale.setScalar(1.3),P.add(I),e.add(P),C0(r.patch(),pi(m,_,Ri(),!0,.02),P.quaternion,.8,.7);const N={u:m,v:_,line:y,found:!1,at:S.position.clone()};this.list.push(N),this.kept.push({find:N,group:P,glint:C,home:S.position.clone(),normal:S.normal.clone(),rise:0})};p(-8.6,9.6,.4,.2,c,"A blue glass marble, lost one summer and never missed."),p(10.2,3.1,-.5,.05,f,"A small brass key. Nothing left for it to open."),p(-17.2,5.6,.2,.24,d,"A red coat button, still bright."),p(8.8,17.4,1.1,.2,g,"An acorn, put here by somebody who forgot."),p(18.8,6.3,.3,0,x,"A silver thimble. The rain has filled it."),p(-14.6,16.4,.8,.02,v,"A tiny bell from the collar of a cat.")}clear(){for(const e of this.kept)e.find.found=!1,e.rise=0}get count(){return this.list.filter(e=>e.found).length}update(e,t){this.kept.forEach((i,r)=>{i.rise+=((i.find.found?1:0)-i.rise)*Lt(1.6,e),i.group.position.copy(i.home).addScaledVector(i.normal,i.rise*.32);const s=Math.pow(Math.max(0,Math.sin(t*.8+r*1.7)),12);i.glint.opacity=i.find.found?.12:.1+s*.75})}}const Za=14,g_=2,mR=`
attribute float aSize;
attribute float aGlow;
uniform float uScale;
varying float vGlow;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vGlow = aGlow;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,gR=`
varying float vGlow;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float halo = pow(max(0.0, 1.0 - d), 2.2);
  float core = smoothstep(0.2, 0.08, d);
  float a = (halo * 0.55 + core) * vGlow;
  if (a < 0.004) discard;
  gl_FragColor = vec4(mix(vec3(0.66, 0.95, 0.16), vec3(0.95, 1.0, 0.6), core) * 1.25, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class vR{constructor(e){this.following=0,this.flies=[],this.place=new Float32Array(Za*3),this.size=new Float32Array(Za),this.glow=new Float32Array(Za),this.attributes=[],this.uniforms={uScale:{value:600}},this.lamps=[],this.want=new R,this.out=!1;const t=new ft,i=(r,s,o)=>{const a=new bt(s,o).setUsage(Bs);this.attributes.push(a),t.setAttribute(r,a)};i("position",this.place,3),i("aSize",this.size,1),i("aGlow",this.glow,1),this.points=new kp(t,new rn({uniforms:this.uniforms,vertexShader:mR,fragmentShader:gR,transparent:!0,depthWrite:!1,blending:ra})),this.points.frustumCulled=!1,this.points.renderOrder=5,e.add(this.points);for(let r=0;r<Za;r+=1)this.flies.push({at:new R,home:new R,phase:r*1.7,here:0,from:r*1.1,following:!1});for(let r=0;r<g_;r+=1){const s=new z1(13497706,0,6,2);this.lamps.push(s),e.add(s)}}clear(){this.following=0,this.out=!1;for(const e of this.flies)e.here=0,e.following=!1}comeOut(e,t,i){this.out=!0;const r=Ri();this.flies.forEach((s,o)=>{if(s.following=!1,s.from=o*1.1+Math.random(),o%2===0&&e.length>0)s.home.copy(e[o/2%e.length].at),s.home.x+=(Math.random()-.5)*1.4,s.home.y+=.3+Math.random()*.6;else{const a=Math.random()*6.28,l=3+o*.75;pi(tt(t+Math.cos(a)*l*1.3,-di+1,di-1),tt(i+Math.sin(a)*l*.6,1.4,17),r,!0,1.1),s.home.copy(r.position)}s.at.copy(s.home)})}nearest(e){let t=null,i=1/0;for(const r of this.flies){const s=r.at.distanceTo(e);!r.following&&r.here>.4&&s<i&&(i=s,t=r.at)}return t}update(e,t,i,r,s,o,a){if(this.points.visible=this.out,!this.out){for(const l of this.lamps)l.intensity=0;return}this.uniforms.uScale.value=s/(2*Math.tan(o*Math.PI/360)),this.flies.forEach((l,u)=>{if(l.from-=e,l.here+=((l.from<=0?1:0)-l.here)*Lt(.9,e),l.following){const f=t*(.7+u%3*.13)+l.phase,h=1.1+u%4*.22;this.want.copy(i.position).addScaledVector(i.normal,1.1+Math.sin(t*.9+l.phase)*.35).addScaledVector(i.along,Math.cos(f)*h).addScaledVector(i.up,Math.sin(f)*h*.8+.4),l.at.lerp(this.want,Lt(2.4,e))}else this.want.copy(l.home),this.want.x+=(at(t*.33,l.phase)-.5)*2.4,this.want.y+=(at(l.phase,t*.31)-.5)*1.8,this.want.z+=at(t*.27+9,l.phase)*.9,l.at.lerp(this.want,Lt(1.4,e)),r>0&&l.here>.4&&l.at.distanceTo(i.position)<r&&(l.following=!0,this.following+=1,a(l.at));const c=l.following?.8+Math.sin(t*2+l.phase)*.2:.3+.7*Math.pow(.5+.5*Math.sin(t*1.15+l.phase),1.6);l.at.toArray(this.place,u*3),this.size[u]=.85,this.glow[u]=c*l.here,u<g_&&(this.lamps[u].position.copy(l.at),this.lamps[u].intensity=this.glow[u]*7)});for(const l of this.attributes)l.needsUpdate=!0}}const v_=.44,_R=1e6;class xR{constructor(e,t,i,r,s){this.moss=i,this.uniforms=r,this.opened=0,this.buds=[],this.closed=[],this.taken=new Set,this.frame=Ri(),this.matrix=new gt,this.turn=new Un,this.size=new R,this.tint=new ye,this.most=e.quality==="low"?1e3:1600,this.born=new la(new Float32Array(this.most),1).setUsage(Bs),this.openAt=new la(new Float32Array(this.most),1).setUsage(Bs);const o=yR(),a=MR();for(const c of[o,a])c.setAttribute("aBorn",this.born),c.setAttribute("aOpen",this.openAt);const l=new ht({color:8362556,roughness:.8,bumpMap:s,bumpScale:.4}),u=new ht({vertexColors:!0,roughness:.55,side:kt,bumpMap:s,bumpScale:.3});this.blooming(l,!1),this.blooming(u,!0),this.stems=new pn(o,l,this.most),this.heads=new pn(a,u,this.most),this.heads.setColorAt(0,this.tint.set(16777215));for(const c of[this.stems,this.heads])c.count=0,c.frustumCulled=!1,c.receiveShadow=!0,t.add(c);this.heads.castShadow=!1}blooming(e,t){e.onBeforeCompile=i=>{i.uniforms.uTime=this.uniforms.uTime,i.uniforms.uWind=this.uniforms.uWind;const r=t?`
  float open = clamp((uTime - aOpen) * 0.55, 0.0, 1.0);
  open = open * open * (3.0 - 2.0 * open);
  float over = sin(open * 3.1416) * 0.18;
  vec3 folded = vec3(position.x * 0.16, 1.0 + length(position.xz) * 0.62, position.z * 0.16);
  transformed = mix(folded, position, open) ;
  transformed.xz *= 1.0 + over;
  transformed.y += (open - 1.0) * 0.12;`:"";i.vertexShader=`uniform float uTime;
uniform float uWind;
attribute float aBorn;
attribute float aOpen;
${i.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>${r}
  float age = clamp((uTime - aBorn) * 0.7, 0.0, 1.0);
  float nodding = sin(uTime * 2.1 + instanceMatrix[3].x * 3.1 + instanceMatrix[3].y * 2.3) * (0.05 + uWind * 0.12) * transformed.y;
  transformed.x += nodding;
  transformed *= 1.0 - pow(1.0 - age, 3.0);`),t&&(i.fragmentShader=A0(i.fragmentShader,.8)),t&&(i.vertexShader=i.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
  vColor.rgb = mix(color, vColor.rgb, step(0.9, color.b));`))},e.customProgramCacheKey=()=>t?"bloom head":"bloom stem"}clear(){this.opened=0,this.buds.length=0,this.closed.length=0,this.taken.clear(),this.stems.count=0,this.heads.count=0}get waiting(){return this.closed.length}setBud(e,t,i,r){if(this.buds.length>=this.most)return null;for(let s=0;s<5;s+=1){const o=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*i,l=e+Math.cos(o)*a,u=t+Math.sin(o)*a;if(u<cs||u>Gl||this.moss.coverAt(l,u)<.6)continue;const c=Math.floor((l+40)/v_)*1e3+Math.floor(u/v_);if(this.taken.has(c))continue;this.taken.add(c);const f=this.buds.length;pi(l,u,this.frame,!1,.12),this.frame.normal.y+=.85,this.frame.normal.normalize(),this.frame.along.crossVectors(this.frame.up,this.frame.normal).normalize(),this.frame.up.crossVectors(this.frame.normal,this.frame.along).normalize(),Pr(this.frame,Math.random()*6.28,this.turn);const h=.4+Math.random()*.24;this.matrix.compose(this.frame.position,this.turn,this.size.set(h,h*(.85+Math.random()*.5),h)),this.stems.setMatrixAt(f,this.matrix),this.heads.setMatrixAt(f,this.matrix),this.tint.copy(r).offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.08),this.heads.setColorAt(f,this.tint),this.born.setX(f,this.uniforms.uTime.value),this.openAt.setX(f,_R);const d=this.frame.position,g={x:d.x,y:d.y,z:d.z,u:l,v:u,opensIn:.4+Math.random()*9,open:!1};return this.buds.push(g),this.closed.push(f),this.stems.count=this.buds.length,this.heads.count=this.buds.length,this.stems.instanceMatrix.needsUpdate=!0,this.heads.instanceMatrix.needsUpdate=!0,this.heads.instanceColor&&(this.heads.instanceColor.needsUpdate=!0),this.born.needsUpdate=!0,this.openAt.needsUpdate=!0,g}return null}openOne(e){const t=this.closed[e];this.closed[e]=this.closed[this.closed.length-1],this.closed.pop();const i=this.buds[t];return i.open=!0,this.openAt.setX(t,this.uniforms.uTime.value),this.openAt.needsUpdate=!0,this.opened+=1,i}openNear(e,t,i,r){for(let s=this.closed.length-1;s>=0;s-=1){const o=this.buds[this.closed[s]];Math.hypot(o.u-e,o.v-t)<i&&r(this.openOne(s))}}update(e,t,i){if(!(t<.2))for(let r=this.closed.length-1;r>=0;r-=1){const s=this.buds[this.closed[r]];s.opensIn-=e*tt(t*1.4,0,1),s.opensIn<=0&&i(this.openOne(r))}}openNearest(e,t,i,r){let s=-1,o=i;for(let a=0;a<this.closed.length;a+=1){const l=this.buds[this.closed[a]],u=Math.hypot(l.u-e,l.v-t);u<o&&(o=u,s=a)}return s<0?!1:(r(this.openOne(s)),!0)}anyOpen(e,t){if(this.opened===0)return null;let i=null,r=1/0;for(let s=0;s<9;s+=1){const o=this.buds[Math.floor(Math.random()*this.buds.length)],a=Math.hypot(o.u-e,o.v-t)+Math.random()*6;o.open&&a<r&&(r=a,i=o)}return i}}function yR(){const n=new bi(.025,.045,1,5,2,!0);return n.translate(0,.5,0),n}function MR(){const n=[],e=[],t=[],i=[],r=(a,l,u,c,f,h)=>(n.push(a,l,u),e.push(c,f,h),t.push(a+.5,u+.5),n.length/3-1);for(let a=0;a<5;a+=1){const l=a/5*Math.PI*2,u=Math.cos(l),c=Math.sin(l),f=(d,g,x)=>r(u*d-c*g,1+x,c*d+u*g,1,1,1),h=[f(.05,0,0),f(.24,-.15,.05),f(.24,.15,.05),f(.42,-.17,.09),f(.42,.17,.09),f(.54,0,.1),f(.32,0,.02)];i.push(h[0],h[6],h[1],h[0],h[2],h[6],h[1],h[6],h[3],h[2],h[4],h[6],h[3],h[6],h[5],h[6],h[4],h[5])}const s=r(0,1.13,0,1,.62,.06);for(let a=0;a<8;a+=1){const l=a/8*Math.PI*2;r(Math.cos(l)*.12,1.05,Math.sin(l)*.12,.8,.4,.03),i.push(s,s+1+(a+1)%8,s+1+a)}const o=new ft;return o.setAttribute("position",new ze(n,3)),o.setAttribute("color",new ze(e,3)),o.setAttribute("uv",new ze(t,2)),o.setIndex(i),o.computeVertexNormals(),o}class SR{constructor(e){this.hud=e,this.waiting=[],this.left=0,this.clock=0}clear(){this.waiting.length=0,this.left=0}say(e,t=5,i=9){this.waiting.some(r=>r.text===e)||this.waiting.push({text:e,seconds:t,stale:this.clock+i})}now(e,t=5){this.waiting.length=0,this.left=t,this.hud.say(e,t)}update(e){if(this.clock+=e,this.left-=e,!(this.left>.4))for(;this.waiting.length>0;){const t=this.waiting.splice(0,1)[0];if(!(t.stale<this.clock)){this.left=t.seconds+.4,this.hud.say(t.text,t.seconds);return}}}}const wR={bloom:{touch:"Bloom",pad:"the right trigger",keys:"left click or F"},plant:{touch:"Plant",pad:"A",keys:"Space"},shelter:{touch:"Shelter",pad:"X",keys:"E"},gaze:{touch:"Gaze",pad:"the left trigger",keys:"right click or G"}};function Co(n,e){const t=wR[e];return n.device==="touch"?t.touch:n.device==="gamepad"?t.pad:t.keys}function So(n,e){return n.device==="keyboard"&&e==="bloom"?"F":n.device==="gamepad"&&e==="bloom"?"RT":Co(n,e)}function ER(n,e){if(n.progress>.955)return"Rest. The day is done";if(n.snailWants&&n.snailInReach)return`Hold ${So(e,"shelter")} to shelter the snail`;if(n.time<75){if(n.crept<1.6)return"Creep along the stone";if(n.dew<4&&n.progress<.14)return"Drink the dew";if(n.drips===0)return"Grow to the nearest drip";if(n.buds<5)return`Hold ${So(e,"bloom")} to set buds`}return n.fireflies&&!n.firefliesMet?"Go up to the fireflies":n.rain>.2&&!n.flowersMet?`Hold ${So(e,"bloom")}: flowers open in rain`:n.snailWants&&n.snailNear?"Find the tired snail":n.carried>0&&!n.plantsMet?n.canPlant?`Press ${So(e,"plant")} to plant a seed`:"Find room to plant a seed":n.seedNear&&!n.plantsMet?"Pick up the seed":n.dripsLeft>0&&!n.dripsMet?"Grow to the next drip":n.carried>0&&n.canPlant&&n.progress<.8?`Press ${So(e,"plant")} to plant a seed`:n.canLight?"Light the last buds":n.flowersMet?n.snailLeads?"Follow the snail":n.dripsLeft>0?"Grow to the next drip":"Green the wall until dusk":`Hold ${So(e,"bloom")} to set buds`}function TR(){ct.fog_pars_vertex=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogAt;
#endif`,ct.fog_vertex=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogAt = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz + cameraPosition;
#endif`,ct.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  uniform float fogDensity;
  varying float vFogDepth;
  varying vec3 vFogAt;
#endif`,ct.fog_fragment=`
#ifdef USE_FOG
  float seen = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  float mist = max(0.0, fogDensity - 0.0044) * 1.8;
  seen *= exp(-mist * max(0.0, vFogDepth - 8.0) * exp(-max(vFogAt.y + 1.0, 0.0) * 0.17));
  vec3 air = fogColor;
  #if defined(STANDARD) && NUM_DIR_LIGHTS > 0
    float toward = max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.0);
    air += directionalLights[0].color * pow(toward, 5.0) * 0.06;
  #endif
  gl_FragColor.rgb = mix(air, gl_FragColor.rgb, seen);
#endif`}const $n=208,Ji=86,wo=Ut*2/$n,Eo=ti/Ji,__=.35;function x_(n,e,t,i){const r=(1/t).toFixed(4),s=i.toFixed(4);n.onBeforeCompile=o=>{o.uniforms.uTime=e.uTime,o.uniforms.uWind=e.uWind,o.uniforms.uPulse=e.uPulse,o.uniforms.uPulseColor=e.uPulseColor,o.vertexShader=`uniform float uTime;
uniform float uWind;
attribute float aBorn;
${b0}
${o.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float age = clamp((uTime - aBorn) * ${r}, 0.0, 1.0);
  transformed *= 1.0 - pow(1.0 - age, 3.0);
  float nodding = sin(uTime * 1.6 + instanceMatrix[3].x * 1.3 + instanceMatrix[3].y * 0.9) * (0.4 + uWind) * ${s} * position.y;
  transformed.x += nodding;
  vec3 lit = pulseLight(instanceMatrix[3].xyz);
  transformed *= 1.0 + min(0.3, (lit.r + lit.g + lit.b) * 0.07);
  vColor.rgb *= 1.0 + lit * 1.5;`)},n.customProgramCacheKey=()=>`growing ${r} ${s}`}const Ro=8,Ja=2,AR=Math.ceil($n/Ro)*Math.ceil(Ji/Ja);class y_{constructor(e,t,i,r,s){this.most=r,this.blocks=[];const o=new ye(16777215),a=new R;for(let l=0;l<Ja;l+=1)for(let u=0;u<Ro;u+=1){const c=t.clone(),f=new la(new Float32Array(r),1);c.setAttribute("aBorn",f);const h=new pn(c,i,r);h.setColorAt(0,o),h.count=0,h.castShadow=s,h.receiveShadow=!0;const d=new Ir;for(let g=0;g<=4;g+=1)for(let x=0;x<=6;x+=1)d.expandByPoint(T0((u+g/4)/Ro*Ut*2-Ut,(l+x/6)/Ja*ti,a,0));h.boundingSphere=d.getBoundingSphere(new _s),h.boundingSphere.radius+=1.2,e.add(h),this.blocks.push({mesh:h,born:f,count:0})}}clear(){for(const e of this.blocks)e.count=0,e.mesh.count=0}add(e,t,i,r,s){const o=tt(Math.floor((e+Ut)/(Ut*2)*Ro),0,Ro-1),a=tt(Math.floor(t/ti*Ja),0,Ja-1),l=this.blocks[a*Ro+o];if(l.count>=this.most)return;const{mesh:u}=l,c=l.count;u.setMatrixAt(c,i),u.setColorAt(c,r),l.born.setX(c,s),u.instanceMatrix.addUpdateRange(c*16,16),l.born.addUpdateRange(c,1),u.instanceMatrix.needsUpdate=!0,l.born.needsUpdate=!0,u.instanceColor&&(u.instanceColor.addUpdateRange(c*3,3),u.instanceColor.needsUpdate=!0),l.count=c+1,u.count=l.count}}class bR{constructor(e,t,i,r){this.kit=e,this.uniforms=r,this.grown=0,this.cover=new Float32Array($n*Ji),this.wet=new Float32Array($n*Ji),this.silver=new Float32Array($n*Ji),this.data=new Uint8Array($n*Ji*4),this.dirty=!0,this.sinceUpload=0,this.edge=[],this.frame=Ri(),this.matrix=new gt,this.turn=new Un,this.size=new R,this.tint=new ye,this.texture=new Ch(this.data,$n,Ji,wi),this.texture.magFilter=vn,this.texture.minFilter=vn,this.reachable=Math.round($n*((Gl-cs)/ti)*Ji);const s=new ht({map:i.map,bumpMap:i.relief,bumpScale:.4,vertexColors:!0,side:kt,roughness:.82,envMapIntensity:.7});x_(s,r,4,.12),this.tufts=new y_(t,CR(),s,AR,!1);const o=new ht({map:i.map,bumpMap:i.relief,bumpScale:5,roughness:.92,envMapIntensity:.6});x_(o,r,9,0),this.cushions=new y_(t,R0(),o,170,!0)}clear(){this.cover.fill(0),this.wet.fill(0),this.silver.fill(0),this.edge.length=0,this.grown=0,this.tufts.clear(),this.cushions.clear(),this.dirty=!0}index(e,t){const i=Math.floor((e+Ut)/wo),r=Math.floor(t/Eo);return i<0||r<0||i>=$n||r>=Ji?-1:r*$n+i}coverAt(e,t){const i=this.index(e,t);return i<0?0:this.cover[i]}within(e,t,i,r){const s=Math.max(0,Math.floor((e-i+Ut)/wo)),o=Math.min($n-1,Math.floor((e+i+Ut)/wo)),a=Math.max(0,Math.floor((t-i)/Eo)),l=Math.min(Ji-1,Math.floor((t+i)/Eo));for(let u=a;u<=l;u+=1)for(let c=s;c<=o;c+=1){const f=(c+.5)*wo-Ut,h=(u+.5)*Eo,d=.72+at(f*1.9+31,h*1.9)*.56,g=1-Math.hypot(f-e,h-t)/(i*d);g>0&&r(u*$n+c,g,f,h)}}spread(e,t,i,r){let s=0;return this.within(e,t,i,(o,a,l,u)=>{const c=this.cover[o];if(c>=1)return;const f=Math.min(1,c+r*Qe(0,.55,a));this.cover[o]=f,this.dirty=!0,c<__&&f>=__&&(s+=1,this.grown+=1,this.edge.push(o),this.plant(l,u))}),s}creep(e){let t=0;for(let i=0;i<e&&this.edge.length>0;i+=1){const r=Math.floor(Math.random()*this.edge.length),s=this.edge[r],o=s%$n,a=Math.floor(s/$n),l=(o+.5+(Math.random()-.5)*3)*wo-Ut,u=(a+.5+(Math.random()-.5)*3)*Eo;if(u<cs||u>Gl)continue;const c=this.spread(l,u,.42,.5);t+=c,c===0&&Math.random()<.3&&(this.edge[r]=this.edge[this.edge.length-1],this.edge.pop())}return t}moisten(e,t,i,r){this.within(e,t,i,(s,o)=>{this.wet[s]=Math.max(this.wet[s],r*Qe(0,.9,o))}),this.dirty=!0}trail(e,t){const i=this.index(e,t);i>=0&&(this.silver[i]=1,this.dirty=!0)}get thick(){return this.kit.quality==="high"?1:this.kit.quality==="medium"?.7:.42}plant(e,t){const i=this.uniforms.uTime.value,r=this.frame,s=at(e*.5+12,t*.5+40);if(Math.random()<this.thick){const o=e+(Math.random()-.5)*wo*1.5,a=t+(Math.random()-.5)*Eo*1.5;pi(o,a,r,!1,-.02),Pr(r,Math.random()*Math.PI*2,this.turn);const l=pt(.22,.38,s)*(.75+Math.random()*.5)*(this.thick<.6?1.25:1);this.matrix.compose(r.position,this.turn,this.size.set(l,l*(.8+Math.random()*.5),l)),this.tint.setHSL(.2+at(e*.7,t*.7+9)*.075+Math.random()*.012,.62,.36+s*.14+Math.random()*.06),this.tufts.add(e,t,this.matrix,this.tint,i+Math.random()*1.2)}if(Math.random()<(.05+s*.11)*this.thick){pi(e,t,r,!1,-.12),Pr(r,Math.random()*Math.PI*2,this.turn);const o=pt(.24,.66,s*s)*(.7+Math.random()*.7);this.matrix.compose(r.position,this.turn,this.size.set(o,o*(.46+Math.random()*.24),o*(.85+Math.random()*.45))),this.cushions.add(e,t,this.matrix,this.tint.setHSL(.205+Math.random()*.06,.58,.24+Math.random()*.12),i)}}update(e){if(this.sinceUpload+=e,this.sinceUpload<.1)return;const t=this.sinceUpload;if(this.sinceUpload=0,!!this.dirty){for(let i=0;i<this.cover.length;i+=1){this.silver[i]=Math.max(0,this.silver[i]-t/45),this.wet[i]=Math.max(0,this.wet[i]-t/60);const r=i*4;this.data[r]=this.cover[i]*255,this.data[r+1]=this.wet[i]*255,this.data[r+2]=this.silver[i]*255,this.data[r+3]=255}this.texture.needsUpdate=!0}}get share(){return tt(this.grown/this.reachable,0,1)}}function CR(){const n=[],e=[],t=[],i=[],r=[];for(let a=0;a<11;a+=1){const l=a/11*Math.PI*2+a%2*.3,u=a===0?.1:.3+a*7%5*.13,c=Math.cos(l),f=Math.sin(l),h=.075,d=n.length/3,g=(x,v,p,m,_)=>{n.push(c*x-f*p,v,f*x+c*p);const M=new R(c*.45,1,f*.45).normalize();e.push(M.x,M.y,M.z),t.push(m*.92,m,m*.62),i.push(.5+p,_)};g(.02,0,0,.3,0),g(u*.42,.52,-h,.8,.55),g(u*.42,.52,h,.8,.55),g(u*1.1,1-u*.45,0,1.3,1),r.push(d,d+2,d+1,d+1,d+2,d+3)}const o=new ft;return o.setAttribute("position",new ze(n,3)),o.setAttribute("normal",new ze(e,3)),o.setAttribute("color",new ze(t,3)),o.setAttribute("uv",new ze(i,2)),o.setIndex(r),o}function R0(){const n=new Wt(1,13,6,0,Math.PI*2,0,Math.PI*.56),e=n.attributes.position;for(let i=0;i<e.count;i+=1){const r=e.getX(i),s=e.getY(i),o=e.getZ(i),a=.86+at(r*2.1+5,o*2.1+5+s)*.28;e.setXYZ(i,r*a,s*a,o*a)}const t=n.attributes.uv;for(let i=0;i<t.count;i+=1){const r=e.getX(i),s=e.getZ(i),o=Math.hypot(r,s)||1,a=Math.atan2(o,e.getY(i))*.42;t.setXY(i,.5+r/o*a,.5+s/o*a)}return n.computeVertexNormals(),n}const Kf={drip:"#d9f3f7",snail:"#ffe2ad",seed:"#fff8e6",firefly:"#dcff8a"},Hr=new R;function RR(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function PR(n,e,t,i){n.beginPath(),n.moveTo(e,t-i*1.5),n.bezierCurveTo(e+i*.5,t-i*.6,e+i,t-i*.1,e+i,t+i*.3),n.arc(e,t+i*.3,i,0,Math.PI),n.bezierCurveTo(e-i,t-i*.1,e-i*.5,t-i*.6,e,t-i*1.5),n.closePath()}function LR(n,e,t,i){n.beginPath();for(let r=0;r<Math.PI*4.4;r+=.25){const s=i*.95*(1-r/(Math.PI*5)),o=e+Math.cos(-r+1.4)*s,a=t-i*.2+Math.sin(-r+1.4)*s;r===0?n.moveTo(o,a):n.lineTo(o,a)}n.moveTo(e-i*1.2,t+i*.82),n.lineTo(e+i*1.1,t+i*.82),n.quadraticCurveTo(e+i*1.55,t+i*.7,e+i*1.5,t-i*.15)}function IR(n,e,t,i){n.beginPath();for(let r=-3;r<=3;r+=1){const s=-Math.PI/2+r*.42;n.moveTo(e,t+i*.35),n.lineTo(e+Math.cos(s)*i*1.25,t+i*.35+Math.sin(s)*i*1.35)}n.moveTo(e,t+i*.35),n.lineTo(e,t+i*1.35)}function NR(n,e,t,i){n.beginPath();for(let r=0;r<8;r+=1){const s=r/8*Math.PI*2;n.moveTo(e+Math.cos(s)*i*.85,t+Math.sin(s)*i*.85),n.lineTo(e+Math.cos(s)*i*1.35,t+Math.sin(s)*i*1.35)}n.moveTo(e+i*.38,t),n.arc(e,t,i*.38,0,Math.PI*2)}function DR(n,e,t,i,r,s,o){const a=n.getContext("2d");if(!a)return;a.clearRect(0,0,n.width,n.height);const{free:l}=e,u=e.shape==="wide"?35:32,c=l.left+u,f=l.right-u,h=l.top+u,d=l.bottom-u;if(f-c<40||d-h<40)return;const g=e.shape==="wide"?9:8;a.lineCap="round",a.lineJoin="round";const x=[];for(const v of i){if(v.strength<=.02)continue;Hr.copy(v.at).project(t);const p=Hr.z>1;let m=(Hr.x*.5+.5)*e.width*(p?-1:1)+(p?e.width:0),_=(-Hr.y*.5+.5)*e.height-g*4.4;p&&(_=d);const M=!p&&m>c&&m<f&&_>h&&_<d,T=m,w=_;m=tt(m,c,f),_=tt(_,h,d);for(const S of x)Math.hypot(S.x-m,S.y-_)<g*4.5&&(_=_+g*4.5>d?S.y-g*4.5:S.y+g*4.5);_=tt(_,h,d),x.push({x:m,y:_});const y=o?0:Math.sin(s*2.4)*2;if(a.save(),a.globalAlpha=tt(v.strength,0,1),a.beginPath(),a.arc(m,_+y,g*1.95,0,Math.PI*2),a.fillStyle="rgba(16, 24, 14, 0.55)",a.fill(),v.kind==="drip"?(PR(a,m,_+y+1,g*.72),a.fillStyle=Kf.drip,a.fill()):(v.kind==="snail"?LR(a,m-1,_+y,g*.78):v.kind==="seed"?IR(a,m,_+y,g*.9):NR(a,m,_+y,g*.95),a.strokeStyle=Kf[v.kind],a.lineWidth=v.kind==="seed"?1.4:1.8,a.stroke()),!M){const S=Math.atan2(w-_,T-m),P=g*2.6;a.beginPath(),a.moveTo(m+Math.cos(S-.28)*P,_+y+Math.sin(S-.28)*P),a.lineTo(m+Math.cos(S)*(P+6),_+y+Math.sin(S)*(P+6)),a.lineTo(m+Math.cos(S+.28)*P,_+y+Math.sin(S+.28)*P),a.strokeStyle=Kf[v.kind],a.lineWidth=2.4,a.stroke()}a.restore()}if(r&&r.part>0&&(Hr.copy(r.at).project(t),Hr.z<1)){const v=tt((Hr.x*.5+.5)*e.width,c+6,f-6),p=tt((-Hr.y*.5+.5)*e.height,h+6,d-6);a.lineWidth=5,a.strokeStyle="rgba(16, 24, 14, 0.5)",a.beginPath(),a.arc(v,p,30,0,Math.PI*2),a.stroke(),a.strokeStyle="#cbe86b",a.beginPath(),a.arc(v,p,30,-Math.PI/2,-Math.PI/2+Math.PI*2*tt(r.part,0,1)),a.stroke()}}const dr=new R,Vr=new R,Zf=new R,Wr=new R;class P0{constructor(){this.position=[],this.color=[],this.uv=[],this.hub=[],this.when=[],this.index=[]}put(e,t,i,r,s,o,a){return this.position.push(e.x,e.y,e.z),this.hub.push(t.x,t.y,t.z),this.color.push(r.r*s,r.g*s,r.b*s),this.uv.push(o,a),this.when.push(i),this.when.length-1}stem(e,t,i,r,s,o){const l=e.length-1;for(let u=0;u<=l;u+=1){const c=u/l;Zf.copy(e[Math.min(l,u+1)]).sub(e[Math.max(0,u-1)]).normalize(),dr.set(.31,.17,.94).cross(Zf).normalize(),Vr.crossVectors(Zf,dr);const f=t+(i-t)*c;for(let h=0;h<5;h+=1){const d=h/5*Math.PI*2;Wr.copy(e[u]).addScaledVector(dr,Math.cos(d)*f).addScaledVector(Vr,Math.sin(d)*f);const g=this.put(Wr,e[u],r+(s-r)*c,o,.6+.4*c,h/5,c*2);if(u<l){const x=g-h+(h+1)%5;this.index.push(g,x,g+5,x,x+5,g+5)}}}}leaf(e,t,i,r,s,o,a,l){Vr.crossVectors(i,t).normalize();const u=(f,h,d)=>(Wr.copy(e).addScaledVector(t,r*f).addScaledVector(i,h*s).addScaledVector(Vr,d*o),this.put(Wr,e,a,l,.62+f*.45,.5+h*.2,f*.5)),c=[u(0,0,0),u(.32,-1,.02),u(.32,1,.02),u(.7,-.72,.42),u(.7,.72,.42),u(1,0,1)];this.index.push(c[0],c[2],c[1],c[1],c[2],c[3],c[2],c[4],c[3],c[3],c[4],c[5])}round(e,t,i,r,s,o,a,l,u,c){dr.set(.2,.9,.13).cross(i).normalize(),Vr.crossVectors(i,dr);const f=this.put(t,e,l,u,1,.5,.5),h=s*4;for(let d=0;d<h;d+=1){const g=d/h*Math.PI*2,x=r*(1-o*(.5+.5*Math.cos(g*s)));Wr.copy(t).addScaledVector(dr,Math.cos(g)*x).addScaledVector(Vr,Math.sin(g)*x).addScaledVector(i,a*x);const v=this.put(Wr,e,l,c,.86+.18*(x/r),.5+Math.cos(g)*.3,.5+Math.sin(g)*.3);this.index.push(f,v,f+1+(d+1)%h)}}bell(e,t,i,r,s,o,a){dr.set(.31,.17,.94).cross(t).normalize(),Vr.crossVectors(t,dr);const l=[[0,.12],[.12,.62],[.4,.86],[.75,.94],[1,1.35]],u=15,c=new ye;l.forEach(([f,h],d)=>{for(let g=0;g<=u;g+=1){const x=g/u*Math.PI*2,v=d===l.length-1?Math.cos(x*5)*.2:0;Wr.copy(e).addScaledVector(t,r*(f+v*.7)).addScaledVector(dr,Math.cos(x)*i*h).addScaledVector(Vr,Math.sin(x)*i*h),c.copy(o).lerp(a,f*f);const p=this.put(Wr,e,s,c,.85+f*.2,g/u,f);d<l.length-1&&g<u&&this.index.push(p,p+1,p+u+1,p+1,p+u+2,p+u+1)}})}build(){const e=new ft;return e.setAttribute("position",new ze(this.position,3)),e.setAttribute("color",new ze(this.color,3)),e.setAttribute("uv",new ze(this.uv,2)),e.setAttribute("aHub",new ze(this.hub,3)),e.setAttribute("aWhen",new ze(this.when,1)),e.setIndex(this.index),e.computeVertexNormals(),e}}const wc=14,UR=2.1,eM=2.7,FR=64,OR=["fern","toadflax","harebell"];class kR{constructor(e,t,i,r,s){this.moss=i,this.uniforms=r,this.list=[],this.beds=new Map,this.frame=Ri(),this.matrix=new gt,this.basis=new gt,this.turn=new Un,this.spin=new Un,this.size=new R,this.x=new R,this.y=new R,this.z=new R,this.tint=new ye,this.dampIn=0;const o=sr(808);for(const a of OR){const l=a==="fern"?WR(o):a==="toadflax"?XR(o):YR(o),u=new la(new Float32Array(wc),1).setUsage(Bs);l.setAttribute("aGrow",u);const c=new ht({map:s.map,bumpMap:s.relief,bumpScale:.8,vertexColors:!0,side:kt,roughness:.62,envMapIntensity:1.1}),f=new U1({side:kt});this.unfold(c,!0),this.unfold(f,!1);const h=new pn(l,c,wc);h.setColorAt(0,this.tint.set(16777215)),h.customDepthMaterial=f,h.count=0,h.frustumCulled=!1,h.castShadow=e.quality!=="low",h.receiveShadow=!0,t.add(h),this.beds.set(a,{mesh:h,grow:u,count:0})}}unfold(e,t){e.onBeforeCompile=i=>{i.uniforms.uTime=this.uniforms.uTime,i.uniforms.uWind=this.uniforms.uWind,i.uniforms.uPulse=this.uniforms.uPulse,i.uniforms.uPulseColor=this.uniforms.uPulseColor,i.vertexShader=`uniform float uTime;
uniform float uWind;
attribute vec3 aHub;
attribute float aWhen;
attribute float aGrow;
${b0}
${i.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float opened = clamp((aGrow * 1.22 - aWhen) / 0.22, 0.0, 1.0);
  opened = 1.0 - pow(1.0 - opened, 3.0);
  transformed = mix(aHub, transformed, opened) * (0.4 + 0.6 * aGrow);
  float far = length(aHub);
  float gust = sin(uTime * 1.2 + instanceMatrix[3].x * 0.4 + far) + 0.5 * sin(uTime * 2.6 + far * 1.7);
  transformed.x += gust * (0.35 + uWind) * 0.028 * far * far;
  ${t?"vColor.rgb *= 1.0 + pulseLight(instanceMatrix[3].xyz + transformed) * 1.3;":""}`),t&&(i.fragmentShader=A0(i.fragmentShader,.75))},e.customProgramCacheKey=()=>t?"unfold lit":"unfold depth"}clear(){this.list.length=0;for(const e of this.beds.values())e.count=0,e.mesh.count=0}get grown(){return this.list.filter(e=>e.growth>=1).length}roomAt(e,t){return this.list.every(i=>Math.hypot(i.u-e,i.v-t)>UR)}nearestGrown(e,t,i){let r=null,s=i;for(const o of this.list){const a=Math.hypot(o.u-e,o.v-t);o.growth>=1&&a<s&&(s=a,r=o)}return r}set(e,t,i,r=0){if(this.list.length>=wc)return null;const s=t>Bl-.7?"harebell":i?"fern":"toadflax",o=this.beds.get(s);if(!o)return null;const a=pi(e,t,this.frame,!0,s==="toadflax"?.18:.02);this.y.copy(a.up),s==="fern"&&this.y.multiplyScalar(.62).addScaledVector(a.normal,.8),s==="harebell"&&this.y.set(0,1,0),this.y.normalize(),this.x.copy(a.along).addScaledVector(this.y,-a.along.dot(this.y)).normalize(),this.z.crossVectors(this.x,this.y),this.basis.makeBasis(this.x,this.y,this.z),this.turn.setFromRotationMatrix(this.basis);const l=s==="toadflax"?(Math.random()-.5)*.3:Math.random()*6.28;this.spin.setFromAxisAngle(s==="toadflax"?this.size.set(0,0,1):this.size.set(0,1,0),l);const u=.88+Math.random()*.3;this.matrix.compose(a.position,this.turn.multiply(this.spin),this.size.set(u,u,u)),o.mesh.setMatrixAt(o.count,this.matrix),o.mesh.setColorAt(o.count,this.tint.setHSL(.16+Math.random()*.1,.08,.94)),o.mesh.instanceMatrix.needsUpdate=!0,o.mesh.instanceColor&&(o.mesh.instanceColor.needsUpdate=!0);const c=a.position.clone().addScaledVector(a.normal,.8);s==="toadflax"?c.y-=.7:c.y+=.7;const f={kind:s,u:e,v:t,at:c,growth:r,seedIn:24,slot:o.count};return this.list.push(f),o.grow.setX(o.count,r),o.grow.needsUpdate=!0,o.count+=1,o.mesh.count=o.count,f}update(e,t,i,r){this.dampIn-=e;const s=this.dampIn<=0;s&&(this.dampIn=1.5);for(const o of this.list){if(o.growth<1){o.growth=tt(o.growth+e/FR*t(o),0,1);const a=this.beds.get(o.kind);a&&(a.grow.setX(o.slot,o.growth),a.grow.needsUpdate=!0),o.growth>=1&&i(o);continue}s&&this.moss.moisten(o.u,o.v,eM,.8),o.seedIn>0&&(o.seedIn-=e,o.seedIn<=0&&r(o))}}}const qp=new ye(6265396),M_=new ye(4158512),tM=new ye(11063122),zR=new ye(9062980),BR=new ye(13215487).multiplyScalar(1.7),GR=new ye(16768860).multiplyScalar(1.4),HR=new ye(8226036).multiplyScalar(1.5),VR=new ye(12831487).multiplyScalar(1.5);function WR(n){const e=new P0,t=new R,i=new R,r=new ye,s=10;for(let o=0;o<s;o+=1){const a=o/s*Math.PI*2+n()*.4,l=1.75+n()*.85,u=n()*.16,c=.72+n()*.3,f=[],h=22;for(let d=0;d<=h;d+=1){const g=d/h,x=Math.pow(g,.9)*l*c;f.push(new R(Math.cos(a)*x,Math.sin(g*2.15)*l*.62,Math.sin(a)*x))}e.stem(f,.026,.008,u,u+.6,M_);for(let d=2;d<h;d+=1){const g=d/h,x=Math.sin(Math.min(1,g*.98+.12)*Math.PI)*.6+.04;t.copy(f[d+1]).sub(f[d-1]).normalize(),r.copy(M_).lerp(tM,g*.7+n()*.15);for(const v of[-1,1])i.set(-Math.sin(a)*v,-.16,Math.cos(a)*v).addScaledVector(t,.42).normalize(),e.leaf(f[d],i,t,x,.055+x*.05,-.1*v,u+g*.6+.12,r)}}return e.build()}function XR(n){const e=new P0,t=new R,i=new R,r=new ye;for(let s=0;s<10;s+=1){const o=((s+.5)/10-.5)*3.3+(n()-.5)*.3,a=1.1+n()*1.3*Math.max(.35,Math.cos(o)),l=n()*6,u=[],c=12;for(let h=0;h<=c;h+=1){const d=h/c;u.push(new R(Math.sin(o)*d*a*.95+Math.sin(d*7+l)*.09*d,.22*Math.sin(d*3.1)-Math.cos(o*.8)*d*d*a,.08+Math.sin(d*2.7)*.42))}const f=n()*.15;e.stem(u,.024,.01,f,f+.6,zR);for(let h=1;h<=c;h+=1){const d=h/c;for(const g of[-1,1])i.set(u[h].x+g*(.13+n()*.09),u[h].y+(n()-.3)*.16,u[h].z+.07+n()*.07),t.set(g*.25+(n()-.5)*.4,.35+n()*.4,1).normalize(),r.copy(qp).lerp(tM,n()*.6),e.round(u[h],i,t,(.16+n()*.06)*(1.1-d*.45),5,.24,.12,f+d*.58+.1,r,r);h>3&&n()<.55&&(i.set(u[h].x+(n()-.5)*.16,u[h].y+.16+n()*.1,u[h].z+.2),t.set((n()-.5)*.5,.25,1).normalize(),e.round(u[h],i,t,.115,5,.42,.1,.8+n()*.18,GR,BR))}}return e.build()}function YR(n){const e=new P0,t=new R,i=new R,r=new R;for(let s=0;s<16;s+=1){const o=n()*6.28;r.set(Math.cos(o)*.12,0,Math.sin(o)*.12),t.set(Math.cos(o)*.7,.9,Math.sin(o)*.7).normalize(),i.set(-Math.sin(o),0,Math.cos(o)),e.leaf(r,t,i,.55+n()*.6,.035,-.3,.05+n()*.2,qp)}for(let s=0;s<10;s+=1){const o=s/10*6.28+n()*.5,a=1.4+n()*1.15,l=.35+n()*.5,u=[],c=14;for(let d=0;d<=c;d+=1){const g=d/c,x=Math.max(0,g-.72)*1.7;u.push(new R(Math.cos(o)*(l*g*g+x*.5),a*(g-x*x*.75),Math.sin(o)*(l*g*g+x*.5)))}const f=n()*.2;e.stem(u,.018,.009,f,f+.6,qp);const h=1+Math.floor(n()*3);for(let d=0;d<h;d+=1){const g=c-d*2;t.set(Math.cos(o)*.4+(n()-.5)*.5,-1,Math.sin(o)*.4+(n()-.5)*.5).normalize(),e.bell(u[g],t,.12,.29-d*.03,.8+n()*.18,HR,VR)}}return e.build()}const S_=20;class qR{constructor(e,t){this.list=[],this.frame=Ri(),this.matrix=new gt,this.turn=new Un,this.tilt=new Wi,this.size=new R,this.want=new R;const i=new ht({vertexColors:!0,side:kt,roughness:.6,bumpMap:t.relief,bumpScale:.1,emissive:16774102,emissiveIntensity:.32});this.mesh=new pn($R(),i,S_),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,e.add(this.mesh)}clear(){this.list.length=0,this.mesh.count=0}get carried(){return this.list.filter(e=>e.state==="carried").length}get loose(){return this.list.filter(e=>e.state==="resting"||e.state==="coming").length}send(e,t,i,r){if(this.list.length>=S_)return;const s=tt(e,-di+.5,di-.5),o=tt(t,cs+.6,17.6),a=pi(s,o,this.frame,!0,.62);this.list.push({state:"coming",u:s,v:o,at:i.clone(),from:i.clone(),to:a.position.clone(),age:0,lasts:r,phase:Math.random()*6})}nearest(e,t,i){let r=null;for(const s of this.list){if(s.state!=="resting")continue;const o=Math.hypot(s.u-e,s.v-t);o<i&&(!r||o<r.away)&&(r={at:s.at,away:o})}return r}gather(e,t,i,r){for(const s of this.list)s.state==="resting"&&Math.hypot(s.u-e,s.v-t)<i&&(s.state="carried",r(s.at))}sow(e){const t=this.list.find(i=>i.state==="carried");return t?(t.state="sown",t.from.copy(t.at),t.to.copy(e),t.age=0,t.lasts=.7,!0):!1}update(e,t,i){let r=0;for(let o=this.list.length-1;o>=0;o-=1)this.list[o].state==="sown"&&this.list[o].age>=this.list[o].lasts&&this.list.splice(o,1);const s=Math.max(1,this.carried);this.list.forEach((o,a)=>{let l=.85,u=Math.sin(t*1.1+o.phase)*.18;if(o.state==="coming"){o.age+=e;const c=Qe(0,1,o.age/o.lasts);o.at.lerpVectors(o.from,o.to,c);const f=Math.sin(c*Math.PI);o.at.x+=(at(t*.5,o.phase)-.5)*2.6*f,o.at.y+=(at(o.phase,t*.5)-.3)*2.2*f,o.at.z+=f*1.6,u+=f*.4,o.age>=o.lasts&&(o.state="resting")}else if(o.state==="resting")o.at.copy(o.to),o.at.y+=Math.sin(t*1.4+o.phase)*.07,l=1.05;else if(o.state==="carried"){const c=t*.6+r/s*Math.PI*2;r+=1,this.want.copy(i.position).addScaledVector(i.normal,1+Math.sin(t*1.3+o.phase)*.12).addScaledVector(i.along,Math.cos(c)*.95).addScaledVector(i.up,Math.sin(c)*.55+.75),o.at.lerp(this.want,Lt(4.5,e)),l=.62}else{o.age+=e;const c=Math.min(1,o.age/o.lasts);o.at.lerpVectors(o.from,o.to,c*c),l=pt(.62,.05,c*c)}this.tilt.set(u*.6+.25,o.phase+t*.2,u),this.matrix.compose(o.at,this.turn.setFromEuler(this.tilt),this.size.setScalar(l)),this.mesh.setMatrixAt(a,this.matrix)}),this.mesh.count=this.list.length,this.mesh.instanceMatrix.needsUpdate=!0}}function $R(){const n=(r,s)=>{const o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length/3;a+=1)s.toArray(o,a*3);return r.setAttribute("color",new bt(o,3)),r},e=new ye(16776176),t=new ye(10119736),i=[n(new Wt(.05,8,6).scale(1,2.2,1).translate(0,-.34,0),t),n(new bi(.008,.008,.36,4).translate(0,-.14,0),e)];for(let r=0;r<34;r+=1){const s=r*2.399,o=.15+r/34*1.15,a=new js(.013,.42).translate(0,.21,0);a.rotateY(s*1.7).rotateX(o).rotateY(s),a.translate(0,.04,0),i.push(n(a,e));const l=new v0(.02,0).translate(0,.42,0).rotateX(o).rotateY(s).translate(0,.04,0),u=[];for(let c=0;c<l.attributes.position.count;c+=1)u.push(c);l.setIndex(u),i.push(n(l,e))}return Fs(i)}const Jf=.62,w_=17;class KR{constructor(e,t,i,r,s){this.moss=r,this.u=6,this.v=3,this.mood="wandering",this.naps=0,this.settled=0,this.position=new R,this.heading=0,this.goalU=2,this.goalV=5,this.timer=0,this.walked=0,this.tucked=0,this.pace=0,this.frame=Ri(),this.turn=new Un,this.group=new _n,this.shell=new _n,this.horns=[],this.nest=new _n,this.blankets=[],this.shadow=s.patch();const o=new ht({map:i.map,bumpMap:t.relief,bumpScale:.9,color:12888972,roughness:.32,envMapIntensity:1.4}),a=new Wt(1,28,16),l=a.attributes.position;for(let x=0;x<l.count;x+=1){const v=l.getX(x),p=l.getY(x),m=l.getZ(x),_=Qe(.35,1,v),M=Qe(0,-1,v),T=.27*(1-M*.62)*(1-_*.22);l.setXYZ(x,v*.95,(p>0?p*pt(.27,.06,M):p*.05)+_*.2*(p>-.3?1:.4)+.05,m*T*(p<0?1.15:1))}a.computeVertexNormals();const u=a.attributes.uv;for(let x=0;x<u.count;x+=1)u.setXY(x,l.getX(x)*.7,l.getZ(x)*.9+l.getY(x)*.5);this.rest=Float32Array.from(l.array),this.body=new ot(a,o),this.body.castShadow=!0,this.body.receiveShadow=!0,this.group.add(this.body);const c=new ot(ZR(),new ht({vertexColors:!0,map:i.map,bumpMap:i.relief,bumpScale:.7,roughness:.3,envMapIntensity:1.5,side:kt}));c.castShadow=!0,c.receiveShadow=!0,this.shell.add(c),this.shell.scale.setScalar(1.3),this.shell.position.set(-.14,.56,0),this.group.add(this.shell);const f=new ht({color:1840914,roughness:.15,bumpMap:i.relief,bumpScale:.1}),h=(x,v,p,m)=>{const _=new _n,M=new ot(new bi(.018,.034,p,8).translate(0,p/2,0),o);M.castShadow=!0,_.add(M);const T=new ot(new Wt(m?.044:.024,12,8),m?f:o);T.position.y=p,_.add(T),_.position.set(x,.33,v),this.group.add(_),this.horns.push(_)};h(.8,.09,.4,!0),h(.8,-.09,.4,!0),h(.92,.07,.16,!1),h(.92,-.07,.16,!1),this.group.scale.setScalar(1.15),e.add(this.group);const d=new ht({map:t.map,bumpMap:t.relief,bumpScale:3.4,color:10468933,roughness:.88}),g=R0();for(let x=0;x<11;x+=1){const v=x/11*Math.PI*2,p=new ot(g,d);p.position.set(Math.cos(v)*1.4,0,Math.sin(v)*1.16),p.rotation.set(Math.sin(v)*-.5,v,Math.cos(v)*.5),p.castShadow=!0,p.receiveShadow=!0,this.nest.add(p),this.blankets.push(p)}e.add(this.nest)}clear(){this.u=1.6,this.v=1.9,this.goalU=5.2,this.goalV=4.6,this.mood="wandering",this.naps=0,this.settled=0,this.timer=110,this.tucked=0,this.heading=.6}shelter(e){return this.mood==="asleep"||(this.mood="settling",this.settled=Math.min(1,this.settled+e/2.2),this.settled<1)?!1:(this.mood="asleep",this.naps+=1,this.timer=w_,!0)}release(){this.mood==="settling"&&(this.mood="tired")}update(e,t,i,r,s,o,a){let l=null,u=0;if(this.mood==="wandering")this.timer-=e,u=Jf,Math.hypot(this.goalU-this.u,this.goalV-this.v)<.5&&(u=0,this.timer-=e*1.5),this.timer<=0&&(this.mood="tired",l="tired");else if(this.mood==="tired"){const f=Math.hypot(i-this.u,r-this.v),h=o?Math.hypot(o.u-this.u,o.v-this.v):1/0;f<7?(this.settled=Math.max(0,this.settled-e*.5),f>1.7&&(this.goalU=i,this.goalV=r,u=Jf*.8)):o&&h>1?(this.settled=Math.max(0,this.settled-e*.5),this.goalU=o.u,this.goalV=o.v,u=Jf):o&&(this.settled=Math.min(1,this.settled+e/4+e*.35),this.settled>=1&&(this.mood="asleep",this.naps+=1,this.timer=w_,l="slept"))}else if(this.mood==="asleep"&&(a||(this.timer-=e),this.timer<=0)){const f=s();this.goalU=tt(f.u,-di+1,di-1),this.goalV=tt(f.v,1,17.6),this.mood="wandering",this.timer=26,l="woke"}if((this.mood==="wandering"||this.mood==="tired")&&(this.settled=Math.max(0,this.settled-e*.35)),this.pace+=(u-this.pace)*Lt(2,e),this.pace>.02&&this.settled<.5){let h=Math.atan2(this.goalV-this.v,this.goalU-this.u)+(at(t*.25,3)-.5)*1.1-this.heading;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;this.heading+=tt(h,-1,1)*e*1.4,this.u+=Math.cos(this.heading)*this.pace*e,this.v=tt(this.v+Math.sin(this.heading)*this.pace*e,.8,18.6),this.walked+=this.pace*e,this.moss.trail(this.u-Math.cos(this.heading)*.6,this.v-Math.sin(this.heading)*.6)}const c=this.mood==="asleep"?1:this.mood==="settling"?this.settled*.8:this.mood==="tired"&&this.pace<.1?.35:0;return this.tucked+=(c-this.tucked)*Lt(2.2,e),this.pose(t),l}pose(e){pi(this.u,this.v,this.frame,!0,.1),this.position.copy(this.frame.position),this.group.position.copy(this.frame.position),Pr(this.frame,this.heading,this.turn),this.group.quaternion.copy(this.turn),C0(this.shadow,this.frame,this.turn,1.55-this.tucked*.4,.85);const t=this.body.geometry.attributes.position;for(let s=0;s<t.count;s+=1){const o=this.rest[s*3],a=this.rest[s*3+1],l=Math.sin(o*9-this.walked*11)*.016*tt(this.pace*3,0,1);t.setXYZ(s,o*(1-this.tucked*.52)+Math.sin(e*.9)*.012,a*(1-this.tucked*.25)+l,this.rest[s*3+2])}t.needsUpdate=!0,this.shell.position.y=.56-this.tucked*.1+Math.sin(this.walked*7)*.012,this.shell.rotation.set(-.95+Math.sin(this.walked*5)*.05,0,.12+Math.sin(e*.8)*.02),this.horns.forEach((s,o)=>{const a=o%2===0?1:-1;s.scale.setScalar(Math.max(.02,1-this.tucked*1.25)),s.position.x=(o<2?.8:.92)*(1-this.tucked*.5),s.rotation.set(a*(.28+Math.sin(e*.7+o)*.12),0,-.42+Math.sin(e*.5+o*2)*.16)});const i=this.mood==="asleep"?1+Math.sin(e*1.3)*.04:1;this.nest.visible=this.settled>.01,this.nest.position.copy(this.frame.position).addScaledVector(this.frame.normal,-.16),this.nest.quaternion.copy(this.turn);const r=Qe(0,1,this.settled);this.blankets.forEach((s,o)=>{const a=.56+o%3*.12;s.scale.set(a*r,a*1.25*r*i,a*r)})}}function ZR(){const n=[],e=[],t=[],i=[],a=new ye(15123596),l=new ye(8013094),u=new ye;for(let f=0;f<=110;f+=1){const h=f/110,d=h*3.1*Math.PI*2,g=Math.pow(.5,3.1*(1-h)),x=.36*g,v=.225*g*(.9+.1*Math.sin(d*9)),p=(1-g)*.2;for(let m=0;m<=16;m+=1){const _=m/16*Math.PI*2,M=x+Math.cos(_)*v;n.push(-Math.cos(d+2.4)*M,Math.sin(d+2.4)*M,Math.sin(_)*v*1.15+p);const T=Qe(.35,.75,Math.cos(_-.5))*.85+at(d*5,_*.6)*.25;if(u.copy(a).lerp(l,tt(T,0,1)).multiplyScalar(.86+.2*h),u.toArray(e,e.length),t.push(h*4,m/16),f<110&&m<16){const w=f*17+m;i.push(w,w+16+1,w+1,w+1,w+16+1,w+16+2)}}}const c=new ft;return c.setAttribute("position",new ze(n,3)),c.setAttribute("color",new ze(e,3)),c.setAttribute("uv",new ze(t,2)),c.setIndex(i),c.computeVertexNormals(),c}const E_=9;class JR{constructor(e,t){this.uniforms={uTime:{value:0}},this.here=0,this.dummy=new Yt,this.ahead=new R;const i=[.5,0,0,.1,.02,.09,-.45,0,.03,.22,.02,.07,-.02,.02,.07,-.1,.08,.62,.02,.06,.6,-.55,.02,1.25,-.4,0,0,-.95,0,.2,-.5,0,.08],r=[0,2,1,3,4,5,3,5,6,6,5,7,8,10,9],s=[],o=[];for(const u of[1,-1]){const c=s.length/3;for(let f=0;f<i.length;f+=3)s.push(i[f],i[f+1],i[f+2]*u);for(const f of r)o.push(c+f)}const a=new ft;a.setAttribute("position",new ze(s,3)),a.setAttribute("uv",new ze(new Float32Array(s.length/3*2),2)),a.setIndex(o),a.computeVertexNormals();const l=new ht({color:2304572,roughness:.6,side:kt,bumpMap:t.relief,bumpScale:.1});l.onBeforeCompile=u=>{u.uniforms.uTime=this.uniforms.uTime,u.vertexShader=`uniform float uTime;
${u.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float phase = float(gl_InstanceID) * 1.9;
  float beat = sin(uTime * 15.0 + phase) * smoothstep(-0.2, 0.5, sin(uTime * 0.9 + phase));
  transformed.y += abs(position.z) * (0.18 + beat * 0.6);`)},l.customProgramCacheKey=()=>"swallow",this.mesh=new pn(a,l,E_),this.mesh.frustumCulled=!1,e.add(this.mesh)}path(e,t,i){const r=e*(.2+t%4*.018)+t*.75;return i.set(-6+Math.sin(r)*(30+t%3*7),27+Math.sin(r*2.3+t)*7+t%5,-42+Math.sin(r*2+t*.4)*17)}update(e,t,i){if(this.here+=((i?1:0)-this.here)*Lt(.35,e),this.mesh.visible=this.here>.02,!!this.mesh.visible){this.uniforms.uTime.value=t;for(let r=0;r<E_;r+=1){this.path(t,r,this.dummy.position),this.dummy.position.y+=(1-this.here)*45,this.path(t+.1,r,this.ahead),this.ahead.y+=(1-this.here)*45;const s=this.ahead.x-this.dummy.position.x,o=this.ahead.z-this.dummy.position.z;this.dummy.rotation.set(Math.sin(t*.8+r)*.6,Math.atan2(-o,s),Math.atan2(this.ahead.y-this.dummy.position.y,Math.hypot(s,o)),"YZX"),this.dummy.scale.setScalar(1.25),this.dummy.updateMatrix(),this.mesh.setMatrixAt(r,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}}function $p(n,e,t,i){const r=n.canvas2d(e,e),s=r.getContext("2d");if(s){const a=s.createImageData(e,e);for(let l=0;l<e;l+=1)for(let u=0;u<e;u+=1){const[c,f,h]=i(u/e,l/e),d=(l*e+u)*4;a.data[d]=tt(c,0,1)*255,a.data[d+1]=tt(f,0,1)*255,a.data[d+2]=tt(h,0,1)*255,a.data[d+3]=255}s.putImageData(a,0,0)}const o=new VE(r);return o.wrapS=Ll,o.wrapT=Ll,o.anisotropy=n.quality==="low"?2:4,t&&(o.colorSpace=Kn),o}function $l(n,e,t,i){const r=new Float32Array(e*e);for(let o=0;o<r.length;o+=1)r[o]=t(o%e/e,Math.floor(o/e)/e);const s=(o,a)=>r[Math.round(a*e)*e+Math.round(o*e)];return{map:$p(n,e,!0,(o,a)=>i(s(o,a),o,a)),relief:$p(n,e,!1,(o,a)=>{const l=s(o,a);return[l,l,l]})}}const nM=n=>n.quality==="low"?256:512;function QR(n){return $l(n,nM(n),(e,t)=>{const i=Ci(e*6,t*6,4,6),r=at(e*128,t*128,128)*.6+at(e*64+5,t*64,64)*.4,s=Qe(.7,.95,at(e*22+3,t*22+8,22)*.75+at(e*9,t*9+4,9)*.3),o=1-Qe(0,.035,Math.abs(Ci(e*4+2,t*4+6,4,4)-.5));return .34+i*.5+r*.13-s*.22-o*.07},(e,t,i)=>{const r=at(t*5+2,i*5,5)*.06,s=.52+e*.5;return[s+r,s+r*.4,s-r*.6]})}function jR(n){const e=sr(77),t=26,i=[],r=[];for(let o=0;o<t*t;o+=1)i.push(e()),r.push(e());return $l(n,256,(o,a)=>{const l=Math.floor(o*t),u=Math.floor(a*t);let c=9;for(let f=-1;f<=1;f+=1)for(let h=-1;h<=1;h+=1){const d=(u+f+t)%t*t+(l+h+t)%t;c=Math.min(c,Math.hypot(l+h+i[d]-o*t,u+f+r[d]-a*t))}return tt(1-c,0,1)*.8+Ci(o*8,a*8,2,8)*.3},o=>[.3+o*.68,.36+o*.66,.26+o*.5])}const eP=n=>(e,t)=>{const i=Qe(.78,1,e),r=Qe(.86,1,t),s=o=>i>0?pt(n(e,o),n(e-1,o),i):n(e,o);return r>0?pt(s(t),s(t-1),r):s(t)};function tP(n){return $l(n,nM(n),eP((e,t)=>{const i=at(e*6+9,t*3+9)*.12,r=Math.abs(at((e+i)*18+40,t*4+7)-.5)*1.5,s=Qe(.06,.2,Math.abs(at(e*9+60,t*11+30)-.5));return r*(.6+s*.4)+Ci(e*30+50,t*16+50,2)*.35}),(e,t,i)=>{const r=Qe(.55,.8,at(t*5,i*5,5))*.14,s=.32+e*.68;return[s*(1-r),s*.97,s*(.9-r)]})}function nP(n){return $l(n,256,(i,r)=>{let s=0;for(let o=0;o<=1;o+=1){const a=Math.floor(r*14)+o,l=i*14+a%2*.5,u=l-Math.floor(l)-.5,c=r*14-a,f=.9-u*u*2.6-c;f>0&&c>-1&&(s=Math.max(s,.35+c*.24+Qe(0,.3,f)*.3+(o===0?.1:0)))}return s+at(i*120,r*30,0)*.14},i=>{const r=.62+i*.42;return[r,r,r]})}function L0(n,e,t){const i=new Uint8Array(e*e*4),r=n.canvas2d(e,e).getContext("2d");if(r){t(r,e);const o=r.getImageData(0,0,e,e).data,a=[0,0,0,0];for(let l=0;l<o.length;l+=4)o[l+3]>200&&(a[0]+=o[l],a[1]+=o[l+1],a[2]+=o[l+2],a[3]+=1);for(let l=0;l<e;l+=1)for(let u=0;u<e;u+=1){const c=((e-1-l)*e+u)*4,f=(l*e+u)*4,h=o[c+3]>100;for(let d=0;d<3;d+=1)i[f+d]=h||a[3]===0?o[c+d]:a[d]/a[3];i[f+3]=o[c+3]}}const s=new Ch(i,e,e,wi);return s.colorSpace=Kn,s.magFilter=vn,s.minFilter=Mr,s.generateMipmaps=!0,s.anisotropy=n.quality==="low"?1:2,s.needsUpdate=!0,s}const Kp=n=>{const e=Math.round(tt(n,0,1)*255);return`rgb(${e}, ${e}, ${Math.round(e*.86)})`};function iP(n){const e=sr(311);return L0(n,256,(t,i)=>{for(let r=0;r<118;r+=1){const s=r/118,o=e()*Math.PI*2,a=Math.sqrt(e())*i*.4,l=i*(.075+e()*.04);t.save(),t.translate(i/2+Math.cos(o)*a,i/2+Math.sin(o)*a*.92),t.rotate(o+(e()-.5)*1.8);const u=.42+s*.42+e()*.16;t.fillStyle=Kp(u),t.beginPath(),t.moveTo(-l,0),t.quadraticCurveTo(-l*.1,-l*.62,l,0),t.quadraticCurveTo(-l*.1,l*.62,-l,0),t.fill(),t.strokeStyle=Kp(u*.72),t.lineWidth=1.2,t.beginPath(),t.moveTo(-l*.9,0),t.lineTo(l*.8,0),t.stroke(),t.restore()}})}function rP(n){const e=sr(87);return L0(n,256,(t,i)=>{for(let r=0;r<64;r+=1){const s=i*(.2+e()*.6),o=i*(.35+e()*.6)*(1-Math.abs(s/i-.5)*.7),a=(s-i/2)*.6+(e()-.5)*i*.24,l=2.6+e()*3.4;if(t.fillStyle=Kp(.4+r/64*.36+e()*.16),t.beginPath(),t.moveTo(s-l,i),t.quadraticCurveTo(s-l*.6,i-o*.6,s+a,i-o),t.quadraticCurveTo(s+l,i-o*.55,s+l,i),t.fill(),r%9===0)for(let u=0;u<6;u+=1)t.beginPath(),t.ellipse(s+a*(1-u*.035),i-o+u*6,3.4,5,a*.004,0,Math.PI*2),t.fill()}})}function sP(n){return L0(n,64,(e,t)=>{const i=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let r=0;r<=8;r+=1){const s=r/8;i.addColorStop(s,`rgba(0, 0, 0, ${((1-s)*(1-s)*(1+s*.8)).toFixed(3)})`)}e.fillStyle=i,e.fillRect(0,0,t,t)})}function oP(n){return $l(n,256,(e,t)=>Ci(e*12,t*12,4,12)*.7+at(e*90,t*90,90)*.4,e=>[.42+e*.55,.45+e*.55,.36+e*.5])}function aP(n){return $p(n,64,!0,(e,t)=>{const i=tt(1-Math.hypot(e-.5,t-.5)*2,0,1),r=i*i*i;return[r,r,r]})}function lP(n){const e=new a0,t=new Wt(20,24,16),i=new Float32Array(t.attributes.position.count*3),r=new ye,s=new ye(4016682),o=new ye(15131344),a=new ye(7314632);for(let h=0;h<t.attributes.position.count;h+=1){const d=t.attributes.position.getY(h)/20;d<0?r.copy(o).lerp(s,Qe(0,.16,-d)):r.copy(o).lerp(a,Qe(0,.7,d)),r.toArray(i,h*3)}t.setAttribute("color",new bt(i,3)),e.add(new ot(t,new $s({side:Nn,vertexColors:!0})));const l=new $s;l.color.setRGB(7,6.4,5.4);const u=new ot(new Wt(2.6,12,8),l);u.position.set(8,13,9),e.add(u);const c=new zl(n.renderer),f=c.fromScene(e,.04).texture;return c.dispose(),f}class uP{constructor(e,t){this.group=new _n,this.frame=Ri(),this.light=new z1(15269786,0,9,2),this.stalks=[],this.pads=[],this.leanX=0,this.leanZ=0,this.swell=0,this.turn=new Un;const i=sr(55),r=new ht({map:t.map,bumpMap:t.relief,bumpScale:3,color:12179530,roughness:.8,emissive:4875282,emissiveIntensity:.35}),s=R0(),o=[[0,0,.62],[.55,.2,.4],[-.48,.34,.42],[.1,-.56,.44],[-.44,-.36,.34],[.5,-.4,.3],[.06,.62,.34]];for(const[u,c,f]of o){const h=new ot(s,r);h.position.set(u,.02,c),h.rotation.y=i()*6,h.scale.set(f,f*.82,f),h.castShadow=!0,h.receiveShadow=!0,this.group.add(h),this.pads.push(h)}const a=new ht({color:12607546,roughness:.5,bumpMap:t.relief,bumpScale:.3});this.caps=new ht({color:12153903,roughness:.42,bumpMap:t.relief,bumpScale:.3,emissive:16757575,emissiveIntensity:.25});const l=Fs([new Wt(.05,10,8).scale(1,2.1,1),new Ph(.03,.12,8).translate(0,.14,0)]);for(let u=0;u<22;u+=1){const c=i()*Math.PI*2,f=Math.sqrt(i())*.62,h=.75+i()*.7,d=new _n;d.position.set(Math.cos(c)*f,.28,Math.sin(c)*f);const g=new bi(.012,.02,h,6,5).translate(0,h/2,0),x=g.attributes.position;for(let m=0;m<x.count;m+=1){const _=x.getY(m)/h;x.setX(m,x.getX(m)+Math.cos(c)*_*_*.2),x.setZ(m,x.getZ(m)+Math.sin(c)*_*_*.2)}const v=new ot(g,a),p=new ot(l,this.caps);p.position.set(Math.cos(c)*.2,h,Math.sin(c)*.2),p.rotation.set(Math.sin(c)*.5,0,-Math.cos(c)*.5),v.castShadow=!0,p.castShadow=!0,d.add(v,p),this.group.add(d),this.stalks.push({pivot:d,phase:i()*6,reach:.7+i()*.6})}e.add(this.group),e.add(this.light)}puff(){this.swell=1}update(e,t,i,r,s,o,a,l){pi(i,r,this.frame,!0,.02),this.group.position.copy(this.frame.position),Pr(this.frame,0,this.turn),this.group.quaternion.slerp(this.turn,Lt(9,e)),this.leanX+=(s-this.leanX)*Lt(4,e),this.leanZ+=(-o-this.leanZ)*Lt(4,e),this.swell=Math.max(0,this.swell-e*1.4);const u=Math.sin(this.swell*Math.PI)*.28;this.pads.forEach((f,h)=>{const d=1+Math.sin(t*1.5+h*1.1)*.035+u;f.scale.y=f.scale.x*.82*d*(.82+a*.24)});const c=-.8*(1-Ko(r));for(const f of this.stalks){const h=at(t*.5+f.phase,f.phase)-.5;f.pivot.rotation.z=-this.leanX*.34*f.reach+h*.25+Math.sin(t*2.2+f.phase)*.04,f.pivot.rotation.x=c*(.75+f.reach*.25)+this.leanZ*.34*f.reach+(at(f.phase,t*.5)-.5)*.25,f.pivot.scale.y=1+u*.8}this.caps.emissiveIntensity=.06+l*.8+u,this.light.position.copy(this.frame.position).addScaledVector(this.frame.normal,2.2),this.light.intensity=.7+l*9+u*9}}const Ec={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class va{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cP=new M0(-1,1,1,-1,0,1);class hP extends ft{constructor(){super(),this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}}const fP=new hP;class I0{constructor(e){this._mesh=new ot(fP,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cP)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class iM extends va{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=kl.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new I0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class T_ extends va{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class dP extends va{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class pP{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Me);this._width=i.width,this._height=i.height,t=new Wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iM(Ec),this.copyPass.material.blending=zs,this.timer=new LT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}T_!==void 0&&(o instanceof T_?i=!0:o instanceof dP&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Zu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class mP extends va{constructor(){super(),this.isOutputPass=!0,this.uniforms=kl.clone(Zu.uniforms),this.material=new D1({name:Zu.name,uniforms:this.uniforms,vertexShader:Zu.vertexShader,fragmentShader:Zu.fragmentShader}),this._fsQuad=new I0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ym?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$m?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ah?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Km&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class gP extends va{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ye}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const vP={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class fa extends va{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(s,o,{type:Vn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new Wn(s,o,{type:Vn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Wn(s,o,{type:Vn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=vP;this.highPassUniforms=kl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Me(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=kl.clone(Ec.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:Ec.vertexShader,fragmentShader:Ec.fragmentShader,premultipliedAlpha:!0,blending:ra,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ye,this._oldClearAlpha=1,this._basic=new $s,this._fsQuad=new I0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Me(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=fa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=fa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new rn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}fa.BlurDirectionX=new Me(1,0);fa.BlurDirectionY=new Me(0,1);const _P=new R(0,1,0);class xP{constructor(){this.camera=new ai(50,16/9,.15,1100),this.yaw=0,this.pitch=0,this.back=0,this.focus=new R(0,4,4),this.wanted=new R,this.look=new R,this.aside=0,this.lift=0,this.width=1,this.height=1}begin(e,t){this.yaw=-.36,this.pitch=.17,this.place(0,e,t,!0)}turn(e,t,i){const r=pt(1.12,3.1,Ko(i));this.yaw=tt(this.yaw-e,-Math.max(r,Math.min(Math.abs(this.yaw),3.1)),Math.max(r,Math.min(Math.abs(this.yaw),3.1))),this.pitch=tt(this.pitch-t,-.62,1.05)}steer(e,t,i,r,s){const o=Ko(r),a=Math.cos(this.yaw),l=-Math.sin(this.yaw);let u=a*i.along.x+l*i.along.z,c=a*i.up.x+l*i.up.z;const f=Math.hypot(u,c)||1;u/=f,c/=f;const h=-Math.sin(this.yaw)*o,d=-Math.cos(this.yaw)*o,g=1-o;let x=h*i.along.x+g*i.along.y+d*i.along.z,v=h*i.up.x+g*i.up.y+d*i.up.z;const p=Math.hypot(x,v)||1;return x/=p,v/=p,s.set(u*e+x*t,c*e+v*t),s.length()>1&&s.normalize(),s}place(e,t,i,r){const s=Ko(i),o=pt(1.12,3.1,s);this.yaw+=(tt(this.yaw,-o,o)-this.yaw)*(r?1:Lt(3,e));const a=this.camera.aspect<1,l=a?11:9,u=a?34:25,c=Qe(0,1,this.back),f=pt(l,u,c);this.wanted.copy(t.position).addScaledVector(t.normal,.7).addScaledVector(_P,.35),this.look.set(t.position.x*.75,9,1.5),this.wanted.lerp(this.look,c),r?this.focus.copy(this.wanted):this.focus.lerp(this.wanted,Lt(6,e));const h=tt(this.pitch+s*.36,pt(-.55,.13,s),1.15),d=this.camera.position;d.set(this.focus.x+Math.sin(this.yaw)*Math.cos(h)*f,this.focus.y+Math.sin(h)*f,this.focus.z+Math.cos(this.yaw)*Math.cos(h)*f),d.x=Math.max(d.x,pt(-23.4,-60,c)),d.y<tR(tt(d.x,-26,26))+1.1&&this.focus.z>0&&(d.z=Math.max(d.z,3.4+(mn-Math.min(d.y,mn))*.06+1.4)),d.y=Math.max(d.y,Math.max(0,mr(d.x,d.z))+pt(.9,3,c)),this.look.copy(this.focus),this.look.y+=pt(.45,.8,c)+this.aside*c*(a?0:3.2),this.aside>.001&&(a?this.look.y-=f*.33*this.aside:(this.look.x-=Math.cos(this.yaw)*f*.26*this.aside,this.look.z+=Math.sin(this.yaw)*f*.26*this.aside)),this.camera.lookAt(this.look)}frameIn(e,t){var r;const i=t&&t.shape==="upright"?t.height/2-(t.free.top+t.free.bottom)/2:0;if(this.lift=e===0?i:this.lift+(i-this.lift)*Lt(3,e),t&&(this.width=t.width,this.height=t.height),Math.abs(this.lift)<.5){(r=this.camera.view)!=null&&r.enabled&&this.camera.clearViewOffset();return}this.camera.setViewOffset(this.width,this.height,0,this.lift,this.width,this.height)}makeRoom(e,t){const i=t?1:0;this.aside=e===0?i:this.aside+(i-this.aside)*Lt(2,e)}}const yP=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,MP=`
uniform sampler2D tDiffuse;
uniform vec3 uTint;
uniform float uCorners;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  float light = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  c.rgb = mix(vec3(light), c.rgb, 1.07) * uTint;
  vec2 q = vUv - vec2(0.5, 0.53);
  float away = dot(q, q) * 2.0;
  c.rgb *= 1.0 - uCorners * smoothstep(0.18, 1.05, away) - 0.46 * smoothstep(0.24, 0.02, vUv.y) - 0.16 * smoothstep(0.86, 1.0, vUv.y);
  gl_FragColor = vec4(max(c.rgb, 0.0), c.a);
}`,SP=36,wP=4;class EP{constructor(e,t,i,r){this.kit=e,this.scene=t,this.camera=i,this.sun=r,this.grade={tint:new ye(1,1,1),corners:.4},this.uniforms={tDiffuse:{value:new yn},uTint:{value:new ye(1,1,1)},uCorners:{value:.4}},this.composer=null,this.target=null,this.size=new Me,this.drawnAt="",this.quality="",this.step=0,this.last=0,this.usual=24,this.slowFor=0,this.frames=0,r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0}watch(){this.kit.quality!==this.quality&&(this.quality=this.kit.quality,this.step=0,this.slowFor=0,this.usual=24,this.drop());const e=performance.now(),t=e-this.last;this.last=e,!(t<=0||t>400)&&(this.usual+=(t-this.usual)*.05,this.slowFor=this.usual>SP?this.slowFor+t/1e3:Math.max(0,this.slowFor-t/500),!(this.slowFor<wP||this.step>=2)&&(this.step+=1,this.slowFor=0,this.usual=28,this.drop()))}drop(){var e,t;(e=this.composer)==null||e.dispose(),(t=this.target)==null||t.dispose(),this.composer=null,this.target=null,this.drawnAt=""}build(e){const t=this.step>1?0:this.step===1||this.kit.quality==="medium"?2:4;this.target=new Wn(this.size.x,this.size.y,{type:Vn,samples:t});const i=new pP(e,this.target);return i.addPass(new gP(this.scene,this.camera)),i.addPass(new fa(new Me(this.size.x/2,this.size.y/2),.28,.62,.95)),i.addPass(new iM(new rn({uniforms:this.uniforms,vertexShader:yP,fragmentShader:MP,depthTest:!1,depthWrite:!1}))),i.addPass(new mP),i}draw(e){if(this.watch(),this.frames+=1,this.frames%(this.step>0?4:2)===0&&(this.sun.shadow.needsUpdate=!0),this.kit.quality==="low"){e.render(this.scene,this.camera);return}e.getDrawingBufferSize(this.size),this.composer??(this.composer=this.build(e)),this.uniforms.uTint.value.copy(this.grade.tint),this.uniforms.uCorners.value=this.grade.corners;const t=`${this.size.x}x${this.size.y}`;t!==this.drawnAt&&(this.drawnAt=t,this.composer.setPixelRatio(1),this.composer.setSize(this.size.x,this.size.y)),this.composer.render()}}const TP=2.4,AP=15,Qf=1.3;class bP{constructor(e,t,i){this.position=new R,this.u=0,this.v=0,this.group=new _n,this.head=new _n,this.wings=[],this.state="away",this.clock=0,this.from=new R,this.to=new R,this.frame=Ri(),this.singIn=0,this.hop=0,this.hopIn=0,this.facing=-1,this.look=0,this.lie=new Un,this.shadow=i.patch();const r=new ht({vertexColors:!0,map:t.map,bumpMap:t.relief,bumpScale:.7,roughness:.85}),s=new ht({color:8018492,roughness:.5,bumpMap:t.relief,bumpScale:.1}),o=new ht({color:1182986,roughness:.08,bumpMap:t.relief,bumpScale:.02,envMapIntensity:2}),a=new ye(14194266),l=new ye(16773328),u=new ye(6043680),c=(g,x,v)=>{const p=g.attributes.position,m=new Float32Array(p.count*3),_=new ye;g.computeBoundingBox();const M=g.boundingBox?g.boundingBox.min.y:0,T=g.boundingBox?g.boundingBox.max.y:1;for(let w=0;w<p.count;w+=1){const y=(p.getY(w)-M)/Math.max(.001,T-M);_.copy(a).lerp(l,v*(1-Qe(.25,.6,y+(at(p.getX(w)*9,w)-.5)*.12))),x>0&&_.lerp(u,Qe(.35,.8,Math.sin(p.getX(w)*x))*.7),_.toArray(m,w*3)}return g.setAttribute("color",new bt(m,3)),g.computeVertexNormals(),g},f=new Wt(.34,26,18),h=f.attributes.position;for(let g=0;g<h.count;g+=1){const x=h.getX(g)/.34,v=1-Qe(.1,1,-x)*.55;h.setXYZ(g,h.getX(g)*1.3,h.getY(g)*v*(1+Qe(0,1,x)*.08)+Qe(.2,-1,x)*.06,h.getZ(g)*v*.95)}const d=(g,x,v)=>{const p=new ot(x,v);return p.castShadow=!0,p.receiveShadow=!0,g.add(p),p};d(this.group,c(f,0,1),r),this.head.position.set(.32,.24,0),d(this.head,c(new Wt(.215,22,16).scale(1.08,.95,.95),0,.8),r),d(this.head,new Ph(.036,.28,8).rotateZ(-Math.PI/2-.06).translate(.32,-.01,0),s);for(const g of[-1,1]){d(this.head,new Wt(.034,12,10).translate(.12,.045,g*.172),o);const x=new Wt(.05,10,6).scale(1.9,.34,.5).translate(.06,.105,g*.165),v=new Float32Array(x.attributes.position.count*3);for(let M=0;M<v.length/3;M+=1)l.toArray(v,M*3);x.setAttribute("color",new bt(v,3)),d(this.head,x,r);const p=new bi(.014,.014,.3,6).translate(.05,-.42,g*.1);d(this.group,p,s);for(const M of[-.5,0,.5])d(this.group,new bi(.01,.012,.15,5).rotateZ(Math.PI/2).translate(.07,0,0).rotateY(M).translate(.05,-.565,g*.1),s);const m=new _n;m.position.set(.12,.12,g*.27);const _=new Wt(.3,22,10).scale(1.2,.62,.17).translate(-.24,-.06,0);d(m,c(_,44,0),r),this.group.add(m),this.wings.push(m)}this.head.children.forEach(g=>{g.castShadow=!0}),this.group.add(this.head),this.tail=d(this.group,c(new ui(.36,.035,.17,12,1,3).translate(-.17,0,0),52,0),r),this.tail.position.set(-.36,.1,0),this.group.scale.setScalar(Qf),this.group.visible=!1,e.add(this.group)}clear(){this.state="away",this.group.visible=!1,this.shadow.visible=!1}get about(){return this.state==="here"}visit(e,t){this.state==="away"&&(this.u=tt(e,-di+1,di-1),this.v=tt(t,1.2,17),this.perch(),this.from.set(this.to.x+16,this.to.y+12,this.to.z+13),this.state="coming",this.clock=0,this.facing=-1,this.group.visible=!0)}perch(){const e=pi(this.u,this.v,this.frame,!0,0),t=Ko(this.v);this.to.copy(e.position).addScaledVector(e.normal,pt(.42,.57,t)*Qf),this.to.y+=pt(.3,0,t)*Qf}update(e,t){if(this.state==="away")return null;let i=null;this.clock+=e;let r=0;if(this.state==="coming"||this.state==="going"){const o=tt(this.clock/TP,0,1),a=this.state==="coming"?1-Math.pow(1-o,2.2):o*o;if(this.position.lerpVectors(this.state==="coming"?this.from:this.to,this.state==="coming"?this.to:this.from,a),this.position.y+=Math.sin(a*Math.PI)*1.6+Math.sin(t*9)*.12*Math.sin(a*Math.PI),r=this.state==="coming"?1-Qe(.9,1,o):1,o>=1)if(this.state==="coming")this.state="here",this.clock=0,this.singIn=1.4,this.hopIn=3,i="landed";else return this.state="away",this.group.visible=!1,null}else this.singIn-=e,this.hopIn-=e,this.singIn<=0&&(this.singIn=4.6,this.look=1,i="sang"),this.hopIn<=0&&(this.hopIn=1.6+Math.random()*2.4,this.hop=1,Math.random()<.5&&(this.facing=-this.facing)),this.position.copy(this.to),this.position.y+=Math.sin(this.hop*Math.PI)*.22,this.clock>AP&&(this.state="going",this.clock=0,this.facing=1,this.from.set(this.to.x+18,this.to.y+10,this.to.z+9),i="left");this.state==="here"?C0(this.shadow,this.frame,Pr(this.frame,0,this.lie),.75,.6):this.shadow.visible=!1,this.hop=Math.max(0,this.hop-e*4),this.look=Math.max(0,this.look-e*.55),this.group.position.copy(this.position);const s=this.facing>0?-.5:Math.PI+.5;return this.group.rotation.y+=(s-this.group.rotation.y)*Lt(9,e),this.group.rotation.z=pt(.2,.42,r)+Math.sin(this.look*26)*.03*this.look,this.head.rotation.set(0,(at(Math.floor(t*1.7),2)-.5)*1.3*(1-r),this.look*.4+(at(Math.floor(t*1.3),7)-.5)*.4),this.tail.rotation.z=pt(-1.15-Math.sin(t*3)*.08-this.look*.2,-.1,r),this.wings.forEach((o,a)=>{const l=a===0?-1:1;o.rotation.x=l*(r*(.9+Math.sin(t*46)*.95)+.1+this.look*.12*Math.sin(t*38)),o.scale.y=1+r*1.1,o.scale.x=1-r*.2}),i}}const kn={u:-7.6,v:4.2},A_=306,CP=420,RP=-di+1.4,PP=.66,LP=.42,IP=1.75,b_=2.3,NP=.17,DP=3,C_=[.085,.47,.72],za=.78,Ju=new ye(13626096),R_=new ye(16767370),Ba=new ye(16774884),pr=new ye(12903274),UP=new ye(14221178),P_={fern:"fern",toadflax:"toadflax",harebell:"harebells"};function FP(n){TR();const e=new a0,t=new xP,i=t.camera;n.renderer.toneMappingExposure=1.02,e.environment=lP(n),e.environmentIntensity=.4;const r=new o0(16777215,.0042);e.fog=r;const s={value:0},o={value:.3},a=new KC,l={value:new R},u={uTime:s,uWind:o,uFocus:l,uPulse:a.uniforms.uPulse,uPulseColor:a.uniforms.uPulseColor},c=QR(n),f=jR(n),h=oP(n),d=aP(n),g=new dR(e,sP(n)),x=uR(n,e,u,{turf:h,bark:tP(n),stone:c,leaves:iP(n),grass:rP(n)},g),v=new bR(n,e,f,u),p={uCover:{value:v.texture},uWet:{value:0},uPlain:{value:0},uPulse:u.uPulse,uPulseColor:u.uPulseColor};eR(n,e,c,f,p);const m=new xR(n,e,v,u,f.relief),_=new hR(e,v,d,c.relief),M=new qC(n,e,c,kn),T=new pR(e,c,d,g),w=new kR(n,e,v,u,h),y=new qR(e,f),S=new KR(e,f,c,v,g),P=new bP(e,nP(n),g),C=new JR(e,f),I=new vR(e),N=new uP(e,f),W=new NC(n,e,f.relief),L=BC(n),z=new SR(n.hud),j=new UC,B=new Hp(16777215,3);B.castShadow=!0;const q=n.quality==="high"?2048:1024;B.shadow.mapSize.set(q,q),B.shadow.camera.left=-25,B.shadow.camera.right=25,B.shadow.camera.top=25,B.shadow.camera.bottom=-25,B.shadow.camera.near=5,B.shadow.camera.far=170,B.shadow.bias=-6e-4,B.shadow.normalBias=.05,e.add(B,B.target);const H=new F1(16777215,4478242,1);e.add(H);const K=new EP(n,e,i,B),$=WC();let we=a_(sr(1)),He=A_,Z=0,Se=0,ve=0,be=!1,Ce=!1,Ee=kn.u,te=kn.v;const V=new Me,ne=new Me,le=new Me;let X=.5,oe=0,se=0,ue=0,ce=0,Xe=0,Oe=0,Je=0,et=0,st=0,k=0,Tt=0,nt=!1,_e="";const he=new Set,Fe=F=>he.has(F)?!1:(he.add(F),!0),ge=()=>_.list.filter(F=>F.reached).length,Ie=()=>Math.round(v.grown/4+ge()*150+m.opened*5+et*60+w.grown*120+S.naps*200+T.count*100+I.following*40+j.met*250),b=()=>be&&ve>za,E=()=>{var F;return((F=_.nearest(Ee,te,Ae=>Ae.reached))==null?void 0:F.color)??Ba},G=(F,Ae,it,dt)=>{a.send(F,Ae,it*(n.reducedMotion?.5:1)),N.puff(),dt>0&&W.burst(F,dt,1.8,1.4,.14,Ae,.8)},me=F=>{L.play("open"),W.spark(F.x,F.y+.1,F.z+.1,0,.5,.2,1.1,.16,Ba,-.1,.7)},de={land(F){const Ae=F.at.distanceTo(i.position),it=tt((F.at.x-i.position.x)/14,-.9,.9);L.drip(F.note,tt(1.25-Ae/26,0,1)*(be?1:.35),it),Ae<40&&W.burst(F.at,5,1.5,.45,.09,Ju,6)}},Re=F=>{F.reached=!0,L.play("join"),G(F.at,Ju,1.1,34),v.spread(F.u,F.v,2.4,.75),ge()===Ku?z.say("That was the last of the drips. The whole wall has water now.",6):z.say(`You drink from a drip. Flowers set near it will be ${F.shade}.`,5)},Te=()=>{let F={u:S.u+(Math.random()-.5)*16,v:2+Math.random()*12},Ae=24;for(const it of T.list){const dt=Math.hypot(it.u-S.u,it.v-S.v);!it.found&&dt<Ae&&(Ae=dt,F={u:it.u+.9,v:it.v-.3})}return F},ie=(F,Ae,it)=>{y.send(F,Ae,it,1.8),W.burst(it,6,.6,1.1,.08,Ba,.2)},fe=F=>{!be||ve>za+.06||y.loose>3||Z<k||(k=Z+11,ie(F.u+(Math.random()-.5),F.v+.5,new R(F.x,F.y+.3,F.z+.2)),Fe("moth")&&z.say("A moth has been to one of your flowers, and a seed has come loose.",5))},Le=()=>te<3||_.list.some(F=>F.reached&&Math.hypot(F.u-Ee,F.v-te)<4.4),D=()=>{if(y.carried===0){L.play("empty"),N.puff(),Z>ce&&(ce=Z+5,z.now(y.loose>0?"No seed to plant yet. There is one lying nearby: creep over it.":"No seed to plant yet. Moths leave them where flowers are open.",4));return}if(!w.roomAt(Ee,te)){L.play("empty"),N.puff(),Z>ce&&(ce=Z+4,z.now("Something is growing here already. Creep a little further along.",4));return}const F=w.set(Ee,te,Le());if(!F){L.play("empty"),z.now("The wall has all the plants it can hold.",4);return}et+=1,y.sow(N.frame.position),L.play("plant"),G(N.frame.position,pr,1,16),v.spread(Ee,te,1.9,1),et===1?z.now(F.kind==="fern"?"Planted. The stone is damp here, so this will be a fern.":F.kind==="harebell"?"Planted. Up in the light on the top, this will be harebells.":"Planted. On the dry face, this will be toadflax. It hangs.",6):et===2?z.say(`This one will be ${F.kind==="fern"?"a fern":P_[F.kind]}. Stay close, and it drinks from you and grows faster.`,5):et===3&&z.say("What comes up depends on the stone: damp, dry, or the top.",5)},pe=F=>{const Ae=Math.hypot(F.u-Ee,F.v-te)<2.2&&X>.05;return(1+Yf(ve,we).rain*1.4+(F.kind==="fern"?.25:0)+(Ae?1.6:0))*(be?1:0)},ae=F=>{L.play("grown"),a.send(F.at,pr,1),W.burst(F.at,26,1.5,1.7,.13,F.kind==="harebell"?new ye(12173567):pr,.4),v.spread(F.u,F.v,3,1),w.grown===1?z.say(`The ${P_[F.kind]} ${F.kind==="harebell"?"are":"is"} full grown. The stone around stays wet now, and the snail may sleep there.`,6,20):z.say(F.kind==="fern"?"A fern has opened.":F.kind==="toadflax"?"Toadflax hangs in flower.":"The harebells are out.",4)},Ue=F=>{!be||ve>za+.06||ie(F.u+(Math.random()<.5?-2.4:2.4),F.v+(Math.random()-.3)*2,F.at)},Ne=F=>{L.play("firefly"),G(F,UP,.55,9),I.following===1&&z.say("It comes along with you. Buds that are still closed open in its light.",5)},U=()=>{const F=_.nearest(Ee,te,()=>!0);return F?Math.hypot(F.u-Ee,F.v-te):99},J=F=>{Se+=F,s.value=Se;const Ae=Yf(ve,we);XC(ve,Ae.cloud,$),o.value+=(.25+Ae.rain*.5+Math.sin(Se*.21)*.15-o.value)*Lt(1,F),p.uWet.value+=(Ae.rain-p.uWet.value)*Lt(Ae.rain>p.uWet.value?.7:.09,F),p.uPlain.value=n.quality==="low"?1:0,r.color.copy($.horizon).lerp($.zenith,.22),r.density=.0036+Ae.cloud*.0035+(1-Math.min(1,ve*7))*.0075+$.night*.002,B.color.copy($.sunColor),B.intensity=$.sunPower,B.target.position.copy(N.frame.position),B.position.copy(N.frame.position).addScaledVector($.sun,85),H.color.copy($.zenith).lerp($.horizon,.45),H.groundColor.copy($.bounce),H.intensity=$.fill*1.25,e.environmentIntensity=.42*(.3+.7*(1-$.night))*(1-Ae.cloud*.25);const it=(1-Qe(.04,.22,ve))*.6+Qe(.68,.84,ve)*(1-$.night);K.grade.tint.setRGB(1+it*.05-Ae.cloud*.03-$.night*.05,1,1-it*.06+Ae.cloud*.02+$.night*.07),K.grade.corners=.34+$.night*.14,a.update(F),N.update(F,Se,Ee,te,V.x,V.y,X,Math.max($.night,Ae.cloud*.25)),l.value.copy(N.frame.position),_.update(F,Se,Ae.rain,de),M.update(F,ve),T.update(F,Se),m.update(F,Ae.rain,me),w.update(F,pe,ae,Ue),y.update(F,Se,N.frame),v.update(F),x.update($,Ae.cloud,YC(ve,we),i),C.update(F,Se,ve>.24&&ve<.93&&Ae.cloud<.4),n.renderer.getDrawingBufferSize(le),I.update(F,Se,N.frame,be?2.5:0,le.y,i.fov,Ne),W.update(F,Se,Ae.rain,(1-Ae.cloud)*(1-$.night*.8),$.sunColor,i,le.y,$.night>.6?0:m.opened,()=>m.anyOpen(Ee,te),fe),L.update(F,{day:ve,rain:Ae.rain,creep:tt(V.length(),0,1),life:tt(ge()/Ku*.4+m.opened/600+w.grown*.06,0,1),asleep:S.mood==="asleep",water:tt(1.3-U()/5,0,1),flowers:tt(m.opened/120,0,1)});const dt=P.update(F,Se);dt==="sang"?L.play("wren"):dt==="left"&&L.play("wings")},xe=F=>{const Ae=S.update(F,Se,Ee,te,Te,w.nearestGrown(S.u,S.v,12),ve>.86||Ce);!be||Ae===null||(Ae==="tired"?z.say("The snail is tired. It would like somewhere soft to sleep.",5,14):Ae==="slept"?(L.play("tuck"),a.send(S.position,pr,.8),z.say("The snail has found your plant by itself, and gone to sleep under it.",5)):(L.play("wake"),ve<za&&ie(S.u+.6,S.v+.7,S.position),z.say(T.count<T.list.length?"The snail wakes, leaves you a seed, and goes to look for something lost.":"The snail wakes, leaves you a seed, and sets off along the wall.",5)))},Y=()=>{for(const[Ae,it,dt]of[[0,0,2.6],[2.6,1.4,2.2],[-3,.6,1.8],[4.6,3.2,1.7],[.6,3,1.6],[-5.2,-.8,1.3],[7,5,1.2]])v.spread(kn.u+Ae,kn.v+it,dt,1);const F=[Ba,new ye(16757711),new ye(16769146)];for(let Ae=0;Ae<46;Ae+=1)m.setBud(kn.u+1.2,kn.v+1.2,4.4,F[Ae%3]);m.openNear(kn.u,kn.v,9,()=>{}),w.set(kn.u+2.6,kn.v+1.2,!0,1),w.set(kn.u-2.5,kn.v+2.4,!1,1)},Pe=(F,Ae,it)=>{if(Z>.3&&Fe("dawn")&&z.now("Dawn. Creep along the stone, and it turns green behind you.",5),Z>9&&Fe("dew")&&z.say("The beads on the stone are dew. Creep through them to drink.",5),Z>19&&ge()===0&&Fe("drip")&&z.say("More water comes out of the wall in places. Grow toward the drips.",5),Z>40&&Je<5&&Ae<.1&&Fe("buds")&&z.say(`Hold ${Co(F,"bloom")} to set buds in the moss, ready for rain.`,6),Z>60&&Fe("aims")&&z.say("The numbers are small aims for the day. Take up any you like.",6,20),st<C_.length&&ve>C_[st]&&Ae<.1){st+=1;const dt=Ee>di-5?-1:1;L.play("wings"),P.visit(Ee+dt*2.7,te>mn-1?te+.8:Math.min(te+1.3,mn-1.6))}it>.5&&Ae<.1&&!nt&&Fe(ve<.5?"cloud1":"cloud2")&&z.say(m.waiting>12?"The sky is clouding over. Your buds will open when it rains.":`The sky is clouding over. Hold ${Co(F,"bloom")} now, and the rain will open what you set.`,6),Ae>.2&&!nt?(nt=!0,z.now(m.waiting>0?"Rain. The buds are opening.":`Rain. Hold ${Co(F,"bloom")}, and flowers open at once.`,5)):Ae<.05&&nt&&(nt=!1,ve>.6&&Fe("bow")&&z.now(`The rain is over, and there is a rainbow. Hold ${Co(F,"gaze")} to see it.`,6)),ve>za&&Fe("evening")&&(I.comeOut(w.list,Ee,te),L.play("dusk"),z.say(w.list.length>0?"Evening. Fireflies come out where things have grown. Go up to one, and it follows.":"Evening. Fireflies are coming out along the wall. Go up to one, and it follows.",6,16)),ve>.945&&Fe("dusk")&&(L.play("dusk"),z.now("The light is going. Settle wherever you are.",6))},Ye={scene:e,camera:i,render:F=>K.draw(F),start(F){He=F.day==="long"?CP:A_,we=a_(Math.random),Z=0,ve=0,Ce=!1,be=!0,nt=!1,Ee=kn.u,te=kn.v,V.set(0,0),X=.5,oe=0,se=0,ue=0,ce=0,Xe=0,Oe=0,Je=0,et=0,st=0,k=0,Tt=0,_e="",he.clear(),v.clear(),m.clear(),_.clear(),T.clear(),S.clear(),W.clear(),M.clear(),w.clear(),y.clear(),P.clear(),I.clear(),a.clear(),j.clear(),z.clear(),p.uWet.value=0,v.spread(Ee,te,1.5,1),t.back=0,t.makeRoom(0,!1),J(0),t.begin(N.frame,te)},update(F,Ae){Z+=F,ve=tt(Z/He,0,1);const{rain:it,cloud:dt}=Yf(ve,we);t.turn(Ae.look.x,Ae.look.y,te);const $t=S.mood==="settling",hn=(PP+LP*X)*(v.coverAt(Ee,te)>.8&&V.length()>.05&&v.coverAt(Ee+V.x*.7,te+V.y*.7)>.8?IP:1);t.steer(Ae.move.x,Ae.move.y,N.frame,te,ne).multiplyScalar(hn*($t?.3:1)),V.lerp(ne,Lt(5,F)),Ee=tt(Ee+V.x*F,RP,di),te=tt(te+V.y*F,cs,Gl),Xe+=V.length()*F;const Sn=v.spread(Ee,te,.95+X*.5,F*(V.length()>.15?2.6:.7));Sn>0&&Math.random()<.25&&W.spark(N.frame.position.x+(Math.random()-.5),N.frame.position.y+.3,N.frame.position.z+.4,(Math.random()-.5)*.6,.6,.4,1,.07,pr,.3,.6),ue-=F,ue<=0&&(ue=.5,v.creep(it>.2?5:2));let ni=!1;for(const A of _.list){const O=Math.hypot(A.u-Ee,A.v-te);!A.reached&&(O<1.5||v.coverAt(A.u,A.v)>.75)&&Re(A),A.reached&&O<2.4&&(ni=!0)}w.nearestGrown(Ee,te,eM)&&(ni=!0),M.drink(Ee,te,1.25,(A,O)=>{Oe+=1,Z>5.5&&Fe("dew")&&z.say("Dew. Each bead on the stone is a sip of water.",5),X=Math.min(1,X+.012+O*.02),L.play("dew"),W.burst(A,4,.9,.6,.08,Ju,1.5),Oe%4===0&&a.send(A,Ju,.3)});const vi=w.list.some(A=>A.growth<1&&Math.hypot(A.u-Ee,A.v-te)<2.2);if(X=tt(X-Sn*.0011+F*(.005+it*.12+(ni?.24:0)-(vi?.02:0)),0,1),oe-=F,Ae.held("primary")&&oe<=0){oe=NP;const A=it>.2,O=A||X>.02?m.setBud(Ee,te,b_,E()):null;O?(Je+=1,W.spark(O.x,O.y+.15,O.z+.1,0,.45,.25,.8,.1,pr,.2,.8),A?m.openNear(O.u,O.v,.5,me):(X=Math.max(0,X-.012),L.play("bud"),Fe("buds")&&z.say("Buds. They will open when the rain comes.",5))):A?m.openNear(Ee,te,b_,me):Z>ce&&(ce=Z+7,L.play("empty"),z.say(X>.02?"No room for more buds here. Creep on a little.":"No water left for buds. Rest by a drip, or wait for rain.",4,1))}Ae.pressed("primary")&&(N.puff(),a.send(N.frame.position,pr,.35)),it>.3&&(se-=F,se<=0&&(se=1.3,m.setBud(Ee,te,7,E()))),y.gather(Ee,te,1.45,A=>{L.play("seed"),G(A,Ba,.6,12),Fe("gathered")&&z.now(`A seed. ${Ae.device==="touch"?"Tap":"Press"} ${Co(Ae,"plant")} to plant it, anywhere you have made green.`,6)}),Ae.pressed("jump")&&D();const Bt=Math.hypot(S.u-Ee,S.v-te),wn=Bt<DP&&S.mood!=="asleep";Ae.held("use")&&wn?S.shelter(F)&&(L.play("tuck"),v.spread(S.u,S.v,1.7,1),G(S.position,pr,1,18),z.now(S.naps===1?"The moss closes over the snail, and it sleeps.":"The snail is asleep again, warm and damp.",5)):(S.release(),Ae.pressed("use")&&(N.puff(),a.send(N.frame.position,pr,.35),Z>ce&&(ce=Z+4,L.play("empty"),z.now(S.mood==="asleep"?"Hush. The snail is asleep.":"The snail is too far off. Creep closer to give it shelter.",4)))),xe(F);for(const A of T.list)A.found||Math.hypot(A.u-Ee,A.v-te)>1.35||(A.found=!0,L.play("found"),G(A.at,R_,.9,22),z.now(A.line,5));Pe(Ae,it,dt),I.following>0&&(Tt-=F,Tt<=0&&(Tt=.5,m.openNearest(Ee,te,2.4+I.following*.12,me)));const ii=Ae.held("secondary")||ve>.97;t.back+=((ii?1:0)-t.back)*Lt(ve>.97?.75:2.6,F);const qn=P.about;J(F),P.about&&!qn&&(ie(P.u-.9,P.v-.9,P.position),z.say(st===1?"A wren. It has let a seed fall beside you.":"The wren is back, with another seed.",5)),t.place(F,N.frame,te,!1),t.frameIn(F,n.hud.layout());const en=n.hud,_a=S.mood==="tired"||S.mood==="settling",xs=_.nearest(Ee,te,A=>!A.reached),or=y.nearest(Ee,te,11),ys=b(),xa=S.mood==="wandering"&&S.naps>0&&T.count<T.list.length;for(const A of j.update({drips:ge(),flowers:m.opened,plants:et,naps:S.naps,fireflies:I.following},en))L.play("aim"),G(N.frame.position,R_,1.4,30),z.say(j.met===j.list.length?"That is every aim for the day. The rest of it is yours.":A.line,5,16);en.objective(ER({progress:ve,time:Z,rain:it,crept:Xe,dew:Oe,buds:Je,drips:ge(),dripsLeft:Ku-ge(),dripsMet:j.isMet("drips"),flowersMet:j.isMet("flowers"),plantsMet:j.isMet("plants"),carried:y.carried,seedNear:or!==null,canPlant:w.roomAt(Ee,te)&&w.list.length<wc,snailWants:_a,snailInReach:wn,snailNear:Bt<14,snailLeads:xa&&ve<.8,fireflies:ys&&I.following<Za,firefliesMet:j.isMet("fireflies"),canLight:I.following>0&&m.waiting>0},Ae)),en.meter("water","Water",X);const eo=FC(ve);eo!==_e&&(_e=eo,en.meter("day","",null)),en.meter("day",eo,ve),z.update(F);const Nr=[],Ms=1-t.back,Kl=Oe<4&&Xe>1.6?M.nearest(Ee,te):null;Kl&&ve<.14?Nr.push({at:Kl,kind:"drip",strength:Ms*.75}):xs&&!ys&&Nr.push({at:xs.at,kind:"drip",strength:Ms*tt((Math.hypot(xs.u-Ee,xs.v-te)-1.5)/1.2,0,.9)}),(_a&&S.mood!=="settling"||xa)&&!ys&&Nr.push({at:S.position,kind:"snail",strength:Ms*.95}),or&&!ys&&Nr.push({at:or.at,kind:"seed",strength:Ms*.95});const to=ys&&!j.isMet("fireflies")?I.nearest(N.frame.position):null;to&&Nr.push({at:to,kind:"firefly",strength:Ms*.85*Qe(2,4,to.distanceTo(N.frame.position))}),DR(en.canvas,en.layout(),i,Nr,S.mood==="settling"?{at:S.position,part:S.settled}:null,Se,n.reducedMotion),ve>=1&&!Ce&&(Ce=!0,be=!1,z.clear(),n.end(fR({aimsMet:j.met,aims:j.list.length,share:v.share,flowers:m.opened,planted:et,grown:w.grown,naps:S.naps,drips:ge(),dripsAll:Ku,finds:T.count,findsAll:T.list.length,fireflies:I.following,snailAsleep:S.mood==="asleep"})))},idle(F){be=!1;const Ae=n.reducedMotion?0:Math.sin(Se*.07);V.multiplyScalar(1-Lt(3,F)),t.yaw+=((Ce?.1:-.5)+Ae*.22-t.yaw)*Lt(.5,F),t.pitch+=((Ce?.06:.02)-t.pitch)*Lt(.5,F),t.back+=((Ce?1:.16)-t.back)*Lt(.8,F),t.makeRoom(F,!0),xe(F),J(F),t.place(F,N.frame,te,!1),t.frameIn(F,null),RR(n.hud.canvas)},snapshot(){return{score:Ie(),progress:ve,health:1,stats:{covered:v.grown,drips:ge(),flowers:m.opened,buds:m.waiting,naps:S.naps,finds:T.count,dew:Oe,seeds:y.carried,loose:y.loose,plants:et,grown:w.grown,fireflies:I.following,aims:j.met,water:Math.round(X*100)/100,along:Math.round(Ee*10)/10,height:Math.round(te*10)/10,onTop:Ko(te)>.9?1:0}}}};return S.clear(),_.clear(),ve=.1,Y(),Se=30,J(.016),t.yaw=-.5,t.pitch=.02,t.back=.16,t.makeRoom(0,!0),t.place(0,N.frame,te,!0),Ye}const OP={title:"Moss",tagline:"One slow day on an old stone wall",briefing:"You are a patch of moss. Creep to the drips, bloom in the rain, plant the seeds you are given, and shelter a tired snail. The day runs from dawn to dusk. Nothing hurries you, and nothing can go wrong.",theme:{accent:"#a9cf4f",ink:"#f3f3e6",surface:"#141c12"},actions:{primary:"Bloom",secondary:"Gaze",jump:"Plant",use:"Shelter"},options:[{id:"day",label:"Day length",choices:[{id:"short",label:"5 minutes"},{id:"long",label:"7 minutes"}]}],setup:FP},kP=["primary","secondary","jump","dash","use"],L_=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],I_={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Qu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},zP={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},jf=56,BP=.16;class GP{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,jf);this.stickVector={x:s/a*(l/jf),y:-o/a*(l/jf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,d;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)Qu[g]&&a.add(Qu[g]);for(const g of this.tapped)Qu[g]&&a.add(Qu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const x=T=>Math.abs(g.axes[T]??0)>BP?g.axes[T]:0,v=x(0),p=x(1),m=x(2),_=x(3);let M=v!==0||p!==0||m!==0||_!==0;i+=v,r-=p,s+=m*2.6*e,o-=_*1.8*e;for(const[T,w]of Object.entries(zP))(h=g.buttons[Number(T)])!=null&&h.pressed&&(a.add(w),M=!0);(d=g.buttons[9])!=null&&d.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const HP=[],ed={items:HP},N_=ed==null?void 0:ed.items,N0=(Array.isArray(N_)?N_:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),VP=new Set(N0.map(n=>n.id)),D_=N0.some(n=>n.kind==="coin"),ju={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},WP={low:1,medium:1.5,high:2},XP={low:1e6,medium:16e5,high:16e5},Zp=new Set,zn=n=>(n&&Zp.size<4e3&&Zp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Zp],writable:!1,configurable:!1});function Ge(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function YP(n,e){var Ne;await bM();let t={...ju},i={},r=0;try{const U=JSON.parse(An.loadSaved()||"{}");if(U&&typeof U=="object"){const J=U.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):ju.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):ju.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:ju.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>An.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ge("canvas",{id:"toki-view",tabindex:0}),c=Ge("canvas",{id:"toki-hud-canvas"}),f=Ge("div",{class:"toki-objective"}),h=Ge("div",{class:"toki-meters"}),d=Ge("div",{class:"toki-counters"}),g=Ge("div",{class:"toki-say",role:"status"}),x=Ge("div",{class:"toki-crosshair",hidden:!0}),v=Ge("div",{class:"toki-say-room"},[g]),p=Ge("div",{id:"toki-hud"},[f,h,d,v,x]),m=Ge("div",{class:"toki-safe"}),_=Ge("div",{class:"toki-stick",hidden:!0},[Ge("div",{class:"toki-knob"})]),M=Ge("div",{class:"toki-touch-buttons",hidden:!0}),T=Ge("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>et()}),w=Ge("div",{id:"toki-screen",hidden:!0}),y=Ge("div",{id:"toki-shell"},[u,c,p,_,M,T,w,m]);y.style.setProperty("--accent",n.theme.accent),y.style.setProperty("--ink",n.theme.ink),y.style.setProperty("--surface",n.theme.surface),e.replaceChildren(y),document.title=n.title;const S=new AC({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=Jy,S.toneMapping=Ah,S.info.autoReset=!1;let P=1,C=0,I=!1;const N=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(XP[t.quality]/U),xe=Math.min(window.devicePixelRatio||1,WP[t.quality],J)*P;Math.abs(xe-S.getPixelRatio())>.01&&S.setPixelRatio(xe)};N();const W=new AudioContext,L=W.createGain(),z=W.createAnalyser();z.fftSize=512,L.gain.value=t.volume,L.connect(z),z.connect(W.destination);const j=new Float32Array(z.fftSize);let B=0;const q=new Map,H=new Map;let K=0,$=null,we=!1;const He=[],Z=()=>{const U=y.getBoundingClientRect(),J=e.clientWidth||1,xe=e.clientHeight||1,Y=qn=>{const en=qn.getBoundingClientRect();return en.width<1||en.height<1?null:Object.freeze({left:Math.floor(en.left-U.left),top:Math.floor(en.top-U.top),right:Math.ceil(en.right-U.left),bottom:Math.ceil(en.bottom-U.top)})},Pe=window.getComputedStyle(m),Ye=qn=>Math.max(0,Math.round(parseFloat(qn)||0)),F=Object.freeze({top:Ye(Pe.paddingTop),right:Ye(Pe.paddingRight),bottom:Ye(Pe.paddingBottom),left:Ye(Pe.paddingLeft)}),Ae=window.getComputedStyle(y).getPropertyValue("--toki-shape").trim(),it=Y(f),dt=Y(h),$t=Y(d),hn=Y(v),Sn=Y(M),ni=Y(T);let vi=F.left,Bt=F.top,wn=J-F.right,ii=xe-F.bottom;for(const qn of[it,ni,$t,dt,hn])qn&&(qn.top+qn.bottom<xe?Bt=Math.max(Bt,qn.bottom):ii=Math.min(ii,qn.top));return Sn&&Sn.top<ii&&Sn.bottom>Bt&&((Sn.left-vi)*(ii-Bt)>=(wn-vi)*(Sn.top-Bt)?wn=Math.min(wn,Sn.left):ii=Sn.top),wn=Math.max(vi,wn),ii=Math.max(Bt,ii),Object.freeze({width:J,height:xe,shape:Ae==="upright"||Ae==="short"?Ae:"wide",touch:!T.hidden,inset:F,objective:it,meters:dt,counters:$t,say:hn,actions:Sn,pause:ni,free:Object.freeze({left:vi,top:Bt,right:wn,bottom:ii})})},Se={layout(){return $??($=Z())},onLayout(U){typeof U=="function"&&He.length<8&&He.push(U)},objective(U){f.textContent!==U&&($=null),f.textContent=zn(U),f.hidden=!U},meter(U,J,xe){let Y=q.get(U);if(xe===null){Y==null||Y.row.remove(),q.delete(U),$=null;return}if(!Y){$=null;const Pe=Ge("div",{class:"toki-meter-fill"}),Ye=Ge("div",{class:"toki-meter"},[Ge("span",{text:zn(J)}),Ge("div",{class:"toki-meter-track"},[Pe])]);h.append(Ye),Y={row:Ye,fill:Pe},q.set(U,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,xe))*100)}%`},counter(U,J,xe){let Y=H.get(U);if(xe===null){Y==null||Y.row.remove(),H.delete(U),$=null;return}if(!Y){$=null;const Pe=Ge("strong"),Ye=Ge("div",{class:"toki-counter"},[Ge("span",{text:zn(J)}),Pe]);d.append(Ye),Y={row:Ye,value:Pe},H.set(U,Y)}Y.value.textContent!==xe&&((Y.value.textContent||"").length!==xe.length&&($=null),Y.value.textContent=zn(xe))},say(U,J=4){g.textContent=zn(U),g.hidden=!U,$=null,window.clearTimeout(K),U&&(K=window.setTimeout(()=>{g.hidden=!0,$=null},J*1e3))},crosshair(U){x.hidden=!U},canvas:c},ve=()=>{var U;Se.objective("");for(const J of[...q.keys()])Se.meter(J,"",null);for(const J of[...H.keys()])Se.counter(J,"",null);Se.say(""),Se.crosshair(!1),(U=c.getContext("2d"))==null||U.clearRect(0,0,c.width,c.height)};let be=a?"preview":"title",Ce=!1,Ee={title:"",reason:"",results:[],newBest:!1};const te=(U,J)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,J):"",V={renderer:S,audio:{ctx:W,out:L},hud:Se,owns:U=>VP.has(U)&&An.owns(U),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(U,J){const xe=document.createElement("canvas");return xe.width=Math.max(1,Math.min(4096,Math.floor(U))),xe.height=Math.max(1,Math.min(4096,Math.floor(J))),xe},end(U){if(be!=="playing")return;be="ended",Ce=!!(U!=null&&U.won),le.releaseAll(),se();const J=Math.max(0,Math.floor(ue.snapshot().score||0)),xe=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(Pe=>({label:te(Pe==null?void 0:Pe.label,24),value:te(Pe==null?void 0:Pe.value,24)})).filter(Pe=>Pe.label&&Pe.value),Y=J>r;Y&&(r=J,s()),Ee={title:te(U==null?void 0:U.title,40),reason:te(U==null?void 0:U.reason,160),results:xe,newBest:Y},An.gameOver(J,Ce),me("ended")},store:{get:U=>i[U],set(U,J){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);An.setOwnedForPreview(U),p.hidden=!0;const J=new a0;J.background=new ye(1645345),J.add(new F1(14673663,2105898,1.1));const xe=new Hp(16777215,2.4);xe.position.set(3,5,4),xe.castShadow=!0,J.add(xe);const Y=new Hp(10467327,1.2);Y.position.set(-4,2,-3),J.add(Y);const Pe=new ot(new Rh(1.6,48),new ht({color:2369070,roughness:.9}));Pe.rotation.x=-Math.PI/2,Pe.receiveShadow=!0,J.add(Pe);const Ye=n.preview?n.preview(V,U):new _n,F=new Ir().setFromObject(Ye),Ae=F.getSize(new R),it=F.getCenter(new R),dt=1.5/Math.max(Ae.x,Ae.y,Ae.z,.001),$t=new _n;Ye.position.sub(it),$t.add(Ye),$t.scale.setScalar(dt),$t.position.y=Ae.y*dt/2+.02,J.add($t);const hn=new ai(38,1,.1,50);hn.position.set(2.1,1.5,2.6),hn.lookAt(0,.7,0);const Sn=()=>{const Bt=e.clientWidth||1,wn=e.clientHeight||1;S.setSize(Bt,wn,!1),hn.aspect=Bt/wn,hn.updateProjectionMatrix()};new ResizeObserver(Sn).observe(e),Sn();let ni=0;const vi=Bt=>{l||($t.rotation.y=Bt*6e-4),S.info.reset(),S.render(J,hn),ni+=1,An.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ni,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:nc,audioPeak:0,camera:[hn.position.x,hn.position.y,hn.position.z],yaw:0,pitch:0,device:"keyboard"}),ni===3&&An.ready(),window.requestAnimationFrame(vi)};window.requestAnimationFrame(vi);return}const ne=kP.filter(U=>typeof n.actions[U]=="string"),le=new GP({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{be==="playing"?et():be==="paused"&&nt==="pause"&&st()},onTouch:()=>{_e=!0,he()},onStick:U=>{_.hidden=!U,U&&(_.style.left=`${U.x}px`,_.style.top=`${U.y}px`,_.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of ne){const J=Ge("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:zn(n.actions[U])}),xe=Y=>Pe=>{Pe.preventDefault(),le.setTouchAction(U,Y)};J.addEventListener("pointerdown",xe(!0));for(const Y of["pointerup","pointercancel","pointerleave"])J.addEventListener(Y,xe(!1));M.append(J)}let X=!1;const oe=()=>{var U;if(le.device==="keyboard")try{const J=u.requestPointerLock();(U=J==null?void 0:J.catch)==null||U.call(J,()=>{})}catch{}},se=()=>{document.pointerLockElement&&document.exitPointerLock(),X=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?X=!0:X&&be==="playing"&&(X=!1,et())}),document.addEventListener("visibilitychange",()=>{document.hidden&&be==="playing"&&et()}),u.addEventListener("pointerdown",U=>{window.focus(),be==="playing"&&U.pointerType==="mouse"&&oe()});const ue=n.setup(V),ce={};for(const U of n.options||[])ce[U.id]=((Ne=U.choices[0])==null?void 0:Ne.id)??"";let Xe=0,Oe=0;const Je=()=>{ve(),le.releaseAll(),ue.start({...ce}),Xe=0,Oe=0,B=0,be="playing",me(null),W.resume(),An.gameplayStart(),oe(),I=!1,C=0},et=()=>{be==="playing"&&(be="paused",le.releaseAll(),se(),W.suspend(),me("pause"))},st=()=>{be==="paused"&&(be="playing",me(null),W.resume(),oe())},k=()=>{ve(),be="title",W.resume(),me("title")};An.onPause(()=>et()),An.onContinue(()=>{be!=="ended"||Ce||!D_||!ue.resume||(le.releaseAll(),ue.resume(),be="playing",me(null),W.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||nt!=="title"&&nt!=="ended"&&nt!=="pause"||(U.preventDefault(),nt==="pause"?st():Je())});const Tt=U=>{var J;U&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&U.focus({preventScroll:!0})};let nt=null,_e=!1;function he(){const U=_e&&nt===null;M.hidden===U&&($=null,we=!0),M.hidden=!U,T.hidden=!U}let Fe="title";const ge=(U,J,xe,Y=!1)=>Ge("button",{id:U,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:J,onclick:xe}),Ie=(U,J,xe,Y)=>Ge("div",{class:"toki-field"},[Ge("span",{class:"toki-label",text:U}),Ge("div",{class:"toki-segmented",role:"group","aria-label":U},J.map(Pe=>Ge("button",{type:"button",class:"toki-segment","aria-pressed":String(xe()===Pe.id),text:Pe.label,onclick:()=>{Y(Pe.id),me(nt)}})))]),b=(U,J,xe,Y,Pe,Ye)=>{const F=Ge("input",{type:"range",min:J,max:xe,step:Y,value:Pe,"aria-label":U,oninput:()=>{Ye(Number(F.value)),s()}});return Ge("label",{class:"toki-field"},[Ge("span",{class:"toki-label",text:U}),F])},E=(U,J,xe)=>{const Y=Ge("input",{type:"checkbox","aria-label":U,oninput:()=>{xe(Y.checked),s()}});return Y.checked=J,Ge("label",{class:"toki-field toki-toggle"},[Ge("span",{class:"toki-label",text:U}),Y])},G=()=>N0.length>0&&An.hasStore()?ge("toki-store","Store",()=>An.openStore()):null;function me(U){if(nt=U,he(),w.hidden=U===null,w.dataset.screen=U??"",p.hidden=be!=="playing"&&be!=="paused",$=null,U===null){w.replaceChildren(),Tt(u);return}let J;if(U==="title")J=Ge("div",{class:"toki-panel toki-title"},[Ge("h1",{text:zn(n.title)}),Ge("p",{class:"toki-tagline",text:zn(n.tagline)}),Ge("p",{class:"toki-briefing",text:zn(n.briefing)}),...(n.options||[]).map(xe=>Ie(zn(xe.label),xe.choices.map(Y=>({id:Y.id,label:zn(Y.label)})),()=>ce[xe.id],Y=>{ce[xe.id]=Y})),Ge("div",{class:"toki-row"},[ge("toki-play","Play",Je,!0),G(),ge("toki-settings","Settings",()=>{Fe="title",me("settings")}),ge("toki-controls","Controls",()=>{Fe="title",me("controls")})])]);else if(U==="pause")J=Ge("div",{class:"toki-panel"},[Ge("h2",{text:"Paused"}),Ge("div",{class:"toki-column"},[ge("toki-resume","Resume",st,!0),G(),ge("toki-settings","Settings",()=>{Fe="pause",me("settings")}),ge("toki-controls","Controls",()=>{Fe="pause",me("controls")}),ge("toki-restart","Restart",Je),ge("toki-title","Quit to title",k)])]);else if(U==="ended"){const xe=Math.max(0,Math.floor(ue.snapshot().score||0)),Y=Pe=>Pe.toLocaleString("en-US");J=Ge("div",{class:`toki-panel toki-ended ${Ce?"toki-won":"toki-lost"}`},[Ge("p",{class:"toki-tagline",text:Ce?"Run complete":"Run over"}),Ge("h2",{text:zn(Ee.title)||(Ce?"You made it":"Not this time")}),Ee.reason?Ge("p",{class:"toki-briefing",text:zn(Ee.reason)}):null,Ge("div",{class:"toki-scoreline"},[Ge("div",{class:"toki-score"},[Ge("span",{class:"toki-label",text:"Score"}),Ge("strong",{text:Y(xe)})]),Ge("div",{class:"toki-score toki-best"},[Ge("span",{class:"toki-label",text:Ee.newBest?"New best":"Best"}),Ge("strong",{text:Y(Math.max(r,xe))})])]),Ee.results.length?Ge("dl",{class:"toki-results"},Ee.results.flatMap(Pe=>[Ge("dt",{text:zn(Pe.label)}),Ge("dd",{text:zn(Pe.value)})])):null,Ge("div",{class:"toki-row"},[ge("toki-again","Play again",Je,!0),!Ce&&D_&&ue.resume&&An.hasContinue()?ge("toki-continue","Continue",()=>An.offerContinue()):null,G(),ge("toki-title","Title",k)])])}else if(U==="settings")J=Ge("div",{class:"toki-panel"},[Ge("h2",{text:"Settings"}),b("Volume",0,1,.05,t.volume,xe=>{t.volume=xe,L.gain.value=xe}),b("Look sensitivity",.2,3,.1,t.sensitivity,xe=>{t.sensitivity=xe}),E("Invert look up and down",t.invertY,xe=>{t.invertY=xe}),Ie("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,xe=>{t.quality=xe,S.shadowMap.enabled=xe!=="low",P=1,I=!1,C=0,N(),s()}),E("Reduce motion",t.reducedMotion,xe=>{t.reducedMotion=xe}),Ge("div",{class:"toki-row"},[ge("toki-back","Back",()=>me(Fe),!0)])]);else{const xe=[["Move",L_[0][1],"Left stick"],["Look",L_[1][1],"Right stick"],...ne.map(Y=>[n.actions[Y],I_[Y].keyboard,I_[Y].controller]),["Pause","Esc or P","Start"]];J=Ge("div",{class:"toki-panel"},[Ge("h2",{text:"Controls"}),Ge("table",{class:"toki-table"},[Ge("thead",{},[Ge("tr",{},[Ge("th",{text:""}),Ge("th",{text:"Keyboard and mouse"}),Ge("th",{text:"Controller"})])]),Ge("tbody",{},xe.map(([Y,Pe,Ye])=>Ge("tr",{},[Ge("th",{text:Y}),Ge("td",{text:Pe}),Ge("td",{text:Ye})])))]),Ge("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ge("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ge("div",{class:"toki-row"},[ge("toki-back","Back",()=>me(Fe),!0)])])}w.replaceChildren(J),w.scrollTop=0,Tt(J.querySelector(".toki-primary"))}const de=()=>{var xe;const U=e.clientWidth||1,J=e.clientHeight||1;N(),S.setSize(U,J,!1),ue.camera.aspect=U/J,ue.camera.updateProjectionMatrix(),c.width=U,c.height=J,$=null,we=!0,(xe=ue.resize)==null||xe.call(ue,U,J)};new ResizeObserver(de).observe(e),de();const Re=new R,Te=new R;let ie=nc;const fe=()=>{const U=ue.scene,J={...nc,environment:U.environment!==null,fog:U.fog!==null,post:typeof ue.render=="function"};return U.traverseVisible(xe=>{if(xe instanceof Nh){J.lights+=1,xe.castShadow&&(J.shadowLights+=1);return}if(!(xe instanceof ot))return;J.meshes+=1,xe.castShadow&&(J.casters+=1);const Y=Array.isArray(xe.material)?xe.material[0]:xe.material;Y&&(Y instanceof ht?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),(J.environment||Y.envMap)&&(J.reflecting+=1)):Y instanceof AT||Y instanceof TT||Y instanceof Nv?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),!(Y instanceof Nv)&&Y.envMap&&(J.reflecting+=1)):Y instanceof $s?J.unlit+=1:J.custom+=1)}),J},Le=[];let D=performance.now(),pe=0,ae=0;const Ue=U=>{var it;const J=(U-D)/1e3;D=U;const xe=Math.min(Math.max(J,0),1/20);if(ae+=1,we){we=!1;const dt=Se.layout();for(const $t of He)$t(dt)}be==="playing"?(le.beginFrame(xe),ue.update(xe,le),Xe+=1,Oe+=xe):(be==="title"||be==="ended")&&((it=ue.idle)==null||it.call(ue,xe)),S.info.reset(),ue.render?ue.render(S):S.render(ue.scene,ue.camera);const Y=J>.25;be!=="paused"&&!Y&&(Le.push(J),Le.length>90&&Le.shift());const Pe=Le.reduce((dt,$t)=>dt+$t,0)/Math.max(1,Le.length),Ye=Pe>0?1/Pe:0;if(ae%6===0&&W.state==="running"){z.getFloatTimeDomainData(j);let dt=0;for(let $t=0;$t<j.length;$t+=1)dt+=j[$t]*j[$t];B=Math.max(B,Math.sqrt(dt/j.length))}if(Y)pe=0;else if(be!=="paused"&&Le.length>=45&&!I){if(C>0)Ye<C*1.1&&(I=!0,P=1,N(),Le.length=0),C=0,pe=0;else if(pe=Ye<50?pe+J:0,pe>1.5&&P>.5){const dt=P===1;dt&&(C=Ye),P=Math.max(.5,P*(dt?.7:.85)),N(),pe=0,Le.length=0}}(ae===2||ae%60===0)&&(ie=fe());const F=ue.snapshot();ue.camera.getWorldPosition(Te),ue.camera.getWorldDirection(Re);const Ae={phase:be,score:Math.max(0,Math.floor(F.score||0)),progress:Math.min(1,Math.max(0,F.progress||0)),health:Math.min(1,Math.max(0,F.health??1)),stats:F.stats||{},tick:Xe,runSeconds:Oe,fps:Ye,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ie,audioPeak:B,camera:[Te.x,Te.y,Te.z],yaw:Math.atan2(Re.x,Re.z),pitch:Math.asin(Math.max(-1,Math.min(1,Re.y))),device:le.device};An.report(Ae),ae===2&&An.ready(),window.requestAnimationFrame(Ue)};me("title"),window.requestAnimationFrame(Ue)}function qP(){const n=Qa.useRef(null),e=Qa.useRef(!1);return Qa.useEffect(()=>{e.current||!n.current||(e.current=!0,YP(OP,n.current))},[]),Y_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Zy(document.getElementById("root")).render(Y_.jsx(qP,{}));
