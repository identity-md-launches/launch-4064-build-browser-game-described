(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var S_={exports:{}},nh={},w_={exports:{}},dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zl=Symbol.for("react.element"),W1=Symbol.for("react.portal"),X1=Symbol.for("react.fragment"),Y1=Symbol.for("react.strict_mode"),q1=Symbol.for("react.profiler"),$1=Symbol.for("react.provider"),K1=Symbol.for("react.context"),Z1=Symbol.for("react.forward_ref"),J1=Symbol.for("react.suspense"),Q1=Symbol.for("react.memo"),j1=Symbol.for("react.lazy"),C0=Symbol.iterator;function eM(n){return n===null||typeof n!="object"?null:(n=C0&&n[C0]||n["@@iterator"],typeof n=="function"?n:null)}var E_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T_=Object.assign,A_={};function ua(n,e,t){this.props=n,this.context=e,this.refs=A_,this.updater=t||E_}ua.prototype.isReactComponent={};ua.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ua.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function b_(){}b_.prototype=ua.prototype;function Gp(n,e,t){this.props=n,this.context=e,this.refs=A_,this.updater=t||E_}var Vp=Gp.prototype=new b_;Vp.constructor=Gp;T_(Vp,ua.prototype);Vp.isPureReactComponent=!0;var R0=Array.isArray,C_=Object.prototype.hasOwnProperty,Wp={current:null},R_={key:!0,ref:!0,__self:!0,__source:!0};function P_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)C_.call(e,i)&&!R_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:zl,type:n,key:s,ref:o,props:r,_owner:Wp.current}}function tM(n,e){return{$$typeof:zl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Xp(n){return typeof n=="object"&&n!==null&&n.$$typeof===zl}function nM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var P0=/\/+/g;function Ph(n,e){return typeof n=="object"&&n!==null&&n.key!=null?nM(""+n.key):e.toString(36)}function Ku(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case zl:case W1:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Ph(o,0):i,R0(r)?(t="",n!=null&&(t=n.replace(P0,"$&/")+"/"),Ku(r,e,t,"",function(u){return u})):r!=null&&(Xp(r)&&(r=tM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(P0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",R0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Ph(s,a);o+=Ku(s,e,t,l,r)}else if(l=eM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Ph(s,a++),o+=Ku(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Yl(n,e,t){if(n==null)return n;var i=[],r=0;return Ku(n,i,"","",function(s){return e.call(t,s,r++)}),i}function iM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Xn={current:null},Zu={transition:null},rM={ReactCurrentDispatcher:Xn,ReactCurrentBatchConfig:Zu,ReactCurrentOwner:Wp};function L_(){throw Error("act(...) is not supported in production builds of React.")}dt.Children={map:Yl,forEach:function(n,e,t){Yl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Yl(n,function(){e++}),e},toArray:function(n){return Yl(n,function(e){return e})||[]},only:function(n){if(!Xp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};dt.Component=ua;dt.Fragment=X1;dt.Profiler=q1;dt.PureComponent=Gp;dt.StrictMode=Y1;dt.Suspense=J1;dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rM;dt.act=L_;dt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=T_({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Wp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)C_.call(e,l)&&!R_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:zl,type:n.type,key:r,ref:s,props:i,_owner:o}};dt.createContext=function(n){return n={$$typeof:K1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:$1,_context:n},n.Consumer=n};dt.createElement=P_;dt.createFactory=function(n){var e=P_.bind(null,n);return e.type=n,e};dt.createRef=function(){return{current:null}};dt.forwardRef=function(n){return{$$typeof:Z1,render:n}};dt.isValidElement=Xp;dt.lazy=function(n){return{$$typeof:j1,_payload:{_status:-1,_result:n},_init:iM}};dt.memo=function(n,e){return{$$typeof:Q1,type:n,compare:e===void 0?null:e}};dt.startTransition=function(n){var e=Zu.transition;Zu.transition={};try{n()}finally{Zu.transition=e}};dt.unstable_act=L_;dt.useCallback=function(n,e){return Xn.current.useCallback(n,e)};dt.useContext=function(n){return Xn.current.useContext(n)};dt.useDebugValue=function(){};dt.useDeferredValue=function(n){return Xn.current.useDeferredValue(n)};dt.useEffect=function(n,e){return Xn.current.useEffect(n,e)};dt.useId=function(){return Xn.current.useId()};dt.useImperativeHandle=function(n,e,t){return Xn.current.useImperativeHandle(n,e,t)};dt.useInsertionEffect=function(n,e){return Xn.current.useInsertionEffect(n,e)};dt.useLayoutEffect=function(n,e){return Xn.current.useLayoutEffect(n,e)};dt.useMemo=function(n,e){return Xn.current.useMemo(n,e)};dt.useReducer=function(n,e,t){return Xn.current.useReducer(n,e,t)};dt.useRef=function(n){return Xn.current.useRef(n)};dt.useState=function(n){return Xn.current.useState(n)};dt.useSyncExternalStore=function(n,e,t){return Xn.current.useSyncExternalStore(n,e,t)};dt.useTransition=function(){return Xn.current.useTransition()};dt.version="18.3.1";w_.exports=dt;var $a=w_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sM=$a,oM=Symbol.for("react.element"),aM=Symbol.for("react.fragment"),lM=Object.prototype.hasOwnProperty,uM=sM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,cM={key:!0,ref:!0,__self:!0,__source:!0};function I_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)lM.call(e,i)&&!cM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:oM,type:n,key:s,ref:o,props:r,_owner:uM.current}}nh.Fragment=aM;nh.jsx=I_;nh.jsxs=I_;S_.exports=nh;var N_=S_.exports;const Ju={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},hM="arcade-sdk",fM="arcade-host",D_=2,qf=/^[a-z][a-z0-9-]{1,23}$/,U_=4096;let Qu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Ju,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},L0=!1,$f=new Set,Kf="",Zf=null,Ka=!1,Jf=null,za=!1,ju="",ka=null;function bs(n){window.parent!==window&&window.parent.postMessage({ns:hM,v:D_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==fM||e.v!==D_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?($f=new Set(e.owned.filter(t=>typeof t=="string"&&qf.test(t))),typeof e.saved=="string"&&e.saved.length<=U_&&(Kf=e.saved),za=e.store===!0,ju=typeof e.coin=="string"&&qf.test(e.coin)?e.coin:"",ka==null||ka(),ka=null):e.type==="continue"&&Ka&&Zf?(Ka=!1,Zf()):e.type==="pause"&&Jf&&Jf())});function dM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ka=()=>{window.clearTimeout(t),e()},bs({type:"hello"})})}const En={ready(){L0||(L0=!0,bs({type:"ready"}))},gameplayStart(){Ka=!1,bs({type:"gameplayStart"})},gameOver(n,e){Ka=!e,bs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Qu=n},owns(n){return $f.has(n)},setOwnedForPreview(n){$f=new Set(n.filter(e=>qf.test(e)))},onContinue(n){Zf=n},onPause(n){Jf=n},hasStore(){return za},hasContinue(){return za&&ju!==""},openStore(){za&&bs({type:"store"})},offerContinue(){za&&ju&&Ka&&bs({type:"store",item:ju})},loadSaved(){return Kf},save(n){n.length>U_||(Kf=n,bs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Qu,stats:{...Qu.stats},camera:[...Qu.camera]}),writable:!1,configurable:!1});var F_={exports:{}},di={},O_={exports:{}},z_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(z,B){var X=z.length;z.push(B);e:for(;0<X;){var q=X-1>>>1,re=z[q];if(0<r(re,B))z[q]=B,z[X]=re,X=q;else break e}}function t(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var B=z[0],X=z.pop();if(X!==B){z[0]=X;e:for(var q=0,re=z.length,Me=re>>>1;q<Me;){var Y=2*(q+1)-1,pe=z[Y],Se=Y+1,ce=z[Se];if(0>r(pe,X))Se<re&&0>r(ce,pe)?(z[q]=ce,z[Se]=X,q=Se):(z[q]=pe,z[Y]=X,q=Y);else if(Se<re&&0>r(ce,X))z[q]=ce,z[Se]=X,q=Se;else break e}}return B}function r(z,B){var X=z.sortIndex-B.sortIndex;return X!==0?X:z.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],h=1,f=null,c=3,d=!1,m=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(z){for(var B=t(u);B!==null;){if(B.callback===null)i(u);else if(B.startTime<=z)i(u),B.sortIndex=B.expirationTime,e(l,B);else break;B=t(u)}}function y(z){if(x=!1,_(z),!m)if(t(l)!==null)m=!0,O(E);else{var B=t(u);B!==null&&U(y,B.startTime-z)}}function E(z,B){m=!1,x&&(x=!1,p(S),S=-1),d=!0;var X=c;try{for(_(B),f=t(l);f!==null&&(!(f.expirationTime>B)||z&&!N());){var q=f.callback;if(typeof q=="function"){f.callback=null,c=f.priorityLevel;var re=q(f.expirationTime<=B);B=n.unstable_now(),typeof re=="function"?f.callback=re:f===t(l)&&i(l),_(B)}else i(l);f=t(l)}if(f!==null)var Me=!0;else{var Y=t(u);Y!==null&&U(y,Y.startTime-B),Me=!1}return Me}finally{f=null,c=X,d=!1}}var w=!1,M=null,S=-1,L=5,b=-1;function N(){return!(n.unstable_now()-b<L)}function D(){if(M!==null){var z=n.unstable_now();b=z;var B=!0;try{B=M(!0,z)}finally{B?W():(w=!1,M=null)}}else w=!1}var W;if(typeof g=="function")W=function(){g(D)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,G=F.port2;F.port1.onmessage=D,W=function(){G.postMessage(null)}}else W=function(){v(D,0)};function O(z){M=z,w||(w=!0,W())}function U(z,B){S=v(function(){z(n.unstable_now())},B)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(z){z.callback=null},n.unstable_continueExecution=function(){m||d||(m=!0,O(E))},n.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<z?Math.floor(1e3/z):5},n.unstable_getCurrentPriorityLevel=function(){return c},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(z){switch(c){case 1:case 2:case 3:var B=3;break;default:B=c}var X=c;c=B;try{return z()}finally{c=X}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(z,B){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var X=c;c=z;try{return B()}finally{c=X}},n.unstable_scheduleCallback=function(z,B,X){var q=n.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?q+X:q):X=q,z){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=X+re,z={id:h++,callback:B,priorityLevel:z,startTime:X,expirationTime:re,sortIndex:-1},X>q?(z.sortIndex=X,e(u,z),t(l)===null&&z===t(u)&&(x?(p(S),S=-1):x=!0,U(y,X-q))):(z.sortIndex=re,e(l,z),m||d||(m=!0,O(E))),z},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(z){var B=c;return function(){var X=c;c=B;try{return z.apply(this,arguments)}finally{c=X}}}})(z_);O_.exports=z_;var pM=O_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mM=$a,fi=pM;function Ae(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var k_=new Set,ll={};function Ks(n,e){qo(n,e),qo(n+"Capture",e)}function qo(n,e){for(ll[n]=e,n=0;n<e.length;n++)k_.add(e[n])}var Tr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qf=Object.prototype.hasOwnProperty,gM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,I0={},N0={};function vM(n){return Qf.call(N0,n)?!0:Qf.call(I0,n)?!1:gM.test(n)?N0[n]=!0:(I0[n]=!0,!1)}function _M(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function xM(n,e,t,i){if(e===null||typeof e>"u"||_M(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Yn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var yn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){yn[n]=new Yn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];yn[e]=new Yn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){yn[n]=new Yn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){yn[n]=new Yn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){yn[n]=new Yn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){yn[n]=new Yn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){yn[n]=new Yn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){yn[n]=new Yn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){yn[n]=new Yn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Yp=/[\-:]([a-z])/g;function qp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Yp,qp);yn[e]=new Yn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Yp,qp);yn[e]=new Yn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Yp,qp);yn[e]=new Yn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){yn[n]=new Yn(n,1,!1,n.toLowerCase(),null,!1,!1)});yn.xlinkHref=new Yn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){yn[n]=new Yn(n,1,!1,n.toLowerCase(),null,!0,!0)});function $p(n,e,t,i){var r=yn.hasOwnProperty(e)?yn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(xM(e,t,r,i)&&(t=null),i||r===null?vM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Rr=mM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ql=Symbol.for("react.element"),Ao=Symbol.for("react.portal"),bo=Symbol.for("react.fragment"),Kp=Symbol.for("react.strict_mode"),jf=Symbol.for("react.profiler"),B_=Symbol.for("react.provider"),H_=Symbol.for("react.context"),Zp=Symbol.for("react.forward_ref"),ed=Symbol.for("react.suspense"),td=Symbol.for("react.suspense_list"),Jp=Symbol.for("react.memo"),Xr=Symbol.for("react.lazy"),G_=Symbol.for("react.offscreen"),D0=Symbol.iterator;function va(n){return n===null||typeof n!="object"?null:(n=D0&&n[D0]||n["@@iterator"],typeof n=="function"?n:null)}var Xt=Object.assign,Lh;function Ba(n){if(Lh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Lh=e&&e[1]||""}return`
`+Lh+n}var Ih=!1;function Nh(n,e){if(!n||Ih)return"";Ih=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Ih=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ba(n):""}function yM(n){switch(n.tag){case 5:return Ba(n.type);case 16:return Ba("Lazy");case 13:return Ba("Suspense");case 19:return Ba("SuspenseList");case 0:case 2:case 15:return n=Nh(n.type,!1),n;case 11:return n=Nh(n.type.render,!1),n;case 1:return n=Nh(n.type,!0),n;default:return""}}function nd(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case bo:return"Fragment";case Ao:return"Portal";case jf:return"Profiler";case Kp:return"StrictMode";case ed:return"Suspense";case td:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H_:return(n.displayName||"Context")+".Consumer";case B_:return(n._context.displayName||"Context")+".Provider";case Zp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Jp:return e=n.displayName||null,e!==null?e:nd(n.type)||"Memo";case Xr:e=n._payload,n=n._init;try{return nd(n(e))}catch{}}return null}function MM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return nd(e);case 8:return e===Kp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function hs(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function V_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function SM(n){var e=V_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function $l(n){n._valueTracker||(n._valueTracker=SM(n))}function W_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=V_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function xc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function id(n,e){var t=e.checked;return Xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function U0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=hs(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function X_(n,e){e=e.checked,e!=null&&$p(n,"checked",e,!1)}function rd(n,e){X_(n,e);var t=hs(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?sd(n,e.type,t):e.hasOwnProperty("defaultValue")&&sd(n,e.type,hs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function F0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function sd(n,e,t){(e!=="number"||xc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ha=Array.isArray;function zo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+hs(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function od(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ae(91));return Xt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function O0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Ae(92));if(Ha(t)){if(1<t.length)throw Error(Ae(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:hs(t)}}function Y_(n,e){var t=hs(e.value),i=hs(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function z0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function q_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ad(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?q_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Kl,$_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Kl=Kl||document.createElement("div"),Kl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Kl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ul(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Za={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},wM=["Webkit","ms","Moz","O"];Object.keys(Za).forEach(function(n){wM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Za[e]=Za[n]})});function K_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Za.hasOwnProperty(n)&&Za[n]?(""+e).trim():e+"px"}function Z_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=K_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var EM=Xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ld(n,e){if(e){if(EM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ae(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ae(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ae(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ae(62))}}function ud(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cd=null;function Qp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var hd=null,ko=null,Bo=null;function k0(n){if(n=Hl(n)){if(typeof hd!="function")throw Error(Ae(280));var e=n.stateNode;e&&(e=ah(e),hd(n.stateNode,n.type,e))}}function J_(n){ko?Bo?Bo.push(n):Bo=[n]:ko=n}function Q_(){if(ko){var n=ko,e=Bo;if(Bo=ko=null,k0(n),e)for(n=0;n<e.length;n++)k0(e[n])}}function j_(n,e){return n(e)}function ex(){}var Dh=!1;function tx(n,e,t){if(Dh)return n(e,t);Dh=!0;try{return j_(n,e,t)}finally{Dh=!1,(ko!==null||Bo!==null)&&(ex(),Q_())}}function cl(n,e){var t=n.stateNode;if(t===null)return null;var i=ah(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Ae(231,e,typeof t));return t}var fd=!1;if(Tr)try{var _a={};Object.defineProperty(_a,"passive",{get:function(){fd=!0}}),window.addEventListener("test",_a,_a),window.removeEventListener("test",_a,_a)}catch{fd=!1}function TM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(h){this.onError(h)}}var Ja=!1,yc=null,Mc=!1,dd=null,AM={onError:function(n){Ja=!0,yc=n}};function bM(n,e,t,i,r,s,o,a,l){Ja=!1,yc=null,TM.apply(AM,arguments)}function CM(n,e,t,i,r,s,o,a,l){if(bM.apply(this,arguments),Ja){if(Ja){var u=yc;Ja=!1,yc=null}else throw Error(Ae(198));Mc||(Mc=!0,dd=u)}}function Zs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function nx(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function B0(n){if(Zs(n)!==n)throw Error(Ae(188))}function RM(n){var e=n.alternate;if(!e){if(e=Zs(n),e===null)throw Error(Ae(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return B0(r),n;if(s===i)return B0(r),e;s=s.sibling}throw Error(Ae(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Ae(189))}}if(t.alternate!==i)throw Error(Ae(190))}if(t.tag!==3)throw Error(Ae(188));return t.stateNode.current===t?n:e}function ix(n){return n=RM(n),n!==null?rx(n):null}function rx(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=rx(n);if(e!==null)return e;n=n.sibling}return null}var sx=fi.unstable_scheduleCallback,H0=fi.unstable_cancelCallback,PM=fi.unstable_shouldYield,LM=fi.unstable_requestPaint,Jt=fi.unstable_now,IM=fi.unstable_getCurrentPriorityLevel,jp=fi.unstable_ImmediatePriority,ox=fi.unstable_UserBlockingPriority,Sc=fi.unstable_NormalPriority,NM=fi.unstable_LowPriority,ax=fi.unstable_IdlePriority,ih=null,nr=null;function DM(n){if(nr&&typeof nr.onCommitFiberRoot=="function")try{nr.onCommitFiberRoot(ih,n,void 0,(n.current.flags&128)===128)}catch{}}var Hi=Math.clz32?Math.clz32:OM,UM=Math.log,FM=Math.LN2;function OM(n){return n>>>=0,n===0?32:31-(UM(n)/FM|0)|0}var Zl=64,Jl=4194304;function Ga(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function wc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Ga(a):(s&=o,s!==0&&(i=Ga(s)))}else o=t&~r,o!==0?i=Ga(o):s!==0&&(i=Ga(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Hi(e),r=1<<t,i|=n[t],e&=~r;return i}function zM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Hi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=zM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function pd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function lx(){var n=Zl;return Zl<<=1,!(Zl&4194240)&&(Zl=64),n}function Uh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function kl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Hi(e),n[e]=t}function BM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Hi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function em(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Hi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var At=0;function ux(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var cx,tm,hx,fx,dx,md=!1,Ql=[],ns=null,is=null,rs=null,hl=new Map,fl=new Map,$r=[],HM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function G0(n,e){switch(n){case"focusin":case"focusout":ns=null;break;case"dragenter":case"dragleave":is=null;break;case"mouseover":case"mouseout":rs=null;break;case"pointerover":case"pointerout":hl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":fl.delete(e.pointerId)}}function xa(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Hl(e),e!==null&&tm(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function GM(n,e,t,i,r){switch(e){case"focusin":return ns=xa(ns,n,e,t,i,r),!0;case"dragenter":return is=xa(is,n,e,t,i,r),!0;case"mouseover":return rs=xa(rs,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return hl.set(s,xa(hl.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,fl.set(s,xa(fl.get(s)||null,n,e,t,i,r)),!0}return!1}function px(n){var e=Is(n.target);if(e!==null){var t=Zs(e);if(t!==null){if(e=t.tag,e===13){if(e=nx(t),e!==null){n.blockedOn=e,dx(n.priority,function(){hx(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ec(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=gd(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);cd=i,t.target.dispatchEvent(i),cd=null}else return e=Hl(t),e!==null&&tm(e),n.blockedOn=t,!1;e.shift()}return!0}function V0(n,e,t){ec(n)&&t.delete(e)}function VM(){md=!1,ns!==null&&ec(ns)&&(ns=null),is!==null&&ec(is)&&(is=null),rs!==null&&ec(rs)&&(rs=null),hl.forEach(V0),fl.forEach(V0)}function ya(n,e){n.blockedOn===e&&(n.blockedOn=null,md||(md=!0,fi.unstable_scheduleCallback(fi.unstable_NormalPriority,VM)))}function dl(n){function e(r){return ya(r,n)}if(0<Ql.length){ya(Ql[0],n);for(var t=1;t<Ql.length;t++){var i=Ql[t];i.blockedOn===n&&(i.blockedOn=null)}}for(ns!==null&&ya(ns,n),is!==null&&ya(is,n),rs!==null&&ya(rs,n),hl.forEach(e),fl.forEach(e),t=0;t<$r.length;t++)i=$r[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<$r.length&&(t=$r[0],t.blockedOn===null);)px(t),t.blockedOn===null&&$r.shift()}var Ho=Rr.ReactCurrentBatchConfig,Ec=!0;function WM(n,e,t,i){var r=At,s=Ho.transition;Ho.transition=null;try{At=1,nm(n,e,t,i)}finally{At=r,Ho.transition=s}}function XM(n,e,t,i){var r=At,s=Ho.transition;Ho.transition=null;try{At=4,nm(n,e,t,i)}finally{At=r,Ho.transition=s}}function nm(n,e,t,i){if(Ec){var r=gd(n,e,t,i);if(r===null)Xh(n,e,i,Tc,t),G0(n,i);else if(GM(r,n,e,t,i))i.stopPropagation();else if(G0(n,i),e&4&&-1<HM.indexOf(n)){for(;r!==null;){var s=Hl(r);if(s!==null&&cx(s),s=gd(n,e,t,i),s===null&&Xh(n,e,i,Tc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Xh(n,e,i,null,t)}}var Tc=null;function gd(n,e,t,i){if(Tc=null,n=Qp(i),n=Is(n),n!==null)if(e=Zs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=nx(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Tc=n,null}function mx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(IM()){case jp:return 1;case ox:return 4;case Sc:case NM:return 16;case ax:return 536870912;default:return 16}default:return 16}}var Qr=null,im=null,tc=null;function gx(){if(tc)return tc;var n,e=im,t=e.length,i,r="value"in Qr?Qr.value:Qr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return tc=r.slice(n,1<i?1-i:void 0)}function nc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function jl(){return!0}function W0(){return!1}function pi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?jl:W0,this.isPropagationStopped=W0,this}return Xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=jl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=jl)},persist:function(){},isPersistent:jl}),e}var ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rm=pi(ca),Bl=Xt({},ca,{view:0,detail:0}),YM=pi(Bl),Fh,Oh,Ma,rh=Xt({},Bl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sm,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ma&&(Ma&&n.type==="mousemove"?(Fh=n.screenX-Ma.screenX,Oh=n.screenY-Ma.screenY):Oh=Fh=0,Ma=n),Fh)},movementY:function(n){return"movementY"in n?n.movementY:Oh}}),X0=pi(rh),qM=Xt({},rh,{dataTransfer:0}),$M=pi(qM),KM=Xt({},Bl,{relatedTarget:0}),zh=pi(KM),ZM=Xt({},ca,{animationName:0,elapsedTime:0,pseudoElement:0}),JM=pi(ZM),QM=Xt({},ca,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),jM=pi(QM),eS=Xt({},ca,{data:0}),Y0=pi(eS),tS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=iS[n])?!!e[n]:!1}function sm(){return rS}var sS=Xt({},Bl,{key:function(n){if(n.key){var e=tS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=nc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?nS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sm,charCode:function(n){return n.type==="keypress"?nc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?nc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),oS=pi(sS),aS=Xt({},rh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),q0=pi(aS),lS=Xt({},Bl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sm}),uS=pi(lS),cS=Xt({},ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),hS=pi(cS),fS=Xt({},rh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),dS=pi(fS),pS=[9,13,27,32],om=Tr&&"CompositionEvent"in window,Qa=null;Tr&&"documentMode"in document&&(Qa=document.documentMode);var mS=Tr&&"TextEvent"in window&&!Qa,vx=Tr&&(!om||Qa&&8<Qa&&11>=Qa),$0=" ",K0=!1;function _x(n,e){switch(n){case"keyup":return pS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Co=!1;function gS(n,e){switch(n){case"compositionend":return xx(e);case"keypress":return e.which!==32?null:(K0=!0,$0);case"textInput":return n=e.data,n===$0&&K0?null:n;default:return null}}function vS(n,e){if(Co)return n==="compositionend"||!om&&_x(n,e)?(n=gx(),tc=im=Qr=null,Co=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return vx&&e.locale!=="ko"?null:e.data;default:return null}}var _S={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Z0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!_S[n.type]:e==="textarea"}function yx(n,e,t,i){J_(i),e=Ac(e,"onChange"),0<e.length&&(t=new rm("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ja=null,pl=null;function xS(n){Lx(n,0)}function sh(n){var e=Lo(n);if(W_(e))return n}function yS(n,e){if(n==="change")return e}var Mx=!1;if(Tr){var kh;if(Tr){var Bh="oninput"in document;if(!Bh){var J0=document.createElement("div");J0.setAttribute("oninput","return;"),Bh=typeof J0.oninput=="function"}kh=Bh}else kh=!1;Mx=kh&&(!document.documentMode||9<document.documentMode)}function Q0(){ja&&(ja.detachEvent("onpropertychange",Sx),pl=ja=null)}function Sx(n){if(n.propertyName==="value"&&sh(pl)){var e=[];yx(e,pl,n,Qp(n)),tx(xS,e)}}function MS(n,e,t){n==="focusin"?(Q0(),ja=e,pl=t,ja.attachEvent("onpropertychange",Sx)):n==="focusout"&&Q0()}function SS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return sh(pl)}function wS(n,e){if(n==="click")return sh(e)}function ES(n,e){if(n==="input"||n==="change")return sh(e)}function TS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Vi=typeof Object.is=="function"?Object.is:TS;function ml(n,e){if(Vi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Qf.call(e,r)||!Vi(n[r],e[r]))return!1}return!0}function j0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function eg(n,e){var t=j0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=j0(t)}}function wx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?wx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Ex(){for(var n=window,e=xc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=xc(n.document)}return e}function am(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function AS(n){var e=Ex(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&wx(t.ownerDocument.documentElement,t)){if(i!==null&&am(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=eg(t,s);var o=eg(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var bS=Tr&&"documentMode"in document&&11>=document.documentMode,Ro=null,vd=null,el=null,_d=!1;function tg(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;_d||Ro==null||Ro!==xc(i)||(i=Ro,"selectionStart"in i&&am(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),el&&ml(el,i)||(el=i,i=Ac(vd,"onSelect"),0<i.length&&(e=new rm("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ro)))}function eu(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Po={animationend:eu("Animation","AnimationEnd"),animationiteration:eu("Animation","AnimationIteration"),animationstart:eu("Animation","AnimationStart"),transitionend:eu("Transition","TransitionEnd")},Hh={},Tx={};Tr&&(Tx=document.createElement("div").style,"AnimationEvent"in window||(delete Po.animationend.animation,delete Po.animationiteration.animation,delete Po.animationstart.animation),"TransitionEvent"in window||delete Po.transitionend.transition);function oh(n){if(Hh[n])return Hh[n];if(!Po[n])return n;var e=Po[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Tx)return Hh[n]=e[t];return n}var Ax=oh("animationend"),bx=oh("animationiteration"),Cx=oh("animationstart"),Rx=oh("transitionend"),Px=new Map,ng="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ms(n,e){Px.set(n,e),Ks(e,[n])}for(var Gh=0;Gh<ng.length;Gh++){var Vh=ng[Gh],CS=Vh.toLowerCase(),RS=Vh[0].toUpperCase()+Vh.slice(1);ms(CS,"on"+RS)}ms(Ax,"onAnimationEnd");ms(bx,"onAnimationIteration");ms(Cx,"onAnimationStart");ms("dblclick","onDoubleClick");ms("focusin","onFocus");ms("focusout","onBlur");ms(Rx,"onTransitionEnd");qo("onMouseEnter",["mouseout","mouseover"]);qo("onMouseLeave",["mouseout","mouseover"]);qo("onPointerEnter",["pointerout","pointerover"]);qo("onPointerLeave",["pointerout","pointerover"]);Ks("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ks("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ks("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ks("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ks("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ks("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Va="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),PS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Va));function ig(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,CM(i,e,void 0,n),n.currentTarget=null}function Lx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;ig(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;ig(r,a,u),s=l}}}if(Mc)throw n=dd,Mc=!1,dd=null,n}function Dt(n,e){var t=e[wd];t===void 0&&(t=e[wd]=new Set);var i=n+"__bubble";t.has(i)||(Ix(e,n,2,!1),t.add(i))}function Wh(n,e,t){var i=0;e&&(i|=4),Ix(t,n,i,e)}var tu="_reactListening"+Math.random().toString(36).slice(2);function gl(n){if(!n[tu]){n[tu]=!0,k_.forEach(function(t){t!=="selectionchange"&&(PS.has(t)||Wh(t,!1,n),Wh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[tu]||(e[tu]=!0,Wh("selectionchange",!1,e))}}function Ix(n,e,t,i){switch(mx(e)){case 1:var r=WM;break;case 4:r=XM;break;default:r=nm}t=r.bind(null,e,t,n),r=void 0,!fd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Xh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Is(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}tx(function(){var u=s,h=Qp(t),f=[];e:{var c=Px.get(n);if(c!==void 0){var d=rm,m=n;switch(n){case"keypress":if(nc(t)===0)break e;case"keydown":case"keyup":d=oS;break;case"focusin":m="focus",d=zh;break;case"focusout":m="blur",d=zh;break;case"beforeblur":case"afterblur":d=zh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=X0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=$M;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=uS;break;case Ax:case bx:case Cx:d=JM;break;case Rx:d=hS;break;case"scroll":d=YM;break;case"wheel":d=dS;break;case"copy":case"cut":case"paste":d=jM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=q0}var x=(e&4)!==0,v=!x&&n==="scroll",p=x?c!==null?c+"Capture":null:c;x=[];for(var g=u,_;g!==null;){_=g;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,p!==null&&(y=cl(g,p),y!=null&&x.push(vl(g,y,_)))),v)break;g=g.return}0<x.length&&(c=new d(c,m,null,t,h),f.push({event:c,listeners:x}))}}if(!(e&7)){e:{if(c=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",c&&t!==cd&&(m=t.relatedTarget||t.fromElement)&&(Is(m)||m[Ar]))break e;if((d||c)&&(c=h.window===h?h:(c=h.ownerDocument)?c.defaultView||c.parentWindow:window,d?(m=t.relatedTarget||t.toElement,d=u,m=m?Is(m):null,m!==null&&(v=Zs(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(d=null,m=u),d!==m)){if(x=X0,y="onMouseLeave",p="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(x=q0,y="onPointerLeave",p="onPointerEnter",g="pointer"),v=d==null?c:Lo(d),_=m==null?c:Lo(m),c=new x(y,g+"leave",d,t,h),c.target=v,c.relatedTarget=_,y=null,Is(h)===u&&(x=new x(p,g+"enter",m,t,h),x.target=_,x.relatedTarget=v,y=x),v=y,d&&m)t:{for(x=d,p=m,g=0,_=x;_;_=js(_))g++;for(_=0,y=p;y;y=js(y))_++;for(;0<g-_;)x=js(x),g--;for(;0<_-g;)p=js(p),_--;for(;g--;){if(x===p||p!==null&&x===p.alternate)break t;x=js(x),p=js(p)}x=null}else x=null;d!==null&&rg(f,c,d,x,!1),m!==null&&v!==null&&rg(f,v,m,x,!0)}}e:{if(c=u?Lo(u):window,d=c.nodeName&&c.nodeName.toLowerCase(),d==="select"||d==="input"&&c.type==="file")var E=yS;else if(Z0(c))if(Mx)E=ES;else{E=SS;var w=MS}else(d=c.nodeName)&&d.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(E=wS);if(E&&(E=E(n,u))){yx(f,E,t,h);break e}w&&w(n,c,u),n==="focusout"&&(w=c._wrapperState)&&w.controlled&&c.type==="number"&&sd(c,"number",c.value)}switch(w=u?Lo(u):window,n){case"focusin":(Z0(w)||w.contentEditable==="true")&&(Ro=w,vd=u,el=null);break;case"focusout":el=vd=Ro=null;break;case"mousedown":_d=!0;break;case"contextmenu":case"mouseup":case"dragend":_d=!1,tg(f,t,h);break;case"selectionchange":if(bS)break;case"keydown":case"keyup":tg(f,t,h)}var M;if(om)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Co?_x(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(vx&&t.locale!=="ko"&&(Co||S!=="onCompositionStart"?S==="onCompositionEnd"&&Co&&(M=gx()):(Qr=h,im="value"in Qr?Qr.value:Qr.textContent,Co=!0)),w=Ac(u,S),0<w.length&&(S=new Y0(S,n,null,t,h),f.push({event:S,listeners:w}),M?S.data=M:(M=xx(t),M!==null&&(S.data=M)))),(M=mS?gS(n,t):vS(n,t))&&(u=Ac(u,"onBeforeInput"),0<u.length&&(h=new Y0("onBeforeInput","beforeinput",null,t,h),f.push({event:h,listeners:u}),h.data=M))}Lx(f,e)})}function vl(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Ac(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=cl(n,t),s!=null&&i.unshift(vl(n,s,r)),s=cl(n,e),s!=null&&i.push(vl(n,s,r))),n=n.return}return i}function js(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function rg(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=cl(t,s),l!=null&&o.unshift(vl(t,l,a))):r||(l=cl(t,s),l!=null&&o.push(vl(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var LS=/\r\n?/g,IS=/\u0000|\uFFFD/g;function sg(n){return(typeof n=="string"?n:""+n).replace(LS,`
`).replace(IS,"")}function nu(n,e,t){if(e=sg(e),sg(n)!==e&&t)throw Error(Ae(425))}function bc(){}var xd=null,yd=null;function Md(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Sd=typeof setTimeout=="function"?setTimeout:void 0,NS=typeof clearTimeout=="function"?clearTimeout:void 0,og=typeof Promise=="function"?Promise:void 0,DS=typeof queueMicrotask=="function"?queueMicrotask:typeof og<"u"?function(n){return og.resolve(null).then(n).catch(US)}:Sd;function US(n){setTimeout(function(){throw n})}function Yh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),dl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);dl(e)}function ss(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function ag(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var ha=Math.random().toString(36).slice(2),er="__reactFiber$"+ha,_l="__reactProps$"+ha,Ar="__reactContainer$"+ha,wd="__reactEvents$"+ha,FS="__reactListeners$"+ha,OS="__reactHandles$"+ha;function Is(n){var e=n[er];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Ar]||t[er]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=ag(n);n!==null;){if(t=n[er])return t;n=ag(n)}return e}n=t,t=n.parentNode}return null}function Hl(n){return n=n[er]||n[Ar],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Lo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Ae(33))}function ah(n){return n[_l]||null}var Ed=[],Io=-1;function gs(n){return{current:n}}function Ut(n){0>Io||(n.current=Ed[Io],Ed[Io]=null,Io--)}function Nt(n,e){Io++,Ed[Io]=n.current,n.current=e}var fs={},Nn=gs(fs),Jn=gs(!1),Bs=fs;function $o(n,e){var t=n.type.contextTypes;if(!t)return fs;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Qn(n){return n=n.childContextTypes,n!=null}function Cc(){Ut(Jn),Ut(Nn)}function lg(n,e,t){if(Nn.current!==fs)throw Error(Ae(168));Nt(Nn,e),Nt(Jn,t)}function Nx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ae(108,MM(n)||"Unknown",r));return Xt({},t,i)}function Rc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||fs,Bs=Nn.current,Nt(Nn,n),Nt(Jn,Jn.current),!0}function ug(n,e,t){var i=n.stateNode;if(!i)throw Error(Ae(169));t?(n=Nx(n,e,Bs),i.__reactInternalMemoizedMergedChildContext=n,Ut(Jn),Ut(Nn),Nt(Nn,n)):Ut(Jn),Nt(Jn,t)}var vr=null,lh=!1,qh=!1;function Dx(n){vr===null?vr=[n]:vr.push(n)}function zS(n){lh=!0,Dx(n)}function vs(){if(!qh&&vr!==null){qh=!0;var n=0,e=At;try{var t=vr;for(At=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}vr=null,lh=!1}catch(r){throw vr!==null&&(vr=vr.slice(n+1)),sx(jp,vs),r}finally{At=e,qh=!1}}return null}var No=[],Do=0,Pc=null,Lc=0,_i=[],xi=0,Hs=null,_r=1,xr="";function Cs(n,e){No[Do++]=Lc,No[Do++]=Pc,Pc=n,Lc=e}function Ux(n,e,t){_i[xi++]=_r,_i[xi++]=xr,_i[xi++]=Hs,Hs=n;var i=_r;n=xr;var r=32-Hi(i)-1;i&=~(1<<r),t+=1;var s=32-Hi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,_r=1<<32-Hi(e)+r|t<<r|i,xr=s+n}else _r=1<<s|t<<r|i,xr=n}function lm(n){n.return!==null&&(Cs(n,1),Ux(n,1,0))}function um(n){for(;n===Pc;)Pc=No[--Do],No[Do]=null,Lc=No[--Do],No[Do]=null;for(;n===Hs;)Hs=_i[--xi],_i[xi]=null,xr=_i[--xi],_i[xi]=null,_r=_i[--xi],_i[xi]=null}var ci=null,ui=null,zt=!1,Oi=null;function Fx(n,e){var t=Mi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function cg(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ci=n,ui=ss(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ci=n,ui=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Hs!==null?{id:_r,overflow:xr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Mi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ci=n,ui=null,!0):!1;default:return!1}}function Td(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Ad(n){if(zt){var e=ui;if(e){var t=e;if(!cg(n,e)){if(Td(n))throw Error(Ae(418));e=ss(t.nextSibling);var i=ci;e&&cg(n,e)?Fx(i,t):(n.flags=n.flags&-4097|2,zt=!1,ci=n)}}else{if(Td(n))throw Error(Ae(418));n.flags=n.flags&-4097|2,zt=!1,ci=n}}}function hg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ci=n}function iu(n){if(n!==ci)return!1;if(!zt)return hg(n),zt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Md(n.type,n.memoizedProps)),e&&(e=ui)){if(Td(n))throw Ox(),Error(Ae(418));for(;e;)Fx(n,e),e=ss(e.nextSibling)}if(hg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Ae(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ui=ss(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ui=null}}else ui=ci?ss(n.stateNode.nextSibling):null;return!0}function Ox(){for(var n=ui;n;)n=ss(n.nextSibling)}function Ko(){ui=ci=null,zt=!1}function cm(n){Oi===null?Oi=[n]:Oi.push(n)}var kS=Rr.ReactCurrentBatchConfig;function Sa(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Ae(309));var i=t.stateNode}if(!i)throw Error(Ae(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Ae(284));if(!t._owner)throw Error(Ae(290,n))}return n}function ru(n,e){throw n=Object.prototype.toString.call(e),Error(Ae(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function fg(n){var e=n._init;return e(n._payload)}function zx(n){function e(p,g){if(n){var _=p.deletions;_===null?(p.deletions=[g],p.flags|=16):_.push(g)}}function t(p,g){if(!n)return null;for(;g!==null;)e(p,g),g=g.sibling;return null}function i(p,g){for(p=new Map;g!==null;)g.key!==null?p.set(g.key,g):p.set(g.index,g),g=g.sibling;return p}function r(p,g){return p=us(p,g),p.index=0,p.sibling=null,p}function s(p,g,_){return p.index=_,n?(_=p.alternate,_!==null?(_=_.index,_<g?(p.flags|=2,g):_):(p.flags|=2,g)):(p.flags|=1048576,g)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,g,_,y){return g===null||g.tag!==6?(g=ef(_,p.mode,y),g.return=p,g):(g=r(g,_),g.return=p,g)}function l(p,g,_,y){var E=_.type;return E===bo?h(p,g,_.props.children,y,_.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Xr&&fg(E)===g.type)?(y=r(g,_.props),y.ref=Sa(p,g,_),y.return=p,y):(y=uc(_.type,_.key,_.props,null,p.mode,y),y.ref=Sa(p,g,_),y.return=p,y)}function u(p,g,_,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=tf(_,p.mode,y),g.return=p,g):(g=r(g,_.children||[]),g.return=p,g)}function h(p,g,_,y,E){return g===null||g.tag!==7?(g=Os(_,p.mode,y,E),g.return=p,g):(g=r(g,_),g.return=p,g)}function f(p,g,_){if(typeof g=="string"&&g!==""||typeof g=="number")return g=ef(""+g,p.mode,_),g.return=p,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ql:return _=uc(g.type,g.key,g.props,null,p.mode,_),_.ref=Sa(p,null,g),_.return=p,_;case Ao:return g=tf(g,p.mode,_),g.return=p,g;case Xr:var y=g._init;return f(p,y(g._payload),_)}if(Ha(g)||va(g))return g=Os(g,p.mode,_,null),g.return=p,g;ru(p,g)}return null}function c(p,g,_,y){var E=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return E!==null?null:a(p,g,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ql:return _.key===E?l(p,g,_,y):null;case Ao:return _.key===E?u(p,g,_,y):null;case Xr:return E=_._init,c(p,g,E(_._payload),y)}if(Ha(_)||va(_))return E!==null?null:h(p,g,_,y,null);ru(p,_)}return null}function d(p,g,_,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(_)||null,a(g,p,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ql:return p=p.get(y.key===null?_:y.key)||null,l(g,p,y,E);case Ao:return p=p.get(y.key===null?_:y.key)||null,u(g,p,y,E);case Xr:var w=y._init;return d(p,g,_,w(y._payload),E)}if(Ha(y)||va(y))return p=p.get(_)||null,h(g,p,y,E,null);ru(g,y)}return null}function m(p,g,_,y){for(var E=null,w=null,M=g,S=g=0,L=null;M!==null&&S<_.length;S++){M.index>S?(L=M,M=null):L=M.sibling;var b=c(p,M,_[S],y);if(b===null){M===null&&(M=L);break}n&&M&&b.alternate===null&&e(p,M),g=s(b,g,S),w===null?E=b:w.sibling=b,w=b,M=L}if(S===_.length)return t(p,M),zt&&Cs(p,S),E;if(M===null){for(;S<_.length;S++)M=f(p,_[S],y),M!==null&&(g=s(M,g,S),w===null?E=M:w.sibling=M,w=M);return zt&&Cs(p,S),E}for(M=i(p,M);S<_.length;S++)L=d(M,p,S,_[S],y),L!==null&&(n&&L.alternate!==null&&M.delete(L.key===null?S:L.key),g=s(L,g,S),w===null?E=L:w.sibling=L,w=L);return n&&M.forEach(function(N){return e(p,N)}),zt&&Cs(p,S),E}function x(p,g,_,y){var E=va(_);if(typeof E!="function")throw Error(Ae(150));if(_=E.call(_),_==null)throw Error(Ae(151));for(var w=E=null,M=g,S=g=0,L=null,b=_.next();M!==null&&!b.done;S++,b=_.next()){M.index>S?(L=M,M=null):L=M.sibling;var N=c(p,M,b.value,y);if(N===null){M===null&&(M=L);break}n&&M&&N.alternate===null&&e(p,M),g=s(N,g,S),w===null?E=N:w.sibling=N,w=N,M=L}if(b.done)return t(p,M),zt&&Cs(p,S),E;if(M===null){for(;!b.done;S++,b=_.next())b=f(p,b.value,y),b!==null&&(g=s(b,g,S),w===null?E=b:w.sibling=b,w=b);return zt&&Cs(p,S),E}for(M=i(p,M);!b.done;S++,b=_.next())b=d(M,p,S,b.value,y),b!==null&&(n&&b.alternate!==null&&M.delete(b.key===null?S:b.key),g=s(b,g,S),w===null?E=b:w.sibling=b,w=b);return n&&M.forEach(function(D){return e(p,D)}),zt&&Cs(p,S),E}function v(p,g,_,y){if(typeof _=="object"&&_!==null&&_.type===bo&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case ql:e:{for(var E=_.key,w=g;w!==null;){if(w.key===E){if(E=_.type,E===bo){if(w.tag===7){t(p,w.sibling),g=r(w,_.props.children),g.return=p,p=g;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Xr&&fg(E)===w.type){t(p,w.sibling),g=r(w,_.props),g.ref=Sa(p,w,_),g.return=p,p=g;break e}t(p,w);break}else e(p,w);w=w.sibling}_.type===bo?(g=Os(_.props.children,p.mode,y,_.key),g.return=p,p=g):(y=uc(_.type,_.key,_.props,null,p.mode,y),y.ref=Sa(p,g,_),y.return=p,p=y)}return o(p);case Ao:e:{for(w=_.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){t(p,g.sibling),g=r(g,_.children||[]),g.return=p,p=g;break e}else{t(p,g);break}else e(p,g);g=g.sibling}g=tf(_,p.mode,y),g.return=p,p=g}return o(p);case Xr:return w=_._init,v(p,g,w(_._payload),y)}if(Ha(_))return m(p,g,_,y);if(va(_))return x(p,g,_,y);ru(p,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,g!==null&&g.tag===6?(t(p,g.sibling),g=r(g,_),g.return=p,p=g):(t(p,g),g=ef(_,p.mode,y),g.return=p,p=g),o(p)):t(p,g)}return v}var Zo=zx(!0),kx=zx(!1),Ic=gs(null),Nc=null,Uo=null,hm=null;function fm(){hm=Uo=Nc=null}function dm(n){var e=Ic.current;Ut(Ic),n._currentValue=e}function bd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Go(n,e){Nc=n,hm=Uo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Zn=!0),n.firstContext=null)}function Ei(n){var e=n._currentValue;if(hm!==n)if(n={context:n,memoizedValue:e,next:null},Uo===null){if(Nc===null)throw Error(Ae(308));Uo=n,Nc.dependencies={lanes:0,firstContext:n}}else Uo=Uo.next=n;return e}var Ns=null;function pm(n){Ns===null?Ns=[n]:Ns.push(n)}function Bx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,pm(e)):(t.next=r.next,r.next=t),e.interleaved=t,br(n,i)}function br(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Yr=!1;function mm(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Hx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Sr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function os(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,St&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,br(n,t)}return r=i.interleaved,r===null?(e.next=e,pm(i)):(e.next=r.next,r.next=e),i.interleaved=e,br(n,t)}function ic(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,em(n,t)}}function dg(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Dc(n,e,t,i){var r=n.updateQueue;Yr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var h=n.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=u:a.next=u,h.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,h=u=l=null,a=s;do{var c=a.lane,d=a.eventTime;if((i&c)===c){h!==null&&(h=h.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,x=a;switch(c=e,d=t,x.tag){case 1:if(m=x.payload,typeof m=="function"){f=m.call(d,f,c);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,c=typeof m=="function"?m.call(d,f,c):m,c==null)break e;f=Xt({},f,c);break e;case 2:Yr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,c=r.effects,c===null?r.effects=[a]:c.push(a))}else d={eventTime:d,lane:c,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(u=h=d,l=f):h=h.next=d,o|=c;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;c=a,a=c.next,c.next=null,r.lastBaseUpdate=c,r.shared.pending=null}}while(!0);if(h===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Vs|=o,n.lanes=o,n.memoizedState=f}}function pg(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Ae(191,r));r.call(i)}}}var Gl={},ir=gs(Gl),xl=gs(Gl),yl=gs(Gl);function Ds(n){if(n===Gl)throw Error(Ae(174));return n}function gm(n,e){switch(Nt(yl,e),Nt(xl,n),Nt(ir,Gl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ad(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=ad(e,n)}Ut(ir),Nt(ir,e)}function Jo(){Ut(ir),Ut(xl),Ut(yl)}function Gx(n){Ds(yl.current);var e=Ds(ir.current),t=ad(e,n.type);e!==t&&(Nt(xl,n),Nt(ir,t))}function vm(n){xl.current===n&&(Ut(ir),Ut(xl))}var Ht=gs(0);function Uc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var $h=[];function _m(){for(var n=0;n<$h.length;n++)$h[n]._workInProgressVersionPrimary=null;$h.length=0}var rc=Rr.ReactCurrentDispatcher,Kh=Rr.ReactCurrentBatchConfig,Gs=0,Wt=null,tn=null,un=null,Fc=!1,tl=!1,Ml=0,BS=0;function Tn(){throw Error(Ae(321))}function xm(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Vi(n[t],e[t]))return!1;return!0}function ym(n,e,t,i,r,s){if(Gs=s,Wt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,rc.current=n===null||n.memoizedState===null?WS:XS,n=t(i,r),tl){s=0;do{if(tl=!1,Ml=0,25<=s)throw Error(Ae(301));s+=1,un=tn=null,e.updateQueue=null,rc.current=YS,n=t(i,r)}while(tl)}if(rc.current=Oc,e=tn!==null&&tn.next!==null,Gs=0,un=tn=Wt=null,Fc=!1,e)throw Error(Ae(300));return n}function Mm(){var n=Ml!==0;return Ml=0,n}function Ji(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?Wt.memoizedState=un=n:un=un.next=n,un}function Ti(){if(tn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=tn.next;var e=un===null?Wt.memoizedState:un.next;if(e!==null)un=e,tn=n;else{if(n===null)throw Error(Ae(310));tn=n,n={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},un===null?Wt.memoizedState=un=n:un=un.next=n}return un}function Sl(n,e){return typeof e=="function"?e(n):e}function Zh(n){var e=Ti(),t=e.queue;if(t===null)throw Error(Ae(311));t.lastRenderedReducer=n;var i=tn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var h=u.lane;if((Gs&h)===h)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var f={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Wt.lanes|=h,Vs|=h}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Vi(i,e.memoizedState)||(Zn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Wt.lanes|=s,Vs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Jh(n){var e=Ti(),t=e.queue;if(t===null)throw Error(Ae(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Vi(s,e.memoizedState)||(Zn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Vx(){}function Wx(n,e){var t=Wt,i=Ti(),r=e(),s=!Vi(i.memoizedState,r);if(s&&(i.memoizedState=r,Zn=!0),i=i.queue,Sm(qx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||un!==null&&un.memoizedState.tag&1){if(t.flags|=2048,wl(9,Yx.bind(null,t,i,r,e),void 0,null),hn===null)throw Error(Ae(349));Gs&30||Xx(t,e,r)}return r}function Xx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Yx(n,e,t,i){e.value=t,e.getSnapshot=i,$x(e)&&Kx(n)}function qx(n,e,t){return t(function(){$x(e)&&Kx(n)})}function $x(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Vi(n,t)}catch{return!0}}function Kx(n){var e=br(n,1);e!==null&&Gi(e,n,1,-1)}function mg(n){var e=Ji();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Sl,lastRenderedState:n},e.queue=n,n=n.dispatch=VS.bind(null,Wt,n),[e.memoizedState,n]}function wl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Zx(){return Ti().memoizedState}function sc(n,e,t,i){var r=Ji();Wt.flags|=n,r.memoizedState=wl(1|e,t,void 0,i===void 0?null:i)}function uh(n,e,t,i){var r=Ti();i=i===void 0?null:i;var s=void 0;if(tn!==null){var o=tn.memoizedState;if(s=o.destroy,i!==null&&xm(i,o.deps)){r.memoizedState=wl(e,t,s,i);return}}Wt.flags|=n,r.memoizedState=wl(1|e,t,s,i)}function gg(n,e){return sc(8390656,8,n,e)}function Sm(n,e){return uh(2048,8,n,e)}function Jx(n,e){return uh(4,2,n,e)}function Qx(n,e){return uh(4,4,n,e)}function jx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function ey(n,e,t){return t=t!=null?t.concat([n]):null,uh(4,4,jx.bind(null,e,n),t)}function wm(){}function ty(n,e){var t=Ti();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&xm(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function ny(n,e){var t=Ti();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&xm(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function iy(n,e,t){return Gs&21?(Vi(t,e)||(t=lx(),Wt.lanes|=t,Vs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Zn=!0),n.memoizedState=t)}function HS(n,e){var t=At;At=t!==0&&4>t?t:4,n(!0);var i=Kh.transition;Kh.transition={};try{n(!1),e()}finally{At=t,Kh.transition=i}}function ry(){return Ti().memoizedState}function GS(n,e,t){var i=ls(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},sy(n))oy(e,t);else if(t=Bx(n,e,t,i),t!==null){var r=Hn();Gi(t,n,i,r),ay(t,e,i)}}function VS(n,e,t){var i=ls(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(sy(n))oy(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Vi(a,o)){var l=e.interleaved;l===null?(r.next=r,pm(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Bx(n,e,r,i),t!==null&&(r=Hn(),Gi(t,n,i,r),ay(t,e,i))}}function sy(n){var e=n.alternate;return n===Wt||e!==null&&e===Wt}function oy(n,e){tl=Fc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function ay(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,em(n,t)}}var Oc={readContext:Ei,useCallback:Tn,useContext:Tn,useEffect:Tn,useImperativeHandle:Tn,useInsertionEffect:Tn,useLayoutEffect:Tn,useMemo:Tn,useReducer:Tn,useRef:Tn,useState:Tn,useDebugValue:Tn,useDeferredValue:Tn,useTransition:Tn,useMutableSource:Tn,useSyncExternalStore:Tn,useId:Tn,unstable_isNewReconciler:!1},WS={readContext:Ei,useCallback:function(n,e){return Ji().memoizedState=[n,e===void 0?null:e],n},useContext:Ei,useEffect:gg,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,sc(4194308,4,jx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return sc(4194308,4,n,e)},useInsertionEffect:function(n,e){return sc(4,2,n,e)},useMemo:function(n,e){var t=Ji();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Ji();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=GS.bind(null,Wt,n),[i.memoizedState,n]},useRef:function(n){var e=Ji();return n={current:n},e.memoizedState=n},useState:mg,useDebugValue:wm,useDeferredValue:function(n){return Ji().memoizedState=n},useTransition:function(){var n=mg(!1),e=n[0];return n=HS.bind(null,n[1]),Ji().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Wt,r=Ji();if(zt){if(t===void 0)throw Error(Ae(407));t=t()}else{if(t=e(),hn===null)throw Error(Ae(349));Gs&30||Xx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,gg(qx.bind(null,i,s,n),[n]),i.flags|=2048,wl(9,Yx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Ji(),e=hn.identifierPrefix;if(zt){var t=xr,i=_r;t=(i&~(1<<32-Hi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ml++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=BS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},XS={readContext:Ei,useCallback:ty,useContext:Ei,useEffect:Sm,useImperativeHandle:ey,useInsertionEffect:Jx,useLayoutEffect:Qx,useMemo:ny,useReducer:Zh,useRef:Zx,useState:function(){return Zh(Sl)},useDebugValue:wm,useDeferredValue:function(n){var e=Ti();return iy(e,tn.memoizedState,n)},useTransition:function(){var n=Zh(Sl)[0],e=Ti().memoizedState;return[n,e]},useMutableSource:Vx,useSyncExternalStore:Wx,useId:ry,unstable_isNewReconciler:!1},YS={readContext:Ei,useCallback:ty,useContext:Ei,useEffect:Sm,useImperativeHandle:ey,useInsertionEffect:Jx,useLayoutEffect:Qx,useMemo:ny,useReducer:Jh,useRef:Zx,useState:function(){return Jh(Sl)},useDebugValue:wm,useDeferredValue:function(n){var e=Ti();return tn===null?e.memoizedState=n:iy(e,tn.memoizedState,n)},useTransition:function(){var n=Jh(Sl)[0],e=Ti().memoizedState;return[n,e]},useMutableSource:Vx,useSyncExternalStore:Wx,useId:ry,unstable_isNewReconciler:!1};function Ui(n,e){if(n&&n.defaultProps){e=Xt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Cd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Xt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var ch={isMounted:function(n){return(n=n._reactInternals)?Zs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=ls(n),s=Sr(i,r);s.payload=e,t!=null&&(s.callback=t),e=os(n,s,r),e!==null&&(Gi(e,n,r,i),ic(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=ls(n),s=Sr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=os(n,s,r),e!==null&&(Gi(e,n,r,i),ic(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Hn(),i=ls(n),r=Sr(t,i);r.tag=2,e!=null&&(r.callback=e),e=os(n,r,i),e!==null&&(Gi(e,n,i,t),ic(e,n,i))}};function vg(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ml(t,i)||!ml(r,s):!0}function ly(n,e,t){var i=!1,r=fs,s=e.contextType;return typeof s=="object"&&s!==null?s=Ei(s):(r=Qn(e)?Bs:Nn.current,i=e.contextTypes,s=(i=i!=null)?$o(n,r):fs),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ch,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function _g(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&ch.enqueueReplaceState(e,e.state,null)}function Rd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},mm(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ei(s):(s=Qn(e)?Bs:Nn.current,r.context=$o(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Cd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&ch.enqueueReplaceState(r,r.state,null),Dc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Qo(n,e){try{var t="",i=e;do t+=yM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Qh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Pd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var qS=typeof WeakMap=="function"?WeakMap:Map;function uy(n,e,t){t=Sr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){kc||(kc=!0,Bd=i),Pd(n,e)},t}function cy(n,e,t){t=Sr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Pd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Pd(n,e),typeof i!="function"&&(as===null?as=new Set([this]):as.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function xg(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new qS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=aw.bind(null,n,e,t),e.then(n,n))}function yg(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Mg(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Sr(-1,1),e.tag=2,os(t,e,1))),t.lanes|=1),n)}var $S=Rr.ReactCurrentOwner,Zn=!1;function Bn(n,e,t,i){e.child=n===null?kx(e,null,t,i):Zo(e,n.child,t,i)}function Sg(n,e,t,i,r){t=t.render;var s=e.ref;return Go(e,r),i=ym(n,e,t,i,s,r),t=Mm(),n!==null&&!Zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Cr(n,e,r)):(zt&&t&&lm(e),e.flags|=1,Bn(n,e,i,r),e.child)}function wg(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Lm(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,hy(n,e,s,i,r)):(n=uc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:ml,t(o,i)&&n.ref===e.ref)return Cr(n,e,r)}return e.flags|=1,n=us(s,i),n.ref=e.ref,n.return=e,e.child=n}function hy(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(ml(s,i)&&n.ref===e.ref)if(Zn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Zn=!0);else return e.lanes=n.lanes,Cr(n,e,r)}return Ld(n,e,t,i,r)}function fy(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(Oo,ri),ri|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Nt(Oo,ri),ri|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Nt(Oo,ri),ri|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Nt(Oo,ri),ri|=i;return Bn(n,e,r,t),e.child}function dy(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Ld(n,e,t,i,r){var s=Qn(t)?Bs:Nn.current;return s=$o(e,s),Go(e,r),t=ym(n,e,t,i,s,r),i=Mm(),n!==null&&!Zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Cr(n,e,r)):(zt&&i&&lm(e),e.flags|=1,Bn(n,e,t,r),e.child)}function Eg(n,e,t,i,r){if(Qn(t)){var s=!0;Rc(e)}else s=!1;if(Go(e,r),e.stateNode===null)oc(n,e),ly(e,t,i),Rd(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=Ei(u):(u=Qn(t)?Bs:Nn.current,u=$o(e,u));var h=t.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&_g(e,o,i,u),Yr=!1;var c=e.memoizedState;o.state=c,Dc(e,i,o,r),l=e.memoizedState,a!==i||c!==l||Jn.current||Yr?(typeof h=="function"&&(Cd(e,t,h,i),l=e.memoizedState),(a=Yr||vg(e,t,a,i,c,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Hx(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ui(e.type,a),o.props=u,f=e.pendingProps,c=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ei(l):(l=Qn(t)?Bs:Nn.current,l=$o(e,l));var d=t.getDerivedStateFromProps;(h=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||c!==l)&&_g(e,o,i,l),Yr=!1,c=e.memoizedState,o.state=c,Dc(e,i,o,r);var m=e.memoizedState;a!==f||c!==m||Jn.current||Yr?(typeof d=="function"&&(Cd(e,t,d,i),m=e.memoizedState),(u=Yr||vg(e,t,u,i,c,m,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&c===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&c===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&c===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&c===n.memoizedState||(e.flags|=1024),i=!1)}return Id(n,e,t,i,s,r)}function Id(n,e,t,i,r,s){dy(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&ug(e,t,!1),Cr(n,e,s);i=e.stateNode,$S.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Zo(e,n.child,null,s),e.child=Zo(e,null,a,s)):Bn(n,e,a,s),e.memoizedState=i.state,r&&ug(e,t,!0),e.child}function py(n){var e=n.stateNode;e.pendingContext?lg(n,e.pendingContext,e.pendingContext!==e.context):e.context&&lg(n,e.context,!1),gm(n,e.containerInfo)}function Tg(n,e,t,i,r){return Ko(),cm(r),e.flags|=256,Bn(n,e,t,i),e.child}var Nd={dehydrated:null,treeContext:null,retryLane:0};function Dd(n){return{baseLanes:n,cachePool:null,transitions:null}}function my(n,e,t){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Nt(Ht,r&1),n===null)return Ad(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=dh(o,i,0,null),n=Os(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Dd(t),e.memoizedState=Nd,n):Em(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return KS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=us(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=us(a,s):(s=Os(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Dd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Nd,i}return s=n.child,n=s.sibling,i=us(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Em(n,e){return e=dh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function su(n,e,t,i){return i!==null&&cm(i),Zo(e,n.child,null,t),n=Em(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function KS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Qh(Error(Ae(422))),su(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=dh({mode:"visible",children:i.children},r,0,null),s=Os(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Zo(e,n.child,null,o),e.child.memoizedState=Dd(o),e.memoizedState=Nd,s);if(!(e.mode&1))return su(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Ae(419)),i=Qh(s,i,void 0),su(n,e,o,i)}if(a=(o&n.childLanes)!==0,Zn||a){if(i=hn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,br(n,r),Gi(i,n,r,-1))}return Pm(),i=Qh(Error(Ae(421))),su(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=lw.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ui=ss(r.nextSibling),ci=e,zt=!0,Oi=null,n!==null&&(_i[xi++]=_r,_i[xi++]=xr,_i[xi++]=Hs,_r=n.id,xr=n.overflow,Hs=e),e=Em(e,i.children),e.flags|=4096,e)}function Ag(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),bd(n.return,e,t)}function jh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function gy(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Bn(n,e,i.children,t),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ag(n,t,e);else if(n.tag===19)Ag(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Nt(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Uc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),jh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Uc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}jh(e,!0,t,null,s);break;case"together":jh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function oc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Cr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Vs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Ae(153));if(e.child!==null){for(n=e.child,t=us(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=us(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function ZS(n,e,t){switch(e.tag){case 3:py(e),Ko();break;case 5:Gx(e);break;case 1:Qn(e.type)&&Rc(e);break;case 4:gm(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Nt(Ic,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Nt(Ht,Ht.current&1),e.flags|=128,null):t&e.child.childLanes?my(n,e,t):(Nt(Ht,Ht.current&1),n=Cr(n,e,t),n!==null?n.sibling:null);Nt(Ht,Ht.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return gy(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nt(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,fy(n,e,t)}return Cr(n,e,t)}var vy,Ud,_y,xy;vy=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ud=function(){};_y=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Ds(ir.current);var s=null;switch(t){case"input":r=id(n,r),i=id(n,i),s=[];break;case"select":r=Xt({},r,{value:void 0}),i=Xt({},i,{value:void 0}),s=[];break;case"textarea":r=od(n,r),i=od(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=bc)}ld(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ll.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ll.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Dt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};xy=function(n,e,t,i){t!==i&&(e.flags|=4)};function wa(n,e){if(!zt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function An(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function JS(n,e,t){var i=e.pendingProps;switch(um(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return An(e),null;case 1:return Qn(e.type)&&Cc(),An(e),null;case 3:return i=e.stateNode,Jo(),Ut(Jn),Ut(Nn),_m(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(iu(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Oi!==null&&(Vd(Oi),Oi=null))),Ud(n,e),An(e),null;case 5:vm(e);var r=Ds(yl.current);if(t=e.type,n!==null&&e.stateNode!=null)_y(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ae(166));return An(e),null}if(n=Ds(ir.current),iu(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[er]=e,i[_l]=s,n=(e.mode&1)!==0,t){case"dialog":Dt("cancel",i),Dt("close",i);break;case"iframe":case"object":case"embed":Dt("load",i);break;case"video":case"audio":for(r=0;r<Va.length;r++)Dt(Va[r],i);break;case"source":Dt("error",i);break;case"img":case"image":case"link":Dt("error",i),Dt("load",i);break;case"details":Dt("toggle",i);break;case"input":U0(i,s),Dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Dt("invalid",i);break;case"textarea":O0(i,s),Dt("invalid",i)}ld(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&nu(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&nu(i.textContent,a,n),r=["children",""+a]):ll.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Dt("scroll",i)}switch(t){case"input":$l(i),F0(i,s,!0);break;case"textarea":$l(i),z0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=bc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=q_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[er]=e,n[_l]=i,vy(n,e,!1,!1),e.stateNode=n;e:{switch(o=ud(t,i),t){case"dialog":Dt("cancel",n),Dt("close",n),r=i;break;case"iframe":case"object":case"embed":Dt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Va.length;r++)Dt(Va[r],n);r=i;break;case"source":Dt("error",n),r=i;break;case"img":case"image":case"link":Dt("error",n),Dt("load",n),r=i;break;case"details":Dt("toggle",n),r=i;break;case"input":U0(n,i),r=id(n,i),Dt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Xt({},i,{value:void 0}),Dt("invalid",n);break;case"textarea":O0(n,i),r=od(n,i),Dt("invalid",n);break;default:r=i}ld(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Z_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&$_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ul(n,l):typeof l=="number"&&ul(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ll.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Dt("scroll",n):l!=null&&$p(n,s,l,o))}switch(t){case"input":$l(n),F0(n,i,!1);break;case"textarea":$l(n),z0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+hs(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?zo(n,!!i.multiple,s,!1):i.defaultValue!=null&&zo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=bc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return An(e),null;case 6:if(n&&e.stateNode!=null)xy(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ae(166));if(t=Ds(yl.current),Ds(ir.current),iu(e)){if(i=e.stateNode,t=e.memoizedProps,i[er]=e,(s=i.nodeValue!==t)&&(n=ci,n!==null))switch(n.tag){case 3:nu(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&nu(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[er]=e,e.stateNode=i}return An(e),null;case 13:if(Ut(Ht),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(zt&&ui!==null&&e.mode&1&&!(e.flags&128))Ox(),Ko(),e.flags|=98560,s=!1;else if(s=iu(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Ae(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ae(317));s[er]=e}else Ko(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;An(e),s=!1}else Oi!==null&&(Vd(Oi),Oi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ht.current&1?rn===0&&(rn=3):Pm())),e.updateQueue!==null&&(e.flags|=4),An(e),null);case 4:return Jo(),Ud(n,e),n===null&&gl(e.stateNode.containerInfo),An(e),null;case 10:return dm(e.type._context),An(e),null;case 17:return Qn(e.type)&&Cc(),An(e),null;case 19:if(Ut(Ht),s=e.memoizedState,s===null)return An(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)wa(s,!1);else{if(rn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Uc(n),o!==null){for(e.flags|=128,wa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Nt(Ht,Ht.current&1|2),e.child}n=n.sibling}s.tail!==null&&Jt()>jo&&(e.flags|=128,i=!0,wa(s,!1),e.lanes=4194304)}else{if(!i)if(n=Uc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),wa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!zt)return An(e),null}else 2*Jt()-s.renderingStartTime>jo&&t!==1073741824&&(e.flags|=128,i=!0,wa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Jt(),e.sibling=null,t=Ht.current,Nt(Ht,i?t&1|2:t&1),e):(An(e),null);case 22:case 23:return Rm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ri&1073741824&&(An(e),e.subtreeFlags&6&&(e.flags|=8192)):An(e),null;case 24:return null;case 25:return null}throw Error(Ae(156,e.tag))}function QS(n,e){switch(um(e),e.tag){case 1:return Qn(e.type)&&Cc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Jo(),Ut(Jn),Ut(Nn),_m(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return vm(e),null;case 13:if(Ut(Ht),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Ae(340));Ko()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ut(Ht),null;case 4:return Jo(),null;case 10:return dm(e.type._context),null;case 22:case 23:return Rm(),null;case 24:return null;default:return null}}var ou=!1,Rn=!1,jS=typeof WeakSet=="function"?WeakSet:Set,Be=null;function Fo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){qt(n,e,i)}else t.current=null}function Fd(n,e,t){try{t()}catch(i){qt(n,e,i)}}var bg=!1;function ew(n,e){if(xd=Ec,n=Ex(),am(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,h=0,f=n,c=null;t:for(;;){for(var d;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(d=f.firstChild)!==null;)c=f,f=d;for(;;){if(f===n)break t;if(c===t&&++u===r&&(a=o),c===s&&++h===i&&(l=o),(d=f.nextSibling)!==null)break;f=c,c=f.parentNode}f=d}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(yd={focusedElem:n,selectionRange:t},Ec=!1,Be=e;Be!==null;)if(e=Be,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Be=n;else for(;Be!==null;){e=Be;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,v=m.memoizedState,p=e.stateNode,g=p.getSnapshotBeforeUpdate(e.elementType===e.type?x:Ui(e.type,x),v);p.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ae(163))}}catch(y){qt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Be=n;break}Be=e.return}return m=bg,bg=!1,m}function nl(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Fd(e,t,s)}r=r.next}while(r!==i)}}function hh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Od(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function yy(n){var e=n.alternate;e!==null&&(n.alternate=null,yy(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[er],delete e[_l],delete e[wd],delete e[FS],delete e[OS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function My(n){return n.tag===5||n.tag===3||n.tag===4}function Cg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||My(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function zd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=bc));else if(i!==4&&(n=n.child,n!==null))for(zd(n,e,t),n=n.sibling;n!==null;)zd(n,e,t),n=n.sibling}function kd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(kd(n,e,t),n=n.sibling;n!==null;)kd(n,e,t),n=n.sibling}var mn=null,Fi=!1;function Dr(n,e,t){for(t=t.child;t!==null;)Sy(n,e,t),t=t.sibling}function Sy(n,e,t){if(nr&&typeof nr.onCommitFiberUnmount=="function")try{nr.onCommitFiberUnmount(ih,t)}catch{}switch(t.tag){case 5:Rn||Fo(t,e);case 6:var i=mn,r=Fi;mn=null,Dr(n,e,t),mn=i,Fi=r,mn!==null&&(Fi?(n=mn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):mn.removeChild(t.stateNode));break;case 18:mn!==null&&(Fi?(n=mn,t=t.stateNode,n.nodeType===8?Yh(n.parentNode,t):n.nodeType===1&&Yh(n,t),dl(n)):Yh(mn,t.stateNode));break;case 4:i=mn,r=Fi,mn=t.stateNode.containerInfo,Fi=!0,Dr(n,e,t),mn=i,Fi=r;break;case 0:case 11:case 14:case 15:if(!Rn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Fd(t,e,o),r=r.next}while(r!==i)}Dr(n,e,t);break;case 1:if(!Rn&&(Fo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){qt(t,e,a)}Dr(n,e,t);break;case 21:Dr(n,e,t);break;case 22:t.mode&1?(Rn=(i=Rn)||t.memoizedState!==null,Dr(n,e,t),Rn=i):Dr(n,e,t);break;default:Dr(n,e,t)}}function Rg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new jS),e.forEach(function(i){var r=uw.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Pi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:mn=a.stateNode,Fi=!1;break e;case 3:mn=a.stateNode.containerInfo,Fi=!0;break e;case 4:mn=a.stateNode.containerInfo,Fi=!0;break e}a=a.return}if(mn===null)throw Error(Ae(160));Sy(s,o,r),mn=null,Fi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){qt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)wy(e,n),e=e.sibling}function wy(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Pi(e,n),qi(n),i&4){try{nl(3,n,n.return),hh(3,n)}catch(x){qt(n,n.return,x)}try{nl(5,n,n.return)}catch(x){qt(n,n.return,x)}}break;case 1:Pi(e,n),qi(n),i&512&&t!==null&&Fo(t,t.return);break;case 5:if(Pi(e,n),qi(n),i&512&&t!==null&&Fo(t,t.return),n.flags&32){var r=n.stateNode;try{ul(r,"")}catch(x){qt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&X_(r,s),ud(a,o);var u=ud(a,s);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?Z_(r,f):h==="dangerouslySetInnerHTML"?$_(r,f):h==="children"?ul(r,f):$p(r,h,f,u)}switch(a){case"input":rd(r,s);break;case"textarea":Y_(r,s);break;case"select":var c=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?zo(r,!!s.multiple,d,!1):c!==!!s.multiple&&(s.defaultValue!=null?zo(r,!!s.multiple,s.defaultValue,!0):zo(r,!!s.multiple,s.multiple?[]:"",!1))}r[_l]=s}catch(x){qt(n,n.return,x)}}break;case 6:if(Pi(e,n),qi(n),i&4){if(n.stateNode===null)throw Error(Ae(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){qt(n,n.return,x)}}break;case 3:if(Pi(e,n),qi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{dl(e.containerInfo)}catch(x){qt(n,n.return,x)}break;case 4:Pi(e,n),qi(n);break;case 13:Pi(e,n),qi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(bm=Jt())),i&4&&Rg(n);break;case 22:if(h=t!==null&&t.memoizedState!==null,n.mode&1?(Rn=(u=Rn)||h,Pi(e,n),Rn=u):Pi(e,n),qi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!h&&n.mode&1)for(Be=n,h=n.child;h!==null;){for(f=Be=h;Be!==null;){switch(c=Be,d=c.child,c.tag){case 0:case 11:case 14:case 15:nl(4,c,c.return);break;case 1:Fo(c,c.return);var m=c.stateNode;if(typeof m.componentWillUnmount=="function"){i=c,t=c.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){qt(i,t,x)}}break;case 5:Fo(c,c.return);break;case 22:if(c.memoizedState!==null){Lg(f);continue}}d!==null?(d.return=c,Be=d):Lg(f)}h=h.sibling}e:for(h=null,f=n;;){if(f.tag===5){if(h===null){h=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=K_("display",o))}catch(x){qt(n,n.return,x)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(x){qt(n,n.return,x)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Pi(e,n),qi(n),i&4&&Rg(n);break;case 21:break;default:Pi(e,n),qi(n)}}function qi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(My(t)){var i=t;break e}t=t.return}throw Error(Ae(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ul(r,""),i.flags&=-33);var s=Cg(n);kd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Cg(n);zd(n,a,o);break;default:throw Error(Ae(161))}}catch(l){qt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function tw(n,e,t){Be=n,Ey(n)}function Ey(n,e,t){for(var i=(n.mode&1)!==0;Be!==null;){var r=Be,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||ou;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Rn;a=ou;var u=Rn;if(ou=o,(Rn=l)&&!u)for(Be=r;Be!==null;)o=Be,l=o.child,o.tag===22&&o.memoizedState!==null?Ig(r):l!==null?(l.return=o,Be=l):Ig(r);for(;s!==null;)Be=s,Ey(s),s=s.sibling;Be=r,ou=a,Rn=u}Pg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Be=s):Pg(n)}}function Pg(n){for(;Be!==null;){var e=Be;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Rn||hh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Rn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ui(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&pg(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}pg(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&dl(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ae(163))}Rn||e.flags&512&&Od(e)}catch(c){qt(e,e.return,c)}}if(e===n){Be=null;break}if(t=e.sibling,t!==null){t.return=e.return,Be=t;break}Be=e.return}}function Lg(n){for(;Be!==null;){var e=Be;if(e===n){Be=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Be=t;break}Be=e.return}}function Ig(n){for(;Be!==null;){var e=Be;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{hh(4,e)}catch(l){qt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){qt(e,r,l)}}var s=e.return;try{Od(e)}catch(l){qt(e,s,l)}break;case 5:var o=e.return;try{Od(e)}catch(l){qt(e,o,l)}}}catch(l){qt(e,e.return,l)}if(e===n){Be=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Be=a;break}Be=e.return}}var nw=Math.ceil,zc=Rr.ReactCurrentDispatcher,Tm=Rr.ReactCurrentOwner,Si=Rr.ReactCurrentBatchConfig,St=0,hn=null,en=null,xn=0,ri=0,Oo=gs(0),rn=0,El=null,Vs=0,fh=0,Am=0,il=null,$n=null,bm=0,jo=1/0,gr=null,kc=!1,Bd=null,as=null,au=!1,jr=null,Bc=0,rl=0,Hd=null,ac=-1,lc=0;function Hn(){return St&6?Jt():ac!==-1?ac:ac=Jt()}function ls(n){return n.mode&1?St&2&&xn!==0?xn&-xn:kS.transition!==null?(lc===0&&(lc=lx()),lc):(n=At,n!==0||(n=window.event,n=n===void 0?16:mx(n.type)),n):1}function Gi(n,e,t,i){if(50<rl)throw rl=0,Hd=null,Error(Ae(185));kl(n,t,i),(!(St&2)||n!==hn)&&(n===hn&&(!(St&2)&&(fh|=t),rn===4&&Kr(n,xn)),jn(n,i),t===1&&St===0&&!(e.mode&1)&&(jo=Jt()+500,lh&&vs()))}function jn(n,e){var t=n.callbackNode;kM(n,e);var i=wc(n,n===hn?xn:0);if(i===0)t!==null&&H0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&H0(t),e===1)n.tag===0?zS(Ng.bind(null,n)):Dx(Ng.bind(null,n)),DS(function(){!(St&6)&&vs()}),t=null;else{switch(ux(i)){case 1:t=jp;break;case 4:t=ox;break;case 16:t=Sc;break;case 536870912:t=ax;break;default:t=Sc}t=Iy(t,Ty.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Ty(n,e){if(ac=-1,lc=0,St&6)throw Error(Ae(327));var t=n.callbackNode;if(Vo()&&n.callbackNode!==t)return null;var i=wc(n,n===hn?xn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Hc(n,i);else{e=i;var r=St;St|=2;var s=by();(hn!==n||xn!==e)&&(gr=null,jo=Jt()+500,Fs(n,e));do try{sw();break}catch(a){Ay(n,a)}while(!0);fm(),zc.current=s,St=r,en!==null?e=0:(hn=null,xn=0,e=rn)}if(e!==0){if(e===2&&(r=pd(n),r!==0&&(i=r,e=Gd(n,r))),e===1)throw t=El,Fs(n,0),Kr(n,i),jn(n,Jt()),t;if(e===6)Kr(n,i);else{if(r=n.current.alternate,!(i&30)&&!iw(r)&&(e=Hc(n,i),e===2&&(s=pd(n),s!==0&&(i=s,e=Gd(n,s))),e===1))throw t=El,Fs(n,0),Kr(n,i),jn(n,Jt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Ae(345));case 2:Rs(n,$n,gr);break;case 3:if(Kr(n,i),(i&130023424)===i&&(e=bm+500-Jt(),10<e)){if(wc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Hn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Sd(Rs.bind(null,n,$n,gr),e);break}Rs(n,$n,gr);break;case 4:if(Kr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Hi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*nw(i/1960))-i,10<i){n.timeoutHandle=Sd(Rs.bind(null,n,$n,gr),i);break}Rs(n,$n,gr);break;case 5:Rs(n,$n,gr);break;default:throw Error(Ae(329))}}}return jn(n,Jt()),n.callbackNode===t?Ty.bind(null,n):null}function Gd(n,e){var t=il;return n.current.memoizedState.isDehydrated&&(Fs(n,e).flags|=256),n=Hc(n,e),n!==2&&(e=$n,$n=t,e!==null&&Vd(e)),n}function Vd(n){$n===null?$n=n:$n.push.apply($n,n)}function iw(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Vi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Kr(n,e){for(e&=~Am,e&=~fh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Hi(e),i=1<<t;n[t]=-1,e&=~i}}function Ng(n){if(St&6)throw Error(Ae(327));Vo();var e=wc(n,0);if(!(e&1))return jn(n,Jt()),null;var t=Hc(n,e);if(n.tag!==0&&t===2){var i=pd(n);i!==0&&(e=i,t=Gd(n,i))}if(t===1)throw t=El,Fs(n,0),Kr(n,e),jn(n,Jt()),t;if(t===6)throw Error(Ae(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Rs(n,$n,gr),jn(n,Jt()),null}function Cm(n,e){var t=St;St|=1;try{return n(e)}finally{St=t,St===0&&(jo=Jt()+500,lh&&vs())}}function Ws(n){jr!==null&&jr.tag===0&&!(St&6)&&Vo();var e=St;St|=1;var t=Si.transition,i=At;try{if(Si.transition=null,At=1,n)return n()}finally{At=i,Si.transition=t,St=e,!(St&6)&&vs()}}function Rm(){ri=Oo.current,Ut(Oo)}function Fs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,NS(t)),en!==null)for(t=en.return;t!==null;){var i=t;switch(um(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Cc();break;case 3:Jo(),Ut(Jn),Ut(Nn),_m();break;case 5:vm(i);break;case 4:Jo();break;case 13:Ut(Ht);break;case 19:Ut(Ht);break;case 10:dm(i.type._context);break;case 22:case 23:Rm()}t=t.return}if(hn=n,en=n=us(n.current,null),xn=ri=e,rn=0,El=null,Am=fh=Vs=0,$n=il=null,Ns!==null){for(e=0;e<Ns.length;e++)if(t=Ns[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Ns=null}return n}function Ay(n,e){do{var t=en;try{if(fm(),rc.current=Oc,Fc){for(var i=Wt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Fc=!1}if(Gs=0,un=tn=Wt=null,tl=!1,Ml=0,Tm.current=null,t===null||t.return===null){rn=1,El=e,en=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=xn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var c=h.alternate;c?(h.updateQueue=c.updateQueue,h.memoizedState=c.memoizedState,h.lanes=c.lanes):(h.updateQueue=null,h.memoizedState=null)}var d=yg(o);if(d!==null){d.flags&=-257,Mg(d,o,a,s,e),d.mode&1&&xg(s,u,e),e=d,l=u;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){xg(s,u,e),Pm();break e}l=Error(Ae(426))}}else if(zt&&a.mode&1){var v=yg(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Mg(v,o,a,s,e),cm(Qo(l,a));break e}}s=l=Qo(l,a),rn!==4&&(rn=2),il===null?il=[s]:il.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=uy(s,l,e);dg(s,p);break e;case 1:a=l;var g=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(as===null||!as.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=cy(s,a,e);dg(s,y);break e}}s=s.return}while(s!==null)}Ry(t)}catch(E){e=E,en===t&&t!==null&&(en=t=t.return);continue}break}while(!0)}function by(){var n=zc.current;return zc.current=Oc,n===null?Oc:n}function Pm(){(rn===0||rn===3||rn===2)&&(rn=4),hn===null||!(Vs&268435455)&&!(fh&268435455)||Kr(hn,xn)}function Hc(n,e){var t=St;St|=2;var i=by();(hn!==n||xn!==e)&&(gr=null,Fs(n,e));do try{rw();break}catch(r){Ay(n,r)}while(!0);if(fm(),St=t,zc.current=i,en!==null)throw Error(Ae(261));return hn=null,xn=0,rn}function rw(){for(;en!==null;)Cy(en)}function sw(){for(;en!==null&&!PM();)Cy(en)}function Cy(n){var e=Ly(n.alternate,n,ri);n.memoizedProps=n.pendingProps,e===null?Ry(n):en=e,Tm.current=null}function Ry(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=QS(t,e),t!==null){t.flags&=32767,en=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{rn=6,en=null;return}}else if(t=JS(t,e,ri),t!==null){en=t;return}if(e=e.sibling,e!==null){en=e;return}en=e=n}while(e!==null);rn===0&&(rn=5)}function Rs(n,e,t){var i=At,r=Si.transition;try{Si.transition=null,At=1,ow(n,e,t,i)}finally{Si.transition=r,At=i}return null}function ow(n,e,t,i){do Vo();while(jr!==null);if(St&6)throw Error(Ae(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Ae(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(BM(n,s),n===hn&&(en=hn=null,xn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||au||(au=!0,Iy(Sc,function(){return Vo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Si.transition,Si.transition=null;var o=At;At=1;var a=St;St|=4,Tm.current=null,ew(n,t),wy(t,n),AS(yd),Ec=!!xd,yd=xd=null,n.current=t,tw(t),LM(),St=a,At=o,Si.transition=s}else n.current=t;if(au&&(au=!1,jr=n,Bc=r),s=n.pendingLanes,s===0&&(as=null),DM(t.stateNode),jn(n,Jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(kc)throw kc=!1,n=Bd,Bd=null,n;return Bc&1&&n.tag!==0&&Vo(),s=n.pendingLanes,s&1?n===Hd?rl++:(rl=0,Hd=n):rl=0,vs(),null}function Vo(){if(jr!==null){var n=ux(Bc),e=Si.transition,t=At;try{if(Si.transition=null,At=16>n?16:n,jr===null)var i=!1;else{if(n=jr,jr=null,Bc=0,St&6)throw Error(Ae(331));var r=St;for(St|=4,Be=n.current;Be!==null;){var s=Be,o=s.child;if(Be.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Be=u;Be!==null;){var h=Be;switch(h.tag){case 0:case 11:case 15:nl(8,h,s)}var f=h.child;if(f!==null)f.return=h,Be=f;else for(;Be!==null;){h=Be;var c=h.sibling,d=h.return;if(yy(h),h===u){Be=null;break}if(c!==null){c.return=d,Be=c;break}Be=d}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}Be=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Be=o;else e:for(;Be!==null;){if(s=Be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:nl(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Be=p;break e}Be=s.return}}var g=n.current;for(Be=g;Be!==null;){o=Be;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Be=_;else e:for(o=g;Be!==null;){if(a=Be,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:hh(9,a)}}catch(E){qt(a,a.return,E)}if(a===o){Be=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Be=y;break e}Be=a.return}}if(St=r,vs(),nr&&typeof nr.onPostCommitFiberRoot=="function")try{nr.onPostCommitFiberRoot(ih,n)}catch{}i=!0}return i}finally{At=t,Si.transition=e}}return!1}function Dg(n,e,t){e=Qo(t,e),e=uy(n,e,1),n=os(n,e,1),e=Hn(),n!==null&&(kl(n,1,e),jn(n,e))}function qt(n,e,t){if(n.tag===3)Dg(n,n,t);else for(;e!==null;){if(e.tag===3){Dg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(as===null||!as.has(i))){n=Qo(t,n),n=cy(e,n,1),e=os(e,n,1),n=Hn(),e!==null&&(kl(e,1,n),jn(e,n));break}}e=e.return}}function aw(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Hn(),n.pingedLanes|=n.suspendedLanes&t,hn===n&&(xn&t)===t&&(rn===4||rn===3&&(xn&130023424)===xn&&500>Jt()-bm?Fs(n,0):Am|=t),jn(n,e)}function Py(n,e){e===0&&(n.mode&1?(e=Jl,Jl<<=1,!(Jl&130023424)&&(Jl=4194304)):e=1);var t=Hn();n=br(n,e),n!==null&&(kl(n,e,t),jn(n,t))}function lw(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Py(n,t)}function uw(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Ae(314))}i!==null&&i.delete(e),Py(n,t)}var Ly;Ly=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Jn.current)Zn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Zn=!1,ZS(n,e,t);Zn=!!(n.flags&131072)}else Zn=!1,zt&&e.flags&1048576&&Ux(e,Lc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;oc(n,e),n=e.pendingProps;var r=$o(e,Nn.current);Go(e,t),r=ym(null,e,i,n,r,t);var s=Mm();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Qn(i)?(s=!0,Rc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,mm(e),r.updater=ch,e.stateNode=r,r._reactInternals=e,Rd(e,i,n,t),e=Id(null,e,i,!0,s,t)):(e.tag=0,zt&&s&&lm(e),Bn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(oc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=hw(i),n=Ui(i,n),r){case 0:e=Ld(null,e,i,n,t);break e;case 1:e=Eg(null,e,i,n,t);break e;case 11:e=Sg(null,e,i,n,t);break e;case 14:e=wg(null,e,i,Ui(i.type,n),t);break e}throw Error(Ae(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),Ld(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),Eg(n,e,i,r,t);case 3:e:{if(py(e),n===null)throw Error(Ae(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Hx(n,e),Dc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Qo(Error(Ae(423)),e),e=Tg(n,e,i,t,r);break e}else if(i!==r){r=Qo(Error(Ae(424)),e),e=Tg(n,e,i,t,r);break e}else for(ui=ss(e.stateNode.containerInfo.firstChild),ci=e,zt=!0,Oi=null,t=kx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ko(),i===r){e=Cr(n,e,t);break e}Bn(n,e,i,t)}e=e.child}return e;case 5:return Gx(e),n===null&&Ad(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Md(i,r)?o=null:s!==null&&Md(i,s)&&(e.flags|=32),dy(n,e),Bn(n,e,o,t),e.child;case 6:return n===null&&Ad(e),null;case 13:return my(n,e,t);case 4:return gm(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Zo(e,null,i,t):Bn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),Sg(n,e,i,r,t);case 7:return Bn(n,e,e.pendingProps,t),e.child;case 8:return Bn(n,e,e.pendingProps.children,t),e.child;case 12:return Bn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Nt(Ic,i._currentValue),i._currentValue=o,s!==null)if(Vi(s.value,o)){if(s.children===r.children&&!Jn.current){e=Cr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Sr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?l.next=l:(l.next=h.next,h.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),bd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Ae(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),bd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Bn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Go(e,t),r=Ei(r),i=i(r),e.flags|=1,Bn(n,e,i,t),e.child;case 14:return i=e.type,r=Ui(i,e.pendingProps),r=Ui(i.type,r),wg(n,e,i,r,t);case 15:return hy(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ui(i,r),oc(n,e),e.tag=1,Qn(i)?(n=!0,Rc(e)):n=!1,Go(e,t),ly(e,i,r),Rd(e,i,r,t),Id(null,e,i,!0,n,t);case 19:return gy(n,e,t);case 22:return fy(n,e,t)}throw Error(Ae(156,e.tag))};function Iy(n,e){return sx(n,e)}function cw(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(n,e,t,i){return new cw(n,e,t,i)}function Lm(n){return n=n.prototype,!(!n||!n.isReactComponent)}function hw(n){if(typeof n=="function")return Lm(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Zp)return 11;if(n===Jp)return 14}return 2}function us(n,e){var t=n.alternate;return t===null?(t=Mi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function uc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Lm(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case bo:return Os(t.children,r,s,e);case Kp:o=8,r|=8;break;case jf:return n=Mi(12,t,e,r|2),n.elementType=jf,n.lanes=s,n;case ed:return n=Mi(13,t,e,r),n.elementType=ed,n.lanes=s,n;case td:return n=Mi(19,t,e,r),n.elementType=td,n.lanes=s,n;case G_:return dh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case B_:o=10;break e;case H_:o=9;break e;case Zp:o=11;break e;case Jp:o=14;break e;case Xr:o=16,i=null;break e}throw Error(Ae(130,n==null?n:typeof n,""))}return e=Mi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Os(n,e,t,i){return n=Mi(7,n,i,e),n.lanes=t,n}function dh(n,e,t,i){return n=Mi(22,n,i,e),n.elementType=G_,n.lanes=t,n.stateNode={isHidden:!1},n}function ef(n,e,t){return n=Mi(6,n,null,e),n.lanes=t,n}function tf(n,e,t){return e=Mi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function fw(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Uh(0),this.expirationTimes=Uh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Uh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Im(n,e,t,i,r,s,o,a,l){return n=new fw(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Mi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},mm(s),n}function dw(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ao,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Ny(n){if(!n)return fs;n=n._reactInternals;e:{if(Zs(n)!==n||n.tag!==1)throw Error(Ae(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ae(171))}if(n.tag===1){var t=n.type;if(Qn(t))return Nx(n,t,e)}return e}function Dy(n,e,t,i,r,s,o,a,l){return n=Im(t,i,!0,n,r,s,o,a,l),n.context=Ny(null),t=n.current,i=Hn(),r=ls(t),s=Sr(i,r),s.callback=e??null,os(t,s,r),n.current.lanes=r,kl(n,r,i),jn(n,i),n}function ph(n,e,t,i){var r=e.current,s=Hn(),o=ls(r);return t=Ny(t),e.context===null?e.context=t:e.pendingContext=t,e=Sr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=os(r,e,o),n!==null&&(Gi(n,r,o,s),ic(n,r,o)),o}function Gc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Ug(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Nm(n,e){Ug(n,e),(n=n.alternate)&&Ug(n,e)}function pw(){return null}var Uy=typeof reportError=="function"?reportError:function(n){console.error(n)};function Dm(n){this._internalRoot=n}mh.prototype.render=Dm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Ae(409));ph(n,e,null,null)};mh.prototype.unmount=Dm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ws(function(){ph(null,n,null,null)}),e[Ar]=null}};function mh(n){this._internalRoot=n}mh.prototype.unstable_scheduleHydration=function(n){if(n){var e=fx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<$r.length&&e!==0&&e<$r[t].priority;t++);$r.splice(t,0,n),t===0&&px(n)}};function Um(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function gh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Fg(){}function mw(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Gc(o);s.call(u)}}var o=Dy(e,i,n,0,null,!1,!1,"",Fg);return n._reactRootContainer=o,n[Ar]=o.current,gl(n.nodeType===8?n.parentNode:n),Ws(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Gc(l);a.call(u)}}var l=Im(n,0,!1,null,null,!1,!1,"",Fg);return n._reactRootContainer=l,n[Ar]=l.current,gl(n.nodeType===8?n.parentNode:n),Ws(function(){ph(e,l,t,i)}),l}function vh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Gc(o);a.call(l)}}ph(e,o,n,r)}else o=mw(t,e,n,r,i);return Gc(o)}cx=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ga(e.pendingLanes);t!==0&&(em(e,t|1),jn(e,Jt()),!(St&6)&&(jo=Jt()+500,vs()))}break;case 13:Ws(function(){var i=br(n,1);if(i!==null){var r=Hn();Gi(i,n,1,r)}}),Nm(n,1)}};tm=function(n){if(n.tag===13){var e=br(n,134217728);if(e!==null){var t=Hn();Gi(e,n,134217728,t)}Nm(n,134217728)}};hx=function(n){if(n.tag===13){var e=ls(n),t=br(n,e);if(t!==null){var i=Hn();Gi(t,n,e,i)}Nm(n,e)}};fx=function(){return At};dx=function(n,e){var t=At;try{return At=n,e()}finally{At=t}};hd=function(n,e,t){switch(e){case"input":if(rd(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=ah(i);if(!r)throw Error(Ae(90));W_(i),rd(i,r)}}}break;case"textarea":Y_(n,t);break;case"select":e=t.value,e!=null&&zo(n,!!t.multiple,e,!1)}};j_=Cm;ex=Ws;var gw={usingClientEntryPoint:!1,Events:[Hl,Lo,ah,J_,Q_,Cm]},Ea={findFiberByHostInstance:Is,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},vw={bundleType:Ea.bundleType,version:Ea.version,rendererPackageName:Ea.rendererPackageName,rendererConfig:Ea.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Rr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ix(n),n===null?null:n.stateNode},findFiberByHostInstance:Ea.findFiberByHostInstance||pw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lu.isDisabled&&lu.supportsFiber)try{ih=lu.inject(vw),nr=lu}catch{}}di.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gw;di.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Um(e))throw Error(Ae(200));return dw(n,e,null,t)};di.createRoot=function(n,e){if(!Um(n))throw Error(Ae(299));var t=!1,i="",r=Uy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Im(n,1,!1,null,null,t,!1,i,r),n[Ar]=e.current,gl(n.nodeType===8?n.parentNode:n),new Dm(e)};di.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Ae(188)):(n=Object.keys(n).join(","),Error(Ae(268,n)));return n=ix(e),n=n===null?null:n.stateNode,n};di.flushSync=function(n){return Ws(n)};di.hydrate=function(n,e,t){if(!gh(e))throw Error(Ae(200));return vh(null,n,e,!0,t)};di.hydrateRoot=function(n,e,t){if(!Um(n))throw Error(Ae(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Uy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Dy(e,null,n,1,t??null,r,!1,s,o),n[Ar]=e.current,gl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new mh(e)};di.render=function(n,e,t){if(!gh(e))throw Error(Ae(200));return vh(null,n,e,!1,t)};di.unmountComponentAtNode=function(n){if(!gh(n))throw Error(Ae(40));return n._reactRootContainer?(Ws(function(){vh(null,null,n,!1,function(){n._reactRootContainer=null,n[Ar]=null})}),!0):!1};di.unstable_batchedUpdates=Cm;di.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!gh(t))throw Error(Ae(200));if(n==null||n._reactInternals===void 0)throw Error(Ae(38));return vh(n,e,t,!1,i)};di.version="18.3.1-next-f1338f8080-20240426";function Fy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fy)}catch(n){console.error(n)}}Fy(),F_.exports=di;var _w=F_.exports,Oy,Og=_w;Oy=Og.createRoot,Og.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fm="187",xw=0,zg=1,yw=2,cc=1,zy=2,Wa=3,Xs=0,Ln=1,$t=2,zs=0,sl=1,ea=2,kg=3,Bg=4,Mw=5,Mo=100,Sw=101,ww=102,Ew=103,Tw=104,Aw=200,bw=201,Cw=202,Rw=203,ky=204,By=205,Pw=206,Lw=207,Iw=208,Nw=209,Dw=210,Uw=211,Fw=212,Ow=213,zw=214,Wd=0,Xd=1,Yd=2,Tl=3,qd=4,$d=5,Kd=6,Zd=7,_h=0,kw=1,Bw=2,wr=0,Om=1,zm=2,km=3,xh=4,Bm=5,Hm=6,Gm=7,Hy=300,ta=301,Al=302,nf=303,rf=304,bl=1e3,yr=1001,Jd=1002,vn=1003,Hw=1004,uu=1005,Pn=1006,sf=1007,es=1008,ai=1009,Gy=1010,Vy=1011,Cl=1012,Vm=1013,rr=1014,zi=1015,Gn=1016,Wm=1017,Xm=1018,na=1020,Wy=35902,Xy=35899,Yy=1021,qy=1022,ki=1023,ds=1026,ts=1027,Ym=1028,qm=1029,Ys=1030,$m=1031,Km=1033,hc=33776,fc=33777,dc=33778,pc=33779,Qd=35840,jd=35841,ep=35842,tp=35843,np=36196,ip=37492,rp=37496,sp=37488,op=37489,Vc=37490,ap=37491,lp=37808,up=37809,cp=37810,hp=37811,fp=37812,dp=37813,pp=37814,mp=37815,gp=37816,vp=37817,_p=37818,xp=37819,yp=37820,Mp=37821,Sp=36492,wp=36494,Ep=36495,Tp=36283,Ap=36284,Wc=36285,bp=36286,Gw=3200,ia=0,Vw=1,Zr="",si="srgb",Xc="srgb-linear",Yc="linear",Tt="srgb",of=7680,Ww=519,Xw=512,Yw=513,qw=514,$y=515,$w=516,Kw=517,Ky=518,Zy=519,Jy=35044,ks=35048,Hg="300 es",Bi=2e3,Rl=2001;function Zw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jw(){const n=qc("canvas");return n.style.display="block",n}const Gg={};function $c(...n){const e="THREE."+n.shift();console.log(e,...n)}function Qy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=Qy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Mt(...n){n=Qy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mc(...n){const e=n.join(" ");e in Gg||(Gg[e]=!0,tt(...n))}function Qw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const jw={[Wd]:Wd,[Yd]:Kd,[qd]:qd,[Tl]:$d,[Xd]:Xd,[Kd]:Yd,[Zd]:Zd,[$d]:Tl};class Js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],af=Math.PI/180,Cp=180/Math.PI;function _s(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function eE(n,e){return(n%e+e)%e}function lf(n,e,t){return(1-t)*n+t*e}function tE(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jy(n,e){if(e.constructor===Float32Array)return n;const t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function e1(n,e){if(e.constructor===Float32Array)return n;const t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const S0=class S0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};S0.prototype.isVector2=!0;let de=S0;class Wn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],h=i[r+2],f=i[r+3],c=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(f!==x||l!==c||u!==d||h!==m){let v=l*c+u*d+h*m+f*x;v<0&&(c=-c,d=-d,m=-m,x=-x,v=-v);let p=1-a;if(v<.9995){const g=Math.acos(v),_=Math.sin(g);p=Math.sin(p*g)/_,a=Math.sin(a*g)/_,l=l*p+c*a,u=u*p+d*a,h=h*p+m*a,f=f*p+x*a}else{l=l*p+c*a,u=u*p+d*a,h=h*p+m*a,f=f*p+x*a;const g=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=g,u*=g,h*=g,f*=g}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],h=i[r+3],f=s[o],c=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*f+l*d-u*c,e[t+1]=l*m+h*c+u*f-a*d,e[t+2]=u*m+h*d+a*c-l*f,e[t+3]=h*m-a*f-l*c-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),h=a(r/2),f=a(s/2),c=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=c*h*f+u*d*m,this._y=u*d*f-c*h*m,this._z=u*h*m+c*d*f,this._w=u*h*f-c*d*m;break;case"YXZ":this._x=c*h*f+u*d*m,this._y=u*d*f-c*h*m,this._z=u*h*m-c*d*f,this._w=u*h*f+c*d*m;break;case"ZXY":this._x=c*h*f-u*d*m,this._y=u*d*f+c*h*m,this._z=u*h*m+c*d*f,this._w=u*h*f-c*d*m;break;case"ZYX":this._x=c*h*f-u*d*m,this._y=u*d*f+c*h*m,this._z=u*h*m-c*d*f,this._w=u*h*f+c*d*m;break;case"YZX":this._x=c*h*f+u*d*m,this._y=u*d*f+c*h*m,this._z=u*h*m-c*d*f,this._w=u*h*f-c*d*m;break;case"XZY":this._x=c*h*f-u*d*m,this._y=u*d*f-c*h*m,this._z=u*h*m+c*d*f,this._w=u*h*f+c*d*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],h=t[6],f=t[10],c=i+a+f;if(c>0){const d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-u)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+u)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-u)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,h=t._w;return this._x=i*h+o*a+r*u-s*l,this._y=r*h+o*l+s*a-i*u,this._z=s*h+o*u+i*l-r*a,this._w=o*h-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const w0=class w0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*u+o*f-a*h,this.y=i+l*h+a*u-s*f,this.z=r+l*f+s*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uf.copy(this).projectOnVector(e),this.sub(uf)}reflect(e){return this.sub(uf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};w0.prototype.isVector3=!0;let P=w0;const uf=new P,Vg=new Wn,E0=class E0{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],h=i[4],f=i[7],c=i[2],d=i[5],m=i[8],x=r[0],v=r[3],p=r[6],g=r[1],_=r[4],y=r[7],E=r[2],w=r[5],M=r[8];return s[0]=o*x+a*g+l*E,s[3]=o*v+a*_+l*w,s[6]=o*p+a*y+l*M,s[1]=u*x+h*g+f*E,s[4]=u*v+h*_+f*w,s[7]=u*p+h*y+f*M,s[2]=c*x+d*g+m*E,s[5]=c*v+d*_+m*w,s[8]=c*p+d*y+m*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8];return t*o*h-t*a*u-i*s*h+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],f=h*o-a*u,c=a*l-h*s,d=u*s-o*l,m=t*f+i*c+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=f*x,e[1]=(r*u-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=c*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-u*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return mc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cf.makeScale(e,t)),this}rotate(e){return mc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cf.makeRotation(-e)),this}translate(e,t){return mc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};E0.prototype.isMatrix3=!0;let rt=E0;const cf=new rt,Wg=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xg=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nE(){const n={enabled:!0,workingColorSpace:Xc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=Er(r.r),r.g=Er(r.g),r.b=Er(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=Wo(r.r),r.g=Wo(r.g),r.b=Wo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zr?Yc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xc]:{primaries:e,whitePoint:i,transfer:Yc,toXYZ:Wg,fromXYZ:Xg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Wg,fromXYZ:Xg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}const vt=nE();function Er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let eo;class iE{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=qc("canvas")),eo.width=e.width,eo.height=e.height;const r=eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Er(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Er(t[i]/255)*255):t[i]=Er(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rE=0;class Zm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hf(r[o].image)):s.push(hf(r[o]))}else s=hf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function hf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?iE.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let sE=0;const ff=new P;class In extends Js{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,i=yr,r=yr,s=Pn,o=es,a=ki,l=ai,u=In.DEFAULT_ANISOTROPY,h=Zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sE++}),this.uuid=_s(),this.name="",this.source=new Zm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ff).x}get height(){return this.source.getSize(ff).y}get depth(){return this.source.getSize(ff).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bl:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Jd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bl:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Jd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Hy;In.DEFAULT_ANISOTROPY=1;const T0=class T0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],h=l[4],f=l[8],c=l[1],d=l[5],m=l[9],x=l[2],v=l[6],p=l[10];if(Math.abs(h-c)<.01&&Math.abs(f-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+c)<.1&&Math.abs(f+x)<.1&&Math.abs(m+v)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(u+1)/2,y=(d+1)/2,E=(p+1)/2,w=(h+c)/4,M=(f+x)/4,S=(m+v)/4;return _>y&&_>E?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=M/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=M/s,r=S/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(f-x)*(f-x)+(c-h)*(c-h));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-x)/g,this.z=(c-h)/g,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};T0.prototype.isVector4=!0;let kt=T0;class oE extends Js{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new In({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends oE{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class t1 extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class aE extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const th=class th{constructor(e,t,i,r,s,o,a,l,u,h,f,c,d,m,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,h,f,c,d,m,x,v)}set(e,t,i,r,s,o,a,l,u,h,f,c,d,m,x,v){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=h,p[10]=f,p[14]=c,p[3]=d,p[7]=m,p[11]=x,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new th().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/to.setFromMatrixColumn(e,0).length(),s=1/to.setFromMatrixColumn(e,1).length(),o=1/to.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const c=o*h,d=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=u,t[1]=d+m*u,t[5]=c-x*u,t[9]=-a*l,t[2]=x-c*u,t[6]=m+d*u,t[10]=o*l}else if(e.order==="YXZ"){const c=l*h,d=l*f,m=u*h,x=u*f;t[0]=c+x*a,t[4]=m*a-d,t[8]=o*u,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+c*a,t[10]=o*l}else if(e.order==="ZXY"){const c=l*h,d=l*f,m=u*h,x=u*f;t[0]=c-x*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-c*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const c=o*h,d=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=m*u-d,t[8]=c*u+x,t[1]=l*f,t[5]=x*u+c,t[9]=d*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const c=o*l,d=o*u,m=a*l,x=a*u;t[0]=l*h,t[4]=x-c*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-u*h,t[6]=d*f+m,t[10]=c-x*f}else if(e.order==="XZY"){const c=o*l,d=o*u,m=a*l,x=a*u;t[0]=l*h,t[4]=-f,t[8]=u*h,t[1]=c*f+x,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=x*f+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lE,e,uE)}lookAt(e,t,i){const r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ur.crossVectors(i,ti),Ur.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ur.crossVectors(i,ti)),Ur.normalize(),cu.crossVectors(ti,Ur),r[0]=Ur.x,r[4]=cu.x,r[8]=ti.x,r[1]=Ur.y,r[5]=cu.y,r[9]=ti.y,r[2]=Ur.z,r[6]=cu.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],h=i[1],f=i[5],c=i[9],d=i[13],m=i[2],x=i[6],v=i[10],p=i[14],g=i[3],_=i[7],y=i[11],E=i[15],w=r[0],M=r[4],S=r[8],L=r[12],b=r[1],N=r[5],D=r[9],W=r[13],F=r[2],G=r[6],O=r[10],U=r[14],z=r[3],B=r[7],X=r[11],q=r[15];return s[0]=o*w+a*b+l*F+u*z,s[4]=o*M+a*N+l*G+u*B,s[8]=o*S+a*D+l*O+u*X,s[12]=o*L+a*W+l*U+u*q,s[1]=h*w+f*b+c*F+d*z,s[5]=h*M+f*N+c*G+d*B,s[9]=h*S+f*D+c*O+d*X,s[13]=h*L+f*W+c*U+d*q,s[2]=m*w+x*b+v*F+p*z,s[6]=m*M+x*N+v*G+p*B,s[10]=m*S+x*D+v*O+p*X,s[14]=m*L+x*W+v*U+p*q,s[3]=g*w+_*b+y*F+E*z,s[7]=g*M+_*N+y*G+E*B,s[11]=g*S+_*D+y*O+E*X,s[15]=g*L+_*W+y*U+E*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],h=e[2],f=e[6],c=e[10],d=e[14],m=e[3],x=e[7],v=e[11],p=e[15],g=l*d-u*c,_=a*d-u*f,y=a*c-l*f,E=o*d-u*h,w=o*c-l*h,M=o*f-a*h;return t*(x*g-v*_+p*y)-i*(m*g-v*E+p*w)+r*(m*_-x*E+p*M)-s*(m*y-x*w+v*M)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],h=e[10];return t*(o*h-a*u)-i*(s*h-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],f=e[9],c=e[10],d=e[11],m=e[12],x=e[13],v=e[14],p=e[15],g=t*a-i*o,_=t*l-r*o,y=t*u-s*o,E=i*l-r*a,w=i*u-s*a,M=r*u-s*l,S=h*x-f*m,L=h*v-c*m,b=h*p-d*m,N=f*v-c*x,D=f*p-d*x,W=c*p-d*v,F=g*W-_*D+y*N+E*b-w*L+M*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/F;return e[0]=(a*W-l*D+u*N)*G,e[1]=(r*D-i*W-s*N)*G,e[2]=(x*M-v*w+p*E)*G,e[3]=(c*w-f*M-d*E)*G,e[4]=(l*b-o*W-u*L)*G,e[5]=(t*W-r*b+s*L)*G,e[6]=(v*y-m*M-p*_)*G,e[7]=(h*M-c*y+d*_)*G,e[8]=(o*D-a*b+u*S)*G,e[9]=(i*b-t*D-s*S)*G,e[10]=(m*w-x*y+p*g)*G,e[11]=(f*y-h*w-d*g)*G,e[12]=(a*L-o*N-l*S)*G,e[13]=(t*N-i*L+r*S)*G,e[14]=(x*_-m*E-v*g)*G,e[15]=(h*E-f*_+c*g)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,h=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,h*a+i,h*l-r*o,0,u*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,h=o+o,f=a+a,c=s*u,d=s*h,m=s*f,x=o*h,v=o*f,p=a*f,g=l*u,_=l*h,y=l*f,E=i.x,w=i.y,M=i.z;return r[0]=(1-(x+p))*E,r[1]=(d+y)*E,r[2]=(m-_)*E,r[3]=0,r[4]=(d-y)*w,r[5]=(1-(c+p))*w,r[6]=(v+g)*w,r[7]=0,r[8]=(m+_)*M,r[9]=(v-g)*M,r[10]=(1-(c+x))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=to.set(r[0],r[1],r[2]).length();const a=to.set(r[4],r[5],r[6]).length(),l=to.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Li.copy(this);const u=1/o,h=1/a,f=1/l;return Li.elements[0]*=u,Li.elements[1]*=u,Li.elements[2]*=u,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,t.setFromRotationMatrix(Li),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Bi,l=!1){const u=this.elements,h=2*s/(t-e),f=2*s/(i-r),c=(t+e)/(t-e),d=(i+r)/(i-r);let m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Bi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Rl)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=h,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Bi,l=!1){const u=this.elements,h=2/(t-e),f=2/(i-r),c=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Bi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Rl)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=h,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};th.prototype.isMatrix4=!0;let ft=th;const to=new P,Li=new ft,lE=new P(0,0,0),uE=new P(1,1,1),Ur=new P,cu=new P,ti=new P,Yg=new ft,qg=new Wn;class Wi{constructor(e=0,t=0,i=0,r=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],h=r[9],f=r[2],c=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qg.setFromEuler(this),this.setFromQuaternion(qg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class n1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let cE=0;const $g=new P,no=new Wn,lr=new ft,hu=new P,Ta=new P,hE=new P,fE=new Wn,Kg=new P(1,0,0),Zg=new P(0,1,0),Jg=new P(0,0,1),Qg={type:"added"},dE={type:"removed"},io={type:"childadded",child:null},df={type:"childremoved",child:null};class Kt extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new P,t=new Wi,i=new Wn,r=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new rt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new n1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(Kg,e)}rotateY(e){return this.rotateOnAxis(Zg,e)}rotateZ(e){return this.rotateOnAxis(Jg,e)}translateOnAxis(e,t){return $g.copy(e).applyQuaternion(this.quaternion),this.position.add($g.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kg,e)}translateY(e){return this.translateOnAxis(Zg,e)}translateZ(e){return this.translateOnAxis(Jg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hu.copy(e):hu.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Ta,hu,this.up):lr.lookAt(hu,Ta,this.up),this.quaternion.setFromRotationMatrix(lr),r&&(lr.extractRotation(r.matrixWorld),no.setFromRotationMatrix(lr),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qg),io.child=e,this.dispatchEvent(io),io.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dE),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qg),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,hE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,fE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),h=o(e.images),f=o(e.shapes),c=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const h=a[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new P(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class _n extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pE={type:"move"};class pf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,i),p=this._getHandJoint(u,x);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],c=h.position.distanceTo(f.position),d=.02,m=.005;u.inputState.pinching&&c>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const i1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},fu={h:0,s:0,l:0};function mf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class me{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=eE(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=mf(o,s,e+1/3),this.g=mf(o,s,e),this.b=mf(o,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=si){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){const i=i1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}copyLinearToSRGB(e){return this.r=Wo(e.r),this.g=Wo(e.g),this.b=Wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return vt.workingToColorSpace(Cn.copy(this),e),Math.round(ct(Cn.r*255,0,255))*65536+Math.round(ct(Cn.g*255,0,255))*256+Math.round(ct(Cn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Cn.copy(this),t);const i=Cn.r,r=Cn.g,s=Cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const h=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=si){vt.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,r=Cn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(fu);const i=lf(Fr.h,fu.h,t),r=lf(Fr.s,fu.s,t),s=lf(Fr.l,fu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new me;me.NAMES=i1;class Jm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=t}clone(){return new Jm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qm extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ii=new P,ur=new P,gf=new P,cr=new P,ro=new P,so=new P,jg=new P,vf=new P,_f=new P,xf=new P,yf=new kt,Mf=new kt,Sf=new kt;class yi{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ii.subVectors(e,t),r.cross(Ii);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ii.subVectors(r,t),ur.subVectors(i,t),gf.subVectors(e,t);const o=Ii.dot(Ii),a=Ii.dot(ur),l=Ii.dot(gf),u=ur.dot(ur),h=ur.dot(gf),f=o*u-a*a;if(f===0)return s.set(0,0,0),null;const c=1/f,d=(u*l-a*h)*c,m=(o*h-a*l)*c;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(o,cr.y),l.addScaledVector(a,cr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return yf.setScalar(0),Mf.setScalar(0),Sf.setScalar(0),yf.fromBufferAttribute(e,t),Mf.fromBufferAttribute(e,i),Sf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yf,s.x),o.addScaledVector(Mf,s.y),o.addScaledVector(Sf,s.z),o}static isFrontFacing(e,t,i,r){return Ii.subVectors(i,t),ur.subVectors(e,t),Ii.cross(ur).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),Ii.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return yi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;ro.subVectors(r,i),so.subVectors(s,i),vf.subVectors(e,i);const l=ro.dot(vf),u=so.dot(vf);if(l<=0&&u<=0)return t.copy(i);_f.subVectors(e,r);const h=ro.dot(_f),f=so.dot(_f);if(h>=0&&f<=h)return t.copy(r);const c=l*f-h*u;if(c<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(ro,o);xf.subVectors(e,s);const d=ro.dot(xf),m=so.dot(xf);if(m>=0&&d<=m)return t.copy(s);const x=d*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(so,a);const v=h*m-d*f;if(v<=0&&f-h>=0&&d-m>=0)return jg.subVectors(s,r),a=(f-h)/(f-h+(d-m)),t.copy(r).addScaledVector(jg,a);const p=1/(v+x+c);return o=x*p,a=c*p,t.copy(i).addScaledVector(ro,o).addScaledVector(so,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class xs{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),du.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),du.copy(i.boundingBox)),du.applyMatrix4(e.matrixWorld),this.union(du)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),pu.subVectors(this.max,Aa),oo.subVectors(e.a,Aa),ao.subVectors(e.b,Aa),lo.subVectors(e.c,Aa),Or.subVectors(ao,oo),zr.subVectors(lo,ao),ws.subVectors(oo,lo);let t=[0,-Or.z,Or.y,0,-zr.z,zr.y,0,-ws.z,ws.y,Or.z,0,-Or.x,zr.z,0,-zr.x,ws.z,0,-ws.x,-Or.y,Or.x,0,-zr.y,zr.x,0,-ws.y,ws.x,0];return!wf(t,oo,ao,lo,pu)||(t=[1,0,0,0,1,0,0,0,1],!wf(t,oo,ao,lo,pu))?!1:(mu.crossVectors(Or,zr),t=[mu.x,mu.y,mu.z],wf(t,oo,ao,lo,pu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hr=[new P,new P,new P,new P,new P,new P,new P,new P],Ni=new P,du=new xs,oo=new P,ao=new P,lo=new P,Or=new P,zr=new P,ws=new P,Aa=new P,pu=new P,mu=new P,Es=new P;function wf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Es.fromArray(n,s);const a=r.x*Math.abs(Es.x)+r.y*Math.abs(Es.y)+r.z*Math.abs(Es.z),l=e.dot(Es),u=t.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}const jt=new P,gu=new de;let mE=0;class Pt extends Js{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jy,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gu.fromBufferAttribute(this,t),gu.applyMatrix3(e),this.setXY(t,gu.x,gu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):e1(e,this.array)}}class r1 extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class s1 extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ne extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const gE=new xs,ba=new P,Ef=new P;class Qs{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):gE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);const t=ba.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ba,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(Ef)),this.expandByPoint(ba.copy(e.center).sub(Ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let vE=0;const vi=new ft,Tf=new Kt,uo=new P,ni=new xs,Ca=new xs,ln=new P;class ut extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vE++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zw(e)?s1:r1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,i){return vi.makeTranslation(e,t,i),this.applyMatrix4(vi),this}scale(e,t,i){return vi.makeScale(e,t,i),this.applyMatrix4(vi),this}lookAt(e){return Tf.lookAt(e),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(ni.min,Ca.min),ni.expandByPoint(ln),ln.addVectors(ni.max,Ca.max),ni.expandByPoint(ln)):(ni.expandByPoint(Ca.min),ni.expandByPoint(Ca.max))}ni.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)ln.fromBufferAttribute(a,u),l&&(uo.fromBufferAttribute(e,u),ln.add(uo)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new P,l[L]=new P;const h=new P,f=new P,c=new P,d=new de,m=new de,x=new de,v=new P,p=new P;function g(L,b,N){u[L]=u[b]=u[N]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,b),c.fromBufferAttribute(i,N),d.fromBufferAttribute(s,L),m.fromBufferAttribute(s,b),x.fromBufferAttribute(s,N),f.sub(h),c.sub(h),m.sub(d),x.sub(d);const D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(v.copy(f).multiplyScalar(x.y).addScaledVector(c,-m.y).multiplyScalar(D),p.copy(c).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(D),a[L].add(v),a[b].add(v),a[N].add(v),l[L].add(p),l[b].add(p),l[N].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,b=_.length;L<b;++L){const N=_[L],D=N.start,W=N.count;for(let F=D,G=D+W;F<G;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const y=new P,E=new P,w=new P,M=new P;function S(L){w.fromBufferAttribute(r,L),M.copy(w);const b=a[L];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),E.crossVectors(M,b);const D=E.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,b=i.count;L<b;++L)u[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,d=i.count;c<d;c++)i.setXYZ(c,0,0,0);const r=new P,s=new P,o=new P,a=new P,l=new P,u=new P,h=new P,f=new P;if(e)for(let c=0,d=e.count;c<d;c+=3){const m=e.getX(c+0),x=e.getX(c+1),v=e.getX(c+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,v),a.add(h),l.add(h),u.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let c=0,d=t.count;c<d;c+=3)r.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){const u=a.array,h=a.itemSize,f=a.normalized,c=new u.constructor(l.length*h);let d=0,m=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)c[m++]=u[d++]}return new Pt(c,h,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ut,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let h=0,f=u.length;h<f;h++){const c=u[h],d=e(c,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let f=0,c=u.length;f<c;f++){const d=u[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const h=r[u];this.setAttribute(u,h.clone(t))}const s=e.morphAttributes;for(const u in s){const h=[],f=s[u];for(let c=0,d=f.length;c<d;c++)h.push(f[c].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,h=o.length;u<h;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _E{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jy,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ev(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ev(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ev(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=_s()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Fn=new P;class Kc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){$c("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Kc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$c("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jy(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):e1(e,this.data.array)}}const Af=new P,xE=new P,yE=new rt;class qr{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Af.subVectors(i,t).cross(xE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Af),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||yE.getNormalMatrix(e),r=this.coplanarPoint(Af).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ME=0;class Xi extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=sl,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ky,this.blendDst=By,this.blendEquation=Mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ww,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=of,this.stencilZFail=of,this.stencilZPass=of,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new qr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class jm extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let co;const Ra=new P,ho=new P,fo=new P,po=new de,Pa=new de,o1=new ft,vu=new P,La=new P,_u=new P,tv=new de,bf=new de,nv=new de;class a1 extends Kt{constructor(e=new jm){if(super(),this.isSprite=!0,this.type="Sprite",co===void 0){co=new ut;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _E(t,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new Kc(i,3,0,!1)),co.setAttribute("uv",new Kc(i,2,3,!1))}this.geometry=co,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),o1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-fo.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;xu(vu.set(-.5,-.5,0),fo,o,ho,r,s),xu(La.set(.5,-.5,0),fo,o,ho,r,s),xu(_u.set(.5,.5,0),fo,o,ho,r,s),tv.set(0,0),bf.set(1,0),nv.set(1,1);let a=e.ray.intersectTriangle(vu,La,_u,!1,Ra);if(a===null&&(xu(La.set(-.5,.5,0),fo,o,ho,r,s),bf.set(0,1),a=e.ray.intersectTriangle(vu,_u,La,!1,Ra),a===null))return;const l=e.ray.origin.distanceTo(Ra);l<e.near||l>e.far||t.push({distance:l,point:Ra.clone(),uv:yi.getInterpolation(Ra,vu,La,_u,tv,bf,nv,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function xu(n,e,t,i,r,s){po.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Pa.x=s*po.x-r*po.y,Pa.y=r*po.x+s*po.y):Pa.copy(po),n.copy(e),n.x+=Pa.x,n.y+=Pa.y,n.applyMatrix4(o1)}const fr=new P,Cf=new P,yu=new P,Mu=new P;class e0{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Cf.copy(e).add(t).multiplyScalar(.5),yu.copy(t).sub(e).normalize(),Mu.copy(this.origin).sub(Cf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(yu),a=Mu.dot(this.direction),l=-Mu.dot(yu),u=Mu.lengthSq(),h=Math.abs(1-o*o);let f,c,d,m;if(h>0)if(f=o*l-a,c=o*a-l,m=s*h,f>=0)if(c>=-m)if(c<=m){const x=1/h;f*=x,c*=x,d=f*(f+o*c+2*a)+c*(o*f+c+2*l)+u}else c=s,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;else c=-s,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;else c<=-m?(f=Math.max(0,-(-o*s+a)),c=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+c*(c+2*l)+u):c<=m?(f=0,c=Math.min(Math.max(-s,-l),s),d=c*(c+2*l)+u):(f=Math.max(0,-(o*s+a)),c=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+c*(c+2*l)+u);else c=o>0?-s:s,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Cf).addScaledVector(yu,c),d}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,c=this.origin;return u>=0?(i=(e.min.x-c.x)*u,r=(e.max.x-c.x)*u):(i=(e.max.x-c.x)*u,r=(e.min.x-c.x)*u),h>=0?(s=(e.min.y-c.y)*h,o=(e.max.y-c.y)*h):(s=(e.max.y-c.y)*h,o=(e.min.y-c.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-c.z)*f,l=(e.max.z-c.z)*f):(a=(e.max.z-c.z)*f,l=(e.min.z-c.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,h=a.z,f=e.x-o.x,c=e.y-o.y,d=e.z-o.z,m=t.x-o.x,x=t.y-o.y,v=t.z-o.z,p=i.x-o.x,g=i.y-o.y,_=i.z-o.z,y=Math.abs(l),E=Math.abs(u),w=Math.abs(h);let M,S,L,b,N,D,W,F,G,O,U,z;if(y>=E&&y>=w?(L=l,D=f,G=m,z=p,l>=0?(M=u,S=h,b=c,N=d,W=x,F=v,O=g,U=_):(M=h,S=u,b=d,N=c,W=v,F=x,O=_,U=g)):E>=w?(L=u,D=c,G=x,z=g,u>=0?(M=h,S=l,b=d,N=f,W=v,F=m,O=_,U=p):(M=l,S=h,b=f,N=d,W=m,F=v,O=p,U=_)):(L=h,D=d,G=v,z=_,h>=0?(M=l,S=u,b=f,N=c,W=m,F=x,O=p,U=g):(M=u,S=l,b=c,N=f,W=x,F=m,O=g,U=p)),L===0)return null;const B=M/L,X=S/L,q=1/L,re=b-B*D,Me=N-X*D,Y=W-B*G,pe=F-X*G,Se=O-B*z,ce=U-X*z,ie=Se*pe-ce*Y,De=re*ce-Me*Se,pt=Y*Me-pe*re;if(r){if(ie<0||De<0||pt<0)return null}else if((ie<0||De<0||pt<0)&&(ie>0||De>0||pt>0))return null;const He=ie+De+pt;if(He===0)return null;const Ve=q*(ie*D+De*G+pt*z);return(He>0?Ve<0:Ve>0)?null:this.at(Ve/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ra extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const iv=new ft,Ts=new e0,Su=new Qs,rv=new P,wu=new P,Eu=new P,Tu=new P,Rf=new P,Au=new P,sv=new P,bu=new P;class it extends Kt{constructor(e=new ut,t=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Au.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const h=a[l],f=s[l];h!==0&&(Rf.fromBufferAttribute(f,e),o?Au.addScaledVector(Rf,h):Au.addScaledVector(Rf.sub(t),h))}t.add(Au)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Su.copy(i.boundingSphere),Su.applyMatrix4(s),Ts.copy(e.ray).recast(e.near),!(Su.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Su,rv)===null||Ts.origin.distanceToSquared(rv)>(e.far-e.near)**2))&&(iv.copy(s).invert(),Ts.copy(e.ray).applyMatrix4(iv),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,c=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=c.length;m<x;m++){const v=c[m],p=o[v.materialIndex],g=Math.max(v.start,d.start),_=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let y=g,E=_;y<E;y+=3){const w=a.getX(y),M=a.getX(y+1),S=a.getX(y+2);r=Cu(this,p,e,i,u,h,f,w,M,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let v=m,p=x;v<p;v+=3){const g=a.getX(v),_=a.getX(v+1),y=a.getX(v+2);r=Cu(this,o,e,i,u,h,f,g,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=c.length;m<x;m++){const v=c[m],p=o[v.materialIndex],g=Math.max(v.start,d.start),_=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let y=g,E=_;y<E;y+=3){const w=y,M=y+1,S=y+2;r=Cu(this,p,e,i,u,h,f,w,M,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let v=m,p=x;v<p;v+=3){const g=v,_=v+1,y=v+2;r=Cu(this,o,e,i,u,h,f,g,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function SE(n,e,t,i,r,s,o,a){let l;if(e.side===Ln?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Xs,a),l===null)return null;bu.copy(a),bu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(bu);return u<t.near||u>t.far?null:{distance:u,point:bu.clone(),object:n}}function Cu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,wu),n.getVertexPosition(l,Eu),n.getVertexPosition(u,Tu);const h=SE(n,e,t,i,wu,Eu,Tu,sv);if(h){const f=new P;yi.getBarycoord(sv,wu,Eu,Tu,f),r&&(h.uv=yi.getInterpolatedAttribute(r,a,l,u,f,new de)),s&&(h.uv1=yi.getInterpolatedAttribute(s,a,l,u,f,new de)),o&&(h.normal=yi.getInterpolatedAttribute(o,a,l,u,f,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new P,materialIndex:0};yi.getNormal(wu,Eu,Tu,c.normal),h.face=c,h.barycoord=f}return h}class t0 extends In{constructor(e=null,t=1,i=1,r,s,o,a,l,u=vn,h=vn,f,c){super(null,o,a,l,u,h,r,s,f,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qs extends Pt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mo=new ft,ov=new ft,Ru=[],av=new xs,wE=new ft,Ia=new it,Na=new Qs;class Kn extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,wE)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),av.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(av)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Na.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),e.ray.intersectsSphere(Na)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,mo),ov.multiplyMatrices(i,mo),Ia.matrixWorld=ov,Ia.raycast(e,Ru);for(let o=0,a=Ru.length;o<a;o++){const l=Ru[o];l.instanceId=s,l.object=this,t.push(l)}Ru.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new t0(new Float32Array(r*this.count),r,this.count,Ym,zi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const As=new Qs,EE=new de(.5,.5),Pu=new P;class Pl{constructor(e=new qr,t=new qr,i=new qr,r=new qr,s=new qr,o=new qr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],h=s[4],f=s[5],c=s[6],d=s[7],m=s[8],x=s[9],v=s[10],p=s[11],g=s[12],_=s[13],y=s[14],E=s[15];if(r[0].setComponents(u-o,d-h,p-m,E-g).normalize(),r[1].setComponents(u+o,d+h,p+m,E+g).normalize(),r[2].setComponents(u+a,d+f,p+x,E+_).normalize(),r[3].setComponents(u-a,d-f,p-x,E-_).normalize(),i)r[4].setComponents(l,c,v,y).normalize(),r[5].setComponents(u-l,d-c,p-v,E-y).normalize();else if(r[4].setComponents(u-l,d-c,p-v,E-y).normalize(),t===Bi)r[5].setComponents(u+l,d+c,p+v,E+y).normalize();else if(t===Rl)r[5].setComponents(l,c,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);const t=EE.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Pu.x=r.normal.x>0?e.max.x:e.min.x,Pu.y=r.normal.y>0?e.max.y:e.min.y,Pu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const lv=new ft;class n0{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];lv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Pl),i[r].setFromProjectionMatrix(lv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n0().copy(this)}}class TE extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Zc=new P,Jc=new P,uv=new ft,Da=new e0,Lu=new Qs,Pf=new P,cv=new P;class AE extends Kt{constructor(e=new ut,t=new TE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Zc.fromBufferAttribute(t,r-1),Jc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Zc.distanceTo(Jc);e.setAttribute("lineDistance",new Ne(i,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lu.copy(i.boundingSphere),Lu.applyMatrix4(r),Lu.radius+=s,e.ray.intersectsSphere(Lu)===!1)return;uv.copy(r).invert(),Da.copy(e.ray).applyMatrix4(uv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,v=m-1;x<v;x+=u){const p=h.getX(x),g=h.getX(x+1),_=Iu(this,e,Da,l,p,g,x);_&&t.push(_)}if(this.isLineLoop){const x=h.getX(m-1),v=h.getX(d),p=Iu(this,e,Da,l,x,v,m-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=d,v=m-1;x<v;x+=u){const p=Iu(this,e,Da,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Iu(this,e,Da,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Iu(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Zc.fromBufferAttribute(a,r),Jc.fromBufferAttribute(a,s),t.distanceSqToSegment(Zc,Jc,Pf,cv)>i)return;Pf.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Pf);if(!(u<e.near||u>e.far))return{distance:u,point:cv.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const hv=new P,fv=new P;class bE extends AE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)hv.fromBufferAttribute(t,r),fv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+hv.distanceTo(fv);e.setAttribute("lineDistance",new Ne(i,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class CE extends Xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dv=new ft,Rp=new e0,Nu=new Qs,Du=new P;class Pp extends Kt{constructor(e=new ut,t=new CE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nu.copy(i.boundingSphere),Nu.applyMatrix4(r),Nu.radius+=s,e.ray.intersectsSphere(Nu)===!1)return;dv.copy(r).invert(),Rp.copy(e.ray).applyMatrix4(dv);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,f=i.attributes.position;if(u!==null){const c=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=c,x=d;m<x;m++){const v=u.getX(m);Du.fromBufferAttribute(f,v),pv(Du,v,l,r,e,t,this)}}else{const c=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=c,x=d;m<x;m++)Du.fromBufferAttribute(f,m),pv(Du,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function pv(n,e,t,i,r,s,o){const a=Rp.distanceSqToPoint(n);if(a<t){const l=new P;Rp.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class l1 extends In{constructor(e=[],t=ta,i,r,s,o,a,l,u,h){super(e,t,i,r,s,o,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class RE extends In{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sa extends In{constructor(e,t,i=rr,r,s,o,a=vn,l=vn,u,h=ds,f=1){if(h!==ds&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:f};super(c,r,s,o,a,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class u1 extends sa{constructor(e,t=rr,i=ta,r,s,o=vn,a=vn,l,u=ds){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class c1 extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class li extends ut{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],h=[],f=[];let c=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(f,2));function m(x,v,p,g,_,y,E,w,M,S,L){const b=y/M,N=E/S,D=y/2,W=E/2,F=w/2,G=M+1,O=S+1;let U=0,z=0;const B=new P;for(let X=0;X<O;X++){const q=X*N-W;for(let re=0;re<G;re++){const Me=re*b-D;B[x]=Me*g,B[v]=q*_,B[p]=F,u.push(B.x,B.y,B.z),B[x]=0,B[v]=0,B[p]=w>0?1:-1,h.push(B.x,B.y,B.z),f.push(re/M),f.push(1-X/S),U+=1}}for(let X=0;X<S;X++)for(let q=0;q<M;q++){const re=c+q+G*X,Me=c+q+G*(X+1),Y=c+(q+1)+G*(X+1),pe=c+(q+1)+G*X;l.push(re,Me,pe),l.push(Me,Y,pe),z+=6}a.addGroup(d,z,L),d+=z,c+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class i0 extends ut{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],h=t/2,f=Math.PI/2*e,c=t,d=2*f+c,m=i*2+s,x=r+1,v=new P,p=new P;for(let g=0;g<=m;g++){let _=0,y=0,E=0,w=0;if(g<=i){const L=g/i,b=L*Math.PI/2;y=-h-e*Math.cos(b),E=e*Math.sin(b),w=-e*Math.cos(b),_=L*f}else if(g<=i+s){const L=(g-i)/s;y=-h+L*t,E=e,w=0,_=f+L*c}else{const L=(g-i-s)/i,b=L*Math.PI/2;y=h+e*Math.sin(b),E=e*Math.cos(b),w=e*Math.sin(b),_=f+c+L*f}const M=Math.max(0,Math.min(1,_/d));let S=0;g===0?S=.5/r:g===m&&(S=-.5/r);for(let L=0;L<=r;L++){const b=L/r,N=b*Math.PI*2,D=Math.sin(N),W=Math.cos(N);p.x=-E*W,p.y=y,p.z=E*D,a.push(p.x,p.y,p.z),v.set(-E*W,w,E*D),v.normalize(),l.push(v.x,v.y,v.z),u.push(b+S,M)}if(g>0){const L=(g-1)*x;for(let b=0;b<r;b++){const N=L+b,D=L+b+1,W=g*x+b,F=g*x+b+1;o.push(N,D,W),o.push(D,F,W)}}}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i0(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Mh extends ut{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new P,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,c=3;f<=t;f++,c+=3){const d=i+f/t*r;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),h.x=(o[c]/e+1)/2,h.y=(o[c+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ai extends ut{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],c=[],d=[];let m=0;const x=[],v=i/2;let p=0;g(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(d,2));function g(){const y=new P,E=new P;let w=0;const M=(t-e)/i;for(let S=0;S<=s;S++){const L=[],b=S/s,N=b*(t-e)+e;for(let D=0;D<=r;D++){const W=D/r,F=W*l+a,G=Math.sin(F),O=Math.cos(F);E.x=N*G,E.y=-b*i+v,E.z=N*O,f.push(E.x,E.y,E.z),y.set(G,M,O).normalize(),c.push(y.x,y.y,y.z),d.push(W,1-b),L.push(m++)}x.push(L)}for(let S=0;S<r;S++)for(let L=0;L<s;L++){const b=x[L][S],N=x[L+1][S],D=x[L+1][S+1],W=x[L][S+1];(e>0||L!==0)&&(h.push(b,N,W),w+=3),(t>0||L!==s-1)&&(h.push(N,D,W),w+=3)}u.addGroup(p,w,0),p+=w}function _(y){const E=m,w=new de,M=new P;let S=0;const L=y===!0?e:t,b=y===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,v*b,0),c.push(0,b,0),d.push(.5,.5),m++;const N=m;for(let D=0;D<=r;D++){const F=D/r*l+a,G=Math.cos(F),O=Math.sin(F);M.x=L*O,M.y=v*b,M.z=L*G,f.push(M.x,M.y,M.z),c.push(0,b,0),w.x=G*.5+.5,w.y=O*.5*b+.5,d.push(w.x,w.y),m++}for(let D=0;D<r;D++){const W=E+D,F=N+D;y===!0?h.push(F,F+1,W):h.push(F+1,F,W),S+=3}u.addGroup(p,S,y===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sh extends Ai{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Sh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wh extends ut{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),h(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const _=new P,y=new P,E=new P;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],y),d(t[w+2],E),l(_,y,E,g)}function l(g,_,y,E){const w=E+1,M=[];for(let S=0;S<=w;S++){M[S]=[];const L=g.clone().lerp(y,S/w),b=_.clone().lerp(y,S/w),N=w-S;for(let D=0;D<=N;D++)D===0&&S===w?M[S][D]=L:M[S][D]=L.clone().lerp(b,D/N)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){const b=Math.floor(L/2);L%2===0?(c(M[S][b+1]),c(M[S+1][b]),c(M[S][b])):(c(M[S][b+1]),c(M[S+1][b+1]),c(M[S+1][b]))}}function u(g){const _=new P;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(g),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){const g=new P;for(let _=0;_<s.length;_+=3){g.x=s[_+0],g.y=s[_+1],g.z=s[_+2];const y=v(g)/2/Math.PI+.5,E=p(g)/Math.PI+.5;o.push(y,1-E)}m(),f()}function f(){for(let g=0;g<o.length;g+=6){const _=o[g+0],y=o[g+2],E=o[g+4],w=Math.max(_,y,E),M=Math.min(_,y,E);w>.9&&M<.1&&(_<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),E<.2&&(o[g+4]+=1))}}function c(g){s.push(g.x,g.y,g.z)}function d(g,_){const y=g*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){const g=new P,_=new P,y=new P,E=new P,w=new de,M=new de,S=new de;for(let L=0,b=0;L<s.length;L+=9,b+=6){g.set(s[L+0],s[L+1],s[L+2]),_.set(s[L+3],s[L+4],s[L+5]),y.set(s[L+6],s[L+7],s[L+8]),w.set(o[b+0],o[b+1]),M.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),E.copy(g).add(_).add(y).divideScalar(3);const N=v(E);x(w,b+0,g,N),x(M,b+2,_,N),x(S,b+4,y,N)}}function x(g,_,y,E){E<0&&g.x===1&&(o[_]=g.x-1),y.x===0&&y.z===0&&(o[_]=E/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function p(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wh(e.vertices,e.indices,e.radius,e.detail)}}class sr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const h=i[r],c=i[r+1]-h,d=(o-h)/c;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new de:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new P,r=[],s=[],o=[],a=new P,l=new ft;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new P)}s[0]=new P,o[0]=new P;let u=Number.MAX_VALUE;const h=Math.abs(r[0].x),f=Math.abs(r[0].y),c=Math.abs(r[0].z);h<=u&&(u=h,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),c<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ct(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ct(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class r0 extends sr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),c=l-this.aX,d=u-this.aY;l=c*h-d*f+this.aX,u=c*f+d*h+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class PE extends r0{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function s0(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,h,f){let c=(o-s)/u-(a-s)/(u+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;c*=h,d*=h,r(o,a,c,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const mv=new P,gv=new P,Lf=new s0,If=new s0,Nf=new s0;class o0 extends sr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,h;this.closed||a>0?u=r[(a-1)%s]:(gv.subVectors(r[0],r[1]).add(r[0]),u=gv);const f=r[a%s],c=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(mv.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=mv),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),Lf.initNonuniformCatmullRom(u.x,f.x,c.x,h.x,m,x,v),If.initNonuniformCatmullRom(u.y,f.y,c.y,h.y,m,x,v),Nf.initNonuniformCatmullRom(u.z,f.z,c.z,h.z,m,x,v)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(u.x,f.x,c.x,h.x,this.tension),If.initCatmullRom(u.y,f.y,c.y,h.y,this.tension),Nf.initCatmullRom(u.z,f.z,c.z,h.z,this.tension));return i.set(Lf.calc(l),If.calc(l),Nf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function vv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function LE(n,e){const t=1-n;return t*t*e}function IE(n,e){return 2*(1-n)*n*e}function NE(n,e){return n*n*e}function ol(n,e,t,i){return LE(n,e)+IE(n,t)+NE(n,i)}function DE(n,e){const t=1-n;return t*t*t*e}function UE(n,e){const t=1-n;return 3*t*t*n*e}function FE(n,e){return 3*(1-n)*n*n*e}function OE(n,e){return n*n*n*e}function al(n,e,t,i,r){return DE(n,e)+UE(n,t)+FE(n,i)+OE(n,r)}class h1 extends sr{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(al(e,r.x,s.x,o.x,a.x),al(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zE extends sr{constructor(e=new P,t=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(al(e,r.x,s.x,o.x,a.x),al(e,r.y,s.y,o.y,a.y),al(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class f1 extends sr{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kE extends sr{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class d1 extends sr{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ol(e,r.x,s.x,o.x),ol(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class p1 extends sr{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ol(e,r.x,s.x,o.x),ol(e,r.y,s.y,o.y),ol(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class m1 extends sr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(vv(a,l.x,u.x,h.x,f.x),vv(a,l.y,u.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new de().fromArray(r))}return this}}var Qc=Object.freeze({__proto__:null,ArcCurve:PE,CatmullRomCurve3:o0,CubicBezierCurve:h1,CubicBezierCurve3:zE,EllipseCurve:r0,LineCurve:f1,LineCurve3:kE,QuadraticBezierCurve:d1,QuadraticBezierCurve3:p1,SplineCurve:m1});class BE extends sr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const h=l[u];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Qc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Lp extends BE{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new f1(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new d1(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new h1(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new m1(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+u,t+h,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new r0(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);const h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Eh extends Lp{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Lp().fromJSON(r))}return this}}function HE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=g1(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=YE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let h=a,f=l;for(let c=t;c<r;c+=t){const d=n[c],m=n[c+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}u=Math.max(h-a,f-l),u=u!==0?32767/u:0}return Ll(s,o,t,a,l,u,0),o}function g1(n,e,t,i,r){let s;if(r===iT(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=_v(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=_v(o/i|0,n[o],n[o+1],s);return s&&oa(s,s.next)&&(Nl(s),s=s.next),s}function $s(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(oa(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Nl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ll(n,e,t,i,r,s,o){if(!n)return;!o&&s&&JE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?VE(n,i,r,s):GE(n)){e.push(l.i,n.i,u.i),Nl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=WE($s(n),e),Ll(n,e,t,i,r,s,2)):o===2&&XE(n,e,t,i,r,s):Ll($s(n),e,t,i,r,s,1);break}}}function GE(n){const e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,h=Math.min(r,s,o),f=Math.min(a,l,u),c=Math.max(r,s,o),d=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=c&&m.y>=f&&m.y<=d&&Xa(r,a,s,l,o,u,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function VE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Gt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,h=r.y,f=s.y,c=o.y,d=Math.min(a,l,u),m=Math.min(h,f,c),x=Math.max(a,l,u),v=Math.max(h,f,c),p=Ip(d,m,e,t,i),g=Ip(x,v,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=p&&y&&y.z<=g;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&Xa(a,h,l,f,u,c,_.x,_.y)&&Gt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Xa(a,h,l,f,u,c,y.x,y.y)&&Gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&Xa(a,h,l,f,u,c,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=g;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&Xa(a,h,l,f,u,c,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function WE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!oa(i,r)&&_1(i,t,t.next,r)&&Il(i,r)&&Il(r,i)&&(e.push(i.i,t.i,r.i),Nl(t),Nl(t.next),t=n=r),t=t.next}while(t!==n);return $s(t)}function XE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eT(o,a)){let l=x1(o,a);o=$s(o,o.next),l=$s(l,l.next),Ll(o,e,t,i,r,s,0),Ll(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function YE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=g1(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(jE(u))}r.sort(qE);for(let s=0;s<r.length;s++)t=$E(r[s],t);return t}function qE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function $E(n,e){const t=KE(n,e);if(!t)return e;const i=x1(t,n);return $s(i,i.next),$s(t,t.next)}function KE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(oa(n,t))return t;do{if(oa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&v1(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Il(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&ZE(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function ZE(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function JE(n,e,t,i){let r=n;do r.z===0&&(r.z=Ip(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,QE(r)}function QE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Ip(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function jE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function v1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Xa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&v1(n,e,t,i,r,s,o,a)}function eT(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!tT(n,e)&&(Il(n,e)&&Il(e,n)&&nT(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||oa(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function oa(n,e){return n.x===e.x&&n.y===e.y}function _1(n,e,t,i){const r=Fu(Gt(n,e,t)),s=Fu(Gt(n,e,i)),o=Fu(Gt(t,i,n)),a=Fu(Gt(t,i,e));return!!(r!==s&&o!==a||r===0&&Uu(n,t,e)||s===0&&Uu(n,i,e)||o===0&&Uu(t,n,i)||a===0&&Uu(t,e,i))}function Uu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fu(n){return n>0?1:n<0?-1:0}function tT(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&_1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Il(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function nT(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function x1(n,e){const t=Np(n.i,n.x,n.y),i=Np(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function _v(n,e,t,i){const r=Np(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Np(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iT(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class rT{static triangulate(e,t,i=2){return HE(e,t,i)}}class Mr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Mr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];xv(e),yv(i,e);let o=e.length;t.forEach(xv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,yv(i,t[l]);const a=rT.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function xv(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function yv(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class a0 extends ut{constructor(e=new Eh([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:sT;let _,y=!1,E,w,M,S;if(p){_=p.getSpacedPoints(h),y=!0,c=!1;const j=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,j),w=new P,M=new P,S=new P}c||(v=0,d=0,m=0,x=0);const L=a.extractPoints(u);let b=L.shape;const N=L.holes;if(!Mr.isClockWise(b)){b=b.reverse();for(let j=0,ue=N.length;j<ue;j++){const oe=N[j];Mr.isClockWise(oe)&&(N[j]=oe.reverse())}}function W(j){const oe=10000000000000001e-36;let ne=j[0];for(let ve=1;ve<=j.length;ve++){const qe=ve%j.length,Pe=j[qe],We=Pe.x-ne.x,Ke=Pe.y-ne.y,je=We*We+Ke*Ke,I=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(ne.x),Math.abs(ne.y)),et=oe*I*I;if(je<=et){j.splice(qe,1),ve--;continue}ne=Pe}}W(b),N.forEach(W);const F=N.length,G=b;for(let j=0;j<F;j++){const ue=N[j];b=b.concat(ue)}function O(j,ue,oe){return ue||Mt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ue,oe)}const U=b.length;function z(j,ue,oe){let ne,ve,qe;const Pe=j.x-ue.x,We=j.y-ue.y,Ke=oe.x-j.x,je=oe.y-j.y,I=Pe*Pe+We*We,et=Pe*je-We*Ke;if(Math.abs(et)>Number.EPSILON){const ke=Math.sqrt(I),Ze=Math.sqrt(Ke*Ke+je*je),ye=ue.x-We/ke,_t=ue.y+Pe/ke,ze=oe.x-je/Ze,Je=oe.y+Ke/Ze,R=((ze-ye)*je-(Je-_t)*Ke)/(Pe*je-We*Ke);ne=ye+Pe*R-j.x,ve=_t+We*R-j.y;const T=ne*ne+ve*ve;if(T<=2)return new de(ne,ve);qe=Math.sqrt(T/2)}else{let ke=!1;Pe>Number.EPSILON?Ke>Number.EPSILON&&(ke=!0):Pe<-Number.EPSILON?Ke<-Number.EPSILON&&(ke=!0):Math.sign(We)===Math.sign(je)&&(ke=!0),ke?(ne=-We,ve=Pe,qe=Math.sqrt(I)):(ne=Pe,ve=We,qe=Math.sqrt(I/2))}return new de(ne/qe,ve/qe)}const B=[];for(let j=0,ue=G.length,oe=ue-1,ne=j+1;j<ue;j++,oe++,ne++)oe===ue&&(oe=0),ne===ue&&(ne=0),B[j]=z(G[j],G[oe],G[ne]);const X=[];let q,re=B.concat();for(let j=0,ue=F;j<ue;j++){const oe=N[j];q=[];for(let ne=0,ve=oe.length,qe=ve-1,Pe=ne+1;ne<ve;ne++,qe++,Pe++)qe===ve&&(qe=0),Pe===ve&&(Pe=0),q[ne]=z(oe[ne],oe[qe],oe[Pe]);X.push(q),re=re.concat(q)}let Me;if(v===0)Me=Mr.triangulateShape(G,N);else{const j=[],ue=[];for(let oe=0;oe<v;oe++){const ne=oe/v,ve=d*Math.cos(ne*Math.PI/2),qe=m*Math.sin(ne*Math.PI/2)+x;for(let Pe=0,We=G.length;Pe<We;Pe++){const Ke=O(G[Pe],B[Pe],qe);De(Ke.x,Ke.y,-ve),ne===0&&j.push(Ke)}for(let Pe=0,We=F;Pe<We;Pe++){const Ke=N[Pe];q=X[Pe];const je=[];for(let I=0,et=Ke.length;I<et;I++){const ke=O(Ke[I],q[I],qe);De(ke.x,ke.y,-ve),ne===0&&je.push(ke)}ne===0&&ue.push(je)}}Me=Mr.triangulateShape(j,ue)}const Y=Me.length,pe=m+x;for(let j=0;j<U;j++){const ue=c?O(b[j],re[j],pe):b[j];y?(M.copy(E.normals[0]).multiplyScalar(ue.x),w.copy(E.binormals[0]).multiplyScalar(ue.y),S.copy(_[0]).add(M).add(w),De(S.x,S.y,S.z)):De(ue.x,ue.y,0)}for(let j=1;j<=h;j++)for(let ue=0;ue<U;ue++){const oe=c?O(b[ue],re[ue],pe):b[ue];y?(M.copy(E.normals[j]).multiplyScalar(oe.x),w.copy(E.binormals[j]).multiplyScalar(oe.y),S.copy(_[j]).add(M).add(w),De(S.x,S.y,S.z)):De(oe.x,oe.y,f/h*j)}for(let j=v-1;j>=0;j--){const ue=j/v,oe=d*Math.cos(ue*Math.PI/2),ne=m*Math.sin(ue*Math.PI/2)+x;for(let ve=0,qe=G.length;ve<qe;ve++){const Pe=O(G[ve],B[ve],ne);De(Pe.x,Pe.y,f+oe)}for(let ve=0,qe=N.length;ve<qe;ve++){const Pe=N[ve];q=X[ve];for(let We=0,Ke=Pe.length;We<Ke;We++){const je=O(Pe[We],q[We],ne);y?De(je.x,je.y+_[h-1].y,_[h-1].x+oe):De(je.x,je.y,f+oe)}}}Se(),ce();function Se(){const j=r.length/3;if(c){let ue=0,oe=U*ue;for(let ne=0;ne<Y;ne++){const ve=Me[ne];pt(ve[2]+oe,ve[1]+oe,ve[0]+oe)}ue=h+v*2,oe=U*ue;for(let ne=0;ne<Y;ne++){const ve=Me[ne];pt(ve[0]+oe,ve[1]+oe,ve[2]+oe)}}else{for(let ue=0;ue<Y;ue++){const oe=Me[ue];pt(oe[2],oe[1],oe[0])}for(let ue=0;ue<Y;ue++){const oe=Me[ue];pt(oe[0]+U*h,oe[1]+U*h,oe[2]+U*h)}}i.addGroup(j,r.length/3-j,0)}function ce(){const j=r.length/3;let ue=0;ie(G,ue),ue+=G.length;for(let oe=0,ne=N.length;oe<ne;oe++){const ve=N[oe];ie(ve,ue),ue+=ve.length}i.addGroup(j,r.length/3-j,1)}function ie(j,ue){let oe=j.length;for(;--oe>=0;){const ne=oe;let ve=oe-1;ve<0&&(ve=j.length-1);for(let qe=0,Pe=h+v*2;qe<Pe;qe++){const We=U*qe,Ke=U*(qe+1),je=ue+ne+We,I=ue+ve+We,et=ue+ve+Ke,ke=ue+ne+Ke;He(je,I,et,ke)}}}function De(j,ue,oe){l.push(j),l.push(ue),l.push(oe)}function pt(j,ue,oe){Ve(j),Ve(ue),Ve(oe);const ne=r.length/3,ve=g.generateTopUV(i,r,ne-3,ne-2,ne-1);_e(ve[0]),_e(ve[1]),_e(ve[2])}function He(j,ue,oe,ne){Ve(j),Ve(ue),Ve(ne),Ve(ue),Ve(oe),Ve(ne);const ve=r.length/3,qe=g.generateSideWallUV(i,r,ve-6,ve-3,ve-2,ve-1);_e(qe[0]),_e(qe[1]),_e(qe[3]),_e(qe[1]),_e(qe[2]),_e(qe[3])}function Ve(j){r.push(l[j*3+0]),r.push(l[j*3+1]),r.push(l[j*3+2])}function _e(j){s.push(j.x),s.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return oT(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Qc[r.type]().fromJSON(r)),new a0(i,e.options)}}const sT={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],h=e[r*3+1];return[new de(s,o),new de(a,l),new de(u,h)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],h=e[i*3+1],f=e[i*3+2],c=e[r*3],d=e[r*3+1],m=e[r*3+2],x=e[s*3],v=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-u)?[new de(o,1-l),new de(u,1-f),new de(c,1-m),new de(x,1-p)]:[new de(a,1-l),new de(h,1-f),new de(d,1-m),new de(v,1-p)]}};function oT(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class l0 extends wh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new l0(e.radius,e.detail)}}class jc extends ut{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],h=1/t,f=new P,c=new de,d=new P,m=new P,x=new P;let v=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-v,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:v=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-v,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let g=0;g<=t;g++){const _=i+g*h*r,y=Math.sin(_),E=Math.cos(_);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*E,o.push(f.x,f.y,f.z),c.x=g/t,c.y=w/(e.length-1),a.push(c.x,c.y);const M=l[3*w+0]*y,S=l[3*w+1],L=l[3*w+0]*E;u.push(M,S,L)}}for(let g=0;g<t;g++)for(let _=0;_<e.length-1;_++){const y=_+g*e.length,E=y,w=y+e.length,M=y+e.length+1,S=y+1;s.push(E,w,S),s.push(M,S,w)}this.setIndex(s),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jc(e.points,e.segments,e.phiStart,e.phiLength)}}class u0 extends wh{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new u0(e.radius,e.detail)}}class Vl extends ut{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,h=l+1,f=e/a,c=t/l,d=[],m=[],x=[],v=[];for(let p=0;p<h;p++){const g=p*c-o;for(let _=0;_<u;_++){const y=_*f-s;m.push(y,-g,0),x.push(0,0,1),v.push(_/a),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<a;g++){const _=g+u*p,y=g+u*(p+1),E=g+1+u*(p+1),w=g+1+u*p;d.push(_,y,w),d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.width,e.height,e.widthSegments,e.heightSegments)}}class c0 extends ut{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],h=[];let f=e;const c=(t-e)/r,d=new P,m=new de;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const p=s+v/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),u.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=c}for(let x=0;x<r;x++){const v=x*(i+1);for(let p=0;p<i;p++){const g=p+v,_=g,y=g+i+1,E=g+i+2,w=g+1;a.push(_,y,w),a.push(y,E,w)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new c0(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class h0 extends ut{constructor(e=new Eh([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let h=0;h<e.length;h++)u(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(s,3)),this.setAttribute("uv",new Ne(o,2));function u(h){const f=r.length/3,c=h.extractPoints(t);let d=c.shape;const m=c.holes;Mr.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,p=m.length;v<p;v++){const g=m[v];Mr.isClockWise(g)===!0&&(m[v]=g.reverse())}const x=Mr.triangulateShape(d,m);for(let v=0,p=m.length;v<p;v++){const g=m[v];d=d.concat(g)}for(let v=0,p=d.length;v<p;v++){const g=d[v];r.push(g.x,g.y,0),s.push(0,0,1),o.push(g.x,g.y)}for(let v=0,p=x.length;v<p;v++){const g=x[v],_=g[0]+f,y=g[1]+f,E=g[2]+f;i.push(_,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return aT(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new h0(i,e.curveSegments)}}function aT(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Vt extends ut{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const h=[],f=new P,c=new P,d=[],m=[],x=[],v=[];for(let p=0;p<=i;p++){const g=[],_=p/i,y=o+_*a,E=e*Math.cos(y),w=Math.sqrt(e*e-E*E);let M=0;p===0&&o===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let S=0;S<=t;S++){const L=S/t,b=r+L*s;f.x=-w*Math.cos(b),f.y=E,f.z=w*Math.sin(b),m.push(f.x,f.y,f.z),c.copy(f).normalize(),x.push(c.x,c.y,c.z),v.push(L+M,1-_),g.push(u++)}h.push(g)}for(let p=0;p<i;p++)for(let g=0;g<t;g++){const _=h[p][g+1],y=h[p][g],E=h[p+1][g],w=h[p+1][g+1];(p!==0||o>0)&&d.push(_,y,w),(p!==i-1||l<Math.PI)&&d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ps extends ut{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],h=[],f=[],c=new P,d=new P,m=new P;for(let x=0;x<=i;x++){const v=o+x/i*a;for(let p=0;p<=r;p++){const g=p/r*s;d.x=(e+t*Math.cos(v))*Math.cos(g),d.y=(e+t*Math.cos(v))*Math.sin(g),d.z=t*Math.sin(v),u.push(d.x,d.y,d.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),m.subVectors(d,c).normalize(),h.push(m.x,m.y,m.z),f.push(p/r),f.push(x/i)}}for(let x=1;x<=i;x++)for(let v=1;v<=r;v++){const p=(r+1)*x+v-1,g=(r+1)*(x-1)+v-1,_=(r+1)*(x-1)+v,y=(r+1)*x+v;l.push(p,g,y),l.push(g,_,y)}this.setIndex(l),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class f0 extends ut{constructor(e=new p1(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,u=new de;let h=new P;const f=[],c=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(d,2));function x(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),g(),p()}function v(_){h=e.getPointAt(_/t,h);const y=o.normals[_],E=o.binormals[_];for(let w=0;w<=r;w++){const M=w/r*Math.PI*2,S=Math.sin(M),L=-Math.cos(M);l.x=L*y.x+S*E.x,l.y=L*y.y+S*E.y,l.z=L*y.z+S*E.z,l.normalize(),c.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const E=(r+1)*(_-1)+(y-1),w=(r+1)*_+(y-1),M=(r+1)*_+y,S=(r+1)*(_-1)+y;m.push(E,w,S),m.push(w,M,S)}}function g(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)u.x=_/t,u.y=y/r,d.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new f0(new Qc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function aa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Mv(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Mv(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function kn(n){const e={};for(let t=0;t<n.length;t++){const i=aa(n[t]);for(const r in i)e[r]=i[r]}return e}function Mv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lT(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function y1(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const Dl={clone:aa,merge:kn};var uT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uT,this.fragmentShader=cT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=lT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new me().setHex(r.value);break;case"v2":this.uniforms[i].value=new de().fromArray(r.value);break;case"v3":this.uniforms[i].value=new P().fromArray(r.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class M1 extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ht extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hT extends Xi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new me(16777215),this.specular=new me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sv extends Xi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new me(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class fT extends Xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=_h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class S1 extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dT extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Th extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class w1 extends Th{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Df=new ft,wv=new P,Ev=new P;class E1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;wv.setFromMatrixPosition(e.matrixWorld),t.position.copy(wv),Ev.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ev),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Df,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Rl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ou=new P,zu=new Wn,$i=new P;class T1 extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ou,zu,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ou,zu,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ou,zu,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ou,zu,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const kr=new P,Tv=new de,Av=new de;class oi extends T1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(af*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cp*2*Math.atan(Math.tan(af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Tv,Av),t.subVectors(Av,Tv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(af*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class pT extends E1{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0}}class A1 extends Th{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new pT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class d0 extends T1{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mT extends E1{constructor(){super(new d0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dp extends Th{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new mT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const go=-90,vo=1;class Up extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new oi(go,vo,e,t);r.layers=this.layers,this.add(r);const s=new oi(go,vo,e,t);s.layers=this.layers,this.add(s);const o=new oi(go,vo,e,t);o.layers=this.layers,this.add(o);const a=new oi(go,vo,e,t);a.layers=this.layers,this.add(a);const l=new oi(go,vo,e,t);l.layers=this.layers,this.add(l);const u=new oi(go,vo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,h]=this.children,f=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,c,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class gT extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class vT{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_T.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function _T(){this._document.hidden===!1&&this.reset()}function bv(n,e,t,i){const r=xT(i);switch(t){case Yy:return n*e;case Ym:return n*e/r.components*r.byteLength;case qm:return n*e/r.components*r.byteLength;case Ys:return n*e*2/r.components*r.byteLength;case $m:return n*e*2/r.components*r.byteLength;case qy:return n*e*3/r.components*r.byteLength;case ki:return n*e*4/r.components*r.byteLength;case Km:return n*e*4/r.components*r.byteLength;case hc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jd:case tp:return Math.max(n,16)*Math.max(e,8)/4;case Qd:case ep:return Math.max(n,8)*Math.max(e,8)/2;case np:case ip:case sp:case op:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rp:case Vc:case ap:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case up:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _p:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Mp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sp:case wp:case Ep:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tp:case Ap:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wc:case bp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xT(n){switch(n){case ai:case Gy:return{byteLength:1,components:1};case Cl:case Vy:case Gn:return{byteLength:2,components:1};case Wm:case Xm:return{byteLength:2,components:4};case rr:case Vm:case zi:return{byteLength:4,components:1};case Wy:case Xy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fm}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function b1(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function yT(n){const e=new WeakMap;function t(a,l){const u=a.array,h=a.usage,f=u.byteLength,c=n.createBuffer();n.bindBuffer(l,c),n.bufferData(l,u,h),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const h=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,h);else{f.sort((d,m)=>d.start-m.start);let c=0;for(let d=1;d<f.length;d++){const m=f[c],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++c,f[c]=x)}f.length=c+1;for(let d=0,m=f.length;d<m;d++){const x=f[d];n.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var MT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ST=`#ifdef USE_ALPHAHASH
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
#endif`,wT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ET=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bT=`#ifdef USE_AOMAP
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
#endif`,CT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RT=`#ifdef USE_BATCHING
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
#endif`,PT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,NT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,DT=`#ifdef USE_IRIDESCENCE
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
#endif`,UT=`#ifdef USE_BUMPMAP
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
#endif`,FT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,BT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,HT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,GT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,VT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,WT=`#define PI 3.141592653589793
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
} // validated`,XT=`vec3 transformedNormal = objectNormal;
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
#endif`,YT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$T=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZT="gl_FragColor = linearToOutputTexel( gl_FragColor );",JT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,QT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e2=`#ifdef USE_ENVMAP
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
#endif`,t2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n2=`#ifdef USE_ENVMAP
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
#endif`,i2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a2=`#ifdef USE_GRADIENTMAP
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
}`,l2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f2=`#ifdef USE_ENVMAP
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
#endif`,d2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v2=`PhysicalMaterial material;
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
#endif`,_2=`uniform sampler2D dfgLUT;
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
}`,x2=`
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
#endif`,y2=`#if defined( RE_IndirectDiffuse )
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
#endif`,M2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P2=`#if defined( USE_POINTS_UV )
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
#endif`,L2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D2=`#if defined( USE_MORPHCOLORS )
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
#endif`,U2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F2=`#ifdef USE_MORPHTARGETS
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
#endif`,O2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V2=`#ifdef USE_NORMALMAP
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
#endif`,W2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sA=`float getShadowMask() {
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
}`,oA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aA=`#ifdef USE_SKINNING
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
#endif`,lA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uA=`#ifdef USE_SKINNING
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
#endif`,cA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pA=`#ifdef USE_TRANSMISSION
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
#endif`,mA=`#ifdef USE_TRANSMISSION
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
#endif`,gA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MA=`uniform sampler2D t2D;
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
}`,SA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wA=`uniform float backgroundBlurriness;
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
}`,EA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AA=`#include <common>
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
}`,bA=`#if DEPTH_PACKING == 3200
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
}`,CA=`#define DISTANCE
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
}`,RA=`#define DISTANCE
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
}`,PA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`uniform float scale;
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
}`,NA=`uniform vec3 diffuse;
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
}`,DA=`#include <common>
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
}`,UA=`uniform vec3 diffuse;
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
}`,FA=`#define LAMBERT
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
}`,OA=`#define LAMBERT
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
}`,zA=`#define MATCAP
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
}`,kA=`#define MATCAP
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
}`,BA=`#define NORMAL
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
}`,HA=`#define NORMAL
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
}`,GA=`#define PHONG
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
}`,VA=`#define PHONG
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
}`,WA=`#define STANDARD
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
}`,XA=`#define STANDARD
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
}`,YA=`#define TOON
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
}`,qA=`#define TOON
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
}`,$A=`uniform float size;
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
}`,KA=`uniform vec3 diffuse;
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
}`,ZA=`#include <common>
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
}`,JA=`uniform vec3 color;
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
}`,QA=`uniform float rotation;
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
}`,jA=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:MT,alphahash_pars_fragment:ST,alphamap_fragment:wT,alphamap_pars_fragment:ET,alphatest_fragment:TT,alphatest_pars_fragment:AT,aomap_fragment:bT,aomap_pars_fragment:CT,batching_pars_vertex:RT,batching_vertex:PT,begin_vertex:LT,beginnormal_vertex:IT,bsdfs:NT,iridescence_fragment:DT,bumpmap_pars_fragment:UT,clipping_planes_fragment:FT,clipping_planes_pars_fragment:OT,clipping_planes_pars_vertex:zT,clipping_planes_vertex:kT,color_fragment:BT,color_pars_fragment:HT,color_pars_vertex:GT,color_vertex:VT,common:WT,defaultnormal_vertex:XT,displacementmap_pars_vertex:YT,displacementmap_vertex:qT,emissivemap_fragment:$T,emissivemap_pars_fragment:KT,colorspace_fragment:ZT,colorspace_pars_fragment:JT,envmap_fragment:QT,envmap_common_pars_fragment:jT,envmap_pars_fragment:e2,envmap_pars_vertex:t2,envmap_physical_pars_fragment:f2,envmap_vertex:n2,fog_vertex:i2,fog_pars_vertex:r2,fog_fragment:s2,fog_pars_fragment:o2,gradientmap_pars_fragment:a2,lightmap_pars_fragment:l2,lights_lambert_fragment:u2,lights_lambert_pars_fragment:c2,lights_pars_begin:h2,lights_toon_fragment:d2,lights_toon_pars_fragment:p2,lights_phong_fragment:m2,lights_phong_pars_fragment:g2,lights_physical_fragment:v2,lights_physical_pars_fragment:_2,lights_fragment_begin:x2,lights_fragment_maps:y2,lights_fragment_end:M2,lightprobes_pars_fragment:S2,logdepthbuf_fragment:w2,logdepthbuf_pars_fragment:E2,logdepthbuf_pars_vertex:T2,logdepthbuf_vertex:A2,map_fragment:b2,map_pars_fragment:C2,map_particle_fragment:R2,map_particle_pars_fragment:P2,metalnessmap_fragment:L2,metalnessmap_pars_fragment:I2,morphinstance_vertex:N2,morphcolor_vertex:D2,morphnormal_vertex:U2,morphtarget_pars_vertex:F2,morphtarget_vertex:O2,normal_fragment_begin:z2,normal_fragment_maps:k2,normal_pars_fragment:B2,normal_pars_vertex:H2,normal_vertex:G2,normalmap_pars_fragment:V2,clearcoat_normal_fragment_begin:W2,clearcoat_normal_fragment_maps:X2,clearcoat_pars_fragment:Y2,iridescence_pars_fragment:q2,opaque_fragment:$2,packing:K2,premultiplied_alpha_fragment:Z2,project_vertex:J2,dithering_fragment:Q2,dithering_pars_fragment:j2,roughnessmap_fragment:eA,roughnessmap_pars_fragment:tA,shadowmap_pars_fragment:nA,shadowmap_pars_vertex:iA,shadowmap_vertex:rA,shadowmask_pars_fragment:sA,skinbase_vertex:oA,skinning_pars_vertex:aA,skinning_vertex:lA,skinnormal_vertex:uA,specularmap_fragment:cA,specularmap_pars_fragment:hA,tonemapping_fragment:fA,tonemapping_pars_fragment:dA,transmission_fragment:pA,transmission_pars_fragment:mA,uv_pars_fragment:gA,uv_pars_vertex:vA,uv_vertex:_A,worldpos_vertex:xA,background_vert:yA,background_frag:MA,backgroundCube_vert:SA,backgroundCube_frag:wA,cube_vert:EA,cube_frag:TA,depth_vert:AA,depth_frag:bA,distance_vert:CA,distance_frag:RA,equirect_vert:PA,equirect_frag:LA,linedashed_vert:IA,linedashed_frag:NA,meshbasic_vert:DA,meshbasic_frag:UA,meshlambert_vert:FA,meshlambert_frag:OA,meshmatcap_vert:zA,meshmatcap_frag:kA,meshnormal_vert:BA,meshnormal_frag:HA,meshphong_vert:GA,meshphong_frag:VA,meshphysical_vert:WA,meshphysical_frag:XA,meshtoon_vert:YA,meshtoon_frag:qA,points_vert:$A,points_frag:KA,shadow_vert:ZA,shadow_frag:JA,sprite_vert:QA,sprite_frag:jA},Fe={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Qi={basic:{uniforms:kn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:kn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:kn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:kn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:kn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new me(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:kn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:kn([Fe.points,Fe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:kn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:kn([Fe.common,Fe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:kn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:kn([Fe.sprite,Fe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:kn([Fe.common,Fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:kn([Fe.lights,Fe.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Qi.physical={uniforms:kn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const ku={r:0,b:0,g:0},eb=new ft,C1=new rt;C1.set(-1,0,0,0,1,0,0,0,1);function tb(n,e,t,i,r,s){const o=new me(0);let a=r===!0?0:1,l,u,h=null,f=0,c=null;function d(g){let _=g.isScene===!0?g.background:null;if(_&&_.isTexture){const y=g.backgroundBlurriness>0;_=e.get(_,y)}return _}function m(g){let _=!1;const y=d(g);y===null?v(o,a):y&&y.isColor&&(v(y,1),_=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(g,_){const y=d(_);y&&y.isCubeTexture?(u===void 0&&(u=new it(new li(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:aa(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(eb.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(C1),u.material.toneMapped=vt.getTransfer(y.colorSpace)!==Tt,(h!==y||f!==y.version||c!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,c=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new it(new Vl(2,2),new cn({name:"BackgroundMaterial",uniforms:aa(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=vt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||c!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,c=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,_){g.getRGB(ku,y1(n)),t.buffers.color.setClear(ku.r,ku.g,ku.b,_,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,_=1){o.set(g),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:x,dispose:p}}function nb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,o=!1;function a(N,D,W,F,G){let O=!1;const U=f(N,F,W,D);s!==U&&(s=U,u(s.object)),O=d(N,F,W,G),O&&m(N,F,W,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(N,D,W,F),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function u(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,D,W,F){const G=F.wireframe===!0;let O=i[D.id];O===void 0&&(O={},i[D.id]=O);const U=N.isInstancedMesh===!0?N.id:0;let z=O[U];z===void 0&&(z={},O[U]=z);let B=z[W.id];B===void 0&&(B={},z[W.id]=B);let X=B[G];return X===void 0&&(X=c(l()),B[G]=X),X}function c(N){const D=[],W=[],F=[];for(let G=0;G<t;G++)D[G]=0,W[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:F,object:N,attributes:{},index:null}}function d(N,D,W,F){const G=s.attributes,O=D.attributes;let U=0;const z=W.getAttributes();for(const B in z)if(z[B].location>=0){const q=G[B];let re=O[B];if(re===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(re=N.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;U++}return s.attributesNum!==U||s.index!==F}function m(N,D,W,F){const G={},O=D.attributes;let U=0;const z=W.getAttributes();for(const B in z)if(z[B].location>=0){let q=O[B];q===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(q=N.instanceColor));const re={};re.attribute=q,q&&q.data&&(re.data=q.data),G[B]=re,U++}s.attributes=G,s.attributesNum=U,s.index=F}function x(){const N=s.newAttributes;for(let D=0,W=N.length;D<W;D++)N[D]=0}function v(N){p(N,0)}function p(N,D){const W=s.newAttributes,F=s.enabledAttributes,G=s.attributeDivisors;W[N]=1,F[N]===0&&(n.enableVertexAttribArray(N),F[N]=1),G[N]!==D&&(n.vertexAttribDivisor(N,D),G[N]=D)}function g(){const N=s.newAttributes,D=s.enabledAttributes;for(let W=0,F=D.length;W<F;W++)D[W]!==N[W]&&(n.disableVertexAttribArray(W),D[W]=0)}function _(N,D,W,F,G,O,U){U===!0?n.vertexAttribIPointer(N,D,W,G,O):n.vertexAttribPointer(N,D,W,F,G,O)}function y(N,D,W,F){x();const G=F.attributes,O=W.getAttributes(),U=D.defaultAttributeValues;for(const z in O){const B=O[z];if(B.location>=0){let X=G[z];if(X===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){const q=X.normalized,re=X.itemSize,Me=e.get(X);if(Me===void 0)continue;const Y=Me.buffer,pe=Me.type,Se=Me.bytesPerElement,ce=pe===n.INT||pe===n.UNSIGNED_INT||X.gpuType===Vm;if(X.isInterleavedBufferAttribute){const ie=X.data,De=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,pt=X.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let He=0;He<B.locationSize;He++)p(B.location+He,ie.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let He=0;He<B.locationSize;He++)v(B.location+He);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let He=0;He<B.locationSize;He++)_(B.location+He,re/B.locationSize,pe,q,De*Se,(pt+re/B.locationSize*He)*Se,ce)}else{if(X.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)p(B.location+ie,X.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ie=0;ie<B.locationSize;ie++)v(B.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ie=0;ie<B.locationSize;ie++)_(B.location+ie,re/B.locationSize,pe,q,re*Se,re/B.locationSize*ie*Se,ce)}}else if(U!==void 0){const q=U[z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(B.location,q);break;case 3:n.vertexAttrib3fv(B.location,q);break;case 4:n.vertexAttrib4fv(B.location,q);break;default:n.vertexAttrib1fv(B.location,q)}}}}g()}function E(){L();for(const N in i){const D=i[N];for(const W in D){const F=D[W];for(const G in F){const O=F[G];for(const U in O)h(O[U].object),delete O[U];delete F[G]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;const D=i[N.id];for(const W in D){const F=D[W];for(const G in F){const O=F[G];for(const U in O)h(O[U].object),delete O[U];delete F[G]}}delete i[N.id]}function M(N){for(const D in i){const W=i[D];for(const F in W){const G=W[F];if(G[N.id]===void 0)continue;const O=G[N.id];for(const U in O)h(O[U].object),delete O[U];delete G[N.id]}}}function S(N){for(const D in i){const W=i[D],F=N.isInstancedMesh===!0?N.id:0,G=W[F];if(G!==void 0){for(const O in G){const U=G[O];for(const z in U)h(U[z].object),delete U[z];delete G[O]}delete W[F],Object.keys(W).length===0&&delete i[D]}}}function L(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:v,disableUnusedAttributes:g}}function ib(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let c=0;for(let d=0;d<h;d++)c+=u[d];t.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function rb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==ki&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const S=M===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==ai&&M!==zi&&!S&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const h=l(u);h!==u&&(tt("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:w}}function sb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new qr,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){const d=f.length!==0||c||i!==0||r;return r=c,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,c){t=h(f,c,0)},this.setState=function(f,c,d){const m=f.clippingPlanes,x=f.clipIntersection,v=f.clipShadows,p=n.get(f);if(!r||m===null||m.length===0||s&&!v)s?h(null):u();else{const g=s?0:i,_=g*4;let y=p.clippingState||null;l.value=y,y=h(m,c,_,d);for(let E=0;E!==_;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,c,d,m){const x=f!==null?f.length:0;let v=null;if(x!==0){if(v=l.value,m!==!0||v===null){const p=d+x*4,g=c.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<p)&&(v=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(f[_]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}class p0 extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new l1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new li(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:zs});s.uniforms.tEquirect.value=t;const o=new it(r,s),a=t.minFilter;return t.minFilter===es&&(t.minFilter=Pn),new Up(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Cv=256,ob=3,ab=20,R1=256,P1=16,lb=3,ub=new P,cb=new me;class Ul{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Up(1,10,null),this._boxMesh=new it(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=ub}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,c=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(cb));const v=new Up(i,r,h);return v.position.copy(a),v.update(l,e),l.autoClear=f,l.autoClearColor=c,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cv,tE(e))}_fromTexture(e,t){e.mapping===ta||e.mapping===Al?this._setSize(e.image.length===0?Cv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Rv(e,!1,!1),i=Math.log2(e)-ob;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ta||e.mapping===Al?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hb(),this._integrationMaterial=fb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/P1);for(let o=0;o<=i;o++){const a=Ul.lodToRoughness(o,i);if(o>i-lb)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(R1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=db());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Rv(n,e,t){return new p0(n,{minFilter:es,generateMipmaps:e,type:Gn,colorSpace:Xc,depthBuffer:t})}function Wl(n,e,t){return new cn({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Ln,blending:zs,depthTest:!1,depthWrite:!1})}function hb(){return Wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${R1}u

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
	`)}function fb(){return Wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:P1}},`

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
	`)}function db(){return Wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ab}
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
	`)}function Pv(){return Wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lv(){return Wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(c,d=!1){return c==null?null:d?o(c):s(c)}function s(c){if(c&&c.isTexture){const d=c.mapping;if(d===nf||d===rf)if(e.has(c)){const m=e.get(c).texture;return a(m,c.mapping)}else{const m=c.image;if(m&&m.height>0){const x=new p0(m.height);return x.fromEquirectangularTexture(n,c),e.set(c,x),c.addEventListener("dispose",u),a(x.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const d=c.mapping,m=d===nf||d===rf,x=d===ta||d===Al;if(m||x){let v=t.get(c);const p=v!==void 0?v.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return i===null&&(i=new Ul(n)),v=m?i.fromEquirectangular(c,v):i.fromCubemap(c,v),v.texture.pmremVersion=c.pmremVersion,t.set(c,v),v.texture;if(v!==void 0)return v.texture;{const g=c.image;return m&&g&&g.height>0||x&&g&&l(g)?(i===null&&(i=new Ul(n)),v=m?i.fromEquirectangular(c):i.fromCubemap(c),v.texture.pmremVersion=c.pmremVersion,t.set(c,v),c.addEventListener("dispose",h),v.texture):null}}}return c}function a(c,d){return d===nf?c.mapping=ta:d===rf&&(c.mapping=Al),c}function l(c){let d=0;const m=6;for(let x=0;x<m;x++)c[x]!==void 0&&d++;return d===m}function u(c){const d=c.target;d.removeEventListener("dispose",u);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(c){const d=c.target;d.removeEventListener("dispose",h);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function mb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&mc("WebGLRenderer: "+i+" extension not supported."),r}}}function gb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){const x=m.attributes;for(const v in x)e.update(x[v],n.ARRAY_BUFFER)}function f(m){const x=m.index,v=m.attributes.position;let p=0;if(v===void 0)return;const g=x!==null?x.array.length:v.array.length/3-1,_=v.count>=65535?s1:r1,y=new _(Math.ceil(g/3)*6,1),E=y.array;if(x!==null){const M=x.array;p=x.version;for(let S=0,L=0;S<g;S+=3){const b=M[S+0],N=M[S+1],D=M[S+2];E[L++]=b,E[L++]=N,E[L++]=N,E[L++]=D,E[L++]=D,E[L++]=b}}else{p=v.version;for(let M=0,S=0;M<g;M+=3){const L=M+0,b=M+1,N=M+2;E[S++]=L,E[S++]=b,E[S++]=b,E[S++]=N,E[S++]=N,E[S++]=L}}y.version=p;const w=s.get(m);w&&e.remove(w),s.set(m,y)}function c(m){const x=s.get(m);if(x){const v=m.index;v!==null&&x.version<v.version&&f(m)}else f(m);return s.get(m)}function d(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:u,update:h,getWireframeAttribute:c,dispose:d}}function vb(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,c){n.drawElements(i,c,s,f*o),t.update(c,i,1)}function u(f,c,d){d!==0&&(n.drawElementsInstanced(i,c,s,f*o,d),t.update(c,i,d))}function h(f,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,f,0,d);let x=0;for(let v=0;v<d;v++)x+=c[v];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function _b(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function xb(n,e,t){const i=new WeakMap,r=new kt;function s(o,a,l){const u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let c=i.get(a);if(c===void 0||c.count!==f){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;c!==void 0&&c.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let E=a.attributes.position.count*y,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const M=new Float32Array(E*w*4*f),S=new t1(M,E,w,f);S.type=zi,S.needsUpdate=!0;const L=y*4;for(let N=0;N<f;N++){const D=p[N],W=g[N],F=_[N],G=E*w*4*N;for(let O=0;O<D.count;O++){const U=O*L;m===!0&&(r.fromBufferAttribute(D,O),M[G+U+0]=r.x,M[G+U+1]=r.y,M[G+U+2]=r.z,M[G+U+3]=0),x===!0&&(r.fromBufferAttribute(W,O),M[G+U+4]=r.x,M[G+U+5]=r.y,M[G+U+6]=r.z,M[G+U+7]=0),v===!0&&(r.fromBufferAttribute(F,O),M[G+U+8]=r.x,M[G+U+9]=r.y,M[G+U+10]=r.z,M[G+U+11]=F.itemSize===4?r.w:1)}}c={count:f,texture:S,size:new de(E,w)},i.set(a,c),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:s}}function yb(n,e,t,i,r){let s=new WeakMap;function o(u){const h=r.render.frame,f=u.geometry,c=e.get(u,f);if(s.get(c)!==h&&(e.update(c),s.set(c,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==h&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const d=u.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return c}function a(){s=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const Mb={[Om]:"LINEAR_TONE_MAPPING",[zm]:"REINHARD_TONE_MAPPING",[km]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[Hm]:"AGX_TONE_MAPPING",[Gm]:"NEUTRAL_TONE_MAPPING",[Bm]:"CUSTOM_TONE_MAPPING"};function Sb(n,e,t,i,r,s){const o=new Vn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const h=new ut;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));const f=new M1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new it(h,f),d=new d0(-1,1,1,-1,0,1);let m=null,x=null,v=!1,p,g=null,_=[],y=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let M=0;M<_.length;M++){const S=_[M];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){_=E,y=_.length>0&&_[0].isRenderPass===!0;const w=o.width,M=o.height;_.length>0&&a===null&&(a=new Vn(w,M,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(w,M,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&_.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new sa(w,M),s===!0&&(u.format=ts,u.type=na)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<_.length;L++){const b=_[L];b.setSize&&b.setSize(w,M),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(E,w){if(v||E.toneMapping===wr&&_.length===0)return!1;if(g=w,w!==null){const M=w.width,S=w.height;(o.width!==M||o.height!==S)&&this.setSize(M,S)}return y===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=wr,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=p,v=!0;let M=o,S=a;for(let L=0;L<_.length;L++){const b=_[L];b.enabled!==!1&&(b.render(E,S,M,w),b.needsSwap!==!1&&(M=S,S=S===a?l:a))}if(m!==E.outputColorSpace||x!==E.toneMapping){m=E.outputColorSpace,x=E.toneMapping,f.defines={},vt.getTransfer(m)===Tt&&(f.defines.SRGB_TRANSFER="");const L=Mb[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(g),E.render(c,d),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const L1=new In,I1=new sa(1,1),N1=new u1(1),D1=new t1,U1=new aE,F1=new l1,Iv=[],Nv=[],Dv=new Float32Array(16),Uv=new Float32Array(9),Fv=new Float32Array(4);function fa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Iv[r];if(s===void 0&&(s=new Float32Array(r),Iv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ah(n,e){let t=Nv[e];t===void 0&&(t=new Int32Array(e),Nv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Eb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function Tb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function Ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function bb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;Fv.set(i),n.uniformMatrix2fv(this.addr,!1,Fv),on(t,i)}}function Cb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;Uv.set(i),n.uniformMatrix3fv(this.addr,!1,Uv),on(t,i)}}function Rb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;Dv.set(i),n.uniformMatrix4fv(this.addr,!1,Dv),on(t,i)}}function Pb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function Ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function Nb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function Db(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function Fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function Ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function bh(n){return n.version===0&&(n.compareFunction=Zy,n.needsUpdate=!0),n}function zb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=bh(I1):s=L1,t.setTexture2D(e||s,r)}function kb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||U1,r)}function Bb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=bh(N1):s=F1,t.setTextureCube(e||s,r)}function Hb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||D1,r)}function Gb(n){switch(n){case 5126:return wb;case 35664:return Eb;case 35665:return Tb;case 35666:return Ab;case 35674:return bb;case 35675:return Cb;case 35676:return Rb;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Ib;case 35669:case 35673:return Nb;case 5125:return Db;case 36294:return Ub;case 36295:return Fb;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return Hb}}function Vb(n,e){n.uniform1fv(this.addr,e)}function Wb(n,e){const t=fa(e,this.size,2);n.uniform2fv(this.addr,t)}function Xb(n,e){const t=fa(e,this.size,3);n.uniform3fv(this.addr,t)}function Yb(n,e){const t=fa(e,this.size,4);n.uniform4fv(this.addr,t)}function qb(n,e){const t=fa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $b(n,e){const t=fa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Kb(n,e){const t=fa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zb(n,e){n.uniform1iv(this.addr,e)}function Jb(n,e){n.uniform2iv(this.addr,e)}function Qb(n,e){n.uniform3iv(this.addr,e)}function jb(n,e){n.uniform4iv(this.addr,e)}function e3(n,e){n.uniform1uiv(this.addr,e)}function t3(n,e){n.uniform2uiv(this.addr,e)}function n3(n,e){n.uniform3uiv(this.addr,e)}function i3(n,e){n.uniform4uiv(this.addr,e)}function r3(n,e,t){const i=this.cache,r=e.length,s=Ah(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=bh(I1):o=L1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function s3(n,e,t){const i=this.cache,r=e.length,s=Ah(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||U1,s[o])}function o3(n,e,t){const i=this.cache,r=e.length,s=Ah(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=bh(N1):o=F1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function a3(n,e,t){const i=this.cache,r=e.length,s=Ah(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||D1,s[o])}function l3(n){switch(n){case 5126:return Vb;case 35664:return Wb;case 35665:return Xb;case 35666:return Yb;case 35674:return qb;case 35675:return $b;case 35676:return Kb;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return Qb;case 35669:case 35673:return jb;case 5125:return e3;case 36294:return t3;case 36295:return n3;case 36296:return i3;case 35678:case 36198:case 36298:case 36306:case 35682:return r3;case 35679:case 36299:case 36307:return s3;case 35680:case 36300:case 36308:case 36293:return o3;case 36289:case 36303:case 36311:case 36292:return a3}}class u3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gb(t.type)}}class c3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l3(t.type)}}class h3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Uf=/(\w+)(\])?(\[|\.)?/g;function Ov(n,e){n.seq.push(e),n.map[e.id]=e}function f3(n,e,t){const i=n.name,r=i.length;for(Uf.lastIndex=0;;){const s=Uf.exec(i),o=Uf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Ov(t,u===void 0?new u3(a,n,e):new c3(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new h3(a),Ov(t,f)),t=f}}}class gc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);f3(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function zv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const d3=37297;let p3=0;function m3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const kv=new rt;function g3(n){vt._getMatrix(kv,vt.workingColorSpace,n);const e=`mat3( ${kv.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Yc:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+m3(n.getShaderSource(e),a)}else return s}function v3(n,e){const t=g3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _3={[Om]:"Linear",[zm]:"Reinhard",[km]:"Cineon",[xh]:"ACESFilmic",[Hm]:"AgX",[Gm]:"Neutral",[Bm]:"Custom"};function x3(n,e){const t=_3[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bu=new P;function y3(){vt.getLuminanceCoefficients(Bu);const n=Bu.x.toFixed(4),e=Bu.y.toFixed(4),t=Bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function S3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function w3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ya(n){return n!==""}function Hv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const E3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(n){return n.replace(E3,T3)}function T3(n,e){const t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fp(t)}const A3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vv(n){return n.replace(A3,b3)}function b3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const C3={[cc]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};function R3(n){return C3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const P3={[Al]:"ENVMAP_MODE_REFRACTION"};function L3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":P3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const I3={[_h]:"ENVMAP_BLENDING_MULTIPLY",[kw]:"ENVMAP_BLENDING_MIX",[Bw]:"ENVMAP_BLENDING_ADD"};function N3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":I3[n.combine]||"ENVMAP_BLENDING_NONE"}function D3(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=R3(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L3(t),f=N3(t),c=M3(t),d=S3(s),m=r.createProgram();let x,v,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ya).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ya).join(`
`),v.length>0&&(v+=`
`)):(x=[Wv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),v=[Wv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?lt.tonemapping_pars_fragment:"",t.toneMapping!==wr?x3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,v3("linearToOutputTexel",t.outputColorSpace),y3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=Fp(o),o=Hv(o,t),o=Gv(o,t),a=Fp(a),a=Hv(a,t),a=Gv(a,t),o=Vv(o),a=Vv(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",t.glslVersion===Hg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=p+x+o,_=p+v+a,y=zv(r,r.VERTEX_SHADER,g),E=zv(r,r.FRAGMENT_SHADER,_);r.attachShader(m,y),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(b){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(m)||"",D=r.getShaderInfoLog(y)||"",W=r.getShaderInfoLog(E)||"",F=N.trim(),G=D.trim(),O=W.trim();let U=!0,z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,E);else{const B=Bv(r,y,"vertex"),X=Bv(r,E,"fragment");Mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+B+`
`+X)}else F!==""?tt("WebGLProgram: Program Info Log:",F):(G===""||O==="")&&(z=!1);z&&(b.diagnostics={runnable:U,programLog:F,vertexShader:{log:G,prefix:x},fragmentShader:{log:O,prefix:v}})}r.deleteShader(y),r.deleteShader(E),M=new gc(r,m),S=w3(r,m)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(m,d3)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p3++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}let U3=0;class F3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new O3(e),t.set(e,i)),i}}class O3{constructor(e){this.id=U3++,this.code=e,this.usedTimes=0}}function z3(n){return n===Ys||n===Vc||n===Wc}function k3(n,e,t,i,r,s){const o=new n1,a=new F3,l=new Set,u=[],h=new Map,f=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,L,b,N,D){const W=b.fog,F=N.geometry,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?b.environment:null,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,U=e.get(M.envMap||G,O),z=c[M.type];let B=i.precision;M.precision!==null&&(B=i.getMaxPrecision(M.precision),B!==M.precision&&tt("WebGLProgram.getParameters:",M.precision,"not supported, using",B,"instead."));const X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=X!==void 0?X.length:0;let re=0;F.morphAttributes.position!==void 0&&(re=1),F.morphAttributes.normal!==void 0&&(re=2),F.morphAttributes.color!==void 0&&(re=3);let Me,Y,pe,Se;if(z){const xe=Qi[z];Me=xe.vertexShader,Y=xe.fragmentShader}else{Me=M.vertexShader,Y=M.fragmentShader;const xe=a.getVertexShaderStage(M),ot=a.getFragmentShaderStage(M);a.update(M,xe,ot),pe=xe.id,Se=ot.id}const ce=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,pt=N.isBatchedMesh===!0,He=!!M.map,Ve=!!M.matcap,_e=!!U,j=_e&&U.isPMREMTexture===!0,ue=!!M.aoMap,oe=!!M.lightMap,ne=!!M.bumpMap&&M.wireframe===!1,ve=!!M.normalMap,qe=!!M.displacementMap,Pe=!!M.emissiveMap,We=!!M.metalnessMap,Ke=!!M.roughnessMap,je=M.anisotropy>0,I=M.clearcoat>0,et=M.diffuseRoughness>0,ke=M.dispersion>0,Ze=M.retroreflectivity>0,ye=M.iridescence>0,_t=M.sheen>0,ze=M.transmission>0,Je=je&&!!M.anisotropyMap,R=I&&!!M.clearcoatMap,T=I&&!!M.clearcoatNormalMap,$=I&&!!M.clearcoatRoughnessMap,ge=et&&!!M.diffuseRoughnessMap,he=ye&&!!M.iridescenceMap,we=ye&&!!M.iridescenceThicknessMap,Re=_t&&!!M.sheenColorMap,se=_t&&!!M.sheenRoughnessMap,le=!!M.specularMap,Ee=!!M.specularColorMap,k=!!M.specularIntensityMap,ae=ze&&!!M.transmissionMap,te=ze&&!!M.thicknessMap,be=!!M.gradientMap,Te=!!M.alphaMap,H=M.alphaTest>0,Z=!!M.alphaHash,fe=!!M.extensions;let C=wr;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(C=n.toneMapping);const J=j?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ce={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:Me,fragmentShader:Y,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:Se,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:B,batching:pt,batchingColor:pt&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:He,matcap:Ve,envMap:_e,envMapMode:_e&&U.mapping,envMapPMREM:j,envMapMaxLod:j?J.length-1:null,envMapSize:j?J[0].width:null,aoMap:ue,lightMap:oe,bumpMap:ne,normalMap:ve,displacementMap:qe,emissiveMap:Pe,normalMapObjectSpace:ve&&M.normalMapType===Vw,normalMapTangentSpace:ve&&M.normalMapType===ia,packedNormalMap:ve&&M.normalMapType===ia&&z3(M.normalMap.format),metalnessMap:We,roughnessMap:Ke,anisotropy:je,anisotropyMap:Je,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:et,diffuseRoughnessMap:ge,dispersion:ke,retroreflection:Ze,iridescence:ye,iridescenceMap:he,iridescenceThicknessMap:we,sheen:_t,sheenColorMap:Re,sheenRoughnessMap:se,specularMap:le,specularColorMap:Ee,specularIntensityMap:k,transmission:ze,transmissionMap:ae,thicknessMap:te,gradientMap:be,opaque:M.transparent===!1&&M.blending===sl&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:H,alphaHash:Z,combine:M.combine,mapUv:He&&d(M.map.channel),aoMapUv:ue&&d(M.aoMap.channel),lightMapUv:oe&&d(M.lightMap.channel),bumpMapUv:ne&&d(M.bumpMap.channel),normalMapUv:ve&&d(M.normalMap.channel),displacementMapUv:qe&&d(M.displacementMap.channel),emissiveMapUv:Pe&&d(M.emissiveMap.channel),metalnessMapUv:We&&d(M.metalnessMap.channel),roughnessMapUv:Ke&&d(M.roughnessMap.channel),anisotropyMapUv:Je&&d(M.anisotropyMap.channel),clearcoatMapUv:R&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:he&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(M.sheenRoughnessMap.channel),specularMapUv:le&&d(M.specularMap.channel),specularColorMapUv:Ee&&d(M.specularColorMap.channel),specularIntensityMapUv:k&&d(M.specularIntensityMap.channel),transmissionMapUv:ae&&d(M.transmissionMap.channel),thicknessMapUv:te&&d(M.thicknessMap.channel),alphaMapUv:Te&&d(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||je),vertexNormals:!!F.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(He||Te),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||F.attributes.normal===void 0&&ve===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:C,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&vt.getTransfer(M.map.colorSpace)===Tt,decodeVideoTextureEmissive:Pe&&M.emissiveMap.isVideoTexture===!0&&vt.getTransfer(M.emissiveMap.colorSpace)===Tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$t,flipSided:M.side===Ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:fe&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&M.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function x(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(v(S,M),p(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function p(M,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function g(M){const S=c[M.type];let L;if(S){const b=Qi[S];L=Dl.clone(b.uniforms)}else L=M.uniforms;return L}function _(M,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new D3(n,S,M,r),u.push(L),h.set(S,L)),L}function y(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),h.delete(M.cacheKey),M.destroy()}}function E(M){a.remove(M)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:g,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:w}}function B3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function H3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Xv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(c){let d=0;return c.isInstancedMesh&&(d+=2),c.isSkinnedMesh&&(d+=1),d}function a(c,d,m,x,v,p){let g=n[e];return g===void 0?(g={id:c.id,object:c,geometry:d,material:m,materialVariant:o(c),groupOrder:x,renderOrder:c.renderOrder,z:v,group:p},n[e]=g):(g.id=c.id,g.object=c,g.geometry=d,g.material=m,g.materialVariant=o(c),g.groupOrder=x,g.renderOrder=c.renderOrder,g.z=v,g.group=p),e++,g}function l(c,d,m,x,v,p,g){g.reversedDepth===!0&&(v=-v);const _=a(c,d,m,x,v,p);m.transmission>0?i.push(_):m.transparent===!0?r.push(_):t.push(_)}function u(c,d,m,x,v,p){const g=a(c,d,m,x,v,p);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function h(c,d){t.length>1&&t.sort(c||H3),i.length>1&&i.sort(d||Xv),r.length>1&&r.sort(d||Xv)}function f(){for(let c=e,d=n.length;c<d;c++){const m=n[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:f,sort:h}}function G3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Yv,n.set(i,[o])):r>=s.length?(o=new Yv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function V3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new me};break;case"SpotLight":t={position:new P,direction:new P,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function W3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let X3=0;function Y3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function q3(n){const e=new V3,t=W3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new P);const r=new P,s=new ft,o=new ft;function a(u){let h=0,f=0,c=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,m=0,x=0,v=0,p=0,g=0,_=0,y=0,E=0,w=0,M=0,S=0,L=0,b=0;u.sort(Y3);for(let D=0,W=u.length;D<W;D++){const F=u[D],G=F.color,O=F.intensity,U=F.distance;let z=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ys?z=F.shadow.map.texture:z=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=G.r*O,f+=G.g*O,c+=G.b*O;else if(F.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(F.sh.coefficients[B],O);b++}else if(F.isSunLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const X=F.shadow,q=t.get(F);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=z;const re=X.getViewportCount();for(let Me=0;Me<re;Me++)i.sunShadowMatrix[x+Me]=X.getMatrix(Me),i.sunShadowCascade[x+Me]=X._cascadeData[Me];x+=re,m++}i.sun[d]=B,d++}else if(F.isDirectionalLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const X=F.shadow,q=t.get(F);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.directionalShadow[v]=q,i.directionalShadowMap[v]=z,i.directionalShadowMatrix[v]=F.shadow.matrix,E++}i.directional[v]=B,v++}else if(F.isSpotLight){const B=e.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy(G).multiplyScalar(O),B.distance=U,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,i.spot[g]=B;const X=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,X.updateMatrices(F),F.castShadow&&L++),i.spotLightMatrix[g]=X.matrix,F.castShadow){const q=t.get(F);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=z,M++}g++}else if(F.isRectAreaLight){const B=e.get(F);B.color.copy(G).multiplyScalar(O),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),i.rectArea[_]=B,_++}else if(F.isPointLight){const B=e.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){const X=F.shadow,q=t.get(F);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=F.shadow.matrix,w++}i.point[p]=B,p++}else if(F.isHemisphereLight){const B=e.get(F);B.skyColor.copy(F.color).multiplyScalar(O),B.groundColor.copy(F.groundColor).multiplyScalar(O),i.hemi[y]=B,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=c;const N=i.hash;(N.sunLength!==d||N.directionalLength!==v||N.pointLength!==p||N.spotLength!==g||N.rectAreaLength!==_||N.hemiLength!==y||N.numSunShadows!==m||N.numDirectionalShadows!==E||N.numPointShadows!==w||N.numSpotShadows!==M||N.numSpotMaps!==S||N.numLightProbes!==b)&&(i.sun.length=d,i.directional.length=v,i.spot.length=g,i.rectArea.length=_,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=b,N.sunLength=d,N.directionalLength=v,N.pointLength=p,N.spotLength=g,N.rectAreaLength=_,N.hemiLength=y,N.numSunShadows=m,N.numDirectionalShadows=E,N.numPointShadows=w,N.numSpotShadows=M,N.numSpotMaps=S,N.numLightProbes=b,i.version=X3++)}function l(u,h){let f=0,c=0,d=0,m=0,x=0,v=0;const p=h.matrixWorldInverse;for(let g=0,_=u.length;g<_;g++){const y=u[g];if(y.isSunLight){const E=i.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),f++}else if(y.isDirectionalLight){const E=i.directional[c];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),c++}else if(y.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function qv(n){const e=new q3(n),t=[],i=[],r=[];function s(f){h.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function u(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function $3(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new qv(n),e.set(r,[a])):s>=o.length?(a=new qv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const K3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z3=`uniform sampler2D shadow_pass;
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
}`,J3=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Q3=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],$v=new ft,Ua=new P,Ff=new P;function j3(n,e,t){let i=new Pl;const r=new de,s=new de,o=new kt,a=new S1,l=new dT,u={},h=t.maxTextureSize,f={[Xs]:Ln,[Ln]:Xs,[$t]:$t},c=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:K3,fragmentShader:Z3}),d=c.clone();d.defines.HORIZONTAL_PASS=1;const m=new ut;m.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new it(m,c),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let p=this.type;this.render=function(w,M,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===zy&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cc);const L=n.getRenderTarget(),b=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(zs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const W=p!==this.type;W&&M.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=w.length;F<G;F++){const O=w[F],U=O.shadow;if(U===void 0){tt("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const z=U.getFrameExtents();r.multiply(z),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/z.x),r.x=s.x*z.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/z.y),r.y=s.y*z.y,U.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||W===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Wa){if(O.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Vn(r.x,r.y,{format:Ys,type:Gn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new sa(r.x,r.y,zi),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=ds,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn}else O.isPointLight?(U.map=new p0(r.x),U.map.depthTexture=new u1(r.x,rr)):(U.map=new Vn(r.x,r.y),U.map.depthTexture=new sa(r.x,r.y,rr)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=ds,this.type===cc?(U.map.depthTexture.compareFunction=B?Ky:$y,U.map.depthTexture.minFilter=Pn,U.map.depthTexture.magFilter=Pn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const X=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,S);const q=U.camera.layers.mask&4294967294?U.camera.layers:S.layers;for(let re=0;re<X;re++){const Me=U.getCamera(re);if(O.isPointLight){const Y=U.camera,pe=U.matrix,Se=O.distance||Y.far;Se!==Y.far&&(Y.far=Se,Y.updateProjectionMatrix()),Ua.setFromMatrixPosition(O.matrixWorld),Y.position.copy(Ua),Ff.copy(Y.position),Ff.add(J3[re]),Y.up.copy(Q3[re]),Y.lookAt(Ff),Y.updateMatrixWorld(),pe.makeTranslation(-Ua.x,-Ua.y,-Ua.z),$v.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix($v,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,re),n.clear();else{re===0&&(n.setRenderTarget(U.map),n.clear());const Y=U.getViewport(re);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),D.viewport(o)}i=U.getFrustum(re),y(M,S,Me,O,q,this.type)}U.isPointLightShadow!==!0&&this.type===Wa&&g(U,S),U.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(L,b,N)};function g(w,M){const S=e.update(x);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vn(r.x,r.y,{format:Ys,type:Gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(M,null,S,c,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(M,null,S,d,x,null)}function _(w,M,S,L){let b=null;const N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)b=N;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const D=b.uuid,W=M.uuid;let F=u[D];F===void 0&&(F={},u[D]=F);let G=F[W];G===void 0&&(G=b.clone(),F[W]=G,M.addEventListener("dispose",E)),b=G}if(b.visible=M.visible,b.wireframe=M.wireframe,L===Wa?b.side=M.shadowSide!==null?M.shadowSide:M.side:b.side=M.shadowSide!==null?M.shadowSide:f[M.side],b.alphaMap=M.alphaMap,b.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,b.map=M.map,b.clipShadows=M.clipShadows,b.clippingPlanes=M.clippingPlanes,b.clipIntersection=M.clipIntersection,b.displacementMap=M.displacementMap,b.displacementScale=M.displacementScale,b.displacementBias=M.displacementBias,b.wireframeLinewidth=M.wireframeLinewidth,b.linewidth=M.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=n.properties.get(b);D.light=S}return b}function y(w,M,S,L,b,N){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Wa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const F=e.update(w),G=w.material;if(Array.isArray(G)){const O=F.groups;for(let U=0,z=O.length;U<z;U++){const B=O[U],X=G[B.materialIndex];if(X&&X.visible){const q=_(w,X,L,N);w.onBeforeShadow(n,w,M,S,F,q,B),n.renderBufferDirect(S,null,F,q,w,B),w.onAfterShadow(n,w,M,S,F,q,B)}}}else if(G.visible){const O=_(w,G,L,N);w.onBeforeShadow(n,w,M,S,F,O,null),n.renderBufferDirect(S,null,F,O,w,null),w.onAfterShadow(n,w,M,S,F,O,null)}}const W=w.children;for(let F=0,G=W.length;F<G;F++)y(W[F],M,S,L,b,N)}function E(w){w.target.removeEventListener("dispose",E);for(const S in u){const L=u[S],b=w.target.uuid;b in L&&(L[b].dispose(),delete L[b])}}}function eC(n,e){function t(){let k=!1;const ae=new kt;let te=null;const be=new kt(0,0,0,0);return{setMask:function(Te){te!==Te&&!k&&(n.colorMask(Te,Te,Te,Te),te=Te)},setLocked:function(Te){k=Te},setClear:function(Te,H,Z,fe,C){C===!0&&(Te*=fe,H*=fe,Z*=fe),ae.set(Te,H,Z,fe),be.equals(ae)===!1&&(n.clearColor(Te,H,Z,fe),be.copy(ae))},reset:function(){k=!1,te=null,be.set(-1,0,0,0)}}}function i(){let k=!1,ae=!1,te=null,be=null,Te=null;return{setReversed:function(H){if(ae!==H){const Z=e.get("EXT_clip_control");H?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),ae=H;const fe=Te;Te=null,this.setClear(fe)}},getReversed:function(){return ae},setTest:function(H){H?ie(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(H){te!==H&&!k&&(n.depthMask(H),te=H)},setFunc:function(H){if(ae&&(H=jw[H]),be!==H){switch(H){case Wd:n.depthFunc(n.NEVER);break;case Xd:n.depthFunc(n.ALWAYS);break;case Yd:n.depthFunc(n.LESS);break;case Tl:n.depthFunc(n.LEQUAL);break;case qd:n.depthFunc(n.EQUAL);break;case $d:n.depthFunc(n.GEQUAL);break;case Kd:n.depthFunc(n.GREATER);break;case Zd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=H}},setLocked:function(H){k=H},setClear:function(H){Te!==H&&(Te=H,ae&&(H=1-H),n.clearDepth(H))},reset:function(){k=!1,te=null,be=null,Te=null,ae=!1}}}function r(){let k=!1,ae=null,te=null,be=null,Te=null,H=null,Z=null,fe=null,C=null;return{setTest:function(J){k||(J?ie(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(J){ae!==J&&!k&&(n.stencilMask(J),ae=J)},setFunc:function(J,Ce,xe){(te!==J||be!==Ce||Te!==xe)&&(n.stencilFunc(J,Ce,xe),te=J,be=Ce,Te=xe)},setOp:function(J,Ce,xe){(H!==J||Z!==Ce||fe!==xe)&&(n.stencilOp(J,Ce,xe),H=J,Z=Ce,fe=xe)},setLocked:function(J){k=J},setClear:function(J){C!==J&&(n.clearStencil(J),C=J)},reset:function(){k=!1,ae=null,te=null,be=null,Te=null,H=null,Z=null,fe=null,C=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let h={},f={},c={},d=new WeakMap,m=[],x=null,v=!1,p=null,g=null,_=null,y=null,E=null,w=null,M=null,S=new me(0,0,0),L=0,b=!1,N=null,D=null,W=null,F=null,G=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,z=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=z>=2);let X=null,q={};const re=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Y=new kt().fromArray(re),pe=new kt().fromArray(Me);function Se(k,ae,te,be){const Te=new Uint8Array(4),H=n.createTexture();n.bindTexture(k,H),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<te;Z++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(ae+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return H}const ce={};ce[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Tl),ne(!1),ve(zg),ie(n.CULL_FACE),ue(zs);function ie(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function De(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function pt(k,ae){return c[k]!==ae?(n.bindFramebuffer(k,ae),c[k]=ae,k===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=ae),k===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function He(k,ae){let te=m,be=!1;if(k){te=d.get(ae),te===void 0&&(te=[],d.set(ae,te));const Te=k.textures;if(te.length!==Te.length||te[0]!==n.COLOR_ATTACHMENT0){for(let H=0,Z=Te.length;H<Z;H++)te[H]=n.COLOR_ATTACHMENT0+H;te.length=Te.length,be=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,be=!0);be&&n.drawBuffers(te)}function Ve(k){return x!==k?(n.useProgram(k),x=k,!0):!1}const _e={[Mo]:n.FUNC_ADD,[Sw]:n.FUNC_SUBTRACT,[ww]:n.FUNC_REVERSE_SUBTRACT};_e[Ew]=n.MIN,_e[Tw]=n.MAX;const j={[Aw]:n.ZERO,[bw]:n.ONE,[Cw]:n.SRC_COLOR,[ky]:n.SRC_ALPHA,[Dw]:n.SRC_ALPHA_SATURATE,[Iw]:n.DST_COLOR,[Pw]:n.DST_ALPHA,[Rw]:n.ONE_MINUS_SRC_COLOR,[By]:n.ONE_MINUS_SRC_ALPHA,[Nw]:n.ONE_MINUS_DST_COLOR,[Lw]:n.ONE_MINUS_DST_ALPHA,[Uw]:n.CONSTANT_COLOR,[Fw]:n.ONE_MINUS_CONSTANT_COLOR,[Ow]:n.CONSTANT_ALPHA,[zw]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(k,ae,te,be,Te,H,Z,fe,C,J){if(k===zs){v===!0&&(De(n.BLEND),v=!1);return}if(v===!1&&(ie(n.BLEND),v=!0),k!==Mw){if(k!==p||J!==b){if((g!==Mo||E!==Mo)&&(n.blendEquation(n.FUNC_ADD),g=Mo,E=Mo),J)switch(k){case sl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFunc(n.ONE,n.ONE);break;case kg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Mt("WebGLState: Invalid blending: ",k);break}else switch(k){case sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kg:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bg:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",k);break}_=null,y=null,w=null,M=null,S.set(0,0,0),L=0,p=k,b=J}return}Te=Te||ae,H=H||te,Z=Z||be,(ae!==g||Te!==E)&&(n.blendEquationSeparate(_e[ae],_e[Te]),g=ae,E=Te),(te!==_||be!==y||H!==w||Z!==M)&&(n.blendFuncSeparate(j[te],j[be],j[H],j[Z]),_=te,y=be,w=H,M=Z),(fe.equals(S)===!1||C!==L)&&(n.blendColor(fe.r,fe.g,fe.b,C),S.copy(fe),L=C),p=k,b=!1}function oe(k,ae){k.side===$t?De(n.CULL_FACE):ie(n.CULL_FACE);let te=k.side===Ln;ae&&(te=!te),ne(te),k.blending===sl&&k.transparent===!1?ue(zs):ue(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const be=k.stencilWrite;a.setTest(be),be&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Pe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){N!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),N=k)}function ve(k){k!==xw?(ie(n.CULL_FACE),k!==D&&(k===zg?n.cullFace(n.BACK):k===yw?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),D=k}function qe(k){k!==W&&(U&&n.lineWidth(k),W=k)}function Pe(k,ae,te){k?(ie(n.POLYGON_OFFSET_FILL),(F!==ae||G!==te)&&(F=ae,G=te,o.getReversed()&&(ae=-ae,te=-te),n.polygonOffset(ae,te))):De(n.POLYGON_OFFSET_FILL)}function We(k){k?ie(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function Ke(k){k===void 0&&(k=n.TEXTURE0+O-1),X!==k&&(n.activeTexture(k),X=k)}function je(k,ae,te){te===void 0&&(X===null?te=n.TEXTURE0+O-1:te=X);let be=q[te];be===void 0&&(be={type:void 0,texture:void 0},q[te]=be),(be.type!==k||be.texture!==ae)&&(X!==te&&(n.activeTexture(te),X=te),n.bindTexture(k,ae||ce[k]),be.type=k,be.texture=ae)}function I(){const k=q[X];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function ke(){try{n.compressedTexImage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function Ze(){try{n.texSubImage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function ye(){try{n.texSubImage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function Je(){try{n.texStorage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function R(){try{n.texStorage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function T(){try{n.texImage2D(...arguments)}catch(k){Mt("WebGLState:",k)}}function $(){try{n.texImage3D(...arguments)}catch(k){Mt("WebGLState:",k)}}function ge(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function he(k,ae){f[k]!==ae&&(n.pixelStorei(k,ae),f[k]=ae)}function we(k){Y.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function Re(k){pe.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),pe.copy(k))}function se(k,ae){let te=u.get(ae);te===void 0&&(te=new WeakMap,u.set(ae,te));let be=te.get(k);be===void 0&&(be=n.getUniformBlockIndex(ae,k.name),n.uniformBlockBinding(ae,be,be),te.set(k,be))}function le(k,ae,te){const Te=u.get(ae).get(k);l[Te]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,te),l[Te]=te)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,q={},c={},l={},d=new WeakMap,m=[],x=null,v=!1,p=null,g=null,_=null,y=null,E=null,w=null,M=null,S=new me(0,0,0),L=0,b=!1,N=null,D=null,W=null,F=null,G=null,Y.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:De,bindFramebuffer:pt,drawBuffers:He,useProgram:Ve,setBlending:ue,setMaterial:oe,setFlipSided:ne,setCullFace:ve,setLineWidth:qe,setPolygonOffset:Pe,setScissorTest:We,activeTexture:Ke,bindTexture:je,unbindTexture:I,compressedTexImage2D:et,compressedTexImage3D:ke,texImage2D:T,texImage3D:$,pixelStorei:he,getParameter:ge,updateUBOMapping:se,uniformBlockBinding:le,texStorage2D:Je,texStorage3D:R,texSubImage2D:Ze,texSubImage3D:ye,compressedTexSubImage2D:_t,compressedTexSubImage3D:ze,scissor:we,viewport:Re,reset:Ee}}function tC(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new de,h=new WeakMap,f=new Set;let c;const d=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return v?new OffscreenCanvas(R,T):qc("canvas")}function g(R,T,$){let ge=1;const he=Je(R);if((he.width>$||he.height>$)&&(ge=$/Math.max(he.width,he.height)),ge<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const we=Math.floor(ge*he.width),Re=Math.floor(ge*he.height);c===void 0&&(c=p(we,Re));const se=T?p(we,Re):c;return se.width=we,se.height=Re,se.getContext("2d").drawImage(R,0,0,we,Re),tt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+we+"x"+Re+")."),se}else return"data"in R&&tt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function _(R){return R.generateMipmaps}function y(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,T,$,ge,he,we=!1){if(R!==null){if(n[R]!==void 0)return n[R];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Re;ge&&(Re=e.get("EXT_texture_norm16"),Re||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===n.RED&&($===n.FLOAT&&(se=n.R32F),$===n.HALF_FLOAT&&(se=n.R16F),$===n.UNSIGNED_BYTE&&(se=n.R8),$===n.UNSIGNED_SHORT&&Re&&(se=Re.R16_EXT),$===n.SHORT&&Re&&(se=Re.R16_SNORM_EXT)),T===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.R8UI),$===n.UNSIGNED_SHORT&&(se=n.R16UI),$===n.UNSIGNED_INT&&(se=n.R32UI),$===n.BYTE&&(se=n.R8I),$===n.SHORT&&(se=n.R16I),$===n.INT&&(se=n.R32I)),T===n.RG&&($===n.FLOAT&&(se=n.RG32F),$===n.HALF_FLOAT&&(se=n.RG16F),$===n.UNSIGNED_BYTE&&(se=n.RG8),$===n.UNSIGNED_SHORT&&Re&&(se=Re.RG16_EXT),$===n.SHORT&&Re&&(se=Re.RG16_SNORM_EXT)),T===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RG8UI),$===n.UNSIGNED_SHORT&&(se=n.RG16UI),$===n.UNSIGNED_INT&&(se=n.RG32UI),$===n.BYTE&&(se=n.RG8I),$===n.SHORT&&(se=n.RG16I),$===n.INT&&(se=n.RG32I)),T===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGB8UI),$===n.UNSIGNED_SHORT&&(se=n.RGB16UI),$===n.UNSIGNED_INT&&(se=n.RGB32UI),$===n.BYTE&&(se=n.RGB8I),$===n.SHORT&&(se=n.RGB16I),$===n.INT&&(se=n.RGB32I)),T===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),$===n.UNSIGNED_INT&&(se=n.RGBA32UI),$===n.BYTE&&(se=n.RGBA8I),$===n.SHORT&&(se=n.RGBA16I),$===n.INT&&(se=n.RGBA32I)),T===n.RGB&&($===n.UNSIGNED_SHORT&&Re&&(se=Re.RGB16_EXT),$===n.SHORT&&Re&&(se=Re.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),T===n.RGBA){const le=we?Yc:vt.getTransfer(he);$===n.FLOAT&&(se=n.RGBA32F),$===n.HALF_FLOAT&&(se=n.RGBA16F),$===n.UNSIGNED_BYTE&&(se=le===Tt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Re&&(se=Re.RGBA16_EXT),$===n.SHORT&&Re&&(se=Re.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function M(R,T){let $;return R?T===null||T===rr||T===na?$=n.DEPTH24_STENCIL8:T===zi?$=n.DEPTH32F_STENCIL8:T===Cl&&($=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rr||T===na?$=n.DEPTH_COMPONENT24:T===zi?$=n.DEPTH_COMPONENT32F:T===Cl&&($=n.DEPTH_COMPONENT16),$}function S(R,T){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==vn&&R.minFilter!==Pn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function L(R){const T=new WeakRef(R);i.get(R).__ref=T,m.add(T),x.register(R,T,T)}function b(R){const T=i.get(R).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function N(R){W(R.target)}function D(R){F(R.target)}function W(R){R.removeEventListener("dispose",N),b(R),O(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function F(R){R.removeEventListener("dispose",D),b(R),z(R)}function G(){for(const R of m){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):W(T))}m.clear(),f.clear()}function O(R){const T=i.get(R);if(T.__webglInit===void 0)return;const $=R.source,ge=d.get($);if(ge){const he=ge[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&U(R),Object.keys(ge).length===0&&d.delete($)}i.remove(R)}function U(R){const T=i.get(R);n.deleteTexture(T.__webglTexture);const $=R.source,ge=d.get($);delete ge[T.__cacheKey],o.memory.textures--}function z(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const $=R.depthTexture;if($&&$.renderTarget===R&&W($),R.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let we=0;we<T.__webglFramebuffer[he].length;we++)n.deleteFramebuffer(T.__webglFramebuffer[he][we]);else n.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)n.deleteFramebuffer(T.__webglFramebuffer[he]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ge=R.textures;for(let he=0,we=ge.length;he<we;he++){const Re=i.get(ge[he]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(ge[he])}i.remove(R)}let B=0;function X(){B=0}function q(){return B}function re(R){B=R}function Me(){const R=B;return R>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,R}function Y(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function pe(R,T){const $=i.get(R);if(R.isVideoTexture&&_t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){const ge=R.image;if(ge===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe($,R,T);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+T)}function Se(R,T){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){oe($,R,T);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+T)}function ce(R,T){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){oe($,R,T);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+T)}function ie(R,T){const $=i.get(R);if(R.version>0&&$.__version!==R.version){ne($,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+T)}const De={[bl]:n.REPEAT,[yr]:n.CLAMP_TO_EDGE,[Jd]:n.MIRRORED_REPEAT},pt={[vn]:n.NEAREST,[Hw]:n.NEAREST_MIPMAP_NEAREST,[uu]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[sf]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},He={[Xw]:n.NEVER,[Zy]:n.ALWAYS,[Yw]:n.LESS,[$y]:n.LEQUAL,[qw]:n.EQUAL,[Ky]:n.GEQUAL,[$w]:n.GREATER,[Kw]:n.NOTEQUAL};function Ve(R,T){if(T.type===zi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pn||T.magFilter===sf||T.magFilter===uu||T.magFilter===es||T.minFilter===Pn||T.minFilter===sf||T.minFilter===uu||T.minFilter===es)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,De[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,De[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,De[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,pt[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,pt[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==uu&&T.minFilter!==es||T.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function _e(R,T){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),L(T));const ge=T.source;let he=d.get(ge);he===void 0&&(he={},d.set(ge,he));const we=Y(T);if(we!==R.__cacheKey){he[we]===void 0&&(he[we]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),he[we].usedTimes++;const Re=he[R.__cacheKey];Re!==void 0&&(he[R.__cacheKey].usedTimes--,Re.usedTimes===0&&U(T)),R.__cacheKey=we,R.__webglTexture=he[we].texture}return $}function j(R,T,$){return Math.floor(Math.floor(R/$)/T)}function ue(R,T,$,ge){const we=R.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,$,ge,T.data);else{we.sort((k,ae)=>k.start-ae.start);let Re=0;for(let k=1;k<we.length;k++){const ae=we[Re],te=we[k],be=ae.start+ae.count,Te=j(te.start,T.width,4),H=j(ae.start,T.width,4);te.start<=be+1&&Te===H&&j(te.start+te.count-1,T.width,4)===Te?ae.count=Math.max(ae.count,te.start+te.count-ae.start):(++Re,we[Re]=te)}we.length=Re+1;const se=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let k=0,ae=we.length;k<ae;k++){const te=we[k],be=Math.floor(te.start/4),Te=Math.ceil(te.count/4),H=be%T.width,Z=Math.floor(be/T.width),fe=Te,C=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,H),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,H,Z,fe,C,$,ge,T.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function oe(R,T,$){let ge=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ge=n.TEXTURE_3D);const he=_e(R,T),we=T.source;t.bindTexture(ge,R.__webglTexture,n.TEXTURE0+$);const Re=i.get(we);if(we.version!==Re.__version||he===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const C=vt.getPrimaries(vt.workingColorSpace),J=T.colorSpace===Zr?null:vt.getPrimaries(T.colorSpace),Ce=T.colorSpace===Zr||C===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let le=g(T.image,!1,r.maxTextureSize);le=ze(T,le);const Ee=s.convert(T.format,T.colorSpace),k=s.convert(T.type);let ae=w(T.internalFormat,Ee,k,T.normalized,T.colorSpace,T.isVideoTexture);Ve(ge,T);let te;const be=T.mipmaps,Te=T.isVideoTexture!==!0,H=Re.__version===void 0||he===!0,Z=we.dataReady,fe=S(T,le);if(T.isDepthTexture)ae=M(T.format===ts,T.type),H&&(Te?t.texStorage2D(n.TEXTURE_2D,1,ae,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,ae,le.width,le.height,0,Ee,k,null));else if(T.isDataTexture)if(be.length>0){Te&&H&&t.texStorage2D(n.TEXTURE_2D,fe,ae,be[0].width,be[0].height);for(let C=0,J=be.length;C<J;C++)te=be[C],Te?Z&&t.texSubImage2D(n.TEXTURE_2D,C,0,0,te.width,te.height,Ee,k,te.data):t.texImage2D(n.TEXTURE_2D,C,ae,te.width,te.height,0,Ee,k,te.data);T.generateMipmaps=!1}else Te?(H&&t.texStorage2D(n.TEXTURE_2D,fe,ae,le.width,le.height),Z&&ue(T,le,Ee,k)):t.texImage2D(n.TEXTURE_2D,0,ae,le.width,le.height,0,Ee,k,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&H&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,ae,be[0].width,be[0].height,le.depth);for(let C=0,J=be.length;C<J;C++)if(te=be[C],T.format!==ki)if(Ee!==null)if(Te){if(Z)if(T.layerUpdates.size>0){const Ce=bv(te.width,te.height,T.format,T.type);for(const xe of T.layerUpdates){const ot=te.data.subarray(xe*Ce/te.data.BYTES_PER_ELEMENT,(xe+1)*Ce/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,xe,te.width,te.height,1,Ee,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,0,te.width,te.height,le.depth,Ee,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,C,ae,te.width,te.height,le.depth,0,te.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,0,te.width,te.height,le.depth,Ee,k,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,C,ae,te.width,te.height,le.depth,0,Ee,k,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Te&&H&&t.texStorage2D(n.TEXTURE_2D,fe,ae,be[0].width,be[0].height);for(let C=0,J=be.length;C<J;C++)te=be[C],T.format!==ki?Ee!==null?Te?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,C,0,0,te.width,te.height,Ee,te.data):t.compressedTexImage2D(n.TEXTURE_2D,C,ae,te.width,te.height,0,te.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Z&&t.texSubImage2D(n.TEXTURE_2D,C,0,0,te.width,te.height,Ee,k,te.data):t.texImage2D(n.TEXTURE_2D,C,ae,te.width,te.height,0,Ee,k,te.data)}else if(T.isDataArrayTexture)if(Te){if(H&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,ae,le.width,le.height,le.depth),Z)if(T.layerUpdates.size>0){const C=bv(le.width,le.height,T.format,T.type);for(const J of T.layerUpdates){const Ce=le.data.subarray(J*C/le.data.BYTES_PER_ELEMENT,(J+1)*C/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,le.width,le.height,1,Ee,k,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ee,k,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,le.width,le.height,le.depth,0,Ee,k,le.data);else if(T.isData3DTexture)Te?(H&&t.texStorage3D(n.TEXTURE_3D,fe,ae,le.width,le.height,le.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ee,k,le.data)):t.texImage3D(n.TEXTURE_3D,0,ae,le.width,le.height,le.depth,0,Ee,k,le.data);else if(T.isFramebufferTexture){if(H)if(Te)t.texStorage2D(n.TEXTURE_2D,fe,ae,le.width,le.height);else{let C=le.width,J=le.height;for(let Ce=0;Ce<fe;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,ae,C,J,0,Ee,k,null),C>>=1,J>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const C=n.canvas;if(C.hasAttribute("layoutsubtree")||C.setAttribute("layoutsubtree","true"),le.parentNode!==C){C.appendChild(le),f.add(T),C.onpaint=J=>{const Ce=J.changedElements;for(const xe of f)Ce.includes(xe.image)&&(xe.needsUpdate=!0)},C.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{const Ce=n.RGBA,xe=n.RGBA,ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ce,xe,ot,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Te&&H){const C=Je(be[0]);t.texStorage2D(n.TEXTURE_2D,fe,ae,C.width,C.height)}for(let C=0,J=be.length;C<J;C++)te=be[C],Te?Z&&t.texSubImage2D(n.TEXTURE_2D,C,0,0,Ee,k,te):t.texImage2D(n.TEXTURE_2D,C,ae,Ee,k,te);T.generateMipmaps=!1}else if(Te){if(H){const C=Je(le);t.texStorage2D(n.TEXTURE_2D,fe,ae,C.width,C.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,k,le)}else t.texImage2D(n.TEXTURE_2D,0,ae,Ee,k,le);_(T)&&T.mipmapsAutoUpdate===!0&&y(ge),Re.__version=we.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ne(R,T,$){if(T.image.length!==6)return;const ge=_e(R,T),he=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+$);const we=i.get(he);if(he.version!==we.__version||ge===!0){t.activeTexture(n.TEXTURE0+$);const Re=vt.getPrimaries(vt.workingColorSpace),se=T.colorSpace===Zr?null:vt.getPrimaries(T.colorSpace),le=T.colorSpace===Zr||Re===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let xe=0;xe<6;xe++)!Ee&&!k?ae[xe]=g(T.image[xe],!0,r.maxCubemapSize):ae[xe]=k?T.image[xe].image:T.image[xe],ae[xe]=ze(T,ae[xe]);const te=ae[0],be=s.convert(T.format,T.colorSpace),Te=s.convert(T.type);let H=w(T.internalFormat,be,Te,T.normalized,T.colorSpace);const Z=T.isVideoTexture!==!0,fe=we.__version===void 0||ge===!0,C=he.dataReady;let J=S(T,te);Ve(n.TEXTURE_CUBE_MAP,T);let Ce;if(T.isDepthTexture){if(H=M(T.format===ts,T.type),fe)if(Z)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,H,te.width,te.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,H,te.width,te.height,0,be,Te,null)}else if(Ee){Z&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,J,H,te.width,te.height);for(let xe=0;xe<6;xe++){Ce=ae[xe].mipmaps;for(let ot=0;ot<Ce.length;ot++){const bt=Ce[ot];T.format!==ki?be!==null?Z?C&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,bt.width,bt.height,be,bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,H,bt.width,bt.height,0,bt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,bt.width,bt.height,be,Te,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,H,bt.width,bt.height,0,be,Te,bt.data)}}}else{if(Ce=T.mipmaps,Z&&fe){Ce.length>0&&J++;const xe=Je(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,J,H,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(k){Z?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ae[xe].width,ae[xe].height,be,Te,ae[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,H,ae[xe].width,ae[xe].height,0,be,Te,ae[xe].data);for(let ot=0;ot<Ce.length;ot++){const Ct=Ce[ot].image[xe].image;Z?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,Ct.width,Ct.height,be,Te,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,H,Ct.width,Ct.height,0,be,Te,Ct.data)}}else{Z?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,be,Te,ae[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,H,be,Te,ae[xe]);for(let ot=0;ot<Ce.length;ot++){const bt=Ce[ot];Z?C&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,be,Te,bt.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,H,be,Te,bt.image[xe])}}}_(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),we.__version=he.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ve(R,T,$,ge,he,we){const Re=s.convert($.format,$.colorSpace),se=s.convert($.type),le=w($.internalFormat,Re,se,$.normalized,$.colorSpace),Ee=i.get(T),k=i.get($);if(k.__renderTarget=T,!Ee.__hasExternalTextures){const ae=Math.max(1,T.width>>we),te=Math.max(1,T.height>>we);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,we,le,ae,te,T.depth,0,Re,se,null):t.texImage2D(he,we,le,ae,te,0,Re,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,he,k.__webglTexture,0,Ze(T)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,he,k.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(R,T,$){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){const ge=T.depthTexture,he=ge&&ge.isDepthTexture?ge.type:null,we=M(T.stencilBuffer,he),Re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(T),we,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(T),we,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,we,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,R)}else{const ge=T.textures;for(let he=0;he<ge.length;he++){const we=ge[he],Re=s.convert(we.format,we.colorSpace),se=s.convert(we.type),le=w(we.internalFormat,Re,se,we.normalized,we.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(T),le,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(T),le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,le,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(R,T,$){const ge=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(T.depthTexture);he.__renderTarget=T;const we=ge?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),ge?ie(T.depthTexture,0):pe(T.depthTexture,0);const Re=he.__webglTexture,se=Ze(T),le=ge?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Ee=T.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ds)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,le,Re,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,le,Re,0);else if(T.depthTexture.format===ts)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,le,Re,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,le,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(R){const T=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const ge=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ge){const he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ge.removeEventListener("dispose",he)};ge.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=ge}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let ge=0;ge<6;ge++)Pe(T.__webglFramebuffer[ge],R,ge);else R.texture.mipmaps.length>0?Pe(T.__webglFramebuffer[0],R,0):Pe(T.__webglFramebuffer,R,0);else if($){T.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ge]),T.__webglDepthbuffer[ge]===void 0)T.__webglDepthbuffer[ge]=n.createRenderbuffer(),qe(T.__webglDepthbuffer[ge],R,!1);else{const he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,we)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),qe(T.__webglDepthbuffer,R,!1);else{const he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(R,T,$){const ge=i.get(R);T!==void 0&&ve(ge.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&We(R)}function je(R){const T=R.texture,$=i.get(R),ge=i.get(T);R.addEventListener("dispose",D),L(R);const he=R.textures,we=R.isWebGLCubeRenderTarget===!0,Re=he.length>1;if(Re||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=T.version,o.memory.textures++),we){$.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){$.__webglFramebuffer[se]=[];for(let le=0;le<T.mipmaps.length;le++)$.__webglFramebuffer[se][le]=n.createFramebuffer()}else $.__webglFramebuffer[se]=n.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)$.__webglFramebuffer[se]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Re)for(let se=0,le=he.length;se<le;se++){const Ee=i.get(he[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ye(R)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let se=0;se<he.length;se++){const le=he[se];$.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const Ee=s.convert(le.format,le.colorSpace),k=s.convert(le.type),ae=w(le.internalFormat,Ee,k,le.normalized,le.colorSpace,R.isXRRenderTarget===!0),te=Ze(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,$.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),qe($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)ve($.__webglFramebuffer[se][le],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,le);else ve($.__webglFramebuffer[se],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);_(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let se=0,le=he.length;se<le;se++){const Ee=he[se],k=i.get(Ee);let ae=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,k.__webglTexture),Ve(ae,Ee),ve($.__webglFramebuffer,R,Ee,n.COLOR_ATTACHMENT0+se,ae,0),_(Ee)&&y(ae)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,ge.__webglTexture),Ve(se,T),T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)ve($.__webglFramebuffer[le],R,T,n.COLOR_ATTACHMENT0,se,le);else ve($.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,se,0);_(T)?y(se):T.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&We(R)}function I(R){const T=R.textures;for(let $=0,ge=T.length;$<ge;$++){const he=T[$];if(_(he)&&he.mipmapsAutoUpdate===!0){const we=E(R),Re=i.get(he).__webglTexture;t.bindTexture(we,Re),y(we),t.unbindTexture()}}}const et=[];function ke(R){if(R.samples>0){if(ye(R)===!1){const T=R.textures,$=R.width,ge=R.height;let he=n.COLOR_BUFFER_BIT;const we=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(R),se=T.length>1;if(se)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);const k=i.get(T[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,$,ge,0,0,$,ge,he,n.NEAREST),l===!0&&(et.length=0,et.push(n.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&et.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);const k=i.get(T[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ze(R){return Math.min(r.maxSamples,R.samples)}function ye(R){const T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _t(R){const T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function ze(R,T){const $=R.colorSpace,ge=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==Xc&&$!==Zr&&(vt.getTransfer($)===Tt?(ge!==ki||he!==ai)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",$)),T}function Je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Me,this.resetTextureUnits=X,this.getTextureUnits=q,this.setTextureUnits=re,this.setTexture2D=pe,this.setTexture2DArray=Se,this.setTexture3D=ce,this.setTextureCube=ie,this.rebindTextures=Ke,this.setupRenderTarget=je,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ye,this.dispose=G}function nC(n,e){function t(i,r=Zr){let s;const o=vt.getTransfer(r);if(i===ai)return n.UNSIGNED_BYTE;if(i===Wm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gy)return n.BYTE;if(i===Vy)return n.SHORT;if(i===Cl)return n.UNSIGNED_SHORT;if(i===Vm)return n.INT;if(i===rr)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===Yy)return n.ALPHA;if(i===qy)return n.RGB;if(i===ki)return n.RGBA;if(i===ds)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===Ym)return n.RED;if(i===qm)return n.RED_INTEGER;if(i===Ys)return n.RG;if(i===$m)return n.RG_INTEGER;if(i===Km)return n.RGBA_INTEGER;if(i===hc||i===fc||i===dc||i===pc)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qd||i===jd||i===ep||i===tp)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ep)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===np||i===ip||i===rp||i===sp||i===op||i===Vc||i===ap)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===np||i===ip)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===sp)return s.COMPRESSED_R11_EAC;if(i===op)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Vc)return s.COMPRESSED_RG11_EAC;if(i===ap)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lp||i===up||i===cp||i===hp||i===fp||i===dp||i===pp||i===mp||i===gp||i===vp||i===_p||i===xp||i===yp||i===Mp)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===lp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===up)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_p)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mp)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sp||i===wp||i===Ep)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sp)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ep)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tp||i===Ap||i===Wc||i===bp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ap)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const iC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rC=`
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

}`;class sC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new c1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new cn({vertexShader:iC,fragmentShader:rC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Vl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class oC extends Js{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,h=null,f=null,c=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",v=new sC,p={},g=t.getContextAttributes();let _=null,y=null;const E=[],w=[],M=new de;let S=null,L=null;const b=new oi;b.viewport=new kt;const N=new oi;N.viewport=new kt;const D=[b,N],W=new gT;let F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=E[Y];return pe===void 0&&(pe=new pf,E[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=E[Y];return pe===void 0&&(pe=new pf,E[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=E[Y];return pe===void 0&&(pe=new pf,E[Y]=pe),pe.getHandSpace()};function O(Y){const pe=w.indexOf(Y.inputSource);if(pe===-1)return;const Se=E[pe];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,u||o),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",z);for(let Y=0;Y<E.length;Y++){const pe=w[Y];pe!==null&&(w[Y]=null,E[Y].disconnect(pe))}F=null,G=null,v.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(_),d=null,c=null,f=null,r=null,y=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),L!==null){const Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",U),r.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,ce=null,ie=null;g.depth&&(ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=g.stencil?ts:ds,ce=g.stencil?na:rr);const De={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};f=this.getBinding(),c=f.createProjectionLayer(De),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),y=new Vn(c.textureWidth,c.textureHeight,{format:ki,type:ai,depthTexture:new sa(c.textureWidth,c.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const Se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Vn(d.framebufferWidth,d.framebufferHeight,{format:ki,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Me.setContext(r),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(Y){for(let pe=0;pe<Y.removed.length;pe++){const Se=Y.removed[pe],ce=w.indexOf(Se);ce>=0&&(w[ce]=null,E[ce].disconnect(Se))}for(let pe=0;pe<Y.added.length;pe++){const Se=Y.added[pe];let ce=w.indexOf(Se);if(ce===-1){for(let De=0;De<E.length;De++)if(De>=w.length){w.push(Se),ce=De;break}else if(w[De]===null){w[De]=Se,ce=De;break}if(ce===-1)break}const ie=E[ce];ie&&ie.connect(Se)}}function B(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let pe=Y.near,Se=Y.far;v.texture!==null&&(v.depthNear>0&&(pe=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),W.near=N.near=b.near=pe,W.far=N.far=b.far=Se,(F!==W.near||G!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),F=W.near,G=W.far),W.layers.mask=Y.layers.mask|6,b.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;const ce=Y.parent,ie=W.cameras;B(W,ce);for(let De=0;De<ie.length;De++)B(ie[De],ce);W.projectionMatrix.copy(b.projectionMatrix),W.projectionMatrixInverse.copy(b.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,W,ce)};function X(Y,pe,Se){Se===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Cp*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(Y){l=Y,c!==null&&(c.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(W)},this.getCameraTexture=function(Y){return p[Y]};let q=null;function re(Y,pe){if(h=pe.getViewerPose(u||o),m=pe,h!==null){const Se=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ce=!1;Se.length!==W.cameras.length&&(W.cameras.length=0,ce=!0);for(let He=0;He<Se.length;He++){const Ve=Se[He];let _e=null;if(d!==null)_e=d.getViewport(Ve);else{const ue=f.getViewSubImage(c,Ve);_e=ue.viewport,He===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let j=D[He];j===void 0&&(j=new oi,j.layers.enable(He),j.viewport=new kt,D[He]=j),j.matrix.fromArray(Ve.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ve.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(_e.x,_e.y,_e.width,_e.height),He===0&&(W.matrix.copy(j.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ce===!0&&W.cameras.push(j)}const ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const He=f.getDepthInformation(Se[0]);He&&He.isValid&&He.texture&&v.init(He,r.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let He=0;He<Se.length;He++){const Ve=Se[He].camera;if(Ve){let _e=p[Ve];_e||(_e=new c1,p[Ve]=_e);const j=f.getCameraImage(Ve);_e.sourceTexture=j}}}}for(let Se=0;Se<E.length;Se++){const ce=w[Se],ie=E[Se];ce!==null&&ie!==void 0&&ie.update(ce,pe,u||o)}q&&q(Y,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),m=null}const Me=new b1;Me.setAnimationLoop(re),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}}const aC=new ft,O1=new rt;O1.set(-1,0,0,0,1,0,0,0,1);function lC(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,y1(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function r(v,p,g,_,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(v,p):p.isMeshLambertMaterial?(s(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(v,p),f(v,p)):p.isMeshPhongMaterial?(s(v,p),h(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(v,p),c(v,p),p.isMeshPhysicalMaterial&&d(v,p,y)):p.isMeshMatcapMaterial?(s(v,p),m(v,p)):p.isMeshDepthMaterial?s(v,p):p.isMeshDistanceMaterial?(s(v,p),x(v,p)):p.isMeshNormalMaterial?s(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?l(v,p,g,_):p.isSpriteMaterial?u(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===Ln&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===Ln&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const g=e.get(p),_=g.envMap,y=g.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(aC.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(O1),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,g,_){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*g,v.scale.value=_*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function f(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function c(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,g){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ln&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function x(v,p){const g=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uC(n,e,t,i){let r={},s={};function o(g,_){const y=_.program;i.uniformBlockBinding(g,y,r[g.id])}function a(g,_){let y=r[g.id];y===void 0&&(m(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",v));const E=_.program;i.updateUBOMapping(g,E);const w=e.render.frame;s[g.id]!==w&&(u(g),s[g.id]=w)}function l(g){const _=n.createBuffer(),y=g.__size,E=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function u(g){const _=r[g.id],y=g.uniforms,E=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,M=y.length;w<M;w++){const S=y[w];if(Array.isArray(S))for(let L=0,b=S.length;L<b;L++)h(S[L],w,L,E);else h(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(g,_,y,E){if(c(g,_,y,E)===!0){const w=g.__offset,M=g.value;if(Array.isArray(M)){let S=0;for(let L=0;L<M.length;L++){const b=M[L],N=x(b,!0);f(b,g.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,g.__data)}}function f(g,_,y){typeof g=="number"||typeof g=="boolean"?_[y]=g:g.isMatrix3?(_[y]=g.elements[0],_[y+1]=g.elements[1],_[y+2]=g.elements[2],_[y+3]=0,_[y+4]=g.elements[3],_[y+5]=g.elements[4],_[y+6]=g.elements[5],_[y+7]=0,_[y+8]=g.elements[6],_[y+9]=g.elements[7],_[y+10]=g.elements[8],_[y+11]=0):ArrayBuffer.isView(g)?_.set(g.subarray(0,_.length-y),y):g.toArray(_,y)}function c(g,_,y,E){const w=g.value,M=_+"_"+y;if(Array.isArray(w)){E[M]===void 0&&(E[M]=[]);const S=E[M];let L=!1;for(let b=0;b<w.length;b++)d(w[b],S,b)===!0&&(L=!0);return L}return d(w,E,M)}function d(g,_,y){if(_[y]===void 0)return typeof g=="number"||typeof g=="boolean"?_[y]=g:ArrayBuffer.isView(g)?_[y]=g.slice():_[y]=g.clone(),!0;{const E=_[y];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return _[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function m(g){const _=g.uniforms;let y=0;const E=16;for(let M=0,S=_.length;M<S;M++){const L=Array.isArray(_[M])?_[M]:[_[M]];for(let b=0,N=L.length;b<N;b++){const D=L[b],W=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(_[M])||Array.isArray(D.value);let G=y;for(let U=0,z=W.length;U<z;U++){const B=W[U],X=x(B,F),q=y%E,re=q%X.boundary,Me=q+re;y+=re,Me!==0&&E-Me<X.storage&&(y+=E-Me),U===0&&(G=y),y+=X.storage}const O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((y-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}const w=y%E;return w>0&&(y+=E-w),g.__size=y,g.__cache={},this}function x(g,_){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",g),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(g){const _=g.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:p}}const cC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function hC(){return Ki===null&&(Ki=new t0(cC,16,16,Ys,Gn),Ki.name="DFG_LUT",Ki.minFilter=Pn,Ki.magFilter=Pn,Ki.wrapS=yr,Ki.wrapT=yr,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class fC{constructor(e={}){const{canvas:t=Jw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:d=ai}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=d,v=new Set([Km,$m,qm]),p=new Set([ai,rr,Cl,na,Wm,Xm]),g=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const M=[],S=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let N=!1,D=null,W=null,F=null,G=null;this._outputColorSpace=si;let O=0,U=0,z=null,B=-1,X=null;const q=new kt,re=new kt;let Me=null;const Y=new me(0);let pe=0,Se=t.width,ce=t.height,ie=1,De=null,pt=null;const He=new kt(0,0,Se,ce),Ve=new kt(0,0,Se,ce);let _e=!1;const j=new Pl,ue=new n0;let oe=!1,ne=!1;const ve=new ft,qe=new P,Pe=new kt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function je(){return z===null?ie:1}let I=i;function et(A,V){return t.getContext(A,V)}let ke,Ze,ye,_t,ze,Je,R,T,$,ge,he,we,Re,se,le,Ee,k,ae,te,be,Te,H,Z;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fm}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",xe,!1),I===null){const V="webgl2";if(I=et(V,A),I===null)throw et(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(A){throw t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Mt("WebGLRenderer: "+A.message),A}function fe(){ke=new mb(I),ke.init(),Te=new nC(I,ke),Ze=new rb(I,ke,e,Te),ye=new eC(I,ke),Ze.reversedDepthBuffer&&c&&ye.buffers.depth.setReversed(!0),W=I.createFramebuffer(),F=I.createFramebuffer(),G=I.createFramebuffer(),_t=new _b(I),ze=new B3,Je=new tC(I,ke,ye,ze,Ze,Te,_t),R=new pb(b),T=new yT(I),H=new nb(I,T),$=new gb(I,T,_t,H),ge=new yb(I,$,T,H,_t),ae=new xb(I,Ze,Je),le=new sb(ze),he=new k3(b,R,ke,Ze,H,le),we=new lC(b,ze),Re=new G3,se=new $3(ke),k=new tb(b,R,ye,ge,m,l),Ee=new j3(b,ge,Ze),Z=new uC(I,_t,Ze,ye),te=new ib(I,ke,_t),be=new vb(I,ke,_t),_t.programs=he.programs,b.capabilities=Ze,b.extensions=ke,b.properties=ze,b.renderLists=Re,b.shadowMap=Ee,b.state=ye,b.info=_t}x!==ai&&(L=new Sb(x,t.width,t.height,a,r,s));const C=new oC(b,I);this.xr=C,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(Se,ce,!1))},this.getSize=function(A){return A.set(Se,ce)},this.setSize=function(A,V,ee=!0){if(C.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=A,ce=V,t.width=Math.floor(A*ie),t.height=Math.floor(V*ie),ee===!0&&(t.style.width=A+"px",t.style.height=V+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Se*ie,ce*ie).floor()},this.setDrawingBufferSize=function(A,V,ee){Se=A,ce=V,ie=ee,t.width=Math.floor(A*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(x===ai){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(He)},this.setViewport=function(A,V,ee,K){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,V,ee,K),ye.viewport(q.copy(He).multiplyScalar(je()).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,V,ee,K){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,V,ee,K),ye.scissor(re.copy(Ve).multiplyScalar(je()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(A){ye.setScissorTest(_e=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,ee=!0){let K=0;if(A){let Q=!1;if(z!==null){const Ie=z.texture.format;Q=v.has(Ie)}if(Q){const Ie=z.texture.type,Ge=p.has(Ie),Le=k.getClearColor(),Oe=k.getClearAlpha(),$e=Le.r,st=Le.g,mt=Le.b;Ge?(g[0]=$e,g[1]=st,g[2]=mt,g[3]=Oe,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=$e,_[1]=st,_[2]=mt,_[3]=Oe,I.clearBufferiv(I.COLOR,0,_))}else K|=I.COLOR_BUFFER_BIT}V&&(K|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),k.dispose(),Re.dispose(),se.dispose(),Je.dispose(),ze.dispose(),R.dispose(),ge.dispose(),$.dispose(),H.dispose(),Z.dispose(),he.dispose(),C.dispose(),C.removeEventListener("sessionstart",mi),C.removeEventListener("sessionend",gi),Yt.stop()};function J(A){A.preventDefault(),$c("WebGLRenderer: Context Lost."),N=!0}function Ce(){$c("WebGLRenderer: Context Restored."),N=!1;const A=_t.autoReset,V=Ee.enabled,ee=Ee.autoUpdate,K=Ee.needsUpdate,Q=Ee.type;fe(),_t.autoReset=A,Ee.enabled=V,Ee.autoUpdate=ee,Ee.needsUpdate=K,Ee.type=Q}function xe(A){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){const V=A.target;V.removeEventListener("dispose",ot),bt(V)}function bt(A){Ct(A),ze.remove(A)}function Ct(A){const V=ze.get(A).programs;V!==void 0&&(V.forEach(function(ee){he.releaseProgram(ee)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,ee,K,Q,Ie){V===null&&(V=We);const Ge=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Le=ga(A,V,ee,K,Q);ye.setMaterial(K,Ge);let Oe=ee.index,$e=1;if(K.wireframe===!0){if(Oe=$.getWireframeAttribute(ee),Oe===void 0)return;$e=2}const st=ee.drawRange,mt=ee.attributes.position;let Xe=st.start*$e,gt=(st.start+st.count)*$e;Ie!==null&&(Xe=Math.max(Xe,Ie.start*$e),gt=Math.min(gt,(Ie.start+Ie.count)*$e)),Oe!==null?(Xe=Math.max(Xe,0),gt=Math.min(gt,Oe.count)):mt!=null&&(Xe=Math.max(Xe,0),gt=Math.min(gt,mt.count));const Qt=gt-Xe;if(Qt<0||Qt===1/0)return;H.setup(Q,K,Le,ee,Oe);let Lt,Rt=te;if(Oe!==null&&(Lt=T.get(Oe),Rt=be,Rt.setIndex(Lt)),Q.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*je()),Rt.setMode(I.LINES)):Rt.setMode(I.TRIANGLES);else if(Q.isLine){let Sn=K.linewidth;Sn===void 0&&(Sn=1),ye.setLineWidth(Sn*je()),Q.isLineSegments?Rt.setMode(I.LINES):Q.isLineLoop?Rt.setMode(I.LINE_LOOP):Rt.setMode(I.LINE_STRIP)}else Q.isPoints?Rt.setMode(I.POINTS):Q.isSprite&&Rt.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Sn=Q._multiDrawStarts,Ye=Q._multiDrawCounts,Un=Q._multiDrawCount,Et=Oe?T.get(Oe).bytesPerElement:1,Ms=ze.get(K).currentProgram.getUniforms();for(let wn=0;wn<Un;wn++)Ms.setValue(I,"_gl_DrawID",wn),Rt.render(Sn[wn]/Et,Ye[wn])}else if(Q.isInstancedMesh)Rt.renderInstances(Xe,Qt,Q.count);else if(ee.isInstancedBufferGeometry){const Sn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ye=Math.min(ee.instanceCount,Sn);Rt.renderInstances(Xe,Qt,Ye)}else Rt.render(Xe,Qt)};function Ft(A,V,ee,K){D!==null&&A.isNodeMaterial&&D.setObject(K,A),oe===!0&&le.setState(A,ee,!1),A.transparent===!0&&A.side===$t&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,or(A,V,K),A.side=Xs,A.needsUpdate=!0,or(A,V,K),A.side=$t):or(A,V,K)}this.compile=function(A,V,ee=null){ee===null&&(ee=A),D!==null&&D.renderStart(A,V,ee),w=se.get(ee),w.init(V),S.push(w),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),A!==ee&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),ne=this.localClippingEnabled,oe=le.init(this.clippingPlanes,ne),oe===!0&&le.setGlobalState(this.clippingPlanes,V),D!==null&&Ee.render(w.state.shadowsArray,ee,V);const K=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ie=Q.material;if(Ie)if(Array.isArray(Ie))for(let Ge=0;Ge<Ie.length;Ge++){const Le=Ie[Ge];Ft(Le,ee,V,Q),K.add(Le)}else Ft(Ie,ee,V,Q),K.add(Ie)}),w=S.pop(),D!==null&&D.renderEnd(),K},this.compileAsync=function(A,V,ee=null){const K=this.compile(A,V,ee);return new Promise(Q=>{function Ie(){if(K.forEach(function(Ge){const Oe=ze.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&K.delete(Ge)}),K.size===0){Q(A);return}setTimeout(Ie,10)}ke.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let fn=null;function Mn(A){fn&&fn(A)}function mi(){Yt.stop()}function gi(){Yt.start()}const Yt=new b1;Yt.setAnimationLoop(Mn),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(A){fn=A,C.setAnimationLoop(A),A===null?Yt.stop():Yt.start()},C.addEventListener("sessionstart",mi),C.addEventListener("sessionend",gi),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(A,V);const ee=C.enabled===!0&&C.isPresenting===!0,K=L!==null&&(z===null||ee)&&L.begin(b,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(C.cameraAutoUpdate===!0&&C.updateCamera(V),V=C.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,V,z),w=se.get(A,S.length),w.init(V),w.state.textureUnits=Je.getTextureUnits(),S.push(w),ve.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ue.setFromArrayCamera(V):j.setFromProjectionMatrix(ve,Bi,V.reversedDepth),ne=this.localClippingEnabled,oe=le.init(this.clippingPlanes,ne),E=Re.get(A,M.length),E.init(),M.push(E),this.info.render.frame++,C.enabled===!0&&C.isPresenting===!0){const Ge=b.xr.getDepthSensingMesh();Ge!==null&&Zt(Ge,V,-1/0,b.sortObjects)}Zt(A,V,0,b.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(De,pt),Ke=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,Ke&&k.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),oe===!0&&le.beginShadows();const Q=w.state.shadowsArray;if(Ee.render(Q,A,V),oe===!0&&le.endShadows(),(K&&L.hasRenderPass())===!1){const Ge=E.opaque,Le=E.transmissive;if(w.setupLights(),V.isArrayCamera){const Oe=V.cameras;if(Le.length>0)for(let $e=0,st=Oe.length;$e<st;$e++){const mt=Oe[$e];dn(Ge,Le,A,mt)}Ke&&k.render(A);for(let $e=0,st=Oe.length;$e<st;$e++){const mt=Oe[$e];qn(E,A,mt,mt.viewport)}}else Le.length>0&&dn(Ge,Le,A,V),Ke&&k.render(A),qn(E,A,V)}z!==null&&U===0&&(Je.updateMultisampleRenderTarget(z),Je.updateRenderTargetMipmap(z)),K&&L.end(b),A.isScene===!0&&A.onAfterRender(b,A,V),H.resetDefaultState(),B=-1,X=null,S.pop(),S.length>0?(w=S[S.length-1],Je.setTextureUnits(w.state.textureUnits),oe===!0&&le.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,M.pop(),M.length>0?E=M[M.length-1]:E=null,D!==null&&D.renderEnd()};function Zt(A,V,ee,K){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Ge=V.isArrayCamera?ue:j;if(!A.frustumCulled||A.intersectsFrustum(Ge)){K&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ve);const Le=ge.update(A),Oe=A.material;Oe.visible&&E.push(A,Le,Oe,ee,Pe.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const Ge=V.isArrayCamera?ue:j;if(!A.frustumCulled||A.intersectsFrustum(Ge)){const Le=ge.update(A),Oe=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Pe.copy(Le.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(ve)),Array.isArray(Oe)){const $e=Le.groups;for(let st=0,mt=$e.length;st<mt;st++){const Xe=$e[st],gt=Oe[Xe.materialIndex];gt&&gt.visible&&E.push(A,Le,gt,ee,Pe.z,Xe,V)}}else Oe.visible&&E.push(A,Le,Oe,ee,Pe.z,null,V)}}}const Ie=A.children;for(let Ge=0,Le=Ie.length;Ge<Le;Ge++)Zt(Ie[Ge],V,ee,K)}function qn(A,V,ee,K){const{opaque:Q,transmissive:Ie,transparent:Ge}=A;w.setupLightsView(ee),oe===!0&&le.setGlobalState(b.clippingPlanes,ee),K&&ye.viewport(q.copy(K)),Q.length>0&&Dn(Q,V,ee),Ie.length>0&&Dn(Ie,V,ee),Ge.length>0&&Dn(Ge,V,ee),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function dn(A,V,ee,K){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){const Xe=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Vn(1,1,{generateMipmaps:!0,type:Xe?Gn:ai,minFilter:es,samples:Math.max(4,Ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const Ie=w.state.transmissionRenderTarget[K.id],Ge=K.viewport||q;Ie.setSize(Ge.z*b.transmissionResolutionScale,Ge.w*b.transmissionResolutionScale);const Le=b.getRenderTarget(),Oe=b.getActiveCubeFace(),$e=b.getActiveMipmapLevel();b.setRenderTarget(Ie),b.getClearColor(Y),pe=b.getClearAlpha(),pe<1&&b.setClearColor(16777215,.5),b.clear(),Ke&&k.render(ee);const st=b.toneMapping;b.toneMapping=wr;const mt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),oe===!0&&le.setGlobalState(b.clippingPlanes,K),Dn(A,ee,K),Je.updateMultisampleRenderTarget(Ie),Je.updateRenderTargetMipmap(Ie),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let gt=0,Qt=V.length;gt<Qt;gt++){const Lt=V[gt],{object:Rt,geometry:Sn,material:Ye,group:Un}=Lt;if(Ye.side===$t&&Rt.layers.test(K.layers)){const Et=Ye.side;Ye.side=Ln,Ye.needsUpdate=!0,Pr(Rt,ee,K,Sn,Ye,Un),Ye.side=Et,Ye.needsUpdate=!0,Xe=!0}}Xe===!0&&(Je.updateMultisampleRenderTarget(Ie),Je.updateRenderTargetMipmap(Ie))}b.setRenderTarget(Le,Oe,$e),b.setClearColor(Y,pe),mt!==void 0&&(K.viewport=mt),b.toneMapping=st}function Dn(A,V,ee){const K=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,Ie=A.length;Q<Ie;Q++){const Ge=A[Q],{object:Le,geometry:Oe,group:$e}=Ge;let st=Ge.material;st.allowOverride===!0&&K!==null&&(st=K),Le.layers.test(ee.layers)&&Pr(Le,V,ee,Oe,st,$e)}}function Pr(A,V,ee,K,Q,Ie){D!==null&&Q.isNodeMaterial&&D.setObject(A,Q),A.onBeforeRender(b,V,ee,K,Q,Ie),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(b,V,ee,K,A,Ie),Q.transparent===!0&&Q.side===$t&&Q.forceSinglePass===!1?(Q.side=Ln,Q.needsUpdate=!0,b.renderBufferDirect(ee,V,K,Q,A,Ie),Q.side=Xs,Q.needsUpdate=!0,b.renderBufferDirect(ee,V,K,Q,A,Ie),Q.side=$t):b.renderBufferDirect(ee,V,K,Q,A,Ie),A.onAfterRender(b,V,ee,K,Q,Ie)}function pa(A){let V=0;for(const ee of A)ee.texture!==null&&V++;return V}function or(A,V,ee){V.isScene!==!0&&(V=We);const K=ze.get(A),Q=w.state.lights,Ie=w.state.shadowsArray,Ge=Q.state.version,Le=he.getParameters(A,Q.state,Ie,V,ee,w.state.lightProbeGridArray),Oe=he.getProgramCacheKey(Le);let $e=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;const st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=R.get(A.envMap||K.environment,st),K.envMapRotation=K.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",ot),$e=new Map,K.programs=$e,K.programVariants=new Map);let mt=$e.get(Oe);if(mt!==void 0){if(K.currentProgram===mt&&K.lightsStateVersion===Ge)return ma(A,Le),mt}else Le.uniforms=he.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,ee,Le),A.onBeforeCompile(Le,b),mt=he.acquireProgram(Le,Oe),$e.set(Oe,mt),K.uniforms=Le.uniforms;const Xe=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=le.uniform),ma(A,Le),K.needsLights=ei(A),K.lightsStateVersion=Ge,K.needsLights&&(Xe.ambientLightColor.value=Q.state.ambient,Xe.lightProbe.value=Q.state.probe,Xe.sunLights.value=Q.state.sun,Xe.sunLightShadows.value=Q.state.sunShadow,Xe.directionalLights.value=Q.state.directional,Xe.directionalLightShadows.value=Q.state.directionalShadow,Xe.spotLights.value=Q.state.spot,Xe.spotLightShadows.value=Q.state.spotShadow,Xe.rectAreaLights.value=Q.state.rectArea,Xe.ltc_1.value=Q.state.rectAreaLTC1,Xe.ltc_2.value=Q.state.rectAreaLTC2,Xe.pointLights.value=Q.state.point,Xe.pointLightShadows.value=Q.state.pointShadow,Xe.hemisphereLights.value=Q.state.hemi,Xe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Xe.sunShadowCascade.value=Q.state.sunShadowCascade,Xe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Xe.spotLightMatrix.value=Q.state.spotLightMatrix,Xe.spotLightMap.value=Q.state.spotLightMap,Xe.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=pa(w.state.lightProbeGridArray),K.currentProgram=mt,K.uniformsList=null,mt}function Lr(A,V,ee,K,Q){const Ie=ze.get(A),Ge=Ie.currentProgram.id+","+K+","+Q;let Le=Ie.programVariants.get(Ge);return Le===void 0?(Le=or(A,V,ee),Ie.programVariants.set(Ge,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=K,Ie.toneMapping=Q),Le}function Ir(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=gc.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function ma(A,V){const ee=ze.get(A);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function ga(A,V,ee,K,Q){V.isScene!==!0&&(V=We),Je.resetTextureUnits();const Ie=V.fog,Ge=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,Le=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:vt.workingColorSpace,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,$e=R.get(K.envMap||Ge,Oe),st=K.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,mt=!!ee.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xe=!!ee.morphAttributes.position,gt=!!ee.morphAttributes.normal,Qt=!!ee.morphAttributes.color;let Lt=wr;K.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Lt=b.toneMapping);const Rt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Sn=Rt!==void 0?Rt.length:0,Ye=ze.get(K),Un=w.state.lights;if(oe===!0&&(ne===!0||A!==X)){const Bt=A===X&&K.id===B;le.setState(K,A,Bt)}let Et=!1,Ms=!1;K.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Un.state.version||Q.isBatchedMesh&&Ye.batching===!1||!Q.isBatchedMesh&&Ye.batching===!0||Q.isBatchedMesh&&Ye.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ye.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ye.instancing===!1||!Q.isInstancedMesh&&Ye.instancing===!0||Q.isSkinnedMesh&&Ye.skinning===!1||!Q.isSkinnedMesh&&Ye.skinning===!0||Q.isInstancedMesh&&Ye.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ye.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ye.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ye.instancingMorph===!1&&Q.morphTexture!==null||Ye.envMap!==$e||K.fog===!0&&Ye.fog!==Ie||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==le.numPlanes||Ye.numIntersection!==le.numIntersection)||Ye.vertexAlphas!==st||Ye.vertexTangents!==mt||Ye.morphTargets!==Xe||Ye.morphNormals!==gt||Ye.morphColors!==Qt||Ye.morphTargetsCount!==Sn||Ye.numLightProbeGrids!==pa(w.state.lightProbeGridArray)?Et=!0:(Ye.outputColorSpace!==Le||Ye.toneMapping!==Lt)&&(Ms=!0):(Et=!0,Ye.__version=K.version);let wn=Ye.currentProgram;(Et===!0||Ms===!0)&&(wn=Ms===!0?Lr(K,V,Q,Le,Lt):or(K,V,Q),D&&K.isNodeMaterial&&D.onUpdateProgram(K,wn,Ye));let Xl=!1,Nr=!1,Ss=!1;const yt=wn.getUniforms(),pn=Ye.uniforms;if(ye.useProgram(wn.program)&&(Xl=!0,Nr=!0,Ss=!0),K.id!==B&&(B=K.id,Nr=!0),Xl||X!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(I,"projectionMatrix",A.projectionMatrix),yt.setValue(I,"viewMatrix",A.matrixWorldInverse);const an=yt.map.cameraPosition;an!==void 0&&an.setValue(I,qe.setFromMatrixPosition(A.matrixWorld)),Ze.logarithmicDepthBuffer&&yt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&yt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Nr=!0,Ss=!0)}if(Ye.needsLights&&(Un.state.sunShadowMap.length>0&&yt.setValue(I,"sunShadowMap",Un.state.sunShadowMap,Je),Un.state.directionalShadowMap.length>0&&yt.setValue(I,"directionalShadowMap",Un.state.directionalShadowMap,Je),Un.state.spotShadowMap.length>0&&yt.setValue(I,"spotShadowMap",Un.state.spotShadowMap,Je),Un.state.pointShadowMap.length>0&&yt.setValue(I,"pointShadowMap",Un.state.pointShadowMap,Je)),Q.isSkinnedMesh){yt.setOptional(I,Q,"bindMatrix"),yt.setOptional(I,Q,"bindMatrixInverse");const Bt=Q.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),yt.setValue(I,"boneTexture",Bt.boneTexture,Je))}Q.isBatchedMesh&&(yt.setOptional(I,Q,"batchingTexture"),yt.setValue(I,"batchingTexture",Q._matricesTexture,Je),yt.setOptional(I,Q,"batchingIdTexture"),yt.setValue(I,"batchingIdTexture",Q._indirectTexture,Je),yt.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&yt.setValue(I,"batchingColorTexture",Q._colorsTexture,Je));const Ri=ee.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&ae.update(Q,ee,wn),(Nr||Ye.receiveShadow!==Q.receiveShadow)&&(Ye.receiveShadow=Q.receiveShadow,yt.setValue(I,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(pn.envMapIntensity.value=V.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=hC()),Nr){if(yt.setValue(I,"toneMappingExposure",b.toneMappingExposure),Ye.needsLights&&xt(pn,Ss),Ie&&K.fog===!0&&we.refreshFogUniforms(pn,Ie),we.refreshMaterialUniforms(pn,K,ie,ce,w.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const Bt=y;let an=0;for(const ar of w.state.lightProbeGridArray)ar.texture!==null&&(Bt.textures[an]=ar.texture,Bt.min[an]=ar.boundingBox.min,Bt.max[an]=ar.boundingBox.max,Bt.resolution[an]=ar.resolution,an++);for(const ar in Bt)Bt[ar].length=an;pn.probesSH.value=Bt.textures,pn.probesMin.value=Bt.min,pn.probesMax.value=Bt.max,pn.probesResolution.value=Bt.resolution}gc.upload(I,Ir(Ye),pn,Je)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(gc.upload(I,Ir(Ye),pn,Je),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&yt.setValue(I,"center",Q.center),yt.setValue(I,"modelViewMatrix",Q.modelViewMatrix),yt.setValue(I,"normalMatrix",Q.normalMatrix),yt.setValue(I,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){const Bt=K.uniformsGroups;for(let an=0,ar=Bt.length;an<ar;an++){const b0=Bt[an];Z.update(b0,wn),Z.bind(b0,wn)}}return wn}function xt(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function ei(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,V,ee){const K=ze.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ze.get(A.texture).__webglTexture=V,ze.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ee,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const ee=ze.get(A);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,ee=0){z=A,O=V,U=ee;let K=null,Q=!1,Ie=!1;if(A){const Le=ze.get(A);if(Le.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(I.FRAMEBUFFER,Le.__webglFramebuffer),q.copy(A.viewport),re.copy(A.scissor),Me=A.scissorTest,ye.viewport(q),ye.scissor(re),ye.setScissorTest(Me),B=-1;return}else if(Le.__webglFramebuffer===void 0)Je.setupRenderTarget(A);else if(Le.__hasExternalTextures)Je.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const st=A.depthTexture;if(Le.__boundDepthTexture!==st){if(st!==null&&ze.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ie=!0);const $e=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[V])?K=$e[V][ee]:K=$e[V],Q=!0):A.samples>0&&Je.useMultisampledRTT(A)===!1?K=ze.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?K=$e[ee]:K=$e,q.copy(A.viewport),re.copy(A.scissor),Me=A.scissorTest}else q.copy(He).multiplyScalar(ie).floor(),re.copy(Ve).multiplyScalar(ie).floor(),Me=_e;if(ee!==0&&(K=W),ye.bindFramebuffer(I.FRAMEBUFFER,K)&&ye.drawBuffers(A,K),ye.viewport(q),ye.scissor(re),ye.setScissorTest(Me),Q){const Le=ze.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,ee)}else if(Ie){const Le=V;for(let Oe=0;Oe<A.textures.length;Oe++){const $e=ze.get(A.textures[Oe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Oe,$e.__webglTexture,ee,Le)}}else if(A!==null&&ee!==0){const Le=ze.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Le.__webglTexture,ee)}B=-1};function A0(A){const V=ze.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=Ze.textureFormatReadable(A.format),V.__typeReadable=Ze.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,ee,K,Q,Ie,Ge,Le=0){if(!(A&&A.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){ye.bindFramebuffer(I.FRAMEBUFFER,Oe);try{const $e=A.textures[Le],st=$e.format,mt=$e.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le);const Xe=A0($e);if(Xe.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-K&&ee>=0&&ee<=A.height-Q&&I.readPixels(V,ee,K,Q,Te.convert(st),Te.convert(mt),Ie)}finally{const $e=z!==null?ze.get(z).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,V,ee,K,Q,Ie,Ge,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(V>=0&&V<=A.width-K&&ee>=0&&ee<=A.height-Q){ye.bindFramebuffer(I.FRAMEBUFFER,Oe);const $e=A.textures[Le],st=$e.format,mt=$e.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le);const Xe=A0($e);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,gt),I.bufferData(I.PIXEL_PACK_BUFFER,Ie.byteLength,I.STREAM_READ),I.readPixels(V,ee,K,Q,Te.convert(st),Te.convert(mt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const Qt=z!==null?ze.get(z).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,Qt);const Lt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Qw(I,Lt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,gt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ie),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(gt),I.deleteSync(Lt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,ee=0){const K=Math.pow(2,-ee),Q=Math.floor(A.image.width*K),Ie=Math.floor(A.image.height*K),Ge=V!==null?V.x:0,Le=V!==null?V.y:0;Je.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,Ge,Le,Q,Ie),ye.unbindTexture()},this.copyTextureToTexture=function(A,V,ee=null,K=null,Q=0,Ie=0){let Ge,Le,Oe,$e,st,mt,Xe,gt,Qt;const Lt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(ee!==null)Ge=ee.max.x-ee.min.x,Le=ee.max.y-ee.min.y,Oe=ee.isBox3?ee.max.z-ee.min.z:1,$e=ee.min.x,st=ee.min.y,mt=ee.isBox3?ee.min.z:0;else{const yt=Math.pow(2,-Q);Ge=Math.floor(Lt.width*yt),Le=Math.floor(Lt.height*yt),A.isDataArrayTexture?Oe=Lt.depth:A.isData3DTexture?Oe=Math.floor(Lt.depth*yt):Oe=1,$e=0,st=0,mt=0}K!==null?(Xe=K.x,gt=K.y,Qt=K.z):(Xe=0,gt=0,Qt=0);const Rt=Te.convert(V.format),Sn=Te.convert(V.type);let Ye;V.isData3DTexture?(Je.setTexture3D(V,0),Ye=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Je.setTexture2DArray(V,0),Ye=I.TEXTURE_2D_ARRAY):(Je.setTexture2D(V,0),Ye=I.TEXTURE_2D),ye.activeTexture(I.TEXTURE0),ye.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),ye.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ye.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);const Un=ye.getParameter(I.UNPACK_ROW_LENGTH),Et=ye.getParameter(I.UNPACK_IMAGE_HEIGHT),Ms=ye.getParameter(I.UNPACK_SKIP_PIXELS),wn=ye.getParameter(I.UNPACK_SKIP_ROWS),Xl=ye.getParameter(I.UNPACK_SKIP_IMAGES);ye.pixelStorei(I.UNPACK_ROW_LENGTH,Lt.width),ye.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Lt.height),ye.pixelStorei(I.UNPACK_SKIP_PIXELS,$e),ye.pixelStorei(I.UNPACK_SKIP_ROWS,st),ye.pixelStorei(I.UNPACK_SKIP_IMAGES,mt);const Nr=A.isDataArrayTexture||A.isData3DTexture,Ss=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const yt=ze.get(A),pn=ze.get(V),Ri=ze.get(yt.__renderTarget),Bt=ze.get(pn.__renderTarget);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Ri.__webglFramebuffer),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let an=0;an<Oe;an++)Nr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,Q,mt+an),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(V).__webglTexture,Ie,Qt+an)),I.blitFramebuffer($e,st,$e+Ge,st+Le,Xe,gt,Xe+Ge,gt+Le,I.DEPTH_BUFFER_BIT,I.NEAREST);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||ze.has(A)){const yt=ze.get(A),pn=ze.get(V);ye.bindFramebuffer(I.READ_FRAMEBUFFER,F),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let Ri=0;Ri<Oe;Ri++)Nr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.__webglTexture,Q,mt+Ri):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,yt.__webglTexture,Q),Ss?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pn.__webglTexture,Ie,Qt+Ri):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pn.__webglTexture,Ie),Q!==0?I.blitFramebuffer($e,st,$e+Ge,st+Le,Xe,gt,Xe+Ge,gt+Le,I.COLOR_BUFFER_BIT,I.NEAREST):Ss?I.copyTexSubImage3D(Ye,Ie,Xe,gt,Qt+Ri,$e,st,Ge,Le):I.copyTexSubImage2D(Ye,Ie,Xe,gt,$e,st,Ge,Le);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ss?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ye,Ie,Xe,gt,Qt,Ge,Le,Oe,Rt,Sn,Lt.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(Ye,Ie,Xe,gt,Qt,Ge,Le,Oe,Rt,Lt.data):I.texSubImage3D(Ye,Ie,Xe,gt,Qt,Ge,Le,Oe,Rt,Sn,Lt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ie,Xe,gt,Ge,Le,Rt,Sn,Lt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ie,Xe,gt,Lt.width,Lt.height,Rt,Lt.data):I.texSubImage2D(I.TEXTURE_2D,Ie,Xe,gt,Ge,Le,Rt,Sn,Lt);ye.pixelStorei(I.UNPACK_ROW_LENGTH,Un),ye.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et),ye.pixelStorei(I.UNPACK_SKIP_PIXELS,Ms),ye.pixelStorei(I.UNPACK_SKIP_ROWS,wn),ye.pixelStorei(I.UNPACK_SKIP_IMAGES,Xl),Ie===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&I.generateMipmap(Ye),ye.unbindTexture()},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&Je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Je.setTextureCube(A,0):A.isData3DTexture?Je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Je.setTexture2DArray(A,0):Je.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){O=0,U=0,z=null,ye.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}function ys(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Qe=(n,e,t)=>Math.max(e,Math.min(t,n)),wt=(n,e,t)=>n+(e-n)*t;function nt(n,e,t){const i=Qe((t-n)/(e-n),0,1);return i*i*(3-2*i)}const It=(n,e)=>1-Math.exp(-n*e);function Hu(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function at(n,e,t=0){const i=Math.floor(n),r=Math.floor(e),s=n-i,o=e-r,a=s*s*(3-2*s),l=o*o*(3-2*o),u=m=>t>0?(m%t+t)%t:m,h=u(i),f=u(i+1),c=u(r),d=u(r+1);return wt(wt(Hu(h,c),Hu(f,c),a),wt(Hu(h,d),Hu(f,d),a),l)}function bi(n,e,t,i=0){let r=0,s=.5,o=0,a=1;for(let l=0;l<t;l+=1)r+=at(n*a,e*a,i*a)*s,o+=s,s*=.5,a*=2;return r/o}const dC=`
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
}`,pC=`
uniform vec3 uTint;
varying float vAlpha;
void main() {
  if (vAlpha < 0.004) discard;
  gl_FragColor = vec4(uTint, vAlpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,mC=`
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
}`,gC=`
uniform vec3 uTint;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.1, d) * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uTint, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,vC=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vTint;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vTint = aColor;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,_C=`
varying vec4 vTint;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  if (a * vTint.a < 0.004) discard;
  gl_FragColor = vec4(vTint.rgb, a * a * vTint.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Zi=420;class xC{constructor(e,t,i){this.rain={uAt:{value:new P},uTime:{value:0},uRain:{value:0},uTint:{value:new me}},this.motes={uAt:{value:new P},uTime:{value:0},uScale:{value:600},uAmount:{value:0},uTint:{value:new me}},this.sparks={uScale:{value:600}},this.place=new Float32Array(Zi*3),this.speed=new Float32Array(Zi*3),this.size=new Float32Array(Zi),this.tint=new Float32Array(Zi*4),this.life=new Float32Array(Zi),this.span=new Float32Array(Zi).fill(1),this.fall=new Float32Array(Zi),this.next=0,this.shown=new Float32Array(Zi),this.moths=[];const r=e.quality==="low"?.4:1,s=Math.round(1500*r),o=new Float32Array(s*6),a=new Float32Array(s*2);for(let y=0;y<s;y+=1){const E=[Math.random(),Math.random(),Math.random()];o.set(E,y*6),o.set(E,y*6+3),a[y*2+1]=1}const l=new ut;l.setAttribute("position",new Pt(new Float32Array(s*6),3)),l.setAttribute("aSeed",new Pt(o,3)),l.setAttribute("aEnd",new Pt(a,1)),this.rainLines=new bE(l,new cn({uniforms:this.rain,vertexShader:dC,fragmentShader:pC,transparent:!0,depthWrite:!1})),this.rainLines.frustumCulled=!1,t.add(this.rainLines);const u=Math.round(320*r),h=new ut,f=new Float32Array(u*3);for(let y=0;y<f.length;y+=1)f[y]=Math.random();h.setAttribute("position",new Pt(new Float32Array(u*3),3)),h.setAttribute("aSeed",new Pt(f,3));const c=new Pp(h,new cn({uniforms:this.motes,vertexShader:mC,fragmentShader:gC,transparent:!0,depthWrite:!1}));c.frustumCulled=!1,t.add(c);const d=new ut;this.placeAttribute=new Pt(this.place,3).setUsage(ks),this.sizeAttribute=new Pt(this.shown,1).setUsage(ks),this.tintAttribute=new Pt(this.tint,4).setUsage(ks),d.setAttribute("position",this.placeAttribute),d.setAttribute("aSize",this.sizeAttribute),d.setAttribute("aColor",this.tintAttribute);const m=new Pp(d,new cn({uniforms:this.sparks,vertexShader:vC,fragmentShader:_C,transparent:!0,depthWrite:!1}));m.frustumCulled=!1,m.renderOrder=4,t.add(m);const x=new Eh;x.moveTo(0,0),x.bezierCurveTo(.1,.26,.42,.36,.44,.16),x.bezierCurveTo(.46,.02,.3,-.02,.24,-.02),x.bezierCurveTo(.36,-.1,.28,-.3,.14,-.26),x.bezierCurveTo(.06,-.22,.02,-.1,0,0);const v=new h0(x,8).rotateX(-Math.PI/2),p=v.clone().scale(-1,1,1),g=new ht({color:16446431,roughness:.7,side:$t,bumpMap:i,bumpScale:.3,emissive:16446431,emissiveIntensity:.12}),_=new ht({color:6048312,roughness:.9,bumpMap:i,bumpScale:.3});for(let y=0;y<4;y+=1){const E=new _n,w=new it(v,g),M=new it(p,g),S=new it(new i0(.028,.26,4,8).rotateX(Math.PI/2),_);E.add(w,M,S),E.scale.setScalar(.95),E.visible=!1;for(const L of[w,M,S])L.castShadow=!0;t.add(E),this.moths.push({flower:null,group:E,left:M,right:w,at:new P(-20+y*13,17,10),goal:new P(0,12,6),rest:0,phase:y*2.1,here:0})}}spark(e,t,i,r,s,o,a,l,u,h,f=1){const c=this.next;this.next=(this.next+1)%Zi,this.place.set([e,t,i],c*3),this.speed.set([r,s,o],c*3),this.life[c]=a,this.span[c]=a,this.size[c]=l,this.fall[c]=h,this.tint.set([u.r,u.g,u.b,f],c*4)}burst(e,t,i,r,s,o,a){for(let l=0;l<t;l+=1){const u=Math.random()*Math.PI*2,h=i*(.4+Math.random()*.6);this.spark(e.x,e.y,e.z,Math.cos(u)*h,(.3+Math.random()*.8)*h,Math.sin(u)*h*.5+.3*h,r*(.6+Math.random()*.5),s*(.6+Math.random()*.7),o,a)}}clear(){this.life.fill(0)}update(e,t,i,r,s,o,a,l,u,h){const f=a/(2*Math.tan(o.fov*Math.PI/360));this.rain.uAt.value.copy(o.position),this.rain.uTime.value=t%1e3,this.rain.uRain.value=i,this.rain.uTint.value.setRGB(.72,.8,.86),this.rainLines.visible=i>.01,this.motes.uAt.value.copy(o.position),this.motes.uTime.value=t%1e3,this.motes.uScale.value=f,this.motes.uAmount.value=r*.75,this.motes.uTint.value.copy(s).multiplyScalar(1.5),this.sparks.uScale.value=f;for(let c=0;c<Zi;c+=1){if(this.life[c]<=0){this.shown[c]=0;continue}this.life[c]-=e,this.speed[c*3+1]-=this.fall[c]*e;for(let m=0;m<3;m+=1)this.place[c*3+m]+=this.speed[c*3+m]*e;const d=Math.max(0,this.life[c]/this.span[c]);this.shown[c]=this.size[c]*(.4+d*.6)*Math.min(1,d*4)}this.placeAttribute.needsUpdate=!0,this.sizeAttribute.needsUpdate=!0,this.tintAttribute.needsUpdate=!0,this.moths.forEach((c,d)=>{const m=l>4+d*16&&i<.15?1:0;if(c.here+=(m-c.here)*It(.5,e),c.group.visible=c.here>.03,!c.group.visible)return;c.rest-=e;const x=c.at.distanceTo(c.goal)<.25;if(c.rest<=0&&(x||Math.random()<e*.05)){x&&c.flower&&c.here>.6&&h(c.flower);const g=u();c.flower=g,g&&c.goal.set(g.x,g.y+.3,g.z+.12),c.rest=x?2.5+Math.random()*3:0}const v=x&&c.rest>0;if(!v){const g=c.at.distanceTo(c.goal),_=Math.min(1,g),y=Math.min(1,e*2.3/Math.max(.3,g)),E=c.goal.x-c.at.x,w=c.goal.z-c.at.z;c.at.x+=E*y+(at(t*1.6,c.phase)-.5)*e*3.4*_,c.at.y+=(c.goal.y-c.at.y)*y+(Math.sin(t*5+c.phase)*.5+.12)*e*2.4*_,c.at.z+=w*y+((at(c.phase,t*1.6)-.5)*2+.55*_)*e*1.6,c.group.rotation.y+=Math.sin(Math.atan2(-E,-w)-c.group.rotation.y)*It(4,e)}c.group.position.copy(c.at);const p=v?.75+Math.sin(t*1.6+c.phase)*.5:Math.sin(t*21+c.phase)*.95+.25;c.right.rotation.z=p,c.left.rotation.z=-p,c.group.scale.setScalar(wt(.01,.95,c.here))})}}const yC=[{id:"drips",label:"Drips",goal:5,line:"Five drips reached. The moss has all the water it wants."},{id:"flowers",label:"Flowers",goal:150,line:"A hundred and fifty flowers are open."},{id:"plants",label:"Plants",goal:4,line:"Four seeds are planted. Watch what they turn into."},{id:"naps",label:"Naps",goal:2,line:"The snail has slept twice in the moss."},{id:"fireflies",label:"Fireflies",goal:5,line:"Five fireflies are going about with you."}];class MC{constructor(){this.list=yC.map(e=>({...e,have:0,met:!1})),this.roomy=!0}clear(){for(const e of this.list)e.have=0,e.met=!1}get met(){return this.list.filter(e=>e.met).length}isMet(e){return this.list.some(t=>t.id===e&&t.met)}update(e,t){const i=[];for(const o of this.list)o.have=e[o.id],!o.met&&o.have>=o.goal&&(o.met=!0,i.push(o));const r=t.layout().shape==="wide",s=i.length>0||r!==this.roomy;if(this.roomy=r,s)for(const o of this.list)t.counter(o.id,"",null);for(const o of this.list)t.counter(o.id,o.met&&r?`${o.label} done`:o.label,o.met&&r?String(o.have):`${o.have}/${o.goal}`);return i}}function SC(n){return n<.1?"Dawn":n<.32?"Morning":n<.52?"Midday":n<.76?"Afternoon":n<.93?"Evening":"Dusk"}const Op=174.61,Kv=[0,2,4,7,9,12,14,16,19,21,24,26,28],Ot=(n,e=0)=>Op*Math.pow(2,Kv[Qe(Math.round(n),0,Kv.length-1)]/12+e),Zv=[[0,7,12,16],[-3,4,9,14],[-5,2,7,14],[-8,4,7,12]];function wC(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let G=0;G<2;G+=1){const O=r.getChannelData(G);for(let U=0;U<O.length;U+=1)O[U]=(Math.random()*2-1)*Math.pow(1-U/O.length,3.4)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.34,s.connect(o).connect(t);const a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=a.getChannelData(0);for(let G=0;G<l.length;G+=1)l[G]=Math.random()*2-1;const u=(G,O,U)=>{const z=e.createBufferSource();z.buffer=a,z.loop=!0;const B=e.createBiquadFilter();B.type=G,B.frequency.value=O,B.Q.value=U;const X=e.createGain();return X.gain.value=0,z.connect(B).connect(X).connect(i),z.start(0,Math.random()*2),{gain:X,filter:B}},h=u("bandpass",340,.6),f=u("bandpass",2600,.5),c=u("highpass",2400,.3),d=u("lowpass",620,.4),m=u("bandpass",1500,1.1),x=(G,O,U,z,B,X,q,re)=>{const Me=e.createOscillator();Me.type=G,Me.frequency.value=O;const Y=e.createGain();Y.gain.setValueAtTime(1e-4,U),Y.gain.linearRampToValueAtTime(X,U+z),Y.gain.exponentialRampToValueAtTime(1e-4,U+z+B);const pe=e.createStereoPanner();if(pe.pan.value=Qe(q,-1,1),Me.connect(Y).connect(pe),pe.connect(i),re>0){const Se=e.createGain();Se.gain.value=re,pe.connect(Se).connect(s)}Me.start(U),Me.stop(U+z+B+.05)},v=(G,O,U,z)=>{x("sine",G,O,.006,1.5,U,z,.8),x("sine",G*3.01,O,.003,.22,U*.28,z,.3)},p=(G,O,U,z)=>{const B=e.createOscillator();B.frequency.setValueAtTime(G*.72,O),B.frequency.exponentialRampToValueAtTime(G*1.5,O+.06);const X=e.createGain();X.gain.setValueAtTime(1e-4,O),X.gain.linearRampToValueAtTime(U,O+.008),X.gain.exponentialRampToValueAtTime(1e-4,O+.2);const q=e.createStereoPanner();q.pan.value=Qe(z,-1,1),B.connect(X).connect(q),q.connect(i),q.connect(s),B.start(O),B.stop(O+.25),x("sine",G*1.5,O+.05,.01,.9,U*.35,z,1)},g=(G,O,U)=>{const z=2300+Math.random()*1700,B=2+Math.floor(Math.random()*5),X=Math.random();for(let q=0;q<B;q+=1){const re=G+q*(.09+X*.08),Me=e.createOscillator(),Y=z*(1+Math.sin(q*1.9+X*6)*.16);Me.frequency.setValueAtTime(Y,re),Me.frequency.exponentialRampToValueAtTime(Y*(X>.5?1.25:.8),re+.07);const pe=e.createGain();pe.gain.setValueAtTime(1e-4,re),pe.gain.linearRampToValueAtTime(U,re+.015),pe.gain.exponentialRampToValueAtTime(1e-4,re+.09);const Se=e.createStereoPanner();Se.pan.value=O,Me.connect(pe).connect(Se),Se.connect(i),Se.connect(s),Me.start(re),Me.stop(re+.12)}},_=(G,O,U)=>{for(let z=0;z<3;z+=1)x("triangle",4300+O*260,G+z*.055,.008,.04,U,O,.15)};let y=0,E=1,w=0,M=3,S=1.5,L=.5,b=5,N=0,D=0,W=0,F=0;return{update(G,O){y+=G;const U=e.currentTime,z=(X,q)=>{X.setTargetAtTime(q,U,.3)},B=.5+.5*Math.sin(y*.23)*Math.sin(y*.41+1);if(z(h.gain.gain,.035+B*.04+O.rain*.03),z(h.filter.frequency,260+B*260),z(f.gain.gain,.004+B*B*.016),z(c.gain.gain,O.rain*.055),z(d.gain.gain,O.rain*.11),z(m.gain.gain,O.creep*(.012+.01*Math.sin(y*11))),y>=E){const q=Zv[w%Zv.length];w+=1,E=y+9;const re=O.day>.85?-.5:0;q.forEach((Me,Y)=>{Y===3&&O.life<.2||x("triangle",Op/2*Math.pow(2,Me/12),U+Y*.16,3.4,9-1.5,.026+(Y===0?.012:0)+re*.01,(Y-1.5)*.35,.6)}),O.asleep&&x("sine",Op/2,U,3,7,.03,0,.4)}if(y>=M&&(M=y+wt(3.4,1.3,O.life)*(.6+Math.random()*1.1),b=Qe(b+Math.round((Math.random()-.5)*5),1,11),v(Ot(b),U,.034+O.life*.012,(Math.random()-.5)*1.1),Math.random()<.22+O.life*.25&&v(Ot(b+2),U+.32,.024,(Math.random()-.5)*1.1)),y>=S){const X=O.day<.14?1-O.day*4:O.day>.78&&O.day<.94?.6:.22;S=y+(.7+Math.random()*3.2)/Math.max(.12,X),O.rain<.3&&g(U+.02,Math.random()*1.8-.9,.012+Math.random()*.02)}if(y>=L){L=y+.5+Math.random()*.35;const X=Qe((O.day-.84)*8,0,1)*(1-O.rain);X>.05&&_(U+.02,Math.random()<.5?-.6:.5,.013*X)}},drip(G,O,U){O<=.02||p(Ot(4+G,1),e.currentTime+.01,.1*O,U)},play(G){const O=e.currentTime+.01;if(G==="bud"){if(O-N<.07)return;N=O,x("sine",Ot(3+Math.random()*5,1),O,.005,.18,.024,Math.random()-.5,.4)}else if(G==="open"){if(O-N<.09)return;N=O,v(Ot(5+Math.random()*7,1),O,.032,(Math.random()-.5)*1.2)}else if(G==="join")[0,2,3,5,7,10].forEach((U,z)=>v(Ot(U),O+z*.11,.09,(z-2.5)*.22)),x("triangle",Ot(0,-1),O,.5,3.4,.07,0,.6);else if(G==="found")[7,9,12].forEach((U,z)=>v(Ot(U),O+z*.14,.07,.1*z));else if(G==="tuck")[7,5,3,0].forEach((U,z)=>v(Ot(U),O+z*.24,.065,0)),x("sine",Ot(0,-1),O+.4,.8,3,.08,0,.5);else if(G==="wake")[3,5,8].forEach((U,z)=>v(Ot(U),O+z*.16,.05,.2));else if(G==="dusk")[0,3,5,8,10].forEach((U,z)=>v(Ot(U),O+z*.5,.075,(z-2)*.2)),x("triangle",Ot(0,-1),O,2,7,.08,0,.8);else if(G==="dew"){if(O-D<.05)return;D=O,W=(W+1)%6,p(Ot(5+W,1),O,.045,(Math.random()-.5)*.8)}else if(G==="seed")[6,8,11].forEach((U,z)=>v(Ot(U),O+z*.08,.05,(z-1)*.3));else if(G==="plant")[2,0].forEach((U,z)=>x("triangle",Ot(U,-1),O+z*.13,.012,.5,.11,0,.3)),[5,7,9].forEach((U,z)=>v(Ot(U),O+.45+z*.12,.05,(z-1)*.25));else if(G==="grown")[0,3,5,7,9,12].forEach((U,z)=>v(Ot(U),O+z*.17,.06,(z-2.5)*.2)),x("triangle",Ot(3,-1),O,.9,3,.05,0,.7);else if(G==="aim")[[0,5],[3,8],[5,10],[7,12]].forEach((U,z)=>U.forEach(B=>v(Ot(B),O+z*.2,.06,(z-1.5)*.25))),x("triangle",Ot(0,-1),O,.4,4,.08,0,.8);else if(G==="firefly")F=(F+1)%6,v(Ot(4+F,1),O,.045,Math.random()-.5),v(Ot(6+F,1),O+.16,.03,Math.random()-.5);else if(G==="wren")for(let U=0;U<17;U+=1){const z=U>6&&U<14;x("sine",z?3500+U%2*520:2700+U*7%5*330,O+U*(z?.062:.095)+(z?.2:(U>=14,0)),.008,z?.045:.075,.022,.25,.5)}else x("sine",Ot(0),O,.01,.25,.03,0,.3)}}}const Br=(n,e,t,i,r,s)=>({at:n,zenith:new me(e),horizon:new me(t),sun:new me(i),power:r,fill:s}),Gu=[Br(0,6058393,15775124,16760986,2.5,1.05),Br(.12,7314116,16046516,16766632,3.2,1.05),Br(.35,5214155,13624294,16773334,3.5,1.1),Br(.6,5016004,14083295,16773592,3.4,1.1),Br(.74,6391988,15980198,16764298,3.1,1),Br(.83,5530255,15902840,16755048,2.5,.9),Br(.91,3753850,12155018,14711398,1.05,.78),Br(1,1911381,5592703,11122924,.75,.82)],EC=new me(7767439),TC=new me(11122360),AC=new me(4870704),bC=()=>({sun:new P,sunColor:new me,sunPower:1,zenith:new me,horizon:new me,bounce:new me,fill:1,night:0});function CC(n,e,t){let i=0;for(;i<Gu.length-2&&n>Gu[i+1].at;)i+=1;const r=Gu[i],s=Gu[i+1],o=Qe((n-r.at)/(s.at-r.at),0,1),a=wt(.16,Math.PI-.1,n);t.sun.set(Math.cos(a)*1.15,Math.sin(a)*.95+.08,.85).normalize(),t.sunColor.copy(r.sun).lerp(s.sun,o),t.sunPower=wt(r.power,s.power,o)*(1-e*.82);const l=wt(1,.72,nt(.8,1,n));t.zenith.copy(r.zenith).lerp(s.zenith,o),t.horizon.copy(r.horizon).lerp(s.horizon,o);const u=e*.8;t.zenith.lerp(EC,u).multiplyScalar(wt(1,l,u)),t.horizon.lerp(TC,u).multiplyScalar(wt(1,l,u)),t.bounce.copy(AC).lerp(t.horizon,.25),t.fill=wt(r.fill,s.fill,o)*(1-e*.1),t.night=nt(.82,.97,n)}function Jv(n){const e=.25+n()*.05,t=.55+n()*.05;return[{from:e,to:e+.13},{from:t,to:t+.14}]}function Of(n,e){let t=0,i=0;for(const r of e)t=Math.max(t,nt(r.from,r.from+.02,n)*(1-nt(r.to-.025,r.to,n))),i=Math.max(i,nt(r.from-.05,r.from+.01,n)*(1-nt(r.to-.02,r.to+.04,n)));return{rain:t,cloud:i}}function RC(n,e){const t=e[e.length-1];return t?nt(t.to-.03,t.to+.02,n)*(1-nt(t.to+.07,t.to+.13,n)):0}const nn=26,gn=13,Di=1.3,z1=Di*Math.PI/2,So=4.2,Fl=gn+z1,eh=Fl+So,wi=eh+z1,m0=wi+gn,cs=.6,Ol=eh+.5,hi=nn-1;function k1(n,e){if(n<=gn)e.y=n,e.z=So/2+Di+(gn-n)*.06,e.ny=.06,e.nz=1;else if(n<Fl){const i=(n-gn)/Di;e.y=gn+Math.sin(i)*Di,e.z=So/2+Math.cos(i)*Di,e.ny=Math.sin(i),e.nz=Math.cos(i)}else if(n<=eh)e.y=gn+Di,e.z=So/2-(n-Fl),e.ny=1,e.nz=0;else if(n<wi){const i=(n-eh)/Di;e.y=gn+Math.cos(i)*Di,e.z=-So/2-Math.sin(i)*Di,e.ny=Math.cos(i),e.nz=-Math.sin(i)}else e.y=gn-(n-wi),e.z=-So/2-Di-(n-wi)*.06,e.ny=.06,e.nz=-1}function Ch(n){return 1+Math.sin(n*.23+.8)*.022-nt(16.5,25,n)*.34-nt(19.5,20.6,n)*.05}const zp=[];{const n=ys(4117),e=(r,s,o,a)=>{const l=[-nn-3],u=[];for(;l[l.length-1]<nn+3;)l.push(l[l.length-1]+wt(o,a,n())),u.push(n());zp.push({v0:r,v1:s,joints:l,tones:u})},t=[2.5,1.7,2.3,1.5,2.1,1.3,1.4];let i=-.4;for(t.forEach((r,s)=>{e(s===0?-3:i,i+r,2.2+r*.5,3.4+r*1.3),i+=r}),e(i,wi+.4,3.6,5.6),i=wi+.4;i<m0+1;){const r=1.5+n();e(i,i+r,3,6),i+=r}}function Ls(n,e,t){const i=n+(at(n*.4+9,e*.4)-.5)*1.2,r=e+(at(n*.24+60,e*.22)-.5)*1.9*nt(0,3,e)*nt(wi,gn,e)+(at(n*.7+20,e*.6)-.5)*.35;let s=zp[0];for(const x of zp)r>=x.v0&&(s=x);let o=0;for(;o<s.tones.length-1&&i>s.joints[o+1];)o+=1;const a=Math.min(i-s.joints[o],s.joints[o+1]-i),l=Math.min(r-s.v0,s.v1-r),u=.55,h=a<u&&l<u?u-Math.hypot(u-a,u-l):Math.min(a,l),f=nt(.04,.34,h);t.tone=s.tones[o],t.joint=1-f;const c=(bi(n*.9+3,e*.9+7,3)-.5)*.36,d=(i-(s.joints[o]+s.joints[o+1])/2)*(t.tone*5.1%1-.5)*.12,m=Qe(r-(s.v0+s.v1)/2,-1.4,1.4)*(t.tone*9.7%1-.5)*.3;return t.h=wt(-.3,t.tone*7.3%1*.42-.06+nt(0,1.2,h)*.08+d+m,f)+c,t}const tr={y:0,z:0,ny:0,nz:1},wo={h:0,tone:0,joint:0};function g0(n,e,t,i=0){k1(e,tr);const r=Ls(n,e,wo).h+i;return t.set(n,(tr.y+tr.ny*r)*Ch(n),tr.z+tr.nz*r)}function B1(n,e,t,i=0){let r=Ls(n,e,wo).h*2;return r+=Ls(n+.45,e,wo).h+Ls(n-.45,e,wo).h+Ls(n,e+.45,wo).h+Ls(n,e-.45,wo).h,r=r/6+i,k1(e,tr),t.set(n,(tr.y+tr.ny*r)*Ch(n),tr.z+tr.nz*r)}const Yi=()=>({position:new P,normal:new P,along:new P,up:new P}),Qv=new P;function Ci(n,e,t,i,r=0){const s=i?.6:.22,o=i?B1:g0;return t.along.copy(o(n+s,e,t.position)).sub(o(n-s,e,Qv)).normalize(),t.up.copy(o(n,e+s,t.position)).sub(o(n,e-s,Qv)).normalize(),t.normal.crossVectors(t.along,t.up).normalize(),t.up.crossVectors(t.normal,t.along).normalize(),o(n,e,t.position,r),t}const jv=new ft;function ps(n,e,t){const i=Math.cos(e),r=Math.sin(e),s=new P().copy(n.along).multiplyScalar(i).addScaledVector(n.up,r),o=new P().crossVectors(s,n.normal).normalize();return jv.makeBasis(s,n.normal,o),t.setFromRotationMatrix(jv)}const Xo=n=>Qe(nt(gn-1.5,Fl+.4,n),0,1);class PC{constructor(e,t,i,r){this.beads=[],this.matrix=new ft,this.size=new P,this.stale=!0,this.dry=0;const s=ys(313),o=e.quality==="low"?120:190,a=new ht({color:14085362,roughness:.03,metalness:.35,transparent:!0,opacity:.78,envMapIntensity:3,emissive:10274e3,emissiveIntensity:.18,bumpMap:i.relief,bumpScale:.02});this.mesh=new Kn(new Vt(.13,14,10),a,o),this.mesh.frustumCulled=!1,t.add(this.mesh);const l=Yi();for(let u=0;u<o*12&&this.beads.length<o;u+=1){const h=this.beads.length<o*.3,f=h?r.u+(s()+s()-1)*8:(s()*2-1)*hi,c=h?r.v+(s()+s()-1)*4:cs+s()*(Ol-cs);Math.abs(f)>hi||c<cs||at(f*.8+3,c*.8)<.42||Math.hypot(f-r.u,c-r.v)<1.5||(Ci(f,c,l,!1,.04),this.beads.push({u:f,v:c,at:l.position.clone(),turn:ps(l,0,new Wn),size:.45+s()*s()*1.05,drunk:0}))}this.mesh.count=this.beads.length}clear(){for(const e of this.beads)e.drunk=0;this.stale=!0,this.dry=0}drink(e,t,i,r){if(!(this.dry>.9))for(const s of this.beads)s.drunk===0&&Math.hypot(s.u-e,s.v-t)<i&&(s.drunk=.001,r(s.at,s.size))}nearest(e,t){let i=null,r=12;for(const s of this.beads){const o=Math.hypot(s.u-e,s.v-t);s.drunk===0&&s.size>.7&&o<r&&(r=o,i=s.at)}return i}update(e,t){const i=nt(.15,.25,t);i!==this.dry&&(this.dry=i,this.stale=!0),this.mesh.visible=i<1,this.mesh.visible&&(this.beads.forEach((r,s)=>{if(r.drunk>0&&r.drunk<1&&(r.drunk=Math.min(1,r.drunk+e*4),this.stale=!0),!this.stale)return;const o=r.size*Qe(1-r.drunk+Math.sin(r.drunk*Math.PI)*.5,.001,2)*Math.max(.001,1-i);this.matrix.compose(r.at,r.turn,this.size.set(o,o*.72,o)),this.mesh.setMatrixAt(s,this.matrix)}),this.stale&&(this.mesh.instanceMatrix.needsUpdate=!0,this.stale=!1))}}function Us(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new ut;l.morphTargetsRelative=a;let u=0;for(let h=0;h<n.length;++h){const f=n[h];let c=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,h),u+=m}}if(t){let h=0;const f=[];for(let c=0;c<n.length;++c){const d=n[c].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[c].attributes.position.count}l.setIndex(f)}for(const h in s){const f=e_(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let c=0;c<f;++c){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][c]);const m=e_(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function e_(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const h=n[u];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),a=new Pt(o,t,i);let l=0;for(let u=0;u<n.length;++u){const h=n[u];if(h.isInterleavedBufferAttribute){const f=l/t;for(let c=0,d=h.count;c<d;c++)for(let m=0;m<t;m++){const x=h.getComponent(c,m);a.setComponent(c+f,m,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function LC(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),l=[],u=new Map,h=[],f=["getX","getY","getZ","getW"],c=e*.5,d=Math.log10(1/e),m=Math.pow(10,d),x=c*m;for(let p=0;p<s;p++){const g=i?i.getX(p):p;let _="";for(let y=0,E=a.length;y<E;y++){const w=a[y],M=n.getAttribute(w),S=M.itemSize;for(let L=0;L<S;L++)_+=`${Math.trunc(M[f[L]](g)*m+x)},`}_ in t?h.push(t[_]):(l.push(g),t[_]=o,h.push(o),o++)}const v=n.clone();for(const p in n.attributes)v.setAttribute(p,t_(n.attributes[p],l,u));for(const p in n.morphAttributes)v.morphAttributes[p]=n.morphAttributes[p].map(g=>t_(g,l,u));return v.setIndex(h),v}function t_(n,e,t=new Map){const i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize;let o=i?t.get(r):void 0;if(o===void 0){const l=new r.array.constructor(e.length*s);for(let u=0;u<e.length;u++)for(let h=0;h<s;h++)l[u*s+h]=r.array[e[u]*s+h];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}const a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}const Yo=4,Vu=2.4,IC=6.5,v0=`
uniform vec4 uPulse[${Yo}];
uniform vec3 uPulseColor[${Yo}];
vec3 pulseLight(vec3 at) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${Yo}; i++) {
    float d = distance(at, uPulse[i].xyz) - uPulse[i].w;
    sum += uPulseColor[i] * exp(-d * d * (d > 0.0 ? 3.0 : 0.55));
  }
  return sum;
}`;class NC{constructor(){this.uniforms={uPulse:{value:[]},uPulseColor:{value:[]}},this.ages=[],this.tints=[],this.powers=[],this.next=0;for(let e=0;e<Yo;e+=1)this.uniforms.uPulse.value.push(new kt(0,-99,0,0)),this.uniforms.uPulseColor.value.push(new me(0,0,0)),this.ages.push(Vu),this.tints.push(new me),this.powers.push(0)}send(e,t,i){const r=this.next;this.next=(this.next+1)%Yo,this.ages[r]=0,this.powers[r]=i,this.tints[r].copy(t),this.uniforms.uPulse.value[r].set(e.x,e.y,e.z,0)}clear(){this.ages.fill(Vu)}update(e){for(let t=0;t<Yo;t+=1){this.ages[t]=Math.min(Vu,this.ages[t]+e);const i=1-this.ages[t]/Vu;this.uniforms.uPulse.value[t].w=Math.pow(this.ages[t],.8)*IC,this.uniforms.uPulseColor.value[t].copy(this.tints[t]).multiplyScalar(i*i*this.powers[t])}}}const zf=[11775650,10000015,12432028,8818064,10788754,13024940].map(n=>new me(n)),DC=new me(4999229),UC=new me(13225392),FC=new me(12755804);function OC(n,e,t){const i=Math.round(nn*2/t),r=Math.round((e-n)/t),s=(i+1)*(r+1),o=new Float32Array(s*3),a=new Float32Array(s*3),l=new Float32Array(s*2),u=new Float32Array(s*2),h=[],f=new P,c=new me,d={h:0,tone:0,joint:0};for(let x=0;x<=r;x+=1){const v=wt(n,e,x/r);for(let p=0;p<=i;p+=1){const g=wt(-nn,nn,p/i),_=x*(i+1)+p;g0(g,v,f).toArray(o,_*3),Ls(g,v,d),c.copy(zf[Math.floor(d.tone*zf.length)%zf.length]),c.multiplyScalar(.8+d.tone*13.7%1*.36);const y=at(g*.55+20,v*.55+4);c.lerp(UC,nt(.62,.72,y+(at(g*3,v*3)-.5)*.24)*.6),c.lerp(FC,nt(.68,.78,bi(g*.8+90,v*.8,3))*.5),c.lerp(DC,d.joint*.85),c.multiplyScalar(.72+.28*nt(0,2.4,f.y)),c.toArray(a,_*3),l[_*2]=g/4.5,l[_*2+1]=v/4.5,u[_*2]=(g+nn)/(nn*2),u[_*2+1]=v/wi,p<i&&x<r&&h.push(_,_+1,_+i+1,_+1,_+i+2,_+i+1)}}const m=new ut;return m.setAttribute("position",new Pt(o,3)),m.setAttribute("color",new Pt(a,3)),m.setAttribute("uv",new Pt(l,2)),m.setAttribute("aCell",new Pt(u,2)),m.setIndex(h),m.computeVertexNormals(),m}function n_(n){const e=[n,gn*.5*Ch(n),0],t=[0,.5],i=[],r=new P,s=60;for(let a=0;a<=s;a+=1)g0(n,m0*a/s,r),e.push(r.x,r.y,r.z),t.push(r.z/5,r.y/5),a<s&&(n>0?i.push(0,a+2,a+1):i.push(0,a+1,a+2));const o=new ut;return o.setAttribute("position",new Ne(e,3)),o.setAttribute("uv",new Ne(t,2)),o.setIndex(i),o.computeVertexNormals(),o}function Wr(n,e,t,i){const r=n.attributes.position;for(let s=0;s<r.count;s+=1){const o=r.getX(s),a=r.getY(s),l=r.getZ(s),u=(bi(o*t+i+l*.7,a*t+i*2,3)+bi(l*t+i*3,o*t+a*.8,3)-1)*e,h=Math.hypot(o,a,l)||1;r.setXYZ(s,o+o/h*u,a+a/h*u,l+l/h*u)}return n.computeVertexNormals(),n}function zC(n,e,t,i,r){const s=new ht({map:t.map,bumpMap:t.relief,bumpScale:1.7,roughness:.92,metalness:0,vertexColors:!0}),o={value:i.map};s.onBeforeCompile=c=>{c.uniforms.uCover=r.uCover,c.uniforms.uWet=r.uWet,c.uniforms.uPile=o,c.uniforms.uPulse=r.uPulse,c.uniforms.uPulseColor=r.uPulseColor,c.vertexShader=`attribute vec2 aCell;
varying vec2 vCell;
varying vec3 vStone;
${c.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  vCell = aCell;
  vStone = position;`),c.fragmentShader=`uniform sampler2D uCover;
uniform sampler2D uPile;
uniform float uWet;
varying vec2 vCell;
varying vec3 vStone;
${v0}
${c.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
  vec4 cover = texture2D(uCover, vCell);
  // The same grain again, finer, so the stone holds up close to.
  float fine = texture2D(map, vMapUv.yx * 6.3).g * 0.6 + texture2D(map, vMapUv * 17.0).g * 0.4;
  diffuseColor.rgb *= 0.42 + fine * 0.78;
  vec3 pile = texture2D(uPile, vMapUv * 2.4).rgb;
  float green = smoothstep(0.16, 0.5, cover.r + (pile.g - 0.55) * 0.35);
  float damp = clamp(max(cover.g * 0.95, uWet * 0.75), 0.0, 1.0);
  float silver = cover.b * (0.55 + 0.45 * sin(vMapUv.x * 90.0 + vMapUv.y * 70.0));
  float seep = smoothstep(0.12, 0.95, cover.g + (pile.g - 0.6) * 0.55) * step(0.02, cover.g);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.5, 0.57, 0.45), seep * (1.0 - green));
  diffuseColor.rgb *= mix(1.0, 0.6, uWet * (1.0 - green * 0.7));
  diffuseColor.rgb = mix(diffuseColor.rgb, pile * vec3(0.17, 0.27, 0.06), green);
  diffuseColor.rgb += vec3(0.16, 0.18, 0.2) * silver * (1.0 - green);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += pulseLight(vStone) * (0.05 + green * 0.3) * pile;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, 0.3, damp * (1.0 - green) * 0.85);
  roughnessFactor = mix(roughnessFactor, 0.2, silver * (1.0 - green));`)};const a=n.quality==="high"?.15:n.quality==="medium"?.19:.26;for(const[c,d,m]of[[0,wi+.6,a],[wi+.6,m0,.6]]){const x=new it(OC(c,d,m),s);x.castShadow=!0,x.receiveShadow=!0,e.add(x)}const l=new ht({map:t.map,bumpMap:t.relief,bumpScale:2.5,roughness:.95,color:11182222}),u=(c,d,m,x)=>{const v=new it(c,l);return v.position.set(d,m,x),v.castShadow=!0,v.receiveShadow=!0,e.add(v),v};u(n_(nn),0,0,0),u(n_(-nn),0,0,0),u(Wr(new li(6,5.4,9,10,10,14),.5,.35,3),-28.6,2.4,0),u(Wr(new li(5.7,5.4,8.6,10,10,14),.5,.35,11),-28.5,7.7,.1),u(Wr(new li(5.8,5.2,8.7,10,10,14),.5,.35,19),-28.6,12.9,-.1),u(Wr(new li(7.4,1.3,10.4,12,3,16),.35,.4,23),-28.6,16.1,0),u(Wr(new Ai(1.5,2.3,1.2,24,2),.1,.6,5),-28.6,17.2,0),u(Wr(new Vt(2.6,32,20),.25,.4,8),-28.6,19.9,0);const h=ys(91),f=[[28.3,1.9,.6,2.9],[28,5.2,-1.2,2.3],[31.4,1.2,2.6,2.1],[30.6,1.4,-2.6,2.5],[27.6,7.3,.9,1.4],[33.8,.8,-.6,1.6],[29.6,3.9,1.6,1.5],[27.4,.8,5.2,1.3],[35.6,.5,3.4,1.1],[24.8,.4,6.6,.9],[31.2,.4,6.8,1.2]];for(const[c,d,m,x]of f)u(Wr(new li(x*1.7,x*1.2,x*1.5,8,7,8),x*.42,.9/x,c),c,d,m).rotation.set((h()-.5)*.9,h()*3,(h()-.5)*.9)}const kC=n=>(gn+Di)*Ch(n),Jr=new P(3,21.4,.4),ji={x:-34,z:-66,r:24};function Eo(n,e){const t=Math.hypot(n*.6,e),i=(bi(n*.018+5,e*.018+3,3)-.45)*13*nt(14,90,t),r=1-nt(ji.r-2,ji.r+16,Math.hypot(n-ji.x,e-ji.z));return wt(i+(at(n*.3,e*.3)-.5)*.5,-1.6,r)}function kf(n,e,t,i){const r=t.toFixed(4),s=i.toFixed(2);n.onBeforeCompile=o=>{o.uniforms.uTime=e.uTime,o.uniforms.uWind=e.uWind,o.vertexShader=`uniform float uTime;
uniform float uWind;
${o.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  vec3 root = instanceMatrix[3].xyz;
  float gust = sin(uTime * 1.1 + root.x * 0.21 + root.z * 0.17) + 0.5 * sin(uTime * 2.7 + root.x * 0.9 + root.y);
  float lean = gust * (0.5 + uWind) * ${r} * pow(max(position.y, 0.0), ${s});
  transformed.x += lean;
  transformed.z += lean * 0.4;`)},n.customProgramCacheKey=()=>`sway ${r} ${s}`}function i_(n,e,t,i,r=8){const s=new o0(n),o=Math.max(8,n.length*r),a=10,l=new f0(s,o,1,a,!1),u=l.attributes.position,h=new P;for(let c=0;c<=o;c+=1){const d=c/o;s.getPointAt(d,h);const m=wt(e,t,Math.pow(d,.8));for(let x=0;x<=a;x+=1){const v=c*(a+1)+x,p=m*(.88+.26*at(d*14+i,x%a*.8));u.setXYZ(v,h.x+(u.getX(v)-h.x)*p,h.y+(u.getY(v)-h.y)*p,h.z+(u.getZ(v)-h.z)*p)}}const f=l.attributes.uv;for(let c=0;c<f.count;c+=1)f.setXY(c,f.getY(c)*2,f.getX(c)*s.getLength()/6);return l.computeVertexNormals(),l}function BC(n,e,t){const i=n.attributes.position,r=n.attributes.normal,s=[],o=[],a=[],l=new P,u=new P,h=new P,f=new P;for(let d=0;d<e;d+=1){const m=Math.floor(t()*i.count);f.fromBufferAttribute(i,m),h.fromBufferAttribute(r,m),l.set(t()-.5,t()-.5,t()-.5).normalize(),u.crossVectors(l,h).normalize().multiplyScalar(.4+t()*.35),l.crossVectors(u,h).normalize().addScaledVector(h,.9).normalize().multiplyScalar(1.5+t()*1.2),f.addScaledVector(h,-.4);const x=[[0,0],[1,.5],[0,1],[0,0],[0,1],[-1,.5]];for(const[v,p]of x)s.push(f.x+u.x*v+l.x*p,f.y+u.y*v+l.y*p,f.z+u.z*v+l.z*p),o.push(h.x,h.y,h.z),a.push((f.x+v)/9,(f.y+p)/9)}const c=new ut;return c.setAttribute("position",new Ne(s,3)),c.setAttribute("normal",new Ne(o,3)),c.setAttribute("uv",new Ne(a,2)),c}const HC=`
varying vec3 vDirection;
void main() {
  vDirection = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,GC=`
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
}`;function VC(n,e,t,i,r){const s=ys(2024),o=n.quality==="high"?1:n.quality==="medium"?.65:.35,a=new Kt,l=new me,u={uZenith:{value:new me},uHorizon:{value:new me},uSunColor:{value:new me},uSun:{value:new P(0,1,0)},uCloud:{value:0},uNight:{value:0},uBow:{value:0},uTime:t.uTime},h=new it(new Vt(900,32,20),new cn({uniforms:u,vertexShader:HC,fragmentShader:GC,side:Ln,depthWrite:!1,fog:!1}));h.renderOrder=-10,h.frustumCulled=!1,e.add(h);const f=70,c=96,d=[],m=[],x=[],v=[],p=new me(8361032),g=new me(11118170),_=new me(5072440),y=new me(5984822);for(let _e=0;_e<=f;_e+=1){const j=520*Math.pow(_e/f,2.1);for(let ue=0;ue<=c;ue+=1){const oe=ue/c*Math.PI*2,ne=Math.cos(oe)*j,ve=Math.sin(oe)*j,Pe=nt(150,430,j)*(18+62*bi(Math.cos(oe)*2.6+8,Math.sin(oe)*2.6+j*.004,3));if(d.push(ne,Eo(ne,ve)+Pe,ve),l.copy(p).lerp(g,nt(.35,.7,bi(ne*.03+50,ve*.03,3))),l.lerp(_,nt(.45,.6,at(ne*.02+9,ve*.02+30))*nt(120,200,j)),l.lerp(y,(1-nt(3,9,Math.abs(ve)))*(1-nt(nn,nn+12,Math.abs(ne)))*.8),l.toArray(m,m.length),x.push(ne/14,ve/14),_e<f&&ue<c){const We=_e*(c+1)+ue;v.push(We,We+1,We+c+1,We+1,We+c+2,We+c+1)}}}const E=new ut;E.setAttribute("position",new Ne(d,3)),E.setAttribute("color",new Ne(m,3)),E.setAttribute("uv",new Ne(x,2)),E.setIndex(v),E.computeVertexNormals();const w=new it(E,new ht({map:i.map,bumpMap:i.relief,bumpScale:1.3,vertexColors:!0,roughness:.96}));w.receiveShadow=!0,e.add(w);const M=new ht({color:4020832,roughness:.08,metalness:.55,bumpMap:i.relief,bumpScale:.15,envMapIntensity:2.4}),S=new it(new Mh(ji.r+6,48).rotateX(-Math.PI/2),M);S.position.set(ji.x,-.9,ji.z),e.add(S);const L=new ht({map:r.map,bumpMap:r.relief,bumpScale:4,color:8219736,roughness:.95}),b=new ht({map:i.map,bumpMap:i.relief,bumpScale:1.2,roughness:.9,side:$t}),N=[];for(let _e=0;_e<900&&N.length<66;_e+=1){const j=s()*Math.PI*2,ue=62+Math.pow(s(),.8)*210,oe=Math.cos(j)*ue,ne=Math.sin(j)*ue;Math.hypot(oe-ji.x,ne-ji.z)<ji.r+14||Math.abs(oe)<34&&ne>0&&ne<96||Math.abs(oe+12)<30&&ne<0&&ne>-130||N.some(ve=>Math.hypot(ve.x-oe,ve.z-ne)<15)||N.push({x:oe,z:ne,s:.75+s()*.75})}for(let _e=0;_e<3;_e+=1){const j=[],ue=_e===1?5:8;for(let I=0;I<ue;I+=1){const et=I/ue*Math.PI*2+s(),ke=I===0?0:5+s()*2.5,Ze=new l0(_e===1?5.5-I*.6:5+s()*2.4,2);_e===1?Ze.translate(Math.cos(et)*.6,13+I*5,Math.sin(et)*.6):Ze.translate(Math.cos(et)*ke,21+s()*7+(I===0?6:0),Math.sin(et)*ke),j.push(Ze)}for(const I of j)I.deleteAttribute("normal"),I.deleteAttribute("uv");const oe=LC(Us(j),.01),ne=oe.attributes.position;for(let I=0;I<ne.count;I+=1){const et=ne.getX(I),ke=ne.getY(I),Ze=ne.getZ(I),ye=(at(et*.75+7,ke*.75+Ze*.6)+at(Ze*1.7,et*1.7+ke)*.6-.8)*2.6,_t=Math.hypot(et,ke-22,Ze)||1;ne.setXYZ(I,et+et/_t*ye,ke+(ke-22)/_t*ye,Ze+Ze/_t*ye)}oe.computeVertexNormals();const ve=new Ne(new Float32Array(ne.count*2),2);oe.setAttribute("uv",ve);for(let I=0;I<ne.count;I+=1)ve.setXY(I,(ne.getX(I)+ne.getZ(I)*.7)/5,(ne.getY(I)+ne.getZ(I)*.3)/5);const qe=Us([oe.toNonIndexed(),BC(oe,Math.round(200+240*o),s)]),Pe=i_([new P(0,-2,0),new P(.4,7,.2),new P(-.2,15,.3),new P(.2,24,0)],1.7,.6,_e,2),We=N.filter((I,et)=>et%3===_e),Ke=new Kn(qe,b,We.length),je=new Kn(Pe,L,We.length);We.forEach((I,et)=>{a.position.set(I.x,Eo(I.x,I.z),I.z),a.rotation.set(0,s()*6.28,0),a.scale.set(I.s,I.s*(.9+s()*.25),I.s),a.updateMatrix(),Ke.setMatrixAt(et,a.matrix),je.setMatrixAt(et,a.matrix),Ke.setColorAt(et,l.setHSL(.2+s()*.09,.34+s()*.16,.3+s()*.14))}),e.add(Ke,je)}const D=(_e,j,ue)=>new P(_e,j,ue),W=[[D(12,-1,-13),D(11.4,7,-12.4),D(12.4,14,-12),D(11.6,21,-11.4),D(12.4,30,-12)],[D(11.8,19,-11.6),D(9.4,23,-8.4),D(6.4,24,-4),D(4.2,23.2,-1.2),D(Jr.x,Jr.y+.2,Jr.z)],[D(12,21,-11.6),D(15.6,25.5,-9.6),D(19,27,-6),D(22,26,-3.4)],[D(12,25,-11.8),D(9,31,-14),D(4,34,-15.4),D(-1,34,-14)],[D(12.2,27,-12),D(16,33,-14),D(20,36,-17)],[D(6.4,24,-4),D(3.4,27,-4.4),D(0,28,-3.4),D(-3,27,-3)],[D(15.6,25.5,-9.6),D(15,29,-5.6),D(14.4,30,-2.4)]],F=[[2.1,1.1],[.95,.13],[.85,.14],[.85,.2],[.8,.2],[.42,.1],[.5,.1]],G=Us(W.map((_e,j)=>i_(_e,F[j][0],F[j][1],j*5))),O=new it(G,L);O.castShadow=!0,O.receiveShadow=!0,e.add(O);const U=new ut;U.setAttribute("position",new Ne([0,0,0,-.27,.28,.07,0,.32,-.04,.27,.28,.07,-.25,.68,.09,0,.7,-.02,.25,.68,.09,0,1.08,.12],3)),U.setAttribute("uv",new Ne([.1,0,.04,.06,.1,.06,.16,.06,.04,.14,.1,.14,.16,.14,.1,.2],2)),U.setIndex([0,2,1,0,3,2,1,2,4,2,5,4,2,3,5,3,6,5,4,5,7,5,6,7]),U.computeVertexNormals();const z=new ht({map:i.map,bumpMap:i.relief,bumpScale:1,side:$t,roughness:.62});kf(z,t,.1,1);const B=Math.round(3e3*(.4+o*.6)),X=new Kn(U,z,B),q=W.slice(1).map(_e=>new o0(_e)),re=new P;for(let _e=0;_e<B;_e+=1){const j=q[_e%q.length],ue=.3+Math.pow(s(),.7)*.7;j.getPointAt(ue,re);const oe=_e%q.length===0?wt(3.4,.8,ue):3.1,ne=Math.floor(ue*9)+_e%q.length*20;re.x+=(at(ne,1)-.5)*3+(s()+s()-1)*oe,re.y+=(at(ne,5)-.35)*2.4+(s()+s()-1)*oe*.7,re.z+=(at(ne,9)-.5)*3+(s()+s()-1)*oe,re.y<19&&Math.abs(re.z)<5&&(re.y+=4),a.position.copy(re),a.rotation.set(1.3+s()*1.6,s()*6.28,(s()-.5)*1.4),a.scale.setScalar(.85+s()*.75),a.updateMatrix(),X.setMatrixAt(_e,a.matrix),X.setColorAt(_e,l.setHSL(.2+s()*.07,.5+s()*.2,.34+s()*.2))}X.castShadow=!0,X.receiveShadow=!0,X.frustumCulled=!1,e.add(X);const Me=new ut;Me.setAttribute("position",new Ne([-.07,0,0,.07,0,0,-.055,.45,.03,.055,.45,.03,-.03,.8,.12,.03,.8,.12,0,1.05,.26],3)),Me.setAttribute("normal",new Ne([0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6],3)),Me.setAttribute("uv",new Ne([0,0,.02,0,0,.1,.02,.1,0,.18,.02,.18,.01,.24],2)),Me.setAttribute("color",new Ne([.35,.4,.3,.35,.4,.3,.75,.8,.7,.75,.8,.7,1,1,.9,1,1,.9,1.15,1.1,.9],3)),Me.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]);const Y=new ht({map:i.map,bumpMap:i.relief,bumpScale:.6,vertexColors:!0,side:$t,roughness:.7});kf(Y,t,.12,1.6);const pe=Math.round(11e3*o),Se=new Kn(Me,Y,pe);for(let _e=0;_e<pe;_e+=1){const j=s()<.68,ue=Math.pow(s(),1.7)*(j?38:46),oe=(s()*2-1)*(nn+14);let ne=j?4.4+ue:-4.6-ue;ne>7.5&&ne<16&&s()<.8&&(ne=4.3+s()*2.6);const ve=at(oe*.4+70,ne*.4+70),qe=1-nt(0,5,ue);a.position.set(oe,Eo(oe,ne)-.05,ne),a.rotation.set((s()-.5)*.5,s()*6.28,(s()-.5)*.4);const Pe=(.45+ve*.75+qe*.55+nt(14,26,ue)*1.1)*(.7+s()*.6);a.scale.set(1.1+s()*.8,Pe,1),a.updateMatrix(),Se.setMatrixAt(_e,a.matrix),Se.setColorAt(_e,l.setHSL(.18+ve*.08+s()*.02,.42+s()*.2,.3+s()*.18))}Se.receiveShadow=!0,Se.frustumCulled=!1,e.add(Se);const ce=[];for(let _e=0;_e<9;_e+=1){const j=_e/9*Math.PI*2+s()*.4,ue=2.6+s()*1.4,oe=[],ne=[],ve=[],qe=30;for(let We=0;We<qe;We+=1){const Ke=We/(qe-1),je=Ke*ue*.9,I=Math.sin(Ke*2.2)*ue*.62,et=Math.sin(Math.min(1,Ke*1.05+.14)*Math.PI)*.74+.03,ke=oe.length/3,Ze=ue*.9/(qe-1),ye=Math.sin((Ke+1/(qe-1))*2.2)*ue*.62;oe.push(je,I,0,je+Ze*2.6,I-et*.28,et,je+Ze*2.6,I-et*.28,-et,je+Ze*.8,I+(ye-I)*.8,0),ne.push(.1,Ke*.2,.2,Ke*.2,0,Ke*.2,.1,Ke*.2+.01),ve.push(ke,ke+1,ke+3,ke,ke+3,ke+2)}const Pe=new ut;Pe.setAttribute("position",new Ne(oe,3)),Pe.setAttribute("uv",new Ne(ne,2)),Pe.setIndex(ve),Pe.rotateY(j),ce.push(Pe)}const ie=Us(ce);ie.computeVertexNormals();const De=new ht({map:i.map,bumpMap:i.relief,bumpScale:1,side:$t,roughness:.75});kf(De,t,.04,1.3);const pt=[[-23,5.2,1],[-15.5,5.4,.8],[-1.2,5.6,1.1],[8.6,5.2,.85],[17.6,5.6,1.15],[26.5,7.4,1],[-28,6.6,1.2],[-9,-5,1],[19,-5.4,1.1]],He=new Kn(ie,De,pt.length);pt.forEach(([_e,j,ue],oe)=>{a.position.set(_e,Eo(_e,j),j),a.rotation.set(0,s()*6.28,0),a.scale.setScalar(ue),a.updateMatrix(),He.setMatrixAt(oe,a.matrix),He.setColorAt(oe,l.setHSL(.24+s()*.03,.45,.33+s()*.08))}),He.castShadow=!0,He.receiveShadow=!0,e.add(He);const Ve=new Kn(Wr(new Vt(.6,16,11),.35,.9,4),new ht({map:r.map,bumpMap:r.relief,bumpScale:1,color:10721930,roughness:.95}),46);for(let _e=0;_e<46;_e+=1){const j=(s()*2-1)*34,ue=(s()<.75?1:-1)*(5+s()*12);a.position.set(j,Eo(j,ue)+.05,ue),a.rotation.set(s()*3,s()*3,s()*3),a.scale.setScalar(.4+s()*s()*1.5),a.updateMatrix(),Ve.setMatrixAt(_e,a.matrix)}return Ve.castShadow=!0,Ve.receiveShadow=!0,e.add(Ve),{update(_e,j,ue,oe){h.position.copy(oe.position),u.uZenith.value.copy(_e.zenith),u.uHorizon.value.copy(_e.horizon),u.uSunColor.value.copy(_e.sunColor),u.uSun.value.copy(_e.sun),u.uCloud.value=Qe(j,0,1),u.uNight.value=_e.night,u.uBow.value=ue,M.emissive.copy(_e.horizon).lerp(_e.zenith,.35).multiplyScalar(.5*_e.night)}}}const H1=[{u:-4.4,from:9.4,to:6.2,color:16777215,shade:"white"},{u:5.6,from:11.6,to:8.8,color:16757711,shade:"pink"},{u:-13.4,from:7.6,to:4.2,color:16769146,shade:"yellow"},{u:3,from:16.7,to:16.7,color:12176639,shade:"pale blue"},{u:14.4,from:7.8,to:4.6,color:16751997,shade:"coral"},{u:-20.6,from:12.4,to:9.9,color:13214450,shade:"violet"},{u:21.8,from:9.9,to:7.4,color:15761320,shade:"rose"}],Wu=H1.length,Bf=1.5;class WC{constructor(e,t,i,r){this.moss=t,this.list=[],this.parts=[],this.frame=Yi(),this.turn=new Wn;const s=new ht({color:12574954,roughness:.04,metalness:.35,transparent:!0,opacity:.82,envMapIntensity:2.6,emissive:8369348,emissiveIntensity:.25,bumpMap:r,bumpScale:.05}),o=new Vt(.12,16,12),a=o.attributes.position;for(let u=0;u<a.count;u+=1){const h=a.getY(u)/.12,f=h>0?1-h*h*.75:1;a.setXYZ(u,a.getX(u)*f,a.getY(u)*(h>0?1.7:1),a.getZ(u)*f)}o.computeVertexNormals();const l=new c0(.93,1,48).rotateX(-Math.PI/2);H1.forEach((u,h)=>{const f={u:u.u,v:u.to,at:new P,color:new me(u.color),shade:u.shade,note:h,reached:!1};Ci(u.u,u.to,this.frame,!0),f.at.copy(this.frame.position),ps(this.frame,0,this.turn);const c=(g,_)=>{g.position.copy(this.frame.position).addScaledVector(this.frame.normal,_),g.quaternion.copy(this.turn),e.add(g)},d=new ra({color:14676981,transparent:!0,opacity:0,depthWrite:!1,side:$t}),m=new it(l,d);c(m,.24);const x=new jm({map:i,color:13627125,transparent:!0,opacity:0,blending:ea,depthWrite:!1}),v=new a1(x);v.position.copy(this.frame.position).addScaledVector(this.frame.normal,.5),e.add(v);const p=new it(o,s);e.add(p),this.list.push(f),this.parts.push({drip:f,from:u.from,drop:p,ring:m,ringMaterial:d,glint:v,glintMaterial:x,clock:h*.9,every:3+h%3*.55,sinceLanding:9,swell:0})})}clear(){for(const e of this.list)e.reached=!1;for(const e of this.parts)this.wetRun(e,1)}wetRun(e,t){const{drip:i,from:r}=e;for(let s=r;s>Math.max(.2,i.v-3.4);s-=.3)this.moss.moisten(i.u+Math.sin(s*1.7)*.18,s,s>i.v?.7:1.05-(i.v-s)*.13,t)}nearest(e,t,i){let r=null,s=1/0;for(const o of this.list){const a=Math.hypot(o.u-e,o.v-t);i(o)&&a<s&&(s=a,r=o)}return r}update(e,t,i,r){for(const s of this.parts){const{drip:o,drop:a}=s;s.clock+=e*(1+i*.8);const l=s.clock,u=l-Bf;if(u<0){const c=Math.max(.01,l/Bf);a.scale.setScalar(c*c*(1+Math.sin(t*9)*.04)),this.placeDrop(s,0)}else{const c=Math.min(1,u*u/(s.from===o.v?.55:.62));this.placeDrop(s,c),a.scale.set(.9,1.15,.9),c>=1&&(s.clock=0,s.clock-=Math.max(0,s.every-Bf-.8),s.sinceLanding=0,this.wetRun(s,1),r.land(o))}a.visible=s.clock>0,s.sinceLanding+=e;const h=s.sinceLanding/.9;s.ring.visible=h<1,h<1&&(s.ring.scale.setScalar(.1+h*.5),s.ringMaterial.opacity=(1-h)*.4);const f=o.reached?.12:.3+.5*Math.exp(-s.sinceLanding*2.4)+Math.sin(t*1.7+o.note)*.08;s.glintMaterial.opacity+=(f-s.glintMaterial.opacity)*It(8,e),s.glint.scale.setScalar(o.reached?.8:1.4)}}placeDrop(e,t){const{drip:i,drop:r,from:s}=e;if(s===i.v){r.position.set(Jr.x,Jr.y-.2+(i.at.y+.2-Jr.y)*t,Jr.z+(i.at.z-Jr.z)*t);return}const o=s+(i.v-s)*t;B1(i.u+Math.sin(o*1.7)*.18,o,r.position,.16)}}function XC(n){const e=n.aimsMet===n.aims?"A full day, well spent":n.drips===n.dripsAll?"Water from end to end":n.grown>=5?"A garden on a wall":n.flowers>300?"A wall in flower":n.naps>2?"Good company":"A quiet day",t=n.fireflies>1?`${n.fireflies} fireflies are still about you`:"The first stars are out",i=n.snailAsleep?"and the snail is asleep in the moss.":"and the stone is still warm.",r=n.finds===0?"":n.finds===n.findsAll?" You found everything that was lost here.":` You found ${n.finds===1?"one lost thing":`${n.finds} lost things`}.`;return{won:!0,title:e,reason:`The sun is down. ${t}, ${i}${r}`,results:[{label:"Aims met",value:`${n.aimsMet} of ${n.aims}`},{label:"Wall covered",value:`${Math.round(n.share*100)}%`},{label:"Drips reached",value:`${n.drips} of ${n.dripsAll}`},{label:"Flowers opened",value:String(n.flowers)},{label:"Plants grown",value:n.planted===0?"None":`${n.grown} of ${n.planted} set`},{label:"Snail naps",value:String(n.naps)}]}}class YC{constructor(e,t,i){this.list=[],this.kept=[];const r=t.relief,s=(p,g)=>new ht({color:p,metalness:.85,roughness:g,bumpMap:r,bumpScale:.5,envMapIntensity:1.8}),o=(p,g)=>new ht({color:p,roughness:g,map:t.map,bumpMap:r,bumpScale:.5,envMapIntensity:1.2}),a=s(13804108,.34),l=s(13225168,.3),u=[new it(new Vt(.42,32,24),new ht({color:3111096,roughness:.05,metalness:.15,bumpMap:r,bumpScale:.02,envMapIntensity:2.2,emissive:866918,emissiveIntensity:.5})),new it(new Ps(.38,.055,10,40,4).rotateX(.6),new ht({color:15922410,roughness:.12,bumpMap:r,bumpScale:.02}))],h=[new it(Us([new Ps(.26,.06,10,28).translate(-.62,0,0),new Ai(.055,.055,1.05,12).rotateZ(Math.PI/2).translate(.14,0,0),new li(.11,.24,.06).translate(.6,-.14,0),new li(.1,.18,.06).translate(.42,-.11,0),new Ps(.075,.03,8,16).rotateY(Math.PI/2).translate(-.3,0,0)]).rotateX(-Math.PI/2),a)],f=new Eh;f.absarc(0,0,.42,0,Math.PI*2);for(const[p,g]of[[.11,.11],[-.11,.11],[.11,-.11],[-.11,-.11]]){const _=new Lp;_.absarc(p,g,.055,0,Math.PI*2),f.holes.push(_)}const c=[new it(new a0(f,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:32}).rotateX(-Math.PI/2),o(13189690,.35)),new it(new Ps(.36,.05,10,40).rotateX(-Math.PI/2).translate(0,.08,0),o(14243402,.35))],d=[new it(new Vt(.27,20,16).scale(1,1.35,1),o(12156988,.36)),new it(new Vt(.32,20,10,0,Math.PI*2,0,Math.PI*.46).scale(1,.8,1).translate(0,.1,0),o(7164724,.95)),new it(new Ai(.03,.045,.2,8).translate(0,.43,0),o(7164724,.95))];for(const p of d)p.rotation.z=1.15;const m=[new it(new jc([[0,.62],[.17,.6],[.24,.5],[.29,.2],[.32,.02],[.36,0],[.34,-.05],[.29,-.02],[.24,.3]].map(([p,g])=>new de(p,g)),28),l)],x=[new it(new jc([[0,.5],[.12,.48],[.2,.36],[.24,.14],[.36,0],[.34,-.03],[.2,.1]].map(([p,g])=>new de(p,g)),28),a),new it(new Ps(.09,.03,8,18).translate(0,.56,0),a),new it(new Vt(.08,12,10).translate(0,-.04,0),l)],v=(p,g,_,y,E,w)=>{const M=Ci(p,g,Yi(),!0,y),S=new _n;for(const D of E)D.castShadow=!0,D.receiveShadow=!0,S.add(D);S.position.copy(M.position),ps(M,_,S.quaternion);const L=new jm({map:i,color:16769696,transparent:!0,opacity:0,blending:ea,depthWrite:!1}),b=new a1(L);b.position.set(0,.55,0),b.scale.setScalar(1.3),S.add(b),e.add(S);const N={u:p,v:g,line:w,found:!1,at:M.position.clone()};this.list.push(N),this.kept.push({find:N,group:S,glint:L,home:M.position.clone(),normal:M.normal.clone(),rise:0})};v(-8.6,9.6,.4,.2,u,"A blue glass marble, lost one summer and never missed."),v(10.2,3.1,-.5,.05,h,"A small brass key. Nothing left for it to open."),v(-17.2,5.6,.2,.24,c,"A red coat button, still bright."),v(8.8,17.4,1.1,.2,d,"An acorn, put here by somebody who forgot."),v(18.8,6.3,.3,0,m,"A silver thimble. The rain has filled it."),v(-14.6,16.4,.8,.02,x,"A tiny bell from the collar of a cat.")}clear(){for(const e of this.kept)e.find.found=!1,e.rise=0}get count(){return this.list.filter(e=>e.found).length}update(e,t){this.kept.forEach((i,r)=>{i.rise+=((i.find.found?1:0)-i.rise)*It(1.6,e),i.group.position.copy(i.home).addScaledVector(i.normal,i.rise*.32);const s=Math.pow(Math.max(0,Math.sin(t*.8+r*1.7)),12);i.glint.opacity=i.find.found?.12:.1+s*.75})}}const qa=14,r_=2,qC=`
attribute float aSize;
attribute float aGlow;
uniform float uScale;
varying float vGlow;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vGlow = aGlow;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,$C=`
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
}`;class KC{constructor(e){this.following=0,this.flies=[],this.place=new Float32Array(qa*3),this.size=new Float32Array(qa),this.glow=new Float32Array(qa),this.attributes=[],this.uniforms={uScale:{value:600}},this.lamps=[],this.want=new P,this.out=!1;const t=new ut,i=(r,s,o)=>{const a=new Pt(s,o).setUsage(ks);this.attributes.push(a),t.setAttribute(r,a)};i("position",this.place,3),i("aSize",this.size,1),i("aGlow",this.glow,1),this.points=new Pp(t,new cn({uniforms:this.uniforms,vertexShader:qC,fragmentShader:$C,transparent:!0,depthWrite:!1,blending:ea})),this.points.frustumCulled=!1,this.points.renderOrder=5,e.add(this.points);for(let r=0;r<qa;r+=1)this.flies.push({at:new P,home:new P,phase:r*1.7,here:0,from:r*1.1,following:!1});for(let r=0;r<r_;r+=1){const s=new A1(13497706,0,6,2);this.lamps.push(s),e.add(s)}}clear(){this.following=0,this.out=!1;for(const e of this.flies)e.here=0,e.following=!1}comeOut(e,t,i){this.out=!0;const r=Yi();this.flies.forEach((s,o)=>{if(s.following=!1,s.from=o*1.1+Math.random(),o%2===0&&e.length>0)s.home.copy(e[o/2%e.length].at),s.home.x+=(Math.random()-.5)*1.4,s.home.y+=.3+Math.random()*.6;else{const a=Math.random()*6.28,l=3+o*.75;Ci(Qe(t+Math.cos(a)*l*1.3,-hi+1,hi-1),Qe(i+Math.sin(a)*l*.6,1.4,17),r,!0,1.1),s.home.copy(r.position)}s.at.copy(s.home)})}nearest(e){let t=null,i=1/0;for(const r of this.flies){const s=r.at.distanceTo(e);!r.following&&r.here>.4&&s<i&&(i=s,t=r.at)}return t}update(e,t,i,r,s,o,a){if(this.points.visible=this.out,!this.out){for(const l of this.lamps)l.intensity=0;return}this.uniforms.uScale.value=s/(2*Math.tan(o*Math.PI/360)),this.flies.forEach((l,u)=>{if(l.from-=e,l.here+=((l.from<=0?1:0)-l.here)*It(.9,e),l.following){const f=t*(.7+u%3*.13)+l.phase,c=1.1+u%4*.22;this.want.copy(i.position).addScaledVector(i.normal,1.1+Math.sin(t*.9+l.phase)*.35).addScaledVector(i.along,Math.cos(f)*c).addScaledVector(i.up,Math.sin(f)*c*.8+.4),l.at.lerp(this.want,It(2.4,e))}else this.want.copy(l.home),this.want.x+=(at(t*.33,l.phase)-.5)*2.4,this.want.y+=(at(l.phase,t*.31)-.5)*1.8,this.want.z+=at(t*.27+9,l.phase)*.9,l.at.lerp(this.want,It(1.4,e)),r>0&&l.here>.4&&l.at.distanceTo(i.position)<r&&(l.following=!0,this.following+=1,a(l.at));const h=l.following?.8+Math.sin(t*2+l.phase)*.2:.3+.7*Math.pow(.5+.5*Math.sin(t*1.15+l.phase),1.6);l.at.toArray(this.place,u*3),this.size[u]=.85,this.glow[u]=h*l.here,u<r_&&(this.lamps[u].position.copy(l.at),this.lamps[u].intensity=this.glow[u]*7)});for(const l of this.attributes)l.needsUpdate=!0}}const s_=.44,ZC=1e6;class JC{constructor(e,t,i,r,s){this.moss=i,this.uniforms=r,this.opened=0,this.buds=[],this.closed=[],this.taken=new Set,this.frame=Yi(),this.matrix=new ft,this.turn=new Wn,this.size=new P,this.tint=new me,this.most=e.quality==="low"?1e3:1600,this.born=new qs(new Float32Array(this.most),1).setUsage(ks),this.openAt=new qs(new Float32Array(this.most),1).setUsage(ks);const o=QC(),a=jC();for(const h of[o,a])h.setAttribute("aBorn",this.born),h.setAttribute("aOpen",this.openAt);const l=new ht({color:8362556,roughness:.8,bumpMap:s,bumpScale:.4}),u=new ht({vertexColors:!0,roughness:.55,side:$t,bumpMap:s,bumpScale:.3});this.blooming(l,!1),this.blooming(u,!0),this.stems=new Kn(o,l,this.most),this.heads=new Kn(a,u,this.most),this.heads.setColorAt(0,this.tint.set(16777215));for(const h of[this.stems,this.heads])h.count=0,h.frustumCulled=!1,h.receiveShadow=!0,t.add(h);this.heads.castShadow=!1}blooming(e,t){e.onBeforeCompile=i=>{i.uniforms.uTime=this.uniforms.uTime,i.uniforms.uWind=this.uniforms.uWind;const r=t?`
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
  transformed *= 1.0 - pow(1.0 - age, 3.0);`),t&&(i.vertexShader=i.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
  vColor.rgb = mix(color, vColor.rgb, step(0.9, color.b));`))},e.customProgramCacheKey=()=>t?"bloom head":"bloom stem"}clear(){this.opened=0,this.buds.length=0,this.closed.length=0,this.taken.clear(),this.stems.count=0,this.heads.count=0}get waiting(){return this.closed.length}setBud(e,t,i,r){if(this.buds.length>=this.most)return null;for(let s=0;s<5;s+=1){const o=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*i,l=e+Math.cos(o)*a,u=t+Math.sin(o)*a;if(u<cs||u>Ol||this.moss.coverAt(l,u)<.6)continue;const h=Math.floor((l+40)/s_)*1e3+Math.floor(u/s_);if(this.taken.has(h))continue;this.taken.add(h);const f=this.buds.length;Ci(l,u,this.frame,!1,.12),this.frame.normal.y+=.85,this.frame.normal.normalize(),this.frame.along.crossVectors(this.frame.up,this.frame.normal).normalize(),this.frame.up.crossVectors(this.frame.normal,this.frame.along).normalize(),ps(this.frame,Math.random()*6.28,this.turn);const c=.4+Math.random()*.24;this.matrix.compose(this.frame.position,this.turn,this.size.set(c,c*(.85+Math.random()*.5),c)),this.stems.setMatrixAt(f,this.matrix),this.heads.setMatrixAt(f,this.matrix),this.tint.copy(r).offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.08),this.heads.setColorAt(f,this.tint),this.born.setX(f,this.uniforms.uTime.value),this.openAt.setX(f,ZC);const d=this.frame.position,m={x:d.x,y:d.y,z:d.z,u:l,v:u,opensIn:.4+Math.random()*9,open:!1};return this.buds.push(m),this.closed.push(f),this.stems.count=this.buds.length,this.heads.count=this.buds.length,this.stems.instanceMatrix.needsUpdate=!0,this.heads.instanceMatrix.needsUpdate=!0,this.heads.instanceColor&&(this.heads.instanceColor.needsUpdate=!0),this.born.needsUpdate=!0,this.openAt.needsUpdate=!0,m}return null}openOne(e){const t=this.closed[e];this.closed[e]=this.closed[this.closed.length-1],this.closed.pop();const i=this.buds[t];return i.open=!0,this.openAt.setX(t,this.uniforms.uTime.value),this.openAt.needsUpdate=!0,this.opened+=1,i}openNear(e,t,i,r){for(let s=this.closed.length-1;s>=0;s-=1){const o=this.buds[this.closed[s]];Math.hypot(o.u-e,o.v-t)<i&&r(this.openOne(s))}}update(e,t,i){if(!(t<.2))for(let r=this.closed.length-1;r>=0;r-=1){const s=this.buds[this.closed[r]];s.opensIn-=e*Qe(t*1.4,0,1),s.opensIn<=0&&i(this.openOne(r))}}openNearest(e,t,i,r){let s=-1,o=i;for(let a=0;a<this.closed.length;a+=1){const l=this.buds[this.closed[a]],u=Math.hypot(l.u-e,l.v-t);u<o&&(o=u,s=a)}return s<0?!1:(r(this.openOne(s)),!0)}anyOpen(e,t){if(this.opened===0)return null;let i=null,r=1/0;for(let s=0;s<9;s+=1){const o=this.buds[Math.floor(Math.random()*this.buds.length)],a=Math.hypot(o.u-e,o.v-t)+Math.random()*6;o.open&&a<r&&(r=a,i=o)}return i}}function QC(){const n=new Ai(.025,.045,1,5,2,!0);return n.translate(0,.5,0),n}function jC(){const n=[],e=[],t=[],i=[],r=(a,l,u,h,f,c)=>(n.push(a,l,u),e.push(h,f,c),t.push(a+.5,u+.5),n.length/3-1);for(let a=0;a<5;a+=1){const l=a/5*Math.PI*2,u=Math.cos(l),h=Math.sin(l),f=(d,m,x)=>r(u*d-h*m,1+x,h*d+u*m,1,1,1),c=[f(.05,0,0),f(.24,-.15,.05),f(.24,.15,.05),f(.42,-.17,.09),f(.42,.17,.09),f(.54,0,.1),f(.32,0,.02)];i.push(c[0],c[6],c[1],c[0],c[2],c[6],c[1],c[6],c[3],c[2],c[4],c[6],c[3],c[6],c[5],c[6],c[4],c[5])}const s=r(0,1.13,0,1,.62,.06);for(let a=0;a<8;a+=1){const l=a/8*Math.PI*2;r(Math.cos(l)*.12,1.05,Math.sin(l)*.12,.8,.4,.03),i.push(s,s+1+(a+1)%8,s+1+a)}const o=new ut;return o.setAttribute("position",new Ne(n,3)),o.setAttribute("color",new Ne(e,3)),o.setAttribute("uv",new Ne(t,2)),o.setIndex(i),o.computeVertexNormals(),o}class eR{constructor(e){this.hud=e,this.waiting=[],this.left=0,this.clock=0}clear(){this.waiting.length=0,this.left=0}say(e,t=5,i=9){this.waiting.some(r=>r.text===e)||this.waiting.push({text:e,seconds:t,stale:this.clock+i})}now(e,t=5){this.waiting.length=0,this.left=t,this.hud.say(e,t)}update(e){if(this.clock+=e,this.left-=e,!(this.left>.4))for(;this.waiting.length>0;){const t=this.waiting.splice(0,1)[0];if(!(t.stale<this.clock)){this.left=t.seconds+.4,this.hud.say(t.text,t.seconds);return}}}}const tR={bloom:{touch:"Bloom",pad:"the right trigger",keys:"left click or F"},plant:{touch:"Plant",pad:"A",keys:"Space"},shelter:{touch:"Shelter",pad:"X",keys:"E"},gaze:{touch:"Gaze",pad:"the left trigger",keys:"right click or G"}};function To(n,e){const t=tR[e];return n.device==="touch"?t.touch:n.device==="gamepad"?t.pad:t.keys}function _o(n,e){return n.device==="keyboard"&&e==="bloom"?"F":n.device==="gamepad"&&e==="bloom"?"RT":To(n,e)}function nR(n,e){if(n.progress>.955)return"Rest. The day is done";if(n.snailWants&&n.snailInReach)return`Hold ${_o(e,"shelter")} to shelter the snail`;if(n.time<75){if(n.crept<1.6)return"Creep along the stone";if(n.dew<4&&n.progress<.14)return"Drink the dew";if(n.drips===0)return"Grow to the nearest drip";if(n.buds<5)return`Hold ${_o(e,"bloom")} to set buds`}return n.fireflies&&!n.firefliesMet?"Go up to the fireflies":n.rain>.2&&!n.flowersMet?`Hold ${_o(e,"bloom")}: flowers open in rain`:n.snailWants&&n.snailNear?"Find the tired snail":n.carried>0&&!n.plantsMet?n.canPlant?`Press ${_o(e,"plant")} to plant a seed`:"Find room to plant a seed":n.seedNear&&!n.plantsMet?"Pick up the seed":n.dripsLeft>0&&!n.dripsMet?"Grow to the next drip":n.carried>0&&n.canPlant&&n.progress<.8?`Press ${_o(e,"plant")} to plant a seed`:n.canLight?"Light the last buds":n.flowersMet?n.snailLeads?"Follow the snail":n.dripsLeft>0?"Grow to the next drip":"Green the wall until dusk":`Hold ${_o(e,"bloom")} to set buds`}const ii=208,mr=86,xo=nn*2/ii,yo=wi/mr,o_=.35;function a_(n,e,t,i){const r=(1/t).toFixed(4),s=i.toFixed(4);n.onBeforeCompile=o=>{o.uniforms.uTime=e.uTime,o.uniforms.uWind=e.uWind,o.uniforms.uPulse=e.uPulse,o.uniforms.uPulseColor=e.uPulseColor,o.vertexShader=`uniform float uTime;
uniform float uWind;
attribute float aBorn;
${v0}
${o.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float age = clamp((uTime - aBorn) * ${r}, 0.0, 1.0);
  transformed *= 1.0 - pow(1.0 - age, 3.0);
  float nodding = sin(uTime * 1.6 + instanceMatrix[3].x * 1.3 + instanceMatrix[3].y * 0.9) * (0.4 + uWind) * ${s} * position.y;
  transformed.x += nodding;
  vec3 lit = pulseLight(instanceMatrix[3].xyz);
  transformed *= 1.0 + min(0.3, (lit.r + lit.g + lit.b) * 0.07);
  vColor.rgb *= 1.0 + lit * 1.5;`)},n.customProgramCacheKey=()=>`growing ${r} ${s}`}class iR{constructor(e,t,i,r){this.uniforms=r,this.grown=0,this.cover=new Float32Array(ii*mr),this.wet=new Float32Array(ii*mr),this.silver=new Float32Array(ii*mr),this.data=new Uint8Array(ii*mr*4),this.dirty=!0,this.sinceUpload=0,this.edge=[],this.tuftCount=0,this.cushionCount=0,this.frame=Yi(),this.matrix=new ft,this.turn=new Wn,this.size=new P,this.tint=new me,this.texture=new t0(this.data,ii,mr,ki),this.texture.magFilter=Pn,this.texture.minFilter=Pn,this.reachable=Math.round(ii*((Ol-cs)/wi)*mr);const s=e.quality==="high"?1:e.quality==="medium"?.65:.36,o=Math.round(21e3*s),a=new ht({map:i.map,bumpMap:i.relief,bumpScale:.4,vertexColors:!0,side:$t,roughness:.82,envMapIntensity:.7});a_(a,r,4,.12);const l=rR();this.tufts=new Kn(l,a,o),this.tuftBorn=new qs(new Float32Array(o),1),l.setAttribute("aBorn",this.tuftBorn);const u=Math.round(1500*s),h=new ht({map:i.map,bumpMap:i.relief,bumpScale:5,roughness:.92,envMapIntensity:.6});a_(h,r,9,0);const f=_0();this.cushions=new Kn(f,h,u),this.cushionBorn=new qs(new Float32Array(u),1),f.setAttribute("aBorn",this.cushionBorn),this.tufts.setColorAt(0,this.tint.set(16777215)),this.cushions.setColorAt(0,this.tint);for(const c of[this.tufts,this.cushions])c.frustumCulled=!1,c.receiveShadow=!0,c.count=0,t.add(c);this.cushions.castShadow=!0}clear(){this.cover.fill(0),this.wet.fill(0),this.silver.fill(0),this.edge.length=0,this.grown=0,this.tuftCount=0,this.cushionCount=0,this.tufts.count=0,this.cushions.count=0,this.dirty=!0}index(e,t){const i=Math.floor((e+nn)/xo),r=Math.floor(t/yo);return i<0||r<0||i>=ii||r>=mr?-1:r*ii+i}coverAt(e,t){const i=this.index(e,t);return i<0?0:this.cover[i]}within(e,t,i,r){const s=Math.max(0,Math.floor((e-i+nn)/xo)),o=Math.min(ii-1,Math.floor((e+i+nn)/xo)),a=Math.max(0,Math.floor((t-i)/yo)),l=Math.min(mr-1,Math.floor((t+i)/yo));for(let u=a;u<=l;u+=1)for(let h=s;h<=o;h+=1){const f=(h+.5)*xo-nn,c=(u+.5)*yo,d=.72+at(f*1.9+31,c*1.9)*.56,m=1-Math.hypot(f-e,c-t)/(i*d);m>0&&r(u*ii+h,m,f,c)}}spread(e,t,i,r){let s=0;return this.within(e,t,i,(o,a,l,u)=>{const h=this.cover[o];if(h>=1)return;const f=Math.min(1,h+r*nt(0,.55,a));this.cover[o]=f,this.dirty=!0,h<o_&&f>=o_&&(s+=1,this.grown+=1,this.edge.push(o),this.plant(l,u))}),s}creep(e){let t=0;for(let i=0;i<e&&this.edge.length>0;i+=1){const r=Math.floor(Math.random()*this.edge.length),s=this.edge[r],o=s%ii,a=Math.floor(s/ii),l=(o+.5+(Math.random()-.5)*3)*xo-nn,u=(a+.5+(Math.random()-.5)*3)*yo;if(u<cs||u>Ol)continue;const h=this.spread(l,u,.42,.5);t+=h,h===0&&Math.random()<.3&&(this.edge[r]=this.edge[this.edge.length-1],this.edge.pop())}return t}moisten(e,t,i,r){this.within(e,t,i,(s,o)=>{this.wet[s]=Math.max(this.wet[s],r*nt(0,.9,o))}),this.dirty=!0}trail(e,t){const i=this.index(e,t);i>=0&&(this.silver[i]=1,this.dirty=!0)}plant(e,t){var o,a;const i=this.uniforms.uTime.value,r=this.frame,s=at(e*.5+12,t*.5+40);if(this.tuftCount<this.tufts.instanceMatrix.count){const l=e+(Math.random()-.5)*xo*1.5,u=t+(Math.random()-.5)*yo*1.5;Ci(l,u,r,!1,-.02),ps(r,Math.random()*Math.PI*2,this.turn);const h=wt(.22,.38,s)*(.75+Math.random()*.5);this.matrix.compose(r.position,this.turn,this.size.set(h,h*(.8+Math.random()*.5),h)),this.tufts.setMatrixAt(this.tuftCount,this.matrix),this.tufts.setColorAt(this.tuftCount,this.tint.setHSL(.2+at(e*.7,t*.7+9)*.075+Math.random()*.012,.62,.36+s*.14+Math.random()*.06)),this.tuftBorn.setX(this.tuftCount,i+Math.random()*1.2),this.tufts.instanceMatrix.addUpdateRange(this.tuftCount*16,16),this.tuftBorn.addUpdateRange(this.tuftCount,1),(o=this.tufts.instanceColor)==null||o.addUpdateRange(this.tuftCount*3,3),this.tuftCount+=1,this.tufts.count=this.tuftCount,this.tufts.instanceMatrix.needsUpdate=!0,this.tuftBorn.needsUpdate=!0,this.tufts.instanceColor&&(this.tufts.instanceColor.needsUpdate=!0)}if(this.cushionCount<this.cushions.instanceMatrix.count&&Math.random()<.05+s*.11){Ci(e,t,r,!1,-.12),ps(r,Math.random()*Math.PI*2,this.turn);const l=wt(.24,.66,s*s)*(.7+Math.random()*.7);this.matrix.compose(r.position,this.turn,this.size.set(l,l*(.46+Math.random()*.24),l*(.85+Math.random()*.45))),this.cushions.setMatrixAt(this.cushionCount,this.matrix),this.cushions.setColorAt(this.cushionCount,this.tint.setHSL(.205+Math.random()*.06,.58,.24+Math.random()*.12)),this.cushionBorn.setX(this.cushionCount,i),this.cushions.instanceMatrix.addUpdateRange(this.cushionCount*16,16),this.cushionBorn.addUpdateRange(this.cushionCount,1),(a=this.cushions.instanceColor)==null||a.addUpdateRange(this.cushionCount*3,3),this.cushionCount+=1,this.cushions.count=this.cushionCount,this.cushions.instanceMatrix.needsUpdate=!0,this.cushionBorn.needsUpdate=!0,this.cushions.instanceColor&&(this.cushions.instanceColor.needsUpdate=!0)}}update(e){if(this.sinceUpload+=e,this.sinceUpload<.1)return;const t=this.sinceUpload;if(this.sinceUpload=0,!!this.dirty){for(let i=0;i<this.cover.length;i+=1){this.silver[i]=Math.max(0,this.silver[i]-t/45),this.wet[i]=Math.max(0,this.wet[i]-t/60);const r=i*4;this.data[r]=this.cover[i]*255,this.data[r+1]=this.wet[i]*255,this.data[r+2]=this.silver[i]*255,this.data[r+3]=255}this.texture.needsUpdate=!0}}get share(){return Qe(this.grown/this.reachable,0,1)}}function rR(){const n=[],e=[],t=[],i=[],r=[];for(let a=0;a<11;a+=1){const l=a/11*Math.PI*2+a%2*.3,u=a===0?.1:.3+a*7%5*.13,h=Math.cos(l),f=Math.sin(l),c=.075,d=n.length/3,m=(x,v,p,g,_)=>{n.push(h*x-f*p,v,f*x+h*p);const y=new P(h*.45,1,f*.45).normalize();e.push(y.x,y.y,y.z),t.push(g*.92,g,g*.62),i.push(.5+p,_)};m(.02,0,0,.3,0),m(u*.42,.52,-c,.8,.55),m(u*.42,.52,c,.8,.55),m(u*1.1,1-u*.45,0,1.3,1),r.push(d,d+2,d+1,d+1,d+2,d+3)}const o=new ut;return o.setAttribute("position",new Ne(n,3)),o.setAttribute("normal",new Ne(e,3)),o.setAttribute("color",new Ne(t,3)),o.setAttribute("uv",new Ne(i,2)),o.setIndex(r),o}function _0(){const n=new Vt(1,13,6,0,Math.PI*2,0,Math.PI*.56),e=n.attributes.position;for(let i=0;i<e.count;i+=1){const r=e.getX(i),s=e.getY(i),o=e.getZ(i),a=.86+at(r*2.1+5,o*2.1+5+s)*.28;e.setXYZ(i,r*a,s*a,o*a)}const t=n.attributes.uv;for(let i=0;i<t.count;i+=1){const r=e.getX(i),s=e.getZ(i),o=Math.hypot(r,s)||1,a=Math.atan2(o,e.getY(i))*.42;t.setXY(i,.5+r/o*a,.5+s/o*a)}return n.computeVertexNormals(),n}const Hf={drip:"#d9f3f7",snail:"#ffe2ad",seed:"#fff8e6",firefly:"#dcff8a"},Hr=new P;function sR(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function oR(n,e,t,i){n.beginPath(),n.moveTo(e,t-i*1.5),n.bezierCurveTo(e+i*.5,t-i*.6,e+i,t-i*.1,e+i,t+i*.3),n.arc(e,t+i*.3,i,0,Math.PI),n.bezierCurveTo(e-i,t-i*.1,e-i*.5,t-i*.6,e,t-i*1.5),n.closePath()}function aR(n,e,t,i){n.beginPath();for(let r=0;r<Math.PI*4.4;r+=.25){const s=i*.95*(1-r/(Math.PI*5)),o=e+Math.cos(-r+1.4)*s,a=t-i*.2+Math.sin(-r+1.4)*s;r===0?n.moveTo(o,a):n.lineTo(o,a)}n.moveTo(e-i*1.2,t+i*.82),n.lineTo(e+i*1.1,t+i*.82),n.quadraticCurveTo(e+i*1.55,t+i*.7,e+i*1.5,t-i*.15)}function lR(n,e,t,i){n.beginPath();for(let r=-3;r<=3;r+=1){const s=-Math.PI/2+r*.42;n.moveTo(e,t+i*.35),n.lineTo(e+Math.cos(s)*i*1.25,t+i*.35+Math.sin(s)*i*1.35)}n.moveTo(e,t+i*.35),n.lineTo(e,t+i*1.35)}function uR(n,e,t,i){n.beginPath();for(let r=0;r<8;r+=1){const s=r/8*Math.PI*2;n.moveTo(e+Math.cos(s)*i*.85,t+Math.sin(s)*i*.85),n.lineTo(e+Math.cos(s)*i*1.35,t+Math.sin(s)*i*1.35)}n.moveTo(e+i*.38,t),n.arc(e,t,i*.38,0,Math.PI*2)}function cR(n,e,t,i,r,s,o){const a=n.getContext("2d");if(!a)return;a.clearRect(0,0,n.width,n.height);const{free:l}=e,u=e.shape==="wide"?34:30,h=l.left+u,f=l.right-u,c=l.top+u,d=l.bottom-u;if(f-h<40||d-c<40)return;const m=e.shape==="wide"?9:8;a.lineCap="round",a.lineJoin="round";const x=[];for(const v of i){if(v.strength<=.02)continue;Hr.copy(v.at).project(t);const p=Hr.z>1;let g=(Hr.x*.5+.5)*e.width*(p?-1:1)+(p?e.width:0),_=(-Hr.y*.5+.5)*e.height-m*4.4;p&&(_=d);const y=!p&&g>h&&g<f&&_>c&&_<d,E=g,w=_;g=Qe(g,h,f),_=Qe(_,c,d);for(const S of x)Math.hypot(S.x-g,S.y-_)<m*4.5&&(_=_+m*4.5>d?S.y-m*4.5:S.y+m*4.5);x.push({x:g,y:_});const M=o?0:Math.sin(s*2.4)*2;if(a.save(),a.globalAlpha=Qe(v.strength,0,1),a.beginPath(),a.arc(g,_+M,m*1.95,0,Math.PI*2),a.fillStyle="rgba(16, 24, 14, 0.55)",a.fill(),v.kind==="drip"?(oR(a,g,_+M+1,m*.72),a.fillStyle=Hf.drip,a.fill()):(v.kind==="snail"?aR(a,g-1,_+M,m*.78):v.kind==="seed"?lR(a,g,_+M,m*.9):uR(a,g,_+M,m*.95),a.strokeStyle=Hf[v.kind],a.lineWidth=v.kind==="seed"?1.4:1.8,a.stroke()),!y){const S=Math.atan2(w-_,E-g),L=m*2.6;a.beginPath(),a.moveTo(g+Math.cos(S-.28)*L,_+M+Math.sin(S-.28)*L),a.lineTo(g+Math.cos(S)*(L+6),_+M+Math.sin(S)*(L+6)),a.lineTo(g+Math.cos(S+.28)*L,_+M+Math.sin(S+.28)*L),a.strokeStyle=Hf[v.kind],a.lineWidth=2.4,a.stroke()}a.restore()}if(r&&r.part>0&&(Hr.copy(r.at).project(t),Hr.z<1)){const v=Qe((Hr.x*.5+.5)*e.width,h,f),p=Qe((-Hr.y*.5+.5)*e.height,c,d);a.lineWidth=5,a.strokeStyle="rgba(16, 24, 14, 0.5)",a.beginPath(),a.arc(v,p,30,0,Math.PI*2),a.stroke(),a.strokeStyle="#cbe86b",a.beginPath(),a.arc(v,p,30,-Math.PI/2,-Math.PI/2+Math.PI*2*Qe(r.part,0,1)),a.stroke()}}const dr=new P,Gr=new P,Gf=new P,Vr=new P;class x0{constructor(){this.position=[],this.color=[],this.uv=[],this.hub=[],this.when=[],this.index=[]}put(e,t,i,r,s,o,a){return this.position.push(e.x,e.y,e.z),this.hub.push(t.x,t.y,t.z),this.color.push(r.r*s,r.g*s,r.b*s),this.uv.push(o,a),this.when.push(i),this.when.length-1}stem(e,t,i,r,s,o){const l=e.length-1;for(let u=0;u<=l;u+=1){const h=u/l;Gf.copy(e[Math.min(l,u+1)]).sub(e[Math.max(0,u-1)]).normalize(),dr.set(.31,.17,.94).cross(Gf).normalize(),Gr.crossVectors(Gf,dr);const f=t+(i-t)*h;for(let c=0;c<5;c+=1){const d=c/5*Math.PI*2;Vr.copy(e[u]).addScaledVector(dr,Math.cos(d)*f).addScaledVector(Gr,Math.sin(d)*f);const m=this.put(Vr,e[u],r+(s-r)*h,o,.6+.4*h,c/5,h*2);if(u<l){const x=m-c+(c+1)%5;this.index.push(m,x,m+5,x,x+5,m+5)}}}}leaf(e,t,i,r,s,o,a,l){Gr.crossVectors(i,t).normalize();const u=(f,c,d)=>(Vr.copy(e).addScaledVector(t,r*f).addScaledVector(i,c*s).addScaledVector(Gr,d*o),this.put(Vr,e,a,l,.62+f*.45,.5+c*.2,f*.5)),h=[u(0,0,0),u(.32,-1,.02),u(.32,1,.02),u(.7,-.72,.42),u(.7,.72,.42),u(1,0,1)];this.index.push(h[0],h[2],h[1],h[1],h[2],h[3],h[2],h[4],h[3],h[3],h[4],h[5])}round(e,t,i,r,s,o,a,l,u,h){dr.set(.2,.9,.13).cross(i).normalize(),Gr.crossVectors(i,dr);const f=this.put(t,e,l,u,1,.5,.5),c=s*4;for(let d=0;d<c;d+=1){const m=d/c*Math.PI*2,x=r*(1-o*(.5+.5*Math.cos(m*s)));Vr.copy(t).addScaledVector(dr,Math.cos(m)*x).addScaledVector(Gr,Math.sin(m)*x).addScaledVector(i,a*x);const v=this.put(Vr,e,l,h,.86+.18*(x/r),.5+Math.cos(m)*.3,.5+Math.sin(m)*.3);this.index.push(f,v,f+1+(d+1)%c)}}bell(e,t,i,r,s,o,a){dr.set(.31,.17,.94).cross(t).normalize(),Gr.crossVectors(t,dr);const l=[[0,.12],[.12,.62],[.4,.86],[.75,.94],[1,1.35]],u=15,h=new me;l.forEach(([f,c],d)=>{for(let m=0;m<=u;m+=1){const x=m/u*Math.PI*2,v=d===l.length-1?Math.cos(x*5)*.2:0;Vr.copy(e).addScaledVector(t,r*(f+v*.7)).addScaledVector(dr,Math.cos(x)*i*c).addScaledVector(Gr,Math.sin(x)*i*c),h.copy(o).lerp(a,f*f);const p=this.put(Vr,e,s,h,.85+f*.2,m/u,f);d<l.length-1&&m<u&&this.index.push(p,p+1,p+u+1,p+1,p+u+2,p+u+1)}})}build(){const e=new ut;return e.setAttribute("position",new Ne(this.position,3)),e.setAttribute("color",new Ne(this.color,3)),e.setAttribute("uv",new Ne(this.uv,2)),e.setAttribute("aHub",new Ne(this.hub,3)),e.setAttribute("aWhen",new Ne(this.when,1)),e.setIndex(this.index),e.computeVertexNormals(),e}}const vc=14,hR=2.1,G1=2.7,fR=64,dR=["fern","toadflax","harebell"];class pR{constructor(e,t,i,r,s){this.moss=i,this.uniforms=r,this.list=[],this.beds=new Map,this.frame=Yi(),this.matrix=new ft,this.basis=new ft,this.turn=new Wn,this.spin=new Wn,this.size=new P,this.x=new P,this.y=new P,this.z=new P,this.tint=new me,this.dampIn=0;const o=ys(808);for(const a of dR){const l=a==="fern"?yR(o):a==="toadflax"?MR(o):SR(o),u=new qs(new Float32Array(vc),1).setUsage(ks);l.setAttribute("aGrow",u);const h=new ht({map:s.map,bumpMap:s.relief,bumpScale:.8,vertexColors:!0,side:$t,roughness:.62,envMapIntensity:1.1}),f=new S1({side:$t});this.unfold(h,!0),this.unfold(f,!1);const c=new Kn(l,h,vc);c.setColorAt(0,this.tint.set(16777215)),c.customDepthMaterial=f,c.count=0,c.frustumCulled=!1,c.castShadow=e.quality!=="low",c.receiveShadow=!0,t.add(c),this.beds.set(a,{mesh:c,grow:u,count:0})}}unfold(e,t){e.onBeforeCompile=i=>{i.uniforms.uTime=this.uniforms.uTime,i.uniforms.uWind=this.uniforms.uWind,i.uniforms.uPulse=this.uniforms.uPulse,i.uniforms.uPulseColor=this.uniforms.uPulseColor,i.vertexShader=`uniform float uTime;
uniform float uWind;
attribute vec3 aHub;
attribute float aWhen;
attribute float aGrow;
${v0}
${i.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float opened = clamp((aGrow * 1.22 - aWhen) / 0.22, 0.0, 1.0);
  opened = 1.0 - pow(1.0 - opened, 3.0);
  transformed = mix(aHub, transformed, opened) * (0.4 + 0.6 * aGrow);
  float far = length(aHub);
  float gust = sin(uTime * 1.2 + instanceMatrix[3].x * 0.4 + far) + 0.5 * sin(uTime * 2.6 + far * 1.7);
  transformed.x += gust * (0.35 + uWind) * 0.028 * far * far;
  ${t?"vColor.rgb *= 1.0 + pulseLight(instanceMatrix[3].xyz + transformed) * 1.3;":""}`)},e.customProgramCacheKey=()=>t?"unfold lit":"unfold depth"}clear(){this.list.length=0;for(const e of this.beds.values())e.count=0,e.mesh.count=0}get grown(){return this.list.filter(e=>e.growth>=1).length}roomAt(e,t){return this.list.every(i=>Math.hypot(i.u-e,i.v-t)>hR)}nearestGrown(e,t,i){let r=null,s=i;for(const o of this.list){const a=Math.hypot(o.u-e,o.v-t);o.growth>=1&&a<s&&(s=a,r=o)}return r}set(e,t,i,r=0){if(this.list.length>=vc)return null;const s=t>Fl-.7?"harebell":i?"fern":"toadflax",o=this.beds.get(s);if(!o)return null;const a=Ci(e,t,this.frame,!0,s==="toadflax"?.18:.02);this.y.copy(a.up),s==="fern"&&this.y.multiplyScalar(.62).addScaledVector(a.normal,.8),s==="harebell"&&this.y.set(0,1,0),this.y.normalize(),this.x.copy(a.along).addScaledVector(this.y,-a.along.dot(this.y)).normalize(),this.z.crossVectors(this.x,this.y),this.basis.makeBasis(this.x,this.y,this.z),this.turn.setFromRotationMatrix(this.basis);const l=s==="toadflax"?(Math.random()-.5)*.3:Math.random()*6.28;this.spin.setFromAxisAngle(s==="toadflax"?this.size.set(0,0,1):this.size.set(0,1,0),l);const u=.88+Math.random()*.3;this.matrix.compose(a.position,this.turn.multiply(this.spin),this.size.set(u,u,u)),o.mesh.setMatrixAt(o.count,this.matrix),o.mesh.setColorAt(o.count,this.tint.setHSL(.16+Math.random()*.1,.08,.94)),o.mesh.instanceMatrix.needsUpdate=!0,o.mesh.instanceColor&&(o.mesh.instanceColor.needsUpdate=!0);const h=a.position.clone().addScaledVector(a.normal,.8);s==="toadflax"?h.y-=.7:h.y+=.7;const f={kind:s,u:e,v:t,at:h,growth:r,seedIn:24,slot:o.count};return this.list.push(f),o.grow.setX(o.count,r),o.grow.needsUpdate=!0,o.count+=1,o.mesh.count=o.count,f}update(e,t,i,r){this.dampIn-=e;const s=this.dampIn<=0;s&&(this.dampIn=1.5);for(const o of this.list){if(o.growth<1){o.growth=Qe(o.growth+e/fR*t(o),0,1);const a=this.beds.get(o.kind);a&&(a.grow.setX(o.slot,o.growth),a.grow.needsUpdate=!0),o.growth>=1&&i(o);continue}s&&this.moss.moisten(o.u,o.v,G1,.8),o.seedIn>0&&(o.seedIn-=e,o.seedIn<=0&&r(o))}}}const kp=new me(6265396),l_=new me(4158512),V1=new me(11063122),mR=new me(9062980),gR=new me(13215487).multiplyScalar(1.7),vR=new me(16768860).multiplyScalar(1.4),_R=new me(8226036).multiplyScalar(1.5),xR=new me(12831487).multiplyScalar(1.5);function yR(n){const e=new x0,t=new P,i=new P,r=new me,s=10;for(let o=0;o<s;o+=1){const a=o/s*Math.PI*2+n()*.4,l=1.75+n()*.85,u=n()*.16,h=.72+n()*.3,f=[],c=22;for(let d=0;d<=c;d+=1){const m=d/c,x=Math.pow(m,.9)*l*h;f.push(new P(Math.cos(a)*x,Math.sin(m*2.15)*l*.62,Math.sin(a)*x))}e.stem(f,.026,.008,u,u+.6,l_);for(let d=2;d<c;d+=1){const m=d/c,x=Math.sin(Math.min(1,m*.98+.12)*Math.PI)*.6+.04;t.copy(f[d+1]).sub(f[d-1]).normalize(),r.copy(l_).lerp(V1,m*.7+n()*.15);for(const v of[-1,1])i.set(-Math.sin(a)*v,-.16,Math.cos(a)*v).addScaledVector(t,.42).normalize(),e.leaf(f[d],i,t,x,.055+x*.05,-.1*v,u+m*.6+.12,r)}}return e.build()}function MR(n){const e=new x0,t=new P,i=new P,r=new me;for(let s=0;s<10;s+=1){const o=((s+.5)/10-.5)*3.3+(n()-.5)*.3,a=1.1+n()*1.3*Math.max(.35,Math.cos(o)),l=n()*6,u=[],h=12;for(let c=0;c<=h;c+=1){const d=c/h;u.push(new P(Math.sin(o)*d*a*.95+Math.sin(d*7+l)*.09*d,.22*Math.sin(d*3.1)-Math.cos(o*.8)*d*d*a,.08+Math.sin(d*2.7)*.42))}const f=n()*.15;e.stem(u,.024,.01,f,f+.6,mR);for(let c=1;c<=h;c+=1){const d=c/h;for(const m of[-1,1])i.set(u[c].x+m*(.13+n()*.09),u[c].y+(n()-.3)*.16,u[c].z+.07+n()*.07),t.set(m*.25+(n()-.5)*.4,.35+n()*.4,1).normalize(),r.copy(kp).lerp(V1,n()*.6),e.round(u[c],i,t,(.16+n()*.06)*(1.1-d*.45),5,.24,.12,f+d*.58+.1,r,r);c>3&&n()<.55&&(i.set(u[c].x+(n()-.5)*.16,u[c].y+.16+n()*.1,u[c].z+.2),t.set((n()-.5)*.5,.25,1).normalize(),e.round(u[c],i,t,.115,5,.42,.1,.8+n()*.18,vR,gR))}}return e.build()}function SR(n){const e=new x0,t=new P,i=new P,r=new P;for(let s=0;s<16;s+=1){const o=n()*6.28;r.set(Math.cos(o)*.12,0,Math.sin(o)*.12),t.set(Math.cos(o)*.7,.9,Math.sin(o)*.7).normalize(),i.set(-Math.sin(o),0,Math.cos(o)),e.leaf(r,t,i,.55+n()*.6,.035,-.3,.05+n()*.2,kp)}for(let s=0;s<10;s+=1){const o=s/10*6.28+n()*.5,a=1.4+n()*1.15,l=.35+n()*.5,u=[],h=14;for(let d=0;d<=h;d+=1){const m=d/h,x=Math.max(0,m-.72)*1.7;u.push(new P(Math.cos(o)*(l*m*m+x*.5),a*(m-x*x*.75),Math.sin(o)*(l*m*m+x*.5)))}const f=n()*.2;e.stem(u,.018,.009,f,f+.6,kp);const c=1+Math.floor(n()*3);for(let d=0;d<c;d+=1){const m=h-d*2;t.set(Math.cos(o)*.4+(n()-.5)*.5,-1,Math.sin(o)*.4+(n()-.5)*.5).normalize(),e.bell(u[m],t,.12,.29-d*.03,.8+n()*.18,_R,xR)}}return e.build()}const u_=20;class wR{constructor(e,t){this.list=[],this.frame=Yi(),this.matrix=new ft,this.turn=new Wn,this.tilt=new Wi,this.size=new P,this.want=new P;const i=new ht({vertexColors:!0,side:$t,roughness:.6,bumpMap:t.relief,bumpScale:.1,emissive:16774102,emissiveIntensity:.32});this.mesh=new Kn(ER(),i,u_),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,e.add(this.mesh)}clear(){this.list.length=0,this.mesh.count=0}get carried(){return this.list.filter(e=>e.state==="carried").length}get loose(){return this.list.filter(e=>e.state==="resting"||e.state==="coming").length}send(e,t,i,r){if(this.list.length>=u_)return;const s=Qe(e,-hi+.5,hi-.5),o=Qe(t,cs+.6,17.6),a=Ci(s,o,this.frame,!0,.62);this.list.push({state:"coming",u:s,v:o,at:i.clone(),from:i.clone(),to:a.position.clone(),age:0,lasts:r,phase:Math.random()*6})}nearest(e,t,i){let r=null;for(const s of this.list){if(s.state!=="resting")continue;const o=Math.hypot(s.u-e,s.v-t);o<i&&(!r||o<r.away)&&(r={at:s.at,away:o})}return r}gather(e,t,i,r){for(const s of this.list)s.state==="resting"&&Math.hypot(s.u-e,s.v-t)<i&&(s.state="carried",r(s.at))}sow(e){const t=this.list.find(i=>i.state==="carried");return t?(t.state="sown",t.from.copy(t.at),t.to.copy(e),t.age=0,t.lasts=.7,!0):!1}update(e,t,i){let r=0;for(let o=this.list.length-1;o>=0;o-=1)this.list[o].state==="sown"&&this.list[o].age>=this.list[o].lasts&&this.list.splice(o,1);const s=Math.max(1,this.carried);this.list.forEach((o,a)=>{let l=.85,u=Math.sin(t*1.1+o.phase)*.18;if(o.state==="coming"){o.age+=e;const h=nt(0,1,o.age/o.lasts);o.at.lerpVectors(o.from,o.to,h);const f=Math.sin(h*Math.PI);o.at.x+=(at(t*.5,o.phase)-.5)*2.6*f,o.at.y+=(at(o.phase,t*.5)-.3)*2.2*f,o.at.z+=f*1.6,u+=f*.4,o.age>=o.lasts&&(o.state="resting")}else if(o.state==="resting")o.at.copy(o.to),o.at.y+=Math.sin(t*1.4+o.phase)*.07,l=1.05;else if(o.state==="carried"){const h=t*.6+r/s*Math.PI*2;r+=1,this.want.copy(i.position).addScaledVector(i.normal,1+Math.sin(t*1.3+o.phase)*.12).addScaledVector(i.along,Math.cos(h)*.95).addScaledVector(i.up,Math.sin(h)*.55+.75),o.at.lerp(this.want,It(4.5,e)),l=.62}else{o.age+=e;const h=Math.min(1,o.age/o.lasts);o.at.lerpVectors(o.from,o.to,h*h),l=wt(.62,.05,h*h)}this.tilt.set(u*.6+.25,o.phase+t*.2,u),this.matrix.compose(o.at,this.turn.setFromEuler(this.tilt),this.size.setScalar(l)),this.mesh.setMatrixAt(a,this.matrix)}),this.mesh.count=this.list.length,this.mesh.instanceMatrix.needsUpdate=!0}}function ER(){const n=(r,s)=>{const o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length/3;a+=1)s.toArray(o,a*3);return r.setAttribute("color",new Pt(o,3)),r},e=new me(16776176),t=new me(10119736),i=[n(new Vt(.05,8,6).scale(1,2.2,1).translate(0,-.34,0),t),n(new Ai(.008,.008,.36,4).translate(0,-.14,0),e)];for(let r=0;r<34;r+=1){const s=r*2.399,o=.15+r/34*1.15,a=new Vl(.013,.42).translate(0,.21,0);a.rotateY(s*1.7).rotateX(o).rotateY(s),a.translate(0,.04,0),i.push(n(a,e));const l=new u0(.02,0).translate(0,.42,0).rotateX(o).rotateY(s).translate(0,.04,0),u=[];for(let h=0;h<l.attributes.position.count;h+=1)u.push(h);l.setIndex(u),i.push(n(l,e))}return Us(i)}const Vf=.62,c_=17;class TR{constructor(e,t,i,r){this.moss=r,this.u=6,this.v=3,this.mood="wandering",this.naps=0,this.settled=0,this.position=new P,this.heading=0,this.goalU=2,this.goalV=5,this.timer=0,this.walked=0,this.tucked=0,this.pace=0,this.frame=Yi(),this.turn=new Wn,this.group=new _n,this.shell=new _n,this.horns=[],this.nest=new _n,this.blankets=[];const s=new ht({map:i.map,bumpMap:t.relief,bumpScale:.9,color:12888972,roughness:.32,envMapIntensity:1.4}),o=new Vt(1,28,16),a=o.attributes.position;for(let m=0;m<a.count;m+=1){const x=a.getX(m),v=a.getY(m),p=a.getZ(m),g=nt(.35,1,x),_=nt(0,-1,x),y=.27*(1-_*.62)*(1-g*.22);a.setXYZ(m,x*.95,(v>0?v*wt(.27,.06,_):v*.05)+g*.2*(v>-.3?1:.4)+.05,p*y*(v<0?1.15:1))}o.computeVertexNormals();const l=o.attributes.uv;for(let m=0;m<l.count;m+=1)l.setXY(m,a.getX(m)*.7,a.getZ(m)*.9+a.getY(m)*.5);this.rest=Float32Array.from(a.array),this.body=new it(o,s),this.body.castShadow=!0,this.body.receiveShadow=!0,this.group.add(this.body);const u=new it(AR(),new ht({vertexColors:!0,map:i.map,bumpMap:i.relief,bumpScale:.7,roughness:.3,envMapIntensity:1.5,side:$t}));u.castShadow=!0,u.receiveShadow=!0,this.shell.add(u),this.shell.scale.setScalar(1.3),this.shell.position.set(-.14,.56,0),this.group.add(this.shell);const h=new ht({color:1840914,roughness:.15,bumpMap:i.relief,bumpScale:.1}),f=(m,x,v,p)=>{const g=new _n,_=new it(new Ai(.018,.034,v,8).translate(0,v/2,0),s);_.castShadow=!0,g.add(_);const y=new it(new Vt(p?.044:.024,12,8),p?h:s);y.position.y=v,g.add(y),g.position.set(m,.33,x),this.group.add(g),this.horns.push(g)};f(.8,.09,.4,!0),f(.8,-.09,.4,!0),f(.92,.07,.16,!1),f(.92,-.07,.16,!1),this.group.scale.setScalar(1.15),e.add(this.group);const c=new ht({map:t.map,bumpMap:t.relief,bumpScale:3.4,color:10468933,roughness:.88}),d=_0();for(let m=0;m<11;m+=1){const x=m/11*Math.PI*2,v=new it(d,c);v.position.set(Math.cos(x)*1.4,0,Math.sin(x)*1.16),v.rotation.set(Math.sin(x)*-.5,x,Math.cos(x)*.5),v.castShadow=!0,v.receiveShadow=!0,this.nest.add(v),this.blankets.push(v)}e.add(this.nest)}clear(){this.u=1.6,this.v=1.9,this.goalU=5.2,this.goalV=4.6,this.mood="wandering",this.naps=0,this.settled=0,this.timer=110,this.tucked=0,this.heading=.6}shelter(e){return this.mood==="asleep"||(this.mood="settling",this.settled=Math.min(1,this.settled+e/2.2),this.settled<1)?!1:(this.mood="asleep",this.naps+=1,this.timer=c_,!0)}release(){this.mood==="settling"&&(this.mood="tired")}update(e,t,i,r,s,o,a){let l=null,u=0;if(this.mood==="wandering")this.timer-=e,u=Vf,Math.hypot(this.goalU-this.u,this.goalV-this.v)<.5&&(u=0,this.timer-=e*1.5),this.timer<=0&&(this.mood="tired",l="tired");else if(this.mood==="tired"){const f=Math.hypot(i-this.u,r-this.v),c=o?Math.hypot(o.u-this.u,o.v-this.v):1/0;f<7?(this.settled=Math.max(0,this.settled-e*.5),f>1.7&&(this.goalU=i,this.goalV=r,u=Vf*.8)):o&&c>1?(this.settled=Math.max(0,this.settled-e*.5),this.goalU=o.u,this.goalV=o.v,u=Vf):o&&(this.settled=Math.min(1,this.settled+e/4+e*.35),this.settled>=1&&(this.mood="asleep",this.naps+=1,this.timer=c_,l="slept"))}else if(this.mood==="asleep"&&(a||(this.timer-=e),this.timer<=0)){const f=s();this.goalU=Qe(f.u,-hi+1,hi-1),this.goalV=Qe(f.v,1,17.6),this.mood="wandering",this.timer=26,l="woke"}if((this.mood==="wandering"||this.mood==="tired")&&(this.settled=Math.max(0,this.settled-e*.35)),this.pace+=(u-this.pace)*It(2,e),this.pace>.02&&this.settled<.5){let c=Math.atan2(this.goalV-this.v,this.goalU-this.u)+(at(t*.25,3)-.5)*1.1-this.heading;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.heading+=Qe(c,-1,1)*e*1.4,this.u+=Math.cos(this.heading)*this.pace*e,this.v=Qe(this.v+Math.sin(this.heading)*this.pace*e,.8,18.6),this.walked+=this.pace*e,this.moss.trail(this.u-Math.cos(this.heading)*.6,this.v-Math.sin(this.heading)*.6)}const h=this.mood==="asleep"?1:this.mood==="settling"?this.settled*.8:this.mood==="tired"&&this.pace<.1?.35:0;return this.tucked+=(h-this.tucked)*It(2.2,e),this.pose(t),l}pose(e){Ci(this.u,this.v,this.frame,!0,.1),this.position.copy(this.frame.position),this.group.position.copy(this.frame.position),ps(this.frame,this.heading,this.turn),this.group.quaternion.copy(this.turn);const t=this.body.geometry.attributes.position;for(let s=0;s<t.count;s+=1){const o=this.rest[s*3],a=this.rest[s*3+1],l=Math.sin(o*9-this.walked*11)*.016*Qe(this.pace*3,0,1);t.setXYZ(s,o*(1-this.tucked*.52)+Math.sin(e*.9)*.012,a*(1-this.tucked*.25)+l,this.rest[s*3+2])}t.needsUpdate=!0,this.shell.position.y=.56-this.tucked*.1+Math.sin(this.walked*7)*.012,this.shell.rotation.set(-.95+Math.sin(this.walked*5)*.05,0,.12+Math.sin(e*.8)*.02),this.horns.forEach((s,o)=>{const a=o%2===0?1:-1;s.scale.setScalar(Math.max(.02,1-this.tucked*1.25)),s.position.x=(o<2?.8:.92)*(1-this.tucked*.5),s.rotation.set(a*(.28+Math.sin(e*.7+o)*.12),0,-.42+Math.sin(e*.5+o*2)*.16)});const i=this.mood==="asleep"?1+Math.sin(e*1.3)*.04:1;this.nest.visible=this.settled>.01,this.nest.position.copy(this.frame.position).addScaledVector(this.frame.normal,-.16),this.nest.quaternion.copy(this.turn);const r=nt(0,1,this.settled);this.blankets.forEach((s,o)=>{const a=.56+o%3*.12;s.scale.set(a*r,a*1.25*r*i,a*r)})}}function AR(){const n=[],e=[],t=[],i=[],a=new me(15123596),l=new me(8013094),u=new me;for(let f=0;f<=110;f+=1){const c=f/110,d=c*3.1*Math.PI*2,m=Math.pow(.5,3.1*(1-c)),x=.36*m,v=.225*m*(.9+.1*Math.sin(d*9)),p=(1-m)*.2;for(let g=0;g<=16;g+=1){const _=g/16*Math.PI*2,y=x+Math.cos(_)*v;n.push(-Math.cos(d+2.4)*y,Math.sin(d+2.4)*y,Math.sin(_)*v*1.15+p);const E=nt(.35,.75,Math.cos(_-.5))*.85+at(d*5,_*.6)*.25;if(u.copy(a).lerp(l,Qe(E,0,1)).multiplyScalar(.86+.2*c),u.toArray(e,e.length),t.push(c*4,g/16),f<110&&g<16){const w=f*17+g;i.push(w,w+16+1,w+1,w+1,w+16+1,w+16+2)}}}const h=new ut;return h.setAttribute("position",new Ne(n,3)),h.setAttribute("color",new Ne(e,3)),h.setAttribute("uv",new Ne(t,2)),h.setIndex(i),h.computeVertexNormals(),h}const h_=9;class bR{constructor(e,t){this.uniforms={uTime:{value:0}},this.here=0,this.dummy=new Kt,this.ahead=new P;const i=[.5,0,0,.1,.02,.09,-.45,0,.03,.22,.02,.07,-.02,.02,.07,-.1,.08,.62,.02,.06,.6,-.55,.02,1.25,-.4,0,0,-.95,0,.2,-.5,0,.08],r=[0,2,1,3,4,5,3,5,6,6,5,7,8,10,9],s=[],o=[];for(const u of[1,-1]){const h=s.length/3;for(let f=0;f<i.length;f+=3)s.push(i[f],i[f+1],i[f+2]*u);for(const f of r)o.push(h+f)}const a=new ut;a.setAttribute("position",new Ne(s,3)),a.setAttribute("uv",new Ne(new Float32Array(s.length/3*2),2)),a.setIndex(o),a.computeVertexNormals();const l=new ht({color:2304572,roughness:.6,side:$t,bumpMap:t.relief,bumpScale:.1});l.onBeforeCompile=u=>{u.uniforms.uTime=this.uniforms.uTime,u.vertexShader=`uniform float uTime;
${u.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float phase = float(gl_InstanceID) * 1.9;
  float beat = sin(uTime * 15.0 + phase) * smoothstep(-0.2, 0.5, sin(uTime * 0.9 + phase));
  transformed.y += abs(position.z) * (0.18 + beat * 0.6);`)},l.customProgramCacheKey=()=>"swallow",this.mesh=new Kn(a,l,h_),this.mesh.frustumCulled=!1,e.add(this.mesh)}path(e,t,i){const r=e*(.2+t%4*.018)+t*.75;return i.set(-6+Math.sin(r)*(30+t%3*7),27+Math.sin(r*2.3+t)*7+t%5,-42+Math.sin(r*2+t*.4)*17)}update(e,t,i){if(this.here+=((i?1:0)-this.here)*It(.35,e),this.mesh.visible=this.here>.02,!!this.mesh.visible){this.uniforms.uTime.value=t;for(let r=0;r<h_;r+=1){this.path(t,r,this.dummy.position),this.dummy.position.y+=(1-this.here)*45,this.path(t+.1,r,this.ahead),this.ahead.y+=(1-this.here)*45;const s=this.ahead.x-this.dummy.position.x,o=this.ahead.z-this.dummy.position.z;this.dummy.rotation.set(Math.sin(t*.8+r)*.6,Math.atan2(-o,s),Math.atan2(this.ahead.y-this.dummy.position.y,Math.hypot(s,o)),"YZX"),this.dummy.scale.setScalar(1.25),this.dummy.updateMatrix(),this.mesh.setMatrixAt(r,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}}function Bp(n,e,t,i){const r=n.canvas2d(e,e),s=r.getContext("2d");if(s){const a=s.createImageData(e,e);for(let l=0;l<e;l+=1)for(let u=0;u<e;u+=1){const[h,f,c]=i(u/e,l/e),d=(l*e+u)*4;a.data[d]=Qe(h,0,1)*255,a.data[d+1]=Qe(f,0,1)*255,a.data[d+2]=Qe(c,0,1)*255,a.data[d+3]=255}s.putImageData(a,0,0)}const o=new RE(r);return o.wrapS=bl,o.wrapT=bl,o.anisotropy=n.quality==="low"?2:8,t&&(o.colorSpace=si),o}function Rh(n,e,t,i){const r=new Float32Array(e*e);for(let o=0;o<r.length;o+=1)r[o]=t(o%e/e,Math.floor(o/e)/e);const s=(o,a)=>r[Math.round(a*e)*e+Math.round(o*e)];return{map:Bp(n,e,!0,(o,a)=>i(s(o,a),o,a)),relief:Bp(n,e,!1,(o,a)=>{const l=s(o,a);return[l,l,l]})}}const CR=n=>n.quality==="low"?256:512;function RR(n){return Rh(n,CR(n),(e,t)=>{const i=bi(e*6,t*6,4,6),r=at(e*128,t*128,128)*.6+at(e*64+5,t*64,64)*.4,s=nt(.7,.95,at(e*22+3,t*22+8,22)*.75+at(e*9,t*9+4,9)*.3),o=1-nt(0,.035,Math.abs(bi(e*4+2,t*4+6,4,4)-.5));return .34+i*.5+r*.13-s*.22-o*.07},(e,t,i)=>{const r=at(t*5+2,i*5,5)*.06,s=.52+e*.5;return[s+r,s+r*.4,s-r*.6]})}function PR(n){const e=ys(77),t=26,i=[],r=[];for(let o=0;o<t*t;o+=1)i.push(e()),r.push(e());return Rh(n,256,(o,a)=>{const l=Math.floor(o*t),u=Math.floor(a*t);let h=9;for(let f=-1;f<=1;f+=1)for(let c=-1;c<=1;c+=1){const d=(u+f+t)%t*t+(l+c+t)%t;h=Math.min(h,Math.hypot(l+c+i[d]-o*t,u+f+r[d]-a*t))}return Qe(1-h,0,1)*.8+bi(o*8,a*8,2,8)*.3},o=>[.3+o*.68,.36+o*.66,.26+o*.5])}function LR(n){return Rh(n,256,(e,t)=>{const i=at(e*6,t*3,0)*.12;return Math.abs(at((e+i)*18,t*4,0)-.5)*1.5+bi(e*30,t*16,2)*.35},e=>[.4+e*.6,.38+e*.58,.34+e*.56])}function IR(n){return Rh(n,256,(e,t)=>bi(e*12,t*12,4,12)*.7+at(e*90,t*90,90)*.4,e=>[.42+e*.55,.45+e*.55,.36+e*.5])}function NR(n){return Bp(n,64,!0,(e,t)=>{const i=Qe(1-Math.hypot(e-.5,t-.5)*2,0,1),r=i*i*i;return[r,r,r]})}function DR(n){const e=new Qm,t=new Vt(20,24,16),i=new Float32Array(t.attributes.position.count*3),r=new me,s=new me(4016682),o=new me(15131344),a=new me(7314632);for(let c=0;c<t.attributes.position.count;c+=1){const d=t.attributes.position.getY(c)/20;d<0?r.copy(o).lerp(s,nt(0,.16,-d)):r.copy(o).lerp(a,nt(0,.7,d)),r.toArray(i,c*3)}t.setAttribute("color",new Pt(i,3)),e.add(new it(t,new ra({side:Ln,vertexColors:!0})));const l=new ra;l.color.setRGB(7,6.4,5.4);const u=new it(new Vt(2.6,12,8),l);u.position.set(8,13,9),e.add(u);const h=new Ul(n.renderer),f=h.fromScene(e,.04).texture;return h.dispose(),f}class UR{constructor(e,t){this.group=new _n,this.frame=Yi(),this.light=new A1(15269786,0,9,2),this.stalks=[],this.pads=[],this.leanX=0,this.leanZ=0,this.swell=0,this.turn=new Wn;const i=ys(55),r=new ht({map:t.map,bumpMap:t.relief,bumpScale:3,color:12179530,roughness:.8,emissive:4875282,emissiveIntensity:.35}),s=_0(),o=[[0,0,.62],[.55,.2,.4],[-.48,.34,.42],[.1,-.56,.44],[-.44,-.36,.34],[.5,-.4,.3],[.06,.62,.34]];for(const[u,h,f]of o){const c=new it(s,r);c.position.set(u,.02,h),c.rotation.y=i()*6,c.scale.set(f,f*.82,f),c.castShadow=!0,c.receiveShadow=!0,this.group.add(c),this.pads.push(c)}const a=new ht({color:12607546,roughness:.5,bumpMap:t.relief,bumpScale:.3});this.caps=new ht({color:12153903,roughness:.42,bumpMap:t.relief,bumpScale:.3,emissive:16757575,emissiveIntensity:.25});const l=Us([new Vt(.05,10,8).scale(1,2.1,1),new Sh(.03,.12,8).translate(0,.14,0)]);for(let u=0;u<22;u+=1){const h=i()*Math.PI*2,f=Math.sqrt(i())*.62,c=.75+i()*.7,d=new _n;d.position.set(Math.cos(h)*f,.28,Math.sin(h)*f);const m=new Ai(.012,.02,c,6,5).translate(0,c/2,0),x=m.attributes.position;for(let g=0;g<x.count;g+=1){const _=x.getY(g)/c;x.setX(g,x.getX(g)+Math.cos(h)*_*_*.2),x.setZ(g,x.getZ(g)+Math.sin(h)*_*_*.2)}const v=new it(m,a),p=new it(l,this.caps);p.position.set(Math.cos(h)*.2,c,Math.sin(h)*.2),p.rotation.set(Math.sin(h)*.5,0,-Math.cos(h)*.5),v.castShadow=!0,p.castShadow=!0,d.add(v,p),this.group.add(d),this.stalks.push({pivot:d,phase:i()*6,reach:.7+i()*.6})}e.add(this.group),e.add(this.light)}puff(){this.swell=1}update(e,t,i,r,s,o,a,l){Ci(i,r,this.frame,!0,.02),this.group.position.copy(this.frame.position),ps(this.frame,0,this.turn),this.group.quaternion.slerp(this.turn,It(9,e)),this.leanX+=(s-this.leanX)*It(4,e),this.leanZ+=(-o-this.leanZ)*It(4,e),this.swell=Math.max(0,this.swell-e*1.4);const u=Math.sin(this.swell*Math.PI)*.28;this.pads.forEach((f,c)=>{const d=1+Math.sin(t*1.5+c*1.1)*.035+u;f.scale.y=f.scale.x*.82*d*(.82+a*.24)});const h=-.8*(1-Xo(r));for(const f of this.stalks){const c=at(t*.5+f.phase,f.phase)-.5;f.pivot.rotation.z=-this.leanX*.34*f.reach+c*.25+Math.sin(t*2.2+f.phase)*.04,f.pivot.rotation.x=h*(.75+f.reach*.25)+this.leanZ*.34*f.reach+(at(f.phase,t*.5)-.5)*.25,f.pivot.scale.y=1+u*.8}this.caps.emissiveIntensity=.06+l*.8+u,this.light.position.copy(this.frame.position).addScaledVector(this.frame.normal,2.2),this.light.intensity=.7+l*9+u*9}}const _c={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class da{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const FR=new d0(-1,1,1,-1,0,1);class OR extends ut{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}}const zR=new OR;class y0{constructor(e){this._mesh=new it(zR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,FR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class kR extends da{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Dl.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class f_ extends da{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class BR extends da{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class HR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new de);this._width=i.width,this._height=i.height,t=new Vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kR(_c),this.copyPass.material.blending=zs,this.timer=new vT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}f_!==void 0&&(o instanceof f_?i=!0:o instanceof BR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Xu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class GR extends da{constructor(){super(),this.isOutputPass=!0,this.uniforms=Dl.clone(Xu.uniforms),this.material=new M1({name:Xu.name,uniforms:this.uniforms,vertexShader:Xu.vertexShader,fragmentShader:Xu.fragmentShader}),this._fsQuad=new y0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Om?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===km?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Bm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class VR extends da{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new me}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const WR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class la extends da{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Vn(s,o,{type:Gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new Vn(s,o,{type:Gn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const c=new Vn(s,o,{type:Gn,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+h,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),o=Math.round(o/2)}const a=WR;this.highPassUniforms=Dl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new de(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Dl.clone(_c.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:_c.vertexShader,fragmentShader:_c.fragmentShader,premultipliedAlpha:!0,blending:ea,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new me,this._oldClearAlpha=1,this._basic=new ra,this._fsQuad=new y0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=la.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=la.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new cn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}la.BlurDirectionX=new de(1,0);la.BlurDirectionY=new de(0,1);const XR=new P(0,1,0);class YR{constructor(){this.camera=new oi(50,16/9,.15,1100),this.yaw=0,this.pitch=0,this.back=0,this.focus=new P(0,4,4),this.wanted=new P,this.look=new P,this.aside=0}begin(e,t){this.yaw=-.36,this.pitch=.17,this.place(0,e,t,!0)}turn(e,t,i){const r=wt(1.12,3.1,Xo(i));this.yaw=Qe(this.yaw-e,-Math.max(r,Math.min(Math.abs(this.yaw),3.1)),Math.max(r,Math.min(Math.abs(this.yaw),3.1))),this.pitch=Qe(this.pitch-t,-.62,1.05)}steer(e,t,i,r,s){const o=Xo(r),a=Math.cos(this.yaw),l=-Math.sin(this.yaw);let u=a*i.along.x+l*i.along.z,h=a*i.up.x+l*i.up.z;const f=Math.hypot(u,h)||1;u/=f,h/=f;const c=-Math.sin(this.yaw)*o,d=-Math.cos(this.yaw)*o,m=1-o;let x=c*i.along.x+m*i.along.y+d*i.along.z,v=c*i.up.x+m*i.up.y+d*i.up.z;const p=Math.hypot(x,v)||1;return x/=p,v/=p,s.set(u*e+x*t,h*e+v*t),s.length()>1&&s.normalize(),s}place(e,t,i,r){const s=Xo(i),o=wt(1.12,3.1,s);this.yaw+=(Qe(this.yaw,-o,o)-this.yaw)*(r?1:It(3,e));const a=this.camera.aspect<1,l=a?11:9,u=a?34:25,h=nt(0,1,this.back),f=wt(l,u,h);this.wanted.copy(t.position).addScaledVector(t.normal,.7).addScaledVector(XR,.35),this.look.set(t.position.x*.75,9,1.5),this.wanted.lerp(this.look,h),r?this.focus.copy(this.wanted):this.focus.lerp(this.wanted,It(6,e));const c=Qe(this.pitch+s*.36,wt(-.55,.13,s),1.15),d=this.camera.position;d.set(this.focus.x+Math.sin(this.yaw)*Math.cos(c)*f,this.focus.y+Math.sin(c)*f,this.focus.z+Math.cos(this.yaw)*Math.cos(c)*f),d.y<kC(Qe(d.x,-26,26))+1.1&&this.focus.z>0&&(d.z=Math.max(d.z,3.4+(gn-Math.min(d.y,gn))*.06+1.4)),d.y=Math.max(d.y,Math.max(0,Eo(d.x,d.z))+wt(.9,3,h)),this.look.copy(this.focus),this.look.y+=wt(.45,.8,h)+this.aside*h*(a?0:3.2),this.aside>.001&&(a?this.look.y-=f*.33*this.aside:(this.look.x-=Math.cos(this.yaw)*f*.26*this.aside,this.look.z+=Math.sin(this.yaw)*f*.26*this.aside)),this.camera.lookAt(this.look)}makeRoom(e,t){const i=t?1:0;this.aside=e===0?i:this.aside+(i-this.aside)*It(2,e)}}function qR(n,e,t){let i=null;const r=new de;let s="";return o=>{if(n.quality==="low"){o.render(e,t);return}o.getDrawingBufferSize(r),i||(i=new HR(o,new Vn(r.x,r.y,{type:Gn,samples:n.quality==="high"?4:2})),i.addPass(new VR(e,t)),i.addPass(new la(new de(r.x/2,r.y/2),.26,.6,.95)),i.addPass(new GR));const a=`${r.x}x${r.y}`;a!==s&&(s=a,i.setPixelRatio(1),i.setSize(r.x,r.y)),i.render()}}const $R=2.4,KR=15,Wf=1.3;class ZR{constructor(e,t){this.position=new P,this.u=0,this.v=0,this.group=new _n,this.head=new _n,this.wings=[],this.state="away",this.clock=0,this.from=new P,this.to=new P,this.frame=Yi(),this.singIn=0,this.hop=0,this.hopIn=0,this.facing=-1,this.look=0;const i=new ht({vertexColors:!0,map:t.map,bumpMap:t.relief,bumpScale:.7,roughness:.85}),r=new ht({color:8018492,roughness:.5,bumpMap:t.relief,bumpScale:.1}),s=new ht({color:1182986,roughness:.08,bumpMap:t.relief,bumpScale:.02,envMapIntensity:2}),o=new me(14194266),a=new me(16773328),l=new me(6043680),u=(d,m,x)=>{const v=d.attributes.position,p=new Float32Array(v.count*3),g=new me;d.computeBoundingBox();const _=d.boundingBox?d.boundingBox.min.y:0,y=d.boundingBox?d.boundingBox.max.y:1;for(let E=0;E<v.count;E+=1){const w=(v.getY(E)-_)/Math.max(.001,y-_);g.copy(o).lerp(a,x*(1-nt(.25,.6,w+(at(v.getX(E)*9,E)-.5)*.12))),m>0&&g.lerp(l,nt(.35,.8,Math.sin(v.getX(E)*m))*.7),g.toArray(p,E*3)}return d.setAttribute("color",new Pt(p,3)),d.computeVertexNormals(),d},h=new Vt(.34,26,18),f=h.attributes.position;for(let d=0;d<f.count;d+=1){const m=f.getX(d)/.34,x=1-nt(.1,1,-m)*.55;f.setXYZ(d,f.getX(d)*1.3,f.getY(d)*x*(1+nt(0,1,m)*.08)+nt(.2,-1,m)*.06,f.getZ(d)*x*.95)}const c=(d,m,x)=>{const v=new it(m,x);return v.castShadow=!0,v.receiveShadow=!0,d.add(v),v};c(this.group,u(h,0,1),i),this.head.position.set(.32,.24,0),c(this.head,u(new Vt(.215,22,16).scale(1.08,.95,.95),0,.8),i),c(this.head,new Sh(.036,.28,8).rotateZ(-Math.PI/2-.06).translate(.32,-.01,0),r);for(const d of[-1,1]){c(this.head,new Vt(.034,12,10).translate(.12,.045,d*.172),s);const m=new Vt(.05,10,6).scale(1.9,.34,.5).translate(.06,.105,d*.165),x=new Float32Array(m.attributes.position.count*3);for(let _=0;_<x.length/3;_+=1)a.toArray(x,_*3);m.setAttribute("color",new Pt(x,3)),c(this.head,m,i);const v=new Ai(.014,.014,.3,6).translate(.05,-.42,d*.1);c(this.group,v,r);for(const _ of[-.5,0,.5])c(this.group,new Ai(.01,.012,.15,5).rotateZ(Math.PI/2).translate(.07,0,0).rotateY(_).translate(.05,-.565,d*.1),r);const p=new _n;p.position.set(.12,.12,d*.27);const g=new Vt(.3,22,10).scale(1.2,.62,.17).translate(-.24,-.06,0);c(p,u(g,44,0),i),this.group.add(p),this.wings.push(p)}this.head.children.forEach(d=>{d.castShadow=!0}),this.group.add(this.head),this.tail=c(this.group,u(new li(.36,.035,.17,12,1,3).translate(-.17,0,0),52,0),i),this.tail.position.set(-.36,.1,0),this.group.scale.setScalar(Wf),this.group.visible=!1,e.add(this.group)}clear(){this.state="away",this.group.visible=!1}get about(){return this.state==="here"}visit(e,t){this.state==="away"&&(this.u=Qe(e,-hi+1,hi-1),this.v=Qe(t,1.2,17),this.perch(),this.from.set(this.to.x+16,this.to.y+12,this.to.z+13),this.state="coming",this.clock=0,this.facing=-1,this.group.visible=!0)}perch(){const e=Ci(this.u,this.v,this.frame,!0,0),t=Xo(this.v);this.to.copy(e.position).addScaledVector(e.normal,wt(.42,.57,t)*Wf),this.to.y+=wt(.3,0,t)*Wf}update(e,t){if(this.state==="away")return null;let i=null;this.clock+=e;let r=0;if(this.state==="coming"||this.state==="going"){const o=Qe(this.clock/$R,0,1),a=this.state==="coming"?1-Math.pow(1-o,2.2):o*o;if(this.position.lerpVectors(this.state==="coming"?this.from:this.to,this.state==="coming"?this.to:this.from,a),this.position.y+=Math.sin(a*Math.PI)*1.6+Math.sin(t*9)*.12*Math.sin(a*Math.PI),r=this.state==="coming"?1-nt(.9,1,o):1,o>=1)if(this.state==="coming")this.state="here",this.clock=0,this.singIn=1.4,this.hopIn=3,i="landed";else return this.state="away",this.group.visible=!1,null}else this.singIn-=e,this.hopIn-=e,this.singIn<=0&&(this.singIn=4.6,this.look=1,i="sang"),this.hopIn<=0&&(this.hopIn=1.6+Math.random()*2.4,this.hop=1,Math.random()<.5&&(this.facing=-this.facing)),this.position.copy(this.to),this.position.y+=Math.sin(this.hop*Math.PI)*.22,this.clock>KR&&(this.state="going",this.clock=0,this.facing=1,this.from.set(this.to.x+18,this.to.y+10,this.to.z+9),i="left");this.hop=Math.max(0,this.hop-e*4),this.look=Math.max(0,this.look-e*.55),this.group.position.copy(this.position);const s=this.facing>0?-.5:Math.PI+.5;return this.group.rotation.y+=(s-this.group.rotation.y)*It(9,e),this.group.rotation.z=wt(.2,.42,r)+Math.sin(this.look*26)*.03*this.look,this.head.rotation.set(0,(at(Math.floor(t*1.7),2)-.5)*1.3*(1-r),this.look*.4+(at(Math.floor(t*1.3),7)-.5)*.4),this.tail.rotation.z=wt(-1.15-Math.sin(t*3)*.08-this.look*.2,-.1,r),this.wings.forEach((o,a)=>{const l=a===0?-1:1;o.rotation.x=l*(r*(.9+Math.sin(t*46)*.95)+.1+this.look*.12*Math.sin(t*38)),o.scale.y=1+r*1.1,o.scale.x=1-r*.2}),i}}const On={u:-7.6,v:4.2},d_=306,JR=420,QR=.66,jR=.42,eP=1.75,p_=2.3,tP=.17,nP=3,m_=[.085,.47,.72],Fa=.78,Yu=new me(13626096),g_=new me(16767370),Oa=new me(16774884),pr=new me(12903274),iP=new me(14221178),v_={fern:"fern",toadflax:"toadflax",harebell:"harebells"};function rP(n){const e=new Qm,t=new YR,i=t.camera;n.renderer.toneMappingExposure=1.02,e.environment=DR(n),e.environmentIntensity=.4;const r=new Jm(16777215,.0042);e.fog=r;const s={value:0},o={value:.3},a=new NC,l={uTime:s,uWind:o,uPulse:a.uniforms.uPulse,uPulseColor:a.uniforms.uPulseColor},u=RR(n),h=PR(n),f=IR(n),c=NR(n),d=VC(n,e,l,f,LR(n)),m=new iR(n,e,h,l),x={uCover:{value:m.texture},uWet:{value:0},uPulse:l.uPulse,uPulseColor:l.uPulseColor};zC(n,e,u,h,x);const v=new JC(n,e,m,l,h.relief),p=new WC(e,m,c,u.relief),g=new PC(n,e,u,On),_=new YC(e,u,c),y=new pR(n,e,m,l,f),E=new wR(e,h),w=new TR(e,h,u,m),M=new ZR(e,h),S=new bR(e,h),L=new KC(e),b=new UR(e,h),N=new xC(n,e,h.relief),D=wC(n),W=new eR(n.hud),F=new MC,G=qR(n,e,i),O=new Dp(16777215,3);O.castShadow=!0;const U=n.quality==="high"?2048:1024;O.shadow.mapSize.set(U,U),O.shadow.camera.left=-25,O.shadow.camera.right=25,O.shadow.camera.top=25,O.shadow.camera.bottom=-25,O.shadow.camera.near=5,O.shadow.camera.far=170,O.shadow.bias=-6e-4,O.shadow.normalBias=.05,e.add(O,O.target);const z=new w1(16777215,4478242,1);e.add(z);const B=bC();let X=Jv(ys(1)),q=d_,re=0,Me=0,Y=0,pe=!1,Se=!1,ce=On.u,ie=On.v;const De=new de,pt=new de,He=new de;let Ve=.5,_e=0,j=0,ue=0,oe=0,ne=0,ve=0,qe=0,Pe=0,We=0,Ke=0,je=0,I=!1,et="";const ke=new Set,Ze=C=>ke.has(C)?!1:(ke.add(C),!0),ye=()=>p.list.filter(C=>C.reached).length,_t=()=>Math.round(m.grown/4+ye()*150+v.opened*5+Pe*60+y.grown*120+w.naps*200+_.count*100+L.following*40+F.met*250),ze=()=>pe&&Y>Fa,Je=()=>{var C;return((C=p.nearest(ce,ie,J=>J.reached))==null?void 0:C.color)??Oa},R=(C,J,Ce,xe)=>{a.send(C,J,Ce*(n.reducedMotion?.5:1)),b.puff(),xe>0&&N.burst(C,xe,1.8,1.4,.14,J,.8)},T=C=>{D.play("open"),N.spark(C.x,C.y+.1,C.z+.1,0,.5,.2,1.1,.16,Oa,-.1,.7)},$={land(C){const J=C.at.distanceTo(i.position),Ce=Qe((C.at.x-i.position.x)/14,-.9,.9);D.drip(C.note,Qe(1.25-J/26,0,1)*(pe?1:.35),Ce),J<40&&N.burst(C.at,5,1.5,.45,.09,Yu,6)}},ge=C=>{C.reached=!0,D.play("join"),R(C.at,Yu,1.1,34),m.spread(C.u,C.v,2.4,.75),ye()===Wu?W.say("That was the last of the drips. The whole wall has water now.",6):W.say(`You drink from a drip. Flowers set near it will be ${C.shade}.`,5)},he=()=>{let C={u:w.u+(Math.random()-.5)*16,v:2+Math.random()*12},J=24;for(const Ce of _.list){const xe=Math.hypot(Ce.u-w.u,Ce.v-w.v);!Ce.found&&xe<J&&(J=xe,C={u:Ce.u+.9,v:Ce.v-.3})}return C},we=(C,J,Ce)=>{E.send(C,J,Ce,1.8),N.burst(Ce,6,.6,1.1,.08,Oa,.2)},Re=C=>{!pe||Y>Fa+.06||E.loose>3||re<Ke||(Ke=re+11,we(C.u+(Math.random()-.5),C.v+.5,new P(C.x,C.y+.3,C.z+.2)),Ze("moth")&&W.say("A moth has been to one of your flowers, and a seed has come loose.",5))},se=()=>ie<3||p.list.some(C=>C.reached&&Math.hypot(C.u-ce,C.v-ie)<4.4),le=()=>{if(E.carried===0){D.play("empty"),b.puff(),re>oe&&(oe=re+5,W.now(E.loose>0?"No seed to plant yet. There is one lying nearby: creep over it.":"No seed to plant yet. Moths leave them where flowers are open.",4));return}if(!y.roomAt(ce,ie)){D.play("empty"),b.puff(),re>oe&&(oe=re+4,W.now("Something is growing here already. Creep a little further along.",4));return}const C=y.set(ce,ie,se());if(!C){D.play("empty"),W.now("The wall has all the plants it can hold.",4);return}Pe+=1,E.sow(b.frame.position),D.play("plant"),R(b.frame.position,pr,1,16),m.spread(ce,ie,1.9,1),Pe===1?W.now(C.kind==="fern"?"Planted. The stone is damp here, so this will be a fern.":C.kind==="harebell"?"Planted. Up in the light on the top, this will be harebells.":"Planted. On the dry face, this will be toadflax. It hangs.",6):Pe===2?W.say(`This one will be ${C.kind==="fern"?"a fern":v_[C.kind]}. Stay close, and it drinks from you and grows faster.`,5):Pe===3&&W.say("Where you plant decides what comes up: damp stone, dry stone or the top of the wall.",5)},Ee=C=>{const J=Math.hypot(C.u-ce,C.v-ie)<2.2&&Ve>.05;return(1+Of(Y,X).rain*1.4+(C.kind==="fern"?.25:0)+(J?1.6:0))*(pe?1:0)},k=C=>{D.play("grown"),a.send(C.at,pr,1),N.burst(C.at,26,1.5,1.7,.13,C.kind==="harebell"?new me(12173567):pr,.4),m.spread(C.u,C.v,3,1),y.grown===1?W.say(`The ${v_[C.kind]} ${C.kind==="harebell"?"are":"is"} full grown. The stone around stays wet now, and the snail may sleep there.`,6,20):W.say(C.kind==="fern"?"A fern has opened.":C.kind==="toadflax"?"Toadflax hangs in flower.":"The harebells are out.",4)},ae=C=>{!pe||Y>Fa+.06||we(C.u+(Math.random()<.5?-2.4:2.4),C.v+(Math.random()-.3)*2,C.at)},te=C=>{D.play("firefly"),R(C,iP,.55,9),L.following===1&&W.say("It comes along with you. Buds that are still closed open in its light.",5)},be=C=>{Me+=C,s.value=Me;const J=Of(Y,X);CC(Y,J.cloud,B),o.value+=(.25+J.rain*.5+Math.sin(Me*.21)*.15-o.value)*It(1,C),x.uWet.value+=(J.rain-x.uWet.value)*It(J.rain>x.uWet.value?.7:.09,C),r.color.copy(B.horizon).lerp(B.zenith,.22),r.density=.0036+J.cloud*.0035+(1-Math.min(1,Y*7))*.0075+B.night*.002,O.color.copy(B.sunColor),O.intensity=B.sunPower,O.target.position.copy(b.frame.position),O.position.copy(b.frame.position).addScaledVector(B.sun,85),z.color.copy(B.zenith).lerp(B.horizon,.45),z.groundColor.copy(B.bounce),z.intensity=B.fill*1.25,e.environmentIntensity=.42*(.3+.7*(1-B.night))*(1-J.cloud*.25),a.update(C),b.update(C,Me,ce,ie,De.x,De.y,Ve,Math.max(B.night,J.cloud*.25)),p.update(C,Me,J.rain,$),g.update(C,Y),_.update(C,Me),v.update(C,J.rain,T),y.update(C,Ee,k,ae),E.update(C,Me,b.frame),m.update(C),d.update(B,J.cloud,RC(Y,X),i),S.update(C,Me,Y>.24&&Y<.93&&J.cloud<.4),n.renderer.getDrawingBufferSize(He),L.update(C,Me,b.frame,pe?2.5:0,He.y,i.fov,te),N.update(C,Me,J.rain,(1-J.cloud)*(1-B.night*.8),B.sunColor,i,He.y,B.night>.6?0:v.opened,()=>v.anyOpen(ce,ie),Re),D.update(C,{day:Y,rain:J.rain,creep:Qe(De.length(),0,1),life:Qe(ye()/Wu*.4+v.opened/600+y.grown*.06,0,1),asleep:w.mood==="asleep"}),M.update(C,Me)==="sang"&&D.play("wren")},Te=C=>{const J=w.update(C,Me,ce,ie,he,y.nearestGrown(w.u,w.v,12),Y>.86||Se);!pe||J===null||(J==="tired"?W.say("The snail is tired. It would like somewhere soft to sleep.",5,14):J==="slept"?(D.play("tuck"),a.send(w.position,pr,.8),W.say("The snail has found your plant by itself, and gone to sleep under it.",5)):(D.play("wake"),Y<Fa&&we(w.u+.6,w.v+.7,w.position),W.say(_.count<_.list.length?"The snail wakes, leaves you a seed, and goes to look for something lost.":"The snail wakes, leaves you a seed, and sets off along the wall.",5)))},H=()=>{for(const[J,Ce,xe]of[[0,0,2.6],[2.6,1.4,2.2],[-3,.6,1.8],[4.6,3.2,1.7],[.6,3,1.6],[-5.2,-.8,1.3],[7,5,1.2]])m.spread(On.u+J,On.v+Ce,xe,1);const C=[Oa,new me(16757711),new me(16769146)];for(let J=0;J<46;J+=1)v.setBud(On.u+1.2,On.v+1.2,4.4,C[J%3]);v.openNear(On.u,On.v,9,()=>{}),y.set(On.u+2.6,On.v+1.2,!0,1),y.set(On.u-2.5,On.v+2.4,!1,1)},Z=(C,J,Ce)=>{if(re>.3&&Ze("dawn")&&W.now("Dawn. Creep along the stone, and it turns green behind you.",5),re>9&&Ze("dew")&&W.say("The beads on the stone are dew. Creep through them to drink.",5),re>19&&ye()===0&&Ze("drip")&&W.say("More water comes out of the wall in places. Grow toward the drips.",5),re>40&&qe<5&&J<.1&&Ze("buds")&&W.say(`Hold ${To(C,"bloom")} to set buds in the moss, ready for rain.`,6),re>60&&Ze("aims")&&W.say("The numbers are small aims for the day. Take up any you like.",6,20),We<m_.length&&Y>m_[We]&&J<.1){We+=1;const xe=ce>hi-5?-1:1;M.visit(ce+xe*2.7,ie>gn-1?ie+.8:Math.min(ie+1.3,gn-1.6))}Ce>.5&&J<.1&&!I&&Ze(Y<.5?"cloud1":"cloud2")&&W.say(v.waiting>12?"The sky is clouding over. Your buds will open when it rains.":`The sky is clouding over. Hold ${To(C,"bloom")} now, and the rain will open what you set.`,6),J>.2&&!I?(I=!0,W.now(v.waiting>0?"Rain. The buds are opening.":`Rain. Hold ${To(C,"bloom")}, and flowers open at once.`,5)):J<.05&&I&&(I=!1,Y>.6&&Ze("bow")&&W.now(`The rain is over, and there is a rainbow. Hold ${To(C,"gaze")} to see it.`,6)),Y>Fa&&Ze("evening")&&(L.comeOut(y.list,ce,ie),D.play("dusk"),W.say(y.list.length>0?"Evening. Fireflies come out where things have grown. Go up to one, and it follows.":"Evening. Fireflies are coming out along the wall. Go up to one, and it follows.",6,16)),Y>.945&&Ze("dusk")&&(D.play("dusk"),W.now("The light is going. Settle wherever you are.",6))},fe={scene:e,camera:i,render:G,start(C){q=C.day==="long"?JR:d_,X=Jv(Math.random),re=0,Y=0,Se=!1,pe=!0,I=!1,ce=On.u,ie=On.v,De.set(0,0),Ve=.5,_e=0,j=0,ue=0,oe=0,ne=0,ve=0,qe=0,Pe=0,We=0,Ke=0,je=0,et="",ke.clear(),m.clear(),v.clear(),p.clear(),_.clear(),w.clear(),N.clear(),g.clear(),y.clear(),E.clear(),M.clear(),L.clear(),a.clear(),F.clear(),W.clear(),x.uWet.value=0,m.spread(ce,ie,1.5,1),t.back=0,t.makeRoom(0,!1),be(0),t.begin(b.frame,ie)},update(C,J){re+=C,Y=Qe(re/q,0,1);const{rain:Ce,cloud:xe}=Of(Y,X);t.turn(J.look.x,J.look.y,ie);const ot=w.mood==="settling",bt=(QR+jR*Ve)*(m.coverAt(ce,ie)>.8&&De.length()>.05&&m.coverAt(ce+De.x*.7,ie+De.y*.7)>.8?eP:1);t.steer(J.move.x,J.move.y,b.frame,ie,pt).multiplyScalar(bt*(ot?.3:1)),De.lerp(pt,It(5,C)),ce=Qe(ce+De.x*C,-hi,hi),ie=Qe(ie+De.y*C,cs,Ol),ne+=De.length()*C;const Ct=m.spread(ce,ie,.95+Ve*.5,C*(De.length()>.15?2.6:.7));Ct>0&&Math.random()<.25&&N.spark(b.frame.position.x+(Math.random()-.5),b.frame.position.y+.3,b.frame.position.z+.4,(Math.random()-.5)*.6,.6,.4,1,.07,pr,.3,.6),ue-=C,ue<=0&&(ue=.5,m.creep(Ce>.2?5:2));let Ft=!1;for(const xt of p.list){const ei=Math.hypot(xt.u-ce,xt.v-ie);!xt.reached&&(ei<1.5||m.coverAt(xt.u,xt.v)>.75)&&ge(xt),xt.reached&&ei<2.4&&(Ft=!0)}y.nearestGrown(ce,ie,G1)&&(Ft=!0),g.drink(ce,ie,1.25,(xt,ei)=>{ve+=1,re>5.5&&Ze("dew")&&W.say("Dew. Each bead on the stone is a sip of water.",5),Ve=Math.min(1,Ve+.012+ei*.02),D.play("dew"),N.burst(xt,4,.9,.6,.08,Yu,1.5),ve%4===0&&a.send(xt,Yu,.3)});const fn=y.list.some(xt=>xt.growth<1&&Math.hypot(xt.u-ce,xt.v-ie)<2.2);if(Ve=Qe(Ve-Ct*.0011+C*(.005+Ce*.12+(Ft?.24:0)-(fn?.02:0)),0,1),_e-=C,J.held("primary")&&_e<=0){_e=tP;const xt=Ce>.2,ei=xt||Ve>.02?v.setBud(ce,ie,p_,Je()):null;ei?(qe+=1,N.spark(ei.x,ei.y+.15,ei.z+.1,0,.45,.25,.8,.1,pr,.2,.8),xt?v.openNear(ei.u,ei.v,.5,T):(Ve=Math.max(0,Ve-.012),D.play("bud"),Ze("buds")&&W.say("Buds. They will open when the rain comes.",5))):xt?v.openNear(ce,ie,p_,T):re>oe&&(oe=re+7,D.play("empty"),W.say(Ve>.02?"No room for more buds here. Creep on a little.":"No water left for buds. Rest by a drip, or wait for rain.",4,1))}J.pressed("primary")&&(b.puff(),a.send(b.frame.position,pr,.35)),Ce>.3&&(j-=C,j<=0&&(j=1.3,v.setBud(ce,ie,7,Je()))),E.gather(ce,ie,1.45,xt=>{D.play("seed"),R(xt,Oa,.6,12),Ze("gathered")&&W.now(`A seed. ${J.device==="touch"?"Tap":"Press"} ${To(J,"plant")} to plant it, anywhere you have made green.`,6)}),J.pressed("jump")&&le();const Mn=Math.hypot(w.u-ce,w.v-ie),mi=Mn<nP&&w.mood!=="asleep";J.held("use")&&mi?w.shelter(C)&&(D.play("tuck"),m.spread(w.u,w.v,1.7,1),R(w.position,pr,1,18),W.now(w.naps===1?"The moss closes over the snail, and it sleeps.":"The snail is asleep again, warm and damp.",5)):(w.release(),J.pressed("use")&&(b.puff(),a.send(b.frame.position,pr,.35),re>oe&&(oe=re+4,D.play("empty"),W.now(w.mood==="asleep"?"Hush. The snail is asleep.":"The snail is too far off. Creep closer to give it shelter.",4)))),Te(C);for(const xt of _.list)xt.found||Math.hypot(xt.u-ce,xt.v-ie)>1.35||(xt.found=!0,D.play("found"),R(xt.at,g_,.9,22),W.now(xt.line,5));Z(J,Ce,xe),L.following>0&&(je-=C,je<=0&&(je=.5,v.openNearest(ce,ie,2.4+L.following*.12,T)));const gi=J.held("secondary")||Y>.97;t.back+=((gi?1:0)-t.back)*It(Y>.97?.75:2.6,C);const Yt=M.about;be(C),M.about&&!Yt&&(we(M.u-.9,M.v-.9,M.position),W.say(We===1?"A wren. It has let a seed fall beside you.":"The wren is back, with another seed.",5)),t.place(C,b.frame,ie,!1);const Zt=n.hud,qn=w.mood==="tired"||w.mood==="settling",dn=p.nearest(ce,ie,xt=>!xt.reached),Dn=E.nearest(ce,ie,11),Pr=ze(),pa=w.mood==="wandering"&&w.naps>0&&_.count<_.list.length;for(const xt of F.update({drips:ye(),flowers:v.opened,plants:Pe,naps:w.naps,fireflies:L.following},Zt))D.play("aim"),R(b.frame.position,g_,1.4,30),W.say(F.met===F.list.length?"That is every aim for the day. The rest of it is yours.":xt.line,5,16);Zt.objective(nR({progress:Y,time:re,rain:Ce,crept:ne,dew:ve,buds:qe,drips:ye(),dripsLeft:Wu-ye(),dripsMet:F.isMet("drips"),flowersMet:F.isMet("flowers"),plantsMet:F.isMet("plants"),carried:E.carried,seedNear:Dn!==null,canPlant:y.roomAt(ce,ie)&&y.list.length<vc,snailWants:qn,snailInReach:mi,snailNear:Mn<14,snailLeads:pa&&Y<.8,fireflies:Pr&&L.following<qa,firefliesMet:F.isMet("fireflies"),canLight:L.following>0&&v.waiting>0},J)),Zt.meter("water","Water",Ve);const or=SC(Y);or!==et&&(et=or,Zt.meter("day","",null)),Zt.meter("day",or,Y),W.update(C);const Lr=[],Ir=1-t.back,ma=ve<4&&ne>1.6?g.nearest(ce,ie):null;ma&&Y<.14?Lr.push({at:ma,kind:"drip",strength:Ir*.75}):dn&&!Pr&&Lr.push({at:dn.at,kind:"drip",strength:Ir*Qe((Math.hypot(dn.u-ce,dn.v-ie)-1.5)/1.2,0,.9)}),(qn&&w.mood!=="settling"||pa)&&!Pr&&Lr.push({at:w.position,kind:"snail",strength:Ir*.95}),Dn&&!Pr&&Lr.push({at:Dn.at,kind:"seed",strength:Ir*.95});const ga=Pr&&!F.isMet("fireflies")?L.nearest(b.frame.position):null;ga&&Lr.push({at:ga,kind:"firefly",strength:Ir*.85*nt(2,4,ga.distanceTo(b.frame.position))}),cR(Zt.canvas,Zt.layout(),i,Lr,w.mood==="settling"?{at:w.position,part:w.settled}:null,Me,n.reducedMotion),Y>=1&&!Se&&(Se=!0,pe=!1,W.clear(),n.end(XC({aimsMet:F.met,aims:F.list.length,share:m.share,flowers:v.opened,planted:Pe,grown:y.grown,naps:w.naps,drips:ye(),dripsAll:Wu,finds:_.count,findsAll:_.list.length,fireflies:L.following,snailAsleep:w.mood==="asleep"})))},idle(C){pe=!1;const J=n.reducedMotion?0:Math.sin(Me*.07);De.multiplyScalar(1-It(3,C)),t.yaw+=((Se?.1:-.5)+J*.22-t.yaw)*It(.5,C),t.pitch+=((Se?.06:.02)-t.pitch)*It(.5,C),t.back+=((Se?1:.16)-t.back)*It(.8,C),t.makeRoom(C,!0),Te(C),be(C),t.place(C,b.frame,ie,!1),sR(n.hud.canvas)},snapshot(){return{score:_t(),progress:Y,health:1,stats:{covered:m.grown,drips:ye(),flowers:v.opened,buds:v.waiting,naps:w.naps,finds:_.count,dew:ve,seeds:E.carried,loose:E.loose,plants:Pe,grown:y.grown,fireflies:L.following,aims:F.met,water:Math.round(Ve*100)/100,along:Math.round(ce*10)/10,height:Math.round(ie*10)/10,onTop:Xo(ie)>.9?1:0}}}};return w.clear(),p.clear(),Y=.1,H(),Me=30,be(.016),t.yaw=-.5,t.pitch=.02,t.back=.16,t.makeRoom(0,!0),t.place(0,b.frame,ie,!0),fe}const sP={title:"Moss",tagline:"One slow day on an old stone wall",briefing:"You are a patch of moss. Creep to the drips, bloom in the rain, plant the seeds you are given, and shelter a tired snail. The day runs from dawn to dusk. Nothing hurries you, and nothing can go wrong.",theme:{accent:"#a9cf4f",ink:"#f3f3e6",surface:"#141c12"},actions:{primary:"Bloom",secondary:"Gaze",jump:"Plant",use:"Shelter"},options:[{id:"day",label:"Day length",choices:[{id:"short",label:"5 minutes"},{id:"long",label:"7 minutes"}]}],setup:rP},oP=["primary","secondary","jump","dash","use"],__=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],x_={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},qu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},aP={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Xf=56,lP=.16;class uP{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Xf);this.stickVector={x:s/a*(l/Xf),y:-o/a*(l/Xf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var c,d;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)qu[m]&&a.add(qu[m]);for(const m of this.tapped)qu[m]&&a.add(qu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const x=E=>Math.abs(m.axes[E]??0)>lP?m.axes[E]:0,v=x(0),p=x(1),g=x(2),_=x(3);let y=v!==0||p!==0||g!==0||_!==0;i+=v,r-=p,s+=g*2.6*e,o-=_*1.8*e;for(const[E,w]of Object.entries(aP))(c=m.buttons[Number(E)])!=null&&c.pressed&&(a.add(w),y=!0);(d=m.buttons[9])!=null&&d.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const h=Math.hypot(i,r);h>1&&(i/=h,r/=h);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const cP=[],Yf={items:cP},y_=Yf==null?void 0:Yf.items,M0=(Array.isArray(y_)?y_:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),hP=new Set(M0.map(n=>n.id)),M_=M0.some(n=>n.kind==="coin"),$u={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},fP={low:1,medium:1.5,high:2},dP={low:1e6,medium:16e5,high:16e5},Hp=new Set,zn=n=>(n&&Hp.size<4e3&&Hp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Hp],writable:!1,configurable:!1});function Ue(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function pP(n,e){var Te;await dM();let t={...$u},i={},r=0;try{const H=JSON.parse(En.loadSaved()||"{}");if(H&&typeof H=="object"){const Z=H.settings||{};t={volume:typeof Z.volume=="number"?Math.min(1,Math.max(0,Z.volume)):$u.volume,sensitivity:typeof Z.sensitivity=="number"?Math.min(3,Math.max(.2,Z.sensitivity)):$u.sensitivity,invertY:Z.invertY===!0,quality:["low","medium","high"].includes(Z.quality)?Z.quality:$u.quality,reducedMotion:typeof Z.reducedMotion=="boolean"?Z.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},H.store&&typeof H.store=="object"&&(i=H.store),typeof H.best=="number"&&Number.isFinite(H.best)&&(r=Math.max(0,Math.floor(H.best)))}}catch{}const s=()=>En.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ue("canvas",{id:"toki-view",tabindex:0}),h=Ue("canvas",{id:"toki-hud-canvas"}),f=Ue("div",{class:"toki-objective"}),c=Ue("div",{class:"toki-meters"}),d=Ue("div",{class:"toki-counters"}),m=Ue("div",{class:"toki-say",role:"status"}),x=Ue("div",{class:"toki-crosshair",hidden:!0}),v=Ue("div",{class:"toki-say-room"},[m]),p=Ue("div",{id:"toki-hud"},[f,c,d,v,x]),g=Ue("div",{class:"toki-safe"}),_=Ue("div",{class:"toki-stick",hidden:!0},[Ue("div",{class:"toki-knob"})]),y=Ue("div",{class:"toki-touch-buttons",hidden:!0}),E=Ue("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ke()}),w=Ue("div",{id:"toki-screen",hidden:!0}),M=Ue("div",{id:"toki-shell"},[u,h,p,_,y,E,w,g]);M.style.setProperty("--accent",n.theme.accent),M.style.setProperty("--ink",n.theme.ink),M.style.setProperty("--surface",n.theme.surface),e.replaceChildren(M),document.title=n.title;const S=new fC({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=zy,S.toneMapping=xh,S.info.autoReset=!1;let L=1,b=0,N=!1;const D=()=>{const H=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Z=Math.sqrt(dP[t.quality]/H),fe=Math.min(window.devicePixelRatio||1,fP[t.quality],Z)*L;Math.abs(fe-S.getPixelRatio())>.01&&S.setPixelRatio(fe)};D();const W=new AudioContext,F=W.createGain(),G=W.createAnalyser();G.fftSize=512,F.gain.value=t.volume,F.connect(G),G.connect(W.destination);const O=new Float32Array(G.fftSize);let U=0;const z=new Map,B=new Map;let X=0,q=null,re=!1;const Me=[],Y=()=>{const H=M.getBoundingClientRect(),Z=e.clientWidth||1,fe=e.clientHeight||1,C=dn=>{const Dn=dn.getBoundingClientRect();return Dn.width<1||Dn.height<1?null:Object.freeze({left:Math.floor(Dn.left-H.left),top:Math.floor(Dn.top-H.top),right:Math.ceil(Dn.right-H.left),bottom:Math.ceil(Dn.bottom-H.top)})},J=window.getComputedStyle(g),Ce=dn=>Math.max(0,Math.round(parseFloat(dn)||0)),xe=Object.freeze({top:Ce(J.paddingTop),right:Ce(J.paddingRight),bottom:Ce(J.paddingBottom),left:Ce(J.paddingLeft)}),ot=window.getComputedStyle(M).getPropertyValue("--toki-shape").trim(),bt=C(f),Ct=C(c),Ft=C(d),fn=C(v),Mn=C(y),mi=C(E);let gi=xe.left,Yt=xe.top,Zt=Z-xe.right,qn=fe-xe.bottom;for(const dn of[bt,mi,Ft,Ct,fn])dn&&(dn.top+dn.bottom<fe?Yt=Math.max(Yt,dn.bottom):qn=Math.min(qn,dn.top));return Mn&&Mn.top<qn&&Mn.bottom>Yt&&((Mn.left-gi)*(qn-Yt)>=(Zt-gi)*(Mn.top-Yt)?Zt=Math.min(Zt,Mn.left):qn=Mn.top),Zt=Math.max(gi,Zt),qn=Math.max(Yt,qn),Object.freeze({width:Z,height:fe,shape:ot==="upright"||ot==="short"?ot:"wide",touch:!E.hidden,inset:xe,objective:bt,meters:Ct,counters:Ft,say:fn,actions:Mn,pause:mi,free:Object.freeze({left:gi,top:Yt,right:Zt,bottom:qn})})},pe={layout(){return q??(q=Y())},onLayout(H){typeof H=="function"&&Me.length<8&&Me.push(H)},objective(H){f.textContent!==H&&(q=null),f.textContent=zn(H),f.hidden=!H},meter(H,Z,fe){let C=z.get(H);if(fe===null){C==null||C.row.remove(),z.delete(H),q=null;return}if(!C){q=null;const J=Ue("div",{class:"toki-meter-fill"}),Ce=Ue("div",{class:"toki-meter"},[Ue("span",{text:zn(Z)}),Ue("div",{class:"toki-meter-track"},[J])]);c.append(Ce),C={row:Ce,fill:J},z.set(H,C)}C.fill.style.width=`${Math.round(Math.min(1,Math.max(0,fe))*100)}%`},counter(H,Z,fe){let C=B.get(H);if(fe===null){C==null||C.row.remove(),B.delete(H),q=null;return}if(!C){q=null;const J=Ue("strong"),Ce=Ue("div",{class:"toki-counter"},[Ue("span",{text:zn(Z)}),J]);d.append(Ce),C={row:Ce,value:J},B.set(H,C)}C.value.textContent!==fe&&((C.value.textContent||"").length!==fe.length&&(q=null),C.value.textContent=zn(fe))},say(H,Z=4){m.textContent=zn(H),m.hidden=!H,q=null,window.clearTimeout(X),H&&(X=window.setTimeout(()=>{m.hidden=!0,q=null},Z*1e3))},crosshair(H){x.hidden=!H},canvas:h},Se=()=>{var H;pe.objective("");for(const Z of[...z.keys()])pe.meter(Z,"",null);for(const Z of[...B.keys()])pe.counter(Z,"",null);pe.say(""),pe.crosshair(!1),(H=h.getContext("2d"))==null||H.clearRect(0,0,h.width,h.height)};let ce=a?"preview":"title",ie=!1,De={title:"",reason:"",results:[],newBest:!1};const pt=(H,Z)=>typeof H=="string"||typeof H=="number"?String(H).replace(/\s+/g," ").trim().slice(0,Z):"",He={renderer:S,audio:{ctx:W,out:F},hud:pe,owns:H=>hP.has(H)&&En.owns(H),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(H,Z){const fe=document.createElement("canvas");return fe.width=Math.max(1,Math.min(4096,Math.floor(H))),fe.height=Math.max(1,Math.min(4096,Math.floor(Z))),fe},end(H){if(ce!=="playing")return;ce="ended",ie=!!(H!=null&&H.won),_e.releaseAll(),oe();const Z=Math.max(0,Math.floor(ne.snapshot().score||0)),fe=(Array.isArray(H==null?void 0:H.results)?H.results:[]).slice(0,6).map(J=>({label:pt(J==null?void 0:J.label,24),value:pt(J==null?void 0:J.value,24)})).filter(J=>J.label&&J.value),C=Z>r;C&&(r=Z,s()),De={title:pt(H==null?void 0:H.title,40),reason:pt(H==null?void 0:H.reason,160),results:fe,newBest:C},En.gameOver(Z,ie),ge("ended")},store:{get:H=>i[H],set(H,Z){H.length>32||Object.keys(i).length>=16&&!(H in i)||(i[H]=typeof Z=="string"?Z.slice(0,120):Z,s())}}};if(a){const H=(o.get("preview")||"").split(",").filter(Boolean);En.setOwnedForPreview(H),p.hidden=!0;const Z=new Qm;Z.background=new me(1645345),Z.add(new w1(14673663,2105898,1.1));const fe=new Dp(16777215,2.4);fe.position.set(3,5,4),fe.castShadow=!0,Z.add(fe);const C=new Dp(10467327,1.2);C.position.set(-4,2,-3),Z.add(C);const J=new it(new Mh(1.6,48),new ht({color:2369070,roughness:.9}));J.rotation.x=-Math.PI/2,J.receiveShadow=!0,Z.add(J);const Ce=n.preview?n.preview(He,H):new _n,xe=new xs().setFromObject(Ce),ot=xe.getSize(new P),bt=xe.getCenter(new P),Ct=1.5/Math.max(ot.x,ot.y,ot.z,.001),Ft=new _n;Ce.position.sub(bt),Ft.add(Ce),Ft.scale.setScalar(Ct),Ft.position.y=ot.y*Ct/2+.02,Z.add(Ft);const fn=new oi(38,1,.1,50);fn.position.set(2.1,1.5,2.6),fn.lookAt(0,.7,0);const Mn=()=>{const Yt=e.clientWidth||1,Zt=e.clientHeight||1;S.setSize(Yt,Zt,!1),fn.aspect=Yt/Zt,fn.updateProjectionMatrix()};new ResizeObserver(Mn).observe(e),Mn();let mi=0;const gi=Yt=>{l||(Ft.rotation.y=Yt*6e-4),S.info.reset(),S.render(Z,fn),mi+=1,En.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:mi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Ju,audioPeak:0,camera:[fn.position.x,fn.position.y,fn.position.z],yaw:0,pitch:0,device:"keyboard"}),mi===3&&En.ready(),window.requestAnimationFrame(gi)};window.requestAnimationFrame(gi);return}const Ve=oP.filter(H=>typeof n.actions[H]=="string"),_e=new uP({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ce==="playing"?Ke():ce==="paused"&&ke==="pause"&&je()},onTouch:()=>{Ze=!0,ye()},onStick:H=>{_.hidden=!H,H&&(_.style.left=`${H.x}px`,_.style.top=`${H.y}px`,_.firstElementChild.style.transform=`translate(${H.dx}px, ${H.dy}px)`)}});for(const H of Ve){const Z=Ue("button",{type:"button",class:`toki-touch toki-touch-${H}`,text:zn(n.actions[H])}),fe=C=>J=>{J.preventDefault(),_e.setTouchAction(H,C)};Z.addEventListener("pointerdown",fe(!0));for(const C of["pointerup","pointercancel","pointerleave"])Z.addEventListener(C,fe(!1));y.append(Z)}let j=!1;const ue=()=>{var H;if(_e.device==="keyboard")try{const Z=u.requestPointerLock();(H=Z==null?void 0:Z.catch)==null||H.call(Z,()=>{})}catch{}},oe=()=>{document.pointerLockElement&&document.exitPointerLock(),j=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?j=!0:j&&ce==="playing"&&(j=!1,Ke())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ce==="playing"&&Ke()}),u.addEventListener("pointerdown",H=>{window.focus(),ce==="playing"&&H.pointerType==="mouse"&&ue()});const ne=n.setup(He),ve={};for(const H of n.options||[])ve[H.id]=((Te=H.choices[0])==null?void 0:Te.id)??"";let qe=0,Pe=0;const We=()=>{Se(),_e.releaseAll(),ne.start({...ve}),qe=0,Pe=0,U=0,ce="playing",ge(null),W.resume(),En.gameplayStart(),ue(),N=!1,b=0},Ke=()=>{ce==="playing"&&(ce="paused",_e.releaseAll(),oe(),W.suspend(),ge("pause"))},je=()=>{ce==="paused"&&(ce="playing",ge(null),W.resume(),ue())},I=()=>{Se(),ce="title",W.resume(),ge("title")};En.onPause(()=>Ke()),En.onContinue(()=>{ce!=="ended"||ie||!M_||!ne.resume||(_e.releaseAll(),ne.resume(),ce="playing",ge(null),W.resume())}),window.addEventListener("keydown",H=>{H.code!=="Enter"||H.repeat||ke!=="title"&&ke!=="ended"&&ke!=="pause"||(H.preventDefault(),ke==="pause"?je():We())});const et=H=>{var Z;H&&(window.parent===window||(Z=navigator.userActivation)!=null&&Z.hasBeenActive)&&H.focus({preventScroll:!0})};let ke=null,Ze=!1;function ye(){const H=Ze&&ke===null;y.hidden===H&&(q=null,re=!0),y.hidden=!H,E.hidden=!H}let _t="title";const ze=(H,Z,fe,C=!1)=>Ue("button",{id:H,type:"button",class:C?"toki-button toki-primary":"toki-button",text:Z,onclick:fe}),Je=(H,Z,fe,C)=>Ue("div",{class:"toki-field"},[Ue("span",{class:"toki-label",text:H}),Ue("div",{class:"toki-segmented",role:"group","aria-label":H},Z.map(J=>Ue("button",{type:"button",class:"toki-segment","aria-pressed":String(fe()===J.id),text:J.label,onclick:()=>{C(J.id),ge(ke)}})))]),R=(H,Z,fe,C,J,Ce)=>{const xe=Ue("input",{type:"range",min:Z,max:fe,step:C,value:J,"aria-label":H,oninput:()=>{Ce(Number(xe.value)),s()}});return Ue("label",{class:"toki-field"},[Ue("span",{class:"toki-label",text:H}),xe])},T=(H,Z,fe)=>{const C=Ue("input",{type:"checkbox","aria-label":H,oninput:()=>{fe(C.checked),s()}});return C.checked=Z,Ue("label",{class:"toki-field toki-toggle"},[Ue("span",{class:"toki-label",text:H}),C])},$=()=>M0.length>0&&En.hasStore()?ze("toki-store","Store",()=>En.openStore()):null;function ge(H){if(ke=H,ye(),w.hidden=H===null,w.dataset.screen=H??"",p.hidden=ce!=="playing"&&ce!=="paused",q=null,H===null){w.replaceChildren(),et(u);return}let Z;if(H==="title")Z=Ue("div",{class:"toki-panel toki-title"},[Ue("h1",{text:zn(n.title)}),Ue("p",{class:"toki-tagline",text:zn(n.tagline)}),Ue("p",{class:"toki-briefing",text:zn(n.briefing)}),...(n.options||[]).map(fe=>Je(zn(fe.label),fe.choices.map(C=>({id:C.id,label:zn(C.label)})),()=>ve[fe.id],C=>{ve[fe.id]=C})),Ue("div",{class:"toki-row"},[ze("toki-play","Play",We,!0),$(),ze("toki-settings","Settings",()=>{_t="title",ge("settings")}),ze("toki-controls","Controls",()=>{_t="title",ge("controls")})])]);else if(H==="pause")Z=Ue("div",{class:"toki-panel"},[Ue("h2",{text:"Paused"}),Ue("div",{class:"toki-column"},[ze("toki-resume","Resume",je,!0),$(),ze("toki-settings","Settings",()=>{_t="pause",ge("settings")}),ze("toki-controls","Controls",()=>{_t="pause",ge("controls")}),ze("toki-restart","Restart",We),ze("toki-title","Quit to title",I)])]);else if(H==="ended"){const fe=Math.max(0,Math.floor(ne.snapshot().score||0)),C=J=>J.toLocaleString("en-US");Z=Ue("div",{class:`toki-panel toki-ended ${ie?"toki-won":"toki-lost"}`},[Ue("p",{class:"toki-tagline",text:ie?"Run complete":"Run over"}),Ue("h2",{text:zn(De.title)||(ie?"You made it":"Not this time")}),De.reason?Ue("p",{class:"toki-briefing",text:zn(De.reason)}):null,Ue("div",{class:"toki-scoreline"},[Ue("div",{class:"toki-score"},[Ue("span",{class:"toki-label",text:"Score"}),Ue("strong",{text:C(fe)})]),Ue("div",{class:"toki-score toki-best"},[Ue("span",{class:"toki-label",text:De.newBest?"New best":"Best"}),Ue("strong",{text:C(Math.max(r,fe))})])]),De.results.length?Ue("dl",{class:"toki-results"},De.results.flatMap(J=>[Ue("dt",{text:zn(J.label)}),Ue("dd",{text:zn(J.value)})])):null,Ue("div",{class:"toki-row"},[ze("toki-again","Play again",We,!0),!ie&&M_&&ne.resume&&En.hasContinue()?ze("toki-continue","Continue",()=>En.offerContinue()):null,$(),ze("toki-title","Title",I)])])}else if(H==="settings")Z=Ue("div",{class:"toki-panel"},[Ue("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,fe=>{t.volume=fe,F.gain.value=fe}),R("Look sensitivity",.2,3,.1,t.sensitivity,fe=>{t.sensitivity=fe}),T("Invert look up and down",t.invertY,fe=>{t.invertY=fe}),Je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,fe=>{t.quality=fe,S.shadowMap.enabled=fe!=="low",L=1,N=!1,b=0,D(),s()}),T("Reduce motion",t.reducedMotion,fe=>{t.reducedMotion=fe}),Ue("div",{class:"toki-row"},[ze("toki-back","Back",()=>ge(_t),!0)])]);else{const fe=[["Move",__[0][1],"Left stick"],["Look",__[1][1],"Right stick"],...Ve.map(C=>[n.actions[C],x_[C].keyboard,x_[C].controller]),["Pause","Esc or P","Start"]];Z=Ue("div",{class:"toki-panel"},[Ue("h2",{text:"Controls"}),Ue("table",{class:"toki-table"},[Ue("thead",{},[Ue("tr",{},[Ue("th",{text:""}),Ue("th",{text:"Keyboard and mouse"}),Ue("th",{text:"Controller"})])]),Ue("tbody",{},fe.map(([C,J,Ce])=>Ue("tr",{},[Ue("th",{text:C}),Ue("td",{text:J}),Ue("td",{text:Ce})])))]),Ue("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ue("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ue("div",{class:"toki-row"},[ze("toki-back","Back",()=>ge(_t),!0)])])}w.replaceChildren(Z),w.scrollTop=0,et(Z.querySelector(".toki-primary"))}const he=()=>{var fe;const H=e.clientWidth||1,Z=e.clientHeight||1;D(),S.setSize(H,Z,!1),ne.camera.aspect=H/Z,ne.camera.updateProjectionMatrix(),h.width=H,h.height=Z,q=null,re=!0,(fe=ne.resize)==null||fe.call(ne,H,Z)};new ResizeObserver(he).observe(e),he();const we=new P,Re=new P;let se=Ju;const le=()=>{const H=ne.scene,Z={...Ju,environment:H.environment!==null,fog:H.fog!==null,post:typeof ne.render=="function"};return H.traverseVisible(fe=>{if(fe instanceof Th){Z.lights+=1,fe.castShadow&&(Z.shadowLights+=1);return}if(!(fe instanceof it))return;Z.meshes+=1,fe.castShadow&&(Z.casters+=1);const C=Array.isArray(fe.material)?fe.material[0]:fe.material;C&&(C instanceof ht?(Z.lit+=1,(C.map||C.bumpMap||C.normalMap||C.roughnessMap)&&(Z.textured+=1),(C.bumpMap||C.normalMap)&&(Z.relief+=1),(Z.environment||C.envMap)&&(Z.reflecting+=1)):C instanceof fT||C instanceof hT||C instanceof Sv?(Z.lit+=1,(C.map||C.bumpMap||C.normalMap)&&(Z.textured+=1),(C.bumpMap||C.normalMap)&&(Z.relief+=1),!(C instanceof Sv)&&C.envMap&&(Z.reflecting+=1)):C instanceof ra?Z.unlit+=1:Z.custom+=1)}),Z},Ee=[];let k=performance.now(),ae=0,te=0;const be=H=>{var bt;const Z=(H-k)/1e3;k=H;const fe=Math.min(Math.max(Z,0),1/20);if(te+=1,re){re=!1;const Ct=pe.layout();for(const Ft of Me)Ft(Ct)}ce==="playing"?(_e.beginFrame(fe),ne.update(fe,_e),qe+=1,Pe+=fe):(ce==="title"||ce==="ended")&&((bt=ne.idle)==null||bt.call(ne,fe)),S.info.reset(),ne.render?ne.render(S):S.render(ne.scene,ne.camera);const C=Z>.25;ce!=="paused"&&!C&&(Ee.push(Z),Ee.length>90&&Ee.shift());const J=Ee.reduce((Ct,Ft)=>Ct+Ft,0)/Math.max(1,Ee.length),Ce=J>0?1/J:0;if(te%6===0&&W.state==="running"){G.getFloatTimeDomainData(O);let Ct=0;for(let Ft=0;Ft<O.length;Ft+=1)Ct+=O[Ft]*O[Ft];U=Math.max(U,Math.sqrt(Ct/O.length))}if(C)ae=0;else if(ce!=="paused"&&Ee.length>=45&&!N){if(b>0)Ce<b*1.1&&(N=!0,L=1,D(),Ee.length=0),b=0,ae=0;else if(ae=Ce<50?ae+Z:0,ae>1.5&&L>.5){const Ct=L===1;Ct&&(b=Ce),L=Math.max(.5,L*(Ct?.7:.85)),D(),ae=0,Ee.length=0}}(te===2||te%60===0)&&(se=le());const xe=ne.snapshot();ne.camera.getWorldPosition(Re),ne.camera.getWorldDirection(we);const ot={phase:ce,score:Math.max(0,Math.floor(xe.score||0)),progress:Math.min(1,Math.max(0,xe.progress||0)),health:Math.min(1,Math.max(0,xe.health??1)),stats:xe.stats||{},tick:qe,runSeconds:Pe,fps:Ce,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:se,audioPeak:U,camera:[Re.x,Re.y,Re.z],yaw:Math.atan2(we.x,we.z),pitch:Math.asin(Math.max(-1,Math.min(1,we.y))),device:_e.device};En.report(ot),te===2&&En.ready(),window.requestAnimationFrame(be)};ge("title"),window.requestAnimationFrame(be)}function mP(){const n=$a.useRef(null),e=$a.useRef(!1);return $a.useEffect(()=>{e.current||!n.current||(e.current=!0,pP(sP,n.current))},[]),N_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Oy(document.getElementById("root")).render(N_.jsx(mP,{}));
