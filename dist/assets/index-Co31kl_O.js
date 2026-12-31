(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var qv={exports:{}},Dc={},$v={exports:{}},ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vl=Symbol.for("react.element"),mM=Symbol.for("react.portal"),gM=Symbol.for("react.fragment"),vM=Symbol.for("react.strict_mode"),_M=Symbol.for("react.profiler"),xM=Symbol.for("react.provider"),yM=Symbol.for("react.context"),MM=Symbol.for("react.forward_ref"),SM=Symbol.for("react.suspense"),wM=Symbol.for("react.memo"),EM=Symbol.for("react.lazy"),i0=Symbol.iterator;function TM(n){return n===null||typeof n!="object"?null:(n=i0&&n[i0]||n["@@iterator"],typeof n=="function"?n:null)}var Kv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Zv=Object.assign,Jv={};function Vo(n,e,t){this.props=n,this.context=e,this.refs=Jv,this.updater=t||Kv}Vo.prototype.isReactComponent={};Vo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Vo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Qv(){}Qv.prototype=Vo.prototype;function pp(n,e,t){this.props=n,this.context=e,this.refs=Jv,this.updater=t||Kv}var mp=pp.prototype=new Qv;mp.constructor=pp;Zv(mp,Vo.prototype);mp.isPureReactComponent=!0;var r0=Array.isArray,jv=Object.prototype.hasOwnProperty,gp={current:null},e_={key:!0,ref:!0,__self:!0,__source:!0};function t_(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)jv.call(e,i)&&!e_.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:vl,type:n,key:s,ref:o,props:r,_owner:gp.current}}function AM(n,e){return{$$typeof:vl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function vp(n){return typeof n=="object"&&n!==null&&n.$$typeof===vl}function bM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var s0=/\/+/g;function ah(n,e){return typeof n=="object"&&n!==null&&n.key!=null?bM(""+n.key):e.toString(36)}function Eu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case vl:case mM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+ah(o,0):i,r0(r)?(t="",n!=null&&(t=n.replace(s0,"$&/")+"/"),Eu(r,e,t,"",function(u){return u})):r!=null&&(vp(r)&&(r=AM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(s0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",r0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+ah(s,a);o+=Eu(s,e,t,l,r)}else if(l=TM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+ah(s,a++),o+=Eu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function El(n,e,t){if(n==null)return n;var i=[],r=0;return Eu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function CM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Fn={current:null},Tu={transition:null},RM={ReactCurrentDispatcher:Fn,ReactCurrentBatchConfig:Tu,ReactCurrentOwner:gp};function n_(){throw Error("act(...) is not supported in production builds of React.")}ct.Children={map:El,forEach:function(n,e,t){El(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return El(n,function(){e++}),e},toArray:function(n){return El(n,function(e){return e})||[]},only:function(n){if(!vp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ct.Component=Vo;ct.Fragment=gM;ct.Profiler=_M;ct.PureComponent=pp;ct.StrictMode=vM;ct.Suspense=SM;ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=RM;ct.act=n_;ct.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Zv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=gp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)jv.call(e,l)&&!e_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:vl,type:n.type,key:r,ref:s,props:i,_owner:o}};ct.createContext=function(n){return n={$$typeof:yM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:xM,_context:n},n.Consumer=n};ct.createElement=t_;ct.createFactory=function(n){var e=t_.bind(null,n);return e.type=n,e};ct.createRef=function(){return{current:null}};ct.forwardRef=function(n){return{$$typeof:MM,render:n}};ct.isValidElement=vp;ct.lazy=function(n){return{$$typeof:EM,_payload:{_status:-1,_result:n},_init:CM}};ct.memo=function(n,e){return{$$typeof:wM,type:n,compare:e===void 0?null:e}};ct.startTransition=function(n){var e=Tu.transition;Tu.transition={};try{n()}finally{Tu.transition=e}};ct.unstable_act=n_;ct.useCallback=function(n,e){return Fn.current.useCallback(n,e)};ct.useContext=function(n){return Fn.current.useContext(n)};ct.useDebugValue=function(){};ct.useDeferredValue=function(n){return Fn.current.useDeferredValue(n)};ct.useEffect=function(n,e){return Fn.current.useEffect(n,e)};ct.useId=function(){return Fn.current.useId()};ct.useImperativeHandle=function(n,e,t){return Fn.current.useImperativeHandle(n,e,t)};ct.useInsertionEffect=function(n,e){return Fn.current.useInsertionEffect(n,e)};ct.useLayoutEffect=function(n,e){return Fn.current.useLayoutEffect(n,e)};ct.useMemo=function(n,e){return Fn.current.useMemo(n,e)};ct.useReducer=function(n,e,t){return Fn.current.useReducer(n,e,t)};ct.useRef=function(n){return Fn.current.useRef(n)};ct.useState=function(n){return Fn.current.useState(n)};ct.useSyncExternalStore=function(n,e,t){return Fn.current.useSyncExternalStore(n,e,t)};ct.useTransition=function(){return Fn.current.useTransition()};ct.version="18.3.1";$v.exports=ct;var Aa=$v.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var PM=Aa,LM=Symbol.for("react.element"),NM=Symbol.for("react.fragment"),IM=Object.prototype.hasOwnProperty,DM=PM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,UM={key:!0,ref:!0,__self:!0,__source:!0};function i_(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)IM.call(e,i)&&!UM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:LM,type:n,key:s,ref:o,props:r,_owner:DM.current}}Dc.Fragment=NM;Dc.jsx=i_;Dc.jsxs=i_;qv.exports=Dc;var r_=qv.exports;const Au={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},FM="arcade-sdk",OM="arcade-host",s_=2,Mf=/^[a-z][a-z0-9-]{1,23}$/,o_=4096;let bu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Au,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},o0=!1,Sf=new Set,wf="",Ef=null,ba=!1,Tf=null,va=!1,Cu="",_a=null;function hs(n){window.parent!==window&&window.parent.postMessage({ns:FM,v:s_,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==OM||e.v!==s_||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Sf=new Set(e.owned.filter(t=>typeof t=="string"&&Mf.test(t))),typeof e.saved=="string"&&e.saved.length<=o_&&(wf=e.saved),va=e.store===!0,Cu=typeof e.coin=="string"&&Mf.test(e.coin)?e.coin:"",_a==null||_a(),_a=null):e.type==="continue"&&ba&&Ef?(ba=!1,Ef()):e.type==="pause"&&Tf&&Tf())});function zM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);_a=()=>{window.clearTimeout(t),e()},hs({type:"hello"})})}const mn={ready(){o0||(o0=!0,hs({type:"ready"}))},gameplayStart(){ba=!1,hs({type:"gameplayStart"})},gameOver(n,e){ba=!e,hs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){bu=n},owns(n){return Sf.has(n)},setOwnedForPreview(n){Sf=new Set(n.filter(e=>Mf.test(e)))},onContinue(n){Ef=n},onPause(n){Tf=n},hasStore(){return va},hasContinue(){return va&&Cu!==""},openStore(){va&&hs({type:"store"})},offerContinue(){va&&Cu&&ba&&hs({type:"store",item:Cu})},loadSaved(){return wf},save(n){n.length>o_||(wf=n,hs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...bu,stats:{...bu.stats},camera:[...bu.camera]}),writable:!1,configurable:!1});var a_={exports:{}},ii={},l_={exports:{}},u_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(H,k){var V=H.length;H.push(k);e:for(;0<V;){var q=V-1>>>1,ae=H[q];if(0<r(ae,k))H[q]=k,H[V]=ae,V=q;else break e}}function t(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var k=H[0],V=H.pop();if(V!==k){H[0]=V;e:for(var q=0,ae=H.length,Ue=ae>>>1;q<Ue;){var Q=2*(q+1)-1,de=H[Q],Ce=Q+1,xe=H[Ce];if(0>r(de,V))Ce<ae&&0>r(xe,de)?(H[q]=xe,H[Ce]=V,q=Ce):(H[q]=de,H[Q]=V,q=Q);else if(Ce<ae&&0>r(xe,V))H[q]=xe,H[Ce]=V,q=Ce;else break e}}return k}function r(H,k){var V=H.sortIndex-k.sortIndex;return V!==0?V:H.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,p=!1,g=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(H){for(var k=t(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=H)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=t(u)}}function M(H){if(y=!1,_(H),!g)if(t(l)!==null)g=!0,X(w);else{var k=t(u);k!==null&&B(M,k.startTime-H)}}function w(H,k){g=!1,y&&(y=!1,d(S),S=-1),p=!0;var V=f;try{for(_(k),h=t(l);h!==null&&(!(h.expirationTime>k)||H&&!N());){var q=h.callback;if(typeof q=="function"){h.callback=null,f=h.priorityLevel;var ae=q(h.expirationTime<=k);k=n.unstable_now(),typeof ae=="function"?h.callback=ae:h===t(l)&&i(l),_(k)}else i(l);h=t(l)}if(h!==null)var Ue=!0;else{var Q=t(u);Q!==null&&B(M,Q.startTime-k),Ue=!1}return Ue}finally{h=null,f=V,p=!1}}var E=!1,x=null,S=-1,L=5,b=-1;function N(){return!(n.unstable_now()-b<L)}function U(){if(x!==null){var H=n.unstable_now();b=H;var k=!0;try{k=x(!0,H)}finally{k?D():(E=!1,x=null)}}else E=!1}var D;if(typeof m=="function")D=function(){m(U)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,O=P.port2;P.port1.onmessage=U,D=function(){O.postMessage(null)}}else D=function(){v(U,0)};function X(H){x=H,E||(E=!0,D())}function B(H,k){S=v(function(){H(n.unstable_now())},k)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(H){H.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,X(w))},n.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<H?Math.floor(1e3/H):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(H){switch(f){case 1:case 2:case 3:var k=3;break;default:k=f}var V=f;f=k;try{return H()}finally{f=V}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(H,k){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var V=f;f=H;try{return k()}finally{f=V}},n.unstable_scheduleCallback=function(H,k,V){var q=n.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?q+V:q):V=q,H){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=V+ae,H={id:c++,callback:k,priorityLevel:H,startTime:V,expirationTime:ae,sortIndex:-1},V>q?(H.sortIndex=V,e(u,H),t(l)===null&&H===t(u)&&(y?(d(S),S=-1):y=!0,B(M,V-q))):(H.sortIndex=ae,e(l,H),g||p||(g=!0,X(w))),H},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(H){var k=f;return function(){var V=f;f=k;try{return H.apply(this,arguments)}finally{f=V}}}})(u_);l_.exports=u_;var BM=l_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kM=Aa,ni=BM;function _e(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var c_=new Set,Ga={};function Ns(n,e){bo(n,e),bo(n+"Capture",e)}function bo(n,e){for(Ga[n]=e,n=0;n<e.length;n++)c_.add(e[n])}var gr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Af=Object.prototype.hasOwnProperty,HM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,a0={},l0={};function GM(n){return Af.call(l0,n)?!0:Af.call(a0,n)?!1:HM.test(n)?l0[n]=!0:(a0[n]=!0,!1)}function VM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function WM(n,e,t,i){if(e===null||typeof e>"u"||VM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function On(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){fn[n]=new On(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];fn[e]=new On(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){fn[n]=new On(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){fn[n]=new On(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){fn[n]=new On(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){fn[n]=new On(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){fn[n]=new On(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){fn[n]=new On(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){fn[n]=new On(n,5,!1,n.toLowerCase(),null,!1,!1)});var _p=/[\-:]([a-z])/g;function xp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(_p,xp);fn[e]=new On(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(_p,xp);fn[e]=new On(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(_p,xp);fn[e]=new On(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){fn[n]=new On(n,1,!1,n.toLowerCase(),null,!1,!1)});fn.xlinkHref=new On("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){fn[n]=new On(n,1,!1,n.toLowerCase(),null,!0,!0)});function yp(n,e,t,i){var r=fn.hasOwnProperty(e)?fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(WM(e,t,r,i)&&(t=null),i||r===null?GM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Mr=kM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Tl=Symbol.for("react.element"),oo=Symbol.for("react.portal"),ao=Symbol.for("react.fragment"),Mp=Symbol.for("react.strict_mode"),bf=Symbol.for("react.profiler"),h_=Symbol.for("react.provider"),f_=Symbol.for("react.context"),Sp=Symbol.for("react.forward_ref"),Cf=Symbol.for("react.suspense"),Rf=Symbol.for("react.suspense_list"),wp=Symbol.for("react.memo"),Lr=Symbol.for("react.lazy"),d_=Symbol.for("react.offscreen"),u0=Symbol.iterator;function Jo(n){return n===null||typeof n!="object"?null:(n=u0&&n[u0]||n["@@iterator"],typeof n=="function"?n:null)}var kt=Object.assign,lh;function xa(n){if(lh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);lh=e&&e[1]||""}return`
`+lh+n}var uh=!1;function ch(n,e){if(!n||uh)return"";uh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{uh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?xa(n):""}function XM(n){switch(n.tag){case 5:return xa(n.type);case 16:return xa("Lazy");case 13:return xa("Suspense");case 19:return xa("SuspenseList");case 0:case 2:case 15:return n=ch(n.type,!1),n;case 11:return n=ch(n.type.render,!1),n;case 1:return n=ch(n.type,!0),n;default:return""}}function Pf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ao:return"Fragment";case oo:return"Portal";case bf:return"Profiler";case Mp:return"StrictMode";case Cf:return"Suspense";case Rf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case f_:return(n.displayName||"Context")+".Consumer";case h_:return(n._context.displayName||"Context")+".Provider";case Sp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case wp:return e=n.displayName||null,e!==null?e:Pf(n.type)||"Memo";case Lr:e=n._payload,n=n._init;try{return Pf(n(e))}catch{}}return null}function YM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pf(e);case 8:return e===Mp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Zr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function p_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function qM(n){var e=p_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Al(n){n._valueTracker||(n._valueTracker=qM(n))}function m_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=p_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function qu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Lf(n,e){var t=e.checked;return kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function c0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Zr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function g_(n,e){e=e.checked,e!=null&&yp(n,"checked",e,!1)}function Nf(n,e){g_(n,e);var t=Zr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?If(n,e.type,t):e.hasOwnProperty("defaultValue")&&If(n,e.type,Zr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function h0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function If(n,e,t){(e!=="number"||qu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ya=Array.isArray;function yo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Zr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Df(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return kt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function f0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(_e(92));if(ya(t)){if(1<t.length)throw Error(_e(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Zr(t)}}function v_(n,e){var t=Zr(e.value),i=Zr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function d0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function __(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Uf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?__(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var bl,x_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(bl=bl||document.createElement("div"),bl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=bl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Va(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ca={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$M=["Webkit","ms","Moz","O"];Object.keys(Ca).forEach(function(n){$M.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ca[e]=Ca[n]})});function y_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ca.hasOwnProperty(n)&&Ca[n]?(""+e).trim():e+"px"}function M_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=y_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var KM=kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ff(n,e){if(e){if(KM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function Of(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var zf=null;function Ep(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Bf=null,Mo=null,So=null;function p0(n){if(n=yl(n)){if(typeof Bf!="function")throw Error(_e(280));var e=n.stateNode;e&&(e=Bc(e),Bf(n.stateNode,n.type,e))}}function S_(n){Mo?So?So.push(n):So=[n]:Mo=n}function w_(){if(Mo){var n=Mo,e=So;if(So=Mo=null,p0(n),e)for(n=0;n<e.length;n++)p0(e[n])}}function E_(n,e){return n(e)}function T_(){}var hh=!1;function A_(n,e,t){if(hh)return n(e,t);hh=!0;try{return E_(n,e,t)}finally{hh=!1,(Mo!==null||So!==null)&&(T_(),w_())}}function Wa(n,e){var t=n.stateNode;if(t===null)return null;var i=Bc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(_e(231,e,typeof t));return t}var kf=!1;if(gr)try{var Qo={};Object.defineProperty(Qo,"passive",{get:function(){kf=!0}}),window.addEventListener("test",Qo,Qo),window.removeEventListener("test",Qo,Qo)}catch{kf=!1}function ZM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Ra=!1,$u=null,Ku=!1,Hf=null,JM={onError:function(n){Ra=!0,$u=n}};function QM(n,e,t,i,r,s,o,a,l){Ra=!1,$u=null,ZM.apply(JM,arguments)}function jM(n,e,t,i,r,s,o,a,l){if(QM.apply(this,arguments),Ra){if(Ra){var u=$u;Ra=!1,$u=null}else throw Error(_e(198));Ku||(Ku=!0,Hf=u)}}function Is(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function b_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function m0(n){if(Is(n)!==n)throw Error(_e(188))}function eS(n){var e=n.alternate;if(!e){if(e=Is(n),e===null)throw Error(_e(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return m0(r),n;if(s===i)return m0(r),e;s=s.sibling}throw Error(_e(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(_e(189))}}if(t.alternate!==i)throw Error(_e(190))}if(t.tag!==3)throw Error(_e(188));return t.stateNode.current===t?n:e}function C_(n){return n=eS(n),n!==null?R_(n):null}function R_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=R_(n);if(e!==null)return e;n=n.sibling}return null}var P_=ni.unstable_scheduleCallback,g0=ni.unstable_cancelCallback,tS=ni.unstable_shouldYield,nS=ni.unstable_requestPaint,Gt=ni.unstable_now,iS=ni.unstable_getCurrentPriorityLevel,Tp=ni.unstable_ImmediatePriority,L_=ni.unstable_UserBlockingPriority,Zu=ni.unstable_NormalPriority,rS=ni.unstable_LowPriority,N_=ni.unstable_IdlePriority,Uc=null,$i=null;function sS(n){if($i&&typeof $i.onCommitFiberRoot=="function")try{$i.onCommitFiberRoot(Uc,n,void 0,(n.current.flags&128)===128)}catch{}}var Li=Math.clz32?Math.clz32:lS,oS=Math.log,aS=Math.LN2;function lS(n){return n>>>=0,n===0?32:31-(oS(n)/aS|0)|0}var Cl=64,Rl=4194304;function Ma(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ju(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Ma(a):(s&=o,s!==0&&(i=Ma(s)))}else o=t&~r,o!==0?i=Ma(o):s!==0&&(i=Ma(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Li(e),r=1<<t,i|=n[t],e&=~r;return i}function uS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Li(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=uS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Gf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function I_(){var n=Cl;return Cl<<=1,!(Cl&4194240)&&(Cl=64),n}function fh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function _l(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Li(e),n[e]=t}function hS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Li(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Ap(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Li(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Et=0;function D_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var U_,bp,F_,O_,z_,Vf=!1,Pl=[],Gr=null,Vr=null,Wr=null,Xa=new Map,Ya=new Map,Dr=[],fS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function v0(n,e){switch(n){case"focusin":case"focusout":Gr=null;break;case"dragenter":case"dragleave":Vr=null;break;case"mouseover":case"mouseout":Wr=null;break;case"pointerover":case"pointerout":Xa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ya.delete(e.pointerId)}}function jo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=yl(e),e!==null&&bp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function dS(n,e,t,i,r){switch(e){case"focusin":return Gr=jo(Gr,n,e,t,i,r),!0;case"dragenter":return Vr=jo(Vr,n,e,t,i,r),!0;case"mouseover":return Wr=jo(Wr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Xa.set(s,jo(Xa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ya.set(s,jo(Ya.get(s)||null,n,e,t,i,r)),!0}return!1}function B_(n){var e=gs(n.target);if(e!==null){var t=Is(e);if(t!==null){if(e=t.tag,e===13){if(e=b_(t),e!==null){n.blockedOn=e,z_(n.priority,function(){F_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ru(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Wf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);zf=i,t.target.dispatchEvent(i),zf=null}else return e=yl(t),e!==null&&bp(e),n.blockedOn=t,!1;e.shift()}return!0}function _0(n,e,t){Ru(n)&&t.delete(e)}function pS(){Vf=!1,Gr!==null&&Ru(Gr)&&(Gr=null),Vr!==null&&Ru(Vr)&&(Vr=null),Wr!==null&&Ru(Wr)&&(Wr=null),Xa.forEach(_0),Ya.forEach(_0)}function ea(n,e){n.blockedOn===e&&(n.blockedOn=null,Vf||(Vf=!0,ni.unstable_scheduleCallback(ni.unstable_NormalPriority,pS)))}function qa(n){function e(r){return ea(r,n)}if(0<Pl.length){ea(Pl[0],n);for(var t=1;t<Pl.length;t++){var i=Pl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Gr!==null&&ea(Gr,n),Vr!==null&&ea(Vr,n),Wr!==null&&ea(Wr,n),Xa.forEach(e),Ya.forEach(e),t=0;t<Dr.length;t++)i=Dr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Dr.length&&(t=Dr[0],t.blockedOn===null);)B_(t),t.blockedOn===null&&Dr.shift()}var wo=Mr.ReactCurrentBatchConfig,Qu=!0;function mS(n,e,t,i){var r=Et,s=wo.transition;wo.transition=null;try{Et=1,Cp(n,e,t,i)}finally{Et=r,wo.transition=s}}function gS(n,e,t,i){var r=Et,s=wo.transition;wo.transition=null;try{Et=4,Cp(n,e,t,i)}finally{Et=r,wo.transition=s}}function Cp(n,e,t,i){if(Qu){var r=Wf(n,e,t,i);if(r===null)Sh(n,e,i,ju,t),v0(n,i);else if(dS(r,n,e,t,i))i.stopPropagation();else if(v0(n,i),e&4&&-1<fS.indexOf(n)){for(;r!==null;){var s=yl(r);if(s!==null&&U_(s),s=Wf(n,e,t,i),s===null&&Sh(n,e,i,ju,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Sh(n,e,i,null,t)}}var ju=null;function Wf(n,e,t,i){if(ju=null,n=Ep(i),n=gs(n),n!==null)if(e=Is(n),e===null)n=null;else if(t=e.tag,t===13){if(n=b_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return ju=n,null}function k_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(iS()){case Tp:return 1;case L_:return 4;case Zu:case rS:return 16;case N_:return 536870912;default:return 16}default:return 16}}var zr=null,Rp=null,Pu=null;function H_(){if(Pu)return Pu;var n,e=Rp,t=e.length,i,r="value"in zr?zr.value:zr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Pu=r.slice(n,1<i?1-i:void 0)}function Lu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ll(){return!0}function x0(){return!1}function ri(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ll:x0,this.isPropagationStopped=x0,this}return kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),e}var Wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pp=ri(Wo),xl=kt({},Wo,{view:0,detail:0}),vS=ri(xl),dh,ph,ta,Fc=kt({},xl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ta&&(ta&&n.type==="mousemove"?(dh=n.screenX-ta.screenX,ph=n.screenY-ta.screenY):ph=dh=0,ta=n),dh)},movementY:function(n){return"movementY"in n?n.movementY:ph}}),y0=ri(Fc),_S=kt({},Fc,{dataTransfer:0}),xS=ri(_S),yS=kt({},xl,{relatedTarget:0}),mh=ri(yS),MS=kt({},Wo,{animationName:0,elapsedTime:0,pseudoElement:0}),SS=ri(MS),wS=kt({},Wo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ES=ri(wS),TS=kt({},Wo,{data:0}),M0=ri(TS),AS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},CS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function RS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=CS[n])?!!e[n]:!1}function Lp(){return RS}var PS=kt({},xl,{key:function(n){if(n.key){var e=AS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Lu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?bS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lp,charCode:function(n){return n.type==="keypress"?Lu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Lu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),LS=ri(PS),NS=kt({},Fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),S0=ri(NS),IS=kt({},xl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lp}),DS=ri(IS),US=kt({},Wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),FS=ri(US),OS=kt({},Fc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),zS=ri(OS),BS=[9,13,27,32],Np=gr&&"CompositionEvent"in window,Pa=null;gr&&"documentMode"in document&&(Pa=document.documentMode);var kS=gr&&"TextEvent"in window&&!Pa,G_=gr&&(!Np||Pa&&8<Pa&&11>=Pa),w0=" ",E0=!1;function V_(n,e){switch(n){case"keyup":return BS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function W_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var lo=!1;function HS(n,e){switch(n){case"compositionend":return W_(e);case"keypress":return e.which!==32?null:(E0=!0,w0);case"textInput":return n=e.data,n===w0&&E0?null:n;default:return null}}function GS(n,e){if(lo)return n==="compositionend"||!Np&&V_(n,e)?(n=H_(),Pu=Rp=zr=null,lo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return G_&&e.locale!=="ko"?null:e.data;default:return null}}var VS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function T0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!VS[n.type]:e==="textarea"}function X_(n,e,t,i){S_(i),e=ec(e,"onChange"),0<e.length&&(t=new Pp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var La=null,$a=null;function WS(n){nx(n,0)}function Oc(n){var e=ho(n);if(m_(e))return n}function XS(n,e){if(n==="change")return e}var Y_=!1;if(gr){var gh;if(gr){var vh="oninput"in document;if(!vh){var A0=document.createElement("div");A0.setAttribute("oninput","return;"),vh=typeof A0.oninput=="function"}gh=vh}else gh=!1;Y_=gh&&(!document.documentMode||9<document.documentMode)}function b0(){La&&(La.detachEvent("onpropertychange",q_),$a=La=null)}function q_(n){if(n.propertyName==="value"&&Oc($a)){var e=[];X_(e,$a,n,Ep(n)),A_(WS,e)}}function YS(n,e,t){n==="focusin"?(b0(),La=e,$a=t,La.attachEvent("onpropertychange",q_)):n==="focusout"&&b0()}function qS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Oc($a)}function $S(n,e){if(n==="click")return Oc(e)}function KS(n,e){if(n==="input"||n==="change")return Oc(e)}function ZS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ii=typeof Object.is=="function"?Object.is:ZS;function Ka(n,e){if(Ii(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Af.call(e,r)||!Ii(n[r],e[r]))return!1}return!0}function C0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function R0(n,e){var t=C0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=C0(t)}}function $_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?$_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function K_(){for(var n=window,e=qu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=qu(n.document)}return e}function Ip(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function JS(n){var e=K_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&$_(t.ownerDocument.documentElement,t)){if(i!==null&&Ip(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=R0(t,s);var o=R0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var QS=gr&&"documentMode"in document&&11>=document.documentMode,uo=null,Xf=null,Na=null,Yf=!1;function P0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Yf||uo==null||uo!==qu(i)||(i=uo,"selectionStart"in i&&Ip(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Na&&Ka(Na,i)||(Na=i,i=ec(Xf,"onSelect"),0<i.length&&(e=new Pp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=uo)))}function Nl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var co={animationend:Nl("Animation","AnimationEnd"),animationiteration:Nl("Animation","AnimationIteration"),animationstart:Nl("Animation","AnimationStart"),transitionend:Nl("Transition","TransitionEnd")},_h={},Z_={};gr&&(Z_=document.createElement("div").style,"AnimationEvent"in window||(delete co.animationend.animation,delete co.animationiteration.animation,delete co.animationstart.animation),"TransitionEvent"in window||delete co.transitionend.transition);function zc(n){if(_h[n])return _h[n];if(!co[n])return n;var e=co[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Z_)return _h[n]=e[t];return n}var J_=zc("animationend"),Q_=zc("animationiteration"),j_=zc("animationstart"),ex=zc("transitionend"),tx=new Map,L0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function jr(n,e){tx.set(n,e),Ns(e,[n])}for(var xh=0;xh<L0.length;xh++){var yh=L0[xh],jS=yh.toLowerCase(),e1=yh[0].toUpperCase()+yh.slice(1);jr(jS,"on"+e1)}jr(J_,"onAnimationEnd");jr(Q_,"onAnimationIteration");jr(j_,"onAnimationStart");jr("dblclick","onDoubleClick");jr("focusin","onFocus");jr("focusout","onBlur");jr(ex,"onTransitionEnd");bo("onMouseEnter",["mouseout","mouseover"]);bo("onMouseLeave",["mouseout","mouseover"]);bo("onPointerEnter",["pointerout","pointerover"]);bo("onPointerLeave",["pointerout","pointerover"]);Ns("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ns("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ns("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ns("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ns("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ns("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),t1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sa));function N0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,jM(i,e,void 0,n),n.currentTarget=null}function nx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;N0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;N0(r,a,u),s=l}}}if(Ku)throw n=Hf,Ku=!1,Hf=null,n}function Pt(n,e){var t=e[Jf];t===void 0&&(t=e[Jf]=new Set);var i=n+"__bubble";t.has(i)||(ix(e,n,2,!1),t.add(i))}function Mh(n,e,t){var i=0;e&&(i|=4),ix(t,n,i,e)}var Il="_reactListening"+Math.random().toString(36).slice(2);function Za(n){if(!n[Il]){n[Il]=!0,c_.forEach(function(t){t!=="selectionchange"&&(t1.has(t)||Mh(t,!1,n),Mh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Il]||(e[Il]=!0,Mh("selectionchange",!1,e))}}function ix(n,e,t,i){switch(k_(e)){case 1:var r=mS;break;case 4:r=gS;break;default:r=Cp}t=r.bind(null,e,t,n),r=void 0,!kf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Sh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=gs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}A_(function(){var u=s,c=Ep(t),h=[];e:{var f=tx.get(n);if(f!==void 0){var p=Pp,g=n;switch(n){case"keypress":if(Lu(t)===0)break e;case"keydown":case"keyup":p=LS;break;case"focusin":g="focus",p=mh;break;case"focusout":g="blur",p=mh;break;case"beforeblur":case"afterblur":p=mh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=y0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=xS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=DS;break;case J_:case Q_:case j_:p=SS;break;case ex:p=FS;break;case"scroll":p=vS;break;case"wheel":p=zS;break;case"copy":case"cut":case"paste":p=ES;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=S0}var y=(e&4)!==0,v=!y&&n==="scroll",d=y?f!==null?f+"Capture":null:f;y=[];for(var m=u,_;m!==null;){_=m;var M=_.stateNode;if(_.tag===5&&M!==null&&(_=M,d!==null&&(M=Wa(m,d),M!=null&&y.push(Ja(m,M,_)))),v)break;m=m.return}0<y.length&&(f=new p(f,g,null,t,c),h.push({event:f,listeners:y}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==zf&&(g=t.relatedTarget||t.fromElement)&&(gs(g)||g[vr]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?gs(g):null,g!==null&&(v=Is(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(y=y0,M="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(y=S0,M="onPointerLeave",d="onPointerEnter",m="pointer"),v=p==null?f:ho(p),_=g==null?f:ho(g),f=new y(M,m+"leave",p,t,c),f.target=v,f.relatedTarget=_,M=null,gs(c)===u&&(y=new y(d,m+"enter",g,t,c),y.target=_,y.relatedTarget=v,M=y),v=M,p&&g)t:{for(y=p,d=g,m=0,_=y;_;_=Fs(_))m++;for(_=0,M=d;M;M=Fs(M))_++;for(;0<m-_;)y=Fs(y),m--;for(;0<_-m;)d=Fs(d),_--;for(;m--;){if(y===d||d!==null&&y===d.alternate)break t;y=Fs(y),d=Fs(d)}y=null}else y=null;p!==null&&I0(h,f,p,y,!1),g!==null&&v!==null&&I0(h,v,g,y,!0)}}e:{if(f=u?ho(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var w=XS;else if(T0(f))if(Y_)w=KS;else{w=qS;var E=YS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=$S);if(w&&(w=w(n,u))){X_(h,w,t,c);break e}E&&E(n,f,u),n==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&If(f,"number",f.value)}switch(E=u?ho(u):window,n){case"focusin":(T0(E)||E.contentEditable==="true")&&(uo=E,Xf=u,Na=null);break;case"focusout":Na=Xf=uo=null;break;case"mousedown":Yf=!0;break;case"contextmenu":case"mouseup":case"dragend":Yf=!1,P0(h,t,c);break;case"selectionchange":if(QS)break;case"keydown":case"keyup":P0(h,t,c)}var x;if(Np)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else lo?V_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(G_&&t.locale!=="ko"&&(lo||S!=="onCompositionStart"?S==="onCompositionEnd"&&lo&&(x=H_()):(zr=c,Rp="value"in zr?zr.value:zr.textContent,lo=!0)),E=ec(u,S),0<E.length&&(S=new M0(S,n,null,t,c),h.push({event:S,listeners:E}),x?S.data=x:(x=W_(t),x!==null&&(S.data=x)))),(x=kS?HS(n,t):GS(n,t))&&(u=ec(u,"onBeforeInput"),0<u.length&&(c=new M0("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=x))}nx(h,e)})}function Ja(n,e,t){return{instance:n,listener:e,currentTarget:t}}function ec(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Wa(n,t),s!=null&&i.unshift(Ja(n,s,r)),s=Wa(n,e),s!=null&&i.push(Ja(n,s,r))),n=n.return}return i}function Fs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function I0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Wa(t,s),l!=null&&o.unshift(Ja(t,l,a))):r||(l=Wa(t,s),l!=null&&o.push(Ja(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var n1=/\r\n?/g,i1=/\u0000|\uFFFD/g;function D0(n){return(typeof n=="string"?n:""+n).replace(n1,`
`).replace(i1,"")}function Dl(n,e,t){if(e=D0(e),D0(n)!==e&&t)throw Error(_e(425))}function tc(){}var qf=null,$f=null;function Kf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zf=typeof setTimeout=="function"?setTimeout:void 0,r1=typeof clearTimeout=="function"?clearTimeout:void 0,U0=typeof Promise=="function"?Promise:void 0,s1=typeof queueMicrotask=="function"?queueMicrotask:typeof U0<"u"?function(n){return U0.resolve(null).then(n).catch(o1)}:Zf;function o1(n){setTimeout(function(){throw n})}function wh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),qa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);qa(e)}function Xr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function F0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Xo=Math.random().toString(36).slice(2),Yi="__reactFiber$"+Xo,Qa="__reactProps$"+Xo,vr="__reactContainer$"+Xo,Jf="__reactEvents$"+Xo,a1="__reactListeners$"+Xo,l1="__reactHandles$"+Xo;function gs(n){var e=n[Yi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[vr]||t[Yi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=F0(n);n!==null;){if(t=n[Yi])return t;n=F0(n)}return e}n=t,t=n.parentNode}return null}function yl(n){return n=n[Yi]||n[vr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ho(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(_e(33))}function Bc(n){return n[Qa]||null}var Qf=[],fo=-1;function es(n){return{current:n}}function Lt(n){0>fo||(n.current=Qf[fo],Qf[fo]=null,fo--)}function Rt(n,e){fo++,Qf[fo]=n.current,n.current=e}var Jr={},Tn=es(Jr),Gn=es(!1),Ss=Jr;function Co(n,e){var t=n.type.contextTypes;if(!t)return Jr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Vn(n){return n=n.childContextTypes,n!=null}function nc(){Lt(Gn),Lt(Tn)}function O0(n,e,t){if(Tn.current!==Jr)throw Error(_e(168));Rt(Tn,e),Rt(Gn,t)}function rx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,YM(n)||"Unknown",r));return kt({},t,i)}function ic(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Jr,Ss=Tn.current,Rt(Tn,n),Rt(Gn,Gn.current),!0}function z0(n,e,t){var i=n.stateNode;if(!i)throw Error(_e(169));t?(n=rx(n,e,Ss),i.__reactInternalMemoizedMergedChildContext=n,Lt(Gn),Lt(Tn),Rt(Tn,n)):Lt(Gn),Rt(Gn,t)}var lr=null,kc=!1,Eh=!1;function sx(n){lr===null?lr=[n]:lr.push(n)}function u1(n){kc=!0,sx(n)}function ts(){if(!Eh&&lr!==null){Eh=!0;var n=0,e=Et;try{var t=lr;for(Et=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}lr=null,kc=!1}catch(r){throw lr!==null&&(lr=lr.slice(n+1)),P_(Tp,ts),r}finally{Et=e,Eh=!1}}return null}var po=[],mo=0,rc=null,sc=0,ai=[],li=0,ws=null,ur=1,cr="";function fs(n,e){po[mo++]=sc,po[mo++]=rc,rc=n,sc=e}function ox(n,e,t){ai[li++]=ur,ai[li++]=cr,ai[li++]=ws,ws=n;var i=ur;n=cr;var r=32-Li(i)-1;i&=~(1<<r),t+=1;var s=32-Li(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ur=1<<32-Li(e)+r|t<<r|i,cr=s+n}else ur=1<<s|t<<r|i,cr=n}function Dp(n){n.return!==null&&(fs(n,1),ox(n,1,0))}function Up(n){for(;n===rc;)rc=po[--mo],po[mo]=null,sc=po[--mo],po[mo]=null;for(;n===ws;)ws=ai[--li],ai[li]=null,cr=ai[--li],ai[li]=null,ur=ai[--li],ai[li]=null}var ti=null,ei=null,It=!1,bi=null;function ax(n,e){var t=hi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function B0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ti=n,ei=Xr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ti=n,ei=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ws!==null?{id:ur,overflow:cr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=hi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ti=n,ei=null,!0):!1;default:return!1}}function jf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ed(n){if(It){var e=ei;if(e){var t=e;if(!B0(n,e)){if(jf(n))throw Error(_e(418));e=Xr(t.nextSibling);var i=ti;e&&B0(n,e)?ax(i,t):(n.flags=n.flags&-4097|2,It=!1,ti=n)}}else{if(jf(n))throw Error(_e(418));n.flags=n.flags&-4097|2,It=!1,ti=n}}}function k0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ti=n}function Ul(n){if(n!==ti)return!1;if(!It)return k0(n),It=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Kf(n.type,n.memoizedProps)),e&&(e=ei)){if(jf(n))throw lx(),Error(_e(418));for(;e;)ax(n,e),e=Xr(e.nextSibling)}if(k0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(_e(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ei=Xr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ei=null}}else ei=ti?Xr(n.stateNode.nextSibling):null;return!0}function lx(){for(var n=ei;n;)n=Xr(n.nextSibling)}function Ro(){ei=ti=null,It=!1}function Fp(n){bi===null?bi=[n]:bi.push(n)}var c1=Mr.ReactCurrentBatchConfig;function na(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(_e(309));var i=t.stateNode}if(!i)throw Error(_e(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(_e(284));if(!t._owner)throw Error(_e(290,n))}return n}function Fl(n,e){throw n=Object.prototype.toString.call(e),Error(_e(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function H0(n){var e=n._init;return e(n._payload)}function ux(n){function e(d,m){if(n){var _=d.deletions;_===null?(d.deletions=[m],d.flags|=16):_.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=Kr(d,m),d.index=0,d.sibling=null,d}function s(d,m,_){return d.index=_,n?(_=d.alternate,_!==null?(_=_.index,_<m?(d.flags|=2,m):_):(d.flags|=2,m)):(d.flags|=1048576,m)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,m,_,M){return m===null||m.tag!==6?(m=Lh(_,d.mode,M),m.return=d,m):(m=r(m,_),m.return=d,m)}function l(d,m,_,M){var w=_.type;return w===ao?c(d,m,_.props.children,M,_.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Lr&&H0(w)===m.type)?(M=r(m,_.props),M.ref=na(d,m,_),M.return=d,M):(M=zu(_.type,_.key,_.props,null,d.mode,M),M.ref=na(d,m,_),M.return=d,M)}function u(d,m,_,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=Nh(_,d.mode,M),m.return=d,m):(m=r(m,_.children||[]),m.return=d,m)}function c(d,m,_,M,w){return m===null||m.tag!==7?(m=ys(_,d.mode,M,w),m.return=d,m):(m=r(m,_),m.return=d,m)}function h(d,m,_){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Lh(""+m,d.mode,_),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Tl:return _=zu(m.type,m.key,m.props,null,d.mode,_),_.ref=na(d,null,m),_.return=d,_;case oo:return m=Nh(m,d.mode,_),m.return=d,m;case Lr:var M=m._init;return h(d,M(m._payload),_)}if(ya(m)||Jo(m))return m=ys(m,d.mode,_,null),m.return=d,m;Fl(d,m)}return null}function f(d,m,_,M){var w=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return w!==null?null:a(d,m,""+_,M);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Tl:return _.key===w?l(d,m,_,M):null;case oo:return _.key===w?u(d,m,_,M):null;case Lr:return w=_._init,f(d,m,w(_._payload),M)}if(ya(_)||Jo(_))return w!==null?null:c(d,m,_,M,null);Fl(d,_)}return null}function p(d,m,_,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(_)||null,a(m,d,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Tl:return d=d.get(M.key===null?_:M.key)||null,l(m,d,M,w);case oo:return d=d.get(M.key===null?_:M.key)||null,u(m,d,M,w);case Lr:var E=M._init;return p(d,m,_,E(M._payload),w)}if(ya(M)||Jo(M))return d=d.get(_)||null,c(m,d,M,w,null);Fl(m,M)}return null}function g(d,m,_,M){for(var w=null,E=null,x=m,S=m=0,L=null;x!==null&&S<_.length;S++){x.index>S?(L=x,x=null):L=x.sibling;var b=f(d,x,_[S],M);if(b===null){x===null&&(x=L);break}n&&x&&b.alternate===null&&e(d,x),m=s(b,m,S),E===null?w=b:E.sibling=b,E=b,x=L}if(S===_.length)return t(d,x),It&&fs(d,S),w;if(x===null){for(;S<_.length;S++)x=h(d,_[S],M),x!==null&&(m=s(x,m,S),E===null?w=x:E.sibling=x,E=x);return It&&fs(d,S),w}for(x=i(d,x);S<_.length;S++)L=p(x,d,S,_[S],M),L!==null&&(n&&L.alternate!==null&&x.delete(L.key===null?S:L.key),m=s(L,m,S),E===null?w=L:E.sibling=L,E=L);return n&&x.forEach(function(N){return e(d,N)}),It&&fs(d,S),w}function y(d,m,_,M){var w=Jo(_);if(typeof w!="function")throw Error(_e(150));if(_=w.call(_),_==null)throw Error(_e(151));for(var E=w=null,x=m,S=m=0,L=null,b=_.next();x!==null&&!b.done;S++,b=_.next()){x.index>S?(L=x,x=null):L=x.sibling;var N=f(d,x,b.value,M);if(N===null){x===null&&(x=L);break}n&&x&&N.alternate===null&&e(d,x),m=s(N,m,S),E===null?w=N:E.sibling=N,E=N,x=L}if(b.done)return t(d,x),It&&fs(d,S),w;if(x===null){for(;!b.done;S++,b=_.next())b=h(d,b.value,M),b!==null&&(m=s(b,m,S),E===null?w=b:E.sibling=b,E=b);return It&&fs(d,S),w}for(x=i(d,x);!b.done;S++,b=_.next())b=p(x,d,S,b.value,M),b!==null&&(n&&b.alternate!==null&&x.delete(b.key===null?S:b.key),m=s(b,m,S),E===null?w=b:E.sibling=b,E=b);return n&&x.forEach(function(U){return e(d,U)}),It&&fs(d,S),w}function v(d,m,_,M){if(typeof _=="object"&&_!==null&&_.type===ao&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Tl:e:{for(var w=_.key,E=m;E!==null;){if(E.key===w){if(w=_.type,w===ao){if(E.tag===7){t(d,E.sibling),m=r(E,_.props.children),m.return=d,d=m;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Lr&&H0(w)===E.type){t(d,E.sibling),m=r(E,_.props),m.ref=na(d,E,_),m.return=d,d=m;break e}t(d,E);break}else e(d,E);E=E.sibling}_.type===ao?(m=ys(_.props.children,d.mode,M,_.key),m.return=d,d=m):(M=zu(_.type,_.key,_.props,null,d.mode,M),M.ref=na(d,m,_),M.return=d,d=M)}return o(d);case oo:e:{for(E=_.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){t(d,m.sibling),m=r(m,_.children||[]),m.return=d,d=m;break e}else{t(d,m);break}else e(d,m);m=m.sibling}m=Nh(_,d.mode,M),m.return=d,d=m}return o(d);case Lr:return E=_._init,v(d,m,E(_._payload),M)}if(ya(_))return g(d,m,_,M);if(Jo(_))return y(d,m,_,M);Fl(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,m!==null&&m.tag===6?(t(d,m.sibling),m=r(m,_),m.return=d,d=m):(t(d,m),m=Lh(_,d.mode,M),m.return=d,d=m),o(d)):t(d,m)}return v}var Po=ux(!0),cx=ux(!1),oc=es(null),ac=null,go=null,Op=null;function zp(){Op=go=ac=null}function Bp(n){var e=oc.current;Lt(oc),n._currentValue=e}function td(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Eo(n,e){ac=n,Op=go=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(kn=!0),n.firstContext=null)}function pi(n){var e=n._currentValue;if(Op!==n)if(n={context:n,memoizedValue:e,next:null},go===null){if(ac===null)throw Error(_e(308));go=n,ac.dependencies={lanes:0,firstContext:n}}else go=go.next=n;return e}var vs=null;function kp(n){vs===null?vs=[n]:vs.push(n)}function hx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,kp(e)):(t.next=r.next,r.next=t),e.interleaved=t,_r(n,i)}function _r(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Nr=!1;function Hp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function fx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function dr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Yr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,_t&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,_r(n,t)}return r=i.interleaved,r===null?(e.next=e,kp(i)):(e.next=r.next,r.next=e),i.interleaved=e,_r(n,t)}function Nu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ap(n,t)}}function G0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function lc(n,e,t,i){var r=n.updateQueue;Nr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,y=a;switch(f=e,p=t,y.tag){case 1:if(g=y.payload,typeof g=="function"){h=g.call(p,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,f=typeof g=="function"?g.call(p,h,f):g,f==null)break e;h=kt({},h,f);break e;case 2:Nr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ts|=o,n.lanes=o,n.memoizedState=h}}function V0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var Ml={},Ki=es(Ml),ja=es(Ml),el=es(Ml);function _s(n){if(n===Ml)throw Error(_e(174));return n}function Gp(n,e){switch(Rt(el,e),Rt(ja,n),Rt(Ki,Ml),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Uf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Uf(e,n)}Lt(Ki),Rt(Ki,e)}function Lo(){Lt(Ki),Lt(ja),Lt(el)}function dx(n){_s(el.current);var e=_s(Ki.current),t=Uf(e,n.type);e!==t&&(Rt(ja,n),Rt(Ki,t))}function Vp(n){ja.current===n&&(Lt(Ki),Lt(ja))}var Ut=es(0);function uc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Th=[];function Wp(){for(var n=0;n<Th.length;n++)Th[n]._workInProgressVersionPrimary=null;Th.length=0}var Iu=Mr.ReactCurrentDispatcher,Ah=Mr.ReactCurrentBatchConfig,Es=0,Bt=null,Zt=null,rn=null,cc=!1,Ia=!1,tl=0,h1=0;function gn(){throw Error(_e(321))}function Xp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ii(n[t],e[t]))return!1;return!0}function Yp(n,e,t,i,r,s){if(Es=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Iu.current=n===null||n.memoizedState===null?m1:g1,n=t(i,r),Ia){s=0;do{if(Ia=!1,tl=0,25<=s)throw Error(_e(301));s+=1,rn=Zt=null,e.updateQueue=null,Iu.current=v1,n=t(i,r)}while(Ia)}if(Iu.current=hc,e=Zt!==null&&Zt.next!==null,Es=0,rn=Zt=Bt=null,cc=!1,e)throw Error(_e(300));return n}function qp(){var n=tl!==0;return tl=0,n}function Gi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Bt.memoizedState=rn=n:rn=rn.next=n,rn}function mi(){if(Zt===null){var n=Bt.alternate;n=n!==null?n.memoizedState:null}else n=Zt.next;var e=rn===null?Bt.memoizedState:rn.next;if(e!==null)rn=e,Zt=n;else{if(n===null)throw Error(_e(310));Zt=n,n={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},rn===null?Bt.memoizedState=rn=n:rn=rn.next=n}return rn}function nl(n,e){return typeof e=="function"?e(n):e}function bh(n){var e=mi(),t=e.queue;if(t===null)throw Error(_e(311));t.lastRenderedReducer=n;var i=Zt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Es&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Bt.lanes|=c,Ts|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ii(i,e.memoizedState)||(kn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Bt.lanes|=s,Ts|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Ch(n){var e=mi(),t=e.queue;if(t===null)throw Error(_e(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ii(s,e.memoizedState)||(kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function px(){}function mx(n,e){var t=Bt,i=mi(),r=e(),s=!Ii(i.memoizedState,r);if(s&&(i.memoizedState=r,kn=!0),i=i.queue,$p(_x.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(t.flags|=2048,il(9,vx.bind(null,t,i,r,e),void 0,null),on===null)throw Error(_e(349));Es&30||gx(t,e,r)}return r}function gx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function vx(n,e,t,i){e.value=t,e.getSnapshot=i,xx(e)&&yx(n)}function _x(n,e,t){return t(function(){xx(e)&&yx(n)})}function xx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ii(n,t)}catch{return!0}}function yx(n){var e=_r(n,1);e!==null&&Ni(e,n,1,-1)}function W0(n){var e=Gi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:nl,lastRenderedState:n},e.queue=n,n=n.dispatch=p1.bind(null,Bt,n),[e.memoizedState,n]}function il(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Mx(){return mi().memoizedState}function Du(n,e,t,i){var r=Gi();Bt.flags|=n,r.memoizedState=il(1|e,t,void 0,i===void 0?null:i)}function Hc(n,e,t,i){var r=mi();i=i===void 0?null:i;var s=void 0;if(Zt!==null){var o=Zt.memoizedState;if(s=o.destroy,i!==null&&Xp(i,o.deps)){r.memoizedState=il(e,t,s,i);return}}Bt.flags|=n,r.memoizedState=il(1|e,t,s,i)}function X0(n,e){return Du(8390656,8,n,e)}function $p(n,e){return Hc(2048,8,n,e)}function Sx(n,e){return Hc(4,2,n,e)}function wx(n,e){return Hc(4,4,n,e)}function Ex(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Tx(n,e,t){return t=t!=null?t.concat([n]):null,Hc(4,4,Ex.bind(null,e,n),t)}function Kp(){}function Ax(n,e){var t=mi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Xp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function bx(n,e){var t=mi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Xp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Cx(n,e,t){return Es&21?(Ii(t,e)||(t=I_(),Bt.lanes|=t,Ts|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,kn=!0),n.memoizedState=t)}function f1(n,e){var t=Et;Et=t!==0&&4>t?t:4,n(!0);var i=Ah.transition;Ah.transition={};try{n(!1),e()}finally{Et=t,Ah.transition=i}}function Rx(){return mi().memoizedState}function d1(n,e,t){var i=$r(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Px(n))Lx(e,t);else if(t=hx(n,e,t,i),t!==null){var r=In();Ni(t,n,i,r),Nx(t,e,i)}}function p1(n,e,t){var i=$r(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Px(n))Lx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ii(a,o)){var l=e.interleaved;l===null?(r.next=r,kp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=hx(n,e,r,i),t!==null&&(r=In(),Ni(t,n,i,r),Nx(t,e,i))}}function Px(n){var e=n.alternate;return n===Bt||e!==null&&e===Bt}function Lx(n,e){Ia=cc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Nx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ap(n,t)}}var hc={readContext:pi,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},m1={readContext:pi,useCallback:function(n,e){return Gi().memoizedState=[n,e===void 0?null:e],n},useContext:pi,useEffect:X0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Du(4194308,4,Ex.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Du(4194308,4,n,e)},useInsertionEffect:function(n,e){return Du(4,2,n,e)},useMemo:function(n,e){var t=Gi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Gi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=d1.bind(null,Bt,n),[i.memoizedState,n]},useRef:function(n){var e=Gi();return n={current:n},e.memoizedState=n},useState:W0,useDebugValue:Kp,useDeferredValue:function(n){return Gi().memoizedState=n},useTransition:function(){var n=W0(!1),e=n[0];return n=f1.bind(null,n[1]),Gi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Bt,r=Gi();if(It){if(t===void 0)throw Error(_e(407));t=t()}else{if(t=e(),on===null)throw Error(_e(349));Es&30||gx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,X0(_x.bind(null,i,s,n),[n]),i.flags|=2048,il(9,vx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Gi(),e=on.identifierPrefix;if(It){var t=cr,i=ur;t=(i&~(1<<32-Li(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=tl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=h1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},g1={readContext:pi,useCallback:Ax,useContext:pi,useEffect:$p,useImperativeHandle:Tx,useInsertionEffect:Sx,useLayoutEffect:wx,useMemo:bx,useReducer:bh,useRef:Mx,useState:function(){return bh(nl)},useDebugValue:Kp,useDeferredValue:function(n){var e=mi();return Cx(e,Zt.memoizedState,n)},useTransition:function(){var n=bh(nl)[0],e=mi().memoizedState;return[n,e]},useMutableSource:px,useSyncExternalStore:mx,useId:Rx,unstable_isNewReconciler:!1},v1={readContext:pi,useCallback:Ax,useContext:pi,useEffect:$p,useImperativeHandle:Tx,useInsertionEffect:Sx,useLayoutEffect:wx,useMemo:bx,useReducer:Ch,useRef:Mx,useState:function(){return Ch(nl)},useDebugValue:Kp,useDeferredValue:function(n){var e=mi();return Zt===null?e.memoizedState=n:Cx(e,Zt.memoizedState,n)},useTransition:function(){var n=Ch(nl)[0],e=mi().memoizedState;return[n,e]},useMutableSource:px,useSyncExternalStore:mx,useId:Rx,unstable_isNewReconciler:!1};function Ti(n,e){if(n&&n.defaultProps){e=kt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function nd(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:kt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Gc={isMounted:function(n){return(n=n._reactInternals)?Is(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=In(),r=$r(n),s=dr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Yr(n,s,r),e!==null&&(Ni(e,n,r,i),Nu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=In(),r=$r(n),s=dr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Yr(n,s,r),e!==null&&(Ni(e,n,r,i),Nu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=In(),i=$r(n),r=dr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Yr(n,r,i),e!==null&&(Ni(e,n,i,t),Nu(e,n,i))}};function Y0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ka(t,i)||!Ka(r,s):!0}function Ix(n,e,t){var i=!1,r=Jr,s=e.contextType;return typeof s=="object"&&s!==null?s=pi(s):(r=Vn(e)?Ss:Tn.current,i=e.contextTypes,s=(i=i!=null)?Co(n,r):Jr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Gc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function q0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Gc.enqueueReplaceState(e,e.state,null)}function id(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Hp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=pi(s):(s=Vn(e)?Ss:Tn.current,r.context=Co(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(nd(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Gc.enqueueReplaceState(r,r.state,null),lc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function No(n,e){try{var t="",i=e;do t+=XM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Rh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function rd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var _1=typeof WeakMap=="function"?WeakMap:Map;function Dx(n,e,t){t=dr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){dc||(dc=!0,pd=i),rd(n,e)},t}function Ux(n,e,t){t=dr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){rd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){rd(n,e),typeof i!="function"&&(qr===null?qr=new Set([this]):qr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function $0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new _1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=N1.bind(null,n,e,t),e.then(n,n))}function K0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Z0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=dr(-1,1),e.tag=2,Yr(t,e,1))),t.lanes|=1),n)}var x1=Mr.ReactCurrentOwner,kn=!1;function Ln(n,e,t,i){e.child=n===null?cx(e,null,t,i):Po(e,n.child,t,i)}function J0(n,e,t,i,r){t=t.render;var s=e.ref;return Eo(e,r),i=Yp(n,e,t,i,s,r),t=qp(),n!==null&&!kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xr(n,e,r)):(It&&t&&Dp(e),e.flags|=1,Ln(n,e,i,r),e.child)}function Q0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!im(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Fx(n,e,s,i,r)):(n=zu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ka,t(o,i)&&n.ref===e.ref)return xr(n,e,r)}return e.flags|=1,n=Kr(s,i),n.ref=e.ref,n.return=e,e.child=n}function Fx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ka(s,i)&&n.ref===e.ref)if(kn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(kn=!0);else return e.lanes=n.lanes,xr(n,e,r)}return sd(n,e,t,i,r)}function Ox(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(_o,Zn),Zn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Rt(_o,Zn),Zn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Rt(_o,Zn),Zn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Rt(_o,Zn),Zn|=i;return Ln(n,e,r,t),e.child}function zx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function sd(n,e,t,i,r){var s=Vn(t)?Ss:Tn.current;return s=Co(e,s),Eo(e,r),t=Yp(n,e,t,i,s,r),i=qp(),n!==null&&!kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xr(n,e,r)):(It&&i&&Dp(e),e.flags|=1,Ln(n,e,t,r),e.child)}function j0(n,e,t,i,r){if(Vn(t)){var s=!0;ic(e)}else s=!1;if(Eo(e,r),e.stateNode===null)Uu(n,e),Ix(e,t,i),id(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=pi(u):(u=Vn(t)?Ss:Tn.current,u=Co(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&q0(e,o,i,u),Nr=!1;var f=e.memoizedState;o.state=f,lc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Gn.current||Nr?(typeof c=="function"&&(nd(e,t,c,i),l=e.memoizedState),(a=Nr||Y0(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,fx(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ti(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=pi(l):(l=Vn(t)?Ss:Tn.current,l=Co(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&q0(e,o,i,l),Nr=!1,f=e.memoizedState,o.state=f,lc(e,i,o,r);var g=e.memoizedState;a!==h||f!==g||Gn.current||Nr?(typeof p=="function"&&(nd(e,t,p,i),g=e.memoizedState),(u=Nr||Y0(e,t,u,i,f,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return od(n,e,t,i,s,r)}function od(n,e,t,i,r,s){zx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&z0(e,t,!1),xr(n,e,s);i=e.stateNode,x1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Po(e,n.child,null,s),e.child=Po(e,null,a,s)):Ln(n,e,a,s),e.memoizedState=i.state,r&&z0(e,t,!0),e.child}function Bx(n){var e=n.stateNode;e.pendingContext?O0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&O0(n,e.context,!1),Gp(n,e.containerInfo)}function eg(n,e,t,i,r){return Ro(),Fp(r),e.flags|=256,Ln(n,e,t,i),e.child}var ad={dehydrated:null,treeContext:null,retryLane:0};function ld(n){return{baseLanes:n,cachePool:null,transitions:null}}function kx(n,e,t){var i=e.pendingProps,r=Ut.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Rt(Ut,r&1),n===null)return ed(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Xc(o,i,0,null),n=ys(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=ld(t),e.memoizedState=ad,n):Zp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return y1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Kr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Kr(a,s):(s=ys(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?ld(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=ad,i}return s=n.child,n=s.sibling,i=Kr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Zp(n,e){return e=Xc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Ol(n,e,t,i){return i!==null&&Fp(i),Po(e,n.child,null,t),n=Zp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function y1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Rh(Error(_e(422))),Ol(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Xc({mode:"visible",children:i.children},r,0,null),s=ys(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Po(e,n.child,null,o),e.child.memoizedState=ld(o),e.memoizedState=ad,s);if(!(e.mode&1))return Ol(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(_e(419)),i=Rh(s,i,void 0),Ol(n,e,o,i)}if(a=(o&n.childLanes)!==0,kn||a){if(i=on,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,_r(n,r),Ni(i,n,r,-1))}return nm(),i=Rh(Error(_e(421))),Ol(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=I1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ei=Xr(r.nextSibling),ti=e,It=!0,bi=null,n!==null&&(ai[li++]=ur,ai[li++]=cr,ai[li++]=ws,ur=n.id,cr=n.overflow,ws=e),e=Zp(e,i.children),e.flags|=4096,e)}function tg(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),td(n.return,e,t)}function Ph(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Hx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Ln(n,e,i.children,t),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&tg(n,t,e);else if(n.tag===19)tg(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Rt(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&uc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Ph(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&uc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Ph(e,!0,t,null,s);break;case"together":Ph(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Uu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function xr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ts|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(_e(153));if(e.child!==null){for(n=e.child,t=Kr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Kr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function M1(n,e,t){switch(e.tag){case 3:Bx(e),Ro();break;case 5:dx(e);break;case 1:Vn(e.type)&&ic(e);break;case 4:Gp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(oc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Ut,Ut.current&1),e.flags|=128,null):t&e.child.childLanes?kx(n,e,t):(Rt(Ut,Ut.current&1),n=xr(n,e,t),n!==null?n.sibling:null);Rt(Ut,Ut.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Hx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,Ox(n,e,t)}return xr(n,e,t)}var Gx,ud,Vx,Wx;Gx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};ud=function(){};Vx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,_s(Ki.current);var s=null;switch(t){case"input":r=Lf(n,r),i=Lf(n,i),s=[];break;case"select":r=kt({},r,{value:void 0}),i=kt({},i,{value:void 0}),s=[];break;case"textarea":r=Df(n,r),i=Df(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=tc)}Ff(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ga.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ga.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Pt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Wx=function(n,e,t,i){t!==i&&(e.flags|=4)};function ia(n,e){if(!It)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function vn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function S1(n,e,t){var i=e.pendingProps;switch(Up(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(e),null;case 1:return Vn(e.type)&&nc(),vn(e),null;case 3:return i=e.stateNode,Lo(),Lt(Gn),Lt(Tn),Wp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Ul(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,bi!==null&&(vd(bi),bi=null))),ud(n,e),vn(e),null;case 5:Vp(e);var r=_s(el.current);if(t=e.type,n!==null&&e.stateNode!=null)Vx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return vn(e),null}if(n=_s(Ki.current),Ul(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Yi]=e,i[Qa]=s,n=(e.mode&1)!==0,t){case"dialog":Pt("cancel",i),Pt("close",i);break;case"iframe":case"object":case"embed":Pt("load",i);break;case"video":case"audio":for(r=0;r<Sa.length;r++)Pt(Sa[r],i);break;case"source":Pt("error",i);break;case"img":case"image":case"link":Pt("error",i),Pt("load",i);break;case"details":Pt("toggle",i);break;case"input":c0(i,s),Pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Pt("invalid",i);break;case"textarea":f0(i,s),Pt("invalid",i)}Ff(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Dl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Dl(i.textContent,a,n),r=["children",""+a]):Ga.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Pt("scroll",i)}switch(t){case"input":Al(i),h0(i,s,!0);break;case"textarea":Al(i),d0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=tc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=__(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Yi]=e,n[Qa]=i,Gx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Of(t,i),t){case"dialog":Pt("cancel",n),Pt("close",n),r=i;break;case"iframe":case"object":case"embed":Pt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Sa.length;r++)Pt(Sa[r],n);r=i;break;case"source":Pt("error",n),r=i;break;case"img":case"image":case"link":Pt("error",n),Pt("load",n),r=i;break;case"details":Pt("toggle",n),r=i;break;case"input":c0(n,i),r=Lf(n,i),Pt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=kt({},i,{value:void 0}),Pt("invalid",n);break;case"textarea":f0(n,i),r=Df(n,i),Pt("invalid",n);break;default:r=i}Ff(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?M_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&x_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Va(n,l):typeof l=="number"&&Va(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ga.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Pt("scroll",n):l!=null&&yp(n,s,l,o))}switch(t){case"input":Al(n),h0(n,i,!1);break;case"textarea":Al(n),d0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Zr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?yo(n,!!i.multiple,s,!1):i.defaultValue!=null&&yo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=tc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return vn(e),null;case 6:if(n&&e.stateNode!=null)Wx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(t=_s(el.current),_s(Ki.current),Ul(e)){if(i=e.stateNode,t=e.memoizedProps,i[Yi]=e,(s=i.nodeValue!==t)&&(n=ti,n!==null))switch(n.tag){case 3:Dl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Dl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Yi]=e,e.stateNode=i}return vn(e),null;case 13:if(Lt(Ut),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(It&&ei!==null&&e.mode&1&&!(e.flags&128))lx(),Ro(),e.flags|=98560,s=!1;else if(s=Ul(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(_e(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_e(317));s[Yi]=e}else Ro(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;vn(e),s=!1}else bi!==null&&(vd(bi),bi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ut.current&1?Qt===0&&(Qt=3):nm())),e.updateQueue!==null&&(e.flags|=4),vn(e),null);case 4:return Lo(),ud(n,e),n===null&&Za(e.stateNode.containerInfo),vn(e),null;case 10:return Bp(e.type._context),vn(e),null;case 17:return Vn(e.type)&&nc(),vn(e),null;case 19:if(Lt(Ut),s=e.memoizedState,s===null)return vn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ia(s,!1);else{if(Qt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=uc(n),o!==null){for(e.flags|=128,ia(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Rt(Ut,Ut.current&1|2),e.child}n=n.sibling}s.tail!==null&&Gt()>Io&&(e.flags|=128,i=!0,ia(s,!1),e.lanes=4194304)}else{if(!i)if(n=uc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ia(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!It)return vn(e),null}else 2*Gt()-s.renderingStartTime>Io&&t!==1073741824&&(e.flags|=128,i=!0,ia(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,t=Ut.current,Rt(Ut,i?t&1|2:t&1),e):(vn(e),null);case 22:case 23:return tm(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Zn&1073741824&&(vn(e),e.subtreeFlags&6&&(e.flags|=8192)):vn(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function w1(n,e){switch(Up(e),e.tag){case 1:return Vn(e.type)&&nc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Lo(),Lt(Gn),Lt(Tn),Wp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Vp(e),null;case 13:if(Lt(Ut),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));Ro()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Lt(Ut),null;case 4:return Lo(),null;case 10:return Bp(e.type._context),null;case 22:case 23:return tm(),null;case 24:return null;default:return null}}var zl=!1,yn=!1,E1=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function vo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ht(n,e,i)}else t.current=null}function cd(n,e,t){try{t()}catch(i){Ht(n,e,i)}}var ng=!1;function T1(n,e){if(qf=Qu,n=K_(),Ip(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for($f={focusedElem:n,selectionRange:t},Qu=!1,Ve=e;Ve!==null;)if(e=Ve,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ve=n;else for(;Ve!==null;){e=Ve;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,v=g.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:Ti(e.type,y),v);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(M){Ht(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Ve=n;break}Ve=e.return}return g=ng,ng=!1,g}function Da(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&cd(e,t,s)}r=r.next}while(r!==i)}}function Vc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function hd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Xx(n){var e=n.alternate;e!==null&&(n.alternate=null,Xx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Yi],delete e[Qa],delete e[Jf],delete e[a1],delete e[l1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Yx(n){return n.tag===5||n.tag===3||n.tag===4}function ig(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Yx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function fd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=tc));else if(i!==4&&(n=n.child,n!==null))for(fd(n,e,t),n=n.sibling;n!==null;)fd(n,e,t),n=n.sibling}function dd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(dd(n,e,t),n=n.sibling;n!==null;)dd(n,e,t),n=n.sibling}var ln=null,Ai=!1;function wr(n,e,t){for(t=t.child;t!==null;)qx(n,e,t),t=t.sibling}function qx(n,e,t){if($i&&typeof $i.onCommitFiberUnmount=="function")try{$i.onCommitFiberUnmount(Uc,t)}catch{}switch(t.tag){case 5:yn||vo(t,e);case 6:var i=ln,r=Ai;ln=null,wr(n,e,t),ln=i,Ai=r,ln!==null&&(Ai?(n=ln,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):ln.removeChild(t.stateNode));break;case 18:ln!==null&&(Ai?(n=ln,t=t.stateNode,n.nodeType===8?wh(n.parentNode,t):n.nodeType===1&&wh(n,t),qa(n)):wh(ln,t.stateNode));break;case 4:i=ln,r=Ai,ln=t.stateNode.containerInfo,Ai=!0,wr(n,e,t),ln=i,Ai=r;break;case 0:case 11:case 14:case 15:if(!yn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&cd(t,e,o),r=r.next}while(r!==i)}wr(n,e,t);break;case 1:if(!yn&&(vo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Ht(t,e,a)}wr(n,e,t);break;case 21:wr(n,e,t);break;case 22:t.mode&1?(yn=(i=yn)||t.memoizedState!==null,wr(n,e,t),yn=i):wr(n,e,t);break;default:wr(n,e,t)}}function rg(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new E1),e.forEach(function(i){var r=D1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function yi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:ln=a.stateNode,Ai=!1;break e;case 3:ln=a.stateNode.containerInfo,Ai=!0;break e;case 4:ln=a.stateNode.containerInfo,Ai=!0;break e}a=a.return}if(ln===null)throw Error(_e(160));qx(s,o,r),ln=null,Ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ht(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)$x(e,n),e=e.sibling}function $x(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(yi(e,n),Oi(n),i&4){try{Da(3,n,n.return),Vc(3,n)}catch(y){Ht(n,n.return,y)}try{Da(5,n,n.return)}catch(y){Ht(n,n.return,y)}}break;case 1:yi(e,n),Oi(n),i&512&&t!==null&&vo(t,t.return);break;case 5:if(yi(e,n),Oi(n),i&512&&t!==null&&vo(t,t.return),n.flags&32){var r=n.stateNode;try{Va(r,"")}catch(y){Ht(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&g_(r,s),Of(a,o);var u=Of(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?M_(r,h):c==="dangerouslySetInnerHTML"?x_(r,h):c==="children"?Va(r,h):yp(r,c,h,u)}switch(a){case"input":Nf(r,s);break;case"textarea":v_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?yo(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?yo(r,!!s.multiple,s.defaultValue,!0):yo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Qa]=s}catch(y){Ht(n,n.return,y)}}break;case 6:if(yi(e,n),Oi(n),i&4){if(n.stateNode===null)throw Error(_e(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){Ht(n,n.return,y)}}break;case 3:if(yi(e,n),Oi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{qa(e.containerInfo)}catch(y){Ht(n,n.return,y)}break;case 4:yi(e,n),Oi(n);break;case 13:yi(e,n),Oi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(jp=Gt())),i&4&&rg(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(yn=(u=yn)||c,yi(e,n),yn=u):yi(e,n),Oi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Ve=n,c=n.child;c!==null;){for(h=Ve=c;Ve!==null;){switch(f=Ve,p=f.child,f.tag){case 0:case 11:case 14:case 15:Da(4,f,f.return);break;case 1:vo(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(y){Ht(i,t,y)}}break;case 5:vo(f,f.return);break;case 22:if(f.memoizedState!==null){og(h);continue}}p!==null?(p.return=f,Ve=p):og(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=y_("display",o))}catch(y){Ht(n,n.return,y)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(y){Ht(n,n.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:yi(e,n),Oi(n),i&4&&rg(n);break;case 21:break;default:yi(e,n),Oi(n)}}function Oi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Yx(t)){var i=t;break e}t=t.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Va(r,""),i.flags&=-33);var s=ig(n);dd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=ig(n);fd(n,a,o);break;default:throw Error(_e(161))}}catch(l){Ht(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function A1(n,e,t){Ve=n,Kx(n)}function Kx(n,e,t){for(var i=(n.mode&1)!==0;Ve!==null;){var r=Ve,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||zl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||yn;a=zl;var u=yn;if(zl=o,(yn=l)&&!u)for(Ve=r;Ve!==null;)o=Ve,l=o.child,o.tag===22&&o.memoizedState!==null?ag(r):l!==null?(l.return=o,Ve=l):ag(r);for(;s!==null;)Ve=s,Kx(s),s=s.sibling;Ve=r,zl=a,yn=u}sg(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ve=s):sg(n)}}function sg(n){for(;Ve!==null;){var e=Ve;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:yn||Vc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!yn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ti(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&V0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}V0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&qa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}yn||e.flags&512&&hd(e)}catch(f){Ht(e,e.return,f)}}if(e===n){Ve=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ve=t;break}Ve=e.return}}function og(n){for(;Ve!==null;){var e=Ve;if(e===n){Ve=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ve=t;break}Ve=e.return}}function ag(n){for(;Ve!==null;){var e=Ve;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Vc(4,e)}catch(l){Ht(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ht(e,r,l)}}var s=e.return;try{hd(e)}catch(l){Ht(e,s,l)}break;case 5:var o=e.return;try{hd(e)}catch(l){Ht(e,o,l)}}}catch(l){Ht(e,e.return,l)}if(e===n){Ve=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ve=a;break}Ve=e.return}}var b1=Math.ceil,fc=Mr.ReactCurrentDispatcher,Jp=Mr.ReactCurrentOwner,fi=Mr.ReactCurrentBatchConfig,_t=0,on=null,Kt=null,hn=0,Zn=0,_o=es(0),Qt=0,rl=null,Ts=0,Wc=0,Qp=0,Ua=null,Bn=null,jp=0,Io=1/0,ar=null,dc=!1,pd=null,qr=null,Bl=!1,Br=null,pc=0,Fa=0,md=null,Fu=-1,Ou=0;function In(){return _t&6?Gt():Fu!==-1?Fu:Fu=Gt()}function $r(n){return n.mode&1?_t&2&&hn!==0?hn&-hn:c1.transition!==null?(Ou===0&&(Ou=I_()),Ou):(n=Et,n!==0||(n=window.event,n=n===void 0?16:k_(n.type)),n):1}function Ni(n,e,t,i){if(50<Fa)throw Fa=0,md=null,Error(_e(185));_l(n,t,i),(!(_t&2)||n!==on)&&(n===on&&(!(_t&2)&&(Wc|=t),Qt===4&&Ur(n,hn)),Wn(n,i),t===1&&_t===0&&!(e.mode&1)&&(Io=Gt()+500,kc&&ts()))}function Wn(n,e){var t=n.callbackNode;cS(n,e);var i=Ju(n,n===on?hn:0);if(i===0)t!==null&&g0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&g0(t),e===1)n.tag===0?u1(lg.bind(null,n)):sx(lg.bind(null,n)),s1(function(){!(_t&6)&&ts()}),t=null;else{switch(D_(i)){case 1:t=Tp;break;case 4:t=L_;break;case 16:t=Zu;break;case 536870912:t=N_;break;default:t=Zu}t=iy(t,Zx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Zx(n,e){if(Fu=-1,Ou=0,_t&6)throw Error(_e(327));var t=n.callbackNode;if(To()&&n.callbackNode!==t)return null;var i=Ju(n,n===on?hn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=mc(n,i);else{e=i;var r=_t;_t|=2;var s=Qx();(on!==n||hn!==e)&&(ar=null,Io=Gt()+500,xs(n,e));do try{P1();break}catch(a){Jx(n,a)}while(!0);zp(),fc.current=s,_t=r,Kt!==null?e=0:(on=null,hn=0,e=Qt)}if(e!==0){if(e===2&&(r=Gf(n),r!==0&&(i=r,e=gd(n,r))),e===1)throw t=rl,xs(n,0),Ur(n,i),Wn(n,Gt()),t;if(e===6)Ur(n,i);else{if(r=n.current.alternate,!(i&30)&&!C1(r)&&(e=mc(n,i),e===2&&(s=Gf(n),s!==0&&(i=s,e=gd(n,s))),e===1))throw t=rl,xs(n,0),Ur(n,i),Wn(n,Gt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:ds(n,Bn,ar);break;case 3:if(Ur(n,i),(i&130023424)===i&&(e=jp+500-Gt(),10<e)){if(Ju(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){In(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Zf(ds.bind(null,n,Bn,ar),e);break}ds(n,Bn,ar);break;case 4:if(Ur(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Li(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*b1(i/1960))-i,10<i){n.timeoutHandle=Zf(ds.bind(null,n,Bn,ar),i);break}ds(n,Bn,ar);break;case 5:ds(n,Bn,ar);break;default:throw Error(_e(329))}}}return Wn(n,Gt()),n.callbackNode===t?Zx.bind(null,n):null}function gd(n,e){var t=Ua;return n.current.memoizedState.isDehydrated&&(xs(n,e).flags|=256),n=mc(n,e),n!==2&&(e=Bn,Bn=t,e!==null&&vd(e)),n}function vd(n){Bn===null?Bn=n:Bn.push.apply(Bn,n)}function C1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ii(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ur(n,e){for(e&=~Qp,e&=~Wc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Li(e),i=1<<t;n[t]=-1,e&=~i}}function lg(n){if(_t&6)throw Error(_e(327));To();var e=Ju(n,0);if(!(e&1))return Wn(n,Gt()),null;var t=mc(n,e);if(n.tag!==0&&t===2){var i=Gf(n);i!==0&&(e=i,t=gd(n,i))}if(t===1)throw t=rl,xs(n,0),Ur(n,e),Wn(n,Gt()),t;if(t===6)throw Error(_e(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ds(n,Bn,ar),Wn(n,Gt()),null}function em(n,e){var t=_t;_t|=1;try{return n(e)}finally{_t=t,_t===0&&(Io=Gt()+500,kc&&ts())}}function As(n){Br!==null&&Br.tag===0&&!(_t&6)&&To();var e=_t;_t|=1;var t=fi.transition,i=Et;try{if(fi.transition=null,Et=1,n)return n()}finally{Et=i,fi.transition=t,_t=e,!(_t&6)&&ts()}}function tm(){Zn=_o.current,Lt(_o)}function xs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,r1(t)),Kt!==null)for(t=Kt.return;t!==null;){var i=t;switch(Up(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&nc();break;case 3:Lo(),Lt(Gn),Lt(Tn),Wp();break;case 5:Vp(i);break;case 4:Lo();break;case 13:Lt(Ut);break;case 19:Lt(Ut);break;case 10:Bp(i.type._context);break;case 22:case 23:tm()}t=t.return}if(on=n,Kt=n=Kr(n.current,null),hn=Zn=e,Qt=0,rl=null,Qp=Wc=Ts=0,Bn=Ua=null,vs!==null){for(e=0;e<vs.length;e++)if(t=vs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}vs=null}return n}function Jx(n,e){do{var t=Kt;try{if(zp(),Iu.current=hc,cc){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}cc=!1}if(Es=0,rn=Zt=Bt=null,Ia=!1,tl=0,Jp.current=null,t===null||t.return===null){Qt=1,rl=e,Kt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=hn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=K0(o);if(p!==null){p.flags&=-257,Z0(p,o,a,s,e),p.mode&1&&$0(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var y=new Set;y.add(l),e.updateQueue=y}else g.add(l);break e}else{if(!(e&1)){$0(s,u,e),nm();break e}l=Error(_e(426))}}else if(It&&a.mode&1){var v=K0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Z0(v,o,a,s,e),Fp(No(l,a));break e}}s=l=No(l,a),Qt!==4&&(Qt=2),Ua===null?Ua=[s]:Ua.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Dx(s,l,e);G0(s,d);break e;case 1:a=l;var m=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(qr===null||!qr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Ux(s,a,e);G0(s,M);break e}}s=s.return}while(s!==null)}ey(t)}catch(w){e=w,Kt===t&&t!==null&&(Kt=t=t.return);continue}break}while(!0)}function Qx(){var n=fc.current;return fc.current=hc,n===null?hc:n}function nm(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),on===null||!(Ts&268435455)&&!(Wc&268435455)||Ur(on,hn)}function mc(n,e){var t=_t;_t|=2;var i=Qx();(on!==n||hn!==e)&&(ar=null,xs(n,e));do try{R1();break}catch(r){Jx(n,r)}while(!0);if(zp(),_t=t,fc.current=i,Kt!==null)throw Error(_e(261));return on=null,hn=0,Qt}function R1(){for(;Kt!==null;)jx(Kt)}function P1(){for(;Kt!==null&&!tS();)jx(Kt)}function jx(n){var e=ny(n.alternate,n,Zn);n.memoizedProps=n.pendingProps,e===null?ey(n):Kt=e,Jp.current=null}function ey(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=w1(t,e),t!==null){t.flags&=32767,Kt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Qt=6,Kt=null;return}}else if(t=S1(t,e,Zn),t!==null){Kt=t;return}if(e=e.sibling,e!==null){Kt=e;return}Kt=e=n}while(e!==null);Qt===0&&(Qt=5)}function ds(n,e,t){var i=Et,r=fi.transition;try{fi.transition=null,Et=1,L1(n,e,t,i)}finally{fi.transition=r,Et=i}return null}function L1(n,e,t,i){do To();while(Br!==null);if(_t&6)throw Error(_e(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(_e(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(hS(n,s),n===on&&(Kt=on=null,hn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Bl||(Bl=!0,iy(Zu,function(){return To(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=fi.transition,fi.transition=null;var o=Et;Et=1;var a=_t;_t|=4,Jp.current=null,T1(n,t),$x(t,n),JS($f),Qu=!!qf,$f=qf=null,n.current=t,A1(t),nS(),_t=a,Et=o,fi.transition=s}else n.current=t;if(Bl&&(Bl=!1,Br=n,pc=r),s=n.pendingLanes,s===0&&(qr=null),sS(t.stateNode),Wn(n,Gt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(dc)throw dc=!1,n=pd,pd=null,n;return pc&1&&n.tag!==0&&To(),s=n.pendingLanes,s&1?n===md?Fa++:(Fa=0,md=n):Fa=0,ts(),null}function To(){if(Br!==null){var n=D_(pc),e=fi.transition,t=Et;try{if(fi.transition=null,Et=16>n?16:n,Br===null)var i=!1;else{if(n=Br,Br=null,pc=0,_t&6)throw Error(_e(331));var r=_t;for(_t|=4,Ve=n.current;Ve!==null;){var s=Ve,o=s.child;if(Ve.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ve=u;Ve!==null;){var c=Ve;switch(c.tag){case 0:case 11:case 15:Da(8,c,s)}var h=c.child;if(h!==null)h.return=c,Ve=h;else for(;Ve!==null;){c=Ve;var f=c.sibling,p=c.return;if(Xx(c),c===u){Ve=null;break}if(f!==null){f.return=p,Ve=f;break}Ve=p}}}var g=s.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}Ve=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ve=o;else e:for(;Ve!==null;){if(s=Ve,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Da(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ve=d;break e}Ve=s.return}}var m=n.current;for(Ve=m;Ve!==null;){o=Ve;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Ve=_;else e:for(o=m;Ve!==null;){if(a=Ve,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Vc(9,a)}}catch(w){Ht(a,a.return,w)}if(a===o){Ve=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ve=M;break e}Ve=a.return}}if(_t=r,ts(),$i&&typeof $i.onPostCommitFiberRoot=="function")try{$i.onPostCommitFiberRoot(Uc,n)}catch{}i=!0}return i}finally{Et=t,fi.transition=e}}return!1}function ug(n,e,t){e=No(t,e),e=Dx(n,e,1),n=Yr(n,e,1),e=In(),n!==null&&(_l(n,1,e),Wn(n,e))}function Ht(n,e,t){if(n.tag===3)ug(n,n,t);else for(;e!==null;){if(e.tag===3){ug(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(qr===null||!qr.has(i))){n=No(t,n),n=Ux(e,n,1),e=Yr(e,n,1),n=In(),e!==null&&(_l(e,1,n),Wn(e,n));break}}e=e.return}}function N1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=In(),n.pingedLanes|=n.suspendedLanes&t,on===n&&(hn&t)===t&&(Qt===4||Qt===3&&(hn&130023424)===hn&&500>Gt()-jp?xs(n,0):Qp|=t),Wn(n,e)}function ty(n,e){e===0&&(n.mode&1?(e=Rl,Rl<<=1,!(Rl&130023424)&&(Rl=4194304)):e=1);var t=In();n=_r(n,e),n!==null&&(_l(n,e,t),Wn(n,t))}function I1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),ty(n,t)}function D1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),ty(n,t)}var ny;ny=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Gn.current)kn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return kn=!1,M1(n,e,t);kn=!!(n.flags&131072)}else kn=!1,It&&e.flags&1048576&&ox(e,sc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Uu(n,e),n=e.pendingProps;var r=Co(e,Tn.current);Eo(e,t),r=Yp(null,e,i,n,r,t);var s=qp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Vn(i)?(s=!0,ic(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Hp(e),r.updater=Gc,e.stateNode=r,r._reactInternals=e,id(e,i,n,t),e=od(null,e,i,!0,s,t)):(e.tag=0,It&&s&&Dp(e),Ln(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Uu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=F1(i),n=Ti(i,n),r){case 0:e=sd(null,e,i,n,t);break e;case 1:e=j0(null,e,i,n,t);break e;case 11:e=J0(null,e,i,n,t);break e;case 14:e=Q0(null,e,i,Ti(i.type,n),t);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),sd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),j0(n,e,i,r,t);case 3:e:{if(Bx(e),n===null)throw Error(_e(387));i=e.pendingProps,s=e.memoizedState,r=s.element,fx(n,e),lc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=No(Error(_e(423)),e),e=eg(n,e,i,t,r);break e}else if(i!==r){r=No(Error(_e(424)),e),e=eg(n,e,i,t,r);break e}else for(ei=Xr(e.stateNode.containerInfo.firstChild),ti=e,It=!0,bi=null,t=cx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ro(),i===r){e=xr(n,e,t);break e}Ln(n,e,i,t)}e=e.child}return e;case 5:return dx(e),n===null&&ed(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Kf(i,r)?o=null:s!==null&&Kf(i,s)&&(e.flags|=32),zx(n,e),Ln(n,e,o,t),e.child;case 6:return n===null&&ed(e),null;case 13:return kx(n,e,t);case 4:return Gp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Po(e,null,i,t):Ln(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),J0(n,e,i,r,t);case 7:return Ln(n,e,e.pendingProps,t),e.child;case 8:return Ln(n,e,e.pendingProps.children,t),e.child;case 12:return Ln(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Rt(oc,i._currentValue),i._currentValue=o,s!==null)if(Ii(s.value,o)){if(s.children===r.children&&!Gn.current){e=xr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=dr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),td(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(_e(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),td(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Ln(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Eo(e,t),r=pi(r),i=i(r),e.flags|=1,Ln(n,e,i,t),e.child;case 14:return i=e.type,r=Ti(i,e.pendingProps),r=Ti(i.type,r),Q0(n,e,i,r,t);case 15:return Fx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),Uu(n,e),e.tag=1,Vn(i)?(n=!0,ic(e)):n=!1,Eo(e,t),Ix(e,i,r),id(e,i,r,t),od(null,e,i,!0,n,t);case 19:return Hx(n,e,t);case 22:return Ox(n,e,t)}throw Error(_e(156,e.tag))};function iy(n,e){return P_(n,e)}function U1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(n,e,t,i){return new U1(n,e,t,i)}function im(n){return n=n.prototype,!(!n||!n.isReactComponent)}function F1(n){if(typeof n=="function")return im(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Sp)return 11;if(n===wp)return 14}return 2}function Kr(n,e){var t=n.alternate;return t===null?(t=hi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function zu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")im(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case ao:return ys(t.children,r,s,e);case Mp:o=8,r|=8;break;case bf:return n=hi(12,t,e,r|2),n.elementType=bf,n.lanes=s,n;case Cf:return n=hi(13,t,e,r),n.elementType=Cf,n.lanes=s,n;case Rf:return n=hi(19,t,e,r),n.elementType=Rf,n.lanes=s,n;case d_:return Xc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case h_:o=10;break e;case f_:o=9;break e;case Sp:o=11;break e;case wp:o=14;break e;case Lr:o=16,i=null;break e}throw Error(_e(130,n==null?n:typeof n,""))}return e=hi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ys(n,e,t,i){return n=hi(7,n,i,e),n.lanes=t,n}function Xc(n,e,t,i){return n=hi(22,n,i,e),n.elementType=d_,n.lanes=t,n.stateNode={isHidden:!1},n}function Lh(n,e,t){return n=hi(6,n,null,e),n.lanes=t,n}function Nh(n,e,t){return e=hi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function O1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=fh(0),this.expirationTimes=fh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function rm(n,e,t,i,r,s,o,a,l){return n=new O1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=hi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hp(s),n}function z1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:oo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ry(n){if(!n)return Jr;n=n._reactInternals;e:{if(Is(n)!==n||n.tag!==1)throw Error(_e(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Vn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(n.tag===1){var t=n.type;if(Vn(t))return rx(n,t,e)}return e}function sy(n,e,t,i,r,s,o,a,l){return n=rm(t,i,!0,n,r,s,o,a,l),n.context=ry(null),t=n.current,i=In(),r=$r(t),s=dr(i,r),s.callback=e??null,Yr(t,s,r),n.current.lanes=r,_l(n,r,i),Wn(n,i),n}function Yc(n,e,t,i){var r=e.current,s=In(),o=$r(r);return t=ry(t),e.context===null?e.context=t:e.pendingContext=t,e=dr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Yr(r,e,o),n!==null&&(Ni(n,r,o,s),Nu(n,r,o)),o}function gc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function cg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function sm(n,e){cg(n,e),(n=n.alternate)&&cg(n,e)}function B1(){return null}var oy=typeof reportError=="function"?reportError:function(n){console.error(n)};function om(n){this._internalRoot=n}qc.prototype.render=om.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(_e(409));Yc(n,e,null,null)};qc.prototype.unmount=om.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;As(function(){Yc(null,n,null,null)}),e[vr]=null}};function qc(n){this._internalRoot=n}qc.prototype.unstable_scheduleHydration=function(n){if(n){var e=O_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Dr.length&&e!==0&&e<Dr[t].priority;t++);Dr.splice(t,0,n),t===0&&B_(n)}};function am(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function $c(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function hg(){}function k1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=gc(o);s.call(u)}}var o=sy(e,i,n,0,null,!1,!1,"",hg);return n._reactRootContainer=o,n[vr]=o.current,Za(n.nodeType===8?n.parentNode:n),As(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=gc(l);a.call(u)}}var l=rm(n,0,!1,null,null,!1,!1,"",hg);return n._reactRootContainer=l,n[vr]=l.current,Za(n.nodeType===8?n.parentNode:n),As(function(){Yc(e,l,t,i)}),l}function Kc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=gc(o);a.call(l)}}Yc(e,o,n,r)}else o=k1(t,e,n,r,i);return gc(o)}U_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ma(e.pendingLanes);t!==0&&(Ap(e,t|1),Wn(e,Gt()),!(_t&6)&&(Io=Gt()+500,ts()))}break;case 13:As(function(){var i=_r(n,1);if(i!==null){var r=In();Ni(i,n,1,r)}}),sm(n,1)}};bp=function(n){if(n.tag===13){var e=_r(n,134217728);if(e!==null){var t=In();Ni(e,n,134217728,t)}sm(n,134217728)}};F_=function(n){if(n.tag===13){var e=$r(n),t=_r(n,e);if(t!==null){var i=In();Ni(t,n,e,i)}sm(n,e)}};O_=function(){return Et};z_=function(n,e){var t=Et;try{return Et=n,e()}finally{Et=t}};Bf=function(n,e,t){switch(e){case"input":if(Nf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Bc(i);if(!r)throw Error(_e(90));m_(i),Nf(i,r)}}}break;case"textarea":v_(n,t);break;case"select":e=t.value,e!=null&&yo(n,!!t.multiple,e,!1)}};E_=em;T_=As;var H1={usingClientEntryPoint:!1,Events:[yl,ho,Bc,S_,w_,em]},ra={findFiberByHostInstance:gs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},G1={bundleType:ra.bundleType,version:ra.version,rendererPackageName:ra.rendererPackageName,rendererConfig:ra.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Mr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=C_(n),n===null?null:n.stateNode},findFiberByHostInstance:ra.findFiberByHostInstance||B1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var kl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!kl.isDisabled&&kl.supportsFiber)try{Uc=kl.inject(G1),$i=kl}catch{}}ii.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=H1;ii.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!am(e))throw Error(_e(200));return z1(n,e,null,t)};ii.createRoot=function(n,e){if(!am(n))throw Error(_e(299));var t=!1,i="",r=oy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=rm(n,1,!1,null,null,t,!1,i,r),n[vr]=e.current,Za(n.nodeType===8?n.parentNode:n),new om(e)};ii.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(_e(188)):(n=Object.keys(n).join(","),Error(_e(268,n)));return n=C_(e),n=n===null?null:n.stateNode,n};ii.flushSync=function(n){return As(n)};ii.hydrate=function(n,e,t){if(!$c(e))throw Error(_e(200));return Kc(null,n,e,!0,t)};ii.hydrateRoot=function(n,e,t){if(!am(n))throw Error(_e(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=oy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=sy(e,null,n,1,t??null,r,!1,s,o),n[vr]=e.current,Za(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new qc(e)};ii.render=function(n,e,t){if(!$c(e))throw Error(_e(200));return Kc(null,n,e,!1,t)};ii.unmountComponentAtNode=function(n){if(!$c(n))throw Error(_e(40));return n._reactRootContainer?(As(function(){Kc(null,null,n,!1,function(){n._reactRootContainer=null,n[vr]=null})}),!0):!1};ii.unstable_batchedUpdates=em;ii.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!$c(t))throw Error(_e(200));if(n==null||n._reactInternals===void 0)throw Error(_e(38));return Kc(n,e,t,!1,i)};ii.version="18.3.1-next-f1338f8080-20240426";function ay(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ay)}catch(n){console.error(n)}}ay(),a_.exports=ii;var V1=a_.exports,ly,fg=V1;ly=fg.createRoot,fg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lm="187",W1=0,dg=1,X1=2,Bu=1,uy=2,wa=3,bs=0,wn=1,sn=2,Ms=0,Oa=1,sl=2,pg=3,mg=4,Y1=5,no=100,q1=101,$1=102,K1=103,Z1=104,J1=200,Q1=201,j1=202,ew=203,cy=204,hy=205,tw=206,nw=207,iw=208,rw=209,sw=210,ow=211,aw=212,lw=213,uw=214,_d=0,xd=1,yd=2,ol=3,Md=4,Sd=5,wd=6,Ed=7,Zc=0,cw=1,hw=2,pr=0,um=1,cm=2,hm=3,Jc=4,fm=5,dm=6,pm=7,fy=300,Do=301,al=302,Ih=303,Dh=304,ll=1e3,hr=1001,Td=1002,un=1003,fw=1004,Hl=1005,Mn=1006,Uh=1007,kr=1008,jn=1009,dy=1010,py=1011,ul=1012,mm=1013,Zi=1014,Ci=1015,Dn=1016,gm=1017,vm=1018,Uo=1020,my=35902,gy=35899,vy=1021,_y=1022,Ri=1023,Qr=1026,Hr=1027,_m=1028,xm=1029,Cs=1030,ym=1031,Mm=1033,ku=33776,Hu=33777,Gu=33778,Vu=33779,Ad=35840,bd=35841,Cd=35842,Rd=35843,Pd=36196,Ld=37492,Nd=37496,Id=37488,Dd=37489,vc=37490,Ud=37491,Fd=37808,Od=37809,zd=37810,Bd=37811,kd=37812,Hd=37813,Gd=37814,Vd=37815,Wd=37816,Xd=37817,Yd=37818,qd=37819,$d=37820,Kd=37821,Zd=36492,Jd=36494,Qd=36495,jd=36283,ep=36284,_c=36285,tp=36286,dw=3200,Fo=0,pw=1,Fr="",Jn="srgb",xc="srgb-linear",yc="linear",St="srgb",Fh=7680,mw=519,gw=512,vw=513,_w=514,xy=515,xw=516,yw=517,yy=518,My=519,Sy=35044,za=35048,gg="300 es",Pi=2e3,cl=2001;function Mw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sw(){const n=Mc("canvas");return n.style.display="block",n}const vg={};function Sc(...n){const e="THREE."+n.shift();console.log(e,...n)}function wy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=wy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=wy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wu(...n){const e=n.join(" ");e in vg||(vg[e]=!0,je(...n))}function ww(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Ew={[_d]:_d,[yd]:wd,[Md]:Md,[ol]:Sd,[xd]:xd,[wd]:yd,[Ed]:Ed,[Sd]:ol};class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oh=Math.PI/180,np=180/Math.PI;function ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Tw(n,e){return(n%e+e)%e}function zh(n,e,t){return(1-t)*n+t*e}function Aw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ey(n,e){if(e.constructor===Float32Array)return n;const t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ty(n,e){if(e.constructor===Float32Array)return n;const t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const qm=class qm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qm.prototype.isVector2=!0;let le=qm;class Di{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(h!==y||l!==f||u!==p||c!==g){let v=l*f+u*p+c*g+h*y;v<0&&(f=-f,p=-p,g=-g,y=-y,v=-v);let d=1-a;if(v<.9995){const m=Math.acos(v),_=Math.sin(m);d=Math.sin(d*m)/_,a=Math.sin(a*m)/_,l=l*d+f*a,u=u*d+p*a,c=c*d+g*a,h=h*d+y*a}else{l=l*d+f*a,u=u*d+p*a,c=c*d+g*a,h=h*d+y*a;const m=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=m,u*=m,c*=m,h*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+c*h+l*p-u*f,e[t+1]=l*g+c*f+u*h-a*p,e[t+2]=u*g+c*p+a*f-l*h,e[t+3]=c*g-a*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h-f*p*g;break;case"YXZ":this._x=f*c*h+u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h+f*p*g;break;case"ZXY":this._x=f*c*h-u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h-f*p*g;break;case"ZYX":this._x=f*c*h-u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h+f*p*g;break;case"YZX":this._x=f*c*h+u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h-f*p*g;break;case"XZY":this._x=f*c*h-u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h+f*p*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $m=class $m{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_g.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_g.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bh.copy(this).projectOnVector(e),this.sub(Bh)}reflect(e){return this.sub(Bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$m.prototype.isVector3=!0;let I=$m;const Bh=new I,_g=new Di,Km=class Km{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],g=i[8],y=r[0],v=r[3],d=r[6],m=r[1],_=r[4],M=r[7],w=r[2],E=r[5],x=r[8];return s[0]=o*y+a*m+l*w,s[3]=o*v+a*_+l*E,s[6]=o*d+a*M+l*x,s[1]=u*y+c*m+h*w,s[4]=u*v+c*_+h*E,s[7]=u*d+c*M+h*x,s[2]=f*y+p*m+g*w,s[5]=f*v+p*_+g*E,s[8]=f*d+p*M+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,p=u*s-o*l,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=h*y,e[1]=(r*u-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*l-u*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return Wu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return Wu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Km.prototype.isMatrix3=!0;let tt=Km;const kh=new tt,xg=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yg=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bw(){const n={enabled:!0,workingColorSpace:xc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(r.r=mr(r.r),r.g=mr(r.g),r.b=mr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(r.r=Ao(r.r),r.g=Ao(r.g),r.b=Ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fr?yc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xc]:{primaries:e,whitePoint:i,transfer:yc,toXYZ:xg,fromXYZ:yg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:xg,fromXYZ:yg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),n}const dt=bw();function mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Os;class Cw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Os===void 0&&(Os=Mc("canvas")),Os.width=e.width,Os.height=e.height;const r=Os.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=mr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rw=0;class Sm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rw++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Hh(r[o].image)):s.push(Hh(r[o]))}else s=Hh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let Pw=0;const Gh=new I;class En extends Ds{constructor(e=En.DEFAULT_IMAGE,t=En.DEFAULT_MAPPING,i=hr,r=hr,s=Mn,o=kr,a=Ri,l=jn,u=En.DEFAULT_ANISOTROPY,c=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pw++}),this.uuid=ns(),this.name="",this.source=new Sm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ll:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case Td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ll:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case Td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=fy;En.DEFAULT_ANISOTROPY=1;const Zm=class Zm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],g=l[9],y=l[2],v=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+v)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(u+1)/2,M=(p+1)/2,w=(d+1)/2,E=(c+f)/4,x=(h+y)/4,S=(g+v)/4;return _>M&&_>w?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=x/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=x/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(h-y)*(h-y)+(f-c)*(f-c));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(h-y)/m,this.z=(f-c)/m,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zm.prototype.isVector4=!0;let Ot=Zm;class Lw extends Ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new En({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Sm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Lw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ay extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nw extends En{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ic=class Ic{constructor(e,t,i,r,s,o,a,l,u,c,h,f,p,g,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,p,g,y,v)}set(e,t,i,r,s,o,a,l,u,c,h,f,p,g,y,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ic().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/zs.setFromMatrixColumn(e,0).length(),s=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*h,g=a*c,y=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+g*u,t[5]=f-y*u,t[9]=-a*l,t[2]=y-f*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,g=u*c,y=u*h;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,g=u*c,y=u*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*c,t[9]=y-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*h,g=a*c,y=a*h;t[0]=l*c,t[4]=g*u-p,t[8]=f*u+y,t[1]=l*h,t[5]=y*u+f,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,g=a*l,y=a*u;t[0]=l*c,t[4]=y-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+g,t[10]=f-y*h}else if(e.order==="XZY"){const f=o*l,p=o*u,g=a*l,y=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+y,t[5]=o*c,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*c,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iw,e,Dw)}lookAt(e,t,i){const r=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Er.crossVectors(i,qn),Er.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Er.crossVectors(i,qn)),Er.normalize(),Gl.crossVectors(qn,Er),r[0]=Er.x,r[4]=Gl.x,r[8]=qn.x,r[1]=Er.y,r[5]=Gl.y,r[9]=qn.y,r[2]=Er.z,r[6]=Gl.z,r[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],g=i[2],y=i[6],v=i[10],d=i[14],m=i[3],_=i[7],M=i[11],w=i[15],E=r[0],x=r[4],S=r[8],L=r[12],b=r[1],N=r[5],U=r[9],D=r[13],P=r[2],O=r[6],X=r[10],B=r[14],H=r[3],k=r[7],V=r[11],q=r[15];return s[0]=o*E+a*b+l*P+u*H,s[4]=o*x+a*N+l*O+u*k,s[8]=o*S+a*U+l*X+u*V,s[12]=o*L+a*D+l*B+u*q,s[1]=c*E+h*b+f*P+p*H,s[5]=c*x+h*N+f*O+p*k,s[9]=c*S+h*U+f*X+p*V,s[13]=c*L+h*D+f*B+p*q,s[2]=g*E+y*b+v*P+d*H,s[6]=g*x+y*N+v*O+d*k,s[10]=g*S+y*U+v*X+d*V,s[14]=g*L+y*D+v*B+d*q,s[3]=m*E+_*b+M*P+w*H,s[7]=m*x+_*N+M*O+w*k,s[11]=m*S+_*U+M*X+w*V,s[15]=m*L+_*D+M*B+w*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],g=e[3],y=e[7],v=e[11],d=e[15],m=l*p-u*f,_=a*p-u*h,M=a*f-l*h,w=o*p-u*c,E=o*f-l*c,x=o*h-a*c;return t*(y*m-v*_+d*M)-i*(g*m-v*w+d*E)+r*(g*_-y*w+d*x)-s*(g*M-y*E+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],g=e[12],y=e[13],v=e[14],d=e[15],m=t*a-i*o,_=t*l-r*o,M=t*u-s*o,w=i*l-r*a,E=i*u-s*a,x=r*u-s*l,S=c*y-h*g,L=c*v-f*g,b=c*d-p*g,N=h*v-f*y,U=h*d-p*y,D=f*d-p*v,P=m*D-_*U+M*N+w*b-E*L+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/P;return e[0]=(a*D-l*U+u*N)*O,e[1]=(r*U-i*D-s*N)*O,e[2]=(y*x-v*E+d*w)*O,e[3]=(f*E-h*x-p*w)*O,e[4]=(l*b-o*D-u*L)*O,e[5]=(t*D-r*b+s*L)*O,e[6]=(v*M-g*x-d*_)*O,e[7]=(c*x-f*M+p*_)*O,e[8]=(o*U-a*b+u*S)*O,e[9]=(i*b-t*U-s*S)*O,e[10]=(g*E-y*M+d*m)*O,e[11]=(h*M-c*E-p*m)*O,e[12]=(a*L-o*N-l*S)*O,e[13]=(t*N-i*L+r*S)*O,e[14]=(y*_-g*w-v*m)*O,e[15]=(c*w-h*_+f*m)*O,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,p=s*c,g=s*h,y=o*c,v=o*h,d=a*h,m=l*u,_=l*c,M=l*h,w=i.x,E=i.y,x=i.z;return r[0]=(1-(y+d))*w,r[1]=(p+M)*w,r[2]=(g-_)*w,r[3]=0,r[4]=(p-M)*E,r[5]=(1-(f+d))*E,r[6]=(v+m)*E,r[7]=0,r[8]=(g+_)*x,r[9]=(v-m)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=zs.set(r[0],r[1],r[2]).length();const a=zs.set(r[4],r[5],r[6]).length(),l=zs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Mi.copy(this);const u=1/o,c=1/a,h=1/l;return Mi.elements[0]*=u,Mi.elements[1]*=u,Mi.elements[2]*=u,Mi.elements[4]*=c,Mi.elements[5]*=c,Mi.elements[6]*=c,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===Pi)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===cl)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===Pi)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===cl)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ic.prototype.isMatrix4=!0;let xt=Ic;const zs=new I,Mi=new xt,Iw=new I(0,0,0),Dw=new I(1,1,1),Er=new I,Gl=new I,qn=new I,Mg=new xt,Sg=new Di;class Ji{constructor(e=0,t=0,i=0,r=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sg.setFromEuler(this),this.setFromQuaternion(Sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class by{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Uw=0;const wg=new I,Bs=new Di,tr=new xt,Vl=new I,sa=new I,Fw=new I,Ow=new Di,Eg=new I(1,0,0),Tg=new I(0,1,0),Ag=new I(0,0,1),bg={type:"added"},zw={type:"removed"},ks={type:"childadded",child:null},Vh={type:"childremoved",child:null};class Vt extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uw++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new I,t=new Ji,i=new Di,r=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new tt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new by,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Eg,e)}rotateY(e){return this.rotateOnAxis(Tg,e)}rotateZ(e){return this.rotateOnAxis(Ag,e)}translateOnAxis(e,t){return wg.copy(e).applyQuaternion(this.quaternion),this.position.add(wg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eg,e)}translateY(e){return this.translateOnAxis(Tg,e)}translateZ(e){return this.translateOnAxis(Ag,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vl.copy(e):Vl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(sa,Vl,this.up):tr.lookAt(Vl,sa,this.up),this.quaternion.setFromRotationMatrix(tr),r&&(tr.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(tr),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bg),ks.child=e,this.dispatchEvent(ks),ks.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zw),Vh.child=e,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bg),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,Fw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Ow,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vt.DEFAULT_UP=new I(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Hn extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bw={type:"move"};class Wh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const y of e.hand.values()){const v=t.getJointPose(y,i),d=this._getHandJoint(u,y);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&f>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Cy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function Xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ee{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Tw(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Xh(o,s,e+1/3),this.g=Xh(o,s,e),this.b=Xh(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Jn){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){const i=Cy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return dt.workingToColorSpace(xn.copy(this),e),Math.round(lt(xn.r*255,0,255))*65536+Math.round(lt(xn.g*255,0,255))*256+Math.round(lt(xn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(xn.copy(this),t);const i=xn.r,r=xn.g,s=xn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Jn){dt.workingToColorSpace(xn.copy(this),e);const t=xn.r,i=xn.g,r=xn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(Wl);const i=zh(Tr.h,Wl.h,t),r=zh(Tr.s,Wl.s,t),s=zh(Tr.l,Wl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new Ee;Ee.NAMES=Cy;class wm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new wm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Em extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Si=new I,nr=new I,Yh=new I,ir=new I,Hs=new I,Gs=new I,Cg=new I,qh=new I,$h=new I,Kh=new I,Zh=new Ot,Jh=new Ot,Qh=new Ot;class ui{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Si.subVectors(e,t),r.cross(Si);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Si.subVectors(r,t),nr.subVectors(i,t),Yh.subVectors(e,t);const o=Si.dot(Si),a=Si.dot(nr),l=Si.dot(Yh),u=nr.dot(nr),c=nr.dot(Yh),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-a*c)*f,g=(o*c-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ir.x),l.addScaledVector(o,ir.y),l.addScaledVector(a,ir.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Zh.setScalar(0),Jh.setScalar(0),Qh.setScalar(0),Zh.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,i),Qh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Zh,s.x),o.addScaledVector(Jh,s.y),o.addScaledVector(Qh,s.z),o}static isFrontFacing(e,t,i,r){return Si.subVectors(i,t),nr.subVectors(e,t),Si.cross(nr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Si.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ui.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Hs.subVectors(r,i),Gs.subVectors(s,i),qh.subVectors(e,i);const l=Hs.dot(qh),u=Gs.dot(qh);if(l<=0&&u<=0)return t.copy(i);$h.subVectors(e,r);const c=Hs.dot($h),h=Gs.dot($h);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Hs,o);Kh.subVectors(e,s);const p=Hs.dot(Kh),g=Gs.dot(Kh);if(g>=0&&p<=g)return t.copy(s);const y=p*u-l*g;if(y<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Gs,a);const v=c*g-p*h;if(v<=0&&h-c>=0&&p-g>=0)return Cg.subVectors(s,r),a=(h-c)/(h-c+(p-g)),t.copy(r).addScaledVector(Cg,a);const d=1/(v+y+f);return o=y*d,a=f*d,t.copy(i).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class is{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(s,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xl.copy(i.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),Yl.subVectors(this.max,oa),Vs.subVectors(e.a,oa),Ws.subVectors(e.b,oa),Xs.subVectors(e.c,oa),Ar.subVectors(Ws,Vs),br.subVectors(Xs,Ws),os.subVectors(Vs,Xs);let t=[0,-Ar.z,Ar.y,0,-br.z,br.y,0,-os.z,os.y,Ar.z,0,-Ar.x,br.z,0,-br.x,os.z,0,-os.x,-Ar.y,Ar.x,0,-br.y,br.x,0,-os.y,os.x,0];return!jh(t,Vs,Ws,Xs,Yl)||(t=[1,0,0,0,1,0,0,0,1],!jh(t,Vs,Ws,Xs,Yl))?!1:(ql.crossVectors(Ar,br),t=[ql.x,ql.y,ql.z],jh(t,Vs,Ws,Xs,Yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rr=[new I,new I,new I,new I,new I,new I,new I,new I],wi=new I,Xl=new is,Vs=new I,Ws=new I,Xs=new I,Ar=new I,br=new I,os=new I,oa=new I,Yl=new I,ql=new I,as=new I;function jh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){as.fromArray(n,s);const a=r.x*Math.abs(as.x)+r.y*Math.abs(as.y)+r.z*Math.abs(as.z),l=e.dot(as),u=t.dot(as),c=i.dot(as);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const qt=new I,$l=new le;let kw=0;class Ft extends Ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sy,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?Qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$l.fromBufferAttribute(this,t),$l.applyMatrix3(e),this.setXY(t,$l.x,$l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ey(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ty(e,this.array)}}class Ry extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Py extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Be extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Hw=new is,aa=new I,ef=new I;class Us{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);const t=aa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(aa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(ef)),this.expandByPoint(aa.copy(e.center).sub(ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gw=0;const oi=new xt,tf=new Vt,Ys=new I,$n=new is,la=new is,nn=new I;class pt extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gw++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mw(e)?Py:Ry)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return tf.lookAt(e),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];$n.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];la.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors($n.min,la.min),$n.expandByPoint(nn),nn.addVectors($n.max,la.max),$n.expandByPoint(nn)):($n.expandByPoint(la.min),$n.expandByPoint(la.max))}$n.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)nn.fromBufferAttribute(a,u),l&&(Ys.fromBufferAttribute(e,u),nn.add(Ys)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ft(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new I,l[L]=new I;const c=new I,h=new I,f=new I,p=new le,g=new le,y=new le,v=new I,d=new I;function m(L,b,N){u[L]=u[b]=u[N]=1,c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,N),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,b),y.fromBufferAttribute(s,N),h.sub(c),f.sub(c),g.sub(p),y.sub(p);const U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(v.copy(h).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(U),d.copy(f).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(U),a[L].add(v),a[b].add(v),a[N].add(v),l[L].add(d),l[b].add(d),l[N].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,b=_.length;L<b;++L){const N=_[L],U=N.start,D=N.count;for(let P=U,O=U+D;P<O;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new I,w=new I,E=new I,x=new I;function S(L){E.fromBufferAttribute(r,L),x.copy(E);const b=a[L];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),w.crossVectors(x,b);const U=w.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,U)}for(let L=0,b=i.count;L<b;++L)u[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new I,s=new I,o=new I,a=new I,l=new I,u=new I,c=new I,h=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),y=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let p=0,g=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*c;for(let d=0;d<c;d++)f[g++]=u[p++]}return new Ft(f,c,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sy,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Rg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Rg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Rg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ns()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Cn=new I;class wc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Qc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Sc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new wc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Sc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ey(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ty(e,this.data.array)}}const nf=new I,Ww=new I,Xw=new tt;class Ir{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=nf.subVectors(i,t).cross(Ww.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(nf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Xw.getNormalMatrix(e),r=this.coplanarPoint(nf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Yw=0;class Ui extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yw++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Oa,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cy,this.blendDst=hy,this.blendEquation=no,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fh,this.stencilZFail=Fh,this.stencilZPass=Fh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ir().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Tm extends Ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qs;const ua=new I,$s=new I,Ks=new I,Zs=new le,ca=new le,Ly=new xt,Kl=new I,ha=new I,Zl=new I,Pg=new le,rf=new le,Lg=new le;class Ny extends Vt{constructor(e=new Tm){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vw(t,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new wc(i,3,0,!1)),qs.setAttribute("uv",new wc(i,2,3,!1))}this.geometry=qs,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Ly.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ks.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Jl(Kl.set(-.5,-.5,0),Ks,o,$s,r,s),Jl(ha.set(.5,-.5,0),Ks,o,$s,r,s),Jl(Zl.set(.5,.5,0),Ks,o,$s,r,s),Pg.set(0,0),rf.set(1,0),Lg.set(1,1);let a=e.ray.intersectTriangle(Kl,ha,Zl,!1,ua);if(a===null&&(Jl(ha.set(-.5,.5,0),Ks,o,$s,r,s),rf.set(0,1),a=e.ray.intersectTriangle(Kl,Zl,ha,!1,ua),a===null))return;const l=e.ray.origin.distanceTo(ua);l<e.near||l>e.far||t.push({distance:l,point:ua.clone(),uv:ui.getInterpolation(ua,Kl,ha,Zl,Pg,rf,Lg,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Jl(n,e,t,i,r,s){Zs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ca.x=s*Zs.x-r*Zs.y,ca.y=r*Zs.x+s*Zs.y):ca.copy(Zs),n.copy(e),n.x+=ca.x,n.y+=ca.y,n.applyMatrix4(Ly)}const sr=new I,sf=new I,Ql=new I,jl=new I;class Am{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){sf.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),jl.copy(this.origin).sub(sf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ql),a=jl.dot(this.direction),l=-jl.dot(Ql),u=jl.lengthSq(),c=Math.abs(1-o*o);let h,f,p,g;if(c>0)if(h=o*l-a,f=o*a-l,g=s*c,h>=0)if(f>=-g)if(f<=g){const y=1/c;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(sf).addScaledVector(Ql,f),p}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);const i=sr.dot(this.direction),r=sr.dot(sr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,g=t.x-o.x,y=t.y-o.y,v=t.z-o.z,d=i.x-o.x,m=i.y-o.y,_=i.z-o.z,M=Math.abs(l),w=Math.abs(u),E=Math.abs(c);let x,S,L,b,N,U,D,P,O,X,B,H;if(M>=w&&M>=E?(L=l,U=h,O=g,H=d,l>=0?(x=u,S=c,b=f,N=p,D=y,P=v,X=m,B=_):(x=c,S=u,b=p,N=f,D=v,P=y,X=_,B=m)):w>=E?(L=u,U=f,O=y,H=m,u>=0?(x=c,S=l,b=p,N=h,D=v,P=g,X=_,B=d):(x=l,S=c,b=h,N=p,D=g,P=v,X=d,B=_)):(L=c,U=p,O=v,H=_,c>=0?(x=l,S=u,b=h,N=f,D=g,P=y,X=d,B=m):(x=u,S=l,b=f,N=h,D=y,P=g,X=m,B=d)),L===0)return null;const k=x/L,V=S/L,q=1/L,ae=b-k*U,Ue=N-V*U,Q=D-k*O,de=P-V*O,Ce=X-k*H,xe=B-V*H,ve=Ce*de-xe*Q,He=ae*xe-Ue*Ce,st=Q*Ue-de*ae;if(r){if(ve<0||He<0||st<0)return null}else if((ve<0||He<0||st<0)&&(ve>0||He>0||st>0))return null;const Ge=ve+He+st;if(Ge===0)return null;const pe=q*(ve*U+He*O+st*H);return(Ge>0?pe<0:pe>0)?null:this.at(pe/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oo extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ng=new xt,ls=new Am,eu=new Us,Ig=new I,tu=new I,nu=new I,iu=new I,of=new I,ru=new I,Dg=new I,su=new I;class nt extends Vt{constructor(e=new pt,t=new Oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ru.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(of.fromBufferAttribute(h,e),o?ru.addScaledVector(of,c):ru.addScaledVector(of.sub(t),c))}t.add(ru)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),eu.copy(i.boundingSphere),eu.applyMatrix4(s),ls.copy(e.ray).recast(e.near),!(eu.containsPoint(ls.origin)===!1&&(ls.intersectSphere(eu,Ig)===null||ls.origin.distanceToSquared(Ig)>(e.far-e.near)**2))&&(Ng.copy(s).invert(),ls.copy(e.ray).applyMatrix4(Ng),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const v=f[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,w=_;M<w;M+=3){const E=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);r=ou(this,d,e,i,u,c,h,E,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=g,d=y;v<d;v+=3){const m=a.getX(v),_=a.getX(v+1),M=a.getX(v+2);r=ou(this,o,e,i,u,c,h,m,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const v=f[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,w=_;M<w;M+=3){const E=M,x=M+1,S=M+2;r=ou(this,d,e,i,u,c,h,E,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=g,d=y;v<d;v+=3){const m=v,_=v+1,M=v+2;r=ou(this,o,e,i,u,c,h,m,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function qw(n,e,t,i,r,s,o,a){let l;if(e.side===wn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===bs,a),l===null)return null;su.copy(a),su.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(su);return u<t.near||u>t.far?null:{distance:u,point:su.clone(),object:n}}function ou(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,tu),n.getVertexPosition(l,nu),n.getVertexPosition(u,iu);const c=qw(n,e,t,i,tu,nu,iu,Dg);if(c){const h=new I;ui.getBarycoord(Dg,tu,nu,iu,h),r&&(c.uv=ui.getInterpolatedAttribute(r,a,l,u,h,new le)),s&&(c.uv1=ui.getInterpolatedAttribute(s,a,l,u,h,new le)),o&&(c.normal=ui.getInterpolatedAttribute(o,a,l,u,h,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new I,materialIndex:0};ui.getNormal(tu,nu,iu,f.normal),c.face=f,c.barycoord=h}return c}class bm extends En{constructor(e=null,t=1,i=1,r,s,o,a,l,u=un,c=un,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zo extends Ft{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Js=new xt,Ug=new xt,au=[],Fg=new is,$w=new xt,fa=new nt,da=new Us;class Vi extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,$w)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Fg.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Fg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),da.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),e.ray.intersectsSphere(da)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Js),Ug.multiplyMatrices(i,Js),fa.matrixWorld=Ug,fa.raycast(e,au);for(let o=0,a=au.length;o<a;o++){const l=au[o];l.instanceId=s,l.object=this,t.push(l)}au.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new bm(new Float32Array(r*this.count),r,this.count,_m,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const us=new Us,Kw=new le(.5,.5),lu=new I;class hl{constructor(e=new Ir,t=new Ir,i=new Ir,r=new Ir,s=new Ir,o=new Ir){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],g=s[8],y=s[9],v=s[10],d=s[11],m=s[12],_=s[13],M=s[14],w=s[15];if(r[0].setComponents(u-o,p-c,d-g,w-m).normalize(),r[1].setComponents(u+o,p+c,d+g,w+m).normalize(),r[2].setComponents(u+a,p+h,d+y,w+_).normalize(),r[3].setComponents(u-a,p-h,d-y,w-_).normalize(),i)r[4].setComponents(l,f,v,M).normalize(),r[5].setComponents(u-l,p-f,d-v,w-M).normalize();else if(r[4].setComponents(u-l,p-f,d-v,w-M).normalize(),t===Pi)r[5].setComponents(u+l,p+f,d+v,w+M).normalize();else if(t===cl)r[5].setComponents(l,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);const t=Kw.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(lu.x=r.normal.x>0?e.max.x:e.min.x,lu.y=r.normal.y>0?e.max.y:e.min.y,lu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Og=new xt;class Cm{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Og.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new hl),i[r].setFromProjectionMatrix(Og,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Cm().copy(this)}}class Zw extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ec=new I,Tc=new I,zg=new xt,pa=new Am,uu=new Us,af=new I,Bg=new I;class Jw extends Vt{constructor(e=new pt,t=new Zw){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ec.fromBufferAttribute(t,r-1),Tc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ec.distanceTo(Tc);e.setAttribute("lineDistance",new Be(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uu.copy(i.boundingSphere),uu.applyMatrix4(r),uu.radius+=s,e.ray.intersectsSphere(uu)===!1)return;zg.copy(r).invert(),pa.copy(e.ray).applyMatrix4(zg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const p=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let y=p,v=g-1;y<v;y+=u){const d=c.getX(y),m=c.getX(y+1),_=cu(this,e,pa,l,d,m,y);_&&t.push(_)}if(this.isLineLoop){const y=c.getX(g-1),v=c.getX(p),d=cu(this,e,pa,l,y,v,g-1);d&&t.push(d)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=p,v=g-1;y<v;y+=u){const d=cu(this,e,pa,l,y,y+1,y);d&&t.push(d)}if(this.isLineLoop){const y=cu(this,e,pa,l,g-1,p,g-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function cu(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Ec.fromBufferAttribute(a,r),Tc.fromBufferAttribute(a,s),t.distanceSqToSegment(Ec,Tc,af,Bg)>i)return;af.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(af);if(!(u<e.near||u>e.far))return{distance:u,point:Bg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const kg=new I,Hg=new I;class Qw extends Jw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)kg.fromBufferAttribute(t,r),Hg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+kg.distanceTo(Hg);e.setAttribute("lineDistance",new Be(i,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jw extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gg=new xt,ip=new Am,hu=new Us,fu=new I;class Vg extends Vt{constructor(e=new pt,t=new jw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hu.copy(i.boundingSphere),hu.applyMatrix4(r),hu.radius+=s,e.ray.intersectsSphere(hu)===!1)return;Gg.copy(r).invert(),ip.copy(e.ray).applyMatrix4(Gg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,y=p;g<y;g++){const v=u.getX(g);fu.fromBufferAttribute(h,v),Wg(fu,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,y=p;g<y;g++)fu.fromBufferAttribute(h,g),Wg(fu,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wg(n,e,t,i,r,s,o){const a=ip.distanceSqToPoint(n);if(a<t){const l=new I;ip.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Iy extends En{constructor(e=[],t=Do,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class eE extends En{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bo extends En{constructor(e,t,i=Zi,r,s,o,a=un,l=un,u,c=Qr,h=1){if(c!==Qr&&c!==Hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Dy extends Bo{constructor(e,t=Zi,i=Do,r,s,o=un,a=un,l,u=Qr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Uy extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ci extends pt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2));function g(y,v,d,m,_,M,w,E,x,S,L){const b=M/x,N=w/S,U=M/2,D=w/2,P=E/2,O=x+1,X=S+1;let B=0,H=0;const k=new I;for(let V=0;V<X;V++){const q=V*N-D;for(let ae=0;ae<O;ae++){const Ue=ae*b-U;k[y]=Ue*m,k[v]=q*_,k[d]=P,u.push(k.x,k.y,k.z),k[y]=0,k[v]=0,k[d]=E>0?1:-1,c.push(k.x,k.y,k.z),h.push(ae/x),h.push(1-V/S),B+=1}}for(let V=0;V<S;V++)for(let q=0;q<x;q++){const ae=f+q+O*V,Ue=f+q+O*(V+1),Q=f+(q+1)+O*(V+1),de=f+(q+1)+O*V;l.push(ae,Ue,de),l.push(Ue,Q,de),H+=6}a.addGroup(p,H,L),p+=H,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Rm extends pt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=i*2+s,y=r+1,v=new I,d=new I;for(let m=0;m<=g;m++){let _=0,M=0,w=0,E=0;if(m<=i){const L=m/i,b=L*Math.PI/2;M=-c-e*Math.cos(b),w=e*Math.sin(b),E=-e*Math.cos(b),_=L*h}else if(m<=i+s){const L=(m-i)/s;M=-c+L*t,w=e,E=0,_=h+L*f}else{const L=(m-i-s)/i,b=L*Math.PI/2;M=c+e*Math.sin(b),w=e*Math.cos(b),E=e*Math.sin(b),_=h+f+L*h}const x=Math.max(0,Math.min(1,_/p));let S=0;m===0?S=.5/r:m===g&&(S=-.5/r);for(let L=0;L<=r;L++){const b=L/r,N=b*Math.PI*2,U=Math.sin(N),D=Math.cos(N);d.x=-w*D,d.y=M,d.z=w*U,a.push(d.x,d.y,d.z),v.set(-w*D,E,w*U),v.normalize(),l.push(v.x,v.y,v.z),u.push(b+S,x)}if(m>0){const L=(m-1)*y;for(let b=0;b<r;b++){const N=L+b,U=L+b+1,D=m*y+b,P=m*y+b+1;o.push(N,U,D),o.push(U,P,D)}}}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class jc extends pt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new I,c=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class yr extends pt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let g=0;const y=[],v=i/2;let d=0;m(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(p,2));function m(){const M=new I,w=new I;let E=0;const x=(t-e)/i;for(let S=0;S<=s;S++){const L=[],b=S/s,N=b*(t-e)+e;for(let U=0;U<=r;U++){const D=U/r,P=D*l+a,O=Math.sin(P),X=Math.cos(P);w.x=N*O,w.y=-b*i+v,w.z=N*X,h.push(w.x,w.y,w.z),M.set(O,x,X).normalize(),f.push(M.x,M.y,M.z),p.push(D,1-b),L.push(g++)}y.push(L)}for(let S=0;S<r;S++)for(let L=0;L<s;L++){const b=y[L][S],N=y[L+1][S],U=y[L+1][S+1],D=y[L][S+1];(e>0||L!==0)&&(c.push(b,N,D),E+=3),(t>0||L!==s-1)&&(c.push(N,U,D),E+=3)}u.addGroup(d,E,0),d+=E}function _(M){const w=g,E=new le,x=new I;let S=0;const L=M===!0?e:t,b=M===!0?1:-1;for(let U=1;U<=r;U++)h.push(0,v*b,0),f.push(0,b,0),p.push(.5,.5),g++;const N=g;for(let U=0;U<=r;U++){const P=U/r*l+a,O=Math.cos(P),X=Math.sin(P);x.x=L*X,x.y=v*b,x.z=L*O,h.push(x.x,x.y,x.z),f.push(0,b,0),E.x=O*.5+.5,E.y=X*.5*b+.5,p.push(E.x,E.y),g++}for(let U=0;U<r;U++){const D=w+U,P=N+U;M===!0?c.push(P,P+1,D):c.push(P+1,P,D),S+=3}u.addGroup(d,S,M===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pm extends yr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Pm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lm extends pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(s.slice(),3)),this.setAttribute("uv",new Be(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new I,M=new I,w=new I;for(let E=0;E<t.length;E+=3)p(t[E+0],_),p(t[E+1],M),p(t[E+2],w),l(_,M,w,m)}function l(m,_,M,w){const E=w+1,x=[];for(let S=0;S<=E;S++){x[S]=[];const L=m.clone().lerp(M,S/E),b=_.clone().lerp(M,S/E),N=E-S;for(let U=0;U<=N;U++)U===0&&S===E?x[S][U]=L:x[S][U]=L.clone().lerp(b,U/N)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){const b=Math.floor(L/2);L%2===0?(f(x[S][b+1]),f(x[S+1][b]),f(x[S][b])):(f(x[S][b+1]),f(x[S+1][b+1]),f(x[S+1][b]))}}function u(m){const _=new I;for(let M=0;M<s.length;M+=3)_.x=s[M+0],_.y=s[M+1],_.z=s[M+2],_.normalize().multiplyScalar(m),s[M+0]=_.x,s[M+1]=_.y,s[M+2]=_.z}function c(){const m=new I;for(let _=0;_<s.length;_+=3){m.x=s[_+0],m.y=s[_+1],m.z=s[_+2];const M=v(m)/2/Math.PI+.5,w=d(m)/Math.PI+.5;o.push(M,1-w)}g(),h()}function h(){for(let m=0;m<o.length;m+=6){const _=o[m+0],M=o[m+2],w=o[m+4],E=Math.max(_,M,w),x=Math.min(_,M,w);E>.9&&x<.1&&(_<.2&&(o[m+0]+=1),M<.2&&(o[m+2]+=1),w<.2&&(o[m+4]+=1))}}function f(m){s.push(m.x,m.y,m.z)}function p(m,_){const M=m*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function g(){const m=new I,_=new I,M=new I,w=new I,E=new le,x=new le,S=new le;for(let L=0,b=0;L<s.length;L+=9,b+=6){m.set(s[L+0],s[L+1],s[L+2]),_.set(s[L+3],s[L+4],s[L+5]),M.set(s[L+6],s[L+7],s[L+8]),E.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(m).add(_).add(M).divideScalar(3);const N=v(w);y(E,b+0,m,N),y(x,b+2,_,N),y(S,b+4,M,N)}}function y(m,_,M,w){w<0&&m.x===1&&(o[_]=m.x-1),M.x===0&&M.z===0&&(o[_]=w/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lm(e.vertices,e.indices,e.radius,e.detail)}}class Qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(o-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new le:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new I,r=[],s=[],o=[],a=new I,l=new xt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(lt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(lt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Nm extends Qi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class tE extends Nm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Im(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,p*=c,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Xg=new I,Yg=new I,lf=new Im,uf=new Im,cf=new Im;class Dm extends Qi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Yg.subVectors(r[0],r[1]).add(r[0]),u=Yg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Xg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Xg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(c),p);y<1e-4&&(y=1),g<1e-4&&(g=y),v<1e-4&&(v=y),lf.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,g,y,v),uf.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,g,y,v),cf.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,g,y,v)}else this.curveType==="catmullrom"&&(lf.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),uf.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),cf.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(lf.calc(l),uf.calc(l),cf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function qg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function nE(n,e){const t=1-n;return t*t*e}function iE(n,e){return 2*(1-n)*n*e}function rE(n,e){return n*n*e}function Ba(n,e,t,i){return nE(n,e)+iE(n,t)+rE(n,i)}function sE(n,e){const t=1-n;return t*t*t*e}function oE(n,e){const t=1-n;return 3*t*t*n*e}function aE(n,e){return 3*(1-n)*n*n*e}function lE(n,e){return n*n*n*e}function ka(n,e,t,i,r){return sE(n,e)+oE(n,t)+aE(n,i)+lE(n,r)}class Fy extends Qi{constructor(e=new le,t=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new le){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ka(e,r.x,s.x,o.x,a.x),ka(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uE extends Qi{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ka(e,r.x,s.x,o.x,a.x),ka(e,r.y,s.y,o.y,a.y),ka(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Oy extends Qi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cE extends Qi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zy extends Qi{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ba(e,r.x,s.x,o.x),Ba(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class By extends Qi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ba(e,r.x,s.x,o.x),Ba(e,r.y,s.y,o.y),Ba(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ky extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(qg(a,l.x,u.x,c.x,h.x),qg(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new le().fromArray(r))}return this}}var Ac=Object.freeze({__proto__:null,ArcCurve:tE,CatmullRomCurve3:Dm,CubicBezierCurve:Fy,CubicBezierCurve3:uE,EllipseCurve:Nm,LineCurve:Oy,LineCurve3:cE,QuadraticBezierCurve:zy,QuadraticBezierCurve3:By,SplineCurve:ky});class hE extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Ac[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class rp extends hE{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Oy(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new zy(this.currentPoint.clone(),new le(e,t),new le(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Fy(this.currentPoint.clone(),new le(e,t),new le(i,r),new le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ky(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Nm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class eh extends rp{constructor(e){super(e),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new rp().fromJSON(r))}return this}}function fE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Hy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=vE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],g=n[f+1];p<a&&(a=p),g<l&&(l=g),p>c&&(c=p),g>h&&(h=g)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return fl(s,o,t,a,l,u,0),o}function Hy(n,e,t,i,r){let s;if(r===CE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=$g(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=$g(o/i|0,n[o],n[o+1],s);return s&&ko(s,s.next)&&(pl(s),s=s.next),s}function Rs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ko(t,t.next)||zt(t.prev,t,t.next)===0)){if(pl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function fl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&SE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?pE(n,i,r,s):dE(n)){e.push(l.i,n.i,u.i),pl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=mE(Rs(n),e),fl(n,e,t,i,r,s,2)):o===2&&gE(n,e,t,i,r,s):fl(Rs(n),e,t,i,r,s,1);break}}}function dE(n){const e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=f&&g.y>=h&&g.y<=p&&Ea(r,a,s,l,o,u,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function pE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(zt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,p=Math.min(a,l,u),g=Math.min(c,h,f),y=Math.max(a,l,u),v=Math.max(c,h,f),d=sp(p,g,e,t,i),m=sp(y,v,e,t,i);let _=n.prevZ,M=n.nextZ;for(;_&&_.z>=d&&M&&M.z<=m;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&Ea(a,c,l,h,u,f,_.x,_.y)&&zt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=y&&M.y>=g&&M.y<=v&&M!==r&&M!==o&&Ea(a,c,l,h,u,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&Ea(a,c,l,h,u,f,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=m;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=v&&M!==r&&M!==o&&Ea(a,c,l,h,u,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function mE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!ko(i,r)&&Vy(i,t,t.next,r)&&dl(i,r)&&dl(r,i)&&(e.push(i.i,t.i,r.i),pl(t),pl(t.next),t=n=r),t=t.next}while(t!==n);return Rs(t)}function gE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&TE(o,a)){let l=Wy(o,a);o=Rs(o,o.next),l=Rs(l,l.next),fl(o,e,t,i,r,s,0),fl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function vE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=Hy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(EE(u))}r.sort(_E);for(let s=0;s<r.length;s++)t=xE(r[s],t);return t}function _E(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function xE(n,e){const t=yE(n,e);if(!t)return e;const i=Wy(t,n);return Rs(i,i.next),Rs(t,t.next)}function yE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(ko(n,t))return t;do{if(ko(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Gy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);dl(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&ME(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function ME(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function SE(n,e,t,i){let r=n;do r.z===0&&(r.z=sp(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,wE(r)}function wE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function sp(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function EE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Gy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ea(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Gy(n,e,t,i,r,s,o,a)}function TE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!AE(n,e)&&(dl(n,e)&&dl(e,n)&&bE(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||ko(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ko(n,e){return n.x===e.x&&n.y===e.y}function Vy(n,e,t,i){const r=pu(zt(n,e,t)),s=pu(zt(n,e,i)),o=pu(zt(t,i,n)),a=pu(zt(t,i,e));return!!(r!==s&&o!==a||r===0&&du(n,t,e)||s===0&&du(n,i,e)||o===0&&du(t,n,i)||a===0&&du(t,e,i))}function du(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function pu(n){return n>0?1:n<0?-1:0}function AE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Vy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function dl(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function bE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Wy(n,e){const t=op(n.i,n.x,n.y),i=op(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function $g(n,e,t,i){const r=op(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function pl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function op(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function CE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class RE{static triangulate(e,t,i=2){return fE(e,t,i)}}class fr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return fr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Kg(e),Zg(i,e);let o=e.length;t.forEach(Kg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Zg(i,t[l]);const a=RE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Kg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Zg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Um extends pt{constructor(e=new eh([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new Be(r,3)),this.setAttribute("uv",new Be(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:PE;let _,M=!1,w,E,x,S;if(d){_=d.getSpacedPoints(c),M=!0,f=!1;const K=d.isCatmullRomCurve3?d.closed:!1;w=d.computeFrenetFrames(c,K),E=new I,x=new I,S=new I}f||(v=0,p=0,g=0,y=0);const L=a.extractPoints(u);let b=L.shape;const N=L.holes;if(!fr.isClockWise(b)){b=b.reverse();for(let K=0,se=N.length;K<se;K++){const ne=N[K];fr.isClockWise(ne)&&(N[K]=ne.reverse())}}function D(K){const ne=10000000000000001e-36;let ue=K[0];for(let ge=1;ge<=K.length;ge++){const $e=ge%K.length,Pe=K[$e],Ze=Pe.x-ue.x,Qe=Pe.y-ue.y,De=Ze*Ze+Qe*Qe,C=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(ue.x),Math.abs(ue.y)),Ae=ne*C*C;if(De<=Ae){K.splice($e,1),ge--;continue}ue=Pe}}D(b),N.forEach(D);const P=N.length,O=b;for(let K=0;K<P;K++){const se=N[K];b=b.concat(se)}function X(K,se,ne){return se||gt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(se,ne)}const B=b.length;function H(K,se,ne){let ue,ge,$e;const Pe=K.x-se.x,Ze=K.y-se.y,Qe=ne.x-K.x,De=ne.y-K.y,C=Pe*Pe+Ze*Ze,Ae=Pe*De-Ze*Qe;if(Math.abs(Ae)>Number.EPSILON){const Le=Math.sqrt(C),et=Math.sqrt(Qe*Qe+De*De),Te=se.x-Ze/Le,yt=se.y+Pe/Le,ke=ne.x-De/et,Je=ne.y+Qe/et,R=((ke-Te)*De-(Je-yt)*Qe)/(Pe*De-Ze*Qe);ue=Te+Pe*R-K.x,ge=yt+Ze*R-K.y;const T=ue*ue+ge*ge;if(T<=2)return new le(ue,ge);$e=Math.sqrt(T/2)}else{let Le=!1;Pe>Number.EPSILON?Qe>Number.EPSILON&&(Le=!0):Pe<-Number.EPSILON?Qe<-Number.EPSILON&&(Le=!0):Math.sign(Ze)===Math.sign(De)&&(Le=!0),Le?(ue=-Ze,ge=Pe,$e=Math.sqrt(C)):(ue=Pe,ge=Ze,$e=Math.sqrt(C/2))}return new le(ue/$e,ge/$e)}const k=[];for(let K=0,se=O.length,ne=se-1,ue=K+1;K<se;K++,ne++,ue++)ne===se&&(ne=0),ue===se&&(ue=0),k[K]=H(O[K],O[ne],O[ue]);const V=[];let q,ae=k.concat();for(let K=0,se=P;K<se;K++){const ne=N[K];q=[];for(let ue=0,ge=ne.length,$e=ge-1,Pe=ue+1;ue<ge;ue++,$e++,Pe++)$e===ge&&($e=0),Pe===ge&&(Pe=0),q[ue]=H(ne[ue],ne[$e],ne[Pe]);V.push(q),ae=ae.concat(q)}let Ue;if(v===0)Ue=fr.triangulateShape(O,N);else{const K=[],se=[];for(let ne=0;ne<v;ne++){const ue=ne/v,ge=p*Math.cos(ue*Math.PI/2),$e=g*Math.sin(ue*Math.PI/2)+y;for(let Pe=0,Ze=O.length;Pe<Ze;Pe++){const Qe=X(O[Pe],k[Pe],$e);He(Qe.x,Qe.y,-ge),ue===0&&K.push(Qe)}for(let Pe=0,Ze=P;Pe<Ze;Pe++){const Qe=N[Pe];q=V[Pe];const De=[];for(let C=0,Ae=Qe.length;C<Ae;C++){const Le=X(Qe[C],q[C],$e);He(Le.x,Le.y,-ge),ue===0&&De.push(Le)}ue===0&&se.push(De)}}Ue=fr.triangulateShape(K,se)}const Q=Ue.length,de=g+y;for(let K=0;K<B;K++){const se=f?X(b[K],ae[K],de):b[K];M?(x.copy(w.normals[0]).multiplyScalar(se.x),E.copy(w.binormals[0]).multiplyScalar(se.y),S.copy(_[0]).add(x).add(E),He(S.x,S.y,S.z)):He(se.x,se.y,0)}for(let K=1;K<=c;K++)for(let se=0;se<B;se++){const ne=f?X(b[se],ae[se],de):b[se];M?(x.copy(w.normals[K]).multiplyScalar(ne.x),E.copy(w.binormals[K]).multiplyScalar(ne.y),S.copy(_[K]).add(x).add(E),He(S.x,S.y,S.z)):He(ne.x,ne.y,h/c*K)}for(let K=v-1;K>=0;K--){const se=K/v,ne=p*Math.cos(se*Math.PI/2),ue=g*Math.sin(se*Math.PI/2)+y;for(let ge=0,$e=O.length;ge<$e;ge++){const Pe=X(O[ge],k[ge],ue);He(Pe.x,Pe.y,h+ne)}for(let ge=0,$e=N.length;ge<$e;ge++){const Pe=N[ge];q=V[ge];for(let Ze=0,Qe=Pe.length;Ze<Qe;Ze++){const De=X(Pe[Ze],q[Ze],ue);M?He(De.x,De.y+_[c-1].y,_[c-1].x+ne):He(De.x,De.y,h+ne)}}}Ce(),xe();function Ce(){const K=r.length/3;if(f){let se=0,ne=B*se;for(let ue=0;ue<Q;ue++){const ge=Ue[ue];st(ge[2]+ne,ge[1]+ne,ge[0]+ne)}se=c+v*2,ne=B*se;for(let ue=0;ue<Q;ue++){const ge=Ue[ue];st(ge[0]+ne,ge[1]+ne,ge[2]+ne)}}else{for(let se=0;se<Q;se++){const ne=Ue[se];st(ne[2],ne[1],ne[0])}for(let se=0;se<Q;se++){const ne=Ue[se];st(ne[0]+B*c,ne[1]+B*c,ne[2]+B*c)}}i.addGroup(K,r.length/3-K,0)}function xe(){const K=r.length/3;let se=0;ve(O,se),se+=O.length;for(let ne=0,ue=N.length;ne<ue;ne++){const ge=N[ne];ve(ge,se),se+=ge.length}i.addGroup(K,r.length/3-K,1)}function ve(K,se){let ne=K.length;for(;--ne>=0;){const ue=ne;let ge=ne-1;ge<0&&(ge=K.length-1);for(let $e=0,Pe=c+v*2;$e<Pe;$e++){const Ze=B*$e,Qe=B*($e+1),De=se+ue+Ze,C=se+ge+Ze,Ae=se+ge+Qe,Le=se+ue+Qe;Ge(De,C,Ae,Le)}}}function He(K,se,ne){l.push(K),l.push(se),l.push(ne)}function st(K,se,ne){pe(K),pe(se),pe(ne);const ue=r.length/3,ge=m.generateTopUV(i,r,ue-3,ue-2,ue-1);Re(ge[0]),Re(ge[1]),Re(ge[2])}function Ge(K,se,ne,ue){pe(K),pe(se),pe(ue),pe(se),pe(ne),pe(ue);const ge=r.length/3,$e=m.generateSideWallUV(i,r,ge-6,ge-3,ge-2,ge-1);Re($e[0]),Re($e[1]),Re($e[3]),Re($e[1]),Re($e[2]),Re($e[3])}function pe(K){r.push(l[K*3+0]),r.push(l[K*3+1]),r.push(l[K*3+2])}function Re(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return LE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ac[r.type]().fromJSON(r)),new Um(i,e.options)}}const PE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new le(s,o),new le(a,l),new le(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],y=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new le(o,1-l),new le(u,1-h),new le(f,1-g),new le(y,1-d)]:[new le(a,1-l),new le(c,1-h),new le(p,1-g),new le(v,1-d)]}};function LE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Fm extends Lm{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fm(e.radius,e.detail)}}class bc extends pt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new I,f=new le,p=new I,g=new I,y=new I;let v=0,d=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let m=0;m<=t;m++){const _=i+m*c*r,M=Math.sin(_),w=Math.cos(_);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*M,h.y=e[E].y,h.z=e[E].x*w,o.push(h.x,h.y,h.z),f.x=m/t,f.y=E/(e.length-1),a.push(f.x,f.y);const x=l[3*E+0]*M,S=l[3*E+1],L=l[3*E+0]*w;u.push(x,S,L)}}for(let m=0;m<t;m++)for(let _=0;_<e.length-1;_++){const M=_+m*e.length,w=M,E=M+e.length,x=M+e.length+1,S=M+1;s.push(w,E,S),s.push(x,S,E)}this.setIndex(s),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bc(e.points,e.segments,e.phiStart,e.phiLength)}}class th extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,p=[],g=[],y=[],v=[];for(let d=0;d<c;d++){const m=d*f-o;for(let _=0;_<u;_++){const M=_*h-s;g.push(M,-m,0),y.push(0,0,1),v.push(_/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const _=m+u*d,M=m+u*(d+1),w=m+1+u*(d+1),E=m+1+u*d;p.push(_,M,E),p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(y,3)),this.setAttribute("uv",new Be(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new th(e.width,e.height,e.widthSegments,e.heightSegments)}}class Om extends pt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const f=(t-e)/r,p=new I,g=new le;for(let y=0;y<=r;y++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),u.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,c.push(g.x,g.y)}h+=f}for(let y=0;y<r;y++){const v=y*(i+1);for(let d=0;d<i;d++){const m=d+v,_=m,M=m+i+1,w=m+i+2,E=m+1;a.push(_,M,E),a.push(M,w,E)}}this.setIndex(a),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Om(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zm extends pt{constructor(e=new eh([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(s,3)),this.setAttribute("uv",new Be(o,2));function u(c){const h=r.length/3,f=c.extractPoints(t);let p=f.shape;const g=f.holes;fr.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,d=g.length;v<d;v++){const m=g[v];fr.isClockWise(m)===!0&&(g[v]=m.reverse())}const y=fr.triangulateShape(p,g);for(let v=0,d=g.length;v<d;v++){const m=g[v];p=p.concat(m)}for(let v=0,d=p.length;v<d;v++){const m=p[v];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let v=0,d=y.length;v<d;v++){const m=y[v],_=m[0]+h,M=m[1]+h,w=m[2]+h;i.push(_,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return NE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new zm(i,e.curveSegments)}}function NE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Sn extends pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new I,f=new I,p=[],g=[],y=[],v=[];for(let d=0;d<=i;d++){const m=[],_=d/i,M=o+_*a,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let x=0;d===0&&o===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const L=S/t,b=r+L*s;h.x=-E*Math.cos(b),h.y=w,h.z=E*Math.sin(b),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),v.push(L+x,1-_),m.push(u++)}c.push(m)}for(let d=0;d<i;d++)for(let m=0;m<t;m++){const _=c[d][m+1],M=c[d][m],w=c[d+1][m],E=c[d+1][m+1];(d!==0||o>0)&&p.push(_,M,E),(d!==i-1||l<Math.PI)&&p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(y,3)),this.setAttribute("uv",new Be(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ps extends pt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new I,p=new I,g=new I;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let d=0;d<=r;d++){const m=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(p,f).normalize(),c.push(g.x,g.y,g.z),h.push(d/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const d=(r+1)*y+v-1,m=(r+1)*(y-1)+v-1,_=(r+1)*(y-1)+v,M=(r+1)*y+v;l.push(d,m,M),l.push(m,_,M)}this.setIndex(l),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Bm extends pt{constructor(e=new By(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,u=new le;let c=new I;const h=[],f=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(p,2));function y(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),m(),d()}function v(_){c=e.getPointAt(_/t,c);const M=o.normals[_],w=o.binormals[_];for(let E=0;E<=r;E++){const x=E/r*Math.PI*2,S=Math.sin(x),L=-Math.cos(x);l.x=L*M.x+S*w.x,l.y=L*M.y+S*w.y,l.z=L*M.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=t;_++)for(let M=1;M<=r;M++){const w=(r+1)*(_-1)+(M-1),E=(r+1)*_+(M-1),x=(r+1)*_+M,S=(r+1)*(_-1)+M;g.push(w,E,S),g.push(E,x,S)}}function m(){for(let _=0;_<=t;_++)for(let M=0;M<=r;M++)u.x=_/t,u.y=M/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bm(new Ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ho(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Jg(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Jg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Pn(n){const e={};for(let t=0;t<n.length;t++){const i=Ho(n[t]);for(const r in i)e[r]=i[r]}return e}function Jg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function IE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const ml={clone:Ho,merge:Pn};var DE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DE,this.fragmentShader=UE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ho(e.uniforms),this.uniformsGroups=IE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(r.value);break;case"v2":this.uniforms[i].value=new le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Yy extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class FE extends Ui{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ee(16777215),this.specular=new Ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qg extends Ui{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ee(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class OE extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zE extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class BE extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class nh extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class qy extends nh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const hf=new xt,jg=new I,ev=new I;class $y{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;jg.setFromMatrixPosition(e.matrixWorld),t.position.copy(jg),ev.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ev),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===cl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const mu=new I,gu=new Di,zi=new I;class Ky extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mu,gu,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mu,gu,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(mu,gu,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mu,gu,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Cr=new I,tv=new le,nv=new le;class Qn extends Ky{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=np*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return np*2*Math.atan(Math.tan(Oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,tv,nv),t.subVectors(nv,tv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Oh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class kE extends $y{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}}class HE extends nh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new kE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class km extends Ky{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class GE extends $y{constructor(){super(new km(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ap extends nh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new GE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Qs=-90,js=1;class lp extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Qn(Qs,js,e,t);r.layers=this.layers,this.add(r);const s=new Qn(Qs,js,e,t);s.layers=this.layers,this.add(s);const o=new Qn(Qs,js,e,t);o.layers=this.layers,this.add(o);const a=new Qn(Qs,js,e,t);a.layers=this.layers,this.add(a);const l=new Qn(Qs,js,e,t);l.layers=this.layers,this.add(l);const u=new Qn(Qs,js,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class VE extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class WE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=XE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function XE(){this._document.hidden===!1&&this.reset()}function iv(n,e,t,i){const r=YE(i);switch(t){case vy:return n*e;case _m:return n*e/r.components*r.byteLength;case xm:return n*e/r.components*r.byteLength;case Cs:return n*e*2/r.components*r.byteLength;case ym:return n*e*2/r.components*r.byteLength;case _y:return n*e*3/r.components*r.byteLength;case Ri:return n*e*4/r.components*r.byteLength;case Mm:return n*e*4/r.components*r.byteLength;case ku:case Hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gu:case Vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bd:case Rd:return Math.max(n,16)*Math.max(e,8)/4;case Ad:case Cd:return Math.max(n,8)*Math.max(e,8)/2;case Pd:case Ld:case Id:case Dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nd:case vc:case Ud:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Od:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $d:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zd:case Jd:case Qd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jd:case ep:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _c:case tp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function YE(n){switch(n){case jn:case dy:return{byteLength:1,components:1};case ul:case py:case Dn:return{byteLength:2,components:1};case gm:case vm:return{byteLength:2,components:4};case Zi:case mm:case Ci:return{byteLength:4,components:1};case my:case gy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lm}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function qE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const y=h[p];n.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var $E=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KE=`#ifdef USE_ALPHAHASH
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
#endif`,ZE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eT=`#ifdef USE_AOMAP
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
#endif`,tT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nT=`#ifdef USE_BATCHING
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
#endif`,iT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aT=`#ifdef USE_IRIDESCENCE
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
#endif`,lT=`#ifdef USE_BUMPMAP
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
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vT=`#define PI 3.141592653589793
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
} // validated`,_T=`vec3 transformedNormal = objectNormal;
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
#endif`,xT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ST=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ET=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TT=`#ifdef USE_ENVMAP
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
#endif`,AT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bT=`#ifdef USE_ENVMAP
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
#endif`,CT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RT=`#ifdef USE_ENVMAP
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
#endif`,PT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DT=`#ifdef USE_GRADIENTMAP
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
}`,UT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,BT=`#ifdef USE_ENVMAP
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
#endif`,kT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WT=`PhysicalMaterial material;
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
#endif`,XT=`uniform sampler2D dfgLUT;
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
}`,YT=`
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
#endif`,qT=`#if defined( RE_IndirectDiffuse )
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
#endif`,$T=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iA=`#if defined( USE_POINTS_UV )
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
#endif`,rA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aA=`#if defined( USE_MORPHCOLORS )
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
#endif`,lA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uA=`#ifdef USE_MORPHTARGETS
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
#endif`,cA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gA=`#ifdef USE_NORMALMAP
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
#endif`,vA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_A=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,EA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NA=`float getShadowMask() {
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
}`,IA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DA=`#ifdef USE_SKINNING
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
#endif`,UA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FA=`#ifdef USE_SKINNING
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
#endif`,OA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HA=`#ifdef USE_TRANSMISSION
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
#endif`,GA=`#ifdef USE_TRANSMISSION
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$A=`uniform sampler2D t2D;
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
}`,KA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZA=`uniform float backgroundBlurriness;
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
}`,JA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jA=`#include <common>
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
}`,e2=`#if DEPTH_PACKING == 3200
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
}`,t2=`#define DISTANCE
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
}`,n2=`#define DISTANCE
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
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`uniform float scale;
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
}`,o2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,l2=`uniform vec3 diffuse;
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
}`,u2=`#define LAMBERT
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
}`,c2=`#define LAMBERT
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
}`,h2=`#define MATCAP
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
}`,f2=`#define MATCAP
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
}`,d2=`#define NORMAL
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
}`,p2=`#define NORMAL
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
}`,m2=`#define PHONG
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
}`,g2=`#define PHONG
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
}`,v2=`#define STANDARD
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
}`,_2=`#define STANDARD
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
}`,x2=`#define TOON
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
}`,y2=`#define TOON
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
}`,M2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,w2=`#include <common>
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
}`,E2=`uniform vec3 color;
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
}`,T2=`uniform float rotation;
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
}`,A2=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:$E,alphahash_pars_fragment:KE,alphamap_fragment:ZE,alphamap_pars_fragment:JE,alphatest_fragment:QE,alphatest_pars_fragment:jE,aomap_fragment:eT,aomap_pars_fragment:tT,batching_pars_vertex:nT,batching_vertex:iT,begin_vertex:rT,beginnormal_vertex:sT,bsdfs:oT,iridescence_fragment:aT,bumpmap_pars_fragment:lT,clipping_planes_fragment:uT,clipping_planes_pars_fragment:cT,clipping_planes_pars_vertex:hT,clipping_planes_vertex:fT,color_fragment:dT,color_pars_fragment:pT,color_pars_vertex:mT,color_vertex:gT,common:vT,defaultnormal_vertex:_T,displacementmap_pars_vertex:xT,displacementmap_vertex:yT,emissivemap_fragment:MT,emissivemap_pars_fragment:ST,colorspace_fragment:wT,colorspace_pars_fragment:ET,envmap_fragment:TT,envmap_common_pars_fragment:AT,envmap_pars_fragment:bT,envmap_pars_vertex:CT,envmap_physical_pars_fragment:BT,envmap_vertex:RT,fog_vertex:PT,fog_pars_vertex:LT,fog_fragment:NT,fog_pars_fragment:IT,gradientmap_pars_fragment:DT,lightmap_pars_fragment:UT,lights_lambert_fragment:FT,lights_lambert_pars_fragment:OT,lights_pars_begin:zT,lights_toon_fragment:kT,lights_toon_pars_fragment:HT,lights_phong_fragment:GT,lights_phong_pars_fragment:VT,lights_physical_fragment:WT,lights_physical_pars_fragment:XT,lights_fragment_begin:YT,lights_fragment_maps:qT,lights_fragment_end:$T,lightprobes_pars_fragment:KT,logdepthbuf_fragment:ZT,logdepthbuf_pars_fragment:JT,logdepthbuf_pars_vertex:QT,logdepthbuf_vertex:jT,map_fragment:eA,map_pars_fragment:tA,map_particle_fragment:nA,map_particle_pars_fragment:iA,metalnessmap_fragment:rA,metalnessmap_pars_fragment:sA,morphinstance_vertex:oA,morphcolor_vertex:aA,morphnormal_vertex:lA,morphtarget_pars_vertex:uA,morphtarget_vertex:cA,normal_fragment_begin:hA,normal_fragment_maps:fA,normal_pars_fragment:dA,normal_pars_vertex:pA,normal_vertex:mA,normalmap_pars_fragment:gA,clearcoat_normal_fragment_begin:vA,clearcoat_normal_fragment_maps:_A,clearcoat_pars_fragment:xA,iridescence_pars_fragment:yA,opaque_fragment:MA,packing:SA,premultiplied_alpha_fragment:wA,project_vertex:EA,dithering_fragment:TA,dithering_pars_fragment:AA,roughnessmap_fragment:bA,roughnessmap_pars_fragment:CA,shadowmap_pars_fragment:RA,shadowmap_pars_vertex:PA,shadowmap_vertex:LA,shadowmask_pars_fragment:NA,skinbase_vertex:IA,skinning_pars_vertex:DA,skinning_vertex:UA,skinnormal_vertex:FA,specularmap_fragment:OA,specularmap_pars_fragment:zA,tonemapping_fragment:BA,tonemapping_pars_fragment:kA,transmission_fragment:HA,transmission_pars_fragment:GA,uv_pars_fragment:VA,uv_pars_vertex:WA,uv_vertex:XA,worldpos_vertex:YA,background_vert:qA,background_frag:$A,backgroundCube_vert:KA,backgroundCube_frag:ZA,cube_vert:JA,cube_frag:QA,depth_vert:jA,depth_frag:e2,distance_vert:t2,distance_frag:n2,equirect_vert:i2,equirect_frag:r2,linedashed_vert:s2,linedashed_frag:o2,meshbasic_vert:a2,meshbasic_frag:l2,meshlambert_vert:u2,meshlambert_frag:c2,meshmatcap_vert:h2,meshmatcap_frag:f2,meshnormal_vert:d2,meshnormal_frag:p2,meshphong_vert:m2,meshphong_frag:g2,meshphysical_vert:v2,meshphysical_frag:_2,meshtoon_vert:x2,meshtoon_frag:y2,points_vert:M2,points_frag:S2,shadow_vert:w2,shadow_frag:E2,sprite_vert:T2,sprite_frag:A2},Oe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Wi={basic:{uniforms:Pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Pn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Pn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Pn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Pn([Oe.points,Oe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Pn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Pn([Oe.common,Oe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Pn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Pn([Oe.sprite,Oe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Pn([Oe.common,Oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Pn([Oe.lights,Oe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Wi.physical={uniforms:Pn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const vu={r:0,b:0,g:0},b2=new xt,Jy=new tt;Jy.set(-1,0,0,0,1,0,0,0,1);function C2(n,e,t,i,r,s){const o=new Ee(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){const M=m.backgroundBlurriness>0;_=e.get(_,M)}return _}function g(m){let _=!1;const M=p(m);M===null?v(o,a):M&&M.isColor&&(v(M,1),_=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(m,_){const M=p(_);M&&M.isCubeTexture?(u===void 0&&(u=new nt(new ci(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Ho(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(b2.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Jy),u.material.toneMapped=dt.getTransfer(M.colorSpace)!==St,(c!==M||h!==M.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,h=M.version,f=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new nt(new th(2,2),new cn({name:"BackgroundMaterial",uniforms:Ho(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=dt.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,_){m.getRGB(vu,Xy(n)),t.buffers.color.setClear(vu.r,vu.g,vu.b,_,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:y,dispose:d}}function R2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(N,U,D,P,O){let X=!1;const B=h(N,P,D,U);s!==B&&(s=B,u(s.object)),X=p(N,P,D,O),X&&g(N,P,D,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(N,U,D,P),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function u(N){return n.bindVertexArray(N)}function c(N){return n.deleteVertexArray(N)}function h(N,U,D,P){const O=P.wireframe===!0;let X=i[U.id];X===void 0&&(X={},i[U.id]=X);const B=N.isInstancedMesh===!0?N.id:0;let H=X[B];H===void 0&&(H={},X[B]=H);let k=H[D.id];k===void 0&&(k={},H[D.id]=k);let V=k[O];return V===void 0&&(V=f(l()),k[O]=V),V}function f(N){const U=[],D=[],P=[];for(let O=0;O<t;O++)U[O]=0,D[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:P,object:N,attributes:{},index:null}}function p(N,U,D,P){const O=s.attributes,X=U.attributes;let B=0;const H=D.getAttributes();for(const k in H)if(H[k].location>=0){const q=O[k];let ae=X[k];if(ae===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),q===void 0||q.attribute!==ae||ae&&q.data!==ae.data)return!0;B++}return s.attributesNum!==B||s.index!==P}function g(N,U,D,P){const O={},X=U.attributes;let B=0;const H=D.getAttributes();for(const k in H)if(H[k].location>=0){let q=X[k];q===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(q=N.instanceColor));const ae={};ae.attribute=q,q&&q.data&&(ae.data=q.data),O[k]=ae,B++}s.attributes=O,s.attributesNum=B,s.index=P}function y(){const N=s.newAttributes;for(let U=0,D=N.length;U<D;U++)N[U]=0}function v(N){d(N,0)}function d(N,U){const D=s.newAttributes,P=s.enabledAttributes,O=s.attributeDivisors;D[N]=1,P[N]===0&&(n.enableVertexAttribArray(N),P[N]=1),O[N]!==U&&(n.vertexAttribDivisor(N,U),O[N]=U)}function m(){const N=s.newAttributes,U=s.enabledAttributes;for(let D=0,P=U.length;D<P;D++)U[D]!==N[D]&&(n.disableVertexAttribArray(D),U[D]=0)}function _(N,U,D,P,O,X,B){B===!0?n.vertexAttribIPointer(N,U,D,O,X):n.vertexAttribPointer(N,U,D,P,O,X)}function M(N,U,D,P){y();const O=P.attributes,X=D.getAttributes(),B=U.defaultAttributeValues;for(const H in X){const k=X[H];if(k.location>=0){let V=O[H];if(V===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),V!==void 0){const q=V.normalized,ae=V.itemSize,Ue=e.get(V);if(Ue===void 0)continue;const Q=Ue.buffer,de=Ue.type,Ce=Ue.bytesPerElement,xe=de===n.INT||de===n.UNSIGNED_INT||V.gpuType===mm;if(V.isInterleavedBufferAttribute){const ve=V.data,He=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,st=V.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ge=0;Ge<k.locationSize;Ge++)d(k.location+Ge,ve.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ge=0;Ge<k.locationSize;Ge++)v(k.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Ge=0;Ge<k.locationSize;Ge++)_(k.location+Ge,ae/k.locationSize,de,q,He*Ce,(st+ae/k.locationSize*Ge)*Ce,xe)}else{if(V.isInstancedBufferAttribute){for(let ve=0;ve<k.locationSize;ve++)d(k.location+ve,V.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ve=0;ve<k.locationSize;ve++)v(k.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ve=0;ve<k.locationSize;ve++)_(k.location+ve,ae/k.locationSize,de,q,ae*Ce,ae/k.locationSize*ve*Ce,xe)}}else if(B!==void 0){const q=B[H];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(k.location,q);break;case 3:n.vertexAttrib3fv(k.location,q);break;case 4:n.vertexAttrib4fv(k.location,q);break;default:n.vertexAttrib1fv(k.location,q)}}}}m()}function w(){L();for(const N in i){const U=i[N];for(const D in U){const P=U[D];for(const O in P){const X=P[O];for(const B in X)c(X[B].object),delete X[B];delete P[O]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const D in U){const P=U[D];for(const O in P){const X=P[O];for(const B in X)c(X[B].object),delete X[B];delete P[O]}}delete i[N.id]}function x(N){for(const U in i){const D=i[U];for(const P in D){const O=D[P];if(O[N.id]===void 0)continue;const X=O[N.id];for(const B in X)c(X[B].object),delete X[B];delete O[N.id]}}}function S(N){for(const U in i){const D=i[U],P=N.isInstancedMesh===!0?N.id:0,O=D[P];if(O!==void 0){for(const X in O){const B=O[X];for(const H in B)c(B[H].object),delete B[H];delete O[X]}delete D[P],Object.keys(D).length===0&&delete i[U]}}}function L(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:v,disableUnusedAttributes:m}}function P2(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function L2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Ri&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jn&&x!==Ci&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:E}}function N2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ir,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,y=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!v)s?c(null):u();else{const m=s?0:i,_=m*4;let M=d.clippingState||null;l.value=M,M=c(g,f,_,p);for(let w=0;w!==_;++w)M[w]=t[w];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,g){const y=h!==null?h.length:0;let v=null;if(y!==0){if(v=l.value,g!==!0||v===null){const d=p+y*4,m=f.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let _=0,M=p;_!==y;++_,M+=4)o.copy(h[_]).applyMatrix4(m,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class Hm extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Iy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ci(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:Ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Ms});s.uniforms.tEquirect.value=t;const o=new nt(r,s),a=t.minFilter;return t.minFilter===kr&&(t.minFilter=Mn),new lp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const rv=256,I2=3,D2=20,Qy=256,jy=16,U2=3,F2=new I,O2=new Ee;class gl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lp(1,10,null),this._boxMesh=new nt(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=F2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(O2));const v=new lp(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=av(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ov(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rv,Aw(e))}_fromTexture(e,t){e.mapping===Do||e.mapping===al?this._setSize(e.image.length===0?rv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=sv(e,!1,!1),i=Math.log2(e)-I2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Do||e.mapping===al?(this._cubemapMaterial===null&&(this._cubemapMaterial=av()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ov()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=z2(),this._integrationMaterial=B2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/jy);for(let o=0;o<=i;o++){const a=gl.lodToRoughness(o,i);if(o>i-U2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Qy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function sv(n,e,t){return new Hm(n,{minFilter:kr,generateMipmaps:e,type:Dn,colorSpace:xc,depthBuffer:t})}function Sl(n,e,t){return new cn({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:wn,blending:Ms,depthTest:!1,depthWrite:!1})}function z2(){return Sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qy}u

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
	`)}function B2(){return Sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jy}},`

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
	`)}function k2(){return Sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D2}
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
	`)}function ov(){return Sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function av(){return Sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Ih||p===Dh)if(e.has(f)){const g=e.get(f).texture;return a(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const y=new Hm(g.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",u),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===Ih||p===Dh,y=p===Do||p===al;if(g||y){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new gl(n)),v=g?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const m=f.image;return g&&m&&m.height>0||y&&m&&l(m)?(i===null&&(i=new gl(n)),v=g?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",c),v.texture):null}}}return f}function a(f,p){return p===Ih?f.mapping=Do:p===Dh&&(f.mapping=al),f}function l(f){let p=0;const g=6;for(let y=0;y<g;y++)f[y]!==void 0&&p++;return p===g}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function G2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Wu("WebGLRenderer: "+i+" extension not supported."),r}}}function V2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const y=s.get(g);y&&(e.remove(y),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function c(g){const y=g.attributes;for(const v in y)e.update(y[v],n.ARRAY_BUFFER)}function h(g){const y=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const m=y!==null?y.array.length:v.array.length/3-1,_=v.count>=65535?Py:Ry,M=new _(Math.ceil(m/3)*6,1),w=M.array;if(y!==null){const x=y.array;d=y.version;for(let S=0,L=0;S<m;S+=3){const b=x[S+0],N=x[S+1],U=x[S+2];w[L++]=b,w[L++]=N,w[L++]=N,w[L++]=U,w[L++]=U,w[L++]=b}}else{d=v.version;for(let x=0,S=0;x<m;x+=3){const L=x+0,b=x+1,N=x+2;w[S++]=L,w[S++]=b,w[S++]=b,w[S++]=N,w[S++]=N,w[S++]=L}}M.version=d;const E=s.get(g);E&&e.remove(E),s.set(g,M)}function f(g){const y=s.get(g);if(y){const v=g.index;v!==null&&y.version<v.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const y=r[g].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function W2(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let y=0;for(let v=0;v<p;v++)y+=f[v];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function X2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Y2(n,e,t){const i=new WeakMap,r=new Ot;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),y===!0&&(M=2),v===!0&&(M=3);let w=a.attributes.position.count*M,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const x=new Float32Array(w*E*4*h),S=new Ay(x,w,E,h);S.type=Ci,S.needsUpdate=!0;const L=M*4;for(let N=0;N<h;N++){const U=d[N],D=m[N],P=_[N],O=w*E*4*N;for(let X=0;X<U.count;X++){const B=X*L;g===!0&&(r.fromBufferAttribute(U,X),x[O+B+0]=r.x,x[O+B+1]=r.y,x[O+B+2]=r.z,x[O+B+3]=0),y===!0&&(r.fromBufferAttribute(D,X),x[O+B+4]=r.x,x[O+B+5]=r.y,x[O+B+6]=r.z,x[O+B+7]=0),v===!0&&(r.fromBufferAttribute(P,X),x[O+B+8]=r.x,x[O+B+9]=r.y,x[O+B+10]=r.z,x[O+B+11]=P.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new le(w,E)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function q2(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const $2={[um]:"LINEAR_TONE_MAPPING",[cm]:"REINHARD_TONE_MAPPING",[hm]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[dm]:"AGX_TONE_MAPPING",[pm]:"NEUTRAL_TONE_MAPPING",[fm]:"CUSTOM_TONE_MAPPING"};function K2(n,e,t,i,r,s){const o=new Un(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new pt;c.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Be([0,2,0,0,2,0],2));const h=new Yy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nt(c,h),p=new km(-1,1,1,-1,0,1);let g=null,y=null,v=!1,d,m=null,_=[],M=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let x=0;x<_.length;x++){const S=_[x];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;const E=o.width,x=o.height;_.length>0&&a===null&&(a=new Un(E,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new Un(E,x,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&_.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Bo(E,x),s===!0&&(u.format=Hr,u.type=Uo)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<_.length;L++){const b=_[L];b.setSize&&b.setSize(E,x),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(w,E){if(v||w.toneMapping===pr&&_.length===0)return!1;if(m=E,E!==null){const x=E.width,S=E.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=pr,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=d,v=!0;let x=o,S=a;for(let L=0;L<_.length;L++){const b=_[L];b.enabled!==!1&&(b.render(w,S,x,E),b.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,h.defines={},dt.getTransfer(g)===St&&(h.defines.SRGB_TRANSFER="");const L=$2[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(m),w.render(f,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const eM=new En,tM=new Bo(1,1),nM=new Dy(1),iM=new Ay,rM=new Nw,sM=new Iy,lv=[],uv=[],cv=new Float32Array(16),hv=new Float32Array(9),fv=new Float32Array(4);function Yo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=lv[r];if(s===void 0&&(s=new Float32Array(r),lv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ih(n,e){let t=uv[e];t===void 0&&(t=new Int32Array(e),uv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Z2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function J2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Q2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function j2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function eb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;fv.set(i),n.uniformMatrix2fv(this.addr,!1,fv),en(t,i)}}function tb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;hv.set(i),n.uniformMatrix3fv(this.addr,!1,hv),en(t,i)}}function nb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;cv.set(i),n.uniformMatrix4fv(this.addr,!1,cv),en(t,i)}}function ib(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function ab(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function cb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function rh(n){return n.version===0&&(n.compareFunction=My,n.needsUpdate=!0),n}function hb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=rh(tM):s=eM,t.setTexture2D(e||s,r)}function fb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rM,r)}function db(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=rh(nM):s=sM,t.setTextureCube(e||s,r)}function pb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||iM,r)}function mb(n){switch(n){case 5126:return Z2;case 35664:return J2;case 35665:return Q2;case 35666:return j2;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return rb;case 35668:case 35672:return sb;case 35669:case 35673:return ob;case 5125:return ab;case 36294:return lb;case 36295:return ub;case 36296:return cb;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(n,e){n.uniform1fv(this.addr,e)}function vb(n,e){const t=Yo(e,this.size,2);n.uniform2fv(this.addr,t)}function _b(n,e){const t=Yo(e,this.size,3);n.uniform3fv(this.addr,t)}function xb(n,e){const t=Yo(e,this.size,4);n.uniform4fv(this.addr,t)}function yb(n,e){const t=Yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Mb(n,e){const t=Yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Sb(n,e){const t=Yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wb(n,e){n.uniform1iv(this.addr,e)}function Eb(n,e){n.uniform2iv(this.addr,e)}function Tb(n,e){n.uniform3iv(this.addr,e)}function Ab(n,e){n.uniform4iv(this.addr,e)}function bb(n,e){n.uniform1uiv(this.addr,e)}function Cb(n,e){n.uniform2uiv(this.addr,e)}function Rb(n,e){n.uniform3uiv(this.addr,e)}function Pb(n,e){n.uniform4uiv(this.addr,e)}function Lb(n,e,t){const i=this.cache,r=e.length,s=ih(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=rh(tM):o=eM;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Nb(n,e,t){const i=this.cache,r=e.length,s=ih(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||rM,s[o])}function Ib(n,e,t){const i=this.cache,r=e.length,s=ih(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=rh(nM):o=sM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Db(n,e,t){const i=this.cache,r=e.length,s=ih(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||iM,s[o])}function Ub(n){switch(n){case 5126:return gb;case 35664:return vb;case 35665:return _b;case 35666:return xb;case 35674:return yb;case 35675:return Mb;case 35676:return Sb;case 5124:case 35670:return wb;case 35667:case 35671:return Eb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return bb;case 36294:return Cb;case 36295:return Rb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Nb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Db}}class Fb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mb(t.type)}}class Ob{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ub(t.type)}}class zb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ff=/(\w+)(\])?(\[|\.)?/g;function dv(n,e){n.seq.push(e),n.map[e.id]=e}function Bb(n,e,t){const i=n.name,r=i.length;for(ff.lastIndex=0;;){const s=ff.exec(i),o=ff.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){dv(t,u===void 0?new Fb(a,n,e):new Ob(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new zb(a),dv(t,h)),t=h}}}class Xu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Bb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function pv(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const kb=37297;let Hb=0;function Gb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const mv=new tt;function Vb(n){dt._getMatrix(mv,dt.workingColorSpace,n);const e=`mat3( ${mv.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case yc:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Gb(n.getShaderSource(e),a)}else return s}function Wb(n,e){const t=Vb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Xb={[um]:"Linear",[cm]:"Reinhard",[hm]:"Cineon",[Jc]:"ACESFilmic",[dm]:"AgX",[pm]:"Neutral",[fm]:"Custom"};function Yb(n,e){const t=Xb[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _u=new I;function qb(){dt.getLuminanceCoefficients(_u);const n=_u.x.toFixed(4),e=_u.y.toFixed(4),t=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $b(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function Kb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ta(n){return n!==""}function vv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _v(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jb=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(n){return n.replace(Jb,Qb)}function Qb(n,e){const t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return up(t)}const jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xv(n){return n.replace(jb,eC)}function eC(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const tC={[Bu]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function nC(n){return tC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const iC={[al]:"ENVMAP_MODE_REFRACTION"};function rC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sC={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[cw]:"ENVMAP_BLENDING_MIX",[hw]:"ENVMAP_BLENDING_ADD"};function oC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sC[n.combine]||"ENVMAP_BLENDING_NONE"}function aC(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=nC(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=rC(t),h=oC(t),f=$b(t),p=Kb(s),g=r.createProgram();let y,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ta).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ta).join(`
`),v.length>0&&(v+=`
`)):(y=[yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),v=[yv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?at.tonemapping_pars_fragment:"",t.toneMapping!==pr?Yb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Wb("linearToOutputTexel",t.outputColorSpace),qb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=up(o),o=vv(o,t),o=_v(o,t),a=up(a),a=vv(a,t),a=_v(a,t),o=xv(o),a=xv(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===gg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=d+y+o,_=d+v+a,M=pv(r,r.VERTEX_SHADER,m),w=pv(r,r.FRAGMENT_SHADER,_);r.attachShader(g,M),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(b){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(g)||"",U=r.getShaderInfoLog(M)||"",D=r.getShaderInfoLog(w)||"",P=N.trim(),O=U.trim(),X=D.trim();let B=!0,H=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,w);else{const k=gv(r,M,"vertex"),V=gv(r,w,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+k+`
`+V)}else P!==""?je("WebGLProgram: Program Info Log:",P):(O===""||X==="")&&(H=!1);H&&(b.diagnostics={runnable:B,programLog:P,vertexShader:{log:O,prefix:y},fragmentShader:{log:X,prefix:v}})}r.deleteShader(M),r.deleteShader(w),x=new Xu(r,g),S=Zb(r,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(g,kb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}let lC=0;class uC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new cC(e),t.set(e,i)),i}}class cC{constructor(e){this.id=lC++,this.code=e,this.usedTimes=0}}function hC(n){return n===Cs||n===vc||n===_c}function fC(n,e,t,i,r,s){const o=new by,a=new uC,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,L,b,N,U){const D=b.fog,P=N.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||O,X),H=f[x.type];let k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,q=V!==void 0?V.length:0;let ae=0;P.morphAttributes.position!==void 0&&(ae=1),P.morphAttributes.normal!==void 0&&(ae=2),P.morphAttributes.color!==void 0&&(ae=3);let Ue,Q,de,Ce;if(H){const Se=Wi[H];Ue=Se.vertexShader,Q=Se.fragmentShader}else{Ue=x.vertexShader,Q=x.fragmentShader;const Se=a.getVertexShaderStage(x),ot=a.getFragmentShaderStage(x);a.update(x,Se,ot),de=Se.id,Ce=ot.id}const xe=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,st=N.isBatchedMesh===!0,Ge=!!x.map,pe=!!x.matcap,Re=!!B,K=Re&&B.isPMREMTexture===!0,se=!!x.aoMap,ne=!!x.lightMap,ue=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,$e=!!x.displacementMap,Pe=!!x.emissiveMap,Ze=!!x.metalnessMap,Qe=!!x.roughnessMap,De=x.anisotropy>0,C=x.clearcoat>0,Ae=x.diffuseRoughness>0,Le=x.dispersion>0,et=x.retroreflectivity>0,Te=x.iridescence>0,yt=x.sheen>0,ke=x.transmission>0,Je=De&&!!x.anisotropyMap,R=C&&!!x.clearcoatMap,T=C&&!!x.clearcoatNormalMap,W=C&&!!x.clearcoatRoughnessMap,ce=Ae&&!!x.diffuseRoughnessMap,oe=Te&&!!x.iridescenceMap,ye=Te&&!!x.iridescenceThicknessMap,fe=yt&&!!x.sheenColorMap,te=yt&&!!x.sheenRoughnessMap,re=!!x.specularMap,Me=!!x.specularColorMap,F=!!x.specularIntensityMap,ie=ke&&!!x.transmissionMap,ee=ke&&!!x.thicknessMap,be=!!x.gradientMap,we=!!x.alphaMap,z=x.alphaTest>0,J=!!x.alphaHash,he=!!x.extensions;let Y=pr;x.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Y=n.toneMapping);const me=K?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,We={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:Ue,fragmentShader:Q,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:st,batchingColor:st&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ge,matcap:pe,envMap:Re,envMapMode:Re&&B.mapping,envMapPMREM:K,envMapMaxLod:K?me.length-1:null,envMapSize:K?me[0].width:null,aoMap:se,lightMap:ne,bumpMap:ue,normalMap:ge,displacementMap:$e,emissiveMap:Pe,normalMapObjectSpace:ge&&x.normalMapType===pw,normalMapTangentSpace:ge&&x.normalMapType===Fo,packedNormalMap:ge&&x.normalMapType===Fo&&hC(x.normalMap.format),metalnessMap:Ze,roughnessMap:Qe,anisotropy:De,anisotropyMap:Je,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:Ae,diffuseRoughnessMap:ce,dispersion:Le,retroreflection:et,iridescence:Te,iridescenceMap:oe,iridescenceThicknessMap:ye,sheen:yt,sheenColorMap:fe,sheenRoughnessMap:te,specularMap:re,specularColorMap:Me,specularIntensityMap:F,transmission:ke,transmissionMap:ie,thicknessMap:ee,gradientMap:be,opaque:x.transparent===!1&&x.blending===Oa&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:z,alphaHash:J,combine:x.combine,mapUv:Ge&&p(x.map.channel),aoMapUv:se&&p(x.aoMap.channel),lightMapUv:ne&&p(x.lightMap.channel),bumpMapUv:ue&&p(x.bumpMap.channel),normalMapUv:ge&&p(x.normalMap.channel),displacementMapUv:$e&&p(x.displacementMap.channel),emissiveMapUv:Pe&&p(x.emissiveMap.channel),metalnessMapUv:Ze&&p(x.metalnessMap.channel),roughnessMapUv:Qe&&p(x.roughnessMap.channel),anisotropyMapUv:Je&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(x.sheenRoughnessMap.channel),specularMapUv:re&&p(x.specularMap.channel),specularColorMapUv:Me&&p(x.specularColorMap.channel),specularIntensityMapUv:F&&p(x.specularIntensityMap.channel),transmissionMapUv:ie&&p(x.transmissionMap.channel),thicknessMapUv:ee&&p(x.thicknessMap.channel),alphaMapUv:we&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ge||De),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Ge||we),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:Ge&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===sn,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:he&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&x.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function y(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(v(S,x),d(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function v(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function d(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function m(x){const S=f[x.type];let L;if(S){const b=Wi[S];L=ml.clone(b.uniforms)}else L=x.uniforms;return L}function _(x,S){let L=c.get(S);return L!==void 0?++L.usedTimes:(L=new aC(n,S,x,r),u.push(L),c.set(S,L)),L}function M(x){if(--x.usedTimes===0){const S=u.indexOf(x);u[S]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:m,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:u,dispose:E}}function dC(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function pC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Mv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,y,v,d){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:v,group:d},n[e]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=g,m.materialVariant=o(f),m.groupOrder=y,m.renderOrder=f.renderOrder,m.z=v,m.group=d),e++,m}function l(f,p,g,y,v,d,m){m.reversedDepth===!0&&(v=-v);const _=a(f,p,g,y,v,d);g.transmission>0?i.push(_):g.transparent===!0?r.push(_):t.push(_)}function u(f,p,g,y,v,d){const m=a(f,p,g,y,v,d);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(f,p){t.length>1&&t.sort(f||pC),i.length>1&&i.sort(p||Mv),r.length>1&&r.sort(p||Mv)}function h(){for(let f=e,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function mC(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Sv,n.set(i,[o])):r>=s.length?(o=new Sv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ee};break;case"SpotLight":t={position:new I,direction:new I,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function vC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let _C=0;function xC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yC(n){const e=new gC,t=vC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new I);const r=new I,s=new xt,o=new xt;function a(u){let c=0,h=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,g=0,y=0,v=0,d=0,m=0,_=0,M=0,w=0,E=0,x=0,S=0,L=0,b=0;u.sort(xC);for(let U=0,D=u.length;U<D;U++){const P=u[U],O=P.color,X=P.intensity,B=P.distance;let H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Cs?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=O.r*X,h+=O.g*X,f+=O.b*X;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],X);b++}else if(P.isSunLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,q=t.get(P);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=H;const ae=V.getViewportCount();for(let Ue=0;Ue<ae;Ue++)i.sunShadowMatrix[y+Ue]=V.getMatrix(Ue),i.sunShadowCascade[y+Ue]=V._cascadeData[Ue];y+=ae,g++}i.sun[p]=k,p++}else if(P.isDirectionalLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,q=t.get(P);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.directionalShadow[v]=q,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=P.shadow.matrix,w++}i.directional[v]=k,v++}else if(P.isSpotLight){const k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(O).multiplyScalar(X),k.distance=B,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[m]=k;const V=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,V.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[m]=V.matrix,P.castShadow){const q=t.get(P);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.spotShadow[m]=q,i.spotShadowMap[m]=H,x++}m++}else if(P.isRectAreaLight){const k=e.get(P);k.color.copy(O).multiplyScalar(X),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=k,_++}else if(P.isPointLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const V=P.shadow,q=t.get(P);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,i.pointShadow[d]=q,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=P.shadow.matrix,E++}i.point[d]=k,d++}else if(P.isHemisphereLight){const k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(X),k.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[M]=k,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const N=i.hash;(N.sunLength!==p||N.directionalLength!==v||N.pointLength!==d||N.spotLength!==m||N.rectAreaLength!==_||N.hemiLength!==M||N.numSunShadows!==g||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==S||N.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=_,i.point.length=d,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=b,N.sunLength=p,N.directionalLength=v,N.pointLength=d,N.spotLength=m,N.rectAreaLength=_,N.hemiLength=M,N.numSunShadows=g,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=S,N.numLightProbes=b,i.version=_C++)}function l(u,c){let h=0,f=0,p=0,g=0,y=0,v=0;const d=c.matrixWorldInverse;for(let m=0,_=u.length;m<_;m++){const M=u[m];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),h++}else if(M.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),f++}else if(M.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const w=i.rectArea[y];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function wv(n){const e=new yC(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function MC(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new wv(n),e.set(r,[a])):s>=o.length?(a=new wv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const SC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wC=`uniform sampler2D shadow_pass;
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
}`,EC=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],TC=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ev=new xt,ma=new I,df=new I;function AC(n,e,t){let i=new hl;const r=new le,s=new le,o=new Ot,a=new zE,l=new BE,u={},c=t.maxTextureSize,h={[bs]:wn,[wn]:bs,[sn]:sn},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:SC,fragmentShader:wC}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new pt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new nt(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let d=this.type;this.render=function(E,x,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===uy&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bu);const L=n.getRenderTarget(),b=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ms),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=d!==this.type;D&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=E.length;P<O;P++){const X=E[P],B=X.shadow;if(B===void 0){je("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const H=B.getFrameExtents();r.multiply(H),s.copy(B.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/H.x),r.x=s.x*H.x,B.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/H.y),r.y=s.y*H.y,B.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===wa){if(X.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Un(r.x,r.y,{format:Cs,type:Dn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Bo(r.x,r.y,Ci),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Qr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un}else X.isPointLight?(B.map=new Hm(r.x),B.map.depthTexture=new Dy(r.x,Zi)):(B.map=new Un(r.x,r.y),B.map.depthTexture=new Bo(r.x,r.y,Zi)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Qr,this.type===Bu?(B.map.depthTexture.compareFunction=k?yy:xy,B.map.depthTexture.minFilter=Mn,B.map.depthTexture.magFilter=Mn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,S);const q=B.camera.layers.mask&4294967294?B.camera.layers:S.layers;for(let ae=0;ae<V;ae++){const Ue=B.getCamera(ae);if(X.isPointLight){const Q=B.camera,de=B.matrix,Ce=X.distance||Q.far;Ce!==Q.far&&(Q.far=Ce,Q.updateProjectionMatrix()),ma.setFromMatrixPosition(X.matrixWorld),Q.position.copy(ma),df.copy(Q.position),df.add(EC[ae]),Q.up.copy(TC[ae]),Q.lookAt(df),Q.updateMatrixWorld(),de.makeTranslation(-ma.x,-ma.y,-ma.z),Ev.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ev,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(B.map),n.clear());const Q=B.getViewport(ae);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),U.viewport(o)}i=B.getFrustum(ae),M(x,S,Ue,X,q,this.type)}B.isPointLightShadow!==!0&&this.type===wa&&m(B,S),B.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(L,b,N)};function m(E,x){const S=e.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Un(r.x,r.y,{format:Cs,type:Dn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,S,p,y,null)}function _(E,x,S,L){let b=null;const N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)b=N;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=b.uuid,D=x.uuid;let P=u[U];P===void 0&&(P={},u[U]=P);let O=P[D];O===void 0&&(O=b.clone(),P[D]=O,x.addEventListener("dispose",w)),b=O}if(b.visible=x.visible,b.wireframe=x.wireframe,L===wa?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:h[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=n.properties.get(b);U.light=S}return b}function M(E,x,S,L,b,N){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===wa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const P=e.update(E),O=E.material;if(Array.isArray(O)){const X=P.groups;for(let B=0,H=X.length;B<H;B++){const k=X[B],V=O[k.materialIndex];if(V&&V.visible){const q=_(E,V,L,N);E.onBeforeShadow(n,E,x,S,P,q,k),n.renderBufferDirect(S,null,P,q,E,k),E.onAfterShadow(n,E,x,S,P,q,k)}}}else if(O.visible){const X=_(E,O,L,N);E.onBeforeShadow(n,E,x,S,P,X,null),n.renderBufferDirect(S,null,P,X,E,null),E.onAfterShadow(n,E,x,S,P,X,null)}}const D=E.children;for(let P=0,O=D.length;P<O;P++)M(D[P],x,S,L,b,N)}function w(E){E.target.removeEventListener("dispose",w);for(const S in u){const L=u[S],b=E.target.uuid;b in L&&(L[b].dispose(),delete L[b])}}}function bC(n,e){function t(){let F=!1;const ie=new Ot;let ee=null;const be=new Ot(0,0,0,0);return{setMask:function(we){ee!==we&&!F&&(n.colorMask(we,we,we,we),ee=we)},setLocked:function(we){F=we},setClear:function(we,z,J,he,Y){Y===!0&&(we*=he,z*=he,J*=he),ie.set(we,z,J,he),be.equals(ie)===!1&&(n.clearColor(we,z,J,he),be.copy(ie))},reset:function(){F=!1,ee=null,be.set(-1,0,0,0)}}}function i(){let F=!1,ie=!1,ee=null,be=null,we=null;return{setReversed:function(z){if(ie!==z){const J=e.get("EXT_clip_control");z?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),ie=z;const he=we;we=null,this.setClear(he)}},getReversed:function(){return ie},setTest:function(z){z?ve(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(z){ee!==z&&!F&&(n.depthMask(z),ee=z)},setFunc:function(z){if(ie&&(z=Ew[z]),be!==z){switch(z){case _d:n.depthFunc(n.NEVER);break;case xd:n.depthFunc(n.ALWAYS);break;case yd:n.depthFunc(n.LESS);break;case ol:n.depthFunc(n.LEQUAL);break;case Md:n.depthFunc(n.EQUAL);break;case Sd:n.depthFunc(n.GEQUAL);break;case wd:n.depthFunc(n.GREATER);break;case Ed:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=z}},setLocked:function(z){F=z},setClear:function(z){we!==z&&(we=z,ie&&(z=1-z),n.clearDepth(z))},reset:function(){F=!1,ee=null,be=null,we=null,ie=!1}}}function r(){let F=!1,ie=null,ee=null,be=null,we=null,z=null,J=null,he=null,Y=null;return{setTest:function(me){F||(me?ve(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(me){ie!==me&&!F&&(n.stencilMask(me),ie=me)},setFunc:function(me,We,Se){(ee!==me||be!==We||we!==Se)&&(n.stencilFunc(me,We,Se),ee=me,be=We,we=Se)},setOp:function(me,We,Se){(z!==me||J!==We||he!==Se)&&(n.stencilOp(me,We,Se),z=me,J=We,he=Se)},setLocked:function(me){F=me},setClear:function(me){Y!==me&&(n.clearStencil(me),Y=me)},reset:function(){F=!1,ie=null,ee=null,be=null,we=null,z=null,J=null,he=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,g=[],y=null,v=!1,d=null,m=null,_=null,M=null,w=null,E=null,x=null,S=new Ee(0,0,0),L=0,b=!1,N=null,U=null,D=null,P=null,O=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,H=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=H>=2);let V=null,q={};const ae=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),Q=new Ot().fromArray(ae),de=new Ot().fromArray(Ue);function Ce(F,ie,ee,be){const we=new Uint8Array(4),z=n.createTexture();n.bindTexture(F,z),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<ee;J++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(ie+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return z}const xe={};xe[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(ol),ue(!1),ge(dg),ve(n.CULL_FACE),se(Ms);function ve(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function He(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function st(F,ie){return f[F]!==ie?(n.bindFramebuffer(F,ie),f[F]=ie,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ie),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ge(F,ie){let ee=g,be=!1;if(F){ee=p.get(ie),ee===void 0&&(ee=[],p.set(ie,ee));const we=F.textures;if(ee.length!==we.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let z=0,J=we.length;z<J;z++)ee[z]=n.COLOR_ATTACHMENT0+z;ee.length=we.length,be=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,be=!0);be&&n.drawBuffers(ee)}function pe(F){return y!==F?(n.useProgram(F),y=F,!0):!1}const Re={[no]:n.FUNC_ADD,[q1]:n.FUNC_SUBTRACT,[$1]:n.FUNC_REVERSE_SUBTRACT};Re[K1]=n.MIN,Re[Z1]=n.MAX;const K={[J1]:n.ZERO,[Q1]:n.ONE,[j1]:n.SRC_COLOR,[cy]:n.SRC_ALPHA,[sw]:n.SRC_ALPHA_SATURATE,[iw]:n.DST_COLOR,[tw]:n.DST_ALPHA,[ew]:n.ONE_MINUS_SRC_COLOR,[hy]:n.ONE_MINUS_SRC_ALPHA,[rw]:n.ONE_MINUS_DST_COLOR,[nw]:n.ONE_MINUS_DST_ALPHA,[ow]:n.CONSTANT_COLOR,[aw]:n.ONE_MINUS_CONSTANT_COLOR,[lw]:n.CONSTANT_ALPHA,[uw]:n.ONE_MINUS_CONSTANT_ALPHA};function se(F,ie,ee,be,we,z,J,he,Y,me){if(F===Ms){v===!0&&(He(n.BLEND),v=!1);return}if(v===!1&&(ve(n.BLEND),v=!0),F!==Y1){if(F!==d||me!==b){if((m!==no||w!==no)&&(n.blendEquation(n.FUNC_ADD),m=no,w=no),me)switch(F){case Oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFunc(n.ONE,n.ONE);break;case pg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",F);break}else switch(F){case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pg:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mg:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",F);break}_=null,M=null,E=null,x=null,S.set(0,0,0),L=0,d=F,b=me}return}we=we||ie,z=z||ee,J=J||be,(ie!==m||we!==w)&&(n.blendEquationSeparate(Re[ie],Re[we]),m=ie,w=we),(ee!==_||be!==M||z!==E||J!==x)&&(n.blendFuncSeparate(K[ee],K[be],K[z],K[J]),_=ee,M=be,E=z,x=J),(he.equals(S)===!1||Y!==L)&&(n.blendColor(he.r,he.g,he.b,Y),S.copy(he),L=Y),d=F,b=!1}function ne(F,ie){F.side===sn?He(n.CULL_FACE):ve(n.CULL_FACE);let ee=F.side===wn;ie&&(ee=!ee),ue(ee),F.blending===Oa&&F.transparent===!1?se(Ms):se(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const be=F.stencilWrite;a.setTest(be),be&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Pe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function ge(F){F!==W1?(ve(n.CULL_FACE),F!==U&&(F===dg?n.cullFace(n.BACK):F===X1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),U=F}function $e(F){F!==D&&(B&&n.lineWidth(F),D=F)}function Pe(F,ie,ee){F?(ve(n.POLYGON_OFFSET_FILL),(P!==ie||O!==ee)&&(P=ie,O=ee,o.getReversed()&&(ie=-ie,ee=-ee),n.polygonOffset(ie,ee))):He(n.POLYGON_OFFSET_FILL)}function Ze(F){F?ve(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Qe(F){F===void 0&&(F=n.TEXTURE0+X-1),V!==F&&(n.activeTexture(F),V=F)}function De(F,ie,ee){ee===void 0&&(V===null?ee=n.TEXTURE0+X-1:ee=V);let be=q[ee];be===void 0&&(be={type:void 0,texture:void 0},q[ee]=be),(be.type!==F||be.texture!==ie)&&(V!==ee&&(n.activeTexture(ee),V=ee),n.bindTexture(F,ie||xe[F]),be.type=F,be.texture=ie)}function C(){const F=q[V];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ae(){try{n.compressedTexImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function et(){try{n.texSubImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Te(){try{n.texSubImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function yt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function Je(){try{n.texStorage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function R(){try{n.texStorage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function T(){try{n.texImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function W(){try{n.texImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function ce(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function oe(F,ie){h[F]!==ie&&(n.pixelStorei(F,ie),h[F]=ie)}function ye(F){Q.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function fe(F){de.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),de.copy(F))}function te(F,ie){let ee=u.get(ie);ee===void 0&&(ee=new WeakMap,u.set(ie,ee));let be=ee.get(F);be===void 0&&(be=n.getUniformBlockIndex(ie,F.name),n.uniformBlockBinding(ie,be,be),ee.set(F,be))}function re(F,ie,ee){const we=u.get(ie).get(F);l[we]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,ee),l[we]=ee)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},V=null,q={},f={},l={},p=new WeakMap,g=[],y=null,v=!1,d=null,m=null,_=null,M=null,w=null,E=null,x=null,S=new Ee(0,0,0),L=0,b=!1,N=null,U=null,D=null,P=null,O=null,Q.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:He,bindFramebuffer:st,drawBuffers:Ge,useProgram:pe,setBlending:se,setMaterial:ne,setFlipSided:ue,setCullFace:ge,setLineWidth:$e,setPolygonOffset:Pe,setScissorTest:Ze,activeTexture:Qe,bindTexture:De,unbindTexture:C,compressedTexImage2D:Ae,compressedTexImage3D:Le,texImage2D:T,texImage3D:W,pixelStorei:oe,getParameter:ce,updateUBOMapping:te,uniformBlockBinding:re,texStorage2D:Je,texStorage3D:R,texSubImage2D:et,texSubImage3D:Te,compressedTexSubImage2D:yt,compressedTexSubImage3D:ke,scissor:ye,viewport:fe,reset:Me}}function CC(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new le,c=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,T){return v?new OffscreenCanvas(R,T):Mc("canvas")}function m(R,T,W){let ce=1;const oe=Je(R);if((oe.width>W||oe.height>W)&&(ce=W/Math.max(oe.width,oe.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ye=Math.floor(ce*oe.width),fe=Math.floor(ce*oe.height);f===void 0&&(f=d(ye,fe));const te=T?d(ye,fe):f;return te.width=ye,te.height=fe,te.getContext("2d").drawImage(R,0,0,ye,fe),je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ye+"x"+fe+")."),te}else return"data"in R&&je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function _(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,T,W,ce,oe,ye=!1){if(R!==null){if(n[R]!==void 0)return n[R];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;ce&&(fe=e.get("EXT_texture_norm16"),fe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=T;if(T===n.RED&&(W===n.FLOAT&&(te=n.R32F),W===n.HALF_FLOAT&&(te=n.R16F),W===n.UNSIGNED_BYTE&&(te=n.R8),W===n.UNSIGNED_SHORT&&fe&&(te=fe.R16_EXT),W===n.SHORT&&fe&&(te=fe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.R8UI),W===n.UNSIGNED_SHORT&&(te=n.R16UI),W===n.UNSIGNED_INT&&(te=n.R32UI),W===n.BYTE&&(te=n.R8I),W===n.SHORT&&(te=n.R16I),W===n.INT&&(te=n.R32I)),T===n.RG&&(W===n.FLOAT&&(te=n.RG32F),W===n.HALF_FLOAT&&(te=n.RG16F),W===n.UNSIGNED_BYTE&&(te=n.RG8),W===n.UNSIGNED_SHORT&&fe&&(te=fe.RG16_EXT),W===n.SHORT&&fe&&(te=fe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RG8UI),W===n.UNSIGNED_SHORT&&(te=n.RG16UI),W===n.UNSIGNED_INT&&(te=n.RG32UI),W===n.BYTE&&(te=n.RG8I),W===n.SHORT&&(te=n.RG16I),W===n.INT&&(te=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGB8UI),W===n.UNSIGNED_SHORT&&(te=n.RGB16UI),W===n.UNSIGNED_INT&&(te=n.RGB32UI),W===n.BYTE&&(te=n.RGB8I),W===n.SHORT&&(te=n.RGB16I),W===n.INT&&(te=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),W===n.UNSIGNED_INT&&(te=n.RGBA32UI),W===n.BYTE&&(te=n.RGBA8I),W===n.SHORT&&(te=n.RGBA16I),W===n.INT&&(te=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&fe&&(te=fe.RGB16_EXT),W===n.SHORT&&fe&&(te=fe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),T===n.RGBA){const re=ye?yc:dt.getTransfer(oe);W===n.FLOAT&&(te=n.RGBA32F),W===n.HALF_FLOAT&&(te=n.RGBA16F),W===n.UNSIGNED_BYTE&&(te=re===St?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&fe&&(te=fe.RGBA16_EXT),W===n.SHORT&&fe&&(te=fe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(R,T){let W;return R?T===null||T===Zi||T===Uo?W=n.DEPTH24_STENCIL8:T===Ci?W=n.DEPTH32F_STENCIL8:T===ul&&(W=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===Uo?W=n.DEPTH_COMPONENT24:T===Ci?W=n.DEPTH_COMPONENT32F:T===ul&&(W=n.DEPTH_COMPONENT16),W}function S(R,T){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function L(R){const T=new WeakRef(R);i.get(R).__ref=T,g.add(T),y.register(R,T,T)}function b(R){const T=i.get(R).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function N(R){D(R.target)}function U(R){P(R.target)}function D(R){R.removeEventListener("dispose",N),b(R),X(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&h.delete(R)}function P(R){R.removeEventListener("dispose",U),b(R),H(R)}function O(){for(const R of g){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):D(T))}g.clear(),h.clear()}function X(R){const T=i.get(R);if(T.__webglInit===void 0)return;const W=R.source,ce=p.get(W);if(ce){const oe=ce[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&B(R),Object.keys(ce).length===0&&p.delete(W)}i.remove(R)}function B(R){const T=i.get(R);n.deleteTexture(T.__webglTexture);const W=R.source,ce=p.get(W);delete ce[T.__cacheKey],o.memory.textures--}function H(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&D(W),R.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let ye=0;ye<T.__webglFramebuffer[oe].length;ye++)n.deleteFramebuffer(T.__webglFramebuffer[oe][ye]);else n.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)n.deleteFramebuffer(T.__webglFramebuffer[oe]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ce=R.textures;for(let oe=0,ye=ce.length;oe<ye;oe++){const fe=i.get(ce[oe]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(ce[oe])}i.remove(R)}let k=0;function V(){k=0}function q(){return k}function ae(R){k=R}function Ue(){const R=k;return R>=r.maxTextures&&je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,R}function Q(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function de(R,T){const W=i.get(R);if(R.isVideoTexture&&yt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const ce=R.image;if(ce===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function Ce(R,T){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ne(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function xe(R,T){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ne(W,R,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function ve(R,T){const W=i.get(R);if(R.version>0&&W.__version!==R.version){ue(W,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}const He={[ll]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[Td]:n.MIRRORED_REPEAT},st={[un]:n.NEAREST,[fw]:n.NEAREST_MIPMAP_NEAREST,[Hl]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Uh]:n.LINEAR_MIPMAP_NEAREST,[kr]:n.LINEAR_MIPMAP_LINEAR},Ge={[gw]:n.NEVER,[My]:n.ALWAYS,[vw]:n.LESS,[xy]:n.LEQUAL,[_w]:n.EQUAL,[yy]:n.GEQUAL,[xw]:n.GREATER,[yw]:n.NOTEQUAL};function pe(R,T){if(T.type===Ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===Uh||T.magFilter===Hl||T.magFilter===kr||T.minFilter===Mn||T.minFilter===Uh||T.minFilter===Hl||T.minFilter===kr)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,He[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,He[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,He[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,st[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,st[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==Hl&&T.minFilter!==kr||T.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Re(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),L(T));const ce=T.source;let oe=p.get(ce);oe===void 0&&(oe={},p.set(ce,oe));const ye=Q(T);if(ye!==R.__cacheKey){oe[ye]===void 0&&(oe[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[ye].usedTimes++;const fe=oe[R.__cacheKey];fe!==void 0&&(oe[R.__cacheKey].usedTimes--,fe.usedTimes===0&&B(T)),R.__cacheKey=ye,R.__webglTexture=oe[ye].texture}return W}function K(R,T,W){return Math.floor(Math.floor(R/W)/T)}function se(R,T,W,ce){const ye=R.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,ce,T.data);else{ye.sort((F,ie)=>F.start-ie.start);let fe=0;for(let F=1;F<ye.length;F++){const ie=ye[fe],ee=ye[F],be=ie.start+ie.count,we=K(ee.start,T.width,4),z=K(ie.start,T.width,4);ee.start<=be+1&&we===z&&K(ee.start+ee.count-1,T.width,4)===we?ie.count=Math.max(ie.count,ee.start+ee.count-ie.start):(++fe,ye[fe]=ee)}ye.length=fe+1;const te=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let F=0,ie=ye.length;F<ie;F++){const ee=ye[F],be=Math.floor(ee.start/4),we=Math.ceil(ee.count/4),z=be%T.width,J=Math.floor(be/T.width),he=we,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,z,J,he,Y,W,ce,T.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function ne(R,T,W){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);const oe=Re(R,T),ye=T.source;t.bindTexture(ce,R.__webglTexture,n.TEXTURE0+W);const fe=i.get(ye);if(ye.version!==fe.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Y=dt.getPrimaries(dt.workingColorSpace),me=T.colorSpace===Fr?null:dt.getPrimaries(T.colorSpace),We=T.colorSpace===Fr||Y===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let re=m(T.image,!1,r.maxTextureSize);re=ke(T,re);const Me=s.convert(T.format,T.colorSpace),F=s.convert(T.type);let ie=E(T.internalFormat,Me,F,T.normalized,T.colorSpace,T.isVideoTexture);pe(ce,T);let ee;const be=T.mipmaps,we=T.isVideoTexture!==!0,z=fe.__version===void 0||oe===!0,J=ye.dataReady,he=S(T,re);if(T.isDepthTexture)ie=x(T.format===Hr,T.type),z&&(we?t.texStorage2D(n.TEXTURE_2D,1,ie,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,ie,re.width,re.height,0,Me,F,null));else if(T.isDataTexture)if(be.length>0){we&&z&&t.texStorage2D(n.TEXTURE_2D,he,ie,be[0].width,be[0].height);for(let Y=0,me=be.length;Y<me;Y++)ee=be[Y],we?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,Me,F,ee.data):t.texImage2D(n.TEXTURE_2D,Y,ie,ee.width,ee.height,0,Me,F,ee.data);T.generateMipmaps=!1}else we?(z&&t.texStorage2D(n.TEXTURE_2D,he,ie,re.width,re.height),J&&se(T,re,Me,F)):t.texImage2D(n.TEXTURE_2D,0,ie,re.width,re.height,0,Me,F,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){we&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ie,be[0].width,be[0].height,re.depth);for(let Y=0,me=be.length;Y<me;Y++)if(ee=be[Y],T.format!==Ri)if(Me!==null)if(we){if(J)if(T.layerUpdates.size>0){const We=iv(ee.width,ee.height,T.format,T.type);for(const Se of T.layerUpdates){const ot=ee.data.subarray(Se*We/ee.data.BYTES_PER_ELEMENT,(Se+1)*We/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,Se,ee.width,ee.height,1,Me,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,re.depth,Me,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,ie,ee.width,ee.height,re.depth,0,ee.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,re.depth,Me,F,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,ie,ee.width,ee.height,re.depth,0,Me,F,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{we&&z&&t.texStorage2D(n.TEXTURE_2D,he,ie,be[0].width,be[0].height);for(let Y=0,me=be.length;Y<me;Y++)ee=be[Y],T.format!==Ri?Me!==null?we?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,Me,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,ie,ee.width,ee.height,0,ee.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,Me,F,ee.data):t.texImage2D(n.TEXTURE_2D,Y,ie,ee.width,ee.height,0,Me,F,ee.data)}else if(T.isDataArrayTexture)if(we){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ie,re.width,re.height,re.depth),J)if(T.layerUpdates.size>0){const Y=iv(re.width,re.height,T.format,T.type);for(const me of T.layerUpdates){const We=re.data.subarray(me*Y/re.data.BYTES_PER_ELEMENT,(me+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,re.width,re.height,1,Me,F,We)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,F,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,re.width,re.height,re.depth,0,Me,F,re.data);else if(T.isData3DTexture)we?(z&&t.texStorage3D(n.TEXTURE_3D,he,ie,re.width,re.height,re.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,F,re.data)):t.texImage3D(n.TEXTURE_3D,0,ie,re.width,re.height,re.depth,0,Me,F,re.data);else if(T.isFramebufferTexture){if(z)if(we)t.texStorage2D(n.TEXTURE_2D,he,ie,re.width,re.height);else{let Y=re.width,me=re.height;for(let We=0;We<he;We++)t.texImage2D(n.TEXTURE_2D,We,ie,Y,me,0,Me,F,null),Y>>=1,me>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),re.parentNode!==Y){Y.appendChild(re),h.add(T),Y.onpaint=me=>{const We=me.changedElements;for(const Se of h)We.includes(Se.image)&&(Se.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,re);else{const We=n.RGBA,Se=n.RGBA,ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,We,Se,ot,re)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(we&&z){const Y=Je(be[0]);t.texStorage2D(n.TEXTURE_2D,he,ie,Y.width,Y.height)}for(let Y=0,me=be.length;Y<me;Y++)ee=be[Y],we?J&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Me,F,ee):t.texImage2D(n.TEXTURE_2D,Y,ie,Me,F,ee);T.generateMipmaps=!1}else if(we){if(z){const Y=Je(re);t.texStorage2D(n.TEXTURE_2D,he,ie,Y.width,Y.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,F,re)}else t.texImage2D(n.TEXTURE_2D,0,ie,Me,F,re);_(T)&&T.mipmapsAutoUpdate===!0&&M(ce),fe.__version=ye.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ue(R,T,W){if(T.image.length!==6)return;const ce=Re(R,T),oe=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);const ye=i.get(oe);if(oe.version!==ye.__version||ce===!0){t.activeTexture(n.TEXTURE0+W);const fe=dt.getPrimaries(dt.workingColorSpace),te=T.colorSpace===Fr?null:dt.getPrimaries(T.colorSpace),re=T.colorSpace===Fr||fe===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Me=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ie=[];for(let Se=0;Se<6;Se++)!Me&&!F?ie[Se]=m(T.image[Se],!0,r.maxCubemapSize):ie[Se]=F?T.image[Se].image:T.image[Se],ie[Se]=ke(T,ie[Se]);const ee=ie[0],be=s.convert(T.format,T.colorSpace),we=s.convert(T.type);let z=E(T.internalFormat,be,we,T.normalized,T.colorSpace);const J=T.isVideoTexture!==!0,he=ye.__version===void 0||ce===!0,Y=oe.dataReady;let me=S(T,ee);pe(n.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(z=x(T.format===Hr,T.type),he)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,z,ee.width,ee.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,z,ee.width,ee.height,0,be,we,null)}else if(Me){J&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,z,ee.width,ee.height);for(let Se=0;Se<6;Se++){We=ie[Se].mipmaps;for(let ot=0;ot<We.length;ot++){const bt=We[ot];T.format!==Ri?be!==null?J?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,0,0,bt.width,bt.height,be,bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,z,bt.width,bt.height,0,bt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,0,0,bt.width,bt.height,be,we,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot,z,bt.width,bt.height,0,be,we,bt.data)}}}else{if(We=T.mipmaps,J&&he){We.length>0&&me++;const Se=Je(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,z,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(F){J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ie[Se].width,ie[Se].height,be,we,ie[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,z,ie[Se].width,ie[Se].height,0,be,we,ie[Se].data);for(let ot=0;ot<We.length;ot++){const Nt=We[ot].image[Se].image;J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,0,0,Nt.width,Nt.height,be,we,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,z,Nt.width,Nt.height,0,be,we,Nt.data)}}else{J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,be,we,ie[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,z,be,we,ie[Se]);for(let ot=0;ot<We.length;ot++){const bt=We[ot];J?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,0,0,be,we,bt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ot+1,z,be,we,bt.image[Se])}}}_(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ye.__version=oe.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ge(R,T,W,ce,oe,ye){const fe=s.convert(W.format,W.colorSpace),te=s.convert(W.type),re=E(W.internalFormat,fe,te,W.normalized,W.colorSpace),Me=i.get(T),F=i.get(W);if(F.__renderTarget=T,!Me.__hasExternalTextures){const ie=Math.max(1,T.width>>ye),ee=Math.max(1,T.height>>ye);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,ye,re,ie,ee,T.depth,0,fe,te,null):t.texImage2D(oe,ye,re,ie,ee,0,fe,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,oe,F.__webglTexture,0,et(T)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,oe,F.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(R,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){const ce=T.depthTexture,oe=ce&&ce.isDepthTexture?ce.type:null,ye=x(T.stencilBuffer,oe),fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(T),ye,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(T),ye,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ye,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,R)}else{const ce=T.textures;for(let oe=0;oe<ce.length;oe++){const ye=ce[oe],fe=s.convert(ye.format,ye.colorSpace),te=s.convert(ye.type),re=E(ye.internalFormat,fe,te,ye.normalized,ye.colorSpace);Te(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et(T),re,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,et(T),re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,re,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(R,T,W){const ce=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=i.get(T.depthTexture);oe.__renderTarget=T;const ye=ce?T.depthTexture.image[0]:T.depthTexture.image;(!oe.__webglTexture||ye.width!==T.width||ye.height!==T.height)&&(ye.width=T.width,ye.height=T.height,T.depthTexture.needsUpdate=!0),ce?ve(T.depthTexture,0):de(T.depthTexture,0);const fe=oe.__webglTexture,te=et(T),re=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,Me=T.depthTexture.format===Hr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Qr)Te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,re,fe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,Me,re,fe,0);else if(T.depthTexture.format===Hr)Te(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,re,fe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,Me,re,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){const T=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const ce=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",oe)};ce.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=ce}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)Pe(T.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?Pe(T.__webglFramebuffer[0],R,0):Pe(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),$e(T.__webglDepthbuffer[ce],R,!1);else{const oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ye)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),$e(T.__webglDepthbuffer,R,!1);else{const oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(R,T,W){const ce=i.get(R);T!==void 0&&ge(ce.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ze(R)}function De(R){const T=R.texture,W=i.get(R),ce=i.get(T);R.addEventListener("dispose",U),L(R);const oe=R.textures,ye=R.isWebGLCubeRenderTarget===!0,fe=oe.length>1;if(fe||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,o.memory.textures++),ye){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let re=0;re<T.mipmaps.length;re++)W.__webglFramebuffer[te][re]=n.createFramebuffer()}else W.__webglFramebuffer[te]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)W.__webglFramebuffer[te]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(fe)for(let te=0,re=oe.length;te<re;te++){const Me=i.get(oe[te]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Te(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<oe.length;te++){const re=oe[te];W.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[te]);const Me=s.convert(re.format,re.colorSpace),F=s.convert(re.type),ie=E(re.internalFormat,Me,F,re.normalized,re.colorSpace,R.isXRRenderTarget===!0),ee=et(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ie,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,W.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),pe(n.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)ge(W.__webglFramebuffer[te][re],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else ge(W.__webglFramebuffer[te],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);_(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let te=0,re=oe.length;te<re;te++){const Me=oe[te],F=i.get(Me);let ie=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,F.__webglTexture),pe(ie,Me),ge(W.__webglFramebuffer,R,Me,n.COLOR_ATTACHMENT0+te,ie,0),_(Me)&&M(ie)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,ce.__webglTexture),pe(te,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)ge(W.__webglFramebuffer[re],R,T,n.COLOR_ATTACHMENT0,te,re);else ge(W.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,te,0);_(T)?M(te):T.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ze(R)}function C(R){const T=R.textures;for(let W=0,ce=T.length;W<ce;W++){const oe=T[W];if(_(oe)&&oe.mipmapsAutoUpdate===!0){const ye=w(R),fe=i.get(oe).__webglTexture;t.bindTexture(ye,fe),M(ye),t.unbindTexture()}}}const Ae=[];function Le(R){if(R.samples>0){if(Te(R)===!1){const T=R.textures,W=R.width,ce=R.height;let oe=n.COLOR_BUFFER_BIT;const ye=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(R),te=T.length>1;if(te)for(let Me=0;Me<T.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Me=0;Me<T.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Me]);const F=i.get(T[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,W,ce,0,0,W,ce,oe,n.NEAREST),l===!0&&(Ae.length=0,Ae.push(n.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ae.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let Me=0;Me<T.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Me]);const F=i.get(T[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function et(R){return Math.min(r.maxSamples,R.samples)}function Te(R){const T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function yt(R){const T=o.render.frame;c.get(R)!==T&&(c.set(R,T),R.update())}function ke(R,T){const W=R.colorSpace,ce=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==xc&&W!==Fr&&(dt.getTransfer(W)===St?(ce!==Ri||oe!==jn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",W)),T}function Je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Ue,this.resetTextureUnits=V,this.getTextureUnits=q,this.setTextureUnits=ae,this.setTexture2D=de,this.setTexture2DArray=Ce,this.setTexture3D=xe,this.setTextureCube=ve,this.rebindTextures=Qe,this.setupRenderTarget=De,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Te,this.dispose=O}function RC(n,e){function t(i,r=Fr){let s;const o=dt.getTransfer(r);if(i===jn)return n.UNSIGNED_BYTE;if(i===gm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===my)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dy)return n.BYTE;if(i===py)return n.SHORT;if(i===ul)return n.UNSIGNED_SHORT;if(i===mm)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===vy)return n.ALPHA;if(i===_y)return n.RGB;if(i===Ri)return n.RGBA;if(i===Qr)return n.DEPTH_COMPONENT;if(i===Hr)return n.DEPTH_STENCIL;if(i===_m)return n.RED;if(i===xm)return n.RED_INTEGER;if(i===Cs)return n.RG;if(i===ym)return n.RG_INTEGER;if(i===Mm)return n.RGBA_INTEGER;if(i===ku||i===Hu||i===Gu||i===Vu)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ku)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ku)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ad||i===bd||i===Cd||i===Rd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ad)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pd||i===Ld||i===Nd||i===Id||i===Dd||i===vc||i===Ud)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pd||i===Ld)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Id)return s.COMPRESSED_R11_EAC;if(i===Dd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===vc)return s.COMPRESSED_RG11_EAC;if(i===Ud)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fd||i===Od||i===zd||i===Bd||i===kd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===Yd||i===qd||i===$d||i===Kd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Od)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$d)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zd||i===Jd||i===Qd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zd)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jd||i===ep||i===_c||i===tp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===jd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ep)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const PC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LC=`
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

}`;class NC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Uy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new cn({vertexShader:PC,fragmentShader:LC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new th(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IC extends Ds{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,g=null;const y=typeof XRWebGLBinding<"u",v=new NC,d={},m=t.getContextAttributes();let _=null,M=null;const w=[],E=[],x=new le;let S=null,L=null;const b=new Qn;b.viewport=new Ot;const N=new Qn;N.viewport=new Ot;const U=[b,N],D=new VE;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=w[Q];return de===void 0&&(de=new Wh,w[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=w[Q];return de===void 0&&(de=new Wh,w[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=w[Q];return de===void 0&&(de=new Wh,w[Q]=de),de.getHandSpace()};function X(Q){const de=E.indexOf(Q.inputSource);if(de===-1)return;const Ce=w[de];Ce!==void 0&&(Ce.update(Q.inputSource,Q.frame,u||o),Ce.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",H);for(let Q=0;Q<w.length;Q++){const de=E[Q];de!==null&&(E[Q]=null,w[Q].disconnect(de))}P=null,O=null,v.reset();for(const Q in d)delete d[Q];if(e.setRenderTarget(_),p=null,f=null,h=null,r=null,M=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),L!==null){const Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",B),r.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,xe=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=m.stencil?Hr:Qr,xe=m.stencil?Uo:Zi);const He={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(He),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Un(f.textureWidth,f.textureHeight,{format:Ri,type:jn,depthTexture:new Bo(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Un(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(Q){for(let de=0;de<Q.removed.length;de++){const Ce=Q.removed[de],xe=E.indexOf(Ce);xe>=0&&(E[xe]=null,w[xe].disconnect(Ce))}for(let de=0;de<Q.added.length;de++){const Ce=Q.added[de];let xe=E.indexOf(Ce);if(xe===-1){for(let He=0;He<w.length;He++)if(He>=E.length){E.push(Ce),xe=He;break}else if(E[He]===null){E[He]=Ce,xe=He;break}if(xe===-1)break}const ve=w[xe];ve&&ve.connect(Ce)}}function k(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let de=Q.near,Ce=Q.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(Ce=v.depthFar)),D.near=N.near=b.near=de,D.far=N.far=b.far=Ce,(P!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,O=D.far),D.layers.mask=Q.layers.mask|6,b.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;const xe=Q.parent,ve=D.cameras;k(D,xe);for(let He=0;He<ve.length;He++)k(ve[He],xe);D.projectionMatrix.copy(b.projectionMatrix),D.projectionMatrixInverse.copy(b.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),V(Q,D,xe)};function V(Q,de,Ce){Ce===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(Ce.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=np*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(Q){return d[Q]};let q=null;function ae(Q,de){if(c=de.getViewerPose(u||o),g=de,c!==null){const Ce=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let xe=!1;Ce.length!==D.cameras.length&&(D.cameras.length=0,xe=!0);for(let Ge=0;Ge<Ce.length;Ge++){const pe=Ce[Ge];let Re=null;if(p!==null)Re=p.getViewport(pe);else{const se=h.getViewSubImage(f,pe);Re=se.viewport,Ge===0&&(e.setRenderTargetTextures(M,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(M))}let K=U[Ge];K===void 0&&(K=new Qn,K.layers.enable(Ge),K.viewport=new Ot,U[Ge]=K),K.matrix.fromArray(pe.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(pe.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Re.x,Re.y,Re.width,Re.height),Ge===0&&(D.matrix.copy(K.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),xe===!0&&D.cameras.push(K)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const Ge=h.getDepthInformation(Ce[0]);Ge&&Ge.isValid&&Ge.texture&&v.init(Ge,r.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let Ge=0;Ge<Ce.length;Ge++){const pe=Ce[Ge].camera;if(pe){let Re=d[pe];Re||(Re=new Uy,d[pe]=Re);const K=h.getCameraImage(pe);Re.sourceTexture=K}}}}for(let Ce=0;Ce<w.length;Ce++){const xe=E[Ce],ve=w[Ce];xe!==null&&ve!==void 0&&ve.update(xe,de,u||o)}q&&q(Q,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}const Ue=new Zy;Ue.setAnimationLoop(ae),this.setAnimationLoop=function(Q){q=Q},this.dispose=function(){}}}const DC=new xt,oM=new tt;oM.set(-1,0,0,0,1,0,0,0,1);function UC(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Xy(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,m,_,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),c(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),f(v,d),d.isMeshPhysicalMaterial&&p(v,d,M)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),y(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,m,_):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===wn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===wn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const m=e.get(d),_=m.envMap,M=m.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(DC.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(oM),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,m,_){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=_*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===wn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function y(v,d){const m=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function FC(n,e,t,i){let r={},s={};function o(m,_){const M=_.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,_){let M=r[m.id];M===void 0&&(g(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",v));const w=_.program;i.updateUBOMapping(m,w);const E=e.render.frame;s[m.id]!==E&&(u(m),s[m.id]=E)}function l(m){const _=n.createBuffer(),M=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function u(m){const _=r[m.id],M=m.uniforms,w=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,x=M.length;E<x;E++){const S=M[E];if(Array.isArray(S))for(let L=0,b=S.length;L<b;L++)c(S[L],E,L,w);else c(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,_,M,w){if(f(m,_,M,w)===!0){const E=m.__offset,x=m.value;if(Array.isArray(x)){let S=0;for(let L=0;L<x.length;L++){const b=x[L],N=y(b,!0);h(b,m.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,m.__data)}}function h(m,_,M){typeof m=="number"||typeof m=="boolean"?_[M]=m:m.isMatrix3?(_[M]=m.elements[0],_[M+1]=m.elements[1],_[M+2]=m.elements[2],_[M+3]=0,_[M+4]=m.elements[3],_[M+5]=m.elements[4],_[M+6]=m.elements[5],_[M+7]=0,_[M+8]=m.elements[6],_[M+9]=m.elements[7],_[M+10]=m.elements[8],_[M+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-M),M):m.toArray(_,M)}function f(m,_,M,w){const E=m.value,x=_+"_"+M;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);const S=w[x];let L=!1;for(let b=0;b<E.length;b++)p(E[b],S,b)===!0&&(L=!0);return L}return p(E,w,x)}function p(m,_,M){if(_[M]===void 0)return typeof m=="number"||typeof m=="boolean"?_[M]=m:ArrayBuffer.isView(m)?_[M]=m.slice():_[M]=m.clone(),!0;{const w=_[M];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return _[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function g(m){const _=m.uniforms;let M=0;const w=16;for(let x=0,S=_.length;x<S;x++){const L=Array.isArray(_[x])?_[x]:[_[x]];for(let b=0,N=L.length;b<N;b++){const U=L[b],D=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(_[x])||Array.isArray(U.value);let O=M;for(let B=0,H=D.length;B<H;B++){const k=D[B],V=y(k,P),q=M%w,ae=q%V.boundary,Ue=q+ae;M+=ae,Ue!==0&&w-Ue<V.storage&&(M+=w-Ue),B===0&&(O=M),M+=V.storage}const X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((M-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}const E=M%w;return E>0&&(M+=w-E),m.__size=M,m.__cache={},this}function y(m,_){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):je("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(m){const _=m.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:d}}const OC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function zC(){return Bi===null&&(Bi=new bm(OC,16,16,Cs,Dn),Bi.name="DFG_LUT",Bi.minFilter=Mn,Bi.magFilter=Mn,Bi.wrapS=hr,Bi.wrapT=hr,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class BC{constructor(e={}){const{canvas:t=Sw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=jn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const y=p,v=new Set([Mm,ym,xm]),d=new Set([jn,Zi,ul,Uo,gm,vm]),m=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const x=[],S=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let N=!1,U=null,D=null,P=null,O=null;this._outputColorSpace=Jn;let X=0,B=0,H=null,k=-1,V=null;const q=new Ot,ae=new Ot;let Ue=null;const Q=new Ee(0);let de=0,Ce=t.width,xe=t.height,ve=1,He=null,st=null;const Ge=new Ot(0,0,Ce,xe),pe=new Ot(0,0,Ce,xe);let Re=!1;const K=new hl,se=new Cm;let ne=!1,ue=!1;const ge=new xt,$e=new I,Pe=new Ot,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function De(){return H===null?ve:1}let C=i;function Ae(A,G){return t.getContext(A,G)}let Le,et,Te,yt,ke,Je,R,T,W,ce,oe,ye,fe,te,re,Me,F,ie,ee,be,we,z,J;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lm}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Se,!1),C===null){const G="webgl2";if(C=Ae(G,A),C===null)throw Ae(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),gt("WebGLRenderer: "+A.message),A}function he(){Le=new G2(C),Le.init(),we=new RC(C,Le),et=new L2(C,Le,e,we),Te=new bC(C,Le),et.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),D=C.createFramebuffer(),P=C.createFramebuffer(),O=C.createFramebuffer(),yt=new X2(C),ke=new dC,Je=new CC(C,Le,Te,ke,et,we,yt),R=new H2(b),T=new qE(C),z=new R2(C,T),W=new V2(C,T,yt,z),ce=new q2(C,W,T,z,yt),ie=new Y2(C,et,Je),re=new N2(ke),oe=new fC(b,R,Le,et,z,re),ye=new UC(b,ke),fe=new mC,te=new MC(Le),F=new C2(b,R,Te,ce,g,l),Me=new AC(b,ce,et),J=new FC(C,yt,et,Te),ee=new P2(C,Le,yt),be=new W2(C,Le,yt),yt.programs=oe.programs,b.capabilities=et,b.extensions=Le,b.properties=ke,b.renderLists=fe,b.shadowMap=Me,b.state=Te,b.info=yt}y!==jn&&(L=new K2(y,t.width,t.height,a,r,s));const Y=new IC(b,C);this.xr=Y,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const A=Le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(Ce,xe,!1))},this.getSize=function(A){return A.set(Ce,xe)},this.setSize=function(A,G,j=!0){if(Y.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,xe=G,t.width=Math.floor(A*ve),t.height=Math.floor(G*ve),j===!0&&(t.style.width=A+"px",t.style.height=G+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Ce*ve,xe*ve).floor()},this.setDrawingBufferSize=function(A,G,j){Ce=A,xe=G,ve=j,t.width=Math.floor(A*j),t.height=Math.floor(G*j),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(y===jn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Ge)},this.setViewport=function(A,G,j,$){A.isVector4?Ge.set(A.x,A.y,A.z,A.w):Ge.set(A,G,j,$),Te.viewport(q.copy(Ge).multiplyScalar(De()).round())},this.getScissor=function(A){return A.copy(pe)},this.setScissor=function(A,G,j,$){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,G,j,$),Te.scissor(ae.copy(pe).multiplyScalar(De()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){Te.setScissorTest(Re=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){st=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,j=!0){let $=0;if(A){let Z=!1;if(H!==null){const Ie=H.texture.format;Z=v.has(Ie)}if(Z){const Ie=H.texture.type,Xe=d.has(Ie),Ne=F.getClearColor(),ze=F.getClearAlpha(),Ke=Ne.r,it=Ne.g,ht=Ne.b;Xe?(m[0]=Ke,m[1]=it,m[2]=ht,m[3]=ze,C.clearBufferuiv(C.COLOR,0,m)):(_[0]=Ke,_[1]=it,_[2]=ht,_[3]=ze,C.clearBufferiv(C.COLOR,0,_))}else $|=C.COLOR_BUFFER_BIT}G&&($|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),F.dispose(),fe.dispose(),te.dispose(),Je.dispose(),ke.dispose(),R.dispose(),ce.dispose(),W.dispose(),z.dispose(),J.dispose(),oe.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ji),Y.removeEventListener("sessionend",Fi),Xt.stop()};function me(A){A.preventDefault(),Sc("WebGLRenderer: Context Lost."),N=!0}function We(){Sc("WebGLRenderer: Context Restored."),N=!1;const A=yt.autoReset,G=Me.enabled,j=Me.autoUpdate,$=Me.needsUpdate,Z=Me.type;he(),yt.autoReset=A,Me.enabled=G,Me.autoUpdate=j,Me.needsUpdate=$,Me.type=Z}function Se(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){const G=A.target;G.removeEventListener("dispose",ot),bt(G)}function bt(A){Nt(A),ke.remove(A)}function Nt(A){const G=ke.get(A).programs;G!==void 0&&(G.forEach(function(j){oe.releaseProgram(j)}),A.isShaderMaterial&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,j,$,Z,Ie){G===null&&(G=Ze);const Xe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ne=fM(A,G,j,$,Z);Te.setMaterial($,Xe);let ze=j.index,Ke=1;if($.wireframe===!0){if(ze=W.getWireframeAttribute(j),ze===void 0)return;Ke=2}const it=j.drawRange,ht=j.attributes.position;let Ye=it.start*Ke,ft=(it.start+it.count)*Ke;Ie!==null&&(Ye=Math.max(Ye,Ie.start*Ke),ft=Math.min(ft,(Ie.start+Ie.count)*Ke)),ze!==null?(Ye=Math.max(Ye,0),ft=Math.min(ft,ze.count)):ht!=null&&(Ye=Math.max(Ye,0),ft=Math.min(ft,ht.count));const Yt=ft-Ye;if(Yt<0||Yt===1/0)return;z.setup(Z,$,Ne,j,ze);let Ct,Tt=ee;if(ze!==null&&(Ct=T.get(ze),Tt=be,Tt.setIndex(Ct)),Z.isMesh)$.wireframe===!0?(Te.setLineWidth($.wireframeLinewidth*De()),Tt.setMode(C.LINES)):Tt.setMode(C.TRIANGLES);else if(Z.isLine){let dn=$.linewidth;dn===void 0&&(dn=1),Te.setLineWidth(dn*De()),Z.isLineSegments?Tt.setMode(C.LINES):Z.isLineLoop?Tt.setMode(C.LINE_LOOP):Tt.setMode(C.LINE_STRIP)}else Z.isPoints?Tt.setMode(C.POINTS):Z.isSprite&&Tt.setMode(C.TRIANGLES);if(Z.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const dn=Z._multiDrawStarts,qe=Z._multiDrawCounts,bn=Z._multiDrawCount,Mt=ze?T.get(ze).bytesPerElement:1,rs=ke.get($).currentProgram.getUniforms();for(let pn=0;pn<bn;pn++)rs.setValue(C,"_gl_DrawID",pn),Tt.render(dn[pn]/Mt,qe[pn])}else if(Z.isInstancedMesh)Tt.renderInstances(Ye,Yt,Z.count);else if(j.isInstancedBufferGeometry){const dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,qe=Math.min(j.instanceCount,dn);Tt.renderInstances(Ye,Yt,qe)}else Tt.render(Ye,Yt)};function Wt(A,G,j,$){U!==null&&A.isNodeMaterial&&U.setObject($,A),ne===!0&&re.setState(A,j,!1),A.transparent===!0&&A.side===sn&&A.forceSinglePass===!1?(A.side=wn,A.needsUpdate=!0,Zo(A,G,$),A.side=bs,A.needsUpdate=!0,Zo(A,G,$),A.side=sn):Zo(A,G,$)}this.compile=function(A,G,j=null){j===null&&(j=A),U!==null&&U.renderStart(A,G,j),E=te.get(j),E.init(G),S.push(E),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),A!==j&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),ue=this.localClippingEnabled,ne=re.init(this.clippingPlanes,ue),ne===!0&&re.setGlobalState(this.clippingPlanes,G),U!==null&&Me.render(E.state.shadowsArray,j,G);const $=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ie=Z.material;if(Ie)if(Array.isArray(Ie))for(let Xe=0;Xe<Ie.length;Xe++){const Ne=Ie[Xe];Wt(Ne,j,G,Z),$.add(Ne)}else Wt(Ie,j,G,Z),$.add(Ie)}),E=S.pop(),U!==null&&U.renderEnd(),$},this.compileAsync=function(A,G,j=null){const $=this.compile(A,G,j);return new Promise(Z=>{function Ie(){if($.forEach(function(Xe){const ze=ke.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&$.delete(Xe)}),$.size===0){Z(A);return}setTimeout(Ie,10)}Le.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let An=null;function Xn(A){An&&An(A)}function ji(){Xt.stop()}function Fi(){Xt.start()}const Xt=new Zy;Xt.setAnimationLoop(Xn),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(A){An=A,Y.setAnimationLoop(A),A===null?Xt.stop():Xt.start()},Y.addEventListener("sessionstart",ji),Y.addEventListener("sessionend",Fi),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(A,G);const j=Y.enabled===!0&&Y.isPresenting===!0,$=L!==null&&(H===null||j)&&L.begin(b,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,G,H),E=te.get(A,S.length),E.init(G),E.state.textureUnits=Je.getTextureUnits(),S.push(E),ge.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?se.setFromArrayCamera(G):K.setFromProjectionMatrix(ge,Pi,G.reversedDepth),ue=this.localClippingEnabled,ne=re.init(this.clippingPlanes,ue),w=fe.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const Xe=b.xr.getDepthSensingMesh();Xe!==null&&Yn(Xe,G,-1/0,b.sortObjects)}Yn(A,G,0,b.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),b.sortObjects===!0&&w.sort(He,st),Qe=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Qe&&F.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ne===!0&&re.beginShadows();const Z=E.state.shadowsArray;if(Me.render(Z,A,G),ne===!0&&re.endShadows(),($&&L.hasRenderPass())===!1){const Xe=w.opaque,Ne=w.transmissive;if(E.setupLights(),G.isArrayCamera){const ze=G.cameras;if(Ne.length>0)for(let Ke=0,it=ze.length;Ke<it;Ke++){const ht=ze[Ke];si(Xe,Ne,A,ht)}Qe&&F.render(A);for(let Ke=0,it=ze.length;Ke<it;Ke++){const ht=ze[Ke];vi(w,A,ht,ht.viewport)}}else Ne.length>0&&si(Xe,Ne,A,G),Qe&&F.render(A),vi(w,A,G)}H!==null&&B===0&&(Je.updateMultisampleRenderTarget(H),Je.updateRenderTargetMipmap(H)),$&&L.end(b),A.isScene===!0&&A.onAfterRender(b,A,G),z.resetDefaultState(),k=-1,V=null,S.pop(),S.length>0?(E=S[S.length-1],Je.setTextureUnits(E.state.textureUnits),ne===!0&&re.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function Yn(A,G,j,$){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Xe=G.isArrayCamera?se:K;if(!A.frustumCulled||A.intersectsFrustum(Xe)){$&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);const Ne=ce.update(A),ze=A.material;ze.visible&&w.push(A,Ne,ze,j,Pe.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const Xe=G.isArrayCamera?se:K;if(!A.frustumCulled||A.intersectsFrustum(Xe)){const Ne=ce.update(A),ze=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Pe.copy(Ne.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(ze)){const Ke=Ne.groups;for(let it=0,ht=Ke.length;it<ht;it++){const Ye=Ke[it],ft=ze[Ye.materialIndex];ft&&ft.visible&&w.push(A,Ne,ft,j,Pe.z,Ye,G)}}else ze.visible&&w.push(A,Ne,ze,j,Pe.z,null,G)}}}const Ie=A.children;for(let Xe=0,Ne=Ie.length;Xe<Ne;Xe++)Yn(Ie[Xe],G,j,$)}function vi(A,G,j,$){const{opaque:Z,transmissive:Ie,transparent:Xe}=A;E.setupLightsView(j),ne===!0&&re.setGlobalState(b.clippingPlanes,j),$&&Te.viewport(q.copy($)),Z.length>0&&_i(Z,G,j),Ie.length>0&&_i(Ie,G,j),Xe.length>0&&_i(Xe,G,j),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function si(A,G,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){const Ye=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new Un(1,1,{generateMipmaps:!0,type:Ye?Dn:jn,minFilter:kr,samples:Math.max(4,et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Ie=E.state.transmissionRenderTarget[$.id],Xe=$.viewport||q;Ie.setSize(Xe.z*b.transmissionResolutionScale,Xe.w*b.transmissionResolutionScale);const Ne=b.getRenderTarget(),ze=b.getActiveCubeFace(),Ke=b.getActiveMipmapLevel();b.setRenderTarget(Ie),b.getClearColor(Q),de=b.getClearAlpha(),de<1&&b.setClearColor(16777215,.5),b.clear(),Qe&&F.render(j);const it=b.toneMapping;b.toneMapping=pr;const ht=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),ne===!0&&re.setGlobalState(b.clippingPlanes,$),_i(A,j,$),Je.updateMultisampleRenderTarget(Ie),Je.updateRenderTargetMipmap(Ie),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ft=0,Yt=G.length;ft<Yt;ft++){const Ct=G[ft],{object:Tt,geometry:dn,material:qe,group:bn}=Ct;if(qe.side===sn&&Tt.layers.test($.layers)){const Mt=qe.side;qe.side=wn,qe.needsUpdate=!0,Jm(Tt,j,$,dn,qe,bn),qe.side=Mt,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(Je.updateMultisampleRenderTarget(Ie),Je.updateRenderTargetMipmap(Ie))}b.setRenderTarget(Ne,ze,Ke),b.setClearColor(Q,de),ht!==void 0&&($.viewport=ht),b.toneMapping=it}function _i(A,G,j){const $=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Ie=A.length;Z<Ie;Z++){const Xe=A[Z],{object:Ne,geometry:ze,group:Ke}=Xe;let it=Xe.material;it.allowOverride===!0&&$!==null&&(it=$),Ne.layers.test(j.layers)&&Jm(Ne,G,j,ze,it,Ke)}}function Jm(A,G,j,$,Z,Ie){U!==null&&Z.isNodeMaterial&&U.setObject(A,Z),A.onBeforeRender(b,G,j,$,Z,Ie),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(b,G,j,$,A,Ie),Z.transparent===!0&&Z.side===sn&&Z.forceSinglePass===!1?(Z.side=wn,Z.needsUpdate=!0,b.renderBufferDirect(j,G,$,Z,A,Ie),Z.side=bs,Z.needsUpdate=!0,b.renderBufferDirect(j,G,$,Z,A,Ie),Z.side=sn):b.renderBufferDirect(j,G,$,Z,A,Ie),A.onAfterRender(b,G,j,$,Z,Ie)}function Qm(A){let G=0;for(const j of A)j.texture!==null&&G++;return G}function Zo(A,G,j){G.isScene!==!0&&(G=Ze);const $=ke.get(A),Z=E.state.lights,Ie=E.state.shadowsArray,Xe=Z.state.version,Ne=oe.getParameters(A,Z.state,Ie,G,j,E.state.lightProbeGridArray),ze=oe.getProgramCacheKey(Ne);let Ke=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;const it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=R.get(A.envMap||$.environment,it),$.envMapRotation=$.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",ot),Ke=new Map,$.programs=Ke,$.programVariants=new Map);let ht=Ke.get(ze);if(ht!==void 0){if($.currentProgram===ht&&$.lightsStateVersion===Xe)return e0(A,Ne),ht}else Ne.uniforms=oe.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,j,Ne),A.onBeforeCompile(Ne,b),ht=oe.acquireProgram(Ne,ze),Ke.set(ze,ht),$.uniforms=Ne.uniforms;const Ye=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=re.uniform),e0(A,Ne),$.needsLights=pM(A),$.lightsStateVersion=Xe,$.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.lightProbe.value=Z.state.probe,Ye.sunLights.value=Z.state.sun,Ye.sunLightShadows.value=Z.state.sunShadow,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ye.sunShadowCascade.value=Z.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Qm(E.state.lightProbeGridArray),$.currentProgram=ht,$.uniformsList=null,ht}function hM(A,G,j,$,Z){const Ie=ke.get(A),Xe=Ie.currentProgram.id+","+$+","+Z;let Ne=Ie.programVariants.get(Xe);return Ne===void 0?(Ne=Zo(A,G,j),Ie.programVariants.set(Xe,Ne)):(Ie.currentProgram=Ne,Ie.uniformsList=null,Ie.outputColorSpace=$,Ie.toneMapping=Z),Ne}function jm(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Xu.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function e0(A,G){const j=ke.get(A);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function fM(A,G,j,$,Z){G.isScene!==!0&&(G=Ze),Je.resetTextureUnits();const Ie=G.fog,Xe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Ne=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:dt.workingColorSpace,ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ke=R.get($.envMap||Xe,ze),it=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ht=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ye=!!j.morphAttributes.position,ft=!!j.morphAttributes.normal,Yt=!!j.morphAttributes.color;let Ct=pr;$.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ct=b.toneMapping);const Tt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=Tt!==void 0?Tt.length:0,qe=ke.get($),bn=E.state.lights;if(ne===!0&&(ue===!0||A!==V)){const Dt=A===V&&$.id===k;re.setState($,A,Dt)}let Mt=!1,rs=!1;$.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==bn.state.version||Z.isBatchedMesh&&qe.batching===!1||!Z.isBatchedMesh&&qe.batching===!0||Z.isBatchedMesh&&qe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&qe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&qe.instancing===!1||!Z.isInstancedMesh&&qe.instancing===!0||Z.isSkinnedMesh&&qe.skinning===!1||!Z.isSkinnedMesh&&qe.skinning===!0||Z.isInstancedMesh&&qe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qe.instancingMorph===!1&&Z.morphTexture!==null||qe.envMap!==Ke||$.fog===!0&&qe.fog!==Ie||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==re.numPlanes||qe.numIntersection!==re.numIntersection)||qe.vertexAlphas!==it||qe.vertexTangents!==ht||qe.morphTargets!==Ye||qe.morphNormals!==ft||qe.morphColors!==Yt||qe.morphTargetsCount!==dn||qe.numLightProbeGrids!==Qm(E.state.lightProbeGridArray)?Mt=!0:(qe.outputColorSpace!==Ne||qe.toneMapping!==Ct)&&(rs=!0):(Mt=!0,qe.__version=$.version);let pn=qe.currentProgram;(Mt===!0||rs===!0)&&(pn=rs===!0?hM($,G,Z,Ne,Ct):Zo($,G,Z),U&&$.isNodeMaterial&&U.onUpdateProgram($,pn,qe));let wl=!1,Sr=!1,ss=!1;const mt=pn.getUniforms(),an=qe.uniforms;if(Te.useProgram(pn.program)&&(wl=!0,Sr=!0,ss=!0),$.id!==k&&(k=$.id,Sr=!0),wl||V!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),mt.setValue(C,"projectionMatrix",A.projectionMatrix),mt.setValue(C,"viewMatrix",A.matrixWorldInverse);const tn=mt.map.cameraPosition;tn!==void 0&&tn.setValue(C,$e.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&mt.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&mt.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,Sr=!0,ss=!0)}if(qe.needsLights&&(bn.state.sunShadowMap.length>0&&mt.setValue(C,"sunShadowMap",bn.state.sunShadowMap,Je),bn.state.directionalShadowMap.length>0&&mt.setValue(C,"directionalShadowMap",bn.state.directionalShadowMap,Je),bn.state.spotShadowMap.length>0&&mt.setValue(C,"spotShadowMap",bn.state.spotShadowMap,Je),bn.state.pointShadowMap.length>0&&mt.setValue(C,"pointShadowMap",bn.state.pointShadowMap,Je)),Z.isSkinnedMesh){mt.setOptional(C,Z,"bindMatrix"),mt.setOptional(C,Z,"bindMatrixInverse");const Dt=Z.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),mt.setValue(C,"boneTexture",Dt.boneTexture,Je))}Z.isBatchedMesh&&(mt.setOptional(C,Z,"batchingTexture"),mt.setValue(C,"batchingTexture",Z._matricesTexture,Je),mt.setOptional(C,Z,"batchingIdTexture"),mt.setValue(C,"batchingIdTexture",Z._indirectTexture,Je),mt.setOptional(C,Z,"batchingColorTexture"),Z._colorsTexture!==null&&mt.setValue(C,"batchingColorTexture",Z._colorsTexture,Je));const xi=j.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ie.update(Z,j,pn),(Sr||qe.receiveShadow!==Z.receiveShadow)&&(qe.receiveShadow=Z.receiveShadow,mt.setValue(C,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(an.envMapIntensity.value=G.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=zC()),Sr){if(mt.setValue(C,"toneMappingExposure",b.toneMappingExposure),qe.needsLights&&dM(an,ss),Ie&&$.fog===!0&&ye.refreshFogUniforms(an,Ie),ye.refreshMaterialUniforms(an,$,ve,xe,E.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Dt=M;let tn=0;for(const er of E.state.lightProbeGridArray)er.texture!==null&&(Dt.textures[tn]=er.texture,Dt.min[tn]=er.boundingBox.min,Dt.max[tn]=er.boundingBox.max,Dt.resolution[tn]=er.resolution,tn++);for(const er in Dt)Dt[er].length=tn;an.probesSH.value=Dt.textures,an.probesMin.value=Dt.min,an.probesMax.value=Dt.max,an.probesResolution.value=Dt.resolution}Xu.upload(C,jm(qe),an,Je)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xu.upload(C,jm(qe),an,Je),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&mt.setValue(C,"center",Z.center),mt.setValue(C,"modelViewMatrix",Z.modelViewMatrix),mt.setValue(C,"normalMatrix",Z.normalMatrix),mt.setValue(C,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){const Dt=$.uniformsGroups;for(let tn=0,er=Dt.length;tn<er;tn++){const n0=Dt[tn];J.update(n0,pn),J.bind(n0,pn)}}return pn}function dM(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function pM(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,G,j){const $=ke.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=G,ke.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const j=ke.get(A);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,j=0){H=A,X=G,B=j;let $=null,Z=!1,Ie=!1;if(A){const Ne=ke.get(A);if(Ne.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(C.FRAMEBUFFER,Ne.__webglFramebuffer),q.copy(A.viewport),ae.copy(A.scissor),Ue=A.scissorTest,Te.viewport(q),Te.scissor(ae),Te.setScissorTest(Ue),k=-1;return}else if(Ne.__webglFramebuffer===void 0)Je.setupRenderTarget(A);else if(Ne.__hasExternalTextures)Je.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const it=A.depthTexture;if(Ne.__boundDepthTexture!==it){if(it!==null&&ke.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(A)}}const ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ie=!0);const Ke=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[G])?$=Ke[G][j]:$=Ke[G],Z=!0):A.samples>0&&Je.useMultisampledRTT(A)===!1?$=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?$=Ke[j]:$=Ke,q.copy(A.viewport),ae.copy(A.scissor),Ue=A.scissorTest}else q.copy(Ge).multiplyScalar(ve).floor(),ae.copy(pe).multiplyScalar(ve).floor(),Ue=Re;if(j!==0&&($=D),Te.bindFramebuffer(C.FRAMEBUFFER,$)&&Te.drawBuffers(A,$),Te.viewport(q),Te.scissor(ae),Te.setScissorTest(Ue),Z){const Ne=ke.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,j)}else if(Ie){const Ne=G;for(let ze=0;ze<A.textures.length;ze++){const Ke=ke.get(A.textures[ze]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ze,Ke.__webglTexture,j,Ne)}}else if(A!==null&&j!==0){const Ne=ke.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ne.__webglTexture,j)}k=-1};function t0(A){const G=ke.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=et.textureFormatReadable(A.format),G.__typeReadable=et.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,j,$,Z,Ie,Xe,Ne=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze){Te.bindFramebuffer(C.FRAMEBUFFER,ze);try{const Ke=A.textures[Ne],it=Ke.format,ht=Ke.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ne);const Ye=t0(Ke);if(Ye.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-$&&j>=0&&j<=A.height-Z&&C.readPixels(G,j,$,Z,we.convert(it),we.convert(ht),Ie)}finally{const Ke=H!==null?ke.get(H).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,G,j,$,Z,Ie,Xe,Ne=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze)if(G>=0&&G<=A.width-$&&j>=0&&j<=A.height-Z){Te.bindFramebuffer(C.FRAMEBUFFER,ze);const Ke=A.textures[Ne],it=Ke.format,ht=Ke.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ne);const Ye=t0(Ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ft),C.bufferData(C.PIXEL_PACK_BUFFER,Ie.byteLength,C.STREAM_READ),C.readPixels(G,j,$,Z,we.convert(it),we.convert(ht),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null);const Yt=H!==null?ke.get(H).__webglFramebuffer:null;Te.bindFramebuffer(C.FRAMEBUFFER,Yt);const Ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ww(C,Ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ft),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ie),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(ft),C.deleteSync(Ct),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,j=0){const $=Math.pow(2,-j),Z=Math.floor(A.image.width*$),Ie=Math.floor(A.image.height*$),Xe=G!==null?G.x:0,Ne=G!==null?G.y:0;Je.setTexture2D(A,0),C.copyTexSubImage2D(C.TEXTURE_2D,j,0,0,Xe,Ne,Z,Ie),Te.unbindTexture()},this.copyTextureToTexture=function(A,G,j=null,$=null,Z=0,Ie=0){let Xe,Ne,ze,Ke,it,ht,Ye,ft,Yt;const Ct=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(j!==null)Xe=j.max.x-j.min.x,Ne=j.max.y-j.min.y,ze=j.isBox3?j.max.z-j.min.z:1,Ke=j.min.x,it=j.min.y,ht=j.isBox3?j.min.z:0;else{const mt=Math.pow(2,-Z);Xe=Math.floor(Ct.width*mt),Ne=Math.floor(Ct.height*mt),A.isDataArrayTexture?ze=Ct.depth:A.isData3DTexture?ze=Math.floor(Ct.depth*mt):ze=1,Ke=0,it=0,ht=0}$!==null?(Ye=$.x,ft=$.y,Yt=$.z):(Ye=0,ft=0,Yt=0);const Tt=we.convert(G.format),dn=we.convert(G.type);let qe;G.isData3DTexture?(Je.setTexture3D(G,0),qe=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Je.setTexture2DArray(G,0),qe=C.TEXTURE_2D_ARRAY):(Je.setTexture2D(G,0),qe=C.TEXTURE_2D),Te.activeTexture(C.TEXTURE0),Te.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),Te.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Te.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);const bn=Te.getParameter(C.UNPACK_ROW_LENGTH),Mt=Te.getParameter(C.UNPACK_IMAGE_HEIGHT),rs=Te.getParameter(C.UNPACK_SKIP_PIXELS),pn=Te.getParameter(C.UNPACK_SKIP_ROWS),wl=Te.getParameter(C.UNPACK_SKIP_IMAGES);Te.pixelStorei(C.UNPACK_ROW_LENGTH,Ct.width),Te.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ct.height),Te.pixelStorei(C.UNPACK_SKIP_PIXELS,Ke),Te.pixelStorei(C.UNPACK_SKIP_ROWS,it),Te.pixelStorei(C.UNPACK_SKIP_IMAGES,ht);const Sr=A.isDataArrayTexture||A.isData3DTexture,ss=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const mt=ke.get(A),an=ke.get(G),xi=ke.get(mt.__renderTarget),Dt=ke.get(an.__renderTarget);Te.bindFramebuffer(C.READ_FRAMEBUFFER,xi.__webglFramebuffer),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let tn=0;tn<ze;tn++)Sr&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,Z,ht+tn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ke.get(G).__webglTexture,Ie,Yt+tn)),C.blitFramebuffer(Ke,it,Ke+Xe,it+Ne,Ye,ft,Ye+Xe,ft+Ne,C.DEPTH_BUFFER_BIT,C.NEAREST);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||ke.has(A)){const mt=ke.get(A),an=ke.get(G);Te.bindFramebuffer(C.READ_FRAMEBUFFER,P),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,O);for(let xi=0;xi<ze;xi++)Sr?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.__webglTexture,Z,ht+xi):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,mt.__webglTexture,Z),ss?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,an.__webglTexture,Ie,Yt+xi):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,an.__webglTexture,Ie),Z!==0?C.blitFramebuffer(Ke,it,Ke+Xe,it+Ne,Ye,ft,Ye+Xe,ft+Ne,C.COLOR_BUFFER_BIT,C.NEAREST):ss?C.copyTexSubImage3D(qe,Ie,Ye,ft,Yt+xi,Ke,it,Xe,Ne):C.copyTexSubImage2D(qe,Ie,Ye,ft,Ke,it,Xe,Ne);Te.bindFramebuffer(C.READ_FRAMEBUFFER,null),Te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ss?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(qe,Ie,Ye,ft,Yt,Xe,Ne,ze,Tt,dn,Ct.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(qe,Ie,Ye,ft,Yt,Xe,Ne,ze,Tt,Ct.data):C.texSubImage3D(qe,Ie,Ye,ft,Yt,Xe,Ne,ze,Tt,dn,Ct):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ie,Ye,ft,Xe,Ne,Tt,dn,Ct.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ie,Ye,ft,Ct.width,Ct.height,Tt,Ct.data):C.texSubImage2D(C.TEXTURE_2D,Ie,Ye,ft,Xe,Ne,Tt,dn,Ct);Te.pixelStorei(C.UNPACK_ROW_LENGTH,bn),Te.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mt),Te.pixelStorei(C.UNPACK_SKIP_PIXELS,rs),Te.pixelStorei(C.UNPACK_SKIP_ROWS,pn),Te.pixelStorei(C.UNPACK_SKIP_IMAGES,wl),Ie===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&C.generateMipmap(qe),Te.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&Je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Je.setTextureCube(A,0):A.isData3DTexture?Je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Je.setTexture2DArray(A,0):Je.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){X=0,B=0,H=null,Te.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function qo(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const rt=(n,e,t)=>Math.max(e,Math.min(t,n)),At=(n,e,t)=>n+(e-n)*t;function ut(n,e,t){const i=rt((t-n)/(e-n),0,1);return i*i*(3-2*i)}const $t=(n,e)=>1-Math.exp(-n*e);function xu(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function vt(n,e,t=0){const i=Math.floor(n),r=Math.floor(e),s=n-i,o=e-r,a=s*s*(3-2*s),l=o*o*(3-2*o),u=g=>t>0?(g%t+t)%t:g,c=u(i),h=u(i+1),f=u(r),p=u(r+1);return At(At(xu(c,f),xu(h,f),a),At(xu(c,p),xu(h,p),a),l)}function gi(n,e,t,i=0){let r=0,s=.5,o=0,a=1;for(let l=0;l<t;l+=1)r+=vt(n*a,e*a,i*a)*s,o+=s,s*=.5,a*=2;return r/o}const kC=`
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
}`,HC=`
uniform vec3 uTint;
varying float vAlpha;
void main() {
  if (vAlpha < 0.004) discard;
  gl_FragColor = vec4(uTint, vAlpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,GC=`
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
}`,VC=`
uniform vec3 uTint;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.1, d) * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uTint, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,WC=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vTint;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vTint = aColor;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,XC=`
varying vec4 vTint;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  if (a * vTint.a < 0.004) discard;
  gl_FragColor = vec4(vTint.rgb, a * a * vTint.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ki=420;class YC{constructor(e,t,i){this.rain={uAt:{value:new I},uTime:{value:0},uRain:{value:0},uTint:{value:new Ee}},this.motes={uAt:{value:new I},uTime:{value:0},uScale:{value:600},uAmount:{value:0},uTint:{value:new Ee}},this.sparks={uScale:{value:600}},this.place=new Float32Array(ki*3),this.speed=new Float32Array(ki*3),this.size=new Float32Array(ki),this.tint=new Float32Array(ki*4),this.life=new Float32Array(ki),this.span=new Float32Array(ki).fill(1),this.fall=new Float32Array(ki),this.next=0,this.shown=new Float32Array(ki),this.moths=[];const r=e.quality==="low"?.4:1,s=Math.round(1500*r),o=new Float32Array(s*6),a=new Float32Array(s*2);for(let M=0;M<s;M+=1){const w=[Math.random(),Math.random(),Math.random()];o.set(w,M*6),o.set(w,M*6+3),a[M*2+1]=1}const l=new pt;l.setAttribute("position",new Ft(new Float32Array(s*6),3)),l.setAttribute("aSeed",new Ft(o,3)),l.setAttribute("aEnd",new Ft(a,1)),this.rainLines=new Qw(l,new cn({uniforms:this.rain,vertexShader:kC,fragmentShader:HC,transparent:!0,depthWrite:!1})),this.rainLines.frustumCulled=!1,t.add(this.rainLines);const u=Math.round(320*r),c=new pt,h=new Float32Array(u*3);for(let M=0;M<h.length;M+=1)h[M]=Math.random();c.setAttribute("position",new Ft(new Float32Array(u*3),3)),c.setAttribute("aSeed",new Ft(h,3));const f=new Vg(c,new cn({uniforms:this.motes,vertexShader:GC,fragmentShader:VC,transparent:!0,depthWrite:!1}));f.frustumCulled=!1,t.add(f);const p=new pt;this.placeAttribute=new Ft(this.place,3).setUsage(za),this.sizeAttribute=new Ft(this.shown,1).setUsage(za),this.tintAttribute=new Ft(this.tint,4).setUsage(za),p.setAttribute("position",this.placeAttribute),p.setAttribute("aSize",this.sizeAttribute),p.setAttribute("aColor",this.tintAttribute);const g=new Vg(p,new cn({uniforms:this.sparks,vertexShader:WC,fragmentShader:XC,transparent:!0,depthWrite:!1}));g.frustumCulled=!1,g.renderOrder=4,t.add(g);const y=new eh;y.moveTo(0,0),y.bezierCurveTo(.1,.26,.42,.36,.44,.16),y.bezierCurveTo(.46,.02,.3,-.02,.24,-.02),y.bezierCurveTo(.36,-.1,.28,-.3,.14,-.26),y.bezierCurveTo(.06,-.22,.02,-.1,0,0);const v=new zm(y,8).rotateX(-Math.PI/2),d=v.clone().scale(-1,1,1),m=new wt({color:16446431,roughness:.7,side:sn,bumpMap:i,bumpScale:.3,emissive:16446431,emissiveIntensity:.12}),_=new wt({color:6048312,roughness:.9,bumpMap:i,bumpScale:.3});for(let M=0;M<4;M+=1){const w=new Hn,E=new nt(v,m),x=new nt(d,m),S=new nt(new Rm(.028,.26,4,8).rotateX(Math.PI/2),_);w.add(E,x,S),w.scale.setScalar(.95),w.visible=!1;for(const L of[E,x,S])L.castShadow=!0;t.add(w),this.moths.push({group:w,left:x,right:E,at:new I(-20+M*13,17,10),goal:new I(0,12,6),rest:0,phase:M*2.1,here:0})}}spark(e,t,i,r,s,o,a,l,u,c,h=1){const f=this.next;this.next=(this.next+1)%ki,this.place.set([e,t,i],f*3),this.speed.set([r,s,o],f*3),this.life[f]=a,this.span[f]=a,this.size[f]=l,this.fall[f]=c,this.tint.set([u.r,u.g,u.b,h],f*4)}burst(e,t,i,r,s,o,a){for(let l=0;l<t;l+=1){const u=Math.random()*Math.PI*2,c=i*(.4+Math.random()*.6);this.spark(e.x,e.y,e.z,Math.cos(u)*c,(.3+Math.random()*.8)*c,Math.sin(u)*c*.5+.3*c,r*(.6+Math.random()*.5),s*(.6+Math.random()*.7),o,a)}}clear(){this.life.fill(0)}update(e,t,i,r,s,o,a,l,u){const c=a/(2*Math.tan(o.fov*Math.PI/360));this.rain.uAt.value.copy(o.position),this.rain.uTime.value=t%1e3,this.rain.uRain.value=i,this.rain.uTint.value.setRGB(.72,.8,.86),this.rainLines.visible=i>.01,this.motes.uAt.value.copy(o.position),this.motes.uTime.value=t%1e3,this.motes.uScale.value=c,this.motes.uAmount.value=r*.75,this.motes.uTint.value.copy(s).multiplyScalar(1.5),this.sparks.uScale.value=c;for(let h=0;h<ki;h+=1){if(this.life[h]<=0){this.shown[h]=0;continue}this.life[h]-=e,this.speed[h*3+1]-=this.fall[h]*e;for(let p=0;p<3;p+=1)this.place[h*3+p]+=this.speed[h*3+p]*e;const f=Math.max(0,this.life[h]/this.span[h]);this.shown[h]=this.size[h]*(.4+f*.6)*Math.min(1,f*4)}this.placeAttribute.needsUpdate=!0,this.sizeAttribute.needsUpdate=!0,this.tintAttribute.needsUpdate=!0,this.moths.forEach((h,f)=>{const p=l>6+f*22&&i<.15?1:0;if(h.here+=(p-h.here)*$t(.5,e),h.group.visible=h.here>.03,!h.group.visible)return;h.rest-=e;const g=h.at.distanceTo(h.goal)<.25;if(h.rest<=0&&(g||Math.random()<e*.05)){const d=u();d&&h.goal.set(d.x,d.y+.3,d.z+.12),h.rest=g?2.5+Math.random()*3:0}const y=g&&h.rest>0;if(!y){const d=h.at.distanceTo(h.goal),m=Math.min(1,d),_=Math.min(1,e*2.3/Math.max(.3,d)),M=h.goal.x-h.at.x,w=h.goal.z-h.at.z;h.at.x+=M*_+(vt(t*1.6,h.phase)-.5)*e*3.4*m,h.at.y+=(h.goal.y-h.at.y)*_+(Math.sin(t*5+h.phase)*.5+.12)*e*2.4*m,h.at.z+=w*_+((vt(h.phase,t*1.6)-.5)*2+.55*m)*e*1.6,h.group.rotation.y+=Math.sin(Math.atan2(-M,-w)-h.group.rotation.y)*$t(4,e)}h.group.position.copy(h.at);const v=y?.75+Math.sin(t*1.6+h.phase)*.5:Math.sin(t*21+h.phase)*.95+.25;h.right.rotation.z=v,h.left.rotation.z=-v,h.group.scale.setScalar(At(.01,.95,h.here))})}}const cp=174.61,Tv=[0,2,4,7,9,12,14,16,19,21,24,26,28],zn=(n,e=0)=>cp*Math.pow(2,Tv[rt(Math.round(n),0,Tv.length-1)]/12+e),Av=[[0,7,12,16],[-3,4,9,14],[-5,2,7,14],[-8,4,7,12]];function qC(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*3),e.sampleRate);for(let U=0;U<2;U+=1){const D=r.getChannelData(U);for(let P=0;P<D.length;P+=1)D[P]=(Math.random()*2-1)*Math.pow(1-P/D.length,3.4)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.34,s.connect(o).connect(t);const a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=a.getChannelData(0);for(let U=0;U<l.length;U+=1)l[U]=Math.random()*2-1;const u=(U,D,P)=>{const O=e.createBufferSource();O.buffer=a,O.loop=!0;const X=e.createBiquadFilter();X.type=U,X.frequency.value=D,X.Q.value=P;const B=e.createGain();return B.gain.value=0,O.connect(X).connect(B).connect(i),O.start(0,Math.random()*2),{gain:B,filter:X}},c=u("bandpass",340,.6),h=u("bandpass",2600,.5),f=u("highpass",2400,.3),p=u("lowpass",620,.4),g=u("bandpass",1500,1.1),y=(U,D,P,O,X,B,H,k)=>{const V=e.createOscillator();V.type=U,V.frequency.value=D;const q=e.createGain();q.gain.setValueAtTime(1e-4,P),q.gain.linearRampToValueAtTime(B,P+O),q.gain.exponentialRampToValueAtTime(1e-4,P+O+X);const ae=e.createStereoPanner();if(ae.pan.value=rt(H,-1,1),V.connect(q).connect(ae),ae.connect(i),k>0){const Ue=e.createGain();Ue.gain.value=k,ae.connect(Ue).connect(s)}V.start(P),V.stop(P+O+X+.05)},v=(U,D,P,O)=>{y("sine",U,D,.006,1.5,P,O,.8),y("sine",U*3.01,D,.003,.22,P*.28,O,.3)},d=(U,D,P,O)=>{const X=e.createOscillator();X.frequency.setValueAtTime(U*.72,D),X.frequency.exponentialRampToValueAtTime(U*1.5,D+.06);const B=e.createGain();B.gain.setValueAtTime(1e-4,D),B.gain.linearRampToValueAtTime(P,D+.008),B.gain.exponentialRampToValueAtTime(1e-4,D+.2);const H=e.createStereoPanner();H.pan.value=rt(O,-1,1),X.connect(B).connect(H),H.connect(i),H.connect(s),X.start(D),X.stop(D+.25),y("sine",U*1.5,D+.05,.01,.9,P*.35,O,1)},m=(U,D,P)=>{const O=2300+Math.random()*1700,X=2+Math.floor(Math.random()*5),B=Math.random();for(let H=0;H<X;H+=1){const k=U+H*(.09+B*.08),V=e.createOscillator(),q=O*(1+Math.sin(H*1.9+B*6)*.16);V.frequency.setValueAtTime(q,k),V.frequency.exponentialRampToValueAtTime(q*(B>.5?1.25:.8),k+.07);const ae=e.createGain();ae.gain.setValueAtTime(1e-4,k),ae.gain.linearRampToValueAtTime(P,k+.015),ae.gain.exponentialRampToValueAtTime(1e-4,k+.09);const Ue=e.createStereoPanner();Ue.pan.value=D,V.connect(ae).connect(Ue),Ue.connect(i),Ue.connect(s),V.start(k),V.stop(k+.12)}},_=(U,D,P)=>{for(let O=0;O<3;O+=1)y("triangle",4300+D*260,U+O*.055,.008,.04,P,D,.15)};let M=0,w=1,E=0,x=3,S=1.5,L=.5,b=5,N=0;return{update(U,D){M+=U;const P=e.currentTime,O=(B,H)=>{B.setTargetAtTime(H,P,.3)},X=.5+.5*Math.sin(M*.23)*Math.sin(M*.41+1);if(O(c.gain.gain,.035+X*.04+D.rain*.03),O(c.filter.frequency,260+X*260),O(h.gain.gain,.004+X*X*.016),O(f.gain.gain,D.rain*.055),O(p.gain.gain,D.rain*.11),O(g.gain.gain,D.creep*(.012+.01*Math.sin(M*11))),M>=w){const H=Av[E%Av.length];E+=1,w=M+9;const k=D.day>.85?-.5:0;H.forEach((V,q)=>{q===3&&D.life<.2||y("triangle",cp/2*Math.pow(2,V/12),P+q*.16,3.4,9-1.5,.026+(q===0?.012:0)+k*.01,(q-1.5)*.35,.6)}),D.asleep&&y("sine",cp/2,P,3,7,.03,0,.4)}if(M>=x&&(x=M+At(3.4,1.3,D.life)*(.6+Math.random()*1.1),b=rt(b+Math.round((Math.random()-.5)*5),1,11),v(zn(b),P,.034+D.life*.012,(Math.random()-.5)*1.1),Math.random()<.22+D.life*.25&&v(zn(b+2),P+.32,.024,(Math.random()-.5)*1.1)),M>=S){const B=D.day<.14?1-D.day*4:D.day>.78&&D.day<.94?.6:.22;S=M+(.7+Math.random()*3.2)/Math.max(.12,B),D.rain<.3&&m(P+.02,Math.random()*1.8-.9,.012+Math.random()*.02)}if(M>=L){L=M+.5+Math.random()*.35;const B=rt((D.day-.84)*8,0,1)*(1-D.rain);B>.05&&_(P+.02,Math.random()<.5?-.6:.5,.013*B)}},drip(U,D,P){D<=.02||d(zn(4+U,1),e.currentTime+.01,.1*D,P)},play(U){const D=e.currentTime+.01;if(U==="bud"){if(D-N<.07)return;N=D,y("sine",zn(3+Math.random()*5,1),D,.005,.18,.024,Math.random()-.5,.4)}else if(U==="open"){if(D-N<.09)return;N=D,v(zn(5+Math.random()*7,1),D,.032,(Math.random()-.5)*1.2)}else U==="join"?([0,2,3,5,7,10].forEach((P,O)=>v(zn(P),D+O*.11,.09,(O-2.5)*.22)),y("triangle",zn(0,-1),D,.5,3.4,.07,0,.6)):U==="found"?[7,9,12].forEach((P,O)=>v(zn(P),D+O*.14,.07,.1*O)):U==="tuck"?([7,5,3,0].forEach((P,O)=>v(zn(P),D+O*.24,.065,0)),y("sine",zn(0,-1),D+.4,.8,3,.08,0,.5)):U==="wake"?[3,5,8].forEach((P,O)=>v(zn(P),D+O*.16,.05,.2)):U==="dusk"?([0,3,5,8,10].forEach((P,O)=>v(zn(P),D+O*.5,.075,(O-2)*.2)),y("triangle",zn(0,-1),D,2,7,.08,0,.8)):y("sine",zn(0),D,.01,.25,.03,0,.3)}}}const cs=(n,e,t,i,r,s)=>({at:n,zenith:new Ee(e),horizon:new Ee(t),sun:new Ee(i),power:r,fill:s}),yu=[cs(0,6058393,15775124,16760986,2.5,1.05),cs(.12,7314116,16046516,16766632,3.2,1.05),cs(.35,5214155,13624294,16773334,3.5,1.1),cs(.6,5016004,14083295,16773592,3.4,1.1),cs(.78,6391988,15980198,16764298,3.1,1),cs(.9,5530255,15772544,16758404,2.7,.95),cs(1,3885175,11829128,15239792,1.1,.95)],$C=new Ee(7767439),KC=new Ee(11122360),ZC=new Ee(4870704),JC=()=>({sun:new I,sunColor:new Ee,sunPower:1,zenith:new Ee,horizon:new Ee,bounce:new Ee,fill:1,night:0});function QC(n,e,t){let i=0;for(;i<yu.length-2&&n>yu[i+1].at;)i+=1;const r=yu[i],s=yu[i+1],o=rt((n-r.at)/(s.at-r.at),0,1),a=At(.16,Math.PI-.1,n);t.sun.set(Math.cos(a)*1.15,Math.sin(a)*.95+.08,.85).normalize(),t.sunColor.copy(r.sun).lerp(s.sun,o),t.sunPower=At(r.power,s.power,o)*(1-e*.82);const l=At(1,.72,ut(.8,1,n));t.zenith.copy(r.zenith).lerp(s.zenith,o),t.horizon.copy(r.horizon).lerp(s.horizon,o);const u=e*.8;t.zenith.lerp($C,u).multiplyScalar(At(1,l,u)),t.horizon.lerp(KC,u).multiplyScalar(At(1,l,u)),t.bounce.copy(ZC).lerp(t.horizon,.25),t.fill=At(r.fill,s.fill,o)*(1-e*.1),t.night=ut(.92,1,n)}function bv(n){const e=.25+n()*.05,t=.6+n()*.06;return[{from:e,to:e+.14},{from:t,to:t+.15}]}function Cv(n,e){let t=0,i=0;for(const r of e)t=Math.max(t,ut(r.from,r.from+.02,n)*(1-ut(r.to-.025,r.to,n))),i=Math.max(i,ut(r.from-.05,r.from+.01,n)*(1-ut(r.to-.02,r.to+.04,n)));return{rain:t,cloud:i}}function xo(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new pt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Rv(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const p=[];for(let y=0;y<o[c].length;++y)p.push(o[c][y][f]);const g=Rv(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Rv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Ft(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=c.count;f<p;f++)for(let g=0;g<t;g++){const y=c.getComponent(f,g);a.setComponent(f+h,g,y)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function jC(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),l=[],u=new Map,c=[],h=["getX","getY","getZ","getW"],f=e*.5,p=Math.log10(1/e),g=Math.pow(10,p),y=f*g;for(let d=0;d<s;d++){const m=i?i.getX(d):d;let _="";for(let M=0,w=a.length;M<w;M++){const E=a[M],x=n.getAttribute(E),S=x.itemSize;for(let L=0;L<S;L++)_+=`${Math.trunc(x[h[L]](m)*g+y)},`}_ in t?c.push(t[_]):(l.push(m),t[_]=o,c.push(o),o++)}const v=n.clone();for(const d in n.attributes)v.setAttribute(d,Pv(n.attributes[d],l,u));for(const d in n.morphAttributes)v.morphAttributes[d]=n.morphAttributes[d].map(m=>Pv(m,l,u));return v.setIndex(c),v}function Pv(n,e,t=new Map){const i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize;let o=i?t.get(r):void 0;if(o===void 0){const l=new r.array.constructor(e.length*s);for(let u=0;u<e.length;u++)for(let c=0;c<s;c++)l[u*s+c]=r.array[e[u]*s+c];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}const a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}const Jt=26,Nn=13,Ei=1.3,aM=Ei*Math.PI/2,io=4.2,Cc=Nn+aM,Rc=Cc+io,di=Rc+aM,Gm=di+Nn,Pc=.6,Lc=Rc+.5,Nc=Jt-1;function lM(n,e){if(n<=Nn)e.y=n,e.z=io/2+Ei+(Nn-n)*.06,e.ny=.06,e.nz=1;else if(n<Cc){const i=(n-Nn)/Ei;e.y=Nn+Math.sin(i)*Ei,e.z=io/2+Math.cos(i)*Ei,e.ny=Math.sin(i),e.nz=Math.cos(i)}else if(n<=Rc)e.y=Nn+Ei,e.z=io/2-(n-Cc),e.ny=1,e.nz=0;else if(n<di){const i=(n-Rc)/Ei;e.y=Nn+Math.cos(i)*Ei,e.z=-io/2-Math.sin(i)*Ei,e.ny=Math.cos(i),e.nz=-Math.sin(i)}else e.y=Nn-(n-di),e.z=-io/2-Ei-(n-di)*.06,e.ny=.06,e.nz=-1}function sh(n){return 1+Math.sin(n*.23+.8)*.022-ut(16.5,25,n)*.34-ut(19.5,20.6,n)*.05}const hp=[];{const n=qo(4117),e=(r,s,o,a)=>{const l=[-Jt-3],u=[];for(;l[l.length-1]<Jt+3;)l.push(l[l.length-1]+At(o,a,n())),u.push(n());hp.push({v0:r,v1:s,joints:l,tones:u})},t=[2.5,1.7,2.3,1.5,2.1,1.3,1.4];let i=-.4;for(t.forEach((r,s)=>{e(s===0?-3:i,i+r,2.2+r*.5,3.4+r*1.3),i+=r}),e(i,di+.4,3.6,5.6),i=di+.4;i<Gm+1;){const r=1.5+n();e(i,i+r,3,6),i+=r}}function ms(n,e,t){const i=n+(vt(n*.4+9,e*.4)-.5)*1.2,r=e+(vt(n*.24+60,e*.22)-.5)*1.9*ut(0,3,e)*ut(di,Nn,e)+(vt(n*.7+20,e*.6)-.5)*.35;let s=hp[0];for(const y of hp)r>=y.v0&&(s=y);let o=0;for(;o<s.tones.length-1&&i>s.joints[o+1];)o+=1;const a=Math.min(i-s.joints[o],s.joints[o+1]-i),l=Math.min(r-s.v0,s.v1-r),u=.55,c=a<u&&l<u?u-Math.hypot(u-a,u-l):Math.min(a,l),h=ut(.04,.34,c);t.tone=s.tones[o],t.joint=1-h;const f=(gi(n*.9+3,e*.9+7,3)-.5)*.36,p=(i-(s.joints[o]+s.joints[o+1])/2)*(t.tone*5.1%1-.5)*.12,g=rt(r-(s.v0+s.v1)/2,-1.4,1.4)*(t.tone*9.7%1-.5)*.3;return t.h=At(-.3,t.tone*7.3%1*.42-.06+ut(0,1.2,c)*.08+p+g,h)+f,t}const qi={y:0,z:0,ny:0,nz:1},ro={h:0,tone:0,joint:0};function Vm(n,e,t,i=0){lM(e,qi);const r=ms(n,e,ro).h+i;return t.set(n,(qi.y+qi.ny*r)*sh(n),qi.z+qi.nz*r)}function uM(n,e,t,i=0){let r=ms(n,e,ro).h*2;return r+=ms(n+.45,e,ro).h+ms(n-.45,e,ro).h+ms(n,e+.45,ro).h+ms(n,e-.45,ro).h,r=r/6+i,lM(e,qi),t.set(n,(qi.y+qi.ny*r)*sh(n),qi.z+qi.nz*r)}const $o=()=>({position:new I,normal:new I,along:new I,up:new I}),Lv=new I;function Ps(n,e,t,i,r=0){const s=i?.6:.22,o=i?uM:Vm;return t.along.copy(o(n+s,e,t.position)).sub(o(n-s,e,Lv)).normalize(),t.up.copy(o(n,e+s,t.position)).sub(o(n,e-s,Lv)).normalize(),t.normal.crossVectors(t.along,t.up).normalize(),t.up.crossVectors(t.normal,t.along).normalize(),o(n,e,t.position,r),t}const Nv=new xt;function Ls(n,e,t){const i=Math.cos(e),r=Math.sin(e),s=new I().copy(n.along).multiplyScalar(i).addScaledVector(n.up,r),o=new I().crossVectors(s,n.normal).normalize();return Nv.makeBasis(s,n.normal,o),t.setFromRotationMatrix(Nv)}const Ha=n=>rt(ut(Nn-1.5,Cc+.4,n),0,1),pf=[11775650,10000015,12432028,8818064,10788754,13024940].map(n=>new Ee(n)),e3=new Ee(4999229),t3=new Ee(13225392),n3=new Ee(12755804);function i3(n,e,t){const i=Math.round(Jt*2/t),r=Math.round((e-n)/t),s=(i+1)*(r+1),o=new Float32Array(s*3),a=new Float32Array(s*3),l=new Float32Array(s*2),u=new Float32Array(s*2),c=[],h=new I,f=new Ee,p={h:0,tone:0,joint:0};for(let y=0;y<=r;y+=1){const v=At(n,e,y/r);for(let d=0;d<=i;d+=1){const m=At(-Jt,Jt,d/i),_=y*(i+1)+d;Vm(m,v,h).toArray(o,_*3),ms(m,v,p),f.copy(pf[Math.floor(p.tone*pf.length)%pf.length]),f.multiplyScalar(.8+p.tone*13.7%1*.36);const M=vt(m*.55+20,v*.55+4);f.lerp(t3,ut(.62,.72,M+(vt(m*3,v*3)-.5)*.24)*.6),f.lerp(n3,ut(.68,.78,gi(m*.8+90,v*.8,3))*.5),f.lerp(e3,p.joint*.85),f.multiplyScalar(.72+.28*ut(0,2.4,h.y)),f.toArray(a,_*3),l[_*2]=m/4.5,l[_*2+1]=v/4.5,u[_*2]=(m+Jt)/(Jt*2),u[_*2+1]=v/di,d<i&&y<r&&c.push(_,_+1,_+i+1,_+1,_+i+2,_+i+1)}}const g=new pt;return g.setAttribute("position",new Ft(o,3)),g.setAttribute("color",new Ft(a,3)),g.setAttribute("uv",new Ft(l,2)),g.setAttribute("aCell",new Ft(u,2)),g.setIndex(c),g.computeVertexNormals(),g}function Iv(n){const e=[n,Nn*.5*sh(n),0],t=[0,.5],i=[],r=new I,s=60;for(let a=0;a<=s;a+=1)Vm(n,Gm*a/s,r),e.push(r.x,r.y,r.z),t.push(r.z/5,r.y/5),a<s&&(n>0?i.push(0,a+2,a+1):i.push(0,a+1,a+2));const o=new pt;return o.setAttribute("position",new Be(e,3)),o.setAttribute("uv",new Be(t,2)),o.setIndex(i),o.computeVertexNormals(),o}function Pr(n,e,t,i){const r=n.attributes.position;for(let s=0;s<r.count;s+=1){const o=r.getX(s),a=r.getY(s),l=r.getZ(s),u=(gi(o*t+i+l*.7,a*t+i*2,3)+gi(l*t+i*3,o*t+a*.8,3)-1)*e,c=Math.hypot(o,a,l)||1;r.setXYZ(s,o+o/c*u,a+a/c*u,l+l/c*u)}return n.computeVertexNormals(),n}function r3(n,e,t,i,r){const s=new wt({map:t.map,bumpMap:t.relief,bumpScale:1.7,roughness:.92,metalness:0,vertexColors:!0}),o={value:i.map};s.onBeforeCompile=f=>{f.uniforms.uCover=r.uCover,f.uniforms.uWet=r.uWet,f.uniforms.uPile=o,f.vertexShader=`attribute vec2 aCell;
varying vec2 vCell;
${f.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  vCell = aCell;`),f.fragmentShader=`uniform sampler2D uCover;
uniform sampler2D uPile;
uniform float uWet;
varying vec2 vCell;
${f.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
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
  diffuseColor.rgb += vec3(0.16, 0.18, 0.2) * silver * (1.0 - green);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, 0.3, damp * (1.0 - green) * 0.85);
  roughnessFactor = mix(roughnessFactor, 0.2, silver * (1.0 - green));`)};const a=n.quality==="high"?.15:n.quality==="medium"?.19:.26;for(const[f,p,g]of[[0,di+.6,a],[di+.6,Gm,.6]]){const y=new nt(i3(f,p,g),s);y.castShadow=!0,y.receiveShadow=!0,e.add(y)}const l=new wt({map:t.map,bumpMap:t.relief,bumpScale:2.5,roughness:.95,color:11182222}),u=(f,p,g,y)=>{const v=new nt(f,l);return v.position.set(p,g,y),v.castShadow=!0,v.receiveShadow=!0,e.add(v),v};u(Iv(Jt),0,0,0),u(Iv(-Jt),0,0,0),u(Pr(new ci(6,5.4,9,10,10,14),.5,.35,3),-28.6,2.4,0),u(Pr(new ci(5.7,5.4,8.6,10,10,14),.5,.35,11),-28.5,7.7,.1),u(Pr(new ci(5.8,5.2,8.7,10,10,14),.5,.35,19),-28.6,12.9,-.1),u(Pr(new ci(7.4,1.3,10.4,12,3,16),.35,.4,23),-28.6,16.1,0),u(Pr(new yr(1.5,2.3,1.2,24,2),.1,.6,5),-28.6,17.2,0),u(Pr(new Sn(2.6,32,20),.25,.4,8),-28.6,19.9,0);const c=qo(91),h=[[28.3,1.9,.6,2.9],[28,5.2,-1.2,2.3],[31.4,1.2,2.6,2.1],[30.6,1.4,-2.6,2.5],[27.6,7.3,.9,1.4],[33.8,.8,-.6,1.6],[29.6,3.9,1.6,1.5],[27.4,.8,5.2,1.3],[35.6,.5,3.4,1.1],[24.8,.4,6.6,.9],[31.2,.4,6.8,1.2]];for(const[f,p,g,y]of h)u(Pr(new ci(y*1.7,y*1.2,y*1.5,8,7,8),y*.42,.9/y,f),f,p,g).rotation.set((c()-.5)*.9,c()*3,(c()-.5)*.9)}const s3=n=>(Nn+Ei)*sh(n),Or=new I(3,21.4,.4),Xi={x:-34,z:-66,r:24};function so(n,e){const t=Math.hypot(n*.6,e),i=(gi(n*.018+5,e*.018+3,3)-.45)*13*ut(14,90,t),r=1-ut(Xi.r-2,Xi.r+16,Math.hypot(n-Xi.x,e-Xi.z));return At(i+(vt(n*.3,e*.3)-.5)*.5,-1.6,r)}function mf(n,e,t,i){const r=t.toFixed(4),s=i.toFixed(2);n.onBeforeCompile=o=>{o.uniforms.uTime=e.uTime,o.uniforms.uWind=e.uWind,o.vertexShader=`uniform float uTime;
uniform float uWind;
${o.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  vec3 root = instanceMatrix[3].xyz;
  float gust = sin(uTime * 1.1 + root.x * 0.21 + root.z * 0.17) + 0.5 * sin(uTime * 2.7 + root.x * 0.9 + root.y);
  float lean = gust * (0.5 + uWind) * ${r} * pow(max(position.y, 0.0), ${s});
  transformed.x += lean;
  transformed.z += lean * 0.4;`)},n.customProgramCacheKey=()=>`sway ${r} ${s}`}function Dv(n,e,t,i,r=8){const s=new Dm(n),o=Math.max(8,n.length*r),a=10,l=new Bm(s,o,1,a,!1),u=l.attributes.position,c=new I;for(let f=0;f<=o;f+=1){const p=f/o;s.getPointAt(p,c);const g=At(e,t,Math.pow(p,.8));for(let y=0;y<=a;y+=1){const v=f*(a+1)+y,d=g*(.88+.26*vt(p*14+i,y%a*.8));u.setXYZ(v,c.x+(u.getX(v)-c.x)*d,c.y+(u.getY(v)-c.y)*d,c.z+(u.getZ(v)-c.z)*d)}}const h=l.attributes.uv;for(let f=0;f<h.count;f+=1)h.setXY(f,h.getY(f)*2,h.getX(f)*s.getLength()/6);return l.computeVertexNormals(),l}function o3(n,e,t){const i=n.attributes.position,r=n.attributes.normal,s=[],o=[],a=[],l=new I,u=new I,c=new I,h=new I;for(let p=0;p<e;p+=1){const g=Math.floor(t()*i.count);h.fromBufferAttribute(i,g),c.fromBufferAttribute(r,g),l.set(t()-.5,t()-.5,t()-.5).normalize(),u.crossVectors(l,c).normalize().multiplyScalar(.4+t()*.35),l.crossVectors(u,c).normalize().addScaledVector(c,.9).normalize().multiplyScalar(1.5+t()*1.2),h.addScaledVector(c,-.4);const y=[[0,0],[1,.5],[0,1],[0,0],[0,1],[-1,.5]];for(const[v,d]of y)s.push(h.x+u.x*v+l.x*d,h.y+u.y*v+l.y*d,h.z+u.z*v+l.z*d),o.push(c.x,c.y,c.z),a.push((h.x+v)/9,(h.y+d)/9)}const f=new pt;return f.setAttribute("position",new Be(s,3)),f.setAttribute("normal",new Be(o,3)),f.setAttribute("uv",new Be(a,2)),f}const a3=`
varying vec3 vDirection;
void main() {
  vDirection = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,l3=`
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uSunColor;
uniform vec3 uSun;
uniform float uCloud;
uniform float uNight;
uniform float uTime;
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
  gl_FragColor = vec4(sky, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function u3(n,e,t,i,r){const s=qo(2024),o=n.quality==="high"?1:n.quality==="medium"?.65:.35,a=new Vt,l=new Ee,u={uZenith:{value:new Ee},uHorizon:{value:new Ee},uSunColor:{value:new Ee},uSun:{value:new I(0,1,0)},uCloud:{value:0},uNight:{value:0},uTime:t.uTime},c=new nt(new Sn(900,32,20),new cn({uniforms:u,vertexShader:a3,fragmentShader:l3,side:wn,depthWrite:!1,fog:!1}));c.renderOrder=-10,c.frustumCulled=!1,e.add(c);const h=70,f=96,p=[],g=[],y=[],v=[],d=new Ee(8361032),m=new Ee(11118170),_=new Ee(5072440),M=new Ee(5984822);for(let pe=0;pe<=h;pe+=1){const Re=520*Math.pow(pe/h,2.1);for(let K=0;K<=f;K+=1){const se=K/f*Math.PI*2,ne=Math.cos(se)*Re,ue=Math.sin(se)*Re,$e=ut(150,430,Re)*(18+62*gi(Math.cos(se)*2.6+8,Math.sin(se)*2.6+Re*.004,3));if(p.push(ne,so(ne,ue)+$e,ue),l.copy(d).lerp(m,ut(.35,.7,gi(ne*.03+50,ue*.03,3))),l.lerp(_,ut(.45,.6,vt(ne*.02+9,ue*.02+30))*ut(120,200,Re)),l.lerp(M,(1-ut(3,9,Math.abs(ue)))*(1-ut(Jt,Jt+12,Math.abs(ne)))*.8),l.toArray(g,g.length),y.push(ne/14,ue/14),pe<h&&K<f){const Pe=pe*(f+1)+K;v.push(Pe,Pe+1,Pe+f+1,Pe+1,Pe+f+2,Pe+f+1)}}}const w=new pt;w.setAttribute("position",new Be(p,3)),w.setAttribute("color",new Be(g,3)),w.setAttribute("uv",new Be(y,2)),w.setIndex(v),w.computeVertexNormals();const E=new nt(w,new wt({map:i.map,bumpMap:i.relief,bumpScale:1.3,vertexColors:!0,roughness:.96}));E.receiveShadow=!0,e.add(E);const x=new nt(new jc(Xi.r+6,48).rotateX(-Math.PI/2),new wt({color:4020832,roughness:.08,metalness:.55,bumpMap:i.relief,bumpScale:.15,envMapIntensity:2.4}));x.position.set(Xi.x,-.9,Xi.z),e.add(x);const S=new wt({map:r.map,bumpMap:r.relief,bumpScale:4,color:8219736,roughness:.95}),L=new wt({map:i.map,bumpMap:i.relief,bumpScale:1.2,roughness:.9,side:sn}),b=[];for(let pe=0;pe<900&&b.length<66;pe+=1){const Re=s()*Math.PI*2,K=62+Math.pow(s(),.8)*210,se=Math.cos(Re)*K,ne=Math.sin(Re)*K;Math.hypot(se-Xi.x,ne-Xi.z)<Xi.r+14||Math.abs(se)<34&&ne>0&&ne<96||Math.abs(se+12)<30&&ne<0&&ne>-130||b.some(ue=>Math.hypot(ue.x-se,ue.z-ne)<15)||b.push({x:se,z:ne,s:.75+s()*.75})}for(let pe=0;pe<3;pe+=1){const Re=[],K=pe===1?5:8;for(let De=0;De<K;De+=1){const C=De/K*Math.PI*2+s(),Ae=De===0?0:5+s()*2.5,Le=new Fm(pe===1?5.5-De*.6:5+s()*2.4,2);pe===1?Le.translate(Math.cos(C)*.6,13+De*5,Math.sin(C)*.6):Le.translate(Math.cos(C)*Ae,21+s()*7+(De===0?6:0),Math.sin(C)*Ae),Re.push(Le)}for(const De of Re)De.deleteAttribute("normal"),De.deleteAttribute("uv");const se=jC(xo(Re),.01),ne=se.attributes.position;for(let De=0;De<ne.count;De+=1){const C=ne.getX(De),Ae=ne.getY(De),Le=ne.getZ(De),et=(vt(C*.75+7,Ae*.75+Le*.6)+vt(Le*1.7,C*1.7+Ae)*.6-.8)*2.6,Te=Math.hypot(C,Ae-22,Le)||1;ne.setXYZ(De,C+C/Te*et,Ae+(Ae-22)/Te*et,Le+Le/Te*et)}se.computeVertexNormals();const ue=new Be(new Float32Array(ne.count*2),2);se.setAttribute("uv",ue);for(let De=0;De<ne.count;De+=1)ue.setXY(De,(ne.getX(De)+ne.getZ(De)*.7)/5,(ne.getY(De)+ne.getZ(De)*.3)/5);const ge=xo([se.toNonIndexed(),o3(se,Math.round(200+240*o),s)]),$e=Dv([new I(0,-2,0),new I(.4,7,.2),new I(-.2,15,.3),new I(.2,24,0)],1.7,.6,pe,2),Pe=b.filter((De,C)=>C%3===pe),Ze=new Vi(ge,L,Pe.length),Qe=new Vi($e,S,Pe.length);Pe.forEach((De,C)=>{a.position.set(De.x,so(De.x,De.z),De.z),a.rotation.set(0,s()*6.28,0),a.scale.set(De.s,De.s*(.9+s()*.25),De.s),a.updateMatrix(),Ze.setMatrixAt(C,a.matrix),Qe.setMatrixAt(C,a.matrix),Ze.setColorAt(C,l.setHSL(.2+s()*.09,.34+s()*.16,.3+s()*.14))}),e.add(Ze,Qe)}const N=(pe,Re,K)=>new I(pe,Re,K),U=[[N(12,-1,-13),N(11.4,7,-12.4),N(12.4,14,-12),N(11.6,21,-11.4),N(12.4,30,-12)],[N(11.8,19,-11.6),N(9.4,23,-8.4),N(6.4,24,-4),N(4.2,23.2,-1.2),N(Or.x,Or.y+.2,Or.z)],[N(12,21,-11.6),N(15.6,25.5,-9.6),N(19,27,-6),N(22,26,-3.4)],[N(12,25,-11.8),N(9,31,-14),N(4,34,-15.4),N(-1,34,-14)],[N(12.2,27,-12),N(16,33,-14),N(20,36,-17)],[N(6.4,24,-4),N(3.4,27,-4.4),N(0,28,-3.4),N(-3,27,-3)],[N(15.6,25.5,-9.6),N(15,29,-5.6),N(14.4,30,-2.4)]],D=[[2.1,1.1],[.95,.13],[.85,.14],[.85,.2],[.8,.2],[.42,.1],[.5,.1]],P=xo(U.map((pe,Re)=>Dv(pe,D[Re][0],D[Re][1],Re*5))),O=new nt(P,S);O.castShadow=!0,O.receiveShadow=!0,e.add(O);const X=new pt;X.setAttribute("position",new Be([0,0,0,-.27,.28,.07,0,.32,-.04,.27,.28,.07,-.25,.68,.09,0,.7,-.02,.25,.68,.09,0,1.08,.12],3)),X.setAttribute("uv",new Be([.1,0,.04,.06,.1,.06,.16,.06,.04,.14,.1,.14,.16,.14,.1,.2],2)),X.setIndex([0,2,1,0,3,2,1,2,4,2,5,4,2,3,5,3,6,5,4,5,7,5,6,7]),X.computeVertexNormals();const B=new wt({map:i.map,bumpMap:i.relief,bumpScale:1,side:sn,roughness:.62});mf(B,t,.1,1);const H=Math.round(3e3*(.4+o*.6)),k=new Vi(X,B,H),V=U.slice(1).map(pe=>new Dm(pe)),q=new I;for(let pe=0;pe<H;pe+=1){const Re=V[pe%V.length],K=.3+Math.pow(s(),.7)*.7;Re.getPointAt(K,q);const se=pe%V.length===0?At(3.4,.8,K):3.1,ne=Math.floor(K*9)+pe%V.length*20;q.x+=(vt(ne,1)-.5)*3+(s()+s()-1)*se,q.y+=(vt(ne,5)-.35)*2.4+(s()+s()-1)*se*.7,q.z+=(vt(ne,9)-.5)*3+(s()+s()-1)*se,q.y<19&&Math.abs(q.z)<5&&(q.y+=4),a.position.copy(q),a.rotation.set(1.3+s()*1.6,s()*6.28,(s()-.5)*1.4),a.scale.setScalar(.85+s()*.75),a.updateMatrix(),k.setMatrixAt(pe,a.matrix),k.setColorAt(pe,l.setHSL(.2+s()*.07,.5+s()*.2,.34+s()*.2))}k.castShadow=!0,k.receiveShadow=!0,k.frustumCulled=!1,e.add(k);const ae=new pt;ae.setAttribute("position",new Be([-.07,0,0,.07,0,0,-.055,.45,.03,.055,.45,.03,-.03,.8,.12,.03,.8,.12,0,1.05,.26],3)),ae.setAttribute("normal",new Be([0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6],3)),ae.setAttribute("uv",new Be([0,0,.02,0,0,.1,.02,.1,0,.18,.02,.18,.01,.24],2)),ae.setAttribute("color",new Be([.35,.4,.3,.35,.4,.3,.75,.8,.7,.75,.8,.7,1,1,.9,1,1,.9,1.15,1.1,.9],3)),ae.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]);const Ue=new wt({map:i.map,bumpMap:i.relief,bumpScale:.6,vertexColors:!0,side:sn,roughness:.7});mf(Ue,t,.12,1.6);const Q=Math.round(11e3*o),de=new Vi(ae,Ue,Q);for(let pe=0;pe<Q;pe+=1){const Re=s()<.68,K=Math.pow(s(),1.7)*(Re?38:46),se=(s()*2-1)*(Jt+14);let ne=Re?4.4+K:-4.6-K;ne>7.5&&ne<16&&s()<.8&&(ne=4.3+s()*2.6);const ue=vt(se*.4+70,ne*.4+70),ge=1-ut(0,5,K);a.position.set(se,so(se,ne)-.05,ne),a.rotation.set((s()-.5)*.5,s()*6.28,(s()-.5)*.4);const $e=(.45+ue*.75+ge*.55+ut(14,26,K)*1.1)*(.7+s()*.6);a.scale.set(1.1+s()*.8,$e,1),a.updateMatrix(),de.setMatrixAt(pe,a.matrix),de.setColorAt(pe,l.setHSL(.18+ue*.08+s()*.02,.42+s()*.2,.3+s()*.18))}de.receiveShadow=!0,de.frustumCulled=!1,e.add(de);const Ce=[];for(let pe=0;pe<9;pe+=1){const Re=pe/9*Math.PI*2+s()*.4,K=2.6+s()*1.4,se=[],ne=[],ue=[],ge=30;for(let Pe=0;Pe<ge;Pe+=1){const Ze=Pe/(ge-1),Qe=Ze*K*.9,De=Math.sin(Ze*2.2)*K*.62,C=Math.sin(Math.min(1,Ze*1.05+.14)*Math.PI)*.74+.03,Ae=se.length/3,Le=K*.9/(ge-1),et=Math.sin((Ze+1/(ge-1))*2.2)*K*.62;se.push(Qe,De,0,Qe+Le*2.6,De-C*.28,C,Qe+Le*2.6,De-C*.28,-C,Qe+Le*.8,De+(et-De)*.8,0),ne.push(.1,Ze*.2,.2,Ze*.2,0,Ze*.2,.1,Ze*.2+.01),ue.push(Ae,Ae+1,Ae+3,Ae,Ae+3,Ae+2)}const $e=new pt;$e.setAttribute("position",new Be(se,3)),$e.setAttribute("uv",new Be(ne,2)),$e.setIndex(ue),$e.rotateY(Re),Ce.push($e)}const xe=xo(Ce);xe.computeVertexNormals();const ve=new wt({map:i.map,bumpMap:i.relief,bumpScale:1,side:sn,roughness:.75});mf(ve,t,.04,1.3);const He=[[-23,5.2,1],[-15.5,5.4,.8],[-1.2,5.6,1.1],[8.6,5.2,.85],[17.6,5.6,1.15],[26.5,7.4,1],[-28,6.6,1.2],[-9,-5,1],[19,-5.4,1.1]],st=new Vi(xe,ve,He.length);He.forEach(([pe,Re,K],se)=>{a.position.set(pe,so(pe,Re),Re),a.rotation.set(0,s()*6.28,0),a.scale.setScalar(K),a.updateMatrix(),st.setMatrixAt(se,a.matrix),st.setColorAt(se,l.setHSL(.24+s()*.03,.45,.33+s()*.08))}),st.castShadow=!0,st.receiveShadow=!0,e.add(st);const Ge=new Vi(Pr(new Sn(.6,16,11),.35,.9,4),new wt({map:r.map,bumpMap:r.relief,bumpScale:1,color:10721930,roughness:.95}),46);for(let pe=0;pe<46;pe+=1){const Re=(s()*2-1)*34,K=(s()<.75?1:-1)*(5+s()*12);a.position.set(Re,so(Re,K)+.05,K),a.rotation.set(s()*3,s()*3,s()*3),a.scale.setScalar(.4+s()*s()*1.5),a.updateMatrix(),Ge.setMatrixAt(pe,a.matrix)}return Ge.castShadow=!0,Ge.receiveShadow=!0,e.add(Ge),{update(pe,Re,K,se,ne){c.position.copy(ne.position),u.uZenith.value.copy(K.zenith),u.uHorizon.value.copy(K.horizon),u.uSunColor.value.copy(K.sunColor),u.uSun.value.copy(K.sun),u.uCloud.value=rt(se,0,1),u.uNight.value=K.night}}}const cM=[{u:-4.4,from:9.4,to:6.2,color:16777215,shade:"white"},{u:5.6,from:11.6,to:8.8,color:16757711,shade:"pink"},{u:-13.4,from:7.6,to:4.2,color:16769146,shade:"yellow"},{u:3,from:16.7,to:16.7,color:12176639,shade:"pale blue"},{u:14.4,from:7.8,to:4.6,color:16751997,shade:"coral"},{u:-20.6,from:12.4,to:9.9,color:13214450,shade:"violet"},{u:21.8,from:9.9,to:7.4,color:15761320,shade:"rose"}],ga=cM.length,gf=1.5;class c3{constructor(e,t,i,r){this.moss=t,this.list=[],this.parts=[],this.frame=$o(),this.turn=new Di;const s=new wt({color:12574954,roughness:.04,metalness:.35,transparent:!0,opacity:.82,envMapIntensity:2.6,emissive:8369348,emissiveIntensity:.25,bumpMap:r,bumpScale:.05}),o=new Sn(.12,16,12),a=o.attributes.position;for(let u=0;u<a.count;u+=1){const c=a.getY(u)/.12,h=c>0?1-c*c*.75:1;a.setXYZ(u,a.getX(u)*h,a.getY(u)*(c>0?1.7:1),a.getZ(u)*h)}o.computeVertexNormals();const l=new Om(.93,1,48).rotateX(-Math.PI/2);cM.forEach((u,c)=>{const h={u:u.u,v:u.to,at:new I,color:new Ee(u.color),shade:u.shade,note:c,reached:!1};Ps(u.u,u.to,this.frame,!0),h.at.copy(this.frame.position),Ls(this.frame,0,this.turn);const f=(m,_)=>{m.position.copy(this.frame.position).addScaledVector(this.frame.normal,_),m.quaternion.copy(this.turn),e.add(m)},p=new Oo({color:14676981,transparent:!0,opacity:0,depthWrite:!1,side:sn}),g=new nt(l,p);f(g,.24);const y=new Tm({map:i,color:13627125,transparent:!0,opacity:0,blending:sl,depthWrite:!1}),v=new Ny(y);v.position.copy(this.frame.position).addScaledVector(this.frame.normal,.5),e.add(v);const d=new nt(o,s);e.add(d),this.list.push(h),this.parts.push({drip:h,from:u.from,drop:d,ring:g,ringMaterial:p,glint:v,glintMaterial:y,clock:c*.9,every:3+c%3*.55,sinceLanding:9,swell:0})})}clear(){for(const e of this.list)e.reached=!1;for(const e of this.parts)this.wetRun(e,1)}wetRun(e,t){const{drip:i,from:r}=e;for(let s=r;s>Math.max(.2,i.v-3.4);s-=.3)this.moss.moisten(i.u+Math.sin(s*1.7)*.18,s,s>i.v?.7:1.05-(i.v-s)*.13,t)}nearest(e,t,i){let r=null,s=1/0;for(const o of this.list){const a=Math.hypot(o.u-e,o.v-t);i(o)&&a<s&&(s=a,r=o)}return r}update(e,t,i,r){for(const s of this.parts){const{drip:o,drop:a}=s;s.clock+=e*(1+i*.8);const l=s.clock,u=l-gf;if(u<0){const f=Math.max(.01,l/gf);a.scale.setScalar(f*f*(1+Math.sin(t*9)*.04)),this.placeDrop(s,0)}else{const f=Math.min(1,u*u/(s.from===o.v?.55:.62));this.placeDrop(s,f),a.scale.set(.9,1.15,.9),f>=1&&(s.clock=0,s.clock-=Math.max(0,s.every-gf-.8),s.sinceLanding=0,this.wetRun(s,1),r.land(o))}a.visible=s.clock>0,s.sinceLanding+=e;const c=s.sinceLanding/.9;s.ring.visible=c<1,c<1&&(s.ring.scale.setScalar(.1+c*.5),s.ringMaterial.opacity=(1-c)*.4);const h=o.reached?.12:.3+.5*Math.exp(-s.sinceLanding*2.4)+Math.sin(t*1.7+o.note)*.08;s.glintMaterial.opacity+=(h-s.glintMaterial.opacity)*$t(8,e),s.glint.scale.setScalar(o.reached?.8:1.4)}}placeDrop(e,t){const{drip:i,drop:r,from:s}=e;if(s===i.v){r.position.set(Or.x,Or.y-.2+(i.at.y+.2-Or.y)*t,Or.z+(i.at.z-Or.z)*t);return}const o=s+(i.v-s)*t;uM(i.u+Math.sin(o*1.7)*.18,o,r.position,.16)}}class h3{constructor(e,t,i){this.list=[],this.kept=[];const r=t.relief,s=(d,m)=>new wt({color:d,metalness:.85,roughness:m,bumpMap:r,bumpScale:.5,envMapIntensity:1.8}),o=(d,m)=>new wt({color:d,roughness:m,map:t.map,bumpMap:r,bumpScale:.5,envMapIntensity:1.2}),a=s(13804108,.34),l=s(13225168,.3),u=[new nt(new Sn(.42,32,24),new wt({color:3111096,roughness:.05,metalness:.15,bumpMap:r,bumpScale:.02,envMapIntensity:2.2,emissive:866918,emissiveIntensity:.5})),new nt(new ps(.38,.055,10,40,4).rotateX(.6),new wt({color:15922410,roughness:.12,bumpMap:r,bumpScale:.02}))],c=[new nt(xo([new ps(.26,.06,10,28).translate(-.62,0,0),new yr(.055,.055,1.05,12).rotateZ(Math.PI/2).translate(.14,0,0),new ci(.11,.24,.06).translate(.6,-.14,0),new ci(.1,.18,.06).translate(.42,-.11,0),new ps(.075,.03,8,16).rotateY(Math.PI/2).translate(-.3,0,0)]).rotateX(-Math.PI/2),a)],h=new eh;h.absarc(0,0,.42,0,Math.PI*2);for(const[d,m]of[[.11,.11],[-.11,.11],[.11,-.11],[-.11,-.11]]){const _=new rp;_.absarc(d,m,.055,0,Math.PI*2),h.holes.push(_)}const f=[new nt(new Um(h,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:32}).rotateX(-Math.PI/2),o(13189690,.35)),new nt(new ps(.36,.05,10,40).rotateX(-Math.PI/2).translate(0,.08,0),o(14243402,.35))],p=[new nt(new Sn(.27,20,16).scale(1,1.35,1),o(12156988,.36)),new nt(new Sn(.32,20,10,0,Math.PI*2,0,Math.PI*.46).scale(1,.8,1).translate(0,.1,0),o(7164724,.95)),new nt(new yr(.03,.045,.2,8).translate(0,.43,0),o(7164724,.95))];for(const d of p)d.rotation.z=1.15;const g=[new nt(new bc([[0,.62],[.17,.6],[.24,.5],[.29,.2],[.32,.02],[.36,0],[.34,-.05],[.29,-.02],[.24,.3]].map(([d,m])=>new le(d,m)),28),l)],y=[new nt(new bc([[0,.5],[.12,.48],[.2,.36],[.24,.14],[.36,0],[.34,-.03],[.2,.1]].map(([d,m])=>new le(d,m)),28),a),new nt(new ps(.09,.03,8,18).translate(0,.56,0),a),new nt(new Sn(.08,12,10).translate(0,-.04,0),l)],v=(d,m,_,M,w,E)=>{const x=Ps(d,m,$o(),!0,M),S=new Hn;for(const U of w)U.castShadow=!0,U.receiveShadow=!0,S.add(U);S.position.copy(x.position),Ls(x,_,S.quaternion);const L=new Tm({map:i,color:16769696,transparent:!0,opacity:0,blending:sl,depthWrite:!1}),b=new Ny(L);b.position.set(0,.55,0),b.scale.setScalar(1.3),S.add(b),e.add(S);const N={u:d,v:m,line:E,found:!1,at:x.position.clone()};this.list.push(N),this.kept.push({find:N,group:S,glint:L,home:x.position.clone(),normal:x.normal.clone(),rise:0})};v(-8.6,9.6,.4,.2,u,"A blue glass marble, lost one summer and never missed."),v(10.2,3.1,-.5,.05,c,"A small brass key. Nothing left for it to open."),v(-17.2,5.6,.2,.02,f,"A red coat button, still bright."),v(8.8,17.4,1.1,.2,p,"An acorn, put here by somebody who forgot."),v(18.8,6.3,.3,0,g,"A silver thimble. The rain has filled it."),v(-14.6,16.4,.8,.02,y,"A tiny bell from the collar of a cat.")}clear(){for(const e of this.kept)e.find.found=!1,e.rise=0}get count(){return this.list.filter(e=>e.found).length}update(e,t){this.kept.forEach((i,r)=>{i.rise+=((i.find.found?1:0)-i.rise)*$t(1.6,e),i.group.position.copy(i.home).addScaledVector(i.normal,i.rise*.32);const s=Math.pow(Math.max(0,Math.sin(t*.8+r*1.7)),12);i.glint.opacity=i.find.found?.12:.1+s*.75})}}const Uv=.44,f3=1e6;class d3{constructor(e,t,i,r,s){this.moss=i,this.uniforms=r,this.opened=0,this.buds=[],this.closed=[],this.taken=new Set,this.frame=$o(),this.matrix=new xt,this.turn=new Di,this.size=new I,this.tint=new Ee,this.most=e.quality==="low"?1e3:1600,this.born=new zo(new Float32Array(this.most),1).setUsage(za),this.openAt=new zo(new Float32Array(this.most),1).setUsage(za);const o=p3(),a=m3();for(const c of[o,a])c.setAttribute("aBorn",this.born),c.setAttribute("aOpen",this.openAt);const l=new wt({color:8362556,roughness:.8,bumpMap:s,bumpScale:.4}),u=new wt({vertexColors:!0,roughness:.55,side:sn,bumpMap:s,bumpScale:.3});this.blooming(l,!1),this.blooming(u,!0),this.stems=new Vi(o,l,this.most),this.heads=new Vi(a,u,this.most),this.heads.setColorAt(0,this.tint.set(16777215));for(const c of[this.stems,this.heads])c.count=0,c.frustumCulled=!1,c.receiveShadow=!0,t.add(c);this.heads.castShadow=!1}blooming(e,t){e.onBeforeCompile=i=>{i.uniforms.uTime=this.uniforms.uTime,i.uniforms.uWind=this.uniforms.uWind;const r=t?`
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
  vColor.rgb = mix(color, vColor.rgb, step(0.9, color.b));`))},e.customProgramCacheKey=()=>t?"bloom head":"bloom stem"}clear(){this.opened=0,this.buds.length=0,this.closed.length=0,this.taken.clear(),this.stems.count=0,this.heads.count=0}get waiting(){return this.closed.length}setBud(e,t,i,r){if(this.buds.length>=this.most)return null;for(let s=0;s<5;s+=1){const o=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*i,l=e+Math.cos(o)*a,u=t+Math.sin(o)*a;if(u<Pc||u>Lc||this.moss.coverAt(l,u)<.6)continue;const c=Math.floor((l+40)/Uv)*1e3+Math.floor(u/Uv);if(this.taken.has(c))continue;this.taken.add(c);const h=this.buds.length;Ps(l,u,this.frame,!1,.12),this.frame.normal.y+=.85,this.frame.normal.normalize(),this.frame.along.crossVectors(this.frame.up,this.frame.normal).normalize(),this.frame.up.crossVectors(this.frame.normal,this.frame.along).normalize(),Ls(this.frame,Math.random()*6.28,this.turn);const f=.4+Math.random()*.24;this.matrix.compose(this.frame.position,this.turn,this.size.set(f,f*(.85+Math.random()*.5),f)),this.stems.setMatrixAt(h,this.matrix),this.heads.setMatrixAt(h,this.matrix),this.tint.copy(r).offsetHSL((Math.random()-.5)*.03,0,(Math.random()-.5)*.08),this.heads.setColorAt(h,this.tint),this.born.setX(h,this.uniforms.uTime.value),this.openAt.setX(h,f3);const p=this.frame.position,g={x:p.x,y:p.y,z:p.z,u:l,v:u,opensIn:.4+Math.random()*9,open:!1};return this.buds.push(g),this.closed.push(h),this.stems.count=this.buds.length,this.heads.count=this.buds.length,this.stems.instanceMatrix.needsUpdate=!0,this.heads.instanceMatrix.needsUpdate=!0,this.heads.instanceColor&&(this.heads.instanceColor.needsUpdate=!0),this.born.needsUpdate=!0,this.openAt.needsUpdate=!0,g}return null}openOne(e){const t=this.closed[e];this.closed[e]=this.closed[this.closed.length-1],this.closed.pop();const i=this.buds[t];return i.open=!0,this.openAt.setX(t,this.uniforms.uTime.value),this.openAt.needsUpdate=!0,this.opened+=1,i}openNear(e,t,i,r){for(let s=this.closed.length-1;s>=0;s-=1){const o=this.buds[this.closed[s]];Math.hypot(o.u-e,o.v-t)<i&&r(this.openOne(s))}}update(e,t,i){if(!(t<.2))for(let r=this.closed.length-1;r>=0;r-=1){const s=this.buds[this.closed[r]];s.opensIn-=e*rt(t*1.4,0,1),s.opensIn<=0&&i(this.openOne(r))}}anyOpen(){if(this.opened===0)return null;for(let e=0;e<8;e+=1){const t=this.buds[Math.floor(Math.random()*this.buds.length)];if(t.open)return t}return null}}function p3(){const n=new yr(.025,.045,1,5,2,!0);return n.translate(0,.5,0),n}function m3(){const n=[],e=[],t=[],i=[],r=(a,l,u,c,h,f)=>(n.push(a,l,u),e.push(c,h,f),t.push(a+.5,u+.5),n.length/3-1);for(let a=0;a<5;a+=1){const l=a/5*Math.PI*2,u=Math.cos(l),c=Math.sin(l),h=(p,g,y)=>r(u*p-c*g,1+y,c*p+u*g,1,1,1),f=[h(.05,0,0),h(.24,-.15,.05),h(.24,.15,.05),h(.42,-.17,.09),h(.42,.17,.09),h(.54,0,.1),h(.32,0,.02)];i.push(f[0],f[6],f[1],f[0],f[2],f[6],f[1],f[6],f[3],f[2],f[4],f[6],f[3],f[6],f[5],f[6],f[4],f[5])}const s=r(0,1.13,0,1,.62,.06);for(let a=0;a<8;a+=1){const l=a/8*Math.PI*2;r(Math.cos(l)*.12,1.05,Math.sin(l)*.12,.8,.4,.03),i.push(s,s+1+(a+1)%8,s+1+a)}const o=new pt;return o.setAttribute("position",new Be(n,3)),o.setAttribute("color",new Be(e,3)),o.setAttribute("uv",new Be(t,2)),o.setIndex(i),o.computeVertexNormals(),o}const Kn=208,or=86,eo=Jt*2/Kn,to=di/or,Fv=.35;function Ov(n,e,t,i){const r=(1/t).toFixed(4),s=i.toFixed(4);n.onBeforeCompile=o=>{o.uniforms.uTime=e.uTime,o.uniforms.uWind=e.uWind,o.vertexShader=`uniform float uTime;
uniform float uWind;
attribute float aBorn;
${o.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float age = clamp((uTime - aBorn) * ${r}, 0.0, 1.0);
  transformed *= 1.0 - pow(1.0 - age, 3.0);
  float nodding = sin(uTime * 1.6 + instanceMatrix[3].x * 1.3 + instanceMatrix[3].y * 0.9) * (0.4 + uWind) * ${s} * position.y;
  transformed.x += nodding;`)},n.customProgramCacheKey=()=>`growing ${r} ${s}`}class g3{constructor(e,t,i,r){this.uniforms=r,this.grown=0,this.cover=new Float32Array(Kn*or),this.wet=new Float32Array(Kn*or),this.silver=new Float32Array(Kn*or),this.data=new Uint8Array(Kn*or*4),this.dirty=!0,this.sinceUpload=0,this.edge=[],this.tuftCount=0,this.cushionCount=0,this.frame=$o(),this.matrix=new xt,this.turn=new Di,this.size=new I,this.tint=new Ee,this.texture=new bm(this.data,Kn,or,Ri),this.texture.magFilter=Mn,this.texture.minFilter=Mn,this.reachable=Math.round(Kn*((Lc-Pc)/di)*or);const s=e.quality==="high"?1:e.quality==="medium"?.65:.36,o=Math.round(21e3*s),a=new wt({map:i.map,bumpMap:i.relief,bumpScale:.4,vertexColors:!0,side:sn,roughness:.82,envMapIntensity:.7});Ov(a,r,4,.12);const l=v3();this.tufts=new Vi(l,a,o),this.tuftBorn=new zo(new Float32Array(o),1),l.setAttribute("aBorn",this.tuftBorn);const u=Math.round(1500*s),c=new wt({map:i.map,bumpMap:i.relief,bumpScale:5,roughness:.92,envMapIntensity:.6});Ov(c,r,9,0);const h=Wm();this.cushions=new Vi(h,c,u),this.cushionBorn=new zo(new Float32Array(u),1),h.setAttribute("aBorn",this.cushionBorn),this.tufts.setColorAt(0,this.tint.set(16777215)),this.cushions.setColorAt(0,this.tint);for(const f of[this.tufts,this.cushions])f.frustumCulled=!1,f.receiveShadow=!0,f.count=0,t.add(f);this.cushions.castShadow=!0}clear(){this.cover.fill(0),this.wet.fill(0),this.silver.fill(0),this.edge.length=0,this.grown=0,this.tuftCount=0,this.cushionCount=0,this.tufts.count=0,this.cushions.count=0,this.dirty=!0}index(e,t){const i=Math.floor((e+Jt)/eo),r=Math.floor(t/to);return i<0||r<0||i>=Kn||r>=or?-1:r*Kn+i}coverAt(e,t){const i=this.index(e,t);return i<0?0:this.cover[i]}within(e,t,i,r){const s=Math.max(0,Math.floor((e-i+Jt)/eo)),o=Math.min(Kn-1,Math.floor((e+i+Jt)/eo)),a=Math.max(0,Math.floor((t-i)/to)),l=Math.min(or-1,Math.floor((t+i)/to));for(let u=a;u<=l;u+=1)for(let c=s;c<=o;c+=1){const h=(c+.5)*eo-Jt,f=(u+.5)*to,p=.72+vt(h*1.9+31,f*1.9)*.56,g=1-Math.hypot(h-e,f-t)/(i*p);g>0&&r(u*Kn+c,g,h,f)}}spread(e,t,i,r){let s=0;return this.within(e,t,i,(o,a,l,u)=>{const c=this.cover[o];if(c>=1)return;const h=Math.min(1,c+r*ut(0,.55,a));this.cover[o]=h,this.dirty=!0,c<Fv&&h>=Fv&&(s+=1,this.grown+=1,this.edge.push(o),this.plant(l,u))}),s}creep(e){let t=0;for(let i=0;i<e&&this.edge.length>0;i+=1){const r=Math.floor(Math.random()*this.edge.length),s=this.edge[r],o=s%Kn,a=Math.floor(s/Kn),l=(o+.5+(Math.random()-.5)*3)*eo-Jt,u=(a+.5+(Math.random()-.5)*3)*to;if(u<Pc||u>Lc)continue;const c=this.spread(l,u,.42,.5);t+=c,c===0&&Math.random()<.3&&(this.edge[r]=this.edge[this.edge.length-1],this.edge.pop())}return t}moisten(e,t,i,r){this.within(e,t,i,(s,o)=>{this.wet[s]=Math.max(this.wet[s],r*ut(0,.9,o))}),this.dirty=!0}trail(e,t){const i=this.index(e,t);i>=0&&(this.silver[i]=1,this.dirty=!0)}plant(e,t){var o,a;const i=this.uniforms.uTime.value,r=this.frame,s=vt(e*.5+12,t*.5+40);if(this.tuftCount<this.tufts.instanceMatrix.count){const l=e+(Math.random()-.5)*eo*1.5,u=t+(Math.random()-.5)*to*1.5;Ps(l,u,r,!1,-.02),Ls(r,Math.random()*Math.PI*2,this.turn);const c=At(.22,.38,s)*(.75+Math.random()*.5);this.matrix.compose(r.position,this.turn,this.size.set(c,c*(.8+Math.random()*.5),c)),this.tufts.setMatrixAt(this.tuftCount,this.matrix),this.tufts.setColorAt(this.tuftCount,this.tint.setHSL(.2+vt(e*.7,t*.7+9)*.075+Math.random()*.012,.62,.36+s*.14+Math.random()*.06)),this.tuftBorn.setX(this.tuftCount,i+Math.random()*1.2),this.tufts.instanceMatrix.addUpdateRange(this.tuftCount*16,16),this.tuftBorn.addUpdateRange(this.tuftCount,1),(o=this.tufts.instanceColor)==null||o.addUpdateRange(this.tuftCount*3,3),this.tuftCount+=1,this.tufts.count=this.tuftCount,this.tufts.instanceMatrix.needsUpdate=!0,this.tuftBorn.needsUpdate=!0,this.tufts.instanceColor&&(this.tufts.instanceColor.needsUpdate=!0)}if(this.cushionCount<this.cushions.instanceMatrix.count&&Math.random()<.05+s*.11){Ps(e,t,r,!1,-.12),Ls(r,Math.random()*Math.PI*2,this.turn);const l=At(.24,.66,s*s)*(.7+Math.random()*.7);this.matrix.compose(r.position,this.turn,this.size.set(l,l*(.46+Math.random()*.24),l*(.85+Math.random()*.45))),this.cushions.setMatrixAt(this.cushionCount,this.matrix),this.cushions.setColorAt(this.cushionCount,this.tint.setHSL(.205+Math.random()*.06,.58,.24+Math.random()*.12)),this.cushionBorn.setX(this.cushionCount,i),this.cushions.instanceMatrix.addUpdateRange(this.cushionCount*16,16),this.cushionBorn.addUpdateRange(this.cushionCount,1),(a=this.cushions.instanceColor)==null||a.addUpdateRange(this.cushionCount*3,3),this.cushionCount+=1,this.cushions.count=this.cushionCount,this.cushions.instanceMatrix.needsUpdate=!0,this.cushionBorn.needsUpdate=!0,this.cushions.instanceColor&&(this.cushions.instanceColor.needsUpdate=!0)}}update(e){if(this.sinceUpload+=e,this.sinceUpload<.1)return;const t=this.sinceUpload;if(this.sinceUpload=0,!!this.dirty){for(let i=0;i<this.cover.length;i+=1){this.silver[i]=Math.max(0,this.silver[i]-t/45),this.wet[i]=Math.max(0,this.wet[i]-t/60);const r=i*4;this.data[r]=this.cover[i]*255,this.data[r+1]=this.wet[i]*255,this.data[r+2]=this.silver[i]*255,this.data[r+3]=255}this.texture.needsUpdate=!0}}get share(){return rt(this.grown/this.reachable,0,1)}}function v3(){const n=[],e=[],t=[],i=[],r=[];for(let a=0;a<11;a+=1){const l=a/11*Math.PI*2+a%2*.3,u=a===0?.1:.3+a*7%5*.13,c=Math.cos(l),h=Math.sin(l),f=.075,p=n.length/3,g=(y,v,d,m,_)=>{n.push(c*y-h*d,v,h*y+c*d);const M=new I(c*.45,1,h*.45).normalize();e.push(M.x,M.y,M.z),t.push(m*.92,m,m*.62),i.push(.5+d,_)};g(.02,0,0,.3,0),g(u*.42,.52,-f,.8,.55),g(u*.42,.52,f,.8,.55),g(u*1.1,1-u*.45,0,1.3,1),r.push(p,p+2,p+1,p+1,p+2,p+3)}const o=new pt;return o.setAttribute("position",new Be(n,3)),o.setAttribute("normal",new Be(e,3)),o.setAttribute("color",new Be(t,3)),o.setAttribute("uv",new Be(i,2)),o.setIndex(r),o}function Wm(){const n=new Sn(1,13,6,0,Math.PI*2,0,Math.PI*.56),e=n.attributes.position;for(let i=0;i<e.count;i+=1){const r=e.getX(i),s=e.getY(i),o=e.getZ(i),a=.86+vt(r*2.1+5,o*2.1+5+s)*.28;e.setXYZ(i,r*a,s*a,o*a)}const t=n.attributes.uv;for(let i=0;i<t.count;i+=1){const r=e.getX(i),s=e.getZ(i),o=Math.hypot(r,s)||1,a=Math.atan2(o,e.getY(i))*.42;t.setXY(i,.5+r/o*a,.5+s/o*a)}return n.computeVertexNormals(),n}const Rr=new I;function _3(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function x3(n,e,t,i){n.beginPath(),n.moveTo(e,t-i*1.5),n.bezierCurveTo(e+i*.5,t-i*.6,e+i,t-i*.1,e+i,t+i*.3),n.arc(e,t+i*.3,i,0,Math.PI),n.bezierCurveTo(e-i,t-i*.1,e-i*.5,t-i*.6,e,t-i*1.5),n.closePath()}function y3(n,e,t,i){n.beginPath();for(let r=0;r<Math.PI*4.4;r+=.25){const s=i*.95*(1-r/(Math.PI*5)),o=e+Math.cos(-r+1.4)*s,a=t-i*.2+Math.sin(-r+1.4)*s;r===0?n.moveTo(o,a):n.lineTo(o,a)}n.moveTo(e-i*1.2,t+i*.82),n.lineTo(e+i*1.1,t+i*.82),n.quadraticCurveTo(e+i*1.55,t+i*.7,e+i*1.5,t-i*.15)}function M3(n,e,t,i,r,s,o){const a=n.getContext("2d");if(!a)return;a.clearRect(0,0,n.width,n.height);const{free:l}=e,u=e.shape==="wide"?34:24,c=l.left+u,h=l.right-u,f=l.top+u,p=l.bottom-u;if(h-c<40||p-f<40)return;const g=e.shape==="wide"?9:8;a.lineCap="round",a.lineJoin="round";const y=[];for(const v of i){if(v.strength<=.02)continue;Rr.copy(v.at).project(t);const d=Rr.z>1;let m=(Rr.x*.5+.5)*e.width*(d?-1:1)+(d?e.width:0),_=(-Rr.y*.5+.5)*e.height-g*4.4;d&&(_=p);const M=!d&&m>c&&m<h&&_>f&&_<p,w=m,E=_;m=rt(m,c,h),_=rt(_,f,p);for(const S of y)Math.hypot(S.x-m,S.y-_)<g*4.5&&(_=_+g*4.5>p?S.y-g*4.5:S.y+g*4.5);y.push({x:m,y:_});const x=o?0:Math.sin(s*2.4)*2;if(a.save(),a.globalAlpha=rt(v.strength,0,1),a.beginPath(),a.arc(m,_+x,g*1.95,0,Math.PI*2),a.fillStyle="rgba(16, 24, 14, 0.55)",a.fill(),v.kind==="drip"?(x3(a,m,_+x+1,g*.72),a.fillStyle="#d9f3f7",a.fill()):(y3(a,m-1,_+x,g*.78),a.strokeStyle="#ffe2ad",a.lineWidth=1.8,a.stroke()),!M){const S=Math.atan2(E-_,w-m),L=g*2.6;a.beginPath(),a.moveTo(m+Math.cos(S-.28)*L,_+x+Math.sin(S-.28)*L),a.lineTo(m+Math.cos(S)*(L+6),_+x+Math.sin(S)*(L+6)),a.lineTo(m+Math.cos(S+.28)*L,_+x+Math.sin(S+.28)*L),a.strokeStyle=v.kind==="drip"?"#d9f3f7":"#ffe2ad",a.lineWidth=2.4,a.stroke()}a.restore()}if(r&&r.part>0&&(Rr.copy(r.at).project(t),Rr.z<1)){const v=rt((Rr.x*.5+.5)*e.width,c,h),d=rt((-Rr.y*.5+.5)*e.height,f,p);a.lineWidth=5,a.strokeStyle="rgba(16, 24, 14, 0.5)",a.beginPath(),a.arc(v,d,30,0,Math.PI*2),a.stroke(),a.strokeStyle="#cbe86b",a.beginPath(),a.arc(v,d,30,-Math.PI/2,-Math.PI/2+Math.PI*2*rt(r.part,0,1)),a.stroke()}}const zv=.62,S3=17;class w3{constructor(e,t,i,r){this.moss=r,this.u=6,this.v=3,this.mood="wandering",this.naps=0,this.settled=0,this.position=new I,this.heading=0,this.goalU=2,this.goalV=5,this.timer=0,this.walked=0,this.tucked=0,this.pace=0,this.frame=$o(),this.turn=new Di,this.group=new Hn,this.shell=new Hn,this.horns=[],this.nest=new Hn,this.blankets=[];const s=new wt({map:i.map,bumpMap:t.relief,bumpScale:.9,color:12888972,roughness:.32,envMapIntensity:1.4}),o=new Sn(1,28,16),a=o.attributes.position;for(let g=0;g<a.count;g+=1){const y=a.getX(g),v=a.getY(g),d=a.getZ(g),m=ut(.35,1,y),_=ut(0,-1,y),M=.27*(1-_*.62)*(1-m*.22);a.setXYZ(g,y*.95,(v>0?v*At(.27,.06,_):v*.05)+m*.2*(v>-.3?1:.4)+.05,d*M*(v<0?1.15:1))}o.computeVertexNormals();const l=o.attributes.uv;for(let g=0;g<l.count;g+=1)l.setXY(g,a.getX(g)*.7,a.getZ(g)*.9+a.getY(g)*.5);this.rest=Float32Array.from(a.array),this.body=new nt(o,s),this.body.castShadow=!0,this.body.receiveShadow=!0,this.group.add(this.body);const u=new nt(E3(),new wt({vertexColors:!0,map:i.map,bumpMap:i.relief,bumpScale:.7,roughness:.3,envMapIntensity:1.5,side:sn}));u.castShadow=!0,u.receiveShadow=!0,this.shell.add(u),this.shell.scale.setScalar(1.3),this.shell.position.set(-.14,.56,0),this.group.add(this.shell);const c=new wt({color:1840914,roughness:.15,bumpMap:i.relief,bumpScale:.1}),h=(g,y,v,d)=>{const m=new Hn,_=new nt(new yr(.018,.034,v,8).translate(0,v/2,0),s);_.castShadow=!0,m.add(_);const M=new nt(new Sn(d?.044:.024,12,8),d?c:s);M.position.y=v,m.add(M),m.position.set(g,.33,y),this.group.add(m),this.horns.push(m)};h(.8,.09,.4,!0),h(.8,-.09,.4,!0),h(.92,.07,.16,!1),h(.92,-.07,.16,!1),this.group.scale.setScalar(1.15),e.add(this.group);const f=new wt({map:t.map,bumpMap:t.relief,bumpScale:3.4,color:10468933,roughness:.88}),p=Wm();for(let g=0;g<11;g+=1){const y=g/11*Math.PI*2,v=new nt(p,f);v.position.set(Math.cos(y)*1.4,0,Math.sin(y)*1.16),v.rotation.set(Math.sin(y)*-.5,y,Math.cos(y)*.5),v.castShadow=!0,v.receiveShadow=!0,this.nest.add(v),this.blankets.push(v)}e.add(this.nest)}clear(){this.u=1.6,this.v=1.9,this.goalU=5.2,this.goalV=4.6,this.mood="wandering",this.naps=0,this.settled=0,this.timer=24,this.tucked=0,this.heading=.6}shelter(e){return this.mood==="asleep"||(this.mood="settling",this.settled=Math.min(1,this.settled+e/2.2),this.settled<1)?!1:(this.mood="asleep",this.naps+=1,this.timer=S3,!0)}release(){this.mood==="settling"&&(this.mood="tired")}update(e,t,i,r,s){let o=null,a=0;if(this.mood==="wandering")this.timer-=e,a=zv,Math.hypot(this.goalU-this.u,this.goalV-this.v)<.5&&(a=0,this.timer-=e*1.5),this.timer<=0&&(this.mood="tired",o="tired");else if(this.mood==="tired"){this.settled=Math.max(0,this.settled-e*.5);const u=Math.hypot(i-this.u,r-this.v);u<7&&u>1.7&&(this.goalU=i,this.goalV=r,a=zv*.8)}else if(this.mood==="asleep"&&(this.timer-=e,this.timer<=0)){const u=s();this.goalU=rt(u.u,-Nc+1,Nc-1),this.goalV=rt(u.v,1,17.6),this.mood="wandering",this.timer=26,o="woke"}if((this.mood==="wandering"||this.mood==="tired")&&(this.settled=Math.max(0,this.settled-e*.35)),this.pace+=(a-this.pace)*$t(2,e),this.pace>.02&&this.settled<.5){let c=Math.atan2(this.goalV-this.v,this.goalU-this.u)+(vt(t*.25,3)-.5)*1.1-this.heading;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.heading+=rt(c,-1,1)*e*1.4,this.u+=Math.cos(this.heading)*this.pace*e,this.v=rt(this.v+Math.sin(this.heading)*this.pace*e,.8,18.6),this.walked+=this.pace*e,this.moss.trail(this.u-Math.cos(this.heading)*.6,this.v-Math.sin(this.heading)*.6)}const l=this.mood==="asleep"?1:this.mood==="settling"?this.settled*.8:this.mood==="tired"&&this.pace<.1?.35:0;return this.tucked+=(l-this.tucked)*$t(2.2,e),this.pose(t),o}pose(e){Ps(this.u,this.v,this.frame,!0,.1),this.position.copy(this.frame.position),this.group.position.copy(this.frame.position),Ls(this.frame,this.heading,this.turn),this.group.quaternion.copy(this.turn);const t=this.body.geometry.attributes.position;for(let s=0;s<t.count;s+=1){const o=this.rest[s*3],a=this.rest[s*3+1],l=Math.sin(o*9-this.walked*11)*.016*rt(this.pace*3,0,1);t.setXYZ(s,o*(1-this.tucked*.52)+Math.sin(e*.9)*.012,a*(1-this.tucked*.25)+l,this.rest[s*3+2])}t.needsUpdate=!0,this.shell.position.y=.56-this.tucked*.1+Math.sin(this.walked*7)*.012,this.shell.rotation.set(-.95+Math.sin(this.walked*5)*.05,0,.12+Math.sin(e*.8)*.02),this.horns.forEach((s,o)=>{const a=o%2===0?1:-1;s.scale.setScalar(Math.max(.02,1-this.tucked*1.25)),s.position.x=(o<2?.8:.92)*(1-this.tucked*.5),s.rotation.set(a*(.28+Math.sin(e*.7+o)*.12),0,-.42+Math.sin(e*.5+o*2)*.16)});const i=this.mood==="asleep"?1+Math.sin(e*1.3)*.04:1;this.nest.visible=this.settled>.01,this.nest.position.copy(this.frame.position).addScaledVector(this.frame.normal,-.16),this.nest.quaternion.copy(this.turn);const r=ut(0,1,this.settled);this.blankets.forEach((s,o)=>{const a=.56+o%3*.12;s.scale.set(a*r,a*1.25*r*i,a*r)})}}function E3(){const n=[],e=[],t=[],i=[],a=new Ee(15123596),l=new Ee(8013094),u=new Ee;for(let h=0;h<=110;h+=1){const f=h/110,p=f*3.1*Math.PI*2,g=Math.pow(.5,3.1*(1-f)),y=.36*g,v=.225*g*(.9+.1*Math.sin(p*9)),d=(1-g)*.2;for(let m=0;m<=16;m+=1){const _=m/16*Math.PI*2,M=y+Math.cos(_)*v;n.push(-Math.cos(p+2.4)*M,Math.sin(p+2.4)*M,Math.sin(_)*v*1.15+d);const w=ut(.35,.75,Math.cos(_-.5))*.85+vt(p*5,_*.6)*.25;if(u.copy(a).lerp(l,rt(w,0,1)).multiplyScalar(.86+.2*f),u.toArray(e,e.length),t.push(f*4,m/16),h<110&&m<16){const E=h*17+m;i.push(E,E+16+1,E+1,E+1,E+16+1,E+16+2)}}}const c=new pt;return c.setAttribute("position",new Be(n,3)),c.setAttribute("color",new Be(e,3)),c.setAttribute("uv",new Be(t,2)),c.setIndex(i),c.computeVertexNormals(),c}function fp(n,e,t,i){const r=n.canvas2d(e,e),s=r.getContext("2d");if(s){const a=s.createImageData(e,e);for(let l=0;l<e;l+=1)for(let u=0;u<e;u+=1){const[c,h,f]=i(u/e,l/e),p=(l*e+u)*4;a.data[p]=rt(c,0,1)*255,a.data[p+1]=rt(h,0,1)*255,a.data[p+2]=rt(f,0,1)*255,a.data[p+3]=255}s.putImageData(a,0,0)}const o=new eE(r);return o.wrapS=ll,o.wrapT=ll,o.anisotropy=n.quality==="low"?2:8,t&&(o.colorSpace=Jn),o}function oh(n,e,t,i){const r=new Float32Array(e*e);for(let o=0;o<r.length;o+=1)r[o]=t(o%e/e,Math.floor(o/e)/e);const s=(o,a)=>r[Math.round(a*e)*e+Math.round(o*e)];return{map:fp(n,e,!0,(o,a)=>i(s(o,a),o,a)),relief:fp(n,e,!1,(o,a)=>{const l=s(o,a);return[l,l,l]})}}const T3=n=>n.quality==="low"?256:512;function A3(n){return oh(n,T3(n),(e,t)=>{const i=gi(e*6,t*6,4,6),r=vt(e*128,t*128,128)*.6+vt(e*64+5,t*64,64)*.4,s=ut(.7,.95,vt(e*22+3,t*22+8,22)*.75+vt(e*9,t*9+4,9)*.3),o=1-ut(0,.035,Math.abs(gi(e*4+2,t*4+6,4,4)-.5));return .34+i*.5+r*.13-s*.22-o*.07},(e,t,i)=>{const r=vt(t*5+2,i*5,5)*.06,s=.52+e*.5;return[s+r,s+r*.4,s-r*.6]})}function b3(n){const e=qo(77),t=26,i=[],r=[];for(let o=0;o<t*t;o+=1)i.push(e()),r.push(e());return oh(n,256,(o,a)=>{const l=Math.floor(o*t),u=Math.floor(a*t);let c=9;for(let h=-1;h<=1;h+=1)for(let f=-1;f<=1;f+=1){const p=(u+h+t)%t*t+(l+f+t)%t;c=Math.min(c,Math.hypot(l+f+i[p]-o*t,u+h+r[p]-a*t))}return rt(1-c,0,1)*.8+gi(o*8,a*8,2,8)*.3},o=>[.3+o*.68,.36+o*.66,.26+o*.5])}function C3(n){return oh(n,256,(e,t)=>{const i=vt(e*6,t*3,0)*.12;return Math.abs(vt((e+i)*18,t*4,0)-.5)*1.5+gi(e*30,t*16,2)*.35},e=>[.4+e*.6,.38+e*.58,.34+e*.56])}function R3(n){return oh(n,256,(e,t)=>gi(e*12,t*12,4,12)*.7+vt(e*90,t*90,90)*.4,e=>[.42+e*.55,.45+e*.55,.36+e*.5])}function P3(n){return fp(n,64,!0,(e,t)=>{const i=rt(1-Math.hypot(e-.5,t-.5)*2,0,1),r=i*i*i;return[r,r,r]})}function L3(n){const e=new Em,t=new Sn(20,24,16),i=new Float32Array(t.attributes.position.count*3),r=new Ee,s=new Ee(4016682),o=new Ee(15131344),a=new Ee(7314632);for(let f=0;f<t.attributes.position.count;f+=1){const p=t.attributes.position.getY(f)/20;p<0?r.copy(o).lerp(s,ut(0,.16,-p)):r.copy(o).lerp(a,ut(0,.7,p)),r.toArray(i,f*3)}t.setAttribute("color",new Ft(i,3)),e.add(new nt(t,new Oo({side:wn,vertexColors:!0})));const l=new Oo;l.color.setRGB(7,6.4,5.4);const u=new nt(new Sn(2.6,12,8),l);u.position.set(8,13,9),e.add(u);const c=new gl(n.renderer),h=c.fromScene(e,.04).texture;return c.dispose(),h}class N3{constructor(e,t){this.group=new Hn,this.frame=$o(),this.light=new HE(15269786,0,9,2),this.stalks=[],this.pads=[],this.leanX=0,this.leanZ=0,this.swell=0,this.turn=new Di;const i=qo(55),r=new wt({map:t.map,bumpMap:t.relief,bumpScale:3,color:12179530,roughness:.8,emissive:4875282,emissiveIntensity:.35}),s=Wm(),o=[[0,0,.62],[.55,.2,.4],[-.48,.34,.42],[.1,-.56,.44],[-.44,-.36,.34],[.5,-.4,.3],[.06,.62,.34]];for(const[u,c,h]of o){const f=new nt(s,r);f.position.set(u,.02,c),f.rotation.y=i()*6,f.scale.set(h,h*.82,h),f.castShadow=!0,f.receiveShadow=!0,this.group.add(f),this.pads.push(f)}const a=new wt({color:12607546,roughness:.5,bumpMap:t.relief,bumpScale:.3});this.caps=new wt({color:12153903,roughness:.42,bumpMap:t.relief,bumpScale:.3,emissive:16757575,emissiveIntensity:.25});const l=xo([new Sn(.05,10,8).scale(1,2.1,1),new Pm(.03,.12,8).translate(0,.14,0)]);for(let u=0;u<22;u+=1){const c=i()*Math.PI*2,h=Math.sqrt(i())*.62,f=.75+i()*.7,p=new Hn;p.position.set(Math.cos(c)*h,.28,Math.sin(c)*h);const g=new yr(.012,.02,f,6,5).translate(0,f/2,0),y=g.attributes.position;for(let m=0;m<y.count;m+=1){const _=y.getY(m)/f;y.setX(m,y.getX(m)+Math.cos(c)*_*_*.2),y.setZ(m,y.getZ(m)+Math.sin(c)*_*_*.2)}const v=new nt(g,a),d=new nt(l,this.caps);d.position.set(Math.cos(c)*.2,f,Math.sin(c)*.2),d.rotation.set(Math.sin(c)*.5,0,-Math.cos(c)*.5),v.castShadow=!0,d.castShadow=!0,p.add(v,d),this.group.add(p),this.stalks.push({pivot:p,phase:i()*6,reach:.7+i()*.6})}e.add(this.group),e.add(this.light)}puff(){this.swell=1}update(e,t,i,r,s,o,a,l){Ps(i,r,this.frame,!0,.02),this.group.position.copy(this.frame.position),Ls(this.frame,0,this.turn),this.group.quaternion.slerp(this.turn,$t(9,e)),this.leanX+=(s-this.leanX)*$t(4,e),this.leanZ+=(-o-this.leanZ)*$t(4,e),this.swell=Math.max(0,this.swell-e*1.4);const u=Math.sin(this.swell*Math.PI)*.28;this.pads.forEach((h,f)=>{const p=1+Math.sin(t*1.5+f*1.1)*.035+u;h.scale.y=h.scale.x*.82*p*(.82+a*.24)});const c=-.8*(1-Ha(r));for(const h of this.stalks){const f=vt(t*.5+h.phase,h.phase)-.5;h.pivot.rotation.z=-this.leanX*.34*h.reach+f*.25+Math.sin(t*2.2+h.phase)*.04,h.pivot.rotation.x=c*(.75+h.reach*.25)+this.leanZ*.34*h.reach+(vt(h.phase,t*.5)-.5)*.25,h.pivot.scale.y=1+u*.8}this.caps.emissiveIntensity=.06+l*.8+u,this.light.position.copy(this.frame.position).addScaledVector(this.frame.normal,2.2),this.light.intensity=.7+l*9+u*9}}const Yu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const I3=new km(-1,1,1,-1,0,1);class D3 extends pt{constructor(){super(),this.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Be([0,2,0,0,2,0],2))}}const U3=new D3;class Xm{constructor(e){this._mesh=new nt(U3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,I3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class F3 extends Ko{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ml.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Xm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Bv extends Ko{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class O3 extends Ko{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class z3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new le);this._width=i.width,this._height=i.height,t=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new F3(Yu),this.copyPass.material.blending=Ms,this.timer=new WE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Bv!==void 0&&(o instanceof Bv?i=!0:o instanceof O3&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Mu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class B3 extends Ko{constructor(){super(),this.isOutputPass=!0,this.uniforms=ml.clone(Mu.uniforms),this.material=new Yy({name:Mu.name,uniforms:this.uniforms,vertexShader:Mu.vertexShader,fragmentShader:Mu.fragmentShader}),this._fsQuad=new Xm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===um?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class k3 extends Ko{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ee}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const H3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Go extends Ko{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Un(s,o,{type:Dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Un(s,o,{type:Dn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Un(s,o,{type:Dn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=H3;this.highPassUniforms=ml.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new le(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ml.clone(Yu.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:Yu.vertexShader,fragmentShader:Yu.fragmentShader,premultipliedAlpha:!0,blending:sl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new Oo,this._fsQuad=new Xm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new le(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Go.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Go.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new cn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}}Go.BlurDirectionX=new le(1,0);Go.BlurDirectionY=new le(0,1);const G3=new I(0,1,0);class V3{constructor(){this.camera=new Qn(50,16/9,.15,1100),this.yaw=0,this.pitch=0,this.back=0,this.focus=new I(0,4,4),this.wanted=new I,this.look=new I,this.aside=0}begin(e,t){this.yaw=-.36,this.pitch=.17,this.place(0,e,t,!0)}turn(e,t,i){const r=At(1.12,3.1,Ha(i));this.yaw=rt(this.yaw-e,-Math.max(r,Math.min(Math.abs(this.yaw),3.1)),Math.max(r,Math.min(Math.abs(this.yaw),3.1))),this.pitch=rt(this.pitch-t,-.62,1.05)}steer(e,t,i,r,s){const o=Ha(r),a=Math.cos(this.yaw),l=-Math.sin(this.yaw);let u=a*i.along.x+l*i.along.z,c=a*i.up.x+l*i.up.z;const h=Math.hypot(u,c)||1;u/=h,c/=h;const f=-Math.sin(this.yaw)*o,p=-Math.cos(this.yaw)*o,g=1-o;let y=f*i.along.x+g*i.along.y+p*i.along.z,v=f*i.up.x+g*i.up.y+p*i.up.z;const d=Math.hypot(y,v)||1;return y/=d,v/=d,s.set(u*e+y*t,c*e+v*t),s.length()>1&&s.normalize(),s}place(e,t,i,r){const s=Ha(i),o=At(1.12,3.1,s);this.yaw+=(rt(this.yaw,-o,o)-this.yaw)*(r?1:$t(3,e));const a=this.camera.aspect<1,l=a?11:9,u=a?34:25,c=ut(0,1,this.back),h=At(l,u,c);this.wanted.copy(t.position).addScaledVector(t.normal,.7).addScaledVector(G3,.35),this.look.set(t.position.x*.75,9,1.5),this.wanted.lerp(this.look,c),r?this.focus.copy(this.wanted):this.focus.lerp(this.wanted,$t(6,e));const f=rt(this.pitch+s*.36,At(-.55,.13,s),1.15),p=this.camera.position;p.set(this.focus.x+Math.sin(this.yaw)*Math.cos(f)*h,this.focus.y+Math.sin(f)*h,this.focus.z+Math.cos(this.yaw)*Math.cos(f)*h),p.y<s3(rt(p.x,-26,26))+1.1&&this.focus.z>0&&(p.z=Math.max(p.z,3.4+(Nn-Math.min(p.y,Nn))*.06+1.4)),p.y=Math.max(p.y,Math.max(0,so(p.x,p.z))+At(.9,3,c)),this.look.copy(this.focus),this.look.y+=At(.45,.8,c),this.aside>.001&&(a?this.look.y-=h*.33*this.aside:(this.look.x-=Math.cos(this.yaw)*h*.26*this.aside,this.look.z+=Math.sin(this.yaw)*h*.26*this.aside)),this.camera.lookAt(this.look)}makeRoom(e,t){const i=t?1:0;this.aside=e===0?i:this.aside+(i-this.aside)*$t(2,e)}}function W3(n,e,t){let i=null;const r=new le;let s="";return o=>{if(n.quality==="low"){o.render(e,t);return}o.getDrawingBufferSize(r),i||(i=new z3(o,new Un(r.x,r.y,{type:Dn,samples:n.quality==="high"?4:2})),i.addPass(new k3(e,t)),i.addPass(new Go(new le(r.x/2,r.y/2),.26,.6,.95)),i.addPass(new B3));const a=`${r.x}x${r.y}`;a!==s&&(s=a,i.setPixelRatio(1),i.setSize(r.x,r.y)),i.render()}}const Hi={u:-7.6,v:4.2},kv=300,X3=600,Y3=.72,q3=.55,$3=1.75,vf=2.3,K3=.17,Z3=3,Hv=new Ee(13626096),J3=new Ee(16767370),_f=new Ee(16774884),Gv=new Ee(12903274);function Q3(n){const e=new Em,t=new V3,i=t.camera;n.renderer.toneMappingExposure=1.02,e.environment=L3(n),e.environmentIntensity=.4;const r=new wm(16777215,.0042);e.fog=r;const s={value:0},o={value:.3},a={uTime:s,uWind:o},l=A3(n),u=b3(n),c=R3(n),h=P3(n),f=u3(n,e,a,c,C3(n)),p=new g3(n,e,u,a),g={uCover:{value:p.texture},uWet:{value:0}};r3(n,e,l,u,g);const y=new d3(n,e,p,a,u.relief),v=new c3(e,p,h,l.relief),d=new h3(e,l,h),m=new w3(e,u,l,p),_=new N3(e,u),M=new YC(n,e,u.relief),w=qC(n),E=W3(n,e,i),x=new ap(16777215,3);x.castShadow=!0;const S=n.quality==="high"?2048:1024;x.shadow.mapSize.set(S,S),x.shadow.camera.left=-25,x.shadow.camera.right=25,x.shadow.camera.top=25,x.shadow.camera.bottom=-25,x.shadow.camera.near=5,x.shadow.camera.far=170,x.shadow.bias=-6e-4,x.shadow.normalBias=.05,e.add(x,x.target);const L=new qy(16777215,4478242,1);e.add(L);const b=JC();let N=bv(qo(1)),U=kv,D=0,P=0,O=0,X=!1,B=Hi.u,H=Hi.v;const k=new le,V=new le,q=new le;let ae=.6,Ue=0,Q=0,de=0,Ce=0,xe=0,ve=!1,He=!1,st=0,Ge=null;const pe=()=>v.list.filter(C=>C.reached).length,Re=()=>Math.round(p.grown/4+pe()*150+y.opened*6+m.naps*200+d.count*100),K=(C,Ae,Le,et)=>C.device==="touch"?`Hold ${Ae}`:`Hold ${C.device==="gamepad"?et:Le}`,se=()=>{var C;return((C=v.nearest(B,H,Ae=>Ae.reached))==null?void 0:C.color)??_f},ne=C=>{w.play("open"),M.spark(C.x,C.y+.1,C.z+.1,0,.5,.2,1.1,.16,_f,-.1,.7)},ue={land(C){const Ae=C.at.distanceTo(i.position),Le=rt((C.at.x-i.position.x)/14,-.9,.9);w.drip(C.note,rt(1.25-Ae/26,0,1)*(X||D===0?.35:1),Le),Ae<40&&M.burst(C.at,5,1.5,.45,.09,Hv,6)}},ge=C=>{C.reached=!0,w.play("join"),_.puff(),M.burst(C.at,34,2.2,1.5,.15,Hv,1.4),p.spread(C.u,C.v,2.4,.75),ga-pe()===0?n.hud.say("That was the last of the drips. The whole wall has water now.",6):n.hud.say(`You drink from a drip. Flowers set near it will be ${C.shade}.`,5)},$e=()=>{let C={u:m.u+(Math.random()-.5)*16,v:2+Math.random()*12},Ae=24;for(const Le of d.list){const et=Math.hypot(Le.u-m.u,Le.v-m.v);!Le.found&&et<Ae&&(Ae=et,C={u:Le.u+.9,v:Le.v-.3})}return C},Pe=C=>{P+=C,s.value=P;const Ae=Cv(O,N);QC(O,Ae.cloud,b),o.value+=(.25+Ae.rain*.5+Math.sin(P*.21)*.15-o.value)*$t(1,C),g.uWet.value+=(Ae.rain-g.uWet.value)*$t(Ae.rain>g.uWet.value?.7:.09,C),r.color.copy(b.horizon).lerp(b.zenith,.22),r.density=.0036+Ae.cloud*.0035+(1-Math.min(1,O*7))*.0045+b.night*.002,x.color.copy(b.sunColor),x.intensity=b.sunPower,x.target.position.copy(_.frame.position),x.position.copy(_.frame.position).addScaledVector(b.sun,85),L.color.copy(b.zenith).lerp(b.horizon,.45),L.groundColor.copy(b.bounce),L.intensity=b.fill*1.25,e.environmentIntensity=.42*(.35+.65*(1-b.night))*(1-Ae.cloud*.25),_.update(C,P,B,H,k.x,k.y,ae,Math.max(b.night,Ae.cloud*.25)),v.update(C,P,Ae.rain,ue),d.update(C,P),y.update(C,Ae.rain,ne),p.update(C),f.update(C,P,b,Ae.cloud,i),n.renderer.getDrawingBufferSize(q),M.update(C,P,Ae.rain,(1-Ae.cloud)*(1-b.night*.8),b.sunColor,i,q.y,y.opened,()=>y.anyOpen()),w.update(C,{day:O,rain:Ae.rain,creep:rt(k.length(),0,1),life:rt(pe()/ga*.6+y.opened/500,0,1),asleep:m.mood==="asleep"})},Ze=C=>{const Ae=m.update(C,P,B,H,$e);X||D===0||(Ae==="tired"?n.hud.say("The snail is tired. It would like somewhere soft to sleep.",5):Ae==="woke"&&(w.play("wake"),n.hud.say("The snail wakes, thanks you, and sets off to look at something.",5)))},Qe=()=>{for(const[Ae,Le,et]of[[0,0,2.6],[2.6,1.4,2.2],[-3,.6,1.8],[4.6,3.2,1.7],[.6,3,1.6],[-5.2,-.8,1.3],[7,5,1.2]])p.spread(Hi.u+Ae,Hi.v+Le,et,1);const C=[_f,new Ee(16757711),new Ee(16769146)];for(let Ae=0;Ae<46;Ae+=1)y.setBud(Hi.u+1.2,Hi.v+1.2,4.4,C[Ae%3]);y.openNear(Hi.u,Hi.v,9,()=>{})},De={scene:e,camera:i,render:E,start(C){U=C.day==="long"?X3:kv,N=bv(Math.random),D=0,O=0,X=!1,ve=!1,He=!1,st=0,B=Hi.u,H=Hi.v,k.set(0,0),ae=.6,Ue=0,Q=0,de=0,Ce=0,xe=26,Ge=null,p.clear(),y.clear(),v.clear(),d.clear(),m.clear(),M.clear(),g.uWet.value=0,p.spread(B,H,1.5,1),t.back=0,t.makeRoom(0,!1),Pe(0),t.begin(_.frame,H)},update(C,Ae){D+=C,O=rt(D/U,0,1);const{rain:Le}=Cv(O,N);t.turn(Ae.look.x,Ae.look.y,H);const et=m.mood==="settling",Te=(Y3+q3*ae)*(p.coverAt(B,H)>.8&&k.length()>.05&&p.coverAt(B+k.x*.7,H+k.y*.7)>.8?$3:1);t.steer(Ae.move.x,Ae.move.y,_.frame,H,V).multiplyScalar(Te*(et?.3:1)),k.lerp(V,$t(5,C)),B=rt(B+k.x*C,-Nc,Nc),H=rt(H+k.y*C,Pc,Lc);const yt=p.spread(B,H,.95+ae*.5,C*(k.length()>.15?2.6:.7));yt>0&&Math.random()<.25&&M.spark(_.frame.position.x+(Math.random()-.5),_.frame.position.y+.3,_.frame.position.z+.4,(Math.random()-.5)*.6,.6,.4,1,.07,Gv,.3,.6),de-=C,de<=0&&(de=.5,p.creep(Le>.2?5:2));let ke=!1;for(const fe of v.list){const te=Math.hypot(fe.u-B,fe.v-H);!fe.reached&&(te<1.15||p.coverAt(fe.u,fe.v)>.75)&&ge(fe),fe.reached&&te<2.4&&(ke=!0)}if(ae=rt(ae-yt*.0011+C*(.008+Le*.12+(ke?.3:0)),0,1),Ue-=C,Ae.held("primary")&&Ue<=0){if(Ue=K3,Le>.2){const fe=y.setBud(B,H,vf,se());fe?y.openNear(fe.u,fe.v,.5,ne):y.openNear(B,H,vf,ne)}else ae>.02?y.setBud(B,H,vf,se())&&(ae=Math.max(0,ae-.012),w.play("bud"),xe>-1e6&&(xe=-1e7,n.hud.say("Buds. They will open when the rain comes.",5))):D>Ce&&(Ce=D+7,w.play("empty"),n.hud.say("No water left for buds. Rest by a drip, or wait for rain.",4));Ae.pressed("primary")&&_.puff()}Le>.3&&(Q-=C,Q<=0&&(Q=.8,y.setBud(B,H,7,se())));const Je=Math.hypot(m.u-B,m.v-H),R=Je<Z3&&m.mood!=="asleep";Ae.held("use")&&R?m.shelter(C)&&(w.play("tuck"),_.puff(),p.spread(m.u,m.v,1.7,1),M.burst(m.position,18,1.2,1.6,.13,Gv,.4),n.hud.say(m.naps===1?"The moss closes over the snail, and it sleeps.":"The snail is asleep again, warm and damp.",5)):m.release(),Ze(C);for(const fe of d.list)fe.found||Math.hypot(fe.u-B,fe.v-H)>1.35||(fe.found=!0,w.play("found"),_.puff(),M.burst(fe.at,22,1.7,1.4,.14,J3,.8),n.hud.say(fe.line,5));Le>.2&&!ve?(ve=!0,n.hud.say(y.waiting>0?"Rain. The buds are opening.":`Rain. ${K(Ae,"Bloom","the left mouse button","the right trigger")} and flowers will open.`,6)):Le<.05&&ve&&(ve=!1),D>1&&st===0&&(st=1,n.hud.say("Dawn. Creep along the stone, and it turns green behind you.",6)),D>11&&st===1&&(st=2,pe()===0&&n.hud.say("Water comes out of the wall in places. Grow toward the drips.",6)),xe>0&&D>xe&&Le<.1&&(xe=0,n.hud.say(`${K(Ae,"Bloom","the left mouse button","the right trigger")} to set buds in the moss, ready for rain.`,6)),O>.93&&!He&&(He=!0,w.play("dusk"),n.hud.say("The light is going. Settle wherever you are.",7));const T=Ae.held("secondary")||O>.975;t.back+=((T?1:0)-t.back)*$t(O>.975?.8:2.6,C),Pe(C),t.place(C,_.frame,H,!1);const W=n.hud,ce=m.mood==="tired"||m.mood==="settling";Ge=v.nearest(B,H,fe=>!fe.reached),ce&&R?W.objective(Ae.device==="touch"?"Hold Shelter for the snail":`${K(Ae,"Shelter","E","X")} to shelter the snail`):Le>.2?W.objective("Bloom while it rains"):ce&&Je<14?W.objective("Find the tired snail"):Ge?W.objective("Grow to the next drip"):W.objective("Green the wall until dusk"),W.meter("water","Water",ae),W.meter("day","Day",O),W.counter("drips","Drips",`${pe()}/${ga}`),W.counter("flowers","Flowers",String(y.opened)),W.counter("naps","Snail naps",String(m.naps));const oe=[],ye=1-t.back;if(Ge&&oe.push({at:Ge.at,kind:"drip",strength:ye*rt((Math.hypot(Ge.u-B,Ge.v-H)-1.6)/2,0,.9)}),ce&&m.mood!=="settling"&&oe.push({at:m.position,kind:"snail",strength:ye*.95}),M3(W.canvas,W.layout(),i,oe,m.mood==="settling"?{at:m.position,part:m.settled}:null,P,n.reducedMotion),O>=1&&!X){X=!0;const fe=pe(),te=Math.round(p.share*100);n.end({won:!0,title:fe===ga?"Green from end to end":y.opened>150?"A wall in flower":m.naps>2?"Good company":"A quiet day",reason:m.mood==="asleep"?"The sun is down, the stone is still warm, and the snail is asleep in the moss.":"The sun is down and the stone is still warm. The moss holds on to the last of the day.",results:[{label:"Wall covered",value:`${te}%`},{label:"Drips reached",value:`${fe} of ${ga}`},{label:"Flowers opened",value:String(y.opened)},{label:"Snail naps",value:String(m.naps)},{label:"Lost things found",value:`${d.count} of ${d.list.length}`}]})}},idle(C){const Ae=n.reducedMotion?0:Math.sin(P*.07);k.multiplyScalar(1-$t(3,C)),t.yaw+=((X?.1:-.5)+Ae*.22-t.yaw)*$t(.5,C),t.pitch+=((X?.06:.02)-t.pitch)*$t(.5,C),t.back+=((X?1:.16)-t.back)*$t(.8,C),t.makeRoom(C,!0),Ze(C),Pe(C),t.place(C,_.frame,H,!1),_3(n.hud.canvas)},snapshot(){return{score:Re(),progress:O,health:1,stats:{covered:p.grown,drips:pe(),flowers:y.opened,buds:y.waiting,naps:m.naps,finds:d.count,water:Math.round(ae*100)/100,along:Math.round(B*10)/10,height:Math.round(H*10)/10,onTop:Ha(H)>.9?1:0}}}};return m.clear(),v.clear(),O=.1,Qe(),P=30,Pe(.016),t.yaw=-.5,t.pitch=.02,t.back=.16,t.makeRoom(0,!0),t.place(0,_.frame,H,!0),De}const j3={title:"Moss",tagline:"One slow day on an old stone wall",briefing:"You are a patch of moss. Creep over the stone to find the drips, open flowers in the rain, and give a tired snail somewhere soft to sleep. The day lasts from dawn to dusk, and nothing can go wrong.",theme:{accent:"#a9cf4f",ink:"#f3f3e6",surface:"#141c12"},actions:{primary:"Bloom",secondary:"Gaze",use:"Shelter"},options:[{id:"day",label:"Day length",choices:[{id:"short",label:"5 minutes"},{id:"long",label:"10 minutes"}]}],setup:Q3},eR=["primary","secondary","jump","dash","use"],Vv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Wv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Su={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},tR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},xf=56,nR=.16;class iR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,xf);this.stickVector={x:s/a*(l/xf),y:-o/a*(l/xf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)Su[g]&&a.add(Su[g]);for(const g of this.tapped)Su[g]&&a.add(Su[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const y=w=>Math.abs(g.axes[w]??0)>nR?g.axes[w]:0,v=y(0),d=y(1),m=y(2),_=y(3);let M=v!==0||d!==0||m!==0||_!==0;i+=v,r-=d,s+=m*2.6*e,o-=_*1.8*e;for(const[w,E]of Object.entries(tR))(f=g.buttons[Number(w)])!=null&&f.pressed&&(a.add(E),M=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const rR=[],yf={items:rR},Xv=yf==null?void 0:yf.items,Ym=(Array.isArray(Xv)?Xv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),sR=new Set(Ym.map(n=>n.id)),Yv=Ym.some(n=>n.kind==="coin"),wu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},oR={low:1,medium:1.5,high:2},aR={low:1e6,medium:16e5,high:16e5},dp=new Set,Rn=n=>(n&&dp.size<4e3&&dp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...dp],writable:!1,configurable:!1});function Fe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function lR(n,e){var we;await zM();let t={...wu},i={},r=0;try{const z=JSON.parse(mn.loadSaved()||"{}");if(z&&typeof z=="object"){const J=z.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):wu.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):wu.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:wu.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>mn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Fe("canvas",{id:"toki-view",tabindex:0}),c=Fe("canvas",{id:"toki-hud-canvas"}),h=Fe("div",{class:"toki-objective"}),f=Fe("div",{class:"toki-meters"}),p=Fe("div",{class:"toki-counters"}),g=Fe("div",{class:"toki-say",role:"status"}),y=Fe("div",{class:"toki-crosshair",hidden:!0}),v=Fe("div",{class:"toki-say-room"},[g]),d=Fe("div",{id:"toki-hud"},[h,f,p,v,y]),m=Fe("div",{class:"toki-safe"}),_=Fe("div",{class:"toki-stick",hidden:!0},[Fe("div",{class:"toki-knob"})]),M=Fe("div",{class:"toki-touch-buttons",hidden:!0}),w=Fe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Qe()}),E=Fe("div",{id:"toki-screen",hidden:!0}),x=Fe("div",{id:"toki-shell"},[u,c,d,_,M,w,E,m]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const S=new BC({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=uy,S.toneMapping=Jc,S.info.autoReset=!1;let L=1,b=0,N=!1;const U=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(aR[t.quality]/z),he=Math.min(window.devicePixelRatio||1,oR[t.quality],J)*L;Math.abs(he-S.getPixelRatio())>.01&&S.setPixelRatio(he)};U();const D=new AudioContext,P=D.createGain(),O=D.createAnalyser();O.fftSize=512,P.gain.value=t.volume,P.connect(O),O.connect(D.destination);const X=new Float32Array(O.fftSize);let B=0;const H=new Map,k=new Map;let V=0,q=null,ae=!1;const Ue=[],Q=()=>{const z=x.getBoundingClientRect(),J=e.clientWidth||1,he=e.clientHeight||1,Y=si=>{const _i=si.getBoundingClientRect();return _i.width<1||_i.height<1?null:Object.freeze({left:Math.floor(_i.left-z.left),top:Math.floor(_i.top-z.top),right:Math.ceil(_i.right-z.left),bottom:Math.ceil(_i.bottom-z.top)})},me=window.getComputedStyle(m),We=si=>Math.max(0,Math.round(parseFloat(si)||0)),Se=Object.freeze({top:We(me.paddingTop),right:We(me.paddingRight),bottom:We(me.paddingBottom),left:We(me.paddingLeft)}),ot=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),bt=Y(h),Nt=Y(f),Wt=Y(p),An=Y(v),Xn=Y(M),ji=Y(w);let Fi=Se.left,Xt=Se.top,Yn=J-Se.right,vi=he-Se.bottom;for(const si of[bt,ji,Wt,Nt,An])si&&(si.top+si.bottom<he?Xt=Math.max(Xt,si.bottom):vi=Math.min(vi,si.top));return Xn&&Xn.top<vi&&Xn.bottom>Xt&&((Xn.left-Fi)*(vi-Xt)>=(Yn-Fi)*(Xn.top-Xt)?Yn=Math.min(Yn,Xn.left):vi=Xn.top),Yn=Math.max(Fi,Yn),vi=Math.max(Xt,vi),Object.freeze({width:J,height:he,shape:ot==="upright"||ot==="short"?ot:"wide",touch:!w.hidden,inset:Se,objective:bt,meters:Nt,counters:Wt,say:An,actions:Xn,pause:ji,free:Object.freeze({left:Fi,top:Xt,right:Yn,bottom:vi})})},de={layout(){return q??(q=Q())},onLayout(z){typeof z=="function"&&Ue.length<8&&Ue.push(z)},objective(z){h.textContent!==z&&(q=null),h.textContent=Rn(z),h.hidden=!z},meter(z,J,he){let Y=H.get(z);if(he===null){Y==null||Y.row.remove(),H.delete(z),q=null;return}if(!Y){q=null;const me=Fe("div",{class:"toki-meter-fill"}),We=Fe("div",{class:"toki-meter"},[Fe("span",{text:Rn(J)}),Fe("div",{class:"toki-meter-track"},[me])]);f.append(We),Y={row:We,fill:me},H.set(z,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(z,J,he){let Y=k.get(z);if(he===null){Y==null||Y.row.remove(),k.delete(z),q=null;return}if(!Y){q=null;const me=Fe("strong"),We=Fe("div",{class:"toki-counter"},[Fe("span",{text:Rn(J)}),me]);p.append(We),Y={row:We,value:me},k.set(z,Y)}Y.value.textContent!==he&&((Y.value.textContent||"").length!==he.length&&(q=null),Y.value.textContent=Rn(he))},say(z,J=4){g.textContent=Rn(z),g.hidden=!z,q=null,window.clearTimeout(V),z&&(V=window.setTimeout(()=>{g.hidden=!0,q=null},J*1e3))},crosshair(z){y.hidden=!z},canvas:c},Ce=()=>{var z;de.objective("");for(const J of[...H.keys()])de.meter(J,"",null);for(const J of[...k.keys()])de.counter(J,"",null);de.say(""),de.crosshair(!1),(z=c.getContext("2d"))==null||z.clearRect(0,0,c.width,c.height)};let xe=a?"preview":"title",ve=!1,He={title:"",reason:"",results:[],newBest:!1};const st=(z,J)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,J):"",Ge={renderer:S,audio:{ctx:D,out:P},hud:de,owns:z=>sR.has(z)&&mn.owns(z),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(z,J){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(z))),he.height=Math.max(1,Math.min(4096,Math.floor(J))),he},end(z){if(xe!=="playing")return;xe="ended",ve=!!(z!=null&&z.won),Re.releaseAll(),ne();const J=Math.max(0,Math.floor(ue.snapshot().score||0)),he=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(me=>({label:st(me==null?void 0:me.label,24),value:st(me==null?void 0:me.value,24)})).filter(me=>me.label&&me.value),Y=J>r;Y&&(r=J,s()),He={title:st(z==null?void 0:z.title,40),reason:st(z==null?void 0:z.reason,160),results:he,newBest:Y},mn.gameOver(J,ve),ce("ended")},store:{get:z=>i[z],set(z,J){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);mn.setOwnedForPreview(z),d.hidden=!0;const J=new Em;J.background=new Ee(1645345),J.add(new qy(14673663,2105898,1.1));const he=new ap(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,J.add(he);const Y=new ap(10467327,1.2);Y.position.set(-4,2,-3),J.add(Y);const me=new nt(new jc(1.6,48),new wt({color:2369070,roughness:.9}));me.rotation.x=-Math.PI/2,me.receiveShadow=!0,J.add(me);const We=n.preview?n.preview(Ge,z):new Hn,Se=new is().setFromObject(We),ot=Se.getSize(new I),bt=Se.getCenter(new I),Nt=1.5/Math.max(ot.x,ot.y,ot.z,.001),Wt=new Hn;We.position.sub(bt),Wt.add(We),Wt.scale.setScalar(Nt),Wt.position.y=ot.y*Nt/2+.02,J.add(Wt);const An=new Qn(38,1,.1,50);An.position.set(2.1,1.5,2.6),An.lookAt(0,.7,0);const Xn=()=>{const Xt=e.clientWidth||1,Yn=e.clientHeight||1;S.setSize(Xt,Yn,!1),An.aspect=Xt/Yn,An.updateProjectionMatrix()};new ResizeObserver(Xn).observe(e),Xn();let ji=0;const Fi=Xt=>{l||(Wt.rotation.y=Xt*6e-4),S.info.reset(),S.render(J,An),ji+=1,mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ji,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Au,audioPeak:0,camera:[An.position.x,An.position.y,An.position.z],yaw:0,pitch:0,device:"keyboard"}),ji===3&&mn.ready(),window.requestAnimationFrame(Fi)};window.requestAnimationFrame(Fi);return}const pe=eR.filter(z=>typeof n.actions[z]=="string"),Re=new iR({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{xe==="playing"?Qe():xe==="paused"&&Le==="pause"&&De()},onTouch:()=>{et=!0,Te()},onStick:z=>{_.hidden=!z,z&&(_.style.left=`${z.x}px`,_.style.top=`${z.y}px`,_.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of pe){const J=Fe("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:Rn(n.actions[z])}),he=Y=>me=>{me.preventDefault(),Re.setTouchAction(z,Y)};J.addEventListener("pointerdown",he(!0));for(const Y of["pointerup","pointercancel","pointerleave"])J.addEventListener(Y,he(!1));M.append(J)}let K=!1;const se=()=>{var z;if(Re.device==="keyboard")try{const J=u.requestPointerLock();(z=J==null?void 0:J.catch)==null||z.call(J,()=>{})}catch{}},ne=()=>{document.pointerLockElement&&document.exitPointerLock(),K=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?K=!0:K&&xe==="playing"&&(K=!1,Qe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&xe==="playing"&&Qe()}),u.addEventListener("pointerdown",z=>{window.focus(),xe==="playing"&&z.pointerType==="mouse"&&se()});const ue=n.setup(Ge),ge={};for(const z of n.options||[])ge[z.id]=((we=z.choices[0])==null?void 0:we.id)??"";let $e=0,Pe=0;const Ze=()=>{Ce(),Re.releaseAll(),ue.start({...ge}),$e=0,Pe=0,B=0,xe="playing",ce(null),D.resume(),mn.gameplayStart(),se(),N=!1,b=0},Qe=()=>{xe==="playing"&&(xe="paused",Re.releaseAll(),ne(),D.suspend(),ce("pause"))},De=()=>{xe==="paused"&&(xe="playing",ce(null),D.resume(),se())},C=()=>{Ce(),xe="title",D.resume(),ce("title")};mn.onPause(()=>Qe()),mn.onContinue(()=>{xe!=="ended"||ve||!Yv||!ue.resume||(Re.releaseAll(),ue.resume(),xe="playing",ce(null),D.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||Le!=="title"&&Le!=="ended"&&Le!=="pause"||(z.preventDefault(),Le==="pause"?De():Ze())});const Ae=z=>{var J;z&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&z.focus({preventScroll:!0})};let Le=null,et=!1;function Te(){const z=et&&Le===null;M.hidden===z&&(q=null,ae=!0),M.hidden=!z,w.hidden=!z}let yt="title";const ke=(z,J,he,Y=!1)=>Fe("button",{id:z,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:J,onclick:he}),Je=(z,J,he,Y)=>Fe("div",{class:"toki-field"},[Fe("span",{class:"toki-label",text:z}),Fe("div",{class:"toki-segmented",role:"group","aria-label":z},J.map(me=>Fe("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===me.id),text:me.label,onclick:()=>{Y(me.id),ce(Le)}})))]),R=(z,J,he,Y,me,We)=>{const Se=Fe("input",{type:"range",min:J,max:he,step:Y,value:me,"aria-label":z,oninput:()=>{We(Number(Se.value)),s()}});return Fe("label",{class:"toki-field"},[Fe("span",{class:"toki-label",text:z}),Se])},T=(z,J,he)=>{const Y=Fe("input",{type:"checkbox","aria-label":z,oninput:()=>{he(Y.checked),s()}});return Y.checked=J,Fe("label",{class:"toki-field toki-toggle"},[Fe("span",{class:"toki-label",text:z}),Y])},W=()=>Ym.length>0&&mn.hasStore()?ke("toki-store","Store",()=>mn.openStore()):null;function ce(z){if(Le=z,Te(),E.hidden=z===null,E.dataset.screen=z??"",d.hidden=xe!=="playing"&&xe!=="paused",q=null,z===null){E.replaceChildren(),Ae(u);return}let J;if(z==="title")J=Fe("div",{class:"toki-panel toki-title"},[Fe("h1",{text:Rn(n.title)}),Fe("p",{class:"toki-tagline",text:Rn(n.tagline)}),Fe("p",{class:"toki-briefing",text:Rn(n.briefing)}),...(n.options||[]).map(he=>Je(Rn(he.label),he.choices.map(Y=>({id:Y.id,label:Rn(Y.label)})),()=>ge[he.id],Y=>{ge[he.id]=Y})),Fe("div",{class:"toki-row"},[ke("toki-play","Play",Ze,!0),W(),ke("toki-settings","Settings",()=>{yt="title",ce("settings")}),ke("toki-controls","Controls",()=>{yt="title",ce("controls")})])]);else if(z==="pause")J=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Paused"}),Fe("div",{class:"toki-column"},[ke("toki-resume","Resume",De,!0),W(),ke("toki-settings","Settings",()=>{yt="pause",ce("settings")}),ke("toki-controls","Controls",()=>{yt="pause",ce("controls")}),ke("toki-restart","Restart",Ze),ke("toki-title","Quit to title",C)])]);else if(z==="ended"){const he=Math.max(0,Math.floor(ue.snapshot().score||0)),Y=me=>me.toLocaleString("en-US");J=Fe("div",{class:`toki-panel toki-ended ${ve?"toki-won":"toki-lost"}`},[Fe("p",{class:"toki-tagline",text:ve?"Run complete":"Run over"}),Fe("h2",{text:Rn(He.title)||(ve?"You made it":"Not this time")}),He.reason?Fe("p",{class:"toki-briefing",text:Rn(He.reason)}):null,Fe("div",{class:"toki-scoreline"},[Fe("div",{class:"toki-score"},[Fe("span",{class:"toki-label",text:"Score"}),Fe("strong",{text:Y(he)})]),Fe("div",{class:"toki-score toki-best"},[Fe("span",{class:"toki-label",text:He.newBest?"New best":"Best"}),Fe("strong",{text:Y(Math.max(r,he))})])]),He.results.length?Fe("dl",{class:"toki-results"},He.results.flatMap(me=>[Fe("dt",{text:Rn(me.label)}),Fe("dd",{text:Rn(me.value)})])):null,Fe("div",{class:"toki-row"},[ke("toki-again","Play again",Ze,!0),!ve&&Yv&&ue.resume&&mn.hasContinue()?ke("toki-continue","Continue",()=>mn.offerContinue()):null,W(),ke("toki-title","Title",C)])])}else if(z==="settings")J=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,he=>{t.volume=he,P.gain.value=he}),R("Look sensitivity",.2,3,.1,t.sensitivity,he=>{t.sensitivity=he}),T("Invert look up and down",t.invertY,he=>{t.invertY=he}),Je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,he=>{t.quality=he,S.shadowMap.enabled=he!=="low",L=1,N=!1,b=0,U(),s()}),T("Reduce motion",t.reducedMotion,he=>{t.reducedMotion=he}),Fe("div",{class:"toki-row"},[ke("toki-back","Back",()=>ce(yt),!0)])]);else{const he=[["Move",Vv[0][1],"Left stick"],["Look",Vv[1][1],"Right stick"],...pe.map(Y=>[n.actions[Y],Wv[Y].keyboard,Wv[Y].controller]),["Pause","Esc or P","Start"]];J=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Controls"}),Fe("table",{class:"toki-table"},[Fe("thead",{},[Fe("tr",{},[Fe("th",{text:""}),Fe("th",{text:"Keyboard and mouse"}),Fe("th",{text:"Controller"})])]),Fe("tbody",{},he.map(([Y,me,We])=>Fe("tr",{},[Fe("th",{text:Y}),Fe("td",{text:me}),Fe("td",{text:We})])))]),Fe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Fe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Fe("div",{class:"toki-row"},[ke("toki-back","Back",()=>ce(yt),!0)])])}E.replaceChildren(J),E.scrollTop=0,Ae(J.querySelector(".toki-primary"))}const oe=()=>{var he;const z=e.clientWidth||1,J=e.clientHeight||1;U(),S.setSize(z,J,!1),ue.camera.aspect=z/J,ue.camera.updateProjectionMatrix(),c.width=z,c.height=J,q=null,ae=!0,(he=ue.resize)==null||he.call(ue,z,J)};new ResizeObserver(oe).observe(e),oe();const ye=new I,fe=new I;let te=Au;const re=()=>{const z=ue.scene,J={...Au,environment:z.environment!==null,fog:z.fog!==null,post:typeof ue.render=="function"};return z.traverseVisible(he=>{if(he instanceof nh){J.lights+=1,he.castShadow&&(J.shadowLights+=1);return}if(!(he instanceof nt))return;J.meshes+=1,he.castShadow&&(J.casters+=1);const Y=Array.isArray(he.material)?he.material[0]:he.material;Y&&(Y instanceof wt?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),(J.environment||Y.envMap)&&(J.reflecting+=1)):Y instanceof OE||Y instanceof FE||Y instanceof Qg?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),!(Y instanceof Qg)&&Y.envMap&&(J.reflecting+=1)):Y instanceof Oo?J.unlit+=1:J.custom+=1)}),J},Me=[];let F=performance.now(),ie=0,ee=0;const be=z=>{var bt;const J=(z-F)/1e3;F=z;const he=Math.min(Math.max(J,0),1/20);if(ee+=1,ae){ae=!1;const Nt=de.layout();for(const Wt of Ue)Wt(Nt)}xe==="playing"?(Re.beginFrame(he),ue.update(he,Re),$e+=1,Pe+=he):(xe==="title"||xe==="ended")&&((bt=ue.idle)==null||bt.call(ue,he)),S.info.reset(),ue.render?ue.render(S):S.render(ue.scene,ue.camera);const Y=J>.25;xe!=="paused"&&!Y&&(Me.push(J),Me.length>90&&Me.shift());const me=Me.reduce((Nt,Wt)=>Nt+Wt,0)/Math.max(1,Me.length),We=me>0?1/me:0;if(ee%6===0&&D.state==="running"){O.getFloatTimeDomainData(X);let Nt=0;for(let Wt=0;Wt<X.length;Wt+=1)Nt+=X[Wt]*X[Wt];B=Math.max(B,Math.sqrt(Nt/X.length))}if(Y)ie=0;else if(xe!=="paused"&&Me.length>=45&&!N){if(b>0)We<b*1.1&&(N=!0,L=1,U(),Me.length=0),b=0,ie=0;else if(ie=We<50?ie+J:0,ie>1.5&&L>.5){const Nt=L===1;Nt&&(b=We),L=Math.max(.5,L*(Nt?.7:.85)),U(),ie=0,Me.length=0}}(ee===2||ee%60===0)&&(te=re());const Se=ue.snapshot();ue.camera.getWorldPosition(fe),ue.camera.getWorldDirection(ye);const ot={phase:xe,score:Math.max(0,Math.floor(Se.score||0)),progress:Math.min(1,Math.max(0,Se.progress||0)),health:Math.min(1,Math.max(0,Se.health??1)),stats:Se.stats||{},tick:$e,runSeconds:Pe,fps:We,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:te,audioPeak:B,camera:[fe.x,fe.y,fe.z],yaw:Math.atan2(ye.x,ye.z),pitch:Math.asin(Math.max(-1,Math.min(1,ye.y))),device:Re.device};mn.report(ot),ee===2&&mn.ready(),window.requestAnimationFrame(be)};ce("title"),window.requestAnimationFrame(be)}function uR(){const n=Aa.useRef(null),e=Aa.useRef(!1);return Aa.useEffect(()=>{e.current||!n.current||(e.current=!0,lR(j3,n.current))},[]),r_.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}ly(document.getElementById("root")).render(r_.jsx(uR,{}));
