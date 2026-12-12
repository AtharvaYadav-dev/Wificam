(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function rg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var of={exports:{}},ra={},af={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rm;function T_(){if(Rm)return _t;Rm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function x(z){return z===null||typeof z!="object"?null:(z=v&&z[v]||z["@@iterator"],typeof z=="function"?z:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function y(z,se,Oe){this.props=z,this.context=se,this.refs=E,this.updater=Oe||S}y.prototype.isReactComponent={},y.prototype.setState=function(z,se){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,se,"setState")},y.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function _(){}_.prototype=y.prototype;function b(z,se,Oe){this.props=z,this.context=se,this.refs=E,this.updater=Oe||S}var P=b.prototype=new _;P.constructor=b,M(P,y.prototype),P.isPureReactComponent=!0;var T=Array.isArray,H=Object.prototype.hasOwnProperty,N={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function k(z,se,Oe){var J,me={},Se=null,$=null;if(se!=null)for(J in se.ref!==void 0&&($=se.ref),se.key!==void 0&&(Se=""+se.key),se)H.call(se,J)&&!U.hasOwnProperty(J)&&(me[J]=se[J]);var ve=arguments.length-2;if(ve===1)me.children=Oe;else if(1<ve){for(var Me=Array(ve),ze=0;ze<ve;ze++)Me[ze]=arguments[ze+2];me.children=Me}if(z&&z.defaultProps)for(J in ve=z.defaultProps,ve)me[J]===void 0&&(me[J]=ve[J]);return{$$typeof:s,type:z,key:Se,ref:$,props:me,_owner:N.current}}function R(z,se){return{$$typeof:s,type:z.type,key:se,ref:z.ref,props:z.props,_owner:z._owner}}function C(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function B(z){var se={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Oe){return se[Oe]})}var Z=/\/+/g;function Y(z,se){return typeof z=="object"&&z!==null&&z.key!=null?B(""+z.key):se.toString(36)}function re(z,se,Oe,J,me){var Se=typeof z;(Se==="undefined"||Se==="boolean")&&(z=null);var $=!1;if(z===null)$=!0;else switch(Se){case"string":case"number":$=!0;break;case"object":switch(z.$$typeof){case s:case e:$=!0}}if($)return $=z,me=me($),z=J===""?"."+Y($,0):J,T(me)?(Oe="",z!=null&&(Oe=z.replace(Z,"$&/")+"/"),re(me,se,Oe,"",function(ze){return ze})):me!=null&&(C(me)&&(me=R(me,Oe+(!me.key||$&&$.key===me.key?"":(""+me.key).replace(Z,"$&/")+"/")+z)),se.push(me)),1;if($=0,J=J===""?".":J+":",T(z))for(var ve=0;ve<z.length;ve++){Se=z[ve];var Me=J+Y(Se,ve);$+=re(Se,se,Oe,Me,me)}else if(Me=x(z),typeof Me=="function")for(z=Me.call(z),ve=0;!(Se=z.next()).done;)Se=Se.value,Me=J+Y(Se,ve++),$+=re(Se,se,Oe,Me,me);else if(Se==="object")throw se=String(z),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.");return $}function ue(z,se,Oe){if(z==null)return z;var J=[],me=0;return re(z,J,"","",function(Se){return se.call(Oe,Se,me++)}),J}function ee(z){if(z._status===-1){var se=z._result;se=se(),se.then(function(Oe){(z._status===0||z._status===-1)&&(z._status=1,z._result=Oe)},function(Oe){(z._status===0||z._status===-1)&&(z._status=2,z._result=Oe)}),z._status===-1&&(z._status=0,z._result=se)}if(z._status===1)return z._result.default;throw z._result}var he={current:null},G={transition:null},de={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:G,ReactCurrentOwner:N};function fe(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:ue,forEach:function(z,se,Oe){ue(z,function(){se.apply(this,arguments)},Oe)},count:function(z){var se=0;return ue(z,function(){se++}),se},toArray:function(z){return ue(z,function(se){return se})||[]},only:function(z){if(!C(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},_t.Component=y,_t.Fragment=t,_t.Profiler=o,_t.PureComponent=b,_t.StrictMode=r,_t.Suspense=h,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,_t.act=fe,_t.cloneElement=function(z,se,Oe){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var J=M({},z.props),me=z.key,Se=z.ref,$=z._owner;if(se!=null){if(se.ref!==void 0&&(Se=se.ref,$=N.current),se.key!==void 0&&(me=""+se.key),z.type&&z.type.defaultProps)var ve=z.type.defaultProps;for(Me in se)H.call(se,Me)&&!U.hasOwnProperty(Me)&&(J[Me]=se[Me]===void 0&&ve!==void 0?ve[Me]:se[Me])}var Me=arguments.length-2;if(Me===1)J.children=Oe;else if(1<Me){ve=Array(Me);for(var ze=0;ze<Me;ze++)ve[ze]=arguments[ze+2];J.children=ve}return{$$typeof:s,type:z.type,key:me,ref:Se,props:J,_owner:$}},_t.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},_t.createElement=k,_t.createFactory=function(z){var se=k.bind(null,z);return se.type=z,se},_t.createRef=function(){return{current:null}},_t.forwardRef=function(z){return{$$typeof:f,render:z}},_t.isValidElement=C,_t.lazy=function(z){return{$$typeof:m,_payload:{_status:-1,_result:z},_init:ee}},_t.memo=function(z,se){return{$$typeof:p,type:z,compare:se===void 0?null:se}},_t.startTransition=function(z){var se=G.transition;G.transition={};try{z()}finally{G.transition=se}},_t.unstable_act=fe,_t.useCallback=function(z,se){return he.current.useCallback(z,se)},_t.useContext=function(z){return he.current.useContext(z)},_t.useDebugValue=function(){},_t.useDeferredValue=function(z){return he.current.useDeferredValue(z)},_t.useEffect=function(z,se){return he.current.useEffect(z,se)},_t.useId=function(){return he.current.useId()},_t.useImperativeHandle=function(z,se,Oe){return he.current.useImperativeHandle(z,se,Oe)},_t.useInsertionEffect=function(z,se){return he.current.useInsertionEffect(z,se)},_t.useLayoutEffect=function(z,se){return he.current.useLayoutEffect(z,se)},_t.useMemo=function(z,se){return he.current.useMemo(z,se)},_t.useReducer=function(z,se,Oe){return he.current.useReducer(z,se,Oe)},_t.useRef=function(z){return he.current.useRef(z)},_t.useState=function(z){return he.current.useState(z)},_t.useSyncExternalStore=function(z,se,Oe){return he.current.useSyncExternalStore(z,se,Oe)},_t.useTransition=function(){return he.current.useTransition()},_t.version="18.3.1",_t}var Pm;function Hd(){return Pm||(Pm=1,af.exports=T_()),af.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lm;function A_(){if(Lm)return ra;Lm=1;var s=Hd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,h,p){var m,v={},x=null,S=null;p!==void 0&&(x=""+p),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(S=h.ref);for(m in h)r.call(h,m)&&!l.hasOwnProperty(m)&&(v[m]=h[m]);if(f&&f.defaultProps)for(m in h=f.defaultProps,h)v[m]===void 0&&(v[m]=h[m]);return{$$typeof:e,type:f,key:x,ref:S,props:v,_owner:o.current}}return ra.Fragment=t,ra.jsx=u,ra.jsxs=u,ra}var Dm;function C_(){return Dm||(Dm=1,of.exports=A_()),of.exports}var ne=C_(),ut=Hd();const b_=rg(ut);var Pl={},lf={exports:{}},Hn={},cf={exports:{}},uf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nm;function R_(){return Nm||(Nm=1,(function(s){function e(G,de){var fe=G.length;G.push(de);e:for(;0<fe;){var z=fe-1>>>1,se=G[z];if(0<o(se,de))G[z]=de,G[fe]=se,fe=z;else break e}}function t(G){return G.length===0?null:G[0]}function r(G){if(G.length===0)return null;var de=G[0],fe=G.pop();if(fe!==de){G[0]=fe;e:for(var z=0,se=G.length,Oe=se>>>1;z<Oe;){var J=2*(z+1)-1,me=G[J],Se=J+1,$=G[Se];if(0>o(me,fe))Se<se&&0>o($,me)?(G[z]=$,G[Se]=fe,z=Se):(G[z]=me,G[J]=fe,z=J);else if(Se<se&&0>o($,fe))G[z]=$,G[Se]=fe,z=Se;else break e}}return de}function o(G,de){var fe=G.sortIndex-de.sortIndex;return fe!==0?fe:G.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var h=[],p=[],m=1,v=null,x=3,S=!1,M=!1,E=!1,y=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(G){for(var de=t(p);de!==null;){if(de.callback===null)r(p);else if(de.startTime<=G)r(p),de.sortIndex=de.expirationTime,e(h,de);else break;de=t(p)}}function T(G){if(E=!1,P(G),!M)if(t(h)!==null)M=!0,ee(H);else{var de=t(p);de!==null&&he(T,de.startTime-G)}}function H(G,de){M=!1,E&&(E=!1,_(k),k=-1),S=!0;var fe=x;try{for(P(de),v=t(h);v!==null&&(!(v.expirationTime>de)||G&&!B());){var z=v.callback;if(typeof z=="function"){v.callback=null,x=v.priorityLevel;var se=z(v.expirationTime<=de);de=s.unstable_now(),typeof se=="function"?v.callback=se:v===t(h)&&r(h),P(de)}else r(h);v=t(h)}if(v!==null)var Oe=!0;else{var J=t(p);J!==null&&he(T,J.startTime-de),Oe=!1}return Oe}finally{v=null,x=fe,S=!1}}var N=!1,U=null,k=-1,R=5,C=-1;function B(){return!(s.unstable_now()-C<R)}function Z(){if(U!==null){var G=s.unstable_now();C=G;var de=!0;try{de=U(!0,G)}finally{de?Y():(N=!1,U=null)}}else N=!1}var Y;if(typeof b=="function")Y=function(){b(Z)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,ue=re.port2;re.port1.onmessage=Z,Y=function(){ue.postMessage(null)}}else Y=function(){y(Z,0)};function ee(G){U=G,N||(N=!0,Y())}function he(G,de){k=y(function(){G(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(G){G.callback=null},s.unstable_continueExecution=function(){M||S||(M=!0,ee(H))},s.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<G?Math.floor(1e3/G):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(G){switch(x){case 1:case 2:case 3:var de=3;break;default:de=x}var fe=x;x=de;try{return G()}finally{x=fe}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(G,de){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var fe=x;x=G;try{return de()}finally{x=fe}},s.unstable_scheduleCallback=function(G,de,fe){var z=s.unstable_now();switch(typeof fe=="object"&&fe!==null?(fe=fe.delay,fe=typeof fe=="number"&&0<fe?z+fe:z):fe=z,G){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=fe+se,G={id:m++,callback:de,priorityLevel:G,startTime:fe,expirationTime:se,sortIndex:-1},fe>z?(G.sortIndex=fe,e(p,G),t(h)===null&&G===t(p)&&(E?(_(k),k=-1):E=!0,he(T,fe-z))):(G.sortIndex=se,e(h,G),M||S||(M=!0,ee(H))),G},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(G){var de=x;return function(){var fe=x;x=de;try{return G.apply(this,arguments)}finally{x=fe}}}})(uf)),uf}var Im;function P_(){return Im||(Im=1,cf.exports=R_()),cf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um;function L_(){if(Um)return Hn;Um=1;var s=Hd(),e=P_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function x(n){return h.call(v,n)?!0:h.call(m,n)?!1:p.test(n)?v[n]=!0:(m[n]=!0,!1)}function S(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||S(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(n,i,a,c,d,g,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=w}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new E(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function b(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,b);y[i]=new E(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,b);y[i]=new E(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,b);y[i]=new E(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,a,c){var d=y.hasOwnProperty(i)?y[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,d,c)&&(a=null),c||d===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,c=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var T=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),N=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),B=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),G=Symbol.iterator;function de(n){return n===null||typeof n!="object"?null:(n=G&&n[G]||n["@@iterator"],typeof n=="function"?n:null)}var fe=Object.assign,z;function se(n){if(z===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var Oe=!1;function J(n,i){if(!n||Oe)return"";Oe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ae){var c=ae}Reflect.construct(n,[],i)}else{try{i.call()}catch(ae){c=ae}n.call(i.prototype)}else{try{throw Error()}catch(ae){c=ae}n()}}catch(ae){if(ae&&c&&typeof ae.stack=="string"){for(var d=ae.stack.split(`
`),g=c.stack.split(`
`),w=d.length-1,F=g.length-1;1<=w&&0<=F&&d[w]!==g[F];)F--;for(;1<=w&&0<=F;w--,F--)if(d[w]!==g[F]){if(w!==1||F!==1)do if(w--,F--,0>F||d[w]!==g[F]){var V=`
`+d[w].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=w&&0<=F);break}}}finally{Oe=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?se(n):""}function me(n){switch(n.tag){case 5:return se(n.type);case 16:return se("Lazy");case 13:return se("Suspense");case 19:return se("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function Se(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case U:return"Fragment";case N:return"Portal";case R:return"Profiler";case k:return"StrictMode";case Y:return"Suspense";case re:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case Z:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ue:return i=n.displayName||null,i!==null?i:Se(n.type)||"Memo";case ee:i=n._payload,n=n._init;try{return Se(n(i))}catch{}}return null}function $(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ve(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Me(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ze(n){var i=Me(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,g=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(w){c=""+w,g.call(this,w)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(w){c=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Ve(n){n._valueTracker||(n._valueTracker=ze(n))}function tt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Me(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function xt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function j(n,i){var a=i.checked;return fe({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Pt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=ve(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ft(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function be(n,i){ft(n,i);var a=ve(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ie(n,i.type,a):i.hasOwnProperty("defaultValue")&&Ie(n,i.type,ve(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function pe(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Ie(n,i,a){(i!=="number"||xt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ee=Array.isArray;function D(n,i,a,c){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&c&&(n[a].defaultSelected=!0)}else{for(a=""+ve(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return fe({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function X(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ee(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:ve(a)}}function _e(n,i){var a=ve(i.value),c=ve(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function ye(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function xe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function We(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?xe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ne,Ge=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ne=Ne||document.createElement("div"),Ne.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ne.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function dt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Ce={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Be=["Webkit","ms","Moz","O"];Object.keys(Ce).forEach(function(n){Be.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ce[i]=Ce[n]})});function Ke(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ce.hasOwnProperty(n)&&Ce[n]?(""+i).trim():i+"px"}function rt(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=Ke(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,d):n[a]=d}}var Xe=fe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pt(n,i){if(i){if(Xe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function st(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mt=null;function O(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ie=null,oe=null,ge=null;function Ue(n){if(n=Go(n)){if(typeof ie!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Xa(i),ie(n.stateNode,n.type,i))}}function Fe(n){oe?ge?ge.push(n):ge=[n]:oe=n}function lt(){if(oe){var n=oe,i=ge;if(ge=oe=null,Ue(n),i)for(n=0;n<i.length;n++)Ue(i[n])}}function zt(n,i){return n(i)}function en(){}var Et=!1;function In(n,i,a){if(Et)return n(i,a);Et=!0;try{return zt(n,i,a)}finally{Et=!1,(oe!==null||ge!==null)&&(en(),lt())}}function bn(n,i){var a=n.stateNode;if(a===null)return null;var c=Xa(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Ts=!1;if(f)try{var dr={};Object.defineProperty(dr,"passive",{get:function(){Ts=!0}}),window.addEventListener("test",dr,dr),window.removeEventListener("test",dr,dr)}catch{Ts=!1}function Gi(n,i,a,c,d,g,w,F,V){var ae=Array.prototype.slice.call(arguments,3);try{i.apply(a,ae)}catch(Te){this.onError(Te)}}var Wi=!1,Yr=null,qr=!1,hr=null,Ta={onError:function(n){Wi=!0,Yr=n}};function As(n,i,a,c,d,g,w,F,V){Wi=!1,Yr=null,Gi.apply(Ta,arguments)}function Aa(n,i,a,c,d,g,w,F,V){if(As.apply(this,arguments),Wi){if(Wi){var ae=Yr;Wi=!1,Yr=null}else throw Error(t(198));qr||(qr=!0,hr=ae)}}function Pi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ca(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ba(n){if(Pi(n)!==n)throw Error(t(188))}function Cc(n){var i=n.alternate;if(!i){if(i=Pi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var d=a.return;if(d===null)break;var g=d.alternate;if(g===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===g.child){for(g=d.child;g;){if(g===a)return ba(d),n;if(g===c)return ba(d),i;g=g.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=g;else{for(var w=!1,F=d.child;F;){if(F===a){w=!0,a=d,c=g;break}if(F===c){w=!0,c=d,a=g;break}F=F.sibling}if(!w){for(F=g.child;F;){if(F===a){w=!0,a=g,c=d;break}if(F===c){w=!0,c=g,a=d;break}F=F.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function L(n){return n=Cc(n),n!==null?q(n):null}function q(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=q(n);if(i!==null)return i;n=n.sibling}return null}var le=e.unstable_scheduleCallback,ce=e.unstable_cancelCallback,K=e.unstable_shouldYield,Le=e.unstable_requestPaint,Re=e.unstable_now,Ze=e.unstable_getCurrentPriorityLevel,qe=e.unstable_ImmediatePriority,ot=e.unstable_UserBlockingPriority,ct=e.unstable_NormalPriority,Je=e.unstable_LowPriority,St=e.unstable_IdlePriority,bt=null,yt=null;function yn(n){if(yt&&typeof yt.onCommitFiberRoot=="function")try{yt.onCommitFiberRoot(bt,n,void 0,(n.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:At,et=Math.log,pi=Math.LN2;function At(n){return n>>>=0,n===0?32:31-(et(n)/pi|0)|0}var Sn=64,mi=4194304;function tn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Li(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,d=n.suspendedLanes,g=n.pingedLanes,w=a&268435455;if(w!==0){var F=w&~d;F!==0?c=tn(F):(g&=w,g!==0&&(c=tn(g)))}else w=a&~d,w!==0?c=tn(w):g!==0&&(c=tn(g));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,g=i&-i,d>=g||d===16&&(g&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ht(i),d=1<<a,c|=n[a],i&=~d;return c}function Ut(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ti(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,g=n.pendingLanes;0<g;){var w=31-ht(g),F=1<<w,V=d[w];V===-1?((F&a)===0||(F&c)!==0)&&(d[w]=Ut(F,i)):V<=i&&(n.expiredLanes|=F),g&=~F}}function Xi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Rn(){var n=Sn;return Sn<<=1,(Sn&4194240)===0&&(Sn=64),n}function ni(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Un(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ht(i),n[i]=a}function Ra(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-ht(a),g=1<<d;i[d]=0,c[d]=-1,n[d]=-1,a&=~g}}function bc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ht(a),d=1<<c;d&i|n[c]&i&&(n[c]|=i),a&=~d}}var Lt=0;function ah(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var lh,Rc,ch,uh,fh,Pc=!1,Pa=[],pr=null,mr=null,gr=null,Co=new Map,bo=new Map,vr=[],Yg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function dh(n,i){switch(n){case"focusin":case"focusout":pr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":Co.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":bo.delete(i.pointerId)}}function Ro(n,i,a,c,d,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:g,targetContainers:[d]},i!==null&&(i=Go(i),i!==null&&Rc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function qg(n,i,a,c,d){switch(i){case"focusin":return pr=Ro(pr,n,i,a,c,d),!0;case"dragenter":return mr=Ro(mr,n,i,a,c,d),!0;case"mouseover":return gr=Ro(gr,n,i,a,c,d),!0;case"pointerover":var g=d.pointerId;return Co.set(g,Ro(Co.get(g)||null,n,i,a,c,d)),!0;case"gotpointercapture":return g=d.pointerId,bo.set(g,Ro(bo.get(g)||null,n,i,a,c,d)),!0}return!1}function hh(n){var i=$r(n.target);if(i!==null){var a=Pi(i);if(a!==null){if(i=a.tag,i===13){if(i=Ca(a),i!==null){n.blockedOn=i,fh(n.priority,function(){ch(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function La(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Dc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Mt=c,a.target.dispatchEvent(c),Mt=null}else return i=Go(a),i!==null&&Rc(i),n.blockedOn=a,!1;i.shift()}return!0}function ph(n,i,a){La(n)&&a.delete(i)}function $g(){Pc=!1,pr!==null&&La(pr)&&(pr=null),mr!==null&&La(mr)&&(mr=null),gr!==null&&La(gr)&&(gr=null),Co.forEach(ph),bo.forEach(ph)}function Po(n,i){n.blockedOn===i&&(n.blockedOn=null,Pc||(Pc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,$g)))}function Lo(n){function i(d){return Po(d,n)}if(0<Pa.length){Po(Pa[0],n);for(var a=1;a<Pa.length;a++){var c=Pa[a];c.blockedOn===n&&(c.blockedOn=null)}}for(pr!==null&&Po(pr,n),mr!==null&&Po(mr,n),gr!==null&&Po(gr,n),Co.forEach(i),bo.forEach(i),a=0;a<vr.length;a++)c=vr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<vr.length&&(a=vr[0],a.blockedOn===null);)hh(a),a.blockedOn===null&&vr.shift()}var Cs=T.ReactCurrentBatchConfig,Da=!0;function Kg(n,i,a,c){var d=Lt,g=Cs.transition;Cs.transition=null;try{Lt=1,Lc(n,i,a,c)}finally{Lt=d,Cs.transition=g}}function Zg(n,i,a,c){var d=Lt,g=Cs.transition;Cs.transition=null;try{Lt=4,Lc(n,i,a,c)}finally{Lt=d,Cs.transition=g}}function Lc(n,i,a,c){if(Da){var d=Dc(n,i,a,c);if(d===null)$c(n,i,c,Na,a),dh(n,c);else if(qg(d,n,i,a,c))c.stopPropagation();else if(dh(n,c),i&4&&-1<Yg.indexOf(n)){for(;d!==null;){var g=Go(d);if(g!==null&&lh(g),g=Dc(n,i,a,c),g===null&&$c(n,i,c,Na,a),g===d)break;d=g}d!==null&&c.stopPropagation()}else $c(n,i,c,null,a)}}var Na=null;function Dc(n,i,a,c){if(Na=null,n=O(c),n=$r(n),n!==null)if(i=Pi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ca(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Na=n,null}function mh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ze()){case qe:return 1;case ot:return 4;case ct:case Je:return 16;case St:return 536870912;default:return 16}default:return 16}}var _r=null,Nc=null,Ia=null;function gh(){if(Ia)return Ia;var n,i=Nc,a=i.length,c,d="value"in _r?_r.value:_r.textContent,g=d.length;for(n=0;n<a&&i[n]===d[n];n++);var w=a-n;for(c=1;c<=w&&i[a-c]===d[g-c];c++);return Ia=d.slice(n,1<c?1-c:void 0)}function Ua(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Oa(){return!0}function vh(){return!1}function qn(n){function i(a,c,d,g,w){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=g,this.target=w,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(g):g[F]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?Oa:vh,this.isPropagationStopped=vh,this}return fe(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Oa)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Oa)},persist:function(){},isPersistent:Oa}),i}var bs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ic=qn(bs),Do=fe({},bs,{view:0,detail:0}),Jg=qn(Do),Uc,Oc,No,Fa=fe({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==No&&(No&&n.type==="mousemove"?(Uc=n.screenX-No.screenX,Oc=n.screenY-No.screenY):Oc=Uc=0,No=n),Uc)},movementY:function(n){return"movementY"in n?n.movementY:Oc}}),_h=qn(Fa),Qg=fe({},Fa,{dataTransfer:0}),ev=qn(Qg),tv=fe({},Do,{relatedTarget:0}),Fc=qn(tv),nv=fe({},bs,{animationName:0,elapsedTime:0,pseudoElement:0}),iv=qn(nv),rv=fe({},bs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),sv=qn(rv),ov=fe({},bs,{data:0}),xh=qn(ov),av={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=cv[n])?!!i[n]:!1}function zc(){return uv}var fv=fe({},Do,{key:function(n){if(n.key){var i=av[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ua(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?lv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zc,charCode:function(n){return n.type==="keypress"?Ua(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ua(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),dv=qn(fv),hv=fe({},Fa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yh=qn(hv),pv=fe({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zc}),mv=qn(pv),gv=fe({},bs,{propertyName:0,elapsedTime:0,pseudoElement:0}),vv=qn(gv),_v=fe({},Fa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),xv=qn(_v),yv=[9,13,27,32],kc=f&&"CompositionEvent"in window,Io=null;f&&"documentMode"in document&&(Io=document.documentMode);var Sv=f&&"TextEvent"in window&&!Io,Sh=f&&(!kc||Io&&8<Io&&11>=Io),Mh=" ",Eh=!1;function wh(n,i){switch(n){case"keyup":return yv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Th(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Rs=!1;function Mv(n,i){switch(n){case"compositionend":return Th(i);case"keypress":return i.which!==32?null:(Eh=!0,Mh);case"textInput":return n=i.data,n===Mh&&Eh?null:n;default:return null}}function Ev(n,i){if(Rs)return n==="compositionend"||!kc&&wh(n,i)?(n=gh(),Ia=Nc=_r=null,Rs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Sh&&i.locale!=="ko"?null:i.data;default:return null}}var wv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ah(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!wv[n.type]:i==="textarea"}function Ch(n,i,a,c){Fe(c),i=Va(i,"onChange"),0<i.length&&(a=new Ic("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Uo=null,Oo=null;function Tv(n){Xh(n,0)}function za(n){var i=Is(n);if(tt(i))return n}function Av(n,i){if(n==="change")return i}var bh=!1;if(f){var Bc;if(f){var Hc="oninput"in document;if(!Hc){var Rh=document.createElement("div");Rh.setAttribute("oninput","return;"),Hc=typeof Rh.oninput=="function"}Bc=Hc}else Bc=!1;bh=Bc&&(!document.documentMode||9<document.documentMode)}function Ph(){Uo&&(Uo.detachEvent("onpropertychange",Lh),Oo=Uo=null)}function Lh(n){if(n.propertyName==="value"&&za(Oo)){var i=[];Ch(i,Oo,n,O(n)),In(Tv,i)}}function Cv(n,i,a){n==="focusin"?(Ph(),Uo=i,Oo=a,Uo.attachEvent("onpropertychange",Lh)):n==="focusout"&&Ph()}function bv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return za(Oo)}function Rv(n,i){if(n==="click")return za(i)}function Pv(n,i){if(n==="input"||n==="change")return za(i)}function Lv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var gi=typeof Object.is=="function"?Object.is:Lv;function Fo(n,i){if(gi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!h.call(i,d)||!gi(n[d],i[d]))return!1}return!0}function Dh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Nh(n,i){var a=Dh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Dh(a)}}function Ih(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Ih(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Uh(){for(var n=window,i=xt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=xt(n.document)}return i}function Vc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Dv(n){var i=Uh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Ih(a.ownerDocument.documentElement,a)){if(c!==null&&Vc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,g=Math.min(c.start,d);c=c.end===void 0?g:Math.min(c.end,d),!n.extend&&g>c&&(d=c,c=g,g=d),d=Nh(a,g);var w=Nh(a,c);d&&w&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),g>c?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Nv=f&&"documentMode"in document&&11>=document.documentMode,Ps=null,Gc=null,zo=null,Wc=!1;function Oh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Wc||Ps==null||Ps!==xt(c)||(c=Ps,"selectionStart"in c&&Vc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),zo&&Fo(zo,c)||(zo=c,c=Va(Gc,"onSelect"),0<c.length&&(i=new Ic("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Ps)))}function ka(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ls={animationend:ka("Animation","AnimationEnd"),animationiteration:ka("Animation","AnimationIteration"),animationstart:ka("Animation","AnimationStart"),transitionend:ka("Transition","TransitionEnd")},Xc={},Fh={};f&&(Fh=document.createElement("div").style,"AnimationEvent"in window||(delete Ls.animationend.animation,delete Ls.animationiteration.animation,delete Ls.animationstart.animation),"TransitionEvent"in window||delete Ls.transitionend.transition);function Ba(n){if(Xc[n])return Xc[n];if(!Ls[n])return n;var i=Ls[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Fh)return Xc[n]=i[a];return n}var zh=Ba("animationend"),kh=Ba("animationiteration"),Bh=Ba("animationstart"),Hh=Ba("transitionend"),Vh=new Map,Gh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function xr(n,i){Vh.set(n,i),l(i,[n])}for(var jc=0;jc<Gh.length;jc++){var Yc=Gh[jc],Iv=Yc.toLowerCase(),Uv=Yc[0].toUpperCase()+Yc.slice(1);xr(Iv,"on"+Uv)}xr(zh,"onAnimationEnd"),xr(kh,"onAnimationIteration"),xr(Bh,"onAnimationStart"),xr("dblclick","onDoubleClick"),xr("focusin","onFocus"),xr("focusout","onBlur"),xr(Hh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ov=new Set("cancel close invalid load scroll toggle".split(" ").concat(ko));function Wh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Aa(c,i,void 0,n),n.currentTarget=null}function Xh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],d=c.event;c=c.listeners;e:{var g=void 0;if(i)for(var w=c.length-1;0<=w;w--){var F=c[w],V=F.instance,ae=F.currentTarget;if(F=F.listener,V!==g&&d.isPropagationStopped())break e;Wh(d,F,ae),g=V}else for(w=0;w<c.length;w++){if(F=c[w],V=F.instance,ae=F.currentTarget,F=F.listener,V!==g&&d.isPropagationStopped())break e;Wh(d,F,ae),g=V}}}if(qr)throw n=hr,qr=!1,hr=null,n}function kt(n,i){var a=i[tu];a===void 0&&(a=i[tu]=new Set);var c=n+"__bubble";a.has(c)||(jh(i,n,2,!1),a.add(c))}function qc(n,i,a){var c=0;i&&(c|=4),jh(a,n,c,i)}var Ha="_reactListening"+Math.random().toString(36).slice(2);function Bo(n){if(!n[Ha]){n[Ha]=!0,r.forEach(function(a){a!=="selectionchange"&&(Ov.has(a)||qc(a,!1,n),qc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ha]||(i[Ha]=!0,qc("selectionchange",!1,i))}}function jh(n,i,a,c){switch(mh(i)){case 1:var d=Kg;break;case 4:d=Zg;break;default:d=Lc}a=d.bind(null,i,a,n),d=void 0,!Ts||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function $c(n,i,a,c,d){var g=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var w=c.tag;if(w===3||w===4){var F=c.stateNode.containerInfo;if(F===d||F.nodeType===8&&F.parentNode===d)break;if(w===4)for(w=c.return;w!==null;){var V=w.tag;if((V===3||V===4)&&(V=w.stateNode.containerInfo,V===d||V.nodeType===8&&V.parentNode===d))return;w=w.return}for(;F!==null;){if(w=$r(F),w===null)return;if(V=w.tag,V===5||V===6){c=g=w;continue e}F=F.parentNode}}c=c.return}In(function(){var ae=g,Te=O(a),Ae=[];e:{var we=Vh.get(n);if(we!==void 0){var He=Ic,Ye=n;switch(n){case"keypress":if(Ua(a)===0)break e;case"keydown":case"keyup":He=dv;break;case"focusin":Ye="focus",He=Fc;break;case"focusout":Ye="blur",He=Fc;break;case"beforeblur":case"afterblur":He=Fc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=_h;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=ev;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=mv;break;case zh:case kh:case Bh:He=iv;break;case Hh:He=vv;break;case"scroll":He=Jg;break;case"wheel":He=xv;break;case"copy":case"cut":case"paste":He=sv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=yh}var $e=(i&4)!==0,$t=!$e&&n==="scroll",Q=$e?we!==null?we+"Capture":null:we;$e=[];for(var W=ae,te;W!==null;){te=W;var Pe=te.stateNode;if(te.tag===5&&Pe!==null&&(te=Pe,Q!==null&&(Pe=bn(W,Q),Pe!=null&&$e.push(Ho(W,Pe,te)))),$t)break;W=W.return}0<$e.length&&(we=new He(we,Ye,null,a,Te),Ae.push({event:we,listeners:$e}))}}if((i&7)===0){e:{if(we=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",we&&a!==Mt&&(Ye=a.relatedTarget||a.fromElement)&&($r(Ye)||Ye[ji]))break e;if((He||we)&&(we=Te.window===Te?Te:(we=Te.ownerDocument)?we.defaultView||we.parentWindow:window,He?(Ye=a.relatedTarget||a.toElement,He=ae,Ye=Ye?$r(Ye):null,Ye!==null&&($t=Pi(Ye),Ye!==$t||Ye.tag!==5&&Ye.tag!==6)&&(Ye=null)):(He=null,Ye=ae),He!==Ye)){if($e=_h,Pe="onMouseLeave",Q="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&($e=yh,Pe="onPointerLeave",Q="onPointerEnter",W="pointer"),$t=He==null?we:Is(He),te=Ye==null?we:Is(Ye),we=new $e(Pe,W+"leave",He,a,Te),we.target=$t,we.relatedTarget=te,Pe=null,$r(Te)===ae&&($e=new $e(Q,W+"enter",Ye,a,Te),$e.target=te,$e.relatedTarget=$t,Pe=$e),$t=Pe,He&&Ye)t:{for($e=He,Q=Ye,W=0,te=$e;te;te=Ds(te))W++;for(te=0,Pe=Q;Pe;Pe=Ds(Pe))te++;for(;0<W-te;)$e=Ds($e),W--;for(;0<te-W;)Q=Ds(Q),te--;for(;W--;){if($e===Q||Q!==null&&$e===Q.alternate)break t;$e=Ds($e),Q=Ds(Q)}$e=null}else $e=null;He!==null&&Yh(Ae,we,He,$e,!1),Ye!==null&&$t!==null&&Yh(Ae,$t,Ye,$e,!0)}}e:{if(we=ae?Is(ae):window,He=we.nodeName&&we.nodeName.toLowerCase(),He==="select"||He==="input"&&we.type==="file")var Qe=Av;else if(Ah(we))if(bh)Qe=Pv;else{Qe=bv;var nt=Cv}else(He=we.nodeName)&&He.toLowerCase()==="input"&&(we.type==="checkbox"||we.type==="radio")&&(Qe=Rv);if(Qe&&(Qe=Qe(n,ae))){Ch(Ae,Qe,a,Te);break e}nt&&nt(n,we,ae),n==="focusout"&&(nt=we._wrapperState)&&nt.controlled&&we.type==="number"&&Ie(we,"number",we.value)}switch(nt=ae?Is(ae):window,n){case"focusin":(Ah(nt)||nt.contentEditable==="true")&&(Ps=nt,Gc=ae,zo=null);break;case"focusout":zo=Gc=Ps=null;break;case"mousedown":Wc=!0;break;case"contextmenu":case"mouseup":case"dragend":Wc=!1,Oh(Ae,a,Te);break;case"selectionchange":if(Nv)break;case"keydown":case"keyup":Oh(Ae,a,Te)}var it;if(kc)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else Rs?wh(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(Sh&&a.locale!=="ko"&&(Rs||at!=="onCompositionStart"?at==="onCompositionEnd"&&Rs&&(it=gh()):(_r=Te,Nc="value"in _r?_r.value:_r.textContent,Rs=!0)),nt=Va(ae,at),0<nt.length&&(at=new xh(at,n,null,a,Te),Ae.push({event:at,listeners:nt}),it?at.data=it:(it=Th(a),it!==null&&(at.data=it)))),(it=Sv?Mv(n,a):Ev(n,a))&&(ae=Va(ae,"onBeforeInput"),0<ae.length&&(Te=new xh("onBeforeInput","beforeinput",null,a,Te),Ae.push({event:Te,listeners:ae}),Te.data=it))}Xh(Ae,i)})}function Ho(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Va(n,i){for(var a=i+"Capture",c=[];n!==null;){var d=n,g=d.stateNode;d.tag===5&&g!==null&&(d=g,g=bn(n,a),g!=null&&c.unshift(Ho(n,g,d)),g=bn(n,i),g!=null&&c.push(Ho(n,g,d))),n=n.return}return c}function Ds(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Yh(n,i,a,c,d){for(var g=i._reactName,w=[];a!==null&&a!==c;){var F=a,V=F.alternate,ae=F.stateNode;if(V!==null&&V===c)break;F.tag===5&&ae!==null&&(F=ae,d?(V=bn(a,g),V!=null&&w.unshift(Ho(a,V,F))):d||(V=bn(a,g),V!=null&&w.push(Ho(a,V,F)))),a=a.return}w.length!==0&&n.push({event:i,listeners:w})}var Fv=/\r\n?/g,zv=/\u0000|\uFFFD/g;function qh(n){return(typeof n=="string"?n:""+n).replace(Fv,`
`).replace(zv,"")}function Ga(n,i,a){if(i=qh(i),qh(n)!==i&&a)throw Error(t(425))}function Wa(){}var Kc=null,Zc=null;function Jc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Qc=typeof setTimeout=="function"?setTimeout:void 0,kv=typeof clearTimeout=="function"?clearTimeout:void 0,$h=typeof Promise=="function"?Promise:void 0,Bv=typeof queueMicrotask=="function"?queueMicrotask:typeof $h<"u"?function(n){return $h.resolve(null).then(n).catch(Hv)}:Qc;function Hv(n){setTimeout(function(){throw n})}function eu(n,i){var a=i,c=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){n.removeChild(d),Lo(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);Lo(i)}function yr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Kh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ns=Math.random().toString(36).slice(2),Di="__reactFiber$"+Ns,Vo="__reactProps$"+Ns,ji="__reactContainer$"+Ns,tu="__reactEvents$"+Ns,Vv="__reactListeners$"+Ns,Gv="__reactHandles$"+Ns;function $r(n){var i=n[Di];if(i)return i;for(var a=n.parentNode;a;){if(i=a[ji]||a[Di]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Kh(n);n!==null;){if(a=n[Di])return a;n=Kh(n)}return i}n=a,a=n.parentNode}return null}function Go(n){return n=n[Di]||n[ji],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Is(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Xa(n){return n[Vo]||null}var nu=[],Us=-1;function Sr(n){return{current:n}}function Bt(n){0>Us||(n.current=nu[Us],nu[Us]=null,Us--)}function Ot(n,i){Us++,nu[Us]=n.current,n.current=i}var Mr={},Mn=Sr(Mr),On=Sr(!1),Kr=Mr;function Os(n,i){var a=n.type.contextTypes;if(!a)return Mr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},g;for(g in a)d[g]=i[g];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Fn(n){return n=n.childContextTypes,n!=null}function ja(){Bt(On),Bt(Mn)}function Zh(n,i,a){if(Mn.current!==Mr)throw Error(t(168));Ot(Mn,i),Ot(On,a)}function Jh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,$(n)||"Unknown",d));return fe({},a,c)}function Ya(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Mr,Kr=Mn.current,Ot(Mn,n),Ot(On,On.current),!0}function Qh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Jh(n,i,Kr),c.__reactInternalMemoizedMergedChildContext=n,Bt(On),Bt(Mn),Ot(Mn,n)):Bt(On),Ot(On,a)}var Yi=null,qa=!1,iu=!1;function ep(n){Yi===null?Yi=[n]:Yi.push(n)}function Wv(n){qa=!0,ep(n)}function Er(){if(!iu&&Yi!==null){iu=!0;var n=0,i=Lt;try{var a=Yi;for(Lt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Yi=null,qa=!1}catch(d){throw Yi!==null&&(Yi=Yi.slice(n+1)),le(qe,Er),d}finally{Lt=i,iu=!1}}return null}var Fs=[],zs=0,$a=null,Ka=0,ii=[],ri=0,Zr=null,qi=1,$i="";function Jr(n,i){Fs[zs++]=Ka,Fs[zs++]=$a,$a=n,Ka=i}function tp(n,i,a){ii[ri++]=qi,ii[ri++]=$i,ii[ri++]=Zr,Zr=n;var c=qi;n=$i;var d=32-ht(c)-1;c&=~(1<<d),a+=1;var g=32-ht(i)+d;if(30<g){var w=d-d%5;g=(c&(1<<w)-1).toString(32),c>>=w,d-=w,qi=1<<32-ht(i)+d|a<<d|c,$i=g+n}else qi=1<<g|a<<d|c,$i=n}function ru(n){n.return!==null&&(Jr(n,1),tp(n,1,0))}function su(n){for(;n===$a;)$a=Fs[--zs],Fs[zs]=null,Ka=Fs[--zs],Fs[zs]=null;for(;n===Zr;)Zr=ii[--ri],ii[ri]=null,$i=ii[--ri],ii[ri]=null,qi=ii[--ri],ii[ri]=null}var $n=null,Kn=null,Ht=!1,vi=null;function np(n,i){var a=li(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function ip(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,$n=n,Kn=yr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,$n=n,Kn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Zr!==null?{id:qi,overflow:$i}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=li(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,$n=n,Kn=null,!0):!1;default:return!1}}function ou(n){return(n.mode&1)!==0&&(n.flags&128)===0}function au(n){if(Ht){var i=Kn;if(i){var a=i;if(!ip(n,i)){if(ou(n))throw Error(t(418));i=yr(a.nextSibling);var c=$n;i&&ip(n,i)?np(c,a):(n.flags=n.flags&-4097|2,Ht=!1,$n=n)}}else{if(ou(n))throw Error(t(418));n.flags=n.flags&-4097|2,Ht=!1,$n=n}}}function rp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$n=n}function Za(n){if(n!==$n)return!1;if(!Ht)return rp(n),Ht=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Jc(n.type,n.memoizedProps)),i&&(i=Kn)){if(ou(n))throw sp(),Error(t(418));for(;i;)np(n,i),i=yr(i.nextSibling)}if(rp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Kn=yr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Kn=null}}else Kn=$n?yr(n.stateNode.nextSibling):null;return!0}function sp(){for(var n=Kn;n;)n=yr(n.nextSibling)}function ks(){Kn=$n=null,Ht=!1}function lu(n){vi===null?vi=[n]:vi.push(n)}var Xv=T.ReactCurrentBatchConfig;function Wo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var d=c,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(w){var F=d.refs;w===null?delete F[g]:F[g]=w},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Ja(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function op(n){var i=n._init;return i(n._payload)}function ap(n){function i(Q,W){if(n){var te=Q.deletions;te===null?(Q.deletions=[W],Q.flags|=16):te.push(W)}}function a(Q,W){if(!n)return null;for(;W!==null;)i(Q,W),W=W.sibling;return null}function c(Q,W){for(Q=new Map;W!==null;)W.key!==null?Q.set(W.key,W):Q.set(W.index,W),W=W.sibling;return Q}function d(Q,W){return Q=Lr(Q,W),Q.index=0,Q.sibling=null,Q}function g(Q,W,te){return Q.index=te,n?(te=Q.alternate,te!==null?(te=te.index,te<W?(Q.flags|=2,W):te):(Q.flags|=2,W)):(Q.flags|=1048576,W)}function w(Q){return n&&Q.alternate===null&&(Q.flags|=2),Q}function F(Q,W,te,Pe){return W===null||W.tag!==6?(W=Qu(te,Q.mode,Pe),W.return=Q,W):(W=d(W,te),W.return=Q,W)}function V(Q,W,te,Pe){var Qe=te.type;return Qe===U?Te(Q,W,te.props.children,Pe,te.key):W!==null&&(W.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ee&&op(Qe)===W.type)?(Pe=d(W,te.props),Pe.ref=Wo(Q,W,te),Pe.return=Q,Pe):(Pe=Ml(te.type,te.key,te.props,null,Q.mode,Pe),Pe.ref=Wo(Q,W,te),Pe.return=Q,Pe)}function ae(Q,W,te,Pe){return W===null||W.tag!==4||W.stateNode.containerInfo!==te.containerInfo||W.stateNode.implementation!==te.implementation?(W=ef(te,Q.mode,Pe),W.return=Q,W):(W=d(W,te.children||[]),W.return=Q,W)}function Te(Q,W,te,Pe,Qe){return W===null||W.tag!==7?(W=os(te,Q.mode,Pe,Qe),W.return=Q,W):(W=d(W,te),W.return=Q,W)}function Ae(Q,W,te){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Qu(""+W,Q.mode,te),W.return=Q,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case H:return te=Ml(W.type,W.key,W.props,null,Q.mode,te),te.ref=Wo(Q,null,W),te.return=Q,te;case N:return W=ef(W,Q.mode,te),W.return=Q,W;case ee:var Pe=W._init;return Ae(Q,Pe(W._payload),te)}if(Ee(W)||de(W))return W=os(W,Q.mode,te,null),W.return=Q,W;Ja(Q,W)}return null}function we(Q,W,te,Pe){var Qe=W!==null?W.key:null;if(typeof te=="string"&&te!==""||typeof te=="number")return Qe!==null?null:F(Q,W,""+te,Pe);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case H:return te.key===Qe?V(Q,W,te,Pe):null;case N:return te.key===Qe?ae(Q,W,te,Pe):null;case ee:return Qe=te._init,we(Q,W,Qe(te._payload),Pe)}if(Ee(te)||de(te))return Qe!==null?null:Te(Q,W,te,Pe,null);Ja(Q,te)}return null}function He(Q,W,te,Pe,Qe){if(typeof Pe=="string"&&Pe!==""||typeof Pe=="number")return Q=Q.get(te)||null,F(W,Q,""+Pe,Qe);if(typeof Pe=="object"&&Pe!==null){switch(Pe.$$typeof){case H:return Q=Q.get(Pe.key===null?te:Pe.key)||null,V(W,Q,Pe,Qe);case N:return Q=Q.get(Pe.key===null?te:Pe.key)||null,ae(W,Q,Pe,Qe);case ee:var nt=Pe._init;return He(Q,W,te,nt(Pe._payload),Qe)}if(Ee(Pe)||de(Pe))return Q=Q.get(te)||null,Te(W,Q,Pe,Qe,null);Ja(W,Pe)}return null}function Ye(Q,W,te,Pe){for(var Qe=null,nt=null,it=W,at=W=0,fn=null;it!==null&&at<te.length;at++){it.index>at?(fn=it,it=null):fn=it.sibling;var Ct=we(Q,it,te[at],Pe);if(Ct===null){it===null&&(it=fn);break}n&&it&&Ct.alternate===null&&i(Q,it),W=g(Ct,W,at),nt===null?Qe=Ct:nt.sibling=Ct,nt=Ct,it=fn}if(at===te.length)return a(Q,it),Ht&&Jr(Q,at),Qe;if(it===null){for(;at<te.length;at++)it=Ae(Q,te[at],Pe),it!==null&&(W=g(it,W,at),nt===null?Qe=it:nt.sibling=it,nt=it);return Ht&&Jr(Q,at),Qe}for(it=c(Q,it);at<te.length;at++)fn=He(it,Q,at,te[at],Pe),fn!==null&&(n&&fn.alternate!==null&&it.delete(fn.key===null?at:fn.key),W=g(fn,W,at),nt===null?Qe=fn:nt.sibling=fn,nt=fn);return n&&it.forEach(function(Dr){return i(Q,Dr)}),Ht&&Jr(Q,at),Qe}function $e(Q,W,te,Pe){var Qe=de(te);if(typeof Qe!="function")throw Error(t(150));if(te=Qe.call(te),te==null)throw Error(t(151));for(var nt=Qe=null,it=W,at=W=0,fn=null,Ct=te.next();it!==null&&!Ct.done;at++,Ct=te.next()){it.index>at?(fn=it,it=null):fn=it.sibling;var Dr=we(Q,it,Ct.value,Pe);if(Dr===null){it===null&&(it=fn);break}n&&it&&Dr.alternate===null&&i(Q,it),W=g(Dr,W,at),nt===null?Qe=Dr:nt.sibling=Dr,nt=Dr,it=fn}if(Ct.done)return a(Q,it),Ht&&Jr(Q,at),Qe;if(it===null){for(;!Ct.done;at++,Ct=te.next())Ct=Ae(Q,Ct.value,Pe),Ct!==null&&(W=g(Ct,W,at),nt===null?Qe=Ct:nt.sibling=Ct,nt=Ct);return Ht&&Jr(Q,at),Qe}for(it=c(Q,it);!Ct.done;at++,Ct=te.next())Ct=He(it,Q,at,Ct.value,Pe),Ct!==null&&(n&&Ct.alternate!==null&&it.delete(Ct.key===null?at:Ct.key),W=g(Ct,W,at),nt===null?Qe=Ct:nt.sibling=Ct,nt=Ct);return n&&it.forEach(function(w_){return i(Q,w_)}),Ht&&Jr(Q,at),Qe}function $t(Q,W,te,Pe){if(typeof te=="object"&&te!==null&&te.type===U&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case H:e:{for(var Qe=te.key,nt=W;nt!==null;){if(nt.key===Qe){if(Qe=te.type,Qe===U){if(nt.tag===7){a(Q,nt.sibling),W=d(nt,te.props.children),W.return=Q,Q=W;break e}}else if(nt.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ee&&op(Qe)===nt.type){a(Q,nt.sibling),W=d(nt,te.props),W.ref=Wo(Q,nt,te),W.return=Q,Q=W;break e}a(Q,nt);break}else i(Q,nt);nt=nt.sibling}te.type===U?(W=os(te.props.children,Q.mode,Pe,te.key),W.return=Q,Q=W):(Pe=Ml(te.type,te.key,te.props,null,Q.mode,Pe),Pe.ref=Wo(Q,W,te),Pe.return=Q,Q=Pe)}return w(Q);case N:e:{for(nt=te.key;W!==null;){if(W.key===nt)if(W.tag===4&&W.stateNode.containerInfo===te.containerInfo&&W.stateNode.implementation===te.implementation){a(Q,W.sibling),W=d(W,te.children||[]),W.return=Q,Q=W;break e}else{a(Q,W);break}else i(Q,W);W=W.sibling}W=ef(te,Q.mode,Pe),W.return=Q,Q=W}return w(Q);case ee:return nt=te._init,$t(Q,W,nt(te._payload),Pe)}if(Ee(te))return Ye(Q,W,te,Pe);if(de(te))return $e(Q,W,te,Pe);Ja(Q,te)}return typeof te=="string"&&te!==""||typeof te=="number"?(te=""+te,W!==null&&W.tag===6?(a(Q,W.sibling),W=d(W,te),W.return=Q,Q=W):(a(Q,W),W=Qu(te,Q.mode,Pe),W.return=Q,Q=W),w(Q)):a(Q,W)}return $t}var Bs=ap(!0),lp=ap(!1),Qa=Sr(null),el=null,Hs=null,cu=null;function uu(){cu=Hs=el=null}function fu(n){var i=Qa.current;Bt(Qa),n._currentValue=i}function du(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Vs(n,i){el=n,cu=Hs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(zn=!0),n.firstContext=null)}function si(n){var i=n._currentValue;if(cu!==n)if(n={context:n,memoizedValue:i,next:null},Hs===null){if(el===null)throw Error(t(308));Hs=n,el.dependencies={lanes:0,firstContext:n}}else Hs=Hs.next=n;return i}var Qr=null;function hu(n){Qr===null?Qr=[n]:Qr.push(n)}function cp(n,i,a,c){var d=i.interleaved;return d===null?(a.next=a,hu(i)):(a.next=d.next,d.next=a),i.interleaved=a,Ki(n,c)}function Ki(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var wr=!1;function pu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function up(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Zi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Tr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(wt&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,Ki(n,a)}return d=c.interleaved,d===null?(i.next=i,hu(c)):(i.next=d.next,d.next=i),c.interleaved=i,Ki(n,a)}function tl(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,bc(n,a)}}function fp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?d=g=w:g=g.next=w,a=a.next}while(a!==null);g===null?d=g=i:g=g.next=i}else d=g=i;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:g,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function nl(n,i,a,c){var d=n.updateQueue;wr=!1;var g=d.firstBaseUpdate,w=d.lastBaseUpdate,F=d.shared.pending;if(F!==null){d.shared.pending=null;var V=F,ae=V.next;V.next=null,w===null?g=ae:w.next=ae,w=V;var Te=n.alternate;Te!==null&&(Te=Te.updateQueue,F=Te.lastBaseUpdate,F!==w&&(F===null?Te.firstBaseUpdate=ae:F.next=ae,Te.lastBaseUpdate=V))}if(g!==null){var Ae=d.baseState;w=0,Te=ae=V=null,F=g;do{var we=F.lane,He=F.eventTime;if((c&we)===we){Te!==null&&(Te=Te.next={eventTime:He,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var Ye=n,$e=F;switch(we=i,He=a,$e.tag){case 1:if(Ye=$e.payload,typeof Ye=="function"){Ae=Ye.call(He,Ae,we);break e}Ae=Ye;break e;case 3:Ye.flags=Ye.flags&-65537|128;case 0:if(Ye=$e.payload,we=typeof Ye=="function"?Ye.call(He,Ae,we):Ye,we==null)break e;Ae=fe({},Ae,we);break e;case 2:wr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,we=d.effects,we===null?d.effects=[F]:we.push(F))}else He={eventTime:He,lane:we,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Te===null?(ae=Te=He,V=Ae):Te=Te.next=He,w|=we;if(F=F.next,F===null){if(F=d.shared.pending,F===null)break;we=F,F=we.next,we.next=null,d.lastBaseUpdate=we,d.shared.pending=null}}while(!0);if(Te===null&&(V=Ae),d.baseState=V,d.firstBaseUpdate=ae,d.lastBaseUpdate=Te,i=d.shared.interleaved,i!==null){d=i;do w|=d.lane,d=d.next;while(d!==i)}else g===null&&(d.shared.lanes=0);ns|=w,n.lanes=w,n.memoizedState=Ae}}function dp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Xo={},Ni=Sr(Xo),jo=Sr(Xo),Yo=Sr(Xo);function es(n){if(n===Xo)throw Error(t(174));return n}function mu(n,i){switch(Ot(Yo,i),Ot(jo,n),Ot(Ni,Xo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:We(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=We(i,n)}Bt(Ni),Ot(Ni,i)}function Gs(){Bt(Ni),Bt(jo),Bt(Yo)}function hp(n){es(Yo.current);var i=es(Ni.current),a=We(i,n.type);i!==a&&(Ot(jo,n),Ot(Ni,a))}function gu(n){jo.current===n&&(Bt(Ni),Bt(jo))}var Vt=Sr(0);function il(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var vu=[];function _u(){for(var n=0;n<vu.length;n++)vu[n]._workInProgressVersionPrimary=null;vu.length=0}var rl=T.ReactCurrentDispatcher,xu=T.ReactCurrentBatchConfig,ts=0,Gt=null,nn=null,cn=null,sl=!1,qo=!1,$o=0,jv=0;function En(){throw Error(t(321))}function yu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!gi(n[a],i[a]))return!1;return!0}function Su(n,i,a,c,d,g){if(ts=g,Gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,rl.current=n===null||n.memoizedState===null?Kv:Zv,n=a(c,d),qo){g=0;do{if(qo=!1,$o=0,25<=g)throw Error(t(301));g+=1,cn=nn=null,i.updateQueue=null,rl.current=Jv,n=a(c,d)}while(qo)}if(rl.current=ll,i=nn!==null&&nn.next!==null,ts=0,cn=nn=Gt=null,sl=!1,i)throw Error(t(300));return n}function Mu(){var n=$o!==0;return $o=0,n}function Ii(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Gt.memoizedState=cn=n:cn=cn.next=n,cn}function oi(){if(nn===null){var n=Gt.alternate;n=n!==null?n.memoizedState:null}else n=nn.next;var i=cn===null?Gt.memoizedState:cn.next;if(i!==null)cn=i,nn=n;else{if(n===null)throw Error(t(310));nn=n,n={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},cn===null?Gt.memoizedState=cn=n:cn=cn.next=n}return cn}function Ko(n,i){return typeof i=="function"?i(n):i}function Eu(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=nn,d=c.baseQueue,g=a.pending;if(g!==null){if(d!==null){var w=d.next;d.next=g.next,g.next=w}c.baseQueue=d=g,a.pending=null}if(d!==null){g=d.next,c=c.baseState;var F=w=null,V=null,ae=g;do{var Te=ae.lane;if((ts&Te)===Te)V!==null&&(V=V.next={lane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),c=ae.hasEagerState?ae.eagerState:n(c,ae.action);else{var Ae={lane:Te,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null};V===null?(F=V=Ae,w=c):V=V.next=Ae,Gt.lanes|=Te,ns|=Te}ae=ae.next}while(ae!==null&&ae!==g);V===null?w=c:V.next=F,gi(c,i.memoizedState)||(zn=!0),i.memoizedState=c,i.baseState=w,i.baseQueue=V,a.lastRenderedState=c}if(n=a.interleaved,n!==null){d=n;do g=d.lane,Gt.lanes|=g,ns|=g,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function wu(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,d=a.pending,g=i.memoizedState;if(d!==null){a.pending=null;var w=d=d.next;do g=n(g,w.action),w=w.next;while(w!==d);gi(g,i.memoizedState)||(zn=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),a.lastRenderedState=g}return[g,c]}function pp(){}function mp(n,i){var a=Gt,c=oi(),d=i(),g=!gi(c.memoizedState,d);if(g&&(c.memoizedState=d,zn=!0),c=c.queue,Tu(_p.bind(null,a,c,n),[n]),c.getSnapshot!==i||g||cn!==null&&cn.memoizedState.tag&1){if(a.flags|=2048,Zo(9,vp.bind(null,a,c,d,i),void 0,null),un===null)throw Error(t(349));(ts&30)!==0||gp(a,i,d)}return d}function gp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function vp(n,i,a,c){i.value=a,i.getSnapshot=c,xp(i)&&yp(n)}function _p(n,i,a){return a(function(){xp(i)&&yp(n)})}function xp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!gi(n,a)}catch{return!0}}function yp(n){var i=Ki(n,1);i!==null&&Si(i,n,1,-1)}function Sp(n){var i=Ii();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ko,lastRenderedState:n},i.queue=n,n=n.dispatch=$v.bind(null,Gt,n),[i.memoizedState,n]}function Zo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Mp(){return oi().memoizedState}function ol(n,i,a,c){var d=Ii();Gt.flags|=n,d.memoizedState=Zo(1|i,a,void 0,c===void 0?null:c)}function al(n,i,a,c){var d=oi();c=c===void 0?null:c;var g=void 0;if(nn!==null){var w=nn.memoizedState;if(g=w.destroy,c!==null&&yu(c,w.deps)){d.memoizedState=Zo(i,a,g,c);return}}Gt.flags|=n,d.memoizedState=Zo(1|i,a,g,c)}function Ep(n,i){return ol(8390656,8,n,i)}function Tu(n,i){return al(2048,8,n,i)}function wp(n,i){return al(4,2,n,i)}function Tp(n,i){return al(4,4,n,i)}function Ap(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Cp(n,i,a){return a=a!=null?a.concat([n]):null,al(4,4,Ap.bind(null,i,n),a)}function Au(){}function bp(n,i){var a=oi();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&yu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Rp(n,i){var a=oi();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&yu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Pp(n,i,a){return(ts&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=a):(gi(a,i)||(a=Rn(),Gt.lanes|=a,ns|=a,n.baseState=!0),i)}function Yv(n,i){var a=Lt;Lt=a!==0&&4>a?a:4,n(!0);var c=xu.transition;xu.transition={};try{n(!1),i()}finally{Lt=a,xu.transition=c}}function Lp(){return oi().memoizedState}function qv(n,i,a){var c=Rr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Dp(n))Np(i,a);else if(a=cp(n,i,a,c),a!==null){var d=Ln();Si(a,n,c,d),Ip(a,i,c)}}function $v(n,i,a){var c=Rr(n),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Dp(n))Np(i,d);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var w=i.lastRenderedState,F=g(w,a);if(d.hasEagerState=!0,d.eagerState=F,gi(F,w)){var V=i.interleaved;V===null?(d.next=d,hu(i)):(d.next=V.next,V.next=d),i.interleaved=d;return}}catch{}finally{}a=cp(n,i,d,c),a!==null&&(d=Ln(),Si(a,n,c,d),Ip(a,i,c))}}function Dp(n){var i=n.alternate;return n===Gt||i!==null&&i===Gt}function Np(n,i){qo=sl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Ip(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,bc(n,a)}}var ll={readContext:si,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},Kv={readContext:si,useCallback:function(n,i){return Ii().memoizedState=[n,i===void 0?null:i],n},useContext:si,useEffect:Ep,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,ol(4194308,4,Ap.bind(null,i,n),a)},useLayoutEffect:function(n,i){return ol(4194308,4,n,i)},useInsertionEffect:function(n,i){return ol(4,2,n,i)},useMemo:function(n,i){var a=Ii();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ii();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=qv.bind(null,Gt,n),[c.memoizedState,n]},useRef:function(n){var i=Ii();return n={current:n},i.memoizedState=n},useState:Sp,useDebugValue:Au,useDeferredValue:function(n){return Ii().memoizedState=n},useTransition:function(){var n=Sp(!1),i=n[0];return n=Yv.bind(null,n[1]),Ii().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Gt,d=Ii();if(Ht){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),un===null)throw Error(t(349));(ts&30)!==0||gp(c,i,a)}d.memoizedState=a;var g={value:a,getSnapshot:i};return d.queue=g,Ep(_p.bind(null,c,g,n),[n]),c.flags|=2048,Zo(9,vp.bind(null,c,g,a,i),void 0,null),a},useId:function(){var n=Ii(),i=un.identifierPrefix;if(Ht){var a=$i,c=qi;a=(c&~(1<<32-ht(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=$o++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=jv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Zv={readContext:si,useCallback:bp,useContext:si,useEffect:Tu,useImperativeHandle:Cp,useInsertionEffect:wp,useLayoutEffect:Tp,useMemo:Rp,useReducer:Eu,useRef:Mp,useState:function(){return Eu(Ko)},useDebugValue:Au,useDeferredValue:function(n){var i=oi();return Pp(i,nn.memoizedState,n)},useTransition:function(){var n=Eu(Ko)[0],i=oi().memoizedState;return[n,i]},useMutableSource:pp,useSyncExternalStore:mp,useId:Lp,unstable_isNewReconciler:!1},Jv={readContext:si,useCallback:bp,useContext:si,useEffect:Tu,useImperativeHandle:Cp,useInsertionEffect:wp,useLayoutEffect:Tp,useMemo:Rp,useReducer:wu,useRef:Mp,useState:function(){return wu(Ko)},useDebugValue:Au,useDeferredValue:function(n){var i=oi();return nn===null?i.memoizedState=n:Pp(i,nn.memoizedState,n)},useTransition:function(){var n=wu(Ko)[0],i=oi().memoizedState;return[n,i]},useMutableSource:pp,useSyncExternalStore:mp,useId:Lp,unstable_isNewReconciler:!1};function _i(n,i){if(n&&n.defaultProps){i=fe({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Cu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:fe({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var cl={isMounted:function(n){return(n=n._reactInternals)?Pi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Ln(),d=Rr(n),g=Zi(c,d);g.payload=i,a!=null&&(g.callback=a),i=Tr(n,g,d),i!==null&&(Si(i,n,d,c),tl(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Ln(),d=Rr(n),g=Zi(c,d);g.tag=1,g.payload=i,a!=null&&(g.callback=a),i=Tr(n,g,d),i!==null&&(Si(i,n,d,c),tl(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Ln(),c=Rr(n),d=Zi(a,c);d.tag=2,i!=null&&(d.callback=i),i=Tr(n,d,c),i!==null&&(Si(i,n,c,a),tl(i,n,c))}};function Up(n,i,a,c,d,g,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,g,w):i.prototype&&i.prototype.isPureReactComponent?!Fo(a,c)||!Fo(d,g):!0}function Op(n,i,a){var c=!1,d=Mr,g=i.contextType;return typeof g=="object"&&g!==null?g=si(g):(d=Fn(i)?Kr:Mn.current,c=i.contextTypes,g=(c=c!=null)?Os(n,d):Mr),i=new i(a,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=cl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=g),i}function Fp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&cl.enqueueReplaceState(i,i.state,null)}function bu(n,i,a,c){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},pu(n);var g=i.contextType;typeof g=="object"&&g!==null?d.context=si(g):(g=Fn(i)?Kr:Mn.current,d.context=Os(n,g)),d.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Cu(n,i,g,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&cl.enqueueReplaceState(d,d.state,null),nl(n,a,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Ws(n,i){try{var a="",c=i;do a+=me(c),c=c.return;while(c);var d=a}catch(g){d=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:d,digest:null}}function Ru(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Pu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Qv=typeof WeakMap=="function"?WeakMap:Map;function zp(n,i,a){a=Zi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){gl||(gl=!0,Xu=c),Pu(n,i)},a}function kp(n,i,a){a=Zi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;a.payload=function(){return c(d)},a.callback=function(){Pu(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){Pu(n,i),typeof c!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function Bp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new Qv;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(a)||(d.add(a),n=h_.bind(null,n,i,a),i.then(n,n))}function Hp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Vp(n,i,a,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Zi(-1,1),i.tag=2,Tr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var e_=T.ReactCurrentOwner,zn=!1;function Pn(n,i,a,c){i.child=n===null?lp(i,null,a,c):Bs(i,n.child,a,c)}function Gp(n,i,a,c,d){a=a.render;var g=i.ref;return Vs(i,d),c=Su(n,i,a,c,g,d),a=Mu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Ji(n,i,d)):(Ht&&a&&ru(i),i.flags|=1,Pn(n,i,c,d),i.child)}function Wp(n,i,a,c,d){if(n===null){var g=a.type;return typeof g=="function"&&!Ju(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=g,Xp(n,i,g,c,d)):(n=Ml(a.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&d)===0){var w=g.memoizedProps;if(a=a.compare,a=a!==null?a:Fo,a(w,c)&&n.ref===i.ref)return Ji(n,i,d)}return i.flags|=1,n=Lr(g,c),n.ref=i.ref,n.return=i,i.child=n}function Xp(n,i,a,c,d){if(n!==null){var g=n.memoizedProps;if(Fo(g,c)&&n.ref===i.ref)if(zn=!1,i.pendingProps=c=g,(n.lanes&d)!==0)(n.flags&131072)!==0&&(zn=!0);else return i.lanes=n.lanes,Ji(n,i,d)}return Lu(n,i,a,c,d)}function jp(n,i,a){var c=i.pendingProps,d=c.children,g=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(js,Zn),Zn|=a;else{if((a&1073741824)===0)return n=g!==null?g.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(js,Zn),Zn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=g!==null?g.baseLanes:a,Ot(js,Zn),Zn|=c}else g!==null?(c=g.baseLanes|a,i.memoizedState=null):c=a,Ot(js,Zn),Zn|=c;return Pn(n,i,d,a),i.child}function Yp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Lu(n,i,a,c,d){var g=Fn(a)?Kr:Mn.current;return g=Os(i,g),Vs(i,d),a=Su(n,i,a,c,g,d),c=Mu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Ji(n,i,d)):(Ht&&c&&ru(i),i.flags|=1,Pn(n,i,a,d),i.child)}function qp(n,i,a,c,d){if(Fn(a)){var g=!0;Ya(i)}else g=!1;if(Vs(i,d),i.stateNode===null)fl(n,i),Op(i,a,c),bu(i,a,c,d),c=!0;else if(n===null){var w=i.stateNode,F=i.memoizedProps;w.props=F;var V=w.context,ae=a.contextType;typeof ae=="object"&&ae!==null?ae=si(ae):(ae=Fn(a)?Kr:Mn.current,ae=Os(i,ae));var Te=a.getDerivedStateFromProps,Ae=typeof Te=="function"||typeof w.getSnapshotBeforeUpdate=="function";Ae||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(F!==c||V!==ae)&&Fp(i,w,c,ae),wr=!1;var we=i.memoizedState;w.state=we,nl(i,c,w,d),V=i.memoizedState,F!==c||we!==V||On.current||wr?(typeof Te=="function"&&(Cu(i,a,Te,c),V=i.memoizedState),(F=wr||Up(i,a,F,c,we,V,ae))?(Ae||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=V),w.props=c,w.state=V,w.context=ae,c=F):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{w=i.stateNode,up(n,i),F=i.memoizedProps,ae=i.type===i.elementType?F:_i(i.type,F),w.props=ae,Ae=i.pendingProps,we=w.context,V=a.contextType,typeof V=="object"&&V!==null?V=si(V):(V=Fn(a)?Kr:Mn.current,V=Os(i,V));var He=a.getDerivedStateFromProps;(Te=typeof He=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(F!==Ae||we!==V)&&Fp(i,w,c,V),wr=!1,we=i.memoizedState,w.state=we,nl(i,c,w,d);var Ye=i.memoizedState;F!==Ae||we!==Ye||On.current||wr?(typeof He=="function"&&(Cu(i,a,He,c),Ye=i.memoizedState),(ae=wr||Up(i,a,ae,c,we,Ye,V)||!1)?(Te||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(c,Ye,V),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(c,Ye,V)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||F===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ye),w.props=c,w.state=Ye,w.context=V,c=ae):(typeof w.componentDidUpdate!="function"||F===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),c=!1)}return Du(n,i,a,c,g,d)}function Du(n,i,a,c,d,g){Yp(n,i);var w=(i.flags&128)!==0;if(!c&&!w)return d&&Qh(i,a,!1),Ji(n,i,g);c=i.stateNode,e_.current=i;var F=w&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&w?(i.child=Bs(i,n.child,null,g),i.child=Bs(i,null,F,g)):Pn(n,i,F,g),i.memoizedState=c.state,d&&Qh(i,a,!0),i.child}function $p(n){var i=n.stateNode;i.pendingContext?Zh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Zh(n,i.context,!1),mu(n,i.containerInfo)}function Kp(n,i,a,c,d){return ks(),lu(d),i.flags|=256,Pn(n,i,a,c),i.child}var Nu={dehydrated:null,treeContext:null,retryLane:0};function Iu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Zp(n,i,a){var c=i.pendingProps,d=Vt.current,g=!1,w=(i.flags&128)!==0,F;if((F=w)||(F=n!==null&&n.memoizedState===null?!1:(d&2)!==0),F?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Ot(Vt,d&1),n===null)return au(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=c.children,n=c.fallback,g?(c=i.mode,g=i.child,w={mode:"hidden",children:w},(c&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=w):g=El(w,c,0,null),n=os(n,c,a,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=Iu(a),i.memoizedState=Nu,n):Uu(i,w));if(d=n.memoizedState,d!==null&&(F=d.dehydrated,F!==null))return t_(n,i,w,c,F,d,a);if(g){g=c.fallback,w=i.mode,d=n.child,F=d.sibling;var V={mode:"hidden",children:c.children};return(w&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=V,i.deletions=null):(c=Lr(d,V),c.subtreeFlags=d.subtreeFlags&14680064),F!==null?g=Lr(F,g):(g=os(g,w,a,null),g.flags|=2),g.return=i,c.return=i,c.sibling=g,i.child=c,c=g,g=i.child,w=n.child.memoizedState,w=w===null?Iu(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},g.memoizedState=w,g.childLanes=n.childLanes&~a,i.memoizedState=Nu,c}return g=n.child,n=g.sibling,c=Lr(g,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Uu(n,i){return i=El({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function ul(n,i,a,c){return c!==null&&lu(c),Bs(i,n.child,null,a),n=Uu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function t_(n,i,a,c,d,g,w){if(a)return i.flags&256?(i.flags&=-257,c=Ru(Error(t(422))),ul(n,i,w,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=c.fallback,d=i.mode,c=El({mode:"visible",children:c.children},d,0,null),g=os(g,d,w,null),g.flags|=2,c.return=i,g.return=i,c.sibling=g,i.child=c,(i.mode&1)!==0&&Bs(i,n.child,null,w),i.child.memoizedState=Iu(w),i.memoizedState=Nu,g);if((i.mode&1)===0)return ul(n,i,w,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var F=c.dgst;return c=F,g=Error(t(419)),c=Ru(g,c,void 0),ul(n,i,w,c)}if(F=(w&n.childLanes)!==0,zn||F){if(c=un,c!==null){switch(w&-w){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|w))!==0?0:d,d!==0&&d!==g.retryLane&&(g.retryLane=d,Ki(n,d),Si(c,n,d,-1))}return Zu(),c=Ru(Error(t(421))),ul(n,i,w,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=p_.bind(null,n),d._reactRetry=i,null):(n=g.treeContext,Kn=yr(d.nextSibling),$n=i,Ht=!0,vi=null,n!==null&&(ii[ri++]=qi,ii[ri++]=$i,ii[ri++]=Zr,qi=n.id,$i=n.overflow,Zr=i),i=Uu(i,c.children),i.flags|=4096,i)}function Jp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),du(n.return,i,a)}function Ou(n,i,a,c,d){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=c,g.tail=a,g.tailMode=d)}function Qp(n,i,a){var c=i.pendingProps,d=c.revealOrder,g=c.tail;if(Pn(n,i,c.children,a),c=Vt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Jp(n,a,i);else if(n.tag===19)Jp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ot(Vt,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&il(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),Ou(i,!1,d,a,g);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&il(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}Ou(i,!0,a,null,g);break;case"together":Ou(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function fl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Ji(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),ns|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Lr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Lr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function n_(n,i,a){switch(i.tag){case 3:$p(i),ks();break;case 5:hp(i);break;case 1:Fn(i.type)&&Ya(i);break;case 4:mu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Ot(Qa,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ot(Vt,Vt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Zp(n,i,a):(Ot(Vt,Vt.current&1),n=Ji(n,i,a),n!==null?n.sibling:null);Ot(Vt,Vt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Qp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ot(Vt,Vt.current),c)break;return null;case 22:case 23:return i.lanes=0,jp(n,i,a)}return Ji(n,i,a)}var em,Fu,tm,nm;em=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Fu=function(){},tm=function(n,i,a,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,es(Ni.current);var g=null;switch(a){case"input":d=j(n,d),c=j(n,c),g=[];break;case"select":d=fe({},d,{value:void 0}),c=fe({},c,{value:void 0}),g=[];break;case"textarea":d=A(n,d),c=A(n,c),g=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Wa)}pt(a,c);var w;a=null;for(ae in d)if(!c.hasOwnProperty(ae)&&d.hasOwnProperty(ae)&&d[ae]!=null)if(ae==="style"){var F=d[ae];for(w in F)F.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else ae!=="dangerouslySetInnerHTML"&&ae!=="children"&&ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&ae!=="autoFocus"&&(o.hasOwnProperty(ae)?g||(g=[]):(g=g||[]).push(ae,null));for(ae in c){var V=c[ae];if(F=d!=null?d[ae]:void 0,c.hasOwnProperty(ae)&&V!==F&&(V!=null||F!=null))if(ae==="style")if(F){for(w in F)!F.hasOwnProperty(w)||V&&V.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in V)V.hasOwnProperty(w)&&F[w]!==V[w]&&(a||(a={}),a[w]=V[w])}else a||(g||(g=[]),g.push(ae,a)),a=V;else ae==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,F=F?F.__html:void 0,V!=null&&F!==V&&(g=g||[]).push(ae,V)):ae==="children"?typeof V!="string"&&typeof V!="number"||(g=g||[]).push(ae,""+V):ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&(o.hasOwnProperty(ae)?(V!=null&&ae==="onScroll"&&kt("scroll",n),g||F===V||(g=[])):(g=g||[]).push(ae,V))}a&&(g=g||[]).push("style",a);var ae=g;(i.updateQueue=ae)&&(i.flags|=4)}},nm=function(n,i,a,c){a!==c&&(i.flags|=4)};function Jo(n,i){if(!Ht)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function wn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function i_(n,i,a){var c=i.pendingProps;switch(su(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(i),null;case 1:return Fn(i.type)&&ja(),wn(i),null;case 3:return c=i.stateNode,Gs(),Bt(On),Bt(Mn),_u(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Za(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,vi!==null&&(qu(vi),vi=null))),Fu(n,i),wn(i),null;case 5:gu(i);var d=es(Yo.current);if(a=i.type,n!==null&&i.stateNode!=null)tm(n,i,a,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return wn(i),null}if(n=es(Ni.current),Za(i)){c=i.stateNode,a=i.type;var g=i.memoizedProps;switch(c[Di]=i,c[Vo]=g,n=(i.mode&1)!==0,a){case"dialog":kt("cancel",c),kt("close",c);break;case"iframe":case"object":case"embed":kt("load",c);break;case"video":case"audio":for(d=0;d<ko.length;d++)kt(ko[d],c);break;case"source":kt("error",c);break;case"img":case"image":case"link":kt("error",c),kt("load",c);break;case"details":kt("toggle",c);break;case"input":Pt(c,g),kt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!g.multiple},kt("invalid",c);break;case"textarea":X(c,g),kt("invalid",c)}pt(a,g),d=null;for(var w in g)if(g.hasOwnProperty(w)){var F=g[w];w==="children"?typeof F=="string"?c.textContent!==F&&(g.suppressHydrationWarning!==!0&&Ga(c.textContent,F,n),d=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(g.suppressHydrationWarning!==!0&&Ga(c.textContent,F,n),d=["children",""+F]):o.hasOwnProperty(w)&&F!=null&&w==="onScroll"&&kt("scroll",c)}switch(a){case"input":Ve(c),pe(c,g,!0);break;case"textarea":Ve(c),ye(c);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(c.onclick=Wa)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{w=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=xe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=w.createElement(a,{is:c.is}):(n=w.createElement(a),a==="select"&&(w=n,c.multiple?w.multiple=!0:c.size&&(w.size=c.size))):n=w.createElementNS(n,a),n[Di]=i,n[Vo]=c,em(n,i,!1,!1),i.stateNode=n;e:{switch(w=st(a,c),a){case"dialog":kt("cancel",n),kt("close",n),d=c;break;case"iframe":case"object":case"embed":kt("load",n),d=c;break;case"video":case"audio":for(d=0;d<ko.length;d++)kt(ko[d],n);d=c;break;case"source":kt("error",n),d=c;break;case"img":case"image":case"link":kt("error",n),kt("load",n),d=c;break;case"details":kt("toggle",n),d=c;break;case"input":Pt(n,c),d=j(n,c),kt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=fe({},c,{value:void 0}),kt("invalid",n);break;case"textarea":X(n,c),d=A(n,c),kt("invalid",n);break;default:d=c}pt(a,d),F=d;for(g in F)if(F.hasOwnProperty(g)){var V=F[g];g==="style"?rt(n,V):g==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&Ge(n,V)):g==="children"?typeof V=="string"?(a!=="textarea"||V!=="")&&dt(n,V):typeof V=="number"&&dt(n,""+V):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?V!=null&&g==="onScroll"&&kt("scroll",n):V!=null&&P(n,g,V,w))}switch(a){case"input":Ve(n),pe(n,c,!1);break;case"textarea":Ve(n),ye(n);break;case"option":c.value!=null&&n.setAttribute("value",""+ve(c.value));break;case"select":n.multiple=!!c.multiple,g=c.value,g!=null?D(n,!!c.multiple,g,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Wa)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return wn(i),null;case 6:if(n&&i.stateNode!=null)nm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=es(Yo.current),es(Ni.current),Za(i)){if(c=i.stateNode,a=i.memoizedProps,c[Di]=i,(g=c.nodeValue!==a)&&(n=$n,n!==null))switch(n.tag){case 3:Ga(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ga(c.nodeValue,a,(n.mode&1)!==0)}g&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Di]=i,i.stateNode=c}return wn(i),null;case 13:if(Bt(Vt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ht&&Kn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)sp(),ks(),i.flags|=98560,g=!1;else if(g=Za(i),c!==null&&c.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[Di]=i}else ks(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;wn(i),g=!1}else vi!==null&&(qu(vi),vi=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Vt.current&1)!==0?rn===0&&(rn=3):Zu())),i.updateQueue!==null&&(i.flags|=4),wn(i),null);case 4:return Gs(),Fu(n,i),n===null&&Bo(i.stateNode.containerInfo),wn(i),null;case 10:return fu(i.type._context),wn(i),null;case 17:return Fn(i.type)&&ja(),wn(i),null;case 19:if(Bt(Vt),g=i.memoizedState,g===null)return wn(i),null;if(c=(i.flags&128)!==0,w=g.rendering,w===null)if(c)Jo(g,!1);else{if(rn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=il(n),w!==null){for(i.flags|=128,Jo(g,!1),c=w.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)g=a,n=c,g.flags&=14680066,w=g.alternate,w===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=w.childLanes,g.lanes=w.lanes,g.child=w.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=w.memoizedProps,g.memoizedState=w.memoizedState,g.updateQueue=w.updateQueue,g.type=w.type,n=w.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ot(Vt,Vt.current&1|2),i.child}n=n.sibling}g.tail!==null&&Re()>Ys&&(i.flags|=128,c=!0,Jo(g,!1),i.lanes=4194304)}else{if(!c)if(n=il(w),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Jo(g,!0),g.tail===null&&g.tailMode==="hidden"&&!w.alternate&&!Ht)return wn(i),null}else 2*Re()-g.renderingStartTime>Ys&&a!==1073741824&&(i.flags|=128,c=!0,Jo(g,!1),i.lanes=4194304);g.isBackwards?(w.sibling=i.child,i.child=w):(a=g.last,a!==null?a.sibling=w:i.child=w,g.last=w)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=Re(),i.sibling=null,a=Vt.current,Ot(Vt,c?a&1|2:a&1),i):(wn(i),null);case 22:case 23:return Ku(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Zn&1073741824)!==0&&(wn(i),i.subtreeFlags&6&&(i.flags|=8192)):wn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function r_(n,i){switch(su(i),i.tag){case 1:return Fn(i.type)&&ja(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Gs(),Bt(On),Bt(Mn),_u(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return gu(i),null;case 13:if(Bt(Vt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ks()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Bt(Vt),null;case 4:return Gs(),null;case 10:return fu(i.type._context),null;case 22:case 23:return Ku(),null;case 24:return null;default:return null}}var dl=!1,Tn=!1,s_=typeof WeakSet=="function"?WeakSet:Set,je=null;function Xs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Yt(n,i,c)}else a.current=null}function zu(n,i,a){try{a()}catch(c){Yt(n,i,c)}}var im=!1;function o_(n,i){if(Kc=Da,n=Uh(),Vc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var w=0,F=-1,V=-1,ae=0,Te=0,Ae=n,we=null;t:for(;;){for(var He;Ae!==a||d!==0&&Ae.nodeType!==3||(F=w+d),Ae!==g||c!==0&&Ae.nodeType!==3||(V=w+c),Ae.nodeType===3&&(w+=Ae.nodeValue.length),(He=Ae.firstChild)!==null;)we=Ae,Ae=He;for(;;){if(Ae===n)break t;if(we===a&&++ae===d&&(F=w),we===g&&++Te===c&&(V=w),(He=Ae.nextSibling)!==null)break;Ae=we,we=Ae.parentNode}Ae=He}a=F===-1||V===-1?null:{start:F,end:V}}else a=null}a=a||{start:0,end:0}}else a=null;for(Zc={focusedElem:n,selectionRange:a},Da=!1,je=i;je!==null;)if(i=je,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,je=n;else for(;je!==null;){i=je;try{var Ye=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ye!==null){var $e=Ye.memoizedProps,$t=Ye.memoizedState,Q=i.stateNode,W=Q.getSnapshotBeforeUpdate(i.elementType===i.type?$e:_i(i.type,$e),$t);Q.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var te=i.stateNode.containerInfo;te.nodeType===1?te.textContent="":te.nodeType===9&&te.documentElement&&te.removeChild(te.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Pe){Yt(i,i.return,Pe)}if(n=i.sibling,n!==null){n.return=i.return,je=n;break}je=i.return}return Ye=im,im=!1,Ye}function Qo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var g=d.destroy;d.destroy=void 0,g!==void 0&&zu(i,a,g)}d=d.next}while(d!==c)}}function hl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function ku(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function rm(n){var i=n.alternate;i!==null&&(n.alternate=null,rm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Di],delete i[Vo],delete i[tu],delete i[Vv],delete i[Gv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function sm(n){return n.tag===5||n.tag===3||n.tag===4}function om(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||sm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Bu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Wa));else if(c!==4&&(n=n.child,n!==null))for(Bu(n,i,a),n=n.sibling;n!==null;)Bu(n,i,a),n=n.sibling}function Hu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Hu(n,i,a),n=n.sibling;n!==null;)Hu(n,i,a),n=n.sibling}var mn=null,xi=!1;function Ar(n,i,a){for(a=a.child;a!==null;)am(n,i,a),a=a.sibling}function am(n,i,a){if(yt&&typeof yt.onCommitFiberUnmount=="function")try{yt.onCommitFiberUnmount(bt,a)}catch{}switch(a.tag){case 5:Tn||Xs(a,i);case 6:var c=mn,d=xi;mn=null,Ar(n,i,a),mn=c,xi=d,mn!==null&&(xi?(n=mn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):mn.removeChild(a.stateNode));break;case 18:mn!==null&&(xi?(n=mn,a=a.stateNode,n.nodeType===8?eu(n.parentNode,a):n.nodeType===1&&eu(n,a),Lo(n)):eu(mn,a.stateNode));break;case 4:c=mn,d=xi,mn=a.stateNode.containerInfo,xi=!0,Ar(n,i,a),mn=c,xi=d;break;case 0:case 11:case 14:case 15:if(!Tn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var g=d,w=g.destroy;g=g.tag,w!==void 0&&((g&2)!==0||(g&4)!==0)&&zu(a,i,w),d=d.next}while(d!==c)}Ar(n,i,a);break;case 1:if(!Tn&&(Xs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(F){Yt(a,i,F)}Ar(n,i,a);break;case 21:Ar(n,i,a);break;case 22:a.mode&1?(Tn=(c=Tn)||a.memoizedState!==null,Ar(n,i,a),Tn=c):Ar(n,i,a);break;default:Ar(n,i,a)}}function lm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new s_),i.forEach(function(c){var d=m_.bind(null,n,c);a.has(c)||(a.add(c),c.then(d,d))})}}function yi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var g=n,w=i,F=w;e:for(;F!==null;){switch(F.tag){case 5:mn=F.stateNode,xi=!1;break e;case 3:mn=F.stateNode.containerInfo,xi=!0;break e;case 4:mn=F.stateNode.containerInfo,xi=!0;break e}F=F.return}if(mn===null)throw Error(t(160));am(g,w,d),mn=null,xi=!1;var V=d.alternate;V!==null&&(V.return=null),d.return=null}catch(ae){Yt(d,i,ae)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)cm(i,n),i=i.sibling}function cm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(yi(i,n),Ui(n),c&4){try{Qo(3,n,n.return),hl(3,n)}catch($e){Yt(n,n.return,$e)}try{Qo(5,n,n.return)}catch($e){Yt(n,n.return,$e)}}break;case 1:yi(i,n),Ui(n),c&512&&a!==null&&Xs(a,a.return);break;case 5:if(yi(i,n),Ui(n),c&512&&a!==null&&Xs(a,a.return),n.flags&32){var d=n.stateNode;try{dt(d,"")}catch($e){Yt(n,n.return,$e)}}if(c&4&&(d=n.stateNode,d!=null)){var g=n.memoizedProps,w=a!==null?a.memoizedProps:g,F=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{F==="input"&&g.type==="radio"&&g.name!=null&&ft(d,g),st(F,w);var ae=st(F,g);for(w=0;w<V.length;w+=2){var Te=V[w],Ae=V[w+1];Te==="style"?rt(d,Ae):Te==="dangerouslySetInnerHTML"?Ge(d,Ae):Te==="children"?dt(d,Ae):P(d,Te,Ae,ae)}switch(F){case"input":be(d,g);break;case"textarea":_e(d,g);break;case"select":var we=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!g.multiple;var He=g.value;He!=null?D(d,!!g.multiple,He,!1):we!==!!g.multiple&&(g.defaultValue!=null?D(d,!!g.multiple,g.defaultValue,!0):D(d,!!g.multiple,g.multiple?[]:"",!1))}d[Vo]=g}catch($e){Yt(n,n.return,$e)}}break;case 6:if(yi(i,n),Ui(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,g=n.memoizedProps;try{d.nodeValue=g}catch($e){Yt(n,n.return,$e)}}break;case 3:if(yi(i,n),Ui(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Lo(i.containerInfo)}catch($e){Yt(n,n.return,$e)}break;case 4:yi(i,n),Ui(n);break;case 13:yi(i,n),Ui(n),d=n.child,d.flags&8192&&(g=d.memoizedState!==null,d.stateNode.isHidden=g,!g||d.alternate!==null&&d.alternate.memoizedState!==null||(Wu=Re())),c&4&&lm(n);break;case 22:if(Te=a!==null&&a.memoizedState!==null,n.mode&1?(Tn=(ae=Tn)||Te,yi(i,n),Tn=ae):yi(i,n),Ui(n),c&8192){if(ae=n.memoizedState!==null,(n.stateNode.isHidden=ae)&&!Te&&(n.mode&1)!==0)for(je=n,Te=n.child;Te!==null;){for(Ae=je=Te;je!==null;){switch(we=je,He=we.child,we.tag){case 0:case 11:case 14:case 15:Qo(4,we,we.return);break;case 1:Xs(we,we.return);var Ye=we.stateNode;if(typeof Ye.componentWillUnmount=="function"){c=we,a=we.return;try{i=c,Ye.props=i.memoizedProps,Ye.state=i.memoizedState,Ye.componentWillUnmount()}catch($e){Yt(c,a,$e)}}break;case 5:Xs(we,we.return);break;case 22:if(we.memoizedState!==null){dm(Ae);continue}}He!==null?(He.return=we,je=He):dm(Ae)}Te=Te.sibling}e:for(Te=null,Ae=n;;){if(Ae.tag===5){if(Te===null){Te=Ae;try{d=Ae.stateNode,ae?(g=d.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(F=Ae.stateNode,V=Ae.memoizedProps.style,w=V!=null&&V.hasOwnProperty("display")?V.display:null,F.style.display=Ke("display",w))}catch($e){Yt(n,n.return,$e)}}}else if(Ae.tag===6){if(Te===null)try{Ae.stateNode.nodeValue=ae?"":Ae.memoizedProps}catch($e){Yt(n,n.return,$e)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===n)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===n)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===n)break e;Te===Ae&&(Te=null),Ae=Ae.return}Te===Ae&&(Te=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:yi(i,n),Ui(n),c&4&&lm(n);break;case 21:break;default:yi(i,n),Ui(n)}}function Ui(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(sm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(dt(d,""),c.flags&=-33);var g=om(n);Hu(n,g,d);break;case 3:case 4:var w=c.stateNode.containerInfo,F=om(n);Bu(n,F,w);break;default:throw Error(t(161))}}catch(V){Yt(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function a_(n,i,a){je=n,um(n)}function um(n,i,a){for(var c=(n.mode&1)!==0;je!==null;){var d=je,g=d.child;if(d.tag===22&&c){var w=d.memoizedState!==null||dl;if(!w){var F=d.alternate,V=F!==null&&F.memoizedState!==null||Tn;F=dl;var ae=Tn;if(dl=w,(Tn=V)&&!ae)for(je=d;je!==null;)w=je,V=w.child,w.tag===22&&w.memoizedState!==null?hm(d):V!==null?(V.return=w,je=V):hm(d);for(;g!==null;)je=g,um(g),g=g.sibling;je=d,dl=F,Tn=ae}fm(n)}else(d.subtreeFlags&8772)!==0&&g!==null?(g.return=d,je=g):fm(n)}}function fm(n){for(;je!==null;){var i=je;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Tn||hl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Tn)if(a===null)c.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:_i(i.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&dp(i,g,c);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}dp(i,w,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&a.focus();break;case"img":V.src&&(a.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ae=i.alternate;if(ae!==null){var Te=ae.memoizedState;if(Te!==null){var Ae=Te.dehydrated;Ae!==null&&Lo(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Tn||i.flags&512&&ku(i)}catch(we){Yt(i,i.return,we)}}if(i===n){je=null;break}if(a=i.sibling,a!==null){a.return=i.return,je=a;break}je=i.return}}function dm(n){for(;je!==null;){var i=je;if(i===n){je=null;break}var a=i.sibling;if(a!==null){a.return=i.return,je=a;break}je=i.return}}function hm(n){for(;je!==null;){var i=je;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{hl(4,i)}catch(V){Yt(i,a,V)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(V){Yt(i,d,V)}}var g=i.return;try{ku(i)}catch(V){Yt(i,g,V)}break;case 5:var w=i.return;try{ku(i)}catch(V){Yt(i,w,V)}}}catch(V){Yt(i,i.return,V)}if(i===n){je=null;break}var F=i.sibling;if(F!==null){F.return=i.return,je=F;break}je=i.return}}var l_=Math.ceil,pl=T.ReactCurrentDispatcher,Vu=T.ReactCurrentOwner,ai=T.ReactCurrentBatchConfig,wt=0,un=null,Zt=null,gn=0,Zn=0,js=Sr(0),rn=0,ea=null,ns=0,ml=0,Gu=0,ta=null,kn=null,Wu=0,Ys=1/0,Qi=null,gl=!1,Xu=null,Cr=null,vl=!1,br=null,_l=0,na=0,ju=null,xl=-1,yl=0;function Ln(){return(wt&6)!==0?Re():xl!==-1?xl:xl=Re()}function Rr(n){return(n.mode&1)===0?1:(wt&2)!==0&&gn!==0?gn&-gn:Xv.transition!==null?(yl===0&&(yl=Rn()),yl):(n=Lt,n!==0||(n=window.event,n=n===void 0?16:mh(n.type)),n)}function Si(n,i,a,c){if(50<na)throw na=0,ju=null,Error(t(185));Un(n,a,c),((wt&2)===0||n!==un)&&(n===un&&((wt&2)===0&&(ml|=a),rn===4&&Pr(n,gn)),Bn(n,c),a===1&&wt===0&&(i.mode&1)===0&&(Ys=Re()+500,qa&&Er()))}function Bn(n,i){var a=n.callbackNode;ti(n,i);var c=Li(n,n===un?gn:0);if(c===0)a!==null&&ce(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ce(a),i===1)n.tag===0?Wv(mm.bind(null,n)):ep(mm.bind(null,n)),Bv(function(){(wt&6)===0&&Er()}),a=null;else{switch(ah(c)){case 1:a=qe;break;case 4:a=ot;break;case 16:a=ct;break;case 536870912:a=St;break;default:a=ct}a=Em(a,pm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function pm(n,i){if(xl=-1,yl=0,(wt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(qs()&&n.callbackNode!==a)return null;var c=Li(n,n===un?gn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Sl(n,c);else{i=c;var d=wt;wt|=2;var g=vm();(un!==n||gn!==i)&&(Qi=null,Ys=Re()+500,rs(n,i));do try{f_();break}catch(F){gm(n,F)}while(!0);uu(),pl.current=g,wt=d,Zt!==null?i=0:(un=null,gn=0,i=rn)}if(i!==0){if(i===2&&(d=Xi(n),d!==0&&(c=d,i=Yu(n,d))),i===1)throw a=ea,rs(n,0),Pr(n,c),Bn(n,Re()),a;if(i===6)Pr(n,c);else{if(d=n.current.alternate,(c&30)===0&&!c_(d)&&(i=Sl(n,c),i===2&&(g=Xi(n),g!==0&&(c=g,i=Yu(n,g))),i===1))throw a=ea,rs(n,0),Pr(n,c),Bn(n,Re()),a;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:ss(n,kn,Qi);break;case 3:if(Pr(n,c),(c&130023424)===c&&(i=Wu+500-Re(),10<i)){if(Li(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){Ln(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Qc(ss.bind(null,n,kn,Qi),i);break}ss(n,kn,Qi);break;case 4:if(Pr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var w=31-ht(c);g=1<<w,w=i[w],w>d&&(d=w),c&=~g}if(c=d,c=Re()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*l_(c/1960))-c,10<c){n.timeoutHandle=Qc(ss.bind(null,n,kn,Qi),c);break}ss(n,kn,Qi);break;case 5:ss(n,kn,Qi);break;default:throw Error(t(329))}}}return Bn(n,Re()),n.callbackNode===a?pm.bind(null,n):null}function Yu(n,i){var a=ta;return n.current.memoizedState.isDehydrated&&(rs(n,i).flags|=256),n=Sl(n,i),n!==2&&(i=kn,kn=a,i!==null&&qu(i)),n}function qu(n){kn===null?kn=n:kn.push.apply(kn,n)}function c_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],g=d.getSnapshot;d=d.value;try{if(!gi(g(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Pr(n,i){for(i&=~Gu,i&=~ml,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ht(i),c=1<<a;n[a]=-1,i&=~c}}function mm(n){if((wt&6)!==0)throw Error(t(327));qs();var i=Li(n,0);if((i&1)===0)return Bn(n,Re()),null;var a=Sl(n,i);if(n.tag!==0&&a===2){var c=Xi(n);c!==0&&(i=c,a=Yu(n,c))}if(a===1)throw a=ea,rs(n,0),Pr(n,i),Bn(n,Re()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ss(n,kn,Qi),Bn(n,Re()),null}function $u(n,i){var a=wt;wt|=1;try{return n(i)}finally{wt=a,wt===0&&(Ys=Re()+500,qa&&Er())}}function is(n){br!==null&&br.tag===0&&(wt&6)===0&&qs();var i=wt;wt|=1;var a=ai.transition,c=Lt;try{if(ai.transition=null,Lt=1,n)return n()}finally{Lt=c,ai.transition=a,wt=i,(wt&6)===0&&Er()}}function Ku(){Zn=js.current,Bt(js)}function rs(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,kv(a)),Zt!==null)for(a=Zt.return;a!==null;){var c=a;switch(su(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&ja();break;case 3:Gs(),Bt(On),Bt(Mn),_u();break;case 5:gu(c);break;case 4:Gs();break;case 13:Bt(Vt);break;case 19:Bt(Vt);break;case 10:fu(c.type._context);break;case 22:case 23:Ku()}a=a.return}if(un=n,Zt=n=Lr(n.current,null),gn=Zn=i,rn=0,ea=null,Gu=ml=ns=0,kn=ta=null,Qr!==null){for(i=0;i<Qr.length;i++)if(a=Qr[i],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,g=a.pending;if(g!==null){var w=g.next;g.next=d,c.next=w}a.pending=c}Qr=null}return n}function gm(n,i){do{var a=Zt;try{if(uu(),rl.current=ll,sl){for(var c=Gt.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}sl=!1}if(ts=0,cn=nn=Gt=null,qo=!1,$o=0,Vu.current=null,a===null||a.return===null){rn=1,ea=i,Zt=null;break}e:{var g=n,w=a.return,F=a,V=i;if(i=gn,F.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var ae=V,Te=F,Ae=Te.tag;if((Te.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var we=Te.alternate;we?(Te.updateQueue=we.updateQueue,Te.memoizedState=we.memoizedState,Te.lanes=we.lanes):(Te.updateQueue=null,Te.memoizedState=null)}var He=Hp(w);if(He!==null){He.flags&=-257,Vp(He,w,F,g,i),He.mode&1&&Bp(g,ae,i),i=He,V=ae;var Ye=i.updateQueue;if(Ye===null){var $e=new Set;$e.add(V),i.updateQueue=$e}else Ye.add(V);break e}else{if((i&1)===0){Bp(g,ae,i),Zu();break e}V=Error(t(426))}}else if(Ht&&F.mode&1){var $t=Hp(w);if($t!==null){($t.flags&65536)===0&&($t.flags|=256),Vp($t,w,F,g,i),lu(Ws(V,F));break e}}g=V=Ws(V,F),rn!==4&&(rn=2),ta===null?ta=[g]:ta.push(g),g=w;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var Q=zp(g,V,i);fp(g,Q);break e;case 1:F=V;var W=g.type,te=g.stateNode;if((g.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||te!==null&&typeof te.componentDidCatch=="function"&&(Cr===null||!Cr.has(te)))){g.flags|=65536,i&=-i,g.lanes|=i;var Pe=kp(g,F,i);fp(g,Pe);break e}}g=g.return}while(g!==null)}xm(a)}catch(Qe){i=Qe,Zt===a&&a!==null&&(Zt=a=a.return);continue}break}while(!0)}function vm(){var n=pl.current;return pl.current=ll,n===null?ll:n}function Zu(){(rn===0||rn===3||rn===2)&&(rn=4),un===null||(ns&268435455)===0&&(ml&268435455)===0||Pr(un,gn)}function Sl(n,i){var a=wt;wt|=2;var c=vm();(un!==n||gn!==i)&&(Qi=null,rs(n,i));do try{u_();break}catch(d){gm(n,d)}while(!0);if(uu(),wt=a,pl.current=c,Zt!==null)throw Error(t(261));return un=null,gn=0,rn}function u_(){for(;Zt!==null;)_m(Zt)}function f_(){for(;Zt!==null&&!K();)_m(Zt)}function _m(n){var i=Mm(n.alternate,n,Zn);n.memoizedProps=n.pendingProps,i===null?xm(n):Zt=i,Vu.current=null}function xm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=i_(a,i,Zn),a!==null){Zt=a;return}}else{if(a=r_(a,i),a!==null){a.flags&=32767,Zt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{rn=6,Zt=null;return}}if(i=i.sibling,i!==null){Zt=i;return}Zt=i=n}while(i!==null);rn===0&&(rn=5)}function ss(n,i,a){var c=Lt,d=ai.transition;try{ai.transition=null,Lt=1,d_(n,i,a,c)}finally{ai.transition=d,Lt=c}return null}function d_(n,i,a,c){do qs();while(br!==null);if((wt&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=a.lanes|a.childLanes;if(Ra(n,g),n===un&&(Zt=un=null,gn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||vl||(vl=!0,Em(ct,function(){return qs(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=ai.transition,ai.transition=null;var w=Lt;Lt=1;var F=wt;wt|=4,Vu.current=null,o_(n,a),cm(a,n),Dv(Zc),Da=!!Kc,Zc=Kc=null,n.current=a,a_(a),Le(),wt=F,Lt=w,ai.transition=g}else n.current=a;if(vl&&(vl=!1,br=n,_l=d),g=n.pendingLanes,g===0&&(Cr=null),yn(a.stateNode),Bn(n,Re()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(gl)throw gl=!1,n=Xu,Xu=null,n;return(_l&1)!==0&&n.tag!==0&&qs(),g=n.pendingLanes,(g&1)!==0?n===ju?na++:(na=0,ju=n):na=0,Er(),null}function qs(){if(br!==null){var n=ah(_l),i=ai.transition,a=Lt;try{if(ai.transition=null,Lt=16>n?16:n,br===null)var c=!1;else{if(n=br,br=null,_l=0,(wt&6)!==0)throw Error(t(331));var d=wt;for(wt|=4,je=n.current;je!==null;){var g=je,w=g.child;if((je.flags&16)!==0){var F=g.deletions;if(F!==null){for(var V=0;V<F.length;V++){var ae=F[V];for(je=ae;je!==null;){var Te=je;switch(Te.tag){case 0:case 11:case 15:Qo(8,Te,g)}var Ae=Te.child;if(Ae!==null)Ae.return=Te,je=Ae;else for(;je!==null;){Te=je;var we=Te.sibling,He=Te.return;if(rm(Te),Te===ae){je=null;break}if(we!==null){we.return=He,je=we;break}je=He}}}var Ye=g.alternate;if(Ye!==null){var $e=Ye.child;if($e!==null){Ye.child=null;do{var $t=$e.sibling;$e.sibling=null,$e=$t}while($e!==null)}}je=g}}if((g.subtreeFlags&2064)!==0&&w!==null)w.return=g,je=w;else e:for(;je!==null;){if(g=je,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Qo(9,g,g.return)}var Q=g.sibling;if(Q!==null){Q.return=g.return,je=Q;break e}je=g.return}}var W=n.current;for(je=W;je!==null;){w=je;var te=w.child;if((w.subtreeFlags&2064)!==0&&te!==null)te.return=w,je=te;else e:for(w=W;je!==null;){if(F=je,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:hl(9,F)}}catch(Qe){Yt(F,F.return,Qe)}if(F===w){je=null;break e}var Pe=F.sibling;if(Pe!==null){Pe.return=F.return,je=Pe;break e}je=F.return}}if(wt=d,Er(),yt&&typeof yt.onPostCommitFiberRoot=="function")try{yt.onPostCommitFiberRoot(bt,n)}catch{}c=!0}return c}finally{Lt=a,ai.transition=i}}return!1}function ym(n,i,a){i=Ws(a,i),i=zp(n,i,1),n=Tr(n,i,1),i=Ln(),n!==null&&(Un(n,1,i),Bn(n,i))}function Yt(n,i,a){if(n.tag===3)ym(n,n,a);else for(;i!==null;){if(i.tag===3){ym(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Cr===null||!Cr.has(c))){n=Ws(a,n),n=kp(i,n,1),i=Tr(i,n,1),n=Ln(),i!==null&&(Un(i,1,n),Bn(i,n));break}}i=i.return}}function h_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Ln(),n.pingedLanes|=n.suspendedLanes&a,un===n&&(gn&a)===a&&(rn===4||rn===3&&(gn&130023424)===gn&&500>Re()-Wu?rs(n,0):Gu|=a),Bn(n,i)}function Sm(n,i){i===0&&((n.mode&1)===0?i=1:(i=mi,mi<<=1,(mi&130023424)===0&&(mi=4194304)));var a=Ln();n=Ki(n,i),n!==null&&(Un(n,i,a),Bn(n,a))}function p_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Sm(n,a)}function m_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Sm(n,a)}var Mm;Mm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||On.current)zn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return zn=!1,n_(n,i,a);zn=(n.flags&131072)!==0}else zn=!1,Ht&&(i.flags&1048576)!==0&&tp(i,Ka,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;fl(n,i),n=i.pendingProps;var d=Os(i,Mn.current);Vs(i,a),d=Su(null,i,c,n,d,a);var g=Mu();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(g=!0,Ya(i)):g=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,pu(i),d.updater=cl,i.stateNode=d,d._reactInternals=i,bu(i,c,n,a),i=Du(null,i,c,!0,g,a)):(i.tag=0,Ht&&g&&ru(i),Pn(null,i,d,a),i=i.child),i;case 16:c=i.elementType;e:{switch(fl(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=v_(c),n=_i(c,n),d){case 0:i=Lu(null,i,c,n,a);break e;case 1:i=qp(null,i,c,n,a);break e;case 11:i=Gp(null,i,c,n,a);break e;case 14:i=Wp(null,i,c,_i(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:_i(c,d),Lu(n,i,c,d,a);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:_i(c,d),qp(n,i,c,d,a);case 3:e:{if($p(i),n===null)throw Error(t(387));c=i.pendingProps,g=i.memoizedState,d=g.element,up(n,i),nl(i,c,null,a);var w=i.memoizedState;if(c=w.element,g.isDehydrated)if(g={element:c,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){d=Ws(Error(t(423)),i),i=Kp(n,i,c,a,d);break e}else if(c!==d){d=Ws(Error(t(424)),i),i=Kp(n,i,c,a,d);break e}else for(Kn=yr(i.stateNode.containerInfo.firstChild),$n=i,Ht=!0,vi=null,a=lp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ks(),c===d){i=Ji(n,i,a);break e}Pn(n,i,c,a)}i=i.child}return i;case 5:return hp(i),n===null&&au(i),c=i.type,d=i.pendingProps,g=n!==null?n.memoizedProps:null,w=d.children,Jc(c,d)?w=null:g!==null&&Jc(c,g)&&(i.flags|=32),Yp(n,i),Pn(n,i,w,a),i.child;case 6:return n===null&&au(i),null;case 13:return Zp(n,i,a);case 4:return mu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Bs(i,null,c,a):Pn(n,i,c,a),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:_i(c,d),Gp(n,i,c,d,a);case 7:return Pn(n,i,i.pendingProps,a),i.child;case 8:return Pn(n,i,i.pendingProps.children,a),i.child;case 12:return Pn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,g=i.memoizedProps,w=d.value,Ot(Qa,c._currentValue),c._currentValue=w,g!==null)if(gi(g.value,w)){if(g.children===d.children&&!On.current){i=Ji(n,i,a);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var F=g.dependencies;if(F!==null){w=g.child;for(var V=F.firstContext;V!==null;){if(V.context===c){if(g.tag===1){V=Zi(-1,a&-a),V.tag=2;var ae=g.updateQueue;if(ae!==null){ae=ae.shared;var Te=ae.pending;Te===null?V.next=V:(V.next=Te.next,Te.next=V),ae.pending=V}}g.lanes|=a,V=g.alternate,V!==null&&(V.lanes|=a),du(g.return,a,i),F.lanes|=a;break}V=V.next}}else if(g.tag===10)w=g.type===i.type?null:g.child;else if(g.tag===18){if(w=g.return,w===null)throw Error(t(341));w.lanes|=a,F=w.alternate,F!==null&&(F.lanes|=a),du(w,a,i),w=g.sibling}else w=g.child;if(w!==null)w.return=g;else for(w=g;w!==null;){if(w===i){w=null;break}if(g=w.sibling,g!==null){g.return=w.return,w=g;break}w=w.return}g=w}Pn(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,Vs(i,a),d=si(d),c=c(d),i.flags|=1,Pn(n,i,c,a),i.child;case 14:return c=i.type,d=_i(c,i.pendingProps),d=_i(c.type,d),Wp(n,i,c,d,a);case 15:return Xp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:_i(c,d),fl(n,i),i.tag=1,Fn(c)?(n=!0,Ya(i)):n=!1,Vs(i,a),Op(i,c,d),bu(i,c,d,a),Du(null,i,c,!0,n,a);case 19:return Qp(n,i,a);case 22:return jp(n,i,a)}throw Error(t(156,i.tag))};function Em(n,i){return le(n,i)}function g_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(n,i,a,c){return new g_(n,i,a,c)}function Ju(n){return n=n.prototype,!(!n||!n.isReactComponent)}function v_(n){if(typeof n=="function")return Ju(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Z)return 11;if(n===ue)return 14}return 2}function Lr(n,i){var a=n.alternate;return a===null?(a=li(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Ml(n,i,a,c,d,g){var w=2;if(c=n,typeof n=="function")Ju(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case U:return os(a.children,d,g,i);case k:w=8,d|=8;break;case R:return n=li(12,a,i,d|2),n.elementType=R,n.lanes=g,n;case Y:return n=li(13,a,i,d),n.elementType=Y,n.lanes=g,n;case re:return n=li(19,a,i,d),n.elementType=re,n.lanes=g,n;case he:return El(a,d,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:w=10;break e;case B:w=9;break e;case Z:w=11;break e;case ue:w=14;break e;case ee:w=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=li(w,a,i,d),i.elementType=n,i.type=c,i.lanes=g,i}function os(n,i,a,c){return n=li(7,n,c,i),n.lanes=a,n}function El(n,i,a,c){return n=li(22,n,c,i),n.elementType=he,n.lanes=a,n.stateNode={isHidden:!1},n}function Qu(n,i,a){return n=li(6,n,null,i),n.lanes=a,n}function ef(n,i,a){return i=li(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function __(n,i,a,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ni(0),this.expirationTimes=ni(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ni(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function tf(n,i,a,c,d,g,w,F,V){return n=new __(n,i,a,F,V),i===1?(i=1,g===!0&&(i|=8)):i=0,g=li(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},pu(g),n}function x_(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function wm(n){if(!n)return Mr;n=n._reactInternals;e:{if(Pi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Fn(a))return Jh(n,a,i)}return i}function Tm(n,i,a,c,d,g,w,F,V){return n=tf(a,c,!0,n,d,g,w,F,V),n.context=wm(null),a=n.current,c=Ln(),d=Rr(a),g=Zi(c,d),g.callback=i??null,Tr(a,g,d),n.current.lanes=d,Un(n,d,c),Bn(n,c),n}function wl(n,i,a,c){var d=i.current,g=Ln(),w=Rr(d);return a=wm(a),i.context===null?i.context=a:i.pendingContext=a,i=Zi(g,w),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Tr(d,i,w),n!==null&&(Si(n,d,w,g),tl(n,d,w)),w}function Tl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Am(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function nf(n,i){Am(n,i),(n=n.alternate)&&Am(n,i)}function y_(){return null}var Cm=typeof reportError=="function"?reportError:function(n){console.error(n)};function rf(n){this._internalRoot=n}Al.prototype.render=rf.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));wl(n,i,null,null)},Al.prototype.unmount=rf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;is(function(){wl(null,n,null,null)}),i[ji]=null}};function Al(n){this._internalRoot=n}Al.prototype.unstable_scheduleHydration=function(n){if(n){var i=uh();n={blockedOn:null,target:n,priority:i};for(var a=0;a<vr.length&&i!==0&&i<vr[a].priority;a++);vr.splice(a,0,n),a===0&&hh(n)}};function sf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Cl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function bm(){}function S_(n,i,a,c,d){if(d){if(typeof c=="function"){var g=c;c=function(){var ae=Tl(w);g.call(ae)}}var w=Tm(i,c,n,0,null,!1,!1,"",bm);return n._reactRootContainer=w,n[ji]=w.current,Bo(n.nodeType===8?n.parentNode:n),is(),w}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var F=c;c=function(){var ae=Tl(V);F.call(ae)}}var V=tf(n,0,!1,null,null,!1,!1,"",bm);return n._reactRootContainer=V,n[ji]=V.current,Bo(n.nodeType===8?n.parentNode:n),is(function(){wl(i,V,a,c)}),V}function bl(n,i,a,c,d){var g=a._reactRootContainer;if(g){var w=g;if(typeof d=="function"){var F=d;d=function(){var V=Tl(w);F.call(V)}}wl(i,w,n,d)}else w=S_(a,i,n,d,c);return Tl(w)}lh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=tn(i.pendingLanes);a!==0&&(bc(i,a|1),Bn(i,Re()),(wt&6)===0&&(Ys=Re()+500,Er()))}break;case 13:is(function(){var c=Ki(n,1);if(c!==null){var d=Ln();Si(c,n,1,d)}}),nf(n,1)}},Rc=function(n){if(n.tag===13){var i=Ki(n,134217728);if(i!==null){var a=Ln();Si(i,n,134217728,a)}nf(n,134217728)}},ch=function(n){if(n.tag===13){var i=Rr(n),a=Ki(n,i);if(a!==null){var c=Ln();Si(a,n,i,c)}nf(n,i)}},uh=function(){return Lt},fh=function(n,i){var a=Lt;try{return Lt=n,i()}finally{Lt=a}},ie=function(n,i,a){switch(i){case"input":if(be(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var d=Xa(c);if(!d)throw Error(t(90));tt(c),be(c,d)}}}break;case"textarea":_e(n,a);break;case"select":i=a.value,i!=null&&D(n,!!a.multiple,i,!1)}},zt=$u,en=is;var M_={usingClientEntryPoint:!1,Events:[Go,Is,Xa,Fe,lt,$u]},ia={findFiberByHostInstance:$r,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},E_={bundleType:ia.bundleType,version:ia.version,rendererPackageName:ia.rendererPackageName,rendererConfig:ia.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=L(n),n===null?null:n.stateNode},findFiberByHostInstance:ia.findFiberByHostInstance||y_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Rl.isDisabled&&Rl.supportsFiber)try{bt=Rl.inject(E_),yt=Rl}catch{}}return Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=M_,Hn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!sf(i))throw Error(t(200));return x_(n,i,null,a)},Hn.createRoot=function(n,i){if(!sf(n))throw Error(t(299));var a=!1,c="",d=Cm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=tf(n,1,!1,null,null,a,!1,c,d),n[ji]=i.current,Bo(n.nodeType===8?n.parentNode:n),new rf(i)},Hn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=L(i),n=n===null?null:n.stateNode,n},Hn.flushSync=function(n){return is(n)},Hn.hydrate=function(n,i,a){if(!Cl(i))throw Error(t(200));return bl(null,n,i,!0,a)},Hn.hydrateRoot=function(n,i,a){if(!sf(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,g="",w=Cm;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=Tm(i,null,n,1,a??null,d,!1,g,w),n[ji]=i.current,Bo(n),c)for(n=0;n<c.length;n++)a=c[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new Al(i)},Hn.render=function(n,i,a){if(!Cl(i))throw Error(t(200));return bl(null,n,i,!1,a)},Hn.unmountComponentAtNode=function(n){if(!Cl(n))throw Error(t(40));return n._reactRootContainer?(is(function(){bl(null,null,n,!1,function(){n._reactRootContainer=null,n[ji]=null})}),!0):!1},Hn.unstable_batchedUpdates=$u,Hn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Cl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return bl(n,i,a,!1,c)},Hn.version="18.3.1-next-f1338f8080-20240426",Hn}var Om;function D_(){if(Om)return lf.exports;Om=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),lf.exports=L_(),lf.exports}var Fm;function N_(){if(Fm)return Pl;Fm=1;var s=D_();return Pl.createRoot=s.createRoot,Pl.hydrateRoot=s.hydrateRoot,Pl}var I_=N_();const U_=rg(I_);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),sg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var F_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=ut.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...f},h)=>ut.createElement("svg",{ref:h,...F_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:sg("lucide",o),...f},[...u.map(([p,m])=>ut.createElement(p,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ei=(s,e)=>{const t=ut.forwardRef(({className:r,...o},l)=>ut.createElement(z_,{ref:l,iconNode:e,className:sg(`lucide-${O_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=ei("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=ei("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=ei("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=ei("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=ei("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=ei("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=ei("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=ei("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=ei("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=ei("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=ei("Video",[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=ei("WifiOff",[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=ei("Wifi",[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vd="170",ho={ROTATE:0,DOLLY:1,PAN:2},co={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},J_=0,zm=1,Q_=2,og=1,ex=2,sr=3,Xr=0,Xn=1,Wn=2,Gr=0,po=1,Ai=2,km=3,Bm=4,tx=5,ps=100,nx=101,ix=102,rx=103,sx=104,ox=200,ax=201,lx=202,cx=203,Jf=204,Qf=205,ux=206,fx=207,dx=208,hx=209,px=210,mx=211,gx=212,vx=213,_x=214,ed=0,td=1,nd=2,_o=3,id=4,rd=5,sd=6,od=7,ag=0,xx=1,yx=2,Wr=0,Sx=1,Mx=2,Ex=3,lg=4,wx=5,Tx=6,Ax=7,cg=300,xo=301,yo=302,ad=303,ld=304,Sc=306,cd=1e3,gs=1001,ud=1002,bi=1003,Cx=1004,Ll=1005,Bi=1006,ff=1007,vs=1008,ur=1009,ug=1010,fg=1011,xa=1012,Gd=1013,ys=1014,or=1015,Sa=1016,Wd=1017,Xd=1018,So=1020,dg=35902,hg=1021,pg=1022,Ci=1023,mg=1024,gg=1025,mo=1026,Mo=1027,vg=1028,jd=1029,_g=1030,Yd=1031,qd=1033,uc=33776,fc=33777,dc=33778,hc=33779,fd=35840,dd=35841,hd=35842,pd=35843,md=36196,gd=37492,vd=37496,_d=37808,xd=37809,yd=37810,Sd=37811,Md=37812,Ed=37813,wd=37814,Td=37815,Ad=37816,Cd=37817,bd=37818,Rd=37819,Pd=37820,Ld=37821,pc=36492,Dd=36494,Nd=36495,xg=36283,Id=36284,Ud=36285,Od=36286,bx=3200,Rx=3201,Px=0,Lx=1,Br="",ui="srgb",wo="srgb-linear",Mc="linear",Nt="srgb",$s=7680,Hm=519,Dx=512,Nx=513,Ix=514,yg=515,Ux=516,Ox=517,Fx=518,zx=519,Fd=35044,Vm="300 es",ar=2e3,vc=2001;class Es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gm=1234567;const go=Math.PI/180,ya=180/Math.PI;function lr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]).toLowerCase()}function Qt(s,e,t){return Math.max(e,Math.min(t,s))}function $d(s,e){return(s%e+e)%e}function kx(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function Bx(s,e,t){return s!==e?(t-s)/(e-s):0}function pa(s,e,t){return(1-t)*s+t*e}function Hx(s,e,t,r){return pa(s,e,1-Math.exp(-t*r))}function Vx(s,e=1){return e-Math.abs($d(s,e*2)-e)}function Gx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Wx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Xx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function jx(s,e){return s+Math.random()*(e-s)}function Yx(s){return s*(.5-Math.random())}function qx(s){s!==void 0&&(Gm=s);let e=Gm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $x(s){return s*go}function Kx(s){return s*ya}function Zx(s){return(s&s-1)===0&&s!==0}function Jx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Qx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ey(s,e,t,r,o){const l=Math.cos,u=Math.sin,f=l(t/2),h=u(t/2),p=l((e+r)/2),m=u((e+r)/2),v=l((e-r)/2),x=u((e-r)/2),S=l((r-e)/2),M=u((r-e)/2);switch(o){case"XYX":s.set(f*m,h*v,h*x,f*p);break;case"YZY":s.set(h*x,f*m,h*v,f*p);break;case"ZXZ":s.set(h*v,h*x,f*m,f*p);break;case"XZX":s.set(f*m,h*M,h*S,f*p);break;case"YXY":s.set(h*S,f*m,h*M,f*p);break;case"ZYZ":s.set(h*M,h*S,f*m,f*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Ti(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Sg={DEG2RAD:go,RAD2DEG:ya,generateUUID:lr,clamp:Qt,euclideanModulo:$d,mapLinear:kx,inverseLerp:Bx,lerp:pa,damp:Hx,pingpong:Vx,smoothstep:Gx,smootherstep:Wx,randInt:Xx,randFloat:jx,randFloatSpread:Yx,seededRandom:qx,degToRad:$x,radToDeg:Kx,isPowerOfTwo:Zx,ceilPowerOfTwo:Jx,floorPowerOfTwo:Qx,setQuaternionFromProperEuler:ey,normalize:Dt,denormalize:Ti};class ke{constructor(e=0,t=0){ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Qt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mt{constructor(e,t,r,o,l,u,f,h,p){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,h,p)}set(e,t,r,o,l,u,f,h,p){const m=this.elements;return m[0]=e,m[1]=o,m[2]=f,m[3]=t,m[4]=l,m[5]=h,m[6]=r,m[7]=u,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[3],h=r[6],p=r[1],m=r[4],v=r[7],x=r[2],S=r[5],M=r[8],E=o[0],y=o[3],_=o[6],b=o[1],P=o[4],T=o[7],H=o[2],N=o[5],U=o[8];return l[0]=u*E+f*b+h*H,l[3]=u*y+f*P+h*N,l[6]=u*_+f*T+h*U,l[1]=p*E+m*b+v*H,l[4]=p*y+m*P+v*N,l[7]=p*_+m*T+v*U,l[2]=x*E+S*b+M*H,l[5]=x*y+S*P+M*N,l[8]=x*_+S*T+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],m=e[8];return t*u*m-t*f*p-r*l*m+r*f*h+o*l*p-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],m=e[8],v=m*u-f*p,x=f*h-m*l,S=p*l-u*h,M=t*v+r*x+o*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=v*E,e[1]=(o*p-m*r)*E,e[2]=(f*r-o*u)*E,e[3]=x*E,e[4]=(m*t-o*h)*E,e[5]=(o*l-f*t)*E,e[6]=S*E,e[7]=(r*h-p*t)*E,e[8]=(u*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,f){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*u+p*f)+u+e,-o*p,o*h,-o*(-p*u+h*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(df.makeScale(e,t)),this}rotate(e){return this.premultiply(df.makeRotation(-e)),this}translate(e,t){return this.premultiply(df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const df=new mt;function Mg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _c(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ty(){const s=_c("canvas");return s.style.display="block",s}const Wm={};function fa(s){s in Wm||(Wm[s]=!0,console.warn(s))}function ny(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function iy(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ry(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Tt={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Nt&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Nt&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Br?Mc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function cr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Xm=[.64,.33,.3,.6,.15,.06],jm=[.2126,.7152,.0722],Ym=[.3127,.329],qm=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$m=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt.define({[wo]:{primaries:Xm,whitePoint:Ym,transfer:Mc,toXYZ:qm,fromXYZ:$m,luminanceCoefficients:jm,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:Xm,whitePoint:Ym,transfer:Nt,toXYZ:qm,fromXYZ:$m,luminanceCoefficients:jm,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}});let Ks;class sy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ks===void 0&&(Ks=_c("canvas")),Ks.width=e.width,Ks.height=e.height;const r=Ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_c("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=cr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(cr(t[r]/255)*255):t[r]=cr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oy=0;class Eg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=lr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push(hf(o[u].image)):l.push(hf(o[u]))}else l=hf(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function hf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ay=0;class jn extends Es{constructor(e=jn.DEFAULT_IMAGE,t=jn.DEFAULT_MAPPING,r=gs,o=gs,l=Bi,u=vs,f=Ci,h=ur,p=jn.DEFAULT_ANISOTROPY,m=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=lr(),this.name="",this.source=new Eg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=h,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cd:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cd:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=cg;jn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,r=0,o=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,p=h[0],m=h[4],v=h[8],x=h[1],S=h[5],M=h[9],E=h[2],y=h[6],_=h[10];if(Math.abs(m-x)<.01&&Math.abs(v-E)<.01&&Math.abs(M-y)<.01){if(Math.abs(m+x)<.1&&Math.abs(v+E)<.1&&Math.abs(M+y)<.1&&Math.abs(p+S+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(p+1)/2,T=(S+1)/2,H=(_+1)/2,N=(m+x)/4,U=(v+E)/4,k=(M+y)/4;return P>T&&P>H?P<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(P),o=N/r,l=U/r):T>H?T<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(T),r=N/o,l=k/o):H<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(H),r=U/l,o=k/l),this.set(r,o,l,t),this}let b=Math.sqrt((y-M)*(y-M)+(v-E)*(v-E)+(x-m)*(x-m));return Math.abs(b)<.001&&(b=1),this.x=(y-M)/b,this.y=(v-E)/b,this.z=(x-m)/b,this.w=Math.acos((p+S+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ly extends Es{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new jn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=l.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Eg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ss extends ly{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class wg extends jn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cy extends jn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=bi,this.minFilter=bi,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ms{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,f){let h=r[o+0],p=r[o+1],m=r[o+2],v=r[o+3];const x=l[u+0],S=l[u+1],M=l[u+2],E=l[u+3];if(f===0){e[t+0]=h,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(f===1){e[t+0]=x,e[t+1]=S,e[t+2]=M,e[t+3]=E;return}if(v!==E||h!==x||p!==S||m!==M){let y=1-f;const _=h*x+p*S+m*M+v*E,b=_>=0?1:-1,P=1-_*_;if(P>Number.EPSILON){const H=Math.sqrt(P),N=Math.atan2(H,_*b);y=Math.sin(y*N)/H,f=Math.sin(f*N)/H}const T=f*b;if(h=h*y+x*T,p=p*y+S*T,m=m*y+M*T,v=v*y+E*T,y===1-f){const H=1/Math.sqrt(h*h+p*p+m*m+v*v);h*=H,p*=H,m*=H,v*=H}}e[t]=h,e[t+1]=p,e[t+2]=m,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,l,u){const f=r[o],h=r[o+1],p=r[o+2],m=r[o+3],v=l[u],x=l[u+1],S=l[u+2],M=l[u+3];return e[t]=f*M+m*v+h*S-p*x,e[t+1]=h*M+m*x+p*v-f*S,e[t+2]=p*M+m*S+f*x-h*v,e[t+3]=m*M-f*v-h*x-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,f=Math.cos,h=Math.sin,p=f(r/2),m=f(o/2),v=f(l/2),x=h(r/2),S=h(o/2),M=h(l/2);switch(u){case"XYZ":this._x=x*m*v+p*S*M,this._y=p*S*v-x*m*M,this._z=p*m*M+x*S*v,this._w=p*m*v-x*S*M;break;case"YXZ":this._x=x*m*v+p*S*M,this._y=p*S*v-x*m*M,this._z=p*m*M-x*S*v,this._w=p*m*v+x*S*M;break;case"ZXY":this._x=x*m*v-p*S*M,this._y=p*S*v+x*m*M,this._z=p*m*M+x*S*v,this._w=p*m*v-x*S*M;break;case"ZYX":this._x=x*m*v-p*S*M,this._y=p*S*v+x*m*M,this._z=p*m*M-x*S*v,this._w=p*m*v+x*S*M;break;case"YZX":this._x=x*m*v+p*S*M,this._y=p*S*v+x*m*M,this._z=p*m*M-x*S*v,this._w=p*m*v-x*S*M;break;case"XZY":this._x=x*m*v-p*S*M,this._y=p*S*v-x*m*M,this._z=p*m*M+x*S*v,this._w=p*m*v+x*S*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],f=t[5],h=t[9],p=t[2],m=t[6],v=t[10],x=r+f+v;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(m-h)*S,this._y=(l-p)*S,this._z=(u-o)*S}else if(r>f&&r>v){const S=2*Math.sqrt(1+r-f-v);this._w=(m-h)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(l+p)/S}else if(f>v){const S=2*Math.sqrt(1+f-r-v);this._w=(l-p)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(h+m)/S}else{const S=2*Math.sqrt(1+v-r-f);this._w=(u-o)/S,this._x=(l+p)/S,this._y=(h+m)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,f=t._x,h=t._y,p=t._z,m=t._w;return this._x=r*m+u*f+o*p-l*h,this._y=o*m+u*h+l*f-r*p,this._z=l*m+u*p+r*h-o*f,this._w=u*m-r*f-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let f=u*e._w+r*e._x+o*e._y+l*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const h=1-f*f;if(h<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*o+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const p=Math.sqrt(h),m=Math.atan2(p,f),v=Math.sin((1-t)*m)/p,x=Math.sin(t*m)/p;return this._w=u*v+this._w*x,this._x=r*v+this._x*x,this._y=o*v+this._y*x,this._z=l*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,r=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Km.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Km.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,f=e.z,h=e.w,p=2*(u*o-f*r),m=2*(f*t-l*o),v=2*(l*r-u*t);return this.x=t+h*p+u*v-f*m,this.y=r+h*m+f*p-l*v,this.z=o+h*v+l*m-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,f=t.y,h=t.z;return this.x=o*h-l*f,this.y=l*u-r*h,this.z=r*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Qt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pf=new I,Km=new Ms;class jr{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,Mi):Mi.fromBufferAttribute(l,u),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Dl.copy(r.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),Nl.subVectors(this.max,sa),Zs.subVectors(e.a,sa),Js.subVectors(e.b,sa),Qs.subVectors(e.c,sa),Nr.subVectors(Js,Zs),Ir.subVectors(Qs,Js),as.subVectors(Zs,Qs);let t=[0,-Nr.z,Nr.y,0,-Ir.z,Ir.y,0,-as.z,as.y,Nr.z,0,-Nr.x,Ir.z,0,-Ir.x,as.z,0,-as.x,-Nr.y,Nr.x,0,-Ir.y,Ir.x,0,-as.y,as.x,0];return!mf(t,Zs,Js,Qs,Nl)||(t=[1,0,0,0,1,0,0,0,1],!mf(t,Zs,Js,Qs,Nl))?!1:(Il.crossVectors(Nr,Ir),t=[Il.x,Il.y,Il.z],mf(t,Zs,Js,Qs,Nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const er=[new I,new I,new I,new I,new I,new I,new I,new I],Mi=new I,Dl=new jr,Zs=new I,Js=new I,Qs=new I,Nr=new I,Ir=new I,as=new I,sa=new I,Nl=new I,Il=new I,ls=new I;function mf(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){ls.fromArray(s,l);const f=o.x*Math.abs(ls.x)+o.y*Math.abs(ls.y)+o.z*Math.abs(ls.z),h=e.dot(ls),p=t.dot(ls),m=r.dot(ls);if(Math.max(-Math.max(h,p,m),Math.min(h,p,m))>f)return!1}return!0}const uy=new jr,oa=new I,gf=new I;class To{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):uy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);const t=oa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(oa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(gf)),this.expandByPoint(oa.copy(e.center).sub(gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const tr=new I,vf=new I,Ul=new I,Ur=new I,_f=new I,Ol=new I,xf=new I;class Kd{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){vf.copy(e).add(t).multiplyScalar(.5),Ul.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(vf);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Ul),f=Ur.dot(this.direction),h=-Ur.dot(Ul),p=Ur.lengthSq(),m=Math.abs(1-u*u);let v,x,S,M;if(m>0)if(v=u*h-f,x=u*f-h,M=l*m,v>=0)if(x>=-M)if(x<=M){const E=1/m;v*=E,x*=E,S=v*(v+u*x+2*f)+x*(u*v+x+2*h)+p}else x=l,v=Math.max(0,-(u*x+f)),S=-v*v+x*(x+2*h)+p;else x=-l,v=Math.max(0,-(u*x+f)),S=-v*v+x*(x+2*h)+p;else x<=-M?(v=Math.max(0,-(-u*l+f)),x=v>0?-l:Math.min(Math.max(-l,-h),l),S=-v*v+x*(x+2*h)+p):x<=M?(v=0,x=Math.min(Math.max(-l,-h),l),S=x*(x+2*h)+p):(v=Math.max(0,-(u*l+f)),x=v>0?l:Math.min(Math.max(-l,-h),l),S=-v*v+x*(x+2*h)+p);else x=u>0?-l:l,v=Math.max(0,-(u*x+f)),S=-v*v+x*(x+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(vf).addScaledVector(Ul,x),S}intersectSphere(e,t){tr.subVectors(e.center,this.origin);const r=tr.dot(this.direction),o=tr.dot(tr)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=r-u,h=r+u;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,f,h;const p=1/this.direction.x,m=1/this.direction.y,v=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,o=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,o=(e.min.x-x.x)*p),m>=0?(l=(e.min.y-x.y)*m,u=(e.max.y-x.y)*m):(l=(e.max.y-x.y)*m,u=(e.min.y-x.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),v>=0?(f=(e.min.z-x.z)*v,h=(e.max.z-x.z)*v):(f=(e.max.z-x.z)*v,h=(e.min.z-x.z)*v),r>h||f>o)||((f>r||r!==r)&&(r=f),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,r,o,l){_f.subVectors(t,e),Ol.subVectors(r,e),xf.crossVectors(_f,Ol);let u=this.direction.dot(xf),f;if(u>0){if(o)return null;f=1}else if(u<0)f=-1,u=-u;else return null;Ur.subVectors(this.origin,e);const h=f*this.direction.dot(Ol.crossVectors(Ur,Ol));if(h<0)return null;const p=f*this.direction.dot(_f.cross(Ur));if(p<0||h+p>u)return null;const m=-f*Ur.dot(xf);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(e,t,r,o,l,u,f,h,p,m,v,x,S,M,E,y){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,h,p,m,v,x,S,M,E,y)}set(e,t,r,o,l,u,f,h,p,m,v,x,S,M,E,y){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=l,_[5]=u,_[9]=f,_[13]=h,_[2]=p,_[6]=m,_[10]=v,_[14]=x,_[3]=S,_[7]=M,_[11]=E,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/eo.setFromMatrixColumn(e,0).length(),l=1/eo.setFromMatrixColumn(e,1).length(),u=1/eo.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),f=Math.sin(r),h=Math.cos(o),p=Math.sin(o),m=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const x=u*m,S=u*v,M=f*m,E=f*v;t[0]=h*m,t[4]=-h*v,t[8]=p,t[1]=S+M*p,t[5]=x-E*p,t[9]=-f*h,t[2]=E-x*p,t[6]=M+S*p,t[10]=u*h}else if(e.order==="YXZ"){const x=h*m,S=h*v,M=p*m,E=p*v;t[0]=x+E*f,t[4]=M*f-S,t[8]=u*p,t[1]=u*v,t[5]=u*m,t[9]=-f,t[2]=S*f-M,t[6]=E+x*f,t[10]=u*h}else if(e.order==="ZXY"){const x=h*m,S=h*v,M=p*m,E=p*v;t[0]=x-E*f,t[4]=-u*v,t[8]=M+S*f,t[1]=S+M*f,t[5]=u*m,t[9]=E-x*f,t[2]=-u*p,t[6]=f,t[10]=u*h}else if(e.order==="ZYX"){const x=u*m,S=u*v,M=f*m,E=f*v;t[0]=h*m,t[4]=M*p-S,t[8]=x*p+E,t[1]=h*v,t[5]=E*p+x,t[9]=S*p-M,t[2]=-p,t[6]=f*h,t[10]=u*h}else if(e.order==="YZX"){const x=u*h,S=u*p,M=f*h,E=f*p;t[0]=h*m,t[4]=E-x*v,t[8]=M*v+S,t[1]=v,t[5]=u*m,t[9]=-f*m,t[2]=-p*m,t[6]=S*v+M,t[10]=x-E*v}else if(e.order==="XZY"){const x=u*h,S=u*p,M=f*h,E=f*p;t[0]=h*m,t[4]=-v,t[8]=p*m,t[1]=x*v+E,t[5]=u*m,t[9]=S*v-M,t[2]=M*v-S,t[6]=f*m,t[10]=E*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fy,e,dy)}lookAt(e,t,r){const o=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Or.crossVectors(r,Jn),Or.lengthSq()===0&&(Math.abs(r.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Or.crossVectors(r,Jn)),Or.normalize(),Fl.crossVectors(Jn,Or),o[0]=Or.x,o[4]=Fl.x,o[8]=Jn.x,o[1]=Or.y,o[5]=Fl.y,o[9]=Jn.y,o[2]=Or.z,o[6]=Fl.z,o[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[4],h=r[8],p=r[12],m=r[1],v=r[5],x=r[9],S=r[13],M=r[2],E=r[6],y=r[10],_=r[14],b=r[3],P=r[7],T=r[11],H=r[15],N=o[0],U=o[4],k=o[8],R=o[12],C=o[1],B=o[5],Z=o[9],Y=o[13],re=o[2],ue=o[6],ee=o[10],he=o[14],G=o[3],de=o[7],fe=o[11],z=o[15];return l[0]=u*N+f*C+h*re+p*G,l[4]=u*U+f*B+h*ue+p*de,l[8]=u*k+f*Z+h*ee+p*fe,l[12]=u*R+f*Y+h*he+p*z,l[1]=m*N+v*C+x*re+S*G,l[5]=m*U+v*B+x*ue+S*de,l[9]=m*k+v*Z+x*ee+S*fe,l[13]=m*R+v*Y+x*he+S*z,l[2]=M*N+E*C+y*re+_*G,l[6]=M*U+E*B+y*ue+_*de,l[10]=M*k+E*Z+y*ee+_*fe,l[14]=M*R+E*Y+y*he+_*z,l[3]=b*N+P*C+T*re+H*G,l[7]=b*U+P*B+T*ue+H*de,l[11]=b*k+P*Z+T*ee+H*fe,l[15]=b*R+P*Y+T*he+H*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],f=e[5],h=e[9],p=e[13],m=e[2],v=e[6],x=e[10],S=e[14],M=e[3],E=e[7],y=e[11],_=e[15];return M*(+l*h*v-o*p*v-l*f*x+r*p*x+o*f*S-r*h*S)+E*(+t*h*S-t*p*x+l*u*x-o*u*S+o*p*m-l*h*m)+y*(+t*p*v-t*f*S-l*u*v+r*u*S+l*f*m-r*p*m)+_*(-o*f*m-t*h*v+t*f*x+o*u*v-r*u*x+r*h*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],m=e[8],v=e[9],x=e[10],S=e[11],M=e[12],E=e[13],y=e[14],_=e[15],b=v*y*p-E*x*p+E*h*S-f*y*S-v*h*_+f*x*_,P=M*x*p-m*y*p-M*h*S+u*y*S+m*h*_-u*x*_,T=m*E*p-M*v*p+M*f*S-u*E*S-m*f*_+u*v*_,H=M*v*h-m*E*h-M*f*x+u*E*x+m*f*y-u*v*y,N=t*b+r*P+o*T+l*H;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=b*U,e[1]=(E*x*l-v*y*l-E*o*S+r*y*S+v*o*_-r*x*_)*U,e[2]=(f*y*l-E*h*l+E*o*p-r*y*p-f*o*_+r*h*_)*U,e[3]=(v*h*l-f*x*l-v*o*p+r*x*p+f*o*S-r*h*S)*U,e[4]=P*U,e[5]=(m*y*l-M*x*l+M*o*S-t*y*S-m*o*_+t*x*_)*U,e[6]=(M*h*l-u*y*l-M*o*p+t*y*p+u*o*_-t*h*_)*U,e[7]=(u*x*l-m*h*l+m*o*p-t*x*p-u*o*S+t*h*S)*U,e[8]=T*U,e[9]=(M*v*l-m*E*l-M*r*S+t*E*S+m*r*_-t*v*_)*U,e[10]=(u*E*l-M*f*l+M*r*p-t*E*p-u*r*_+t*f*_)*U,e[11]=(m*f*l-u*v*l-m*r*p+t*v*p+u*r*S-t*f*S)*U,e[12]=H*U,e[13]=(m*E*o-M*v*o+M*r*x-t*E*x-m*r*y+t*v*y)*U,e[14]=(M*f*o-u*E*o-M*r*h+t*E*h+u*r*y-t*f*y)*U,e[15]=(u*v*o-m*f*o+m*r*h-t*v*h-u*r*x+t*f*x)*U,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,f=e.y,h=e.z,p=l*u,m=l*f;return this.set(p*u+r,p*f-o*h,p*h+o*f,0,p*f+o*h,m*f+r,m*h-o*u,0,p*h-o*f,m*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,f=t._z,h=t._w,p=l+l,m=u+u,v=f+f,x=l*p,S=l*m,M=l*v,E=u*m,y=u*v,_=f*v,b=h*p,P=h*m,T=h*v,H=r.x,N=r.y,U=r.z;return o[0]=(1-(E+_))*H,o[1]=(S+T)*H,o[2]=(M-P)*H,o[3]=0,o[4]=(S-T)*N,o[5]=(1-(x+_))*N,o[6]=(y+b)*N,o[7]=0,o[8]=(M+P)*U,o[9]=(y-b)*U,o[10]=(1-(x+E))*U,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=eo.set(o[0],o[1],o[2]).length();const u=eo.set(o[4],o[5],o[6]).length(),f=eo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Ei.copy(this);const p=1/l,m=1/u,v=1/f;return Ei.elements[0]*=p,Ei.elements[1]*=p,Ei.elements[2]*=p,Ei.elements[4]*=m,Ei.elements[5]*=m,Ei.elements[6]*=m,Ei.elements[8]*=v,Ei.elements[9]*=v,Ei.elements[10]*=v,t.setFromRotationMatrix(Ei),r.x=l,r.y=u,r.z=f,this}makePerspective(e,t,r,o,l,u,f=ar){const h=this.elements,p=2*l/(t-e),m=2*l/(r-o),v=(t+e)/(t-e),x=(r+o)/(r-o);let S,M;if(f===ar)S=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(f===vc)S=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=p,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=m,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,f=ar){const h=this.elements,p=1/(t-e),m=1/(r-o),v=1/(u-l),x=(t+e)*p,S=(r+o)*m;let M,E;if(f===ar)M=(u+l)*v,E=-2*v;else if(f===vc)M=l*v,E=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=2*p,h[4]=0,h[8]=0,h[12]=-x,h[1]=0,h[5]=2*m,h[9]=0,h[13]=-S,h[2]=0,h[6]=0,h[10]=E,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const eo=new I,Ei=new jt,fy=new I(0,0,0),dy=new I(1,1,1),Or=new I,Fl=new I,Jn=new I,Zm=new jt,Jm=new Ms;class fr{constructor(e=0,t=0,r=0,o=fr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],f=o[8],h=o[1],p=o[5],m=o[9],v=o[2],x=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(f,S),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Qt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,p),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(f,S));break;case"XZY":this._z=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-m,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Zm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jm.setFromEuler(this),this.setFromQuaternion(Jm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fr.DEFAULT_ORDER="XYZ";class Tg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hy=0;const Qm=new I,to=new Ms,nr=new jt,zl=new I,aa=new I,py=new I,my=new Ms,e0=new I(1,0,0),t0=new I(0,1,0),n0=new I(0,0,1),i0={type:"added"},gy={type:"removed"},no={type:"childadded",child:null},yf={type:"childremoved",child:null};class Yn extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yn.DEFAULT_UP.clone();const e=new I,t=new fr,r=new Ms,o=new I(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new jt},normalMatrix:{value:new mt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(e0,e)}rotateY(e){return this.rotateOnAxis(t0,e)}rotateZ(e){return this.rotateOnAxis(n0,e)}translateOnAxis(e,t){return Qm.copy(e).applyQuaternion(this.quaternion),this.position.add(Qm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(e0,e)}translateY(e){return this.translateOnAxis(t0,e)}translateZ(e){return this.translateOnAxis(n0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?zl.copy(e):zl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(aa,zl,this.up):nr.lookAt(zl,aa,this.up),this.quaternion.setFromRotationMatrix(nr),o&&(nr.extractRotation(o.matrixWorld),to.setFromRotationMatrix(nr),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(i0),no.child=e,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gy),yf.child=e,this.dispatchEvent(yf),yf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(i0),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,py),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,my,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let p=0,m=h.length;p<m;p++){const v=h[p];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,p=this.material.length;h<p;h++)f.push(l(e.materials,this.material[h]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];o.animations.push(l(e.animations,h))}}if(t){const f=u(e.geometries),h=u(e.materials),p=u(e.textures),m=u(e.images),v=u(e.shapes),x=u(e.skeletons),S=u(e.animations),M=u(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),m.length>0&&(r.images=m),v.length>0&&(r.shapes=v),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(f){const h=[];for(const p in f){const m=f[p];delete m.metadata,h.push(m)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}Yn.DEFAULT_UP=new I(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new I,ir=new I,Sf=new I,rr=new I,io=new I,ro=new I,r0=new I,Mf=new I,Ef=new I,wf=new I,Tf=new Ft,Af=new Ft,Cf=new Ft;class hi{constructor(e=new I,t=new I,r=new I){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),wi.subVectors(e,t),o.cross(wi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){wi.subVectors(o,t),ir.subVectors(r,t),Sf.subVectors(e,t);const u=wi.dot(wi),f=wi.dot(ir),h=wi.dot(Sf),p=ir.dot(ir),m=ir.dot(Sf),v=u*p-f*f;if(v===0)return l.set(0,0,0),null;const x=1/v,S=(p*h-f*m)*x,M=(u*m-f*h)*x;return l.set(1-S-M,M,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,r,o,l,u,f,h){return this.getBarycoord(e,t,r,o,rr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,rr.x),h.addScaledVector(u,rr.y),h.addScaledVector(f,rr.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return Tf.setScalar(0),Af.setScalar(0),Cf.setScalar(0),Tf.fromBufferAttribute(e,t),Af.fromBufferAttribute(e,r),Cf.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Tf,l.x),u.addScaledVector(Af,l.y),u.addScaledVector(Cf,l.z),u}static isFrontFacing(e,t,r,o){return wi.subVectors(r,t),ir.subVectors(e,t),wi.cross(ir).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),wi.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return hi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,f;io.subVectors(o,r),ro.subVectors(l,r),Mf.subVectors(e,r);const h=io.dot(Mf),p=ro.dot(Mf);if(h<=0&&p<=0)return t.copy(r);Ef.subVectors(e,o);const m=io.dot(Ef),v=ro.dot(Ef);if(m>=0&&v<=m)return t.copy(o);const x=h*v-m*p;if(x<=0&&h>=0&&m<=0)return u=h/(h-m),t.copy(r).addScaledVector(io,u);wf.subVectors(e,l);const S=io.dot(wf),M=ro.dot(wf);if(M>=0&&S<=M)return t.copy(l);const E=S*p-h*M;if(E<=0&&p>=0&&M<=0)return f=p/(p-M),t.copy(r).addScaledVector(ro,f);const y=m*M-S*v;if(y<=0&&v-m>=0&&S-M>=0)return r0.subVectors(l,o),f=(v-m)/(v-m+(S-M)),t.copy(o).addScaledVector(r0,f);const _=1/(y+E+x);return u=E*_,f=x*_,t.copy(r).addScaledVector(io,u).addScaledVector(ro,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},kl={h:0,s:0,l:0};function bf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class vt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Tt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Tt.workingColorSpace){if(e=$d(e,1),t=Qt(t,0,1),r=Qt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=bf(u,l,e+1/3),this.g=bf(u,l,e),this.b=bf(u,l,e-1/3)}return Tt.toWorkingColorSpace(this,o),this}setStyle(e,t=ui){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){const r=Ag[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return Tt.fromWorkingColorSpace(Cn.copy(this),e),Math.round(Qt(Cn.r*255,0,255))*65536+Math.round(Qt(Cn.g*255,0,255))*256+Math.round(Qt(Cn.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(Cn.copy(this),t);const r=Cn.r,o=Cn.g,l=Cn.b,u=Math.max(r,o,l),f=Math.min(r,o,l);let h,p;const m=(f+u)/2;if(f===u)h=0,p=0;else{const v=u-f;switch(p=m<=.5?v/(u+f):v/(2-u-f),u){case r:h=(o-l)/v+(o<l?6:0);break;case o:h=(l-r)/v+2;break;case l:h=(r-o)/v+4;break}h/=6}return e.h=h,e.s=p,e.l=m,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=ui){Tt.fromWorkingColorSpace(Cn.copy(this),e);const t=Cn.r,r=Cn.g,o=Cn.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(kl);const r=pa(Fr.h,kl.h,t),o=pa(Fr.s,kl.s,t),l=pa(Fr.l,kl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new vt;vt.NAMES=Ag;let vy=0;class Ma extends Es{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=lr(),this.name="",this.blending=po,this.side=Xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jf,this.blendDst=Qf,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==po&&(r.blending=this.blending),this.side!==Xr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Jf&&(r.blendSrc=this.blendSrc),this.blendDst!==Qf&&(r.blendDst=this.blendDst),this.blendEquation!==ps&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(r.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const f in l){const h=l[f];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fi extends Ma{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=ag,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new I,Bl=new ke;class Ri{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Fd,this.updateRanges=[],this.gpuType=or,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix3(e),this.setXY(t,Bl.x,Bl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Ti(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Dt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),o=Dt(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),o=Dt(o,this.array),l=Dt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fd&&(e.usage=this.usage),e}}class Cg extends Ri{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class bg extends Ri{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Rt extends Ri{constructor(e,t,r){super(new Float32Array(e),t,r)}}let _y=0;const ci=new jt,Rf=new Yn,so=new I,Qn=new jr,la=new jr,dn=new I;class pn extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mg(e)?bg:Cg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new mt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,r){return ci.makeTranslation(e,t,r),this.applyMatrix4(ci),this}scale(e,t,r){return ci.makeScale(e,t,r),this.applyMatrix4(ci),this}lookAt(e){return Rf.lookAt(e),Rf.updateMatrix(),this.applyMatrix4(Rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Rt(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Qn.setFromBufferAttribute(l),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const r=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];la.setFromBufferAttribute(f),this.morphTargetsRelative?(dn.addVectors(Qn.min,la.min),Qn.expandByPoint(dn),dn.addVectors(Qn.max,la.max),Qn.expandByPoint(dn)):(Qn.expandByPoint(la.min),Qn.expandByPoint(la.max))}Qn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)dn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(dn));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],h=this.morphTargetsRelative;for(let p=0,m=f.count;p<m;p++)dn.fromBufferAttribute(f,p),h&&(so.fromBufferAttribute(e,p),dn.add(so)),o=Math.max(o,r.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ri(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),f=[],h=[];for(let k=0;k<r.count;k++)f[k]=new I,h[k]=new I;const p=new I,m=new I,v=new I,x=new ke,S=new ke,M=new ke,E=new I,y=new I;function _(k,R,C){p.fromBufferAttribute(r,k),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,C),x.fromBufferAttribute(l,k),S.fromBufferAttribute(l,R),M.fromBufferAttribute(l,C),m.sub(p),v.sub(p),S.sub(x),M.sub(x);const B=1/(S.x*M.y-M.x*S.y);isFinite(B)&&(E.copy(m).multiplyScalar(M.y).addScaledVector(v,-S.y).multiplyScalar(B),y.copy(v).multiplyScalar(S.x).addScaledVector(m,-M.x).multiplyScalar(B),f[k].add(E),f[R].add(E),f[C].add(E),h[k].add(y),h[R].add(y),h[C].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let k=0,R=b.length;k<R;++k){const C=b[k],B=C.start,Z=C.count;for(let Y=B,re=B+Z;Y<re;Y+=3)_(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const P=new I,T=new I,H=new I,N=new I;function U(k){H.fromBufferAttribute(o,k),N.copy(H);const R=f[k];P.copy(R),P.sub(H.multiplyScalar(H.dot(R))).normalize(),T.crossVectors(N,R);const B=T.dot(h[k])<0?-1:1;u.setXYZW(k,P.x,P.y,P.z,B)}for(let k=0,R=b.length;k<R;++k){const C=b[k],B=C.start,Z=C.count;for(let Y=B,re=B+Z;Y<re;Y+=3)U(e.getX(Y+0)),U(e.getX(Y+1)),U(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ri(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const o=new I,l=new I,u=new I,f=new I,h=new I,p=new I,m=new I,v=new I;if(e)for(let x=0,S=e.count;x<S;x+=3){const M=e.getX(x+0),E=e.getX(x+1),y=e.getX(x+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,E),u.fromBufferAttribute(t,y),m.subVectors(u,l),v.subVectors(o,l),m.cross(v),f.fromBufferAttribute(r,M),h.fromBufferAttribute(r,E),p.fromBufferAttribute(r,y),f.add(m),h.add(m),p.add(m),r.setXYZ(M,f.x,f.y,f.z),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let x=0,S=t.count;x<S;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),m.subVectors(u,l),v.subVectors(o,l),m.cross(v),r.setXYZ(x+0,m.x,m.y,m.z),r.setXYZ(x+1,m.x,m.y,m.z),r.setXYZ(x+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(f,h){const p=f.array,m=f.itemSize,v=f.normalized,x=new p.constructor(h.length*m);let S=0,M=0;for(let E=0,y=h.length;E<y;E++){f.isInterleavedBufferAttribute?S=h[E]*f.data.stride+f.offset:S=h[E]*m;for(let _=0;_<m;_++)x[M++]=p[S++]}return new Ri(x,m,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,r=this.index.array,o=this.attributes;for(const f in o){const h=o[f],p=e(h,r);t.setAttribute(f,p)}const l=this.morphAttributes;for(const f in l){const h=[],p=l[f];for(let m=0,v=p.length;m<v;m++){const x=p[m],S=e(x,r);h.push(S)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,h=u.length;f<h;f++){const p=u[f];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],m=[];for(let v=0,x=p.length;v<x;v++){const S=p[v];m.push(S.toJSON(e.data))}m.length>0&&(o[h]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const p in o){const m=o[p];this.setAttribute(p,m.clone(t))}const l=e.morphAttributes;for(const p in l){const m=[],v=l[p];for(let x=0,S=v.length;x<S;x++)m.push(v[x].clone(t));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,m=u.length;p<m;p++){const v=u[p];this.addGroup(v.start,v.count,v.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const s0=new jt,cs=new Kd,Hl=new To,o0=new I,Vl=new I,Gl=new I,Wl=new I,Pf=new I,Xl=new I,a0=new I,jl=new I;class Xt extends Yn{constructor(e=new pn,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(l&&f){Xl.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const m=f[h],v=l[h];m!==0&&(Pf.fromBufferAttribute(v,e),u?Xl.addScaledVector(Pf,m):Xl.addScaledVector(Pf.sub(t),m))}t.add(Xl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Hl.copy(r.boundingSphere),Hl.applyMatrix4(l),cs.copy(e.ray).recast(e.near),!(Hl.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Hl,o0)===null||cs.origin.distanceToSquared(o0)>(e.far-e.near)**2))&&(s0.copy(l).invert(),cs.copy(e.ray).applyMatrix4(s0),!(r.boundingBox!==null&&cs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,f=l.index,h=l.attributes.position,p=l.attributes.uv,m=l.attributes.uv1,v=l.attributes.normal,x=l.groups,S=l.drawRange;if(f!==null)if(Array.isArray(u))for(let M=0,E=x.length;M<E;M++){const y=x[M],_=u[y.materialIndex],b=Math.max(y.start,S.start),P=Math.min(f.count,Math.min(y.start+y.count,S.start+S.count));for(let T=b,H=P;T<H;T+=3){const N=f.getX(T),U=f.getX(T+1),k=f.getX(T+2);o=Yl(this,_,e,r,p,m,v,N,U,k),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),E=Math.min(f.count,S.start+S.count);for(let y=M,_=E;y<_;y+=3){const b=f.getX(y),P=f.getX(y+1),T=f.getX(y+2);o=Yl(this,u,e,r,p,m,v,b,P,T),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,E=x.length;M<E;M++){const y=x[M],_=u[y.materialIndex],b=Math.max(y.start,S.start),P=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let T=b,H=P;T<H;T+=3){const N=T,U=T+1,k=T+2;o=Yl(this,_,e,r,p,m,v,N,U,k),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),E=Math.min(h.count,S.start+S.count);for(let y=M,_=E;y<_;y+=3){const b=y,P=y+1,T=y+2;o=Yl(this,u,e,r,p,m,v,b,P,T),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function xy(s,e,t,r,o,l,u,f){let h;if(e.side===Xn?h=r.intersectTriangle(u,l,o,!0,f):h=r.intersectTriangle(o,l,u,e.side===Xr,f),h===null)return null;jl.copy(f),jl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(jl);return p<t.near||p>t.far?null:{distance:p,point:jl.clone(),object:s}}function Yl(s,e,t,r,o,l,u,f,h,p){s.getVertexPosition(f,Vl),s.getVertexPosition(h,Gl),s.getVertexPosition(p,Wl);const m=xy(s,e,t,r,Vl,Gl,Wl,a0);if(m){const v=new I;hi.getBarycoord(a0,Vl,Gl,Wl,v),o&&(m.uv=hi.getInterpolatedAttribute(o,f,h,p,v,new ke)),l&&(m.uv1=hi.getInterpolatedAttribute(l,f,h,p,v,new ke)),u&&(m.normal=hi.getInterpolatedAttribute(u,f,h,p,v,new I),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const x={a:f,b:h,c:p,normal:new I,materialIndex:0};hi.getNormal(Vl,Gl,Wl,x.normal),m.face=x,m.barycoord=v}return m}class ws extends pn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],m=[],v=[];let x=0,S=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(m,3)),this.setAttribute("uv",new Rt(v,2));function M(E,y,_,b,P,T,H,N,U,k,R){const C=T/U,B=H/k,Z=T/2,Y=H/2,re=N/2,ue=U+1,ee=k+1;let he=0,G=0;const de=new I;for(let fe=0;fe<ee;fe++){const z=fe*B-Y;for(let se=0;se<ue;se++){const Oe=se*C-Z;de[E]=Oe*b,de[y]=z*P,de[_]=re,p.push(de.x,de.y,de.z),de[E]=0,de[y]=0,de[_]=N>0?1:-1,m.push(de.x,de.y,de.z),v.push(se/U),v.push(1-fe/k),he+=1}}for(let fe=0;fe<k;fe++)for(let z=0;z<U;z++){const se=x+z+ue*fe,Oe=x+z+ue*(fe+1),J=x+(z+1)+ue*(fe+1),me=x+(z+1)+ue*fe;h.push(se,Oe,me),h.push(Oe,J,me),G+=6}f.addGroup(S,G,R),S+=G,x+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Eo(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Nn(s){const e={};for(let t=0;t<s.length;t++){const r=Eo(s[t]);for(const o in r)e[o]=r[o]}return e}function yy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Rg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const Zd={clone:Eo,merge:Nn};var Sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,My=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends Ma{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sy,this.fragmentShader=My,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=yy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Pg extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=ar}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zr=new I,l0=new ke,c0=new ke;class di extends Pg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,l0,c0),t.subVectors(c0,l0)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(go*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/p,o*=u.width/h,r*=u.height/p}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const oo=-90,ao=1;class Ey extends Yn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new di(oo,ao,e,t);o.layers=this.layers,this.add(o);const l=new di(oo,ao,e,t);l.layers=this.layers,this.add(l);const u=new di(oo,ao,e,t);u.layers=this.layers,this.add(u);const f=new di(oo,ao,e,t);f.layers=this.layers,this.add(f);const h=new di(oo,ao,e,t);h.layers=this.layers,this.add(h);const p=new di(oo,ao,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,f,h]=t;for(const p of t)this.remove(p);if(e===ar)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===vc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,h,p,m]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,f),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,p),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(v,x,S),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Lg extends jn{constructor(e,t,r,o,l,u,f,h,p,m){e=e!==void 0?e:[],t=t!==void 0?t:xo,super(e,t,r,o,l,u,f,h,p,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wy extends Ss{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Lg(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ws(5,5,5),l=new Hi({name:"CubemapFromEquirect",uniforms:Eo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Xn,blending:Gr});l.uniforms.tEquirect.value=t;const u=new Xt(o,l),f=t.minFilter;return t.minFilter===vs&&(t.minFilter=Bi),new Ey(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Lf=new I,Ty=new I,Ay=new mt;class kr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Lf.subVectors(r,t).cross(Ty.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Lf),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Ay.getNormalMatrix(e),o=this.coplanarPoint(Lf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new To,ql=new I;class Dg{constructor(e=new kr,t=new kr,r=new kr,o=new kr,l=new kr,u=new kr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=ar){const r=this.planes,o=e.elements,l=o[0],u=o[1],f=o[2],h=o[3],p=o[4],m=o[5],v=o[6],x=o[7],S=o[8],M=o[9],E=o[10],y=o[11],_=o[12],b=o[13],P=o[14],T=o[15];if(r[0].setComponents(h-l,x-p,y-S,T-_).normalize(),r[1].setComponents(h+l,x+p,y+S,T+_).normalize(),r[2].setComponents(h+u,x+m,y+M,T+b).normalize(),r[3].setComponents(h-u,x-m,y-M,T-b).normalize(),r[4].setComponents(h-f,x-v,y-E,T-P).normalize(),t===ar)r[5].setComponents(h+f,x+v,y+E,T+P).normalize();else if(t===vc)r[5].setComponents(f,v,E,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(ql.x=o.normal.x>0?e.max.x:e.min.x,ql.y=o.normal.y>0?e.max.y:e.min.y,ql.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ng(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Cy(s){const e=new WeakMap;function t(f,h){const p=f.array,m=f.usage,v=p.byteLength,x=s.createBuffer();s.bindBuffer(h,x),s.bufferData(h,p,m),f.onUploadCallback();let S;if(p instanceof Float32Array)S=s.FLOAT;else if(p instanceof Uint16Array)f.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=s.SHORT;else if(p instanceof Uint32Array)S=s.UNSIGNED_INT;else if(p instanceof Int32Array)S=s.INT;else if(p instanceof Int8Array)S=s.BYTE;else if(p instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:f.version,size:v}}function r(f,h,p){const m=h.array,v=h.updateRanges;if(s.bindBuffer(p,f),v.length===0)s.bufferSubData(p,0,m);else{v.sort((S,M)=>S.start-M.start);let x=0;for(let S=1;S<v.length;S++){const M=v[x],E=v[S];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++x,v[x]=E)}v.length=x+1;for(let S=0,M=v.length;S<M;S++){const E=v[S];s.bufferSubData(p,E.start*m.BYTES_PER_ELEMENT,m,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=e.get(f);h&&(s.deleteBuffer(h.buffer),e.delete(f))}function u(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const m=e.get(f);(!m||m.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const p=e.get(f);if(p===void 0)e.set(f,t(f,h));else if(p.version<f.version){if(p.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,f,h),p.version=f.version}}return{get:o,remove:l,update:u}}class Hr extends pn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,f=Math.floor(r),h=Math.floor(o),p=f+1,m=h+1,v=e/f,x=t/h,S=[],M=[],E=[],y=[];for(let _=0;_<m;_++){const b=_*x-u;for(let P=0;P<p;P++){const T=P*v-l;M.push(T,-b,0),E.push(0,0,1),y.push(P/f),y.push(1-_/h)}}for(let _=0;_<h;_++)for(let b=0;b<f;b++){const P=b+p*_,T=b+p*(_+1),H=b+1+p*(_+1),N=b+1+p*_;S.push(P,T,N),S.push(T,H,N)}this.setIndex(S),this.setAttribute("position",new Rt(M,3)),this.setAttribute("normal",new Rt(E,3)),this.setAttribute("uv",new Rt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.width,e.height,e.widthSegments,e.heightSegments)}}var by=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ry=`#ifdef USE_ALPHAHASH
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
#endif`,Py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ly=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iy=`#ifdef USE_AOMAP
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
#endif`,Uy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oy=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ky=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,By=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hy=`#ifdef USE_IRIDESCENCE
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
#endif`,Vy=`#ifdef USE_BUMPMAP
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
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ky=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zy=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Jy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qy=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,eS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rS="gl_FragColor = linearToOutputTexel( gl_FragColor );",sS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,aS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lS=`#ifdef USE_ENVMAP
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
#endif`,cS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mS=`#ifdef USE_GRADIENTMAP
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
}`,gS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_S=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xS=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,yS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,SS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ES=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,TS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,AS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,CS=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,RS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,PS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,IS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,US=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,FS=`#if defined( USE_POINTS_UV )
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
#endif`,zS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,VS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GS=`#ifdef USE_MORPHTARGETS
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
#endif`,WS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,YS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$S=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,KS=`#ifdef USE_NORMALMAP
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
#endif`,ZS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,iM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,uM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,fM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,dM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,hM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pM=`#ifdef USE_SKINNING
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
#endif`,mM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gM=`#ifdef USE_SKINNING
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
#endif`,vM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_M=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SM=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,MM=`#ifdef USE_TRANSMISSION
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bM=`uniform sampler2D t2D;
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`#include <common>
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
}`,IM=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,UM=`#define DISTANCE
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
}`,OM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`uniform float scale;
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
}`,BM=`uniform vec3 diffuse;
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
}`,HM=`#include <common>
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
}`,VM=`uniform vec3 diffuse;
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
}`,GM=`#define LAMBERT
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
}`,WM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,XM=`#define MATCAP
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
}`,jM=`#define MATCAP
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
}`,YM=`#define NORMAL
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
}`,qM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$M=`#define PHONG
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
}`,KM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ZM=`#define STANDARD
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
}`,JM=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,QM=`#define TOON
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
}`,e1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,t1=`uniform float size;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,r1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,s1=`uniform float rotation;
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
}`,o1=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:by,alphahash_pars_fragment:Ry,alphamap_fragment:Py,alphamap_pars_fragment:Ly,alphatest_fragment:Dy,alphatest_pars_fragment:Ny,aomap_fragment:Iy,aomap_pars_fragment:Uy,batching_pars_vertex:Oy,batching_vertex:Fy,begin_vertex:zy,beginnormal_vertex:ky,bsdfs:By,iridescence_fragment:Hy,bumpmap_pars_fragment:Vy,clipping_planes_fragment:Gy,clipping_planes_pars_fragment:Wy,clipping_planes_pars_vertex:Xy,clipping_planes_vertex:jy,color_fragment:Yy,color_pars_fragment:qy,color_pars_vertex:$y,color_vertex:Ky,common:Zy,cube_uv_reflection_fragment:Jy,defaultnormal_vertex:Qy,displacementmap_pars_vertex:eS,displacementmap_vertex:tS,emissivemap_fragment:nS,emissivemap_pars_fragment:iS,colorspace_fragment:rS,colorspace_pars_fragment:sS,envmap_fragment:oS,envmap_common_pars_fragment:aS,envmap_pars_fragment:lS,envmap_pars_vertex:cS,envmap_physical_pars_fragment:yS,envmap_vertex:uS,fog_vertex:fS,fog_pars_vertex:dS,fog_fragment:hS,fog_pars_fragment:pS,gradientmap_pars_fragment:mS,lightmap_pars_fragment:gS,lights_lambert_fragment:vS,lights_lambert_pars_fragment:_S,lights_pars_begin:xS,lights_toon_fragment:SS,lights_toon_pars_fragment:MS,lights_phong_fragment:ES,lights_phong_pars_fragment:wS,lights_physical_fragment:TS,lights_physical_pars_fragment:AS,lights_fragment_begin:CS,lights_fragment_maps:bS,lights_fragment_end:RS,logdepthbuf_fragment:PS,logdepthbuf_pars_fragment:LS,logdepthbuf_pars_vertex:DS,logdepthbuf_vertex:NS,map_fragment:IS,map_pars_fragment:US,map_particle_fragment:OS,map_particle_pars_fragment:FS,metalnessmap_fragment:zS,metalnessmap_pars_fragment:kS,morphinstance_vertex:BS,morphcolor_vertex:HS,morphnormal_vertex:VS,morphtarget_pars_vertex:GS,morphtarget_vertex:WS,normal_fragment_begin:XS,normal_fragment_maps:jS,normal_pars_fragment:YS,normal_pars_vertex:qS,normal_vertex:$S,normalmap_pars_fragment:KS,clearcoat_normal_fragment_begin:ZS,clearcoat_normal_fragment_maps:JS,clearcoat_pars_fragment:QS,iridescence_pars_fragment:eM,opaque_fragment:tM,packing:nM,premultiplied_alpha_fragment:iM,project_vertex:rM,dithering_fragment:sM,dithering_pars_fragment:oM,roughnessmap_fragment:aM,roughnessmap_pars_fragment:lM,shadowmap_pars_fragment:cM,shadowmap_pars_vertex:uM,shadowmap_vertex:fM,shadowmask_pars_fragment:dM,skinbase_vertex:hM,skinning_pars_vertex:pM,skinning_vertex:mM,skinnormal_vertex:gM,specularmap_fragment:vM,specularmap_pars_fragment:_M,tonemapping_fragment:xM,tonemapping_pars_fragment:yM,transmission_fragment:SM,transmission_pars_fragment:MM,uv_pars_fragment:EM,uv_pars_vertex:wM,uv_vertex:TM,worldpos_vertex:AM,background_vert:CM,background_frag:bM,backgroundCube_vert:RM,backgroundCube_frag:PM,cube_vert:LM,cube_frag:DM,depth_vert:NM,depth_frag:IM,distanceRGBA_vert:UM,distanceRGBA_frag:OM,equirect_vert:FM,equirect_frag:zM,linedashed_vert:kM,linedashed_frag:BM,meshbasic_vert:HM,meshbasic_frag:VM,meshlambert_vert:GM,meshlambert_frag:WM,meshmatcap_vert:XM,meshmatcap_frag:jM,meshnormal_vert:YM,meshnormal_frag:qM,meshphong_vert:$M,meshphong_frag:KM,meshphysical_vert:ZM,meshphysical_frag:JM,meshtoon_vert:QM,meshtoon_frag:e1,points_vert:t1,points_frag:n1,shadow_vert:i1,shadow_frag:r1,sprite_vert:s1,sprite_frag:o1},De={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Gn={basic:{uniforms:Nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new vt(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Nn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Nn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new vt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Nn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Nn([De.points,De.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Nn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Nn([De.common,De.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Nn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Nn([De.sprite,De.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Nn([De.common,De.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Nn([De.lights,De.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Gn.physical={uniforms:Nn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const $l={r:0,b:0,g:0},fs=new fr,a1=new jt;function l1(s,e,t,r,o,l,u){const f=new vt(0);let h=l===!0?0:1,p,m,v=null,x=0,S=null;function M(b){let P=b.isScene===!0?b.background:null;return P&&P.isTexture&&(P=(b.backgroundBlurriness>0?t:e).get(P)),P}function E(b){let P=!1;const T=M(b);T===null?_(f,h):T&&T.isColor&&(_(T,1),P=!0);const H=s.xr.getEnvironmentBlendMode();H==="additive"?r.buffers.color.setClear(0,0,0,1,u):H==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(b,P){const T=M(P);T&&(T.isCubeTexture||T.mapping===Sc)?(m===void 0&&(m=new Xt(new ws(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Eo(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(H,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),fs.copy(P.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.material.uniforms.envMap.value=T,m.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(fs)),m.material.toneMapped=Tt.getTransfer(T.colorSpace)!==Nt,(v!==T||x!==T.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,v=T,x=T.version,S=s.toneMapping),m.layers.enableAll(),b.unshift(m,m.geometry,m.material,0,0,null)):T&&T.isTexture&&(p===void 0&&(p=new Xt(new Hr(2,2),new Hi({name:"BackgroundMaterial",uniforms:Eo(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Xr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=T,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=Tt.getTransfer(T.colorSpace)!==Nt,T.matrixAutoUpdate===!0&&T.updateMatrix(),p.material.uniforms.uvTransform.value.copy(T.matrix),(v!==T||x!==T.version||S!==s.toneMapping)&&(p.material.needsUpdate=!0,v=T,x=T.version,S=s.toneMapping),p.layers.enableAll(),b.unshift(p,p.geometry,p.material,0,0,null))}function _(b,P){b.getRGB($l,Rg(s)),r.buffers.color.setClear($l.r,$l.g,$l.b,P,u)}return{getClearColor:function(){return f},setClearColor:function(b,P=1){f.set(b),h=P,_(f,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,_(f,h)},render:E,addToRenderList:y}}function c1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=x(null);let l=o,u=!1;function f(C,B,Z,Y,re){let ue=!1;const ee=v(Y,Z,B);l!==ee&&(l=ee,p(l.object)),ue=S(C,Y,Z,re),ue&&M(C,Y,Z,re),re!==null&&e.update(re,s.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,T(C,B,Z,Y),re!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function h(){return s.createVertexArray()}function p(C){return s.bindVertexArray(C)}function m(C){return s.deleteVertexArray(C)}function v(C,B,Z){const Y=Z.wireframe===!0;let re=r[C.id];re===void 0&&(re={},r[C.id]=re);let ue=re[B.id];ue===void 0&&(ue={},re[B.id]=ue);let ee=ue[Y];return ee===void 0&&(ee=x(h()),ue[Y]=ee),ee}function x(C){const B=[],Z=[],Y=[];for(let re=0;re<t;re++)B[re]=0,Z[re]=0,Y[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:Y,object:C,attributes:{},index:null}}function S(C,B,Z,Y){const re=l.attributes,ue=B.attributes;let ee=0;const he=Z.getAttributes();for(const G in he)if(he[G].location>=0){const fe=re[G];let z=ue[G];if(z===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),fe===void 0||fe.attribute!==z||z&&fe.data!==z.data)return!0;ee++}return l.attributesNum!==ee||l.index!==Y}function M(C,B,Z,Y){const re={},ue=B.attributes;let ee=0;const he=Z.getAttributes();for(const G in he)if(he[G].location>=0){let fe=ue[G];fe===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor));const z={};z.attribute=fe,fe&&fe.data&&(z.data=fe.data),re[G]=z,ee++}l.attributes=re,l.attributesNum=ee,l.index=Y}function E(){const C=l.newAttributes;for(let B=0,Z=C.length;B<Z;B++)C[B]=0}function y(C){_(C,0)}function _(C,B){const Z=l.newAttributes,Y=l.enabledAttributes,re=l.attributeDivisors;Z[C]=1,Y[C]===0&&(s.enableVertexAttribArray(C),Y[C]=1),re[C]!==B&&(s.vertexAttribDivisor(C,B),re[C]=B)}function b(){const C=l.newAttributes,B=l.enabledAttributes;for(let Z=0,Y=B.length;Z<Y;Z++)B[Z]!==C[Z]&&(s.disableVertexAttribArray(Z),B[Z]=0)}function P(C,B,Z,Y,re,ue,ee){ee===!0?s.vertexAttribIPointer(C,B,Z,re,ue):s.vertexAttribPointer(C,B,Z,Y,re,ue)}function T(C,B,Z,Y){E();const re=Y.attributes,ue=Z.getAttributes(),ee=B.defaultAttributeValues;for(const he in ue){const G=ue[he];if(G.location>=0){let de=re[he];if(de===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(de=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(de=C.instanceColor)),de!==void 0){const fe=de.normalized,z=de.itemSize,se=e.get(de);if(se===void 0)continue;const Oe=se.buffer,J=se.type,me=se.bytesPerElement,Se=J===s.INT||J===s.UNSIGNED_INT||de.gpuType===Gd;if(de.isInterleavedBufferAttribute){const $=de.data,ve=$.stride,Me=de.offset;if($.isInstancedInterleavedBuffer){for(let ze=0;ze<G.locationSize;ze++)_(G.location+ze,$.meshPerAttribute);C.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ze=0;ze<G.locationSize;ze++)y(G.location+ze);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let ze=0;ze<G.locationSize;ze++)P(G.location+ze,z/G.locationSize,J,fe,ve*me,(Me+z/G.locationSize*ze)*me,Se)}else{if(de.isInstancedBufferAttribute){for(let $=0;$<G.locationSize;$++)_(G.location+$,de.meshPerAttribute);C.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let $=0;$<G.locationSize;$++)y(G.location+$);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let $=0;$<G.locationSize;$++)P(G.location+$,z/G.locationSize,J,fe,z*me,z/G.locationSize*$*me,Se)}}else if(ee!==void 0){const fe=ee[he];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(G.location,fe);break;case 3:s.vertexAttrib3fv(G.location,fe);break;case 4:s.vertexAttrib4fv(G.location,fe);break;default:s.vertexAttrib1fv(G.location,fe)}}}}b()}function H(){k();for(const C in r){const B=r[C];for(const Z in B){const Y=B[Z];for(const re in Y)m(Y[re].object),delete Y[re];delete B[Z]}delete r[C]}}function N(C){if(r[C.id]===void 0)return;const B=r[C.id];for(const Z in B){const Y=B[Z];for(const re in Y)m(Y[re].object),delete Y[re];delete B[Z]}delete r[C.id]}function U(C){for(const B in r){const Z=r[B];if(Z[C.id]===void 0)continue;const Y=Z[C.id];for(const re in Y)m(Y[re].object),delete Y[re];delete Z[C.id]}}function k(){R(),u=!0,l!==o&&(l=o,p(l.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:k,resetDefaultState:R,dispose:H,releaseStatesOfGeometry:N,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:y,disableUnusedAttributes:b}}function u1(s,e,t){let r;function o(p){r=p}function l(p,m){s.drawArrays(r,p,m),t.update(m,r,1)}function u(p,m,v){v!==0&&(s.drawArraysInstanced(r,p,m,v),t.update(m,r,v))}function f(p,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,v);let S=0;for(let M=0;M<v;M++)S+=m[M];t.update(S,r,1)}function h(p,m,v,x){if(v===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<p.length;M++)u(p[M],m[M],x[M]);else{S.multiDrawArraysInstancedWEBGL(r,p,0,m,0,x,0,v);let M=0;for(let E=0;E<v;E++)M+=m[E]*x[E];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function f1(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(U){return!(U!==Ci&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(U){const k=U===Sa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==ur&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==or&&!k)}function h(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const m=h(p);m!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",m,"instead."),p=m);const v=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),H=M>0,N=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:T,vertexTextures:H,maxSamples:N}}function d1(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new kr,f=new mt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const S=v.length!==0||x||r!==0||o;return o=x,r=v.length,S},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,x){t=m(v,x,0)},this.setState=function(v,x,S){const M=v.clippingPlanes,E=v.clipIntersection,y=v.clipShadows,_=s.get(v);if(!o||M===null||M.length===0||l&&!y)l?m(null):p();else{const b=l?0:r,P=b*4;let T=_.clippingState||null;h.value=T,T=m(M,x,P,S);for(let H=0;H!==P;++H)T[H]=t[H];_.clippingState=T,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(v,x,S,M){const E=v!==null?v.length:0;let y=null;if(E!==0){if(y=h.value,M!==!0||y===null){const _=S+E*4,b=x.matrixWorldInverse;f.getNormalMatrix(b),(y===null||y.length<_)&&(y=new Float32Array(_));for(let P=0,T=S;P!==E;++P,T+=4)u.copy(v[P]).applyMatrix4(b,f),u.normal.toArray(y,T),y[T+3]=u.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}function h1(s){let e=new WeakMap;function t(u,f){return f===ad?u.mapping=xo:f===ld&&(u.mapping=yo),u}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===ad||f===ld)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const p=new wy(h.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",o),t(p.texture,u.mapping)}else return null}}return u}function o(u){const f=u.target;f.removeEventListener("dispose",o);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class p1 extends Pg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,f=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,f-=m*this.view.offsetY,h=f-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const uo=4,u0=[.125,.215,.35,.446,.526,.582],ms=20,Df=new p1,f0=new vt;let Nf=null,If=0,Uf=0,Of=!1;const hs=(1+Math.sqrt(5))/2,lo=1/hs,d0=[new I(-hs,lo,0),new I(hs,lo,0),new I(-lo,0,hs),new I(lo,0,hs),new I(0,hs,-lo),new I(0,hs,lo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class h0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Nf=this._renderer.getRenderTarget(),If=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nf,If,Uf),this._renderer.xr.enabled=Of,e.scissorTest=!1,Kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xo||e.mapping===yo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nf=this._renderer.getRenderTarget(),If=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Sa,format:Ci,colorSpace:wo,depthBuffer:!1},o=p0(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=p0(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m1(l)),this._blurMaterial=g1(l,e,t)}return o}_compileMaterial(e){const t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,Df)}_sceneToCubeUV(e,t,r,o){const f=new di(90,1,t,r),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,v=m.autoClear,x=m.toneMapping;m.getClearColor(f0),m.toneMapping=Wr,m.autoClear=!1;const S=new fi({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),M=new Xt(new ws,S);let E=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,E=!0):(S.color.copy(f0),E=!0);for(let _=0;_<6;_++){const b=_%3;b===0?(f.up.set(0,h[_],0),f.lookAt(p[_],0,0)):b===1?(f.up.set(0,0,h[_]),f.lookAt(0,p[_],0)):(f.up.set(0,h[_],0),f.lookAt(0,0,p[_]));const P=this._cubeSize;Kl(o,b*P,_>2?P:0,P,P),m.setRenderTarget(o),E&&m.render(M,f),m.render(e,f)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=x,m.autoClear=v,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===xo||e.mapping===yo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=g0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=m0());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new Xt(this._lodPlanes[0],l),f=l.uniforms;f.envMap.value=e;const h=this._cubeSize;Kl(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,Df)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),f=d0[(o-l-1)%d0.length];this._blur(e,l-1,l,u,f)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,f){const h=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,v=new Xt(this._lodPlanes[o],p),x=p.uniforms,S=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*ms-1),E=l/M,y=isFinite(l)?1+Math.floor(m*E):ms;y>ms&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ms}`);const _=[];let b=0;for(let U=0;U<ms;++U){const k=U/E,R=Math.exp(-k*k/2);_.push(R),U===0?b+=R:U<y&&(b+=2*R)}for(let U=0;U<_.length;U++)_[U]=_[U]/b;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=_,x.latitudinal.value=u==="latitudinal",f&&(x.poleAxis.value=f);const{_lodMax:P}=this;x.dTheta.value=M,x.mipInt.value=P-r;const T=this._sizeLods[o],H=3*T*(o>P-uo?o-P+uo:0),N=4*(this._cubeSize-T);Kl(t,H,N,3*T,2*T),h.setRenderTarget(t),h.render(v,Df)}}function m1(s){const e=[],t=[],r=[];let o=s;const l=s-uo+1+u0.length;for(let u=0;u<l;u++){const f=Math.pow(2,o);t.push(f);let h=1/f;u>s-uo?h=u0[u-s+uo-1]:u===0&&(h=0),r.push(h);const p=1/(f-2),m=-p,v=1+p,x=[m,m,v,m,v,v,m,m,v,v,m,v],S=6,M=6,E=3,y=2,_=1,b=new Float32Array(E*M*S),P=new Float32Array(y*M*S),T=new Float32Array(_*M*S);for(let N=0;N<S;N++){const U=N%3*2/3-1,k=N>2?0:-1,R=[U,k,0,U+2/3,k,0,U+2/3,k+1,0,U,k,0,U+2/3,k+1,0,U,k+1,0];b.set(R,E*M*N),P.set(x,y*M*N);const C=[N,N,N,N,N,N];T.set(C,_*M*N)}const H=new pn;H.setAttribute("position",new Ri(b,E)),H.setAttribute("uv",new Ri(P,y)),H.setAttribute("faceIndex",new Ri(T,_)),e.push(H),o>uo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function p0(s,e,t){const r=new Ss(s,e,t);return r.texture.mapping=Sc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Kl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function g1(s,e,t){const r=new Float32Array(ms),o=new I(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function m0(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function g0(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gr,depthTest:!1,depthWrite:!1})}function Jd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function v1(s){let e=new WeakMap,t=null;function r(f){if(f&&f.isTexture){const h=f.mapping,p=h===ad||h===ld,m=h===xo||h===yo;if(p||m){let v=e.get(f);const x=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return t===null&&(t=new h0(s)),v=p?t.fromEquirectangular(f,v):t.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,e.set(f,v),v.texture;if(v!==void 0)return v.texture;{const S=f.image;return p&&S&&S.height>0||m&&S&&o(S)?(t===null&&(t=new h0(s)),v=p?t.fromEquirectangular(f):t.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,e.set(f,v),f.addEventListener("dispose",l),v.texture):null}}}return f}function o(f){let h=0;const p=6;for(let m=0;m<p;m++)f[m]!==void 0&&h++;return h===p}function l(f){const h=f.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function _1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&fa("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function x1(s,e,t,r){const o={},l=new WeakMap;function u(v){const x=v.target;x.index!==null&&e.remove(x.index);for(const M in x.attributes)e.remove(x.attributes[M]);for(const M in x.morphAttributes){const E=x.morphAttributes[M];for(let y=0,_=E.length;y<_;y++)e.remove(E[y])}x.removeEventListener("dispose",u),delete o[x.id];const S=l.get(x);S&&(e.remove(S),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function f(v,x){return o[x.id]===!0||(x.addEventListener("dispose",u),o[x.id]=!0,t.memory.geometries++),x}function h(v){const x=v.attributes;for(const M in x)e.update(x[M],s.ARRAY_BUFFER);const S=v.morphAttributes;for(const M in S){const E=S[M];for(let y=0,_=E.length;y<_;y++)e.update(E[y],s.ARRAY_BUFFER)}}function p(v){const x=[],S=v.index,M=v.attributes.position;let E=0;if(S!==null){const b=S.array;E=S.version;for(let P=0,T=b.length;P<T;P+=3){const H=b[P+0],N=b[P+1],U=b[P+2];x.push(H,N,N,U,U,H)}}else if(M!==void 0){const b=M.array;E=M.version;for(let P=0,T=b.length/3-1;P<T;P+=3){const H=P+0,N=P+1,U=P+2;x.push(H,N,N,U,U,H)}}else return;const y=new(Mg(x)?bg:Cg)(x,1);y.version=E;const _=l.get(v);_&&e.remove(_),l.set(v,y)}function m(v){const x=l.get(v);if(x){const S=v.index;S!==null&&x.version<S.version&&p(v)}else p(v);return l.get(v)}return{get:f,update:h,getWireframeAttribute:m}}function y1(s,e,t){let r;function o(x){r=x}let l,u;function f(x){l=x.type,u=x.bytesPerElement}function h(x,S){s.drawElements(r,S,l,x*u),t.update(S,r,1)}function p(x,S,M){M!==0&&(s.drawElementsInstanced(r,S,l,x*u,M),t.update(S,r,M))}function m(x,S,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,x,0,M);let y=0;for(let _=0;_<M;_++)y+=S[_];t.update(y,r,1)}function v(x,S,M,E){if(M===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<x.length;_++)p(x[_]/u,S[_],E[_]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,x,0,E,0,M);let _=0;for(let b=0;b<M;b++)_+=S[b]*E[b];t.update(_,r,1)}}this.setMode=o,this.setIndex=f,this.render=h,this.renderInstances=p,this.renderMultiDraw=m,this.renderMultiDrawInstances=v}function S1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function M1(s,e,t){const r=new WeakMap,o=new Ft;function l(u,f,h){const p=u.morphTargetInfluences,m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,v=m!==void 0?m.length:0;let x=r.get(f);if(x===void 0||x.count!==v){let C=function(){k.dispose(),r.delete(f),f.removeEventListener("dispose",C)};var S=C;x!==void 0&&x.texture.dispose();const M=f.morphAttributes.position!==void 0,E=f.morphAttributes.normal!==void 0,y=f.morphAttributes.color!==void 0,_=f.morphAttributes.position||[],b=f.morphAttributes.normal||[],P=f.morphAttributes.color||[];let T=0;M===!0&&(T=1),E===!0&&(T=2),y===!0&&(T=3);let H=f.attributes.position.count*T,N=1;H>e.maxTextureSize&&(N=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const U=new Float32Array(H*N*4*v),k=new wg(U,H,N,v);k.type=or,k.needsUpdate=!0;const R=T*4;for(let B=0;B<v;B++){const Z=_[B],Y=b[B],re=P[B],ue=H*N*4*B;for(let ee=0;ee<Z.count;ee++){const he=ee*R;M===!0&&(o.fromBufferAttribute(Z,ee),U[ue+he+0]=o.x,U[ue+he+1]=o.y,U[ue+he+2]=o.z,U[ue+he+3]=0),E===!0&&(o.fromBufferAttribute(Y,ee),U[ue+he+4]=o.x,U[ue+he+5]=o.y,U[ue+he+6]=o.z,U[ue+he+7]=0),y===!0&&(o.fromBufferAttribute(re,ee),U[ue+he+8]=o.x,U[ue+he+9]=o.y,U[ue+he+10]=o.z,U[ue+he+11]=re.itemSize===4?o.w:1)}}x={count:v,texture:k,size:new ke(H,N)},r.set(f,x),f.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let M=0;for(let y=0;y<p.length;y++)M+=p[y];const E=f.morphTargetsRelative?1:1-M;h.getUniforms().setValue(s,"morphTargetBaseInfluence",E),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function E1(s,e,t,r){let o=new WeakMap;function l(h){const p=r.render.frame,m=h.geometry,v=e.get(h,m);if(o.get(v)!==p&&(e.update(v),o.set(v,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),o.get(h)!==p&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,p))),h.isSkinnedMesh){const x=h.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return v}function u(){o=new WeakMap}function f(h){const p=h.target;p.removeEventListener("dispose",f),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}class Ig extends jn{constructor(e,t,r,o,l,u,f,h,p,m=mo){if(m!==mo&&m!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===mo&&(r=ys),r===void 0&&m===Mo&&(r=So),super(null,o,l,u,f,h,m,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=f!==void 0?f:bi,this.minFilter=h!==void 0?h:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ug=new jn,v0=new Ig(1,1),Og=new wg,Fg=new cy,zg=new Lg,_0=[],x0=[],y0=new Float32Array(16),S0=new Float32Array(9),M0=new Float32Array(4);function Ao(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=_0[o];if(l===void 0&&(l=new Float32Array(o),_0[o]=l),e!==0){r.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(l,f)}return l}function an(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function ln(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Ec(s,e){let t=x0[e];t===void 0&&(t=new Int32Array(e),x0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function w1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function T1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2fv(this.addr,e),ln(t,e)}}function A1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;s.uniform3fv(this.addr,e),ln(t,e)}}function C1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4fv(this.addr,e),ln(t,e)}}function b1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(an(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,r))return;M0.set(r),s.uniformMatrix2fv(this.addr,!1,M0),ln(t,r)}}function R1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(an(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,r))return;S0.set(r),s.uniformMatrix3fv(this.addr,!1,S0),ln(t,r)}}function P1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(an(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,r))return;y0.set(r),s.uniformMatrix4fv(this.addr,!1,y0),ln(t,r)}}function L1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function D1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2iv(this.addr,e),ln(t,e)}}function N1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;s.uniform3iv(this.addr,e),ln(t,e)}}function I1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4iv(this.addr,e),ln(t,e)}}function U1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function O1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2uiv(this.addr,e),ln(t,e)}}function F1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;s.uniform3uiv(this.addr,e),ln(t,e)}}function z1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4uiv(this.addr,e),ln(t,e)}}function k1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(v0.compareFunction=yg,l=v0):l=Ug,t.setTexture2D(e||l,o)}function B1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Fg,o)}function H1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||zg,o)}function V1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Og,o)}function G1(s){switch(s){case 5126:return w1;case 35664:return T1;case 35665:return A1;case 35666:return C1;case 35674:return b1;case 35675:return R1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return I1;case 5125:return U1;case 36294:return O1;case 36295:return F1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}function W1(s,e){s.uniform1fv(this.addr,e)}function X1(s,e){const t=Ao(e,this.size,2);s.uniform2fv(this.addr,t)}function j1(s,e){const t=Ao(e,this.size,3);s.uniform3fv(this.addr,t)}function Y1(s,e){const t=Ao(e,this.size,4);s.uniform4fv(this.addr,t)}function q1(s,e){const t=Ao(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $1(s,e){const t=Ao(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function K1(s,e){const t=Ao(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Z1(s,e){s.uniform1iv(this.addr,e)}function J1(s,e){s.uniform2iv(this.addr,e)}function Q1(s,e){s.uniform3iv(this.addr,e)}function eE(s,e){s.uniform4iv(this.addr,e)}function tE(s,e){s.uniform1uiv(this.addr,e)}function nE(s,e){s.uniform2uiv(this.addr,e)}function iE(s,e){s.uniform3uiv(this.addr,e)}function rE(s,e){s.uniform4uiv(this.addr,e)}function sE(s,e,t){const r=this.cache,o=e.length,l=Ec(t,o);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||Ug,l[u])}function oE(s,e,t){const r=this.cache,o=e.length,l=Ec(t,o);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Fg,l[u])}function aE(s,e,t){const r=this.cache,o=e.length,l=Ec(t,o);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||zg,l[u])}function lE(s,e,t){const r=this.cache,o=e.length,l=Ec(t,o);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Og,l[u])}function cE(s){switch(s){case 5126:return W1;case 35664:return X1;case 35665:return j1;case 35666:return Y1;case 35674:return q1;case 35675:return $1;case 35676:return K1;case 5124:case 35670:return Z1;case 35667:case 35671:return J1;case 35668:case 35672:return Q1;case 35669:case 35673:return eE;case 5125:return tE;case 36294:return nE;case 36295:return iE;case 36296:return rE;case 35678:case 36198:case 36298:case 36306:case 35682:return sE;case 35679:case 36299:case 36307:return oE;case 35680:case 36300:case 36308:case 36293:return aE;case 36289:case 36303:case 36311:case 36292:return lE}}class uE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=G1(t.type)}}class fE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cE(t.type)}}class dE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const Ff=/(\w+)(\])?(\[|\.)?/g;function E0(s,e){s.seq.push(e),s.map[e.id]=e}function hE(s,e,t){const r=s.name,o=r.length;for(Ff.lastIndex=0;;){const l=Ff.exec(r),u=Ff.lastIndex;let f=l[1];const h=l[2]==="]",p=l[3];if(h&&(f=f|0),p===void 0||p==="["&&u+2===o){E0(t,p===void 0?new uE(f,s,e):new fE(f,s,e));break}else{let v=t.map[f];v===void 0&&(v=new dE(f),E0(t,v)),t=v}}}class mc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);hE(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const f=t[l],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function w0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const pE=37297;let mE=0;function gE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}const T0=new mt;function vE(s){Tt._getMatrix(T0,Tt.workingColorSpace,s);const e=`mat3( ${T0.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(s)){case Mc:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function A0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+gE(s.getShaderSource(e),u)}else return o}function _E(s,e){const t=vE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xE(s,e){let t;switch(e){case Sx:t="Linear";break;case Mx:t="Reinhard";break;case Ex:t="Cineon";break;case lg:t="ACESFilmic";break;case Tx:t="AgX";break;case Ax:t="Neutral";break;case wx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zl=new I;function yE(){Tt.getLuminanceCoefficients(Zl);const s=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function ME(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function EE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function da(s){return s!==""}function C0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function b0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wE=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(s){return s.replace(wE,AE)}const TE=new Map;function AE(s,e){let t=gt[e];if(t===void 0){const r=TE.get(e);if(r!==void 0)t=gt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return zd(t)}const CE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(s){return s.replace(CE,bE)}function bE(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function P0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function RE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===og?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ex?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===sr&&(e="SHADOWMAP_TYPE_VSM"),e}function PE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xo:case yo:e="ENVMAP_TYPE_CUBE";break;case Sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case yo:e="ENVMAP_MODE_REFRACTION";break}return e}function DE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ag:e="ENVMAP_BLENDING_MULTIPLY";break;case xx:e="ENVMAP_BLENDING_MIX";break;case yx:e="ENVMAP_BLENDING_ADD";break}return e}function NE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function IE(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const h=RE(t),p=PE(t),m=LE(t),v=DE(t),x=NE(t),S=SE(t),M=ME(l),E=o.createProgram();let y,_,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(da).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(da).join(`
`),_.length>0&&(_+=`
`)):(y=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),_=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wr?"#define TONE_MAPPING":"",t.toneMapping!==Wr?gt.tonemapping_pars_fragment:"",t.toneMapping!==Wr?xE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,_E("linearToOutputTexel",t.outputColorSpace),yE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),u=zd(u),u=C0(u,t),u=b0(u,t),f=zd(f),f=C0(f,t),f=b0(f,t),u=R0(u),f=R0(f),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===Vm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const P=b+y+u,T=b+_+f,H=w0(o,o.VERTEX_SHADER,P),N=w0(o,o.FRAGMENT_SHADER,T);o.attachShader(E,H),o.attachShader(E,N),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function U(B){if(s.debug.checkShaderErrors){const Z=o.getProgramInfoLog(E).trim(),Y=o.getShaderInfoLog(H).trim(),re=o.getShaderInfoLog(N).trim();let ue=!0,ee=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(ue=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,H,N);else{const he=A0(o,H,"vertex"),G=A0(o,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Z+`
`+he+`
`+G)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(Y===""||re==="")&&(ee=!1);ee&&(B.diagnostics={runnable:ue,programLog:Z,vertexShader:{log:Y,prefix:y},fragmentShader:{log:re,prefix:_}})}o.deleteShader(H),o.deleteShader(N),k=new mc(o,E),R=EE(o,E)}let k;this.getUniforms=function(){return k===void 0&&U(this),k};let R;this.getAttributes=function(){return R===void 0&&U(this),R};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(E,pE)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mE++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=H,this.fragmentShader=N,this}let UE=0;class OE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new FE(e),t.set(e,r)),r}}class FE{constructor(e){this.id=UE++,this.code=e,this.usedTimes=0}}function zE(s,e,t,r,o,l,u){const f=new Tg,h=new OE,p=new Set,m=[],v=o.logarithmicDepthBuffer,x=o.vertexTextures;let S=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(R){return p.add(R),R===0?"uv":`uv${R}`}function y(R,C,B,Z,Y){const re=Z.fog,ue=Y.geometry,ee=R.isMeshStandardMaterial?Z.environment:null,he=(R.isMeshStandardMaterial?t:e).get(R.envMap||ee),G=he&&he.mapping===Sc?he.image.height:null,de=M[R.type];R.precision!==null&&(S=o.getMaxPrecision(R.precision),S!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",S,"instead."));const fe=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,z=fe!==void 0?fe.length:0;let se=0;ue.morphAttributes.position!==void 0&&(se=1),ue.morphAttributes.normal!==void 0&&(se=2),ue.morphAttributes.color!==void 0&&(se=3);let Oe,J,me,Se;if(de){const Et=Gn[de];Oe=Et.vertexShader,J=Et.fragmentShader}else Oe=R.vertexShader,J=R.fragmentShader,h.update(R),me=h.getVertexShaderID(R),Se=h.getFragmentShaderID(R);const $=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Me=Y.isInstancedMesh===!0,ze=Y.isBatchedMesh===!0,Ve=!!R.map,tt=!!R.matcap,xt=!!he,j=!!R.aoMap,Pt=!!R.lightMap,ft=!!R.bumpMap,be=!!R.normalMap,pe=!!R.displacementMap,Ie=!!R.emissiveMap,Ee=!!R.metalnessMap,D=!!R.roughnessMap,A=R.anisotropy>0,X=R.clearcoat>0,_e=R.dispersion>0,ye=R.iridescence>0,xe=R.sheen>0,We=R.transmission>0,Ne=A&&!!R.anisotropyMap,Ge=X&&!!R.clearcoatMap,dt=X&&!!R.clearcoatNormalMap,Ce=X&&!!R.clearcoatRoughnessMap,Be=ye&&!!R.iridescenceMap,Ke=ye&&!!R.iridescenceThicknessMap,rt=xe&&!!R.sheenColorMap,Xe=xe&&!!R.sheenRoughnessMap,pt=!!R.specularMap,st=!!R.specularColorMap,Mt=!!R.specularIntensityMap,O=We&&!!R.transmissionMap,ie=We&&!!R.thicknessMap,oe=!!R.gradientMap,ge=!!R.alphaMap,Ue=R.alphaTest>0,Fe=!!R.alphaHash,lt=!!R.extensions;let zt=Wr;R.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(zt=s.toneMapping);const en={shaderID:de,shaderType:R.type,shaderName:R.name,vertexShader:Oe,fragmentShader:J,defines:R.defines,customVertexShaderID:me,customFragmentShaderID:Se,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:S,batching:ze,batchingColor:ze&&Y._colorsTexture!==null,instancing:Me,instancingColor:Me&&Y.instanceColor!==null,instancingMorph:Me&&Y.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:wo,alphaToCoverage:!!R.alphaToCoverage,map:Ve,matcap:tt,envMap:xt,envMapMode:xt&&he.mapping,envMapCubeUVHeight:G,aoMap:j,lightMap:Pt,bumpMap:ft,normalMap:be,displacementMap:x&&pe,emissiveMap:Ie,normalMapObjectSpace:be&&R.normalMapType===Lx,normalMapTangentSpace:be&&R.normalMapType===Px,metalnessMap:Ee,roughnessMap:D,anisotropy:A,anisotropyMap:Ne,clearcoat:X,clearcoatMap:Ge,clearcoatNormalMap:dt,clearcoatRoughnessMap:Ce,dispersion:_e,iridescence:ye,iridescenceMap:Be,iridescenceThicknessMap:Ke,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:Xe,specularMap:pt,specularColorMap:st,specularIntensityMap:Mt,transmission:We,transmissionMap:O,thicknessMap:ie,gradientMap:oe,opaque:R.transparent===!1&&R.blending===po&&R.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ue,alphaHash:Fe,combine:R.combine,mapUv:Ve&&E(R.map.channel),aoMapUv:j&&E(R.aoMap.channel),lightMapUv:Pt&&E(R.lightMap.channel),bumpMapUv:ft&&E(R.bumpMap.channel),normalMapUv:be&&E(R.normalMap.channel),displacementMapUv:pe&&E(R.displacementMap.channel),emissiveMapUv:Ie&&E(R.emissiveMap.channel),metalnessMapUv:Ee&&E(R.metalnessMap.channel),roughnessMapUv:D&&E(R.roughnessMap.channel),anisotropyMapUv:Ne&&E(R.anisotropyMap.channel),clearcoatMapUv:Ge&&E(R.clearcoatMap.channel),clearcoatNormalMapUv:dt&&E(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&E(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&E(R.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&E(R.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&E(R.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&E(R.sheenRoughnessMap.channel),specularMapUv:pt&&E(R.specularMap.channel),specularColorMapUv:st&&E(R.specularColorMap.channel),specularIntensityMapUv:Mt&&E(R.specularIntensityMap.channel),transmissionMapUv:O&&E(R.transmissionMap.channel),thicknessMapUv:ie&&E(R.thicknessMap.channel),alphaMapUv:ge&&E(R.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(be||A),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ue.attributes.uv&&(Ve||ge),fog:!!re,useFog:R.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:ve,skinning:Y.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:se,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:zt,decodeVideoTexture:Ve&&R.map.isVideoTexture===!0&&Tt.getTransfer(R.map.colorSpace)===Nt,decodeVideoTextureEmissive:Ie&&R.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(R.emissiveMap.colorSpace)===Nt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Wn,flipSided:R.side===Xn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:lt&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&R.extensions.multiDraw===!0||ze)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return en.vertexUv1s=p.has(1),en.vertexUv2s=p.has(2),en.vertexUv3s=p.has(3),p.clear(),en}function _(R){const C=[];if(R.shaderID?C.push(R.shaderID):(C.push(R.customVertexShaderID),C.push(R.customFragmentShaderID)),R.defines!==void 0)for(const B in R.defines)C.push(B),C.push(R.defines[B]);return R.isRawShaderMaterial===!1&&(b(C,R),P(C,R),C.push(s.outputColorSpace)),C.push(R.customProgramCacheKey),C.join()}function b(R,C){R.push(C.precision),R.push(C.outputColorSpace),R.push(C.envMapMode),R.push(C.envMapCubeUVHeight),R.push(C.mapUv),R.push(C.alphaMapUv),R.push(C.lightMapUv),R.push(C.aoMapUv),R.push(C.bumpMapUv),R.push(C.normalMapUv),R.push(C.displacementMapUv),R.push(C.emissiveMapUv),R.push(C.metalnessMapUv),R.push(C.roughnessMapUv),R.push(C.anisotropyMapUv),R.push(C.clearcoatMapUv),R.push(C.clearcoatNormalMapUv),R.push(C.clearcoatRoughnessMapUv),R.push(C.iridescenceMapUv),R.push(C.iridescenceThicknessMapUv),R.push(C.sheenColorMapUv),R.push(C.sheenRoughnessMapUv),R.push(C.specularMapUv),R.push(C.specularColorMapUv),R.push(C.specularIntensityMapUv),R.push(C.transmissionMapUv),R.push(C.thicknessMapUv),R.push(C.combine),R.push(C.fogExp2),R.push(C.sizeAttenuation),R.push(C.morphTargetsCount),R.push(C.morphAttributeCount),R.push(C.numDirLights),R.push(C.numPointLights),R.push(C.numSpotLights),R.push(C.numSpotLightMaps),R.push(C.numHemiLights),R.push(C.numRectAreaLights),R.push(C.numDirLightShadows),R.push(C.numPointLightShadows),R.push(C.numSpotLightShadows),R.push(C.numSpotLightShadowsWithMaps),R.push(C.numLightProbes),R.push(C.shadowMapType),R.push(C.toneMapping),R.push(C.numClippingPlanes),R.push(C.numClipIntersection),R.push(C.depthPacking)}function P(R,C){f.disableAll(),C.supportsVertexTextures&&f.enable(0),C.instancing&&f.enable(1),C.instancingColor&&f.enable(2),C.instancingMorph&&f.enable(3),C.matcap&&f.enable(4),C.envMap&&f.enable(5),C.normalMapObjectSpace&&f.enable(6),C.normalMapTangentSpace&&f.enable(7),C.clearcoat&&f.enable(8),C.iridescence&&f.enable(9),C.alphaTest&&f.enable(10),C.vertexColors&&f.enable(11),C.vertexAlphas&&f.enable(12),C.vertexUv1s&&f.enable(13),C.vertexUv2s&&f.enable(14),C.vertexUv3s&&f.enable(15),C.vertexTangents&&f.enable(16),C.anisotropy&&f.enable(17),C.alphaHash&&f.enable(18),C.batching&&f.enable(19),C.dispersion&&f.enable(20),C.batchingColor&&f.enable(21),R.push(f.mask),f.disableAll(),C.fog&&f.enable(0),C.useFog&&f.enable(1),C.flatShading&&f.enable(2),C.logarithmicDepthBuffer&&f.enable(3),C.reverseDepthBuffer&&f.enable(4),C.skinning&&f.enable(5),C.morphTargets&&f.enable(6),C.morphNormals&&f.enable(7),C.morphColors&&f.enable(8),C.premultipliedAlpha&&f.enable(9),C.shadowMapEnabled&&f.enable(10),C.doubleSided&&f.enable(11),C.flipSided&&f.enable(12),C.useDepthPacking&&f.enable(13),C.dithering&&f.enable(14),C.transmission&&f.enable(15),C.sheen&&f.enable(16),C.opaque&&f.enable(17),C.pointsUvs&&f.enable(18),C.decodeVideoTexture&&f.enable(19),C.decodeVideoTextureEmissive&&f.enable(20),C.alphaToCoverage&&f.enable(21),R.push(f.mask)}function T(R){const C=M[R.type];let B;if(C){const Z=Gn[C];B=Zd.clone(Z.uniforms)}else B=R.uniforms;return B}function H(R,C){let B;for(let Z=0,Y=m.length;Z<Y;Z++){const re=m[Z];if(re.cacheKey===C){B=re,++B.usedTimes;break}}return B===void 0&&(B=new IE(s,C,R,l),m.push(B)),B}function N(R){if(--R.usedTimes===0){const C=m.indexOf(R);m[C]=m[m.length-1],m.pop(),R.destroy()}}function U(R){h.remove(R)}function k(){h.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:T,acquireProgram:H,releaseProgram:N,releaseShaderCache:U,programs:m,dispose:k}}function kE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function o(u,f,h){s.get(u)[f]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function BE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function L0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function D0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(v,x,S,M,E,y){let _=s[e];return _===void 0?(_={id:v.id,object:v,geometry:x,material:S,groupOrder:M,renderOrder:v.renderOrder,z:E,group:y},s[e]=_):(_.id=v.id,_.object=v,_.geometry=x,_.material=S,_.groupOrder=M,_.renderOrder=v.renderOrder,_.z=E,_.group=y),e++,_}function f(v,x,S,M,E,y){const _=u(v,x,S,M,E,y);S.transmission>0?r.push(_):S.transparent===!0?o.push(_):t.push(_)}function h(v,x,S,M,E,y){const _=u(v,x,S,M,E,y);S.transmission>0?r.unshift(_):S.transparent===!0?o.unshift(_):t.unshift(_)}function p(v,x){t.length>1&&t.sort(v||BE),r.length>1&&r.sort(x||L0),o.length>1&&o.sort(x||L0)}function m(){for(let v=e,x=s.length;v<x;v++){const S=s[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:f,unshift:h,finish:m,sort:p}}function HE(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new D0,s.set(r,[u])):o>=l.length?(u=new D0,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function VE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new vt};break;case"SpotLight":t={position:new I,direction:new I,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function GE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let WE=0;function XE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function jE(s){const e=new VE,t=GE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new I);const o=new I,l=new jt,u=new jt;function f(p){let m=0,v=0,x=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let S=0,M=0,E=0,y=0,_=0,b=0,P=0,T=0,H=0,N=0,U=0;p.sort(XE);for(let R=0,C=p.length;R<C;R++){const B=p[R],Z=B.color,Y=B.intensity,re=B.distance,ue=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)m+=Z.r*Y,v+=Z.g*Y,x+=Z.b*Y;else if(B.isLightProbe){for(let ee=0;ee<9;ee++)r.probe[ee].addScaledVector(B.sh.coefficients[ee],Y);U++}else if(B.isDirectionalLight){const ee=e.get(B);if(ee.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const he=B.shadow,G=t.get(B);G.shadowIntensity=he.intensity,G.shadowBias=he.bias,G.shadowNormalBias=he.normalBias,G.shadowRadius=he.radius,G.shadowMapSize=he.mapSize,r.directionalShadow[S]=G,r.directionalShadowMap[S]=ue,r.directionalShadowMatrix[S]=B.shadow.matrix,b++}r.directional[S]=ee,S++}else if(B.isSpotLight){const ee=e.get(B);ee.position.setFromMatrixPosition(B.matrixWorld),ee.color.copy(Z).multiplyScalar(Y),ee.distance=re,ee.coneCos=Math.cos(B.angle),ee.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ee.decay=B.decay,r.spot[E]=ee;const he=B.shadow;if(B.map&&(r.spotLightMap[H]=B.map,H++,he.updateMatrices(B),B.castShadow&&N++),r.spotLightMatrix[E]=he.matrix,B.castShadow){const G=t.get(B);G.shadowIntensity=he.intensity,G.shadowBias=he.bias,G.shadowNormalBias=he.normalBias,G.shadowRadius=he.radius,G.shadowMapSize=he.mapSize,r.spotShadow[E]=G,r.spotShadowMap[E]=ue,T++}E++}else if(B.isRectAreaLight){const ee=e.get(B);ee.color.copy(Z).multiplyScalar(Y),ee.halfWidth.set(B.width*.5,0,0),ee.halfHeight.set(0,B.height*.5,0),r.rectArea[y]=ee,y++}else if(B.isPointLight){const ee=e.get(B);if(ee.color.copy(B.color).multiplyScalar(B.intensity),ee.distance=B.distance,ee.decay=B.decay,B.castShadow){const he=B.shadow,G=t.get(B);G.shadowIntensity=he.intensity,G.shadowBias=he.bias,G.shadowNormalBias=he.normalBias,G.shadowRadius=he.radius,G.shadowMapSize=he.mapSize,G.shadowCameraNear=he.camera.near,G.shadowCameraFar=he.camera.far,r.pointShadow[M]=G,r.pointShadowMap[M]=ue,r.pointShadowMatrix[M]=B.shadow.matrix,P++}r.point[M]=ee,M++}else if(B.isHemisphereLight){const ee=e.get(B);ee.skyColor.copy(B.color).multiplyScalar(Y),ee.groundColor.copy(B.groundColor).multiplyScalar(Y),r.hemi[_]=ee,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=v,r.ambient[2]=x;const k=r.hash;(k.directionalLength!==S||k.pointLength!==M||k.spotLength!==E||k.rectAreaLength!==y||k.hemiLength!==_||k.numDirectionalShadows!==b||k.numPointShadows!==P||k.numSpotShadows!==T||k.numSpotMaps!==H||k.numLightProbes!==U)&&(r.directional.length=S,r.spot.length=E,r.rectArea.length=y,r.point.length=M,r.hemi.length=_,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=T+H-N,r.spotLightMap.length=H,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=U,k.directionalLength=S,k.pointLength=M,k.spotLength=E,k.rectAreaLength=y,k.hemiLength=_,k.numDirectionalShadows=b,k.numPointShadows=P,k.numSpotShadows=T,k.numSpotMaps=H,k.numLightProbes=U,r.version=WE++)}function h(p,m){let v=0,x=0,S=0,M=0,E=0;const y=m.matrixWorldInverse;for(let _=0,b=p.length;_<b;_++){const P=p[_];if(P.isDirectionalLight){const T=r.directional[v];T.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(y),v++}else if(P.isSpotLight){const T=r.spot[S];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(y),T.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(y),S++}else if(P.isRectAreaLight){const T=r.rectArea[M];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(y),u.identity(),l.copy(P.matrixWorld),l.premultiply(y),u.extractRotation(l),T.halfWidth.set(P.width*.5,0,0),T.halfHeight.set(0,P.height*.5,0),T.halfWidth.applyMatrix4(u),T.halfHeight.applyMatrix4(u),M++}else if(P.isPointLight){const T=r.point[x];T.position.setFromMatrixPosition(P.matrixWorld),T.position.applyMatrix4(y),x++}else if(P.isHemisphereLight){const T=r.hemi[E];T.direction.setFromMatrixPosition(P.matrixWorld),T.direction.transformDirection(y),E++}}}return{setup:f,setupView:h,state:r}}function N0(s){const e=new jE(s),t=[],r=[];function o(m){p.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function f(){e.setup(t)}function h(m){e.setupView(t,m)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:f,setupLightsView:h,pushLight:l,pushShadow:u}}function YE(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let f;return u===void 0?(f=new N0(s),e.set(o,[f])):l>=u.length?(f=new N0(s),u.push(f)):f=u[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}class qE extends Ma{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $E extends Ma{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const KE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function JE(s,e,t){let r=new Dg;const o=new ke,l=new ke,u=new Ft,f=new qE({depthPacking:Rx}),h=new $E,p={},m=t.maxTextureSize,v={[Xr]:Xn,[Xn]:Xr,[Wn]:Wn},x=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:KE,fragmentShader:ZE}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const M=new pn;M.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Xt(M,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=og;let _=this.type;this.render=function(N,U,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||N.length===0)return;const R=s.getRenderTarget(),C=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(Gr),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const Y=_!==sr&&this.type===sr,re=_===sr&&this.type!==sr;for(let ue=0,ee=N.length;ue<ee;ue++){const he=N[ue],G=he.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const de=G.getFrameExtents();if(o.multiply(de),l.copy(G.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/de.x),o.x=l.x*de.x,G.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/de.y),o.y=l.y*de.y,G.mapSize.y=l.y)),G.map===null||Y===!0||re===!0){const z=this.type!==sr?{minFilter:bi,magFilter:bi}:{};G.map!==null&&G.map.dispose(),G.map=new Ss(o.x,o.y,z),G.map.texture.name=he.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const fe=G.getViewportCount();for(let z=0;z<fe;z++){const se=G.getViewport(z);u.set(l.x*se.x,l.y*se.y,l.x*se.z,l.y*se.w),Z.viewport(u),G.updateMatrices(he,z),r=G.getFrustum(),T(U,k,G.camera,he,this.type)}G.isPointLightShadow!==!0&&this.type===sr&&b(G,k),G.needsUpdate=!1}_=this.type,y.needsUpdate=!1,s.setRenderTarget(R,C,B)};function b(N,U){const k=e.update(E);x.defines.VSM_SAMPLES!==N.blurSamples&&(x.defines.VSM_SAMPLES=N.blurSamples,S.defines.VSM_SAMPLES=N.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Ss(o.x,o.y)),x.uniforms.shadow_pass.value=N.map.texture,x.uniforms.resolution.value=N.mapSize,x.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(U,null,k,x,E,null),S.uniforms.shadow_pass.value=N.mapPass.texture,S.uniforms.resolution.value=N.mapSize,S.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(U,null,k,S,E,null)}function P(N,U,k,R){let C=null;const B=k.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(B!==void 0)C=B;else if(C=k.isPointLight===!0?h:f,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const Z=C.uuid,Y=U.uuid;let re=p[Z];re===void 0&&(re={},p[Z]=re);let ue=re[Y];ue===void 0&&(ue=C.clone(),re[Y]=ue,U.addEventListener("dispose",H)),C=ue}if(C.visible=U.visible,C.wireframe=U.wireframe,R===sr?C.side=U.shadowSide!==null?U.shadowSide:U.side:C.side=U.shadowSide!==null?U.shadowSide:v[U.side],C.alphaMap=U.alphaMap,C.alphaTest=U.alphaTest,C.map=U.map,C.clipShadows=U.clipShadows,C.clippingPlanes=U.clippingPlanes,C.clipIntersection=U.clipIntersection,C.displacementMap=U.displacementMap,C.displacementScale=U.displacementScale,C.displacementBias=U.displacementBias,C.wireframeLinewidth=U.wireframeLinewidth,C.linewidth=U.linewidth,k.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Z=s.properties.get(C);Z.light=k}return C}function T(N,U,k,R,C){if(N.visible===!1)return;if(N.layers.test(U.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&C===sr)&&(!N.frustumCulled||r.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,N.matrixWorld);const Y=e.update(N),re=N.material;if(Array.isArray(re)){const ue=Y.groups;for(let ee=0,he=ue.length;ee<he;ee++){const G=ue[ee],de=re[G.materialIndex];if(de&&de.visible){const fe=P(N,de,R,C);N.onBeforeShadow(s,N,U,k,Y,fe,G),s.renderBufferDirect(k,null,Y,fe,N,G),N.onAfterShadow(s,N,U,k,Y,fe,G)}}}else if(re.visible){const ue=P(N,re,R,C);N.onBeforeShadow(s,N,U,k,Y,ue,null),s.renderBufferDirect(k,null,Y,ue,N,null),N.onAfterShadow(s,N,U,k,Y,ue,null)}}const Z=N.children;for(let Y=0,re=Z.length;Y<re;Y++)T(Z[Y],U,k,R,C)}function H(N){N.target.removeEventListener("dispose",H);for(const k in p){const R=p[k],C=N.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}const QE={[ed]:td,[nd]:sd,[id]:od,[_o]:rd,[td]:ed,[sd]:nd,[od]:id,[rd]:_o};function ew(s,e){function t(){let O=!1;const ie=new Ft;let oe=null;const ge=new Ft(0,0,0,0);return{setMask:function(Ue){oe!==Ue&&!O&&(s.colorMask(Ue,Ue,Ue,Ue),oe=Ue)},setLocked:function(Ue){O=Ue},setClear:function(Ue,Fe,lt,zt,en){en===!0&&(Ue*=zt,Fe*=zt,lt*=zt),ie.set(Ue,Fe,lt,zt),ge.equals(ie)===!1&&(s.clearColor(Ue,Fe,lt,zt),ge.copy(ie))},reset:function(){O=!1,oe=null,ge.set(-1,0,0,0)}}}function r(){let O=!1,ie=!1,oe=null,ge=null,Ue=null;return{setReversed:function(Fe){if(ie!==Fe){const lt=e.get("EXT_clip_control");ie?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);const zt=Ue;Ue=null,this.setClear(zt)}ie=Fe},getReversed:function(){return ie},setTest:function(Fe){Fe?$(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(Fe){oe!==Fe&&!O&&(s.depthMask(Fe),oe=Fe)},setFunc:function(Fe){if(ie&&(Fe=QE[Fe]),ge!==Fe){switch(Fe){case ed:s.depthFunc(s.NEVER);break;case td:s.depthFunc(s.ALWAYS);break;case nd:s.depthFunc(s.LESS);break;case _o:s.depthFunc(s.LEQUAL);break;case id:s.depthFunc(s.EQUAL);break;case rd:s.depthFunc(s.GEQUAL);break;case sd:s.depthFunc(s.GREATER);break;case od:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=Fe}},setLocked:function(Fe){O=Fe},setClear:function(Fe){Ue!==Fe&&(ie&&(Fe=1-Fe),s.clearDepth(Fe),Ue=Fe)},reset:function(){O=!1,oe=null,ge=null,Ue=null,ie=!1}}}function o(){let O=!1,ie=null,oe=null,ge=null,Ue=null,Fe=null,lt=null,zt=null,en=null;return{setTest:function(Et){O||(Et?$(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(Et){ie!==Et&&!O&&(s.stencilMask(Et),ie=Et)},setFunc:function(Et,In,bn){(oe!==Et||ge!==In||Ue!==bn)&&(s.stencilFunc(Et,In,bn),oe=Et,ge=In,Ue=bn)},setOp:function(Et,In,bn){(Fe!==Et||lt!==In||zt!==bn)&&(s.stencilOp(Et,In,bn),Fe=Et,lt=In,zt=bn)},setLocked:function(Et){O=Et},setClear:function(Et){en!==Et&&(s.clearStencil(Et),en=Et)},reset:function(){O=!1,ie=null,oe=null,ge=null,Ue=null,Fe=null,lt=null,zt=null,en=null}}}const l=new t,u=new r,f=new o,h=new WeakMap,p=new WeakMap;let m={},v={},x=new WeakMap,S=[],M=null,E=!1,y=null,_=null,b=null,P=null,T=null,H=null,N=null,U=new vt(0,0,0),k=0,R=!1,C=null,B=null,Z=null,Y=null,re=null;const ue=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,he=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(G)[1]),ee=he>=1):G.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),ee=he>=2);let de=null,fe={};const z=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),Oe=new Ft().fromArray(z),J=new Ft().fromArray(se);function me(O,ie,oe,ge){const Ue=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(O,Fe),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let lt=0;lt<oe;lt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(ie+lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return Fe}const Se={};Se[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),$(s.DEPTH_TEST),u.setFunc(_o),ft(!1),be(zm),$(s.CULL_FACE),j(Gr);function $(O){m[O]!==!0&&(s.enable(O),m[O]=!0)}function ve(O){m[O]!==!1&&(s.disable(O),m[O]=!1)}function Me(O,ie){return v[O]!==ie?(s.bindFramebuffer(O,ie),v[O]=ie,O===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=ie),O===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function ze(O,ie){let oe=S,ge=!1;if(O){oe=x.get(ie),oe===void 0&&(oe=[],x.set(ie,oe));const Ue=O.textures;if(oe.length!==Ue.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,lt=Ue.length;Fe<lt;Fe++)oe[Fe]=s.COLOR_ATTACHMENT0+Fe;oe.length=Ue.length,ge=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,ge=!0);ge&&s.drawBuffers(oe)}function Ve(O){return M!==O?(s.useProgram(O),M=O,!0):!1}const tt={[ps]:s.FUNC_ADD,[nx]:s.FUNC_SUBTRACT,[ix]:s.FUNC_REVERSE_SUBTRACT};tt[rx]=s.MIN,tt[sx]=s.MAX;const xt={[ox]:s.ZERO,[ax]:s.ONE,[lx]:s.SRC_COLOR,[Jf]:s.SRC_ALPHA,[px]:s.SRC_ALPHA_SATURATE,[dx]:s.DST_COLOR,[ux]:s.DST_ALPHA,[cx]:s.ONE_MINUS_SRC_COLOR,[Qf]:s.ONE_MINUS_SRC_ALPHA,[hx]:s.ONE_MINUS_DST_COLOR,[fx]:s.ONE_MINUS_DST_ALPHA,[mx]:s.CONSTANT_COLOR,[gx]:s.ONE_MINUS_CONSTANT_COLOR,[vx]:s.CONSTANT_ALPHA,[_x]:s.ONE_MINUS_CONSTANT_ALPHA};function j(O,ie,oe,ge,Ue,Fe,lt,zt,en,Et){if(O===Gr){E===!0&&(ve(s.BLEND),E=!1);return}if(E===!1&&($(s.BLEND),E=!0),O!==tx){if(O!==y||Et!==R){if((_!==ps||T!==ps)&&(s.blendEquation(s.FUNC_ADD),_=ps,T=ps),Et)switch(O){case po:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ai:s.blendFunc(s.ONE,s.ONE);break;case km:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case po:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ai:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case km:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,P=null,H=null,N=null,U.set(0,0,0),k=0,y=O,R=Et}return}Ue=Ue||ie,Fe=Fe||oe,lt=lt||ge,(ie!==_||Ue!==T)&&(s.blendEquationSeparate(tt[ie],tt[Ue]),_=ie,T=Ue),(oe!==b||ge!==P||Fe!==H||lt!==N)&&(s.blendFuncSeparate(xt[oe],xt[ge],xt[Fe],xt[lt]),b=oe,P=ge,H=Fe,N=lt),(zt.equals(U)===!1||en!==k)&&(s.blendColor(zt.r,zt.g,zt.b,en),U.copy(zt),k=en),y=O,R=!1}function Pt(O,ie){O.side===Wn?ve(s.CULL_FACE):$(s.CULL_FACE);let oe=O.side===Xn;ie&&(oe=!oe),ft(oe),O.blending===po&&O.transparent===!1?j(Gr):j(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),u.setFunc(O.depthFunc),u.setTest(O.depthTest),u.setMask(O.depthWrite),l.setMask(O.colorWrite);const ge=O.stencilWrite;f.setTest(ge),ge&&(f.setMask(O.stencilWriteMask),f.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),f.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ie(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(O){C!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),C=O)}function be(O){O!==J_?($(s.CULL_FACE),O!==B&&(O===zm?s.cullFace(s.BACK):O===Q_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),B=O}function pe(O){O!==Z&&(ee&&s.lineWidth(O),Z=O)}function Ie(O,ie,oe){O?($(s.POLYGON_OFFSET_FILL),(Y!==ie||re!==oe)&&(s.polygonOffset(ie,oe),Y=ie,re=oe)):ve(s.POLYGON_OFFSET_FILL)}function Ee(O){O?$(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function D(O){O===void 0&&(O=s.TEXTURE0+ue-1),de!==O&&(s.activeTexture(O),de=O)}function A(O,ie,oe){oe===void 0&&(de===null?oe=s.TEXTURE0+ue-1:oe=de);let ge=fe[oe];ge===void 0&&(ge={type:void 0,texture:void 0},fe[oe]=ge),(ge.type!==O||ge.texture!==ie)&&(de!==oe&&(s.activeTexture(oe),de=oe),s.bindTexture(O,ie||Se[O]),ge.type=O,ge.texture=ie)}function X(){const O=fe[de];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function _e(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ke(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(O){Oe.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Oe.copy(O))}function Xe(O){J.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function pt(O,ie){let oe=p.get(ie);oe===void 0&&(oe=new WeakMap,p.set(ie,oe));let ge=oe.get(O);ge===void 0&&(ge=s.getUniformBlockIndex(ie,O.name),oe.set(O,ge))}function st(O,ie){const ge=p.get(ie).get(O);h.get(ie)!==ge&&(s.uniformBlockBinding(ie,ge,O.__bindingPointIndex),h.set(ie,ge))}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},de=null,fe={},v={},x=new WeakMap,S=[],M=null,E=!1,y=null,_=null,b=null,P=null,T=null,H=null,N=null,U=new vt(0,0,0),k=0,R=!1,C=null,B=null,Z=null,Y=null,re=null,Oe.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:$,disable:ve,bindFramebuffer:Me,drawBuffers:ze,useProgram:Ve,setBlending:j,setMaterial:Pt,setFlipSided:ft,setCullFace:be,setLineWidth:pe,setPolygonOffset:Ie,setScissorTest:Ee,activeTexture:D,bindTexture:A,unbindTexture:X,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:Be,texImage3D:Ke,updateUBOMapping:pt,uniformBlockBinding:st,texStorage2D:dt,texStorage3D:Ce,texSubImage2D:xe,texSubImage3D:We,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ge,scissor:rt,viewport:Xe,reset:Mt}}function I0(s,e,t,r){const o=tw(r);switch(t){case hg:return s*e;case mg:return s*e;case gg:return s*e*2;case vg:return s*e/o.components*o.byteLength;case jd:return s*e/o.components*o.byteLength;case _g:return s*e*2/o.components*o.byteLength;case Yd:return s*e*2/o.components*o.byteLength;case pg:return s*e*3/o.components*o.byteLength;case Ci:return s*e*4/o.components*o.byteLength;case qd:return s*e*4/o.components*o.byteLength;case uc:case fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dc:case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dd:case pd:return Math.max(s,16)*Math.max(e,8)/4;case fd:case hd:return Math.max(s,8)*Math.max(e,8)/2;case md:case gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _d:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case yd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Md:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ed:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case wd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Td:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ad:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case bd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Pd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case pc:case Dd:case Nd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xg:case Id:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ud:case Od:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tw(s){switch(s){case ur:case ug:return{byteLength:1,components:1};case xa:case fg:case Sa:return{byteLength:2,components:1};case Wd:case Xd:return{byteLength:2,components:4};case ys:case Gd:case or:return{byteLength:4,components:1};case dg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function nw(s,e,t,r,o,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ke,m=new WeakMap;let v;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,A){return S?new OffscreenCanvas(D,A):_c("canvas")}function E(D,A,X){let _e=1;const ye=Ee(D);if((ye.width>X||ye.height>X)&&(_e=X/Math.max(ye.width,ye.height)),_e<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const xe=Math.floor(_e*ye.width),We=Math.floor(_e*ye.height);v===void 0&&(v=M(xe,We));const Ne=A?M(xe,We):v;return Ne.width=xe,Ne.height=We,Ne.getContext("2d").drawImage(D,0,0,xe,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+xe+"x"+We+")."),Ne}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),D;return D}function y(D){return D.generateMipmaps}function _(D){s.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(D,A,X,_e,ye=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xe=A;if(A===s.RED&&(X===s.FLOAT&&(xe=s.R32F),X===s.HALF_FLOAT&&(xe=s.R16F),X===s.UNSIGNED_BYTE&&(xe=s.R8)),A===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(xe=s.R8UI),X===s.UNSIGNED_SHORT&&(xe=s.R16UI),X===s.UNSIGNED_INT&&(xe=s.R32UI),X===s.BYTE&&(xe=s.R8I),X===s.SHORT&&(xe=s.R16I),X===s.INT&&(xe=s.R32I)),A===s.RG&&(X===s.FLOAT&&(xe=s.RG32F),X===s.HALF_FLOAT&&(xe=s.RG16F),X===s.UNSIGNED_BYTE&&(xe=s.RG8)),A===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(xe=s.RG8UI),X===s.UNSIGNED_SHORT&&(xe=s.RG16UI),X===s.UNSIGNED_INT&&(xe=s.RG32UI),X===s.BYTE&&(xe=s.RG8I),X===s.SHORT&&(xe=s.RG16I),X===s.INT&&(xe=s.RG32I)),A===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(xe=s.RGB8UI),X===s.UNSIGNED_SHORT&&(xe=s.RGB16UI),X===s.UNSIGNED_INT&&(xe=s.RGB32UI),X===s.BYTE&&(xe=s.RGB8I),X===s.SHORT&&(xe=s.RGB16I),X===s.INT&&(xe=s.RGB32I)),A===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(xe=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(xe=s.RGBA16UI),X===s.UNSIGNED_INT&&(xe=s.RGBA32UI),X===s.BYTE&&(xe=s.RGBA8I),X===s.SHORT&&(xe=s.RGBA16I),X===s.INT&&(xe=s.RGBA32I)),A===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(xe=s.RGB9_E5),A===s.RGBA){const We=ye?Mc:Tt.getTransfer(_e);X===s.FLOAT&&(xe=s.RGBA32F),X===s.HALF_FLOAT&&(xe=s.RGBA16F),X===s.UNSIGNED_BYTE&&(xe=We===Nt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(xe=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(xe=s.RGB5_A1)}return(xe===s.R16F||xe===s.R32F||xe===s.RG16F||xe===s.RG32F||xe===s.RGBA16F||xe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function T(D,A){let X;return D?A===null||A===ys||A===So?X=s.DEPTH24_STENCIL8:A===or?X=s.DEPTH32F_STENCIL8:A===xa&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ys||A===So?X=s.DEPTH_COMPONENT24:A===or?X=s.DEPTH_COMPONENT32F:A===xa&&(X=s.DEPTH_COMPONENT16),X}function H(D,A){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==bi&&D.minFilter!==Bi?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function N(D){const A=D.target;A.removeEventListener("dispose",N),k(A),A.isVideoTexture&&m.delete(A)}function U(D){const A=D.target;A.removeEventListener("dispose",U),C(A)}function k(D){const A=r.get(D);if(A.__webglInit===void 0)return;const X=D.source,_e=x.get(X);if(_e){const ye=_e[A.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&R(D),Object.keys(_e).length===0&&x.delete(X)}r.remove(D)}function R(D){const A=r.get(D);s.deleteTexture(A.__webglTexture);const X=D.source,_e=x.get(X);delete _e[A.__cacheKey],u.memory.textures--}function C(D){const A=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(A.__webglFramebuffer[_e]))for(let ye=0;ye<A.__webglFramebuffer[_e].length;ye++)s.deleteFramebuffer(A.__webglFramebuffer[_e][ye]);else s.deleteFramebuffer(A.__webglFramebuffer[_e]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[_e])}else{if(Array.isArray(A.__webglFramebuffer))for(let _e=0;_e<A.__webglFramebuffer.length;_e++)s.deleteFramebuffer(A.__webglFramebuffer[_e]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _e=0;_e<A.__webglColorRenderbuffer.length;_e++)A.__webglColorRenderbuffer[_e]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[_e]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const X=D.textures;for(let _e=0,ye=X.length;_e<ye;_e++){const xe=r.get(X[_e]);xe.__webglTexture&&(s.deleteTexture(xe.__webglTexture),u.memory.textures--),r.remove(X[_e])}r.remove(D)}let B=0;function Z(){B=0}function Y(){const D=B;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),B+=1,D}function re(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function ue(D,A){const X=r.get(D);if(D.isVideoTexture&&pe(D),D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){const _e=D.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,D,A);return}}t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+A)}function ee(D,A){const X=r.get(D);if(D.version>0&&X.__version!==D.version){J(X,D,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+A)}function he(D,A){const X=r.get(D);if(D.version>0&&X.__version!==D.version){J(X,D,A);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+A)}function G(D,A){const X=r.get(D);if(D.version>0&&X.__version!==D.version){me(X,D,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+A)}const de={[cd]:s.REPEAT,[gs]:s.CLAMP_TO_EDGE,[ud]:s.MIRRORED_REPEAT},fe={[bi]:s.NEAREST,[Cx]:s.NEAREST_MIPMAP_NEAREST,[Ll]:s.NEAREST_MIPMAP_LINEAR,[Bi]:s.LINEAR,[ff]:s.LINEAR_MIPMAP_NEAREST,[vs]:s.LINEAR_MIPMAP_LINEAR},z={[Dx]:s.NEVER,[zx]:s.ALWAYS,[Nx]:s.LESS,[yg]:s.LEQUAL,[Ix]:s.EQUAL,[Fx]:s.GEQUAL,[Ux]:s.GREATER,[Ox]:s.NOTEQUAL};function se(D,A){if(A.type===or&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Bi||A.magFilter===ff||A.magFilter===Ll||A.magFilter===vs||A.minFilter===Bi||A.minFilter===ff||A.minFilter===Ll||A.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,de[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,de[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,de[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,fe[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,fe[A.minFilter]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,z[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===bi||A.minFilter!==Ll&&A.minFilter!==vs||A.type===or&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Oe(D,A){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",N));const _e=A.source;let ye=x.get(_e);ye===void 0&&(ye={},x.set(_e,ye));const xe=re(A);if(xe!==D.__cacheKey){ye[xe]===void 0&&(ye[xe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,X=!0),ye[xe].usedTimes++;const We=ye[D.__cacheKey];We!==void 0&&(ye[D.__cacheKey].usedTimes--,We.usedTimes===0&&R(A)),D.__cacheKey=xe,D.__webglTexture=ye[xe].texture}return X}function J(D,A,X){let _e=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_e=s.TEXTURE_3D);const ye=Oe(D,A),xe=A.source;t.bindTexture(_e,D.__webglTexture,s.TEXTURE0+X);const We=r.get(xe);if(xe.version!==We.__version||ye===!0){t.activeTexture(s.TEXTURE0+X);const Ne=Tt.getPrimaries(Tt.workingColorSpace),Ge=A.colorSpace===Br?null:Tt.getPrimaries(A.colorSpace),dt=A.colorSpace===Br||Ne===Ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Ce=E(A.image,!1,o.maxTextureSize);Ce=Ie(A,Ce);const Be=l.convert(A.format,A.colorSpace),Ke=l.convert(A.type);let rt=P(A.internalFormat,Be,Ke,A.colorSpace,A.isVideoTexture);se(_e,A);let Xe;const pt=A.mipmaps,st=A.isVideoTexture!==!0,Mt=We.__version===void 0||ye===!0,O=xe.dataReady,ie=H(A,Ce);if(A.isDepthTexture)rt=T(A.format===Mo,A.type),Mt&&(st?t.texStorage2D(s.TEXTURE_2D,1,rt,Ce.width,Ce.height):t.texImage2D(s.TEXTURE_2D,0,rt,Ce.width,Ce.height,0,Be,Ke,null));else if(A.isDataTexture)if(pt.length>0){st&&Mt&&t.texStorage2D(s.TEXTURE_2D,ie,rt,pt[0].width,pt[0].height);for(let oe=0,ge=pt.length;oe<ge;oe++)Xe=pt[oe],st?O&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Xe.width,Xe.height,Be,Ke,Xe.data):t.texImage2D(s.TEXTURE_2D,oe,rt,Xe.width,Xe.height,0,Be,Ke,Xe.data);A.generateMipmaps=!1}else st?(Mt&&t.texStorage2D(s.TEXTURE_2D,ie,rt,Ce.width,Ce.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce.width,Ce.height,Be,Ke,Ce.data)):t.texImage2D(s.TEXTURE_2D,0,rt,Ce.width,Ce.height,0,Be,Ke,Ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){st&&Mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ie,rt,pt[0].width,pt[0].height,Ce.depth);for(let oe=0,ge=pt.length;oe<ge;oe++)if(Xe=pt[oe],A.format!==Ci)if(Be!==null)if(st){if(O)if(A.layerUpdates.size>0){const Ue=I0(Xe.width,Xe.height,A.format,A.type);for(const Fe of A.layerUpdates){const lt=Xe.data.subarray(Fe*Ue/Xe.data.BYTES_PER_ELEMENT,(Fe+1)*Ue/Xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,Fe,Xe.width,Xe.height,1,Be,lt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Xe.width,Xe.height,Ce.depth,Be,Xe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,rt,Xe.width,Xe.height,Ce.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Xe.width,Xe.height,Ce.depth,Be,Ke,Xe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,rt,Xe.width,Xe.height,Ce.depth,0,Be,Ke,Xe.data)}else{st&&Mt&&t.texStorage2D(s.TEXTURE_2D,ie,rt,pt[0].width,pt[0].height);for(let oe=0,ge=pt.length;oe<ge;oe++)Xe=pt[oe],A.format!==Ci?Be!==null?st?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,Xe.width,Xe.height,Be,Xe.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,rt,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?O&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Xe.width,Xe.height,Be,Ke,Xe.data):t.texImage2D(s.TEXTURE_2D,oe,rt,Xe.width,Xe.height,0,Be,Ke,Xe.data)}else if(A.isDataArrayTexture)if(st){if(Mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ie,rt,Ce.width,Ce.height,Ce.depth),O)if(A.layerUpdates.size>0){const oe=I0(Ce.width,Ce.height,A.format,A.type);for(const ge of A.layerUpdates){const Ue=Ce.data.subarray(ge*oe/Ce.data.BYTES_PER_ELEMENT,(ge+1)*oe/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,Ce.width,Ce.height,1,Be,Ke,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,Be,Ke,Ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,Ce.width,Ce.height,Ce.depth,0,Be,Ke,Ce.data);else if(A.isData3DTexture)st?(Mt&&t.texStorage3D(s.TEXTURE_3D,ie,rt,Ce.width,Ce.height,Ce.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,Be,Ke,Ce.data)):t.texImage3D(s.TEXTURE_3D,0,rt,Ce.width,Ce.height,Ce.depth,0,Be,Ke,Ce.data);else if(A.isFramebufferTexture){if(Mt)if(st)t.texStorage2D(s.TEXTURE_2D,ie,rt,Ce.width,Ce.height);else{let oe=Ce.width,ge=Ce.height;for(let Ue=0;Ue<ie;Ue++)t.texImage2D(s.TEXTURE_2D,Ue,rt,oe,ge,0,Be,Ke,null),oe>>=1,ge>>=1}}else if(pt.length>0){if(st&&Mt){const oe=Ee(pt[0]);t.texStorage2D(s.TEXTURE_2D,ie,rt,oe.width,oe.height)}for(let oe=0,ge=pt.length;oe<ge;oe++)Xe=pt[oe],st?O&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Be,Ke,Xe):t.texImage2D(s.TEXTURE_2D,oe,rt,Be,Ke,Xe);A.generateMipmaps=!1}else if(st){if(Mt){const oe=Ee(Ce);t.texStorage2D(s.TEXTURE_2D,ie,rt,oe.width,oe.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,Ke,Ce)}else t.texImage2D(s.TEXTURE_2D,0,rt,Be,Ke,Ce);y(A)&&_(_e),We.__version=xe.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function me(D,A,X){if(A.image.length!==6)return;const _e=Oe(D,A),ye=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+X);const xe=r.get(ye);if(ye.version!==xe.__version||_e===!0){t.activeTexture(s.TEXTURE0+X);const We=Tt.getPrimaries(Tt.workingColorSpace),Ne=A.colorSpace===Br?null:Tt.getPrimaries(A.colorSpace),Ge=A.colorSpace===Br||We===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);const dt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ce=A.image[0]&&A.image[0].isDataTexture,Be=[];for(let ge=0;ge<6;ge++)!dt&&!Ce?Be[ge]=E(A.image[ge],!0,o.maxCubemapSize):Be[ge]=Ce?A.image[ge].image:A.image[ge],Be[ge]=Ie(A,Be[ge]);const Ke=Be[0],rt=l.convert(A.format,A.colorSpace),Xe=l.convert(A.type),pt=P(A.internalFormat,rt,Xe,A.colorSpace),st=A.isVideoTexture!==!0,Mt=xe.__version===void 0||_e===!0,O=ye.dataReady;let ie=H(A,Ke);se(s.TEXTURE_CUBE_MAP,A);let oe;if(dt){st&&Mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ie,pt,Ke.width,Ke.height);for(let ge=0;ge<6;ge++){oe=Be[ge].mipmaps;for(let Ue=0;Ue<oe.length;Ue++){const Fe=oe[Ue];A.format!==Ci?rt!==null?st?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue,0,0,Fe.width,Fe.height,rt,Fe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue,pt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue,0,0,Fe.width,Fe.height,rt,Xe,Fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue,pt,Fe.width,Fe.height,0,rt,Xe,Fe.data)}}}else{if(oe=A.mipmaps,st&&Mt){oe.length>0&&ie++;const ge=Ee(Be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ie,pt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ce){st?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Be[ge].width,Be[ge].height,rt,Xe,Be[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pt,Be[ge].width,Be[ge].height,0,rt,Xe,Be[ge].data);for(let Ue=0;Ue<oe.length;Ue++){const lt=oe[Ue].image[ge].image;st?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue+1,0,0,lt.width,lt.height,rt,Xe,lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue+1,pt,lt.width,lt.height,0,rt,Xe,lt.data)}}else{st?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,rt,Xe,Be[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pt,rt,Xe,Be[ge]);for(let Ue=0;Ue<oe.length;Ue++){const Fe=oe[Ue];st?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue+1,0,0,rt,Xe,Fe.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ue+1,pt,rt,Xe,Fe.image[ge])}}}y(A)&&_(s.TEXTURE_CUBE_MAP),xe.__version=ye.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Se(D,A,X,_e,ye,xe){const We=l.convert(X.format,X.colorSpace),Ne=l.convert(X.type),Ge=P(X.internalFormat,We,Ne,X.colorSpace),dt=r.get(A),Ce=r.get(X);if(Ce.__renderTarget=A,!dt.__hasExternalTextures){const Be=Math.max(1,A.width>>xe),Ke=Math.max(1,A.height>>xe);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,xe,Ge,Be,Ke,A.depth,0,We,Ne,null):t.texImage2D(ye,xe,Ge,Be,Ke,0,We,Ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),be(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ye,Ce.__webglTexture,0,ft(A)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,ye,Ce.__webglTexture,xe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $(D,A,X){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){const _e=A.depthTexture,ye=_e&&_e.isDepthTexture?_e.type:null,xe=T(A.stencilBuffer,ye),We=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=ft(A);be(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,xe,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,xe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,xe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,We,s.RENDERBUFFER,D)}else{const _e=A.textures;for(let ye=0;ye<_e.length;ye++){const xe=_e[ye],We=l.convert(xe.format,xe.colorSpace),Ne=l.convert(xe.type),Ge=P(xe.internalFormat,We,Ne,xe.colorSpace),dt=ft(A);X&&be(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,Ge,A.width,A.height):be(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,Ge,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ge,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _e=r.get(A.depthTexture);_e.__renderTarget=A,(!_e.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ue(A.depthTexture,0);const ye=_e.__webglTexture,xe=ft(A);if(A.depthTexture.format===mo)be(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,xe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(A.depthTexture.format===Mo)be(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,xe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Me(D){const A=r.get(D),X=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const _e=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_e){const ye=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_e.removeEventListener("dispose",ye)};_e.addEventListener("dispose",ye),A.__depthDisposeCallback=ye}A.__boundDepthTexture=_e}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ve(A.__webglFramebuffer,D)}else if(X){A.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[_e]),A.__webglDepthbuffer[_e]===void 0)A.__webglDepthbuffer[_e]=s.createRenderbuffer(),$(A.__webglDepthbuffer[_e],D,!1);else{const ye=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,xe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),$(A.__webglDepthbuffer,D,!1);else{const _e=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,ye)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(D,A,X){const _e=r.get(D);A!==void 0&&Se(_e.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Me(D)}function Ve(D){const A=D.texture,X=r.get(D),_e=r.get(A);D.addEventListener("dispose",U);const ye=D.textures,xe=D.isWebGLCubeRenderTarget===!0,We=ye.length>1;if(We||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=A.version,u.memory.textures++),xe){X.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[Ne]=[];for(let Ge=0;Ge<A.mipmaps.length;Ge++)X.__webglFramebuffer[Ne][Ge]=s.createFramebuffer()}else X.__webglFramebuffer[Ne]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Ne=0;Ne<A.mipmaps.length;Ne++)X.__webglFramebuffer[Ne]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(We)for(let Ne=0,Ge=ye.length;Ne<Ge;Ne++){const dt=r.get(ye[Ne]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&be(D)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Ne=0;Ne<ye.length;Ne++){const Ge=ye[Ne];X.__webglColorRenderbuffer[Ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Ne]);const dt=l.convert(Ge.format,Ge.colorSpace),Ce=l.convert(Ge.type),Be=P(Ge.internalFormat,dt,Ce,Ge.colorSpace,D.isXRRenderTarget===!0),Ke=ft(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,Be,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,X.__webglColorRenderbuffer[Ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),$(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xe){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),se(s.TEXTURE_CUBE_MAP,A);for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ge=0;Ge<A.mipmaps.length;Ge++)Se(X.__webglFramebuffer[Ne][Ge],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ge);else Se(X.__webglFramebuffer[Ne],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);y(A)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Ne=0,Ge=ye.length;Ne<Ge;Ne++){const dt=ye[Ne],Ce=r.get(dt);t.bindTexture(s.TEXTURE_2D,Ce.__webglTexture),se(s.TEXTURE_2D,dt),Se(X.__webglFramebuffer,D,dt,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,0),y(dt)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let Ne=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ne=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ne,_e.__webglTexture),se(Ne,A),A.mipmaps&&A.mipmaps.length>0)for(let Ge=0;Ge<A.mipmaps.length;Ge++)Se(X.__webglFramebuffer[Ge],D,A,s.COLOR_ATTACHMENT0,Ne,Ge);else Se(X.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,Ne,0);y(A)&&_(Ne),t.unbindTexture()}D.depthBuffer&&Me(D)}function tt(D){const A=D.textures;for(let X=0,_e=A.length;X<_e;X++){const ye=A[X];if(y(ye)){const xe=b(D),We=r.get(ye).__webglTexture;t.bindTexture(xe,We),_(xe),t.unbindTexture()}}}const xt=[],j=[];function Pt(D){if(D.samples>0){if(be(D)===!1){const A=D.textures,X=D.width,_e=D.height;let ye=s.COLOR_BUFFER_BIT;const xe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,We=r.get(D),Ne=A.length>1;if(Ne)for(let Ge=0;Ge<A.length;Ge++)t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Ge=0;Ge<A.length;Ge++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),Ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,We.__webglColorRenderbuffer[Ge]);const dt=r.get(A[Ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,dt,0)}s.blitFramebuffer(0,0,X,_e,0,0,X,_e,ye,s.NEAREST),h===!0&&(xt.length=0,j.length=0,xt.push(s.COLOR_ATTACHMENT0+Ge),D.depthBuffer&&D.resolveDepthBuffer===!1&&(xt.push(xe),j.push(xe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ne)for(let Ge=0;Ge<A.length;Ge++){t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ge,s.RENDERBUFFER,We.__webglColorRenderbuffer[Ge]);const dt=r.get(A[Ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ge,s.TEXTURE_2D,dt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ft(D){return Math.min(o.maxSamples,D.samples)}function be(D){const A=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pe(D){const A=u.render.frame;m.get(D)!==A&&(m.set(D,A),D.update())}function Ie(D,A){const X=D.colorSpace,_e=D.format,ye=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==wo&&X!==Br&&(Tt.getTransfer(X)===Nt?(_e!==Ci||ye!==ur)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function Ee(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=Y,this.resetTextureUnits=Z,this.setTexture2D=ue,this.setTexture2DArray=ee,this.setTexture3D=he,this.setTextureCube=G,this.rebindTextures=ze,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=be}function iw(s,e){function t(r,o=Br){let l;const u=Tt.getTransfer(o);if(r===ur)return s.UNSIGNED_BYTE;if(r===Wd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Xd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===dg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===ug)return s.BYTE;if(r===fg)return s.SHORT;if(r===xa)return s.UNSIGNED_SHORT;if(r===Gd)return s.INT;if(r===ys)return s.UNSIGNED_INT;if(r===or)return s.FLOAT;if(r===Sa)return s.HALF_FLOAT;if(r===hg)return s.ALPHA;if(r===pg)return s.RGB;if(r===Ci)return s.RGBA;if(r===mg)return s.LUMINANCE;if(r===gg)return s.LUMINANCE_ALPHA;if(r===mo)return s.DEPTH_COMPONENT;if(r===Mo)return s.DEPTH_STENCIL;if(r===vg)return s.RED;if(r===jd)return s.RED_INTEGER;if(r===_g)return s.RG;if(r===Yd)return s.RG_INTEGER;if(r===qd)return s.RGBA_INTEGER;if(r===uc||r===fc||r===dc||r===hc)if(u===Nt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===uc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===fc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===uc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===dc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fd||r===dd||r===hd||r===pd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===fd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===pd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===md||r===gd||r===vd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===md||r===gd)return u===Nt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===vd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_d||r===xd||r===yd||r===Sd||r===Md||r===Ed||r===wd||r===Td||r===Ad||r===Cd||r===bd||r===Rd||r===Pd||r===Ld)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===_d)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Md)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ed)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Td)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ad)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Cd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ld)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===pc||r===Dd||r===Nd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===pc)return u===Nt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Dd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Nd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===xg||r===Id||r===Ud||r===Od)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===pc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Id)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ud)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Od)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===So?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class rw extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Wt extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sw={type:"move"};class zf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const f=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const E of e.hand.values()){const y=t.getJointPose(E,r),_=this._getHandJoint(p,E);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const m=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],x=m.position.distanceTo(v.position),S=.02,M=.005;p.inputState.pinching&&x>S+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=S-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(sw)))}return f!==null&&(f.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Wt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const ow=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aw=`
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

}`;class lw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new jn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Hi({vertexShader:ow,fragmentShader:aw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Hr(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cw extends Es{constructor(e,t){super();const r=this;let o=null,l=1,u=null,f="local-floor",h=1,p=null,m=null,v=null,x=null,S=null,M=null;const E=new lw,y=t.getContextAttributes();let _=null,b=null;const P=[],T=[],H=new ke;let N=null;const U=new di;U.viewport=new Ft;const k=new di;k.viewport=new Ft;const R=[U,k],C=new rw;let B=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let me=P[J];return me===void 0&&(me=new zf,P[J]=me),me.getTargetRaySpace()},this.getControllerGrip=function(J){let me=P[J];return me===void 0&&(me=new zf,P[J]=me),me.getGripSpace()},this.getHand=function(J){let me=P[J];return me===void 0&&(me=new zf,P[J]=me),me.getHandSpace()};function Y(J){const me=T.indexOf(J.inputSource);if(me===-1)return;const Se=P[me];Se!==void 0&&(Se.update(J.inputSource,J.frame,p||u),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function re(){o.removeEventListener("select",Y),o.removeEventListener("selectstart",Y),o.removeEventListener("selectend",Y),o.removeEventListener("squeeze",Y),o.removeEventListener("squeezestart",Y),o.removeEventListener("squeezeend",Y),o.removeEventListener("end",re),o.removeEventListener("inputsourceschange",ue);for(let J=0;J<P.length;J++){const me=T[J];me!==null&&(T[J]=null,P[J].disconnect(me))}B=null,Z=null,E.reset(),e.setRenderTarget(_),S=null,x=null,v=null,o=null,b=null,Oe.stop(),r.isPresenting=!1,e.setPixelRatio(N),e.setSize(H.width,H.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){f=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(J){p=J},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return v},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",Y),o.addEventListener("selectstart",Y),o.addEventListener("selectend",Y),o.addEventListener("squeeze",Y),o.addEventListener("squeezestart",Y),o.addEventListener("squeezeend",Y),o.addEventListener("end",re),o.addEventListener("inputsourceschange",ue),y.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(H),o.renderState.layers===void 0){const me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,me),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),b=new Ss(S.framebufferWidth,S.framebufferHeight,{format:Ci,type:ur,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let me=null,Se=null,$=null;y.depth&&($=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?Mo:mo,Se=y.stencil?So:ys);const ve={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:l};v=new XRWebGLBinding(o,t),x=v.createProjectionLayer(ve),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),b=new Ss(x.textureWidth,x.textureHeight,{format:Ci,type:ur,depthTexture:new Ig(x.textureWidth,x.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await o.requestReferenceSpace(f),Oe.setContext(o),Oe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ue(J){for(let me=0;me<J.removed.length;me++){const Se=J.removed[me],$=T.indexOf(Se);$>=0&&(T[$]=null,P[$].disconnect(Se))}for(let me=0;me<J.added.length;me++){const Se=J.added[me];let $=T.indexOf(Se);if($===-1){for(let Me=0;Me<P.length;Me++)if(Me>=T.length){T.push(Se),$=Me;break}else if(T[Me]===null){T[Me]=Se,$=Me;break}if($===-1)break}const ve=P[$];ve&&ve.connect(Se)}}const ee=new I,he=new I;function G(J,me,Se){ee.setFromMatrixPosition(me.matrixWorld),he.setFromMatrixPosition(Se.matrixWorld);const $=ee.distanceTo(he),ve=me.projectionMatrix.elements,Me=Se.projectionMatrix.elements,ze=ve[14]/(ve[10]-1),Ve=ve[14]/(ve[10]+1),tt=(ve[9]+1)/ve[5],xt=(ve[9]-1)/ve[5],j=(ve[8]-1)/ve[0],Pt=(Me[8]+1)/Me[0],ft=ze*j,be=ze*Pt,pe=$/(-j+Pt),Ie=pe*-j;if(me.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ie),J.translateZ(pe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ve[10]===-1)J.projectionMatrix.copy(me.projectionMatrix),J.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const Ee=ze+pe,D=Ve+pe,A=ft-Ie,X=be+($-Ie),_e=tt*Ve/D*Ee,ye=xt*Ve/D*Ee;J.projectionMatrix.makePerspective(A,X,_e,ye,Ee,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function de(J,me){me===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(me.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let me=J.near,Se=J.far;E.texture!==null&&(E.depthNear>0&&(me=E.depthNear),E.depthFar>0&&(Se=E.depthFar)),C.near=k.near=U.near=me,C.far=k.far=U.far=Se,(B!==C.near||Z!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,Z=C.far),U.layers.mask=J.layers.mask|2,k.layers.mask=J.layers.mask|4,C.layers.mask=U.layers.mask|k.layers.mask;const $=J.parent,ve=C.cameras;de(C,$);for(let Me=0;Me<ve.length;Me++)de(ve[Me],$);ve.length===2?G(C,U,k):C.projectionMatrix.copy(U.projectionMatrix),fe(J,C,$)};function fe(J,me,Se){Se===null?J.matrix.copy(me.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(me.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(me.projectionMatrix),J.projectionMatrixInverse.copy(me.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ya*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&S===null))return h},this.setFoveation=function(J){h=J,x!==null&&(x.fixedFoveation=J),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let z=null;function se(J,me){if(m=me.getViewerPose(p||u),M=me,m!==null){const Se=m.views;S!==null&&(e.setRenderTargetFramebuffer(b,S.framebuffer),e.setRenderTarget(b));let $=!1;Se.length!==C.cameras.length&&(C.cameras.length=0,$=!0);for(let Me=0;Me<Se.length;Me++){const ze=Se[Me];let Ve=null;if(S!==null)Ve=S.getViewport(ze);else{const xt=v.getViewSubImage(x,ze);Ve=xt.viewport,Me===0&&(e.setRenderTargetTextures(b,xt.colorTexture,x.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(b))}let tt=R[Me];tt===void 0&&(tt=new di,tt.layers.enable(Me),tt.viewport=new Ft,R[Me]=tt),tt.matrix.fromArray(ze.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ze.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Me===0&&(C.matrix.copy(tt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),$===!0&&C.cameras.push(tt)}const ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")){const Me=v.getDepthInformation(Se[0]);Me&&Me.isValid&&Me.texture&&E.init(e,Me,o.renderState)}}for(let Se=0;Se<P.length;Se++){const $=T[Se],ve=P[Se];$!==null&&ve!==void 0&&ve.update($,me,p||u)}z&&z(J,me),me.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:me}),M=null}const Oe=new Ng;Oe.setAnimationLoop(se),this.setAnimationLoop=function(J){z=J},this.dispose=function(){}}}const ds=new fr,uw=new jt;function fw(s,e){function t(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function r(y,_){_.color.getRGB(y.fogColor.value,Rg(s)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function o(y,_,b,P,T){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(y,_):_.isMeshToonMaterial?(l(y,_),v(y,_)):_.isMeshPhongMaterial?(l(y,_),m(y,_)):_.isMeshStandardMaterial?(l(y,_),x(y,_),_.isMeshPhysicalMaterial&&S(y,_,T)):_.isMeshMatcapMaterial?(l(y,_),M(y,_)):_.isMeshDepthMaterial?l(y,_):_.isMeshDistanceMaterial?(l(y,_),E(y,_)):_.isMeshNormalMaterial?l(y,_):_.isLineBasicMaterial?(u(y,_),_.isLineDashedMaterial&&f(y,_)):_.isPointsMaterial?h(y,_,b,P):_.isSpriteMaterial?p(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,t(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Xn&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,t(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Xn&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,t(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,t(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const b=e.get(_),P=b.envMap,T=b.envMapRotation;P&&(y.envMap.value=P,ds.copy(T),ds.x*=-1,ds.y*=-1,ds.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),y.envMapRotation.value.setFromMatrix4(uw.makeRotationFromEuler(ds)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,y.aoMapTransform))}function u(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform))}function f(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function h(y,_,b,P){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*b,y.scale.value=P*.5,_.map&&(y.map.value=_.map,t(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function p(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function m(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function v(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function x(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function S(y,_,b){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Xn&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=b.texture,y.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,_){_.matcap&&(y.matcap.value=_.matcap)}function E(y,_){const b=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(b.matrixWorld),y.nearDistance.value=b.shadow.camera.near,y.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function dw(s,e,t,r){let o={},l={},u=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(b,P){const T=P.program;r.uniformBlockBinding(b,T)}function p(b,P){let T=o[b.id];T===void 0&&(M(b),T=m(b),o[b.id]=T,b.addEventListener("dispose",y));const H=P.program;r.updateUBOMapping(b,H);const N=e.render.frame;l[b.id]!==N&&(x(b),l[b.id]=N)}function m(b){const P=v();b.__bindingPointIndex=P;const T=s.createBuffer(),H=b.__size,N=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,H,N),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,T),T}function v(){for(let b=0;b<f;b++)if(u.indexOf(b)===-1)return u.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(b){const P=o[b.id],T=b.uniforms,H=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let N=0,U=T.length;N<U;N++){const k=Array.isArray(T[N])?T[N]:[T[N]];for(let R=0,C=k.length;R<C;R++){const B=k[R];if(S(B,N,R,H)===!0){const Z=B.__offset,Y=Array.isArray(B.value)?B.value:[B.value];let re=0;for(let ue=0;ue<Y.length;ue++){const ee=Y[ue],he=E(ee);typeof ee=="number"||typeof ee=="boolean"?(B.__data[0]=ee,s.bufferSubData(s.UNIFORM_BUFFER,Z+re,B.__data)):ee.isMatrix3?(B.__data[0]=ee.elements[0],B.__data[1]=ee.elements[1],B.__data[2]=ee.elements[2],B.__data[3]=0,B.__data[4]=ee.elements[3],B.__data[5]=ee.elements[4],B.__data[6]=ee.elements[5],B.__data[7]=0,B.__data[8]=ee.elements[6],B.__data[9]=ee.elements[7],B.__data[10]=ee.elements[8],B.__data[11]=0):(ee.toArray(B.__data,re),re+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(b,P,T,H){const N=b.value,U=P+"_"+T;if(H[U]===void 0)return typeof N=="number"||typeof N=="boolean"?H[U]=N:H[U]=N.clone(),!0;{const k=H[U];if(typeof N=="number"||typeof N=="boolean"){if(k!==N)return H[U]=N,!0}else if(k.equals(N)===!1)return k.copy(N),!0}return!1}function M(b){const P=b.uniforms;let T=0;const H=16;for(let U=0,k=P.length;U<k;U++){const R=Array.isArray(P[U])?P[U]:[P[U]];for(let C=0,B=R.length;C<B;C++){const Z=R[C],Y=Array.isArray(Z.value)?Z.value:[Z.value];for(let re=0,ue=Y.length;re<ue;re++){const ee=Y[re],he=E(ee),G=T%H,de=G%he.boundary,fe=G+de;T+=de,fe!==0&&H-fe<he.storage&&(T+=H-fe),Z.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=T,T+=he.storage}}}const N=T%H;return N>0&&(T+=H-N),b.__size=T,b.__cache={},this}function E(b){const P={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(P.boundary=4,P.storage=4):b.isVector2?(P.boundary=8,P.storage=8):b.isVector3||b.isColor?(P.boundary=16,P.storage=12):b.isVector4?(P.boundary=16,P.storage=16):b.isMatrix3?(P.boundary=48,P.storage=48):b.isMatrix4?(P.boundary=64,P.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),P}function y(b){const P=b.target;P.removeEventListener("dispose",y);const T=u.indexOf(P.__bindingPointIndex);u.splice(T,1),s.deleteBuffer(o[P.id]),delete o[P.id],delete l[P.id]}function _(){for(const b in o)s.deleteBuffer(o[b]);u=[],o={},l={}}return{bind:h,update:p,dispose:_}}class hw{constructor(e={}){const{canvas:t=ty(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const M=new Uint32Array(4),E=new Int32Array(4);let y=null,_=null;const b=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=Wr,this.toneMappingExposure=1;const T=this;let H=!1,N=0,U=0,k=null,R=-1,C=null;const B=new Ft,Z=new Ft;let Y=null;const re=new vt(0);let ue=0,ee=t.width,he=t.height,G=1,de=null,fe=null;const z=new Ft(0,0,ee,he),se=new Ft(0,0,ee,he);let Oe=!1;const J=new Dg;let me=!1,Se=!1;const $=new jt,ve=new jt,Me=new I,ze=new Ft,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function xt(){return k===null?G:1}let j=r;function Pt(L,q){return t.getContext(L,q)}try{const L={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vd}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),j===null){const q="webgl2";if(j=Pt(q,L),j===null)throw Pt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ft,be,pe,Ie,Ee,D,A,X,_e,ye,xe,We,Ne,Ge,dt,Ce,Be,Ke,rt,Xe,pt,st,Mt,O;function ie(){ft=new _1(j),ft.init(),st=new iw(j,ft),be=new f1(j,ft,e,st),pe=new ew(j,ft),be.reverseDepthBuffer&&x&&pe.buffers.depth.setReversed(!0),Ie=new S1(j),Ee=new kE,D=new nw(j,ft,pe,Ee,be,st,Ie),A=new h1(T),X=new v1(T),_e=new Cy(j),Mt=new c1(j,_e),ye=new x1(j,_e,Ie,Mt),xe=new E1(j,ye,_e,Ie),rt=new M1(j,be,D),Ce=new d1(Ee),We=new zE(T,A,X,ft,be,Mt,Ce),Ne=new fw(T,Ee),Ge=new HE,dt=new YE(ft),Ke=new l1(T,A,X,pe,xe,S,h),Be=new JE(T,xe,be),O=new dw(j,Ie,be,pe),Xe=new u1(j,ft,Ie),pt=new y1(j,ft,Ie),Ie.programs=We.programs,T.capabilities=be,T.extensions=ft,T.properties=Ee,T.renderLists=Ge,T.shadowMap=Be,T.state=pe,T.info=Ie}ie();const oe=new cw(T,j);this.xr=oe,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const L=ft.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ft.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize(ee,he,!1))},this.getSize=function(L){return L.set(ee,he)},this.setSize=function(L,q,le=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=L,he=q,t.width=Math.floor(L*G),t.height=Math.floor(q*G),le===!0&&(t.style.width=L+"px",t.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(ee*G,he*G).floor()},this.setDrawingBufferSize=function(L,q,le){ee=L,he=q,G=le,t.width=Math.floor(L*le),t.height=Math.floor(q*le),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(B)},this.getViewport=function(L){return L.copy(z)},this.setViewport=function(L,q,le,ce){L.isVector4?z.set(L.x,L.y,L.z,L.w):z.set(L,q,le,ce),pe.viewport(B.copy(z).multiplyScalar(G).round())},this.getScissor=function(L){return L.copy(se)},this.setScissor=function(L,q,le,ce){L.isVector4?se.set(L.x,L.y,L.z,L.w):se.set(L,q,le,ce),pe.scissor(Z.copy(se).multiplyScalar(G).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(L){pe.setScissorTest(Oe=L)},this.setOpaqueSort=function(L){de=L},this.setTransparentSort=function(L){fe=L},this.getClearColor=function(L){return L.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(L=!0,q=!0,le=!0){let ce=0;if(L){let K=!1;if(k!==null){const Le=k.texture.format;K=Le===qd||Le===Yd||Le===jd}if(K){const Le=k.texture.type,Re=Le===ur||Le===ys||Le===xa||Le===So||Le===Wd||Le===Xd,Ze=Ke.getClearColor(),qe=Ke.getClearAlpha(),ot=Ze.r,ct=Ze.g,Je=Ze.b;Re?(M[0]=ot,M[1]=ct,M[2]=Je,M[3]=qe,j.clearBufferuiv(j.COLOR,0,M)):(E[0]=ot,E[1]=ct,E[2]=Je,E[3]=qe,j.clearBufferiv(j.COLOR,0,E))}else ce|=j.COLOR_BUFFER_BIT}q&&(ce|=j.DEPTH_BUFFER_BIT),le&&(ce|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Ge.dispose(),dt.dispose(),Ee.dispose(),A.dispose(),X.dispose(),xe.dispose(),Mt.dispose(),O.dispose(),We.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ts),oe.removeEventListener("sessionend",dr),Gi.stop()};function ge(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const L=Ie.autoReset,q=Be.enabled,le=Be.autoUpdate,ce=Be.needsUpdate,K=Be.type;ie(),Ie.autoReset=L,Be.enabled=q,Be.autoUpdate=le,Be.needsUpdate=ce,Be.type=K}function Fe(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function lt(L){const q=L.target;q.removeEventListener("dispose",lt),zt(q)}function zt(L){en(L),Ee.remove(L)}function en(L){const q=Ee.get(L).programs;q!==void 0&&(q.forEach(function(le){We.releaseProgram(le)}),L.isShaderMaterial&&We.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,le,ce,K,Le){q===null&&(q=Ve);const Re=K.isMesh&&K.matrixWorld.determinant()<0,Ze=Ca(L,q,le,ce,K);pe.setMaterial(ce,Re);let qe=le.index,ot=1;if(ce.wireframe===!0){if(qe=ye.getWireframeAttribute(le),qe===void 0)return;ot=2}const ct=le.drawRange,Je=le.attributes.position;let St=ct.start*ot,bt=(ct.start+ct.count)*ot;Le!==null&&(St=Math.max(St,Le.start*ot),bt=Math.min(bt,(Le.start+Le.count)*ot)),qe!==null?(St=Math.max(St,0),bt=Math.min(bt,qe.count)):Je!=null&&(St=Math.max(St,0),bt=Math.min(bt,Je.count));const yt=bt-St;if(yt<0||yt===1/0)return;Mt.setup(K,ce,Ze,le,qe);let yn,ht=Xe;if(qe!==null&&(yn=_e.get(qe),ht=pt,ht.setIndex(yn)),K.isMesh)ce.wireframe===!0?(pe.setLineWidth(ce.wireframeLinewidth*xt()),ht.setMode(j.LINES)):ht.setMode(j.TRIANGLES);else if(K.isLine){let et=ce.linewidth;et===void 0&&(et=1),pe.setLineWidth(et*xt()),K.isLineSegments?ht.setMode(j.LINES):K.isLineLoop?ht.setMode(j.LINE_LOOP):ht.setMode(j.LINE_STRIP)}else K.isPoints?ht.setMode(j.POINTS):K.isSprite&&ht.setMode(j.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ht.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ht.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const et=K._multiDrawStarts,pi=K._multiDrawCounts,At=K._multiDrawCount,Sn=qe?_e.get(qe).bytesPerElement:1,mi=Ee.get(ce).currentProgram.getUniforms();for(let tn=0;tn<At;tn++)mi.setValue(j,"_gl_DrawID",tn),ht.render(et[tn]/Sn,pi[tn])}else if(K.isInstancedMesh)ht.renderInstances(St,yt,K.count);else if(le.isInstancedBufferGeometry){const et=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,pi=Math.min(le.instanceCount,et);ht.renderInstances(St,yt,pi)}else ht.render(St,yt)};function Et(L,q,le){L.transparent===!0&&L.side===Wn&&L.forceSinglePass===!1?(L.side=Xn,L.needsUpdate=!0,As(L,q,le),L.side=Xr,L.needsUpdate=!0,As(L,q,le),L.side=Wn):As(L,q,le)}this.compile=function(L,q,le=null){le===null&&(le=L),_=dt.get(le),_.init(q),P.push(_),le.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),L!==le&&L.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),_.setupLights();const ce=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Le=K.material;if(Le)if(Array.isArray(Le))for(let Re=0;Re<Le.length;Re++){const Ze=Le[Re];Et(Ze,le,K),ce.add(Ze)}else Et(Le,le,K),ce.add(Le)}),P.pop(),_=null,ce},this.compileAsync=function(L,q,le=null){const ce=this.compile(L,q,le);return new Promise(K=>{function Le(){if(ce.forEach(function(Re){Ee.get(Re).currentProgram.isReady()&&ce.delete(Re)}),ce.size===0){K(L);return}setTimeout(Le,10)}ft.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let In=null;function bn(L){In&&In(L)}function Ts(){Gi.stop()}function dr(){Gi.start()}const Gi=new Ng;Gi.setAnimationLoop(bn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(L){In=L,oe.setAnimationLoop(L),L===null?Gi.stop():Gi.start()},oe.addEventListener("sessionstart",Ts),oe.addEventListener("sessionend",dr),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(q),q=oe.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,q,k),_=dt.get(L,P.length),_.init(q),P.push(_),ve.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J.setFromProjectionMatrix(ve),Se=this.localClippingEnabled,me=Ce.init(this.clippingPlanes,Se),y=Ge.get(L,b.length),y.init(),b.push(y),oe.enabled===!0&&oe.isPresenting===!0){const Le=T.xr.getDepthSensingMesh();Le!==null&&Wi(Le,q,-1/0,T.sortObjects)}Wi(L,q,0,T.sortObjects),y.finish(),T.sortObjects===!0&&y.sort(de,fe),tt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,tt&&Ke.addToRenderList(y,L),this.info.render.frame++,me===!0&&Ce.beginShadows();const le=_.state.shadowsArray;Be.render(le,L,q),me===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const ce=y.opaque,K=y.transmissive;if(_.setupLights(),q.isArrayCamera){const Le=q.cameras;if(K.length>0)for(let Re=0,Ze=Le.length;Re<Ze;Re++){const qe=Le[Re];qr(ce,K,L,qe)}tt&&Ke.render(L);for(let Re=0,Ze=Le.length;Re<Ze;Re++){const qe=Le[Re];Yr(y,L,qe,qe.viewport)}}else K.length>0&&qr(ce,K,L,q),tt&&Ke.render(L),Yr(y,L,q);k!==null&&(D.updateMultisampleRenderTarget(k),D.updateRenderTargetMipmap(k)),L.isScene===!0&&L.onAfterRender(T,L,q),Mt.resetDefaultState(),R=-1,C=null,P.pop(),P.length>0?(_=P[P.length-1],me===!0&&Ce.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,b.pop(),b.length>0?y=b[b.length-1]:y=null};function Wi(L,q,le,ce){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)le=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)_.pushLight(L),L.castShadow&&_.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||J.intersectsSprite(L)){ce&&ze.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ve);const Re=xe.update(L),Ze=L.material;Ze.visible&&y.push(L,Re,Ze,le,ze.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||J.intersectsObject(L))){const Re=xe.update(L),Ze=L.material;if(ce&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ze.copy(L.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ze.copy(Re.boundingSphere.center)),ze.applyMatrix4(L.matrixWorld).applyMatrix4(ve)),Array.isArray(Ze)){const qe=Re.groups;for(let ot=0,ct=qe.length;ot<ct;ot++){const Je=qe[ot],St=Ze[Je.materialIndex];St&&St.visible&&y.push(L,Re,St,le,ze.z,Je)}}else Ze.visible&&y.push(L,Re,Ze,le,ze.z,null)}}const Le=L.children;for(let Re=0,Ze=Le.length;Re<Ze;Re++)Wi(Le[Re],q,le,ce)}function Yr(L,q,le,ce){const K=L.opaque,Le=L.transmissive,Re=L.transparent;_.setupLightsView(le),me===!0&&Ce.setGlobalState(T.clippingPlanes,le),ce&&pe.viewport(B.copy(ce)),K.length>0&&hr(K,q,le),Le.length>0&&hr(Le,q,le),Re.length>0&&hr(Re,q,le),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function qr(L,q,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ce.id]===void 0&&(_.state.transmissionRenderTarget[ce.id]=new Ss(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Sa:ur,minFilter:vs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));const Le=_.state.transmissionRenderTarget[ce.id],Re=ce.viewport||B;Le.setSize(Re.z,Re.w);const Ze=T.getRenderTarget();T.setRenderTarget(Le),T.getClearColor(re),ue=T.getClearAlpha(),ue<1&&T.setClearColor(16777215,.5),T.clear(),tt&&Ke.render(le);const qe=T.toneMapping;T.toneMapping=Wr;const ot=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),_.setupLightsView(ce),me===!0&&Ce.setGlobalState(T.clippingPlanes,ce),hr(L,le,ce),D.updateMultisampleRenderTarget(Le),D.updateRenderTargetMipmap(Le),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Je=0,St=q.length;Je<St;Je++){const bt=q[Je],yt=bt.object,yn=bt.geometry,ht=bt.material,et=bt.group;if(ht.side===Wn&&yt.layers.test(ce.layers)){const pi=ht.side;ht.side=Xn,ht.needsUpdate=!0,Ta(yt,le,ce,yn,ht,et),ht.side=pi,ht.needsUpdate=!0,ct=!0}}ct===!0&&(D.updateMultisampleRenderTarget(Le),D.updateRenderTargetMipmap(Le))}T.setRenderTarget(Ze),T.setClearColor(re,ue),ot!==void 0&&(ce.viewport=ot),T.toneMapping=qe}function hr(L,q,le){const ce=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Le=L.length;K<Le;K++){const Re=L[K],Ze=Re.object,qe=Re.geometry,ot=ce===null?Re.material:ce,ct=Re.group;Ze.layers.test(le.layers)&&Ta(Ze,q,le,qe,ot,ct)}}function Ta(L,q,le,ce,K,Le){L.onBeforeRender(T,q,le,ce,K,Le),L.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(T,q,le,ce,L,Le),K.transparent===!0&&K.side===Wn&&K.forceSinglePass===!1?(K.side=Xn,K.needsUpdate=!0,T.renderBufferDirect(le,q,ce,K,L,Le),K.side=Xr,K.needsUpdate=!0,T.renderBufferDirect(le,q,ce,K,L,Le),K.side=Wn):T.renderBufferDirect(le,q,ce,K,L,Le),L.onAfterRender(T,q,le,ce,K,Le)}function As(L,q,le){q.isScene!==!0&&(q=Ve);const ce=Ee.get(L),K=_.state.lights,Le=_.state.shadowsArray,Re=K.state.version,Ze=We.getParameters(L,K.state,Le,q,le),qe=We.getProgramCacheKey(Ze);let ot=ce.programs;ce.environment=L.isMeshStandardMaterial?q.environment:null,ce.fog=q.fog,ce.envMap=(L.isMeshStandardMaterial?X:A).get(L.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,ot===void 0&&(L.addEventListener("dispose",lt),ot=new Map,ce.programs=ot);let ct=ot.get(qe);if(ct!==void 0){if(ce.currentProgram===ct&&ce.lightsStateVersion===Re)return Pi(L,Ze),ct}else Ze.uniforms=We.getUniforms(L),L.onBeforeCompile(Ze,T),ct=We.acquireProgram(Ze,qe),ot.set(qe,ct),ce.uniforms=Ze.uniforms;const Je=ce.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Je.clippingPlanes=Ce.uniform),Pi(L,Ze),ce.needsLights=Cc(L),ce.lightsStateVersion=Re,ce.needsLights&&(Je.ambientLightColor.value=K.state.ambient,Je.lightProbe.value=K.state.probe,Je.directionalLights.value=K.state.directional,Je.directionalLightShadows.value=K.state.directionalShadow,Je.spotLights.value=K.state.spot,Je.spotLightShadows.value=K.state.spotShadow,Je.rectAreaLights.value=K.state.rectArea,Je.ltc_1.value=K.state.rectAreaLTC1,Je.ltc_2.value=K.state.rectAreaLTC2,Je.pointLights.value=K.state.point,Je.pointLightShadows.value=K.state.pointShadow,Je.hemisphereLights.value=K.state.hemi,Je.directionalShadowMap.value=K.state.directionalShadowMap,Je.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Je.spotShadowMap.value=K.state.spotShadowMap,Je.spotLightMatrix.value=K.state.spotLightMatrix,Je.spotLightMap.value=K.state.spotLightMap,Je.pointShadowMap.value=K.state.pointShadowMap,Je.pointShadowMatrix.value=K.state.pointShadowMatrix),ce.currentProgram=ct,ce.uniformsList=null,ct}function Aa(L){if(L.uniformsList===null){const q=L.currentProgram.getUniforms();L.uniformsList=mc.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function Pi(L,q){const le=Ee.get(L);le.outputColorSpace=q.outputColorSpace,le.batching=q.batching,le.batchingColor=q.batchingColor,le.instancing=q.instancing,le.instancingColor=q.instancingColor,le.instancingMorph=q.instancingMorph,le.skinning=q.skinning,le.morphTargets=q.morphTargets,le.morphNormals=q.morphNormals,le.morphColors=q.morphColors,le.morphTargetsCount=q.morphTargetsCount,le.numClippingPlanes=q.numClippingPlanes,le.numIntersection=q.numClipIntersection,le.vertexAlphas=q.vertexAlphas,le.vertexTangents=q.vertexTangents,le.toneMapping=q.toneMapping}function Ca(L,q,le,ce,K){q.isScene!==!0&&(q=Ve),D.resetTextureUnits();const Le=q.fog,Re=ce.isMeshStandardMaterial?q.environment:null,Ze=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:wo,qe=(ce.isMeshStandardMaterial?X:A).get(ce.envMap||Re),ot=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ct=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Je=!!le.morphAttributes.position,St=!!le.morphAttributes.normal,bt=!!le.morphAttributes.color;let yt=Wr;ce.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(yt=T.toneMapping);const yn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,ht=yn!==void 0?yn.length:0,et=Ee.get(ce),pi=_.state.lights;if(me===!0&&(Se===!0||L!==C)){const Rn=L===C&&ce.id===R;Ce.setState(ce,L,Rn)}let At=!1;ce.version===et.__version?(et.needsLights&&et.lightsStateVersion!==pi.state.version||et.outputColorSpace!==Ze||K.isBatchedMesh&&et.batching===!1||!K.isBatchedMesh&&et.batching===!0||K.isBatchedMesh&&et.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&et.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&et.instancing===!1||!K.isInstancedMesh&&et.instancing===!0||K.isSkinnedMesh&&et.skinning===!1||!K.isSkinnedMesh&&et.skinning===!0||K.isInstancedMesh&&et.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&et.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&et.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&et.instancingMorph===!1&&K.morphTexture!==null||et.envMap!==qe||ce.fog===!0&&et.fog!==Le||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ce.numPlanes||et.numIntersection!==Ce.numIntersection)||et.vertexAlphas!==ot||et.vertexTangents!==ct||et.morphTargets!==Je||et.morphNormals!==St||et.morphColors!==bt||et.toneMapping!==yt||et.morphTargetsCount!==ht)&&(At=!0):(At=!0,et.__version=ce.version);let Sn=et.currentProgram;At===!0&&(Sn=As(ce,q,K));let mi=!1,tn=!1,Li=!1;const Ut=Sn.getUniforms(),ti=et.uniforms;if(pe.useProgram(Sn.program)&&(mi=!0,tn=!0,Li=!0),ce.id!==R&&(R=ce.id,tn=!0),mi||C!==L){pe.buffers.depth.getReversed()?($.copy(L.projectionMatrix),iy($),ry($),Ut.setValue(j,"projectionMatrix",$)):Ut.setValue(j,"projectionMatrix",L.projectionMatrix),Ut.setValue(j,"viewMatrix",L.matrixWorldInverse);const ni=Ut.map.cameraPosition;ni!==void 0&&ni.setValue(j,Me.setFromMatrixPosition(L.matrixWorld)),be.logarithmicDepthBuffer&&Ut.setValue(j,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Ut.setValue(j,"isOrthographic",L.isOrthographicCamera===!0),C!==L&&(C=L,tn=!0,Li=!0)}if(K.isSkinnedMesh){Ut.setOptional(j,K,"bindMatrix"),Ut.setOptional(j,K,"bindMatrixInverse");const Rn=K.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ut.setValue(j,"boneTexture",Rn.boneTexture,D))}K.isBatchedMesh&&(Ut.setOptional(j,K,"batchingTexture"),Ut.setValue(j,"batchingTexture",K._matricesTexture,D),Ut.setOptional(j,K,"batchingIdTexture"),Ut.setValue(j,"batchingIdTexture",K._indirectTexture,D),Ut.setOptional(j,K,"batchingColorTexture"),K._colorsTexture!==null&&Ut.setValue(j,"batchingColorTexture",K._colorsTexture,D));const Xi=le.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&rt.update(K,le,Sn),(tn||et.receiveShadow!==K.receiveShadow)&&(et.receiveShadow=K.receiveShadow,Ut.setValue(j,"receiveShadow",K.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(ti.envMap.value=qe,ti.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&q.environment!==null&&(ti.envMapIntensity.value=q.environmentIntensity),tn&&(Ut.setValue(j,"toneMappingExposure",T.toneMappingExposure),et.needsLights&&ba(ti,Li),Le&&ce.fog===!0&&Ne.refreshFogUniforms(ti,Le),Ne.refreshMaterialUniforms(ti,ce,G,he,_.state.transmissionRenderTarget[L.id]),mc.upload(j,Aa(et),ti,D)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(mc.upload(j,Aa(et),ti,D),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Ut.setValue(j,"center",K.center),Ut.setValue(j,"modelViewMatrix",K.modelViewMatrix),Ut.setValue(j,"normalMatrix",K.normalMatrix),Ut.setValue(j,"modelMatrix",K.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){const Rn=ce.uniformsGroups;for(let ni=0,Un=Rn.length;ni<Un;ni++){const Ra=Rn[ni];O.update(Ra,Sn),O.bind(Ra,Sn)}}return Sn}function ba(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function Cc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(L,q,le){Ee.get(L.texture).__webglTexture=q,Ee.get(L.depthTexture).__webglTexture=le;const ce=Ee.get(L);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,q){const le=Ee.get(L);le.__webglFramebuffer=q,le.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,le=0){k=L,N=q,U=le;let ce=!0,K=null,Le=!1,Re=!1;if(L){const qe=Ee.get(L);if(qe.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(j.FRAMEBUFFER,null),ce=!1;else if(qe.__webglFramebuffer===void 0)D.setupRenderTarget(L);else if(qe.__hasExternalTextures)D.rebindTextures(L,Ee.get(L.texture).__webglTexture,Ee.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Je=L.depthTexture;if(qe.__boundDepthTexture!==Je){if(Je!==null&&Ee.has(Je)&&(L.width!==Je.image.width||L.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(L)}}const ot=L.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Re=!0);const ct=Ee.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ct[q])?K=ct[q][le]:K=ct[q],Le=!0):L.samples>0&&D.useMultisampledRTT(L)===!1?K=Ee.get(L).__webglMultisampledFramebuffer:Array.isArray(ct)?K=ct[le]:K=ct,B.copy(L.viewport),Z.copy(L.scissor),Y=L.scissorTest}else B.copy(z).multiplyScalar(G).floor(),Z.copy(se).multiplyScalar(G).floor(),Y=Oe;if(pe.bindFramebuffer(j.FRAMEBUFFER,K)&&ce&&pe.drawBuffers(L,K),pe.viewport(B),pe.scissor(Z),pe.setScissorTest(Y),Le){const qe=Ee.get(L.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,qe.__webglTexture,le)}else if(Re){const qe=Ee.get(L.texture),ot=q||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,qe.__webglTexture,le||0,ot)}R=-1},this.readRenderTargetPixels=function(L,q,le,ce,K,Le,Re){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Ee.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(Ze=Ze[Re]),Ze){pe.bindFramebuffer(j.FRAMEBUFFER,Ze);try{const qe=L.texture,ot=qe.format,ct=qe.type;if(!be.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-ce&&le>=0&&le<=L.height-K&&j.readPixels(q,le,ce,K,st.convert(ot),st.convert(ct),Le)}finally{const qe=k!==null?Ee.get(k).__webglFramebuffer:null;pe.bindFramebuffer(j.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(L,q,le,ce,K,Le,Re){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Ee.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Re!==void 0&&(Ze=Ze[Re]),Ze){const qe=L.texture,ot=qe.format,ct=qe.type;if(!be.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=L.width-ce&&le>=0&&le<=L.height-K){pe.bindFramebuffer(j.FRAMEBUFFER,Ze);const Je=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Je),j.bufferData(j.PIXEL_PACK_BUFFER,Le.byteLength,j.STREAM_READ),j.readPixels(q,le,ce,K,st.convert(ot),st.convert(ct),0);const St=k!==null?Ee.get(k).__webglFramebuffer:null;pe.bindFramebuffer(j.FRAMEBUFFER,St);const bt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await ny(j,bt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Je),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Le),j.deleteBuffer(Je),j.deleteSync(bt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,q=null,le=0){L.isTexture!==!0&&(fa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,L=arguments[1]);const ce=Math.pow(2,-le),K=Math.floor(L.image.width*ce),Le=Math.floor(L.image.height*ce),Re=q!==null?q.x:0,Ze=q!==null?q.y:0;D.setTexture2D(L,0),j.copyTexSubImage2D(j.TEXTURE_2D,le,0,0,Re,Ze,K,Le),pe.unbindTexture()},this.copyTextureToTexture=function(L,q,le=null,ce=null,K=0){L.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,L=arguments[1],q=arguments[2],K=arguments[3]||0,le=null);let Le,Re,Ze,qe,ot,ct,Je,St,bt;const yt=L.isCompressedTexture?L.mipmaps[K]:L.image;le!==null?(Le=le.max.x-le.min.x,Re=le.max.y-le.min.y,Ze=le.isBox3?le.max.z-le.min.z:1,qe=le.min.x,ot=le.min.y,ct=le.isBox3?le.min.z:0):(Le=yt.width,Re=yt.height,Ze=yt.depth||1,qe=0,ot=0,ct=0),ce!==null?(Je=ce.x,St=ce.y,bt=ce.z):(Je=0,St=0,bt=0);const yn=st.convert(q.format),ht=st.convert(q.type);let et;q.isData3DTexture?(D.setTexture3D(q,0),et=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(D.setTexture2DArray(q,0),et=j.TEXTURE_2D_ARRAY):(D.setTexture2D(q,0),et=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);const pi=j.getParameter(j.UNPACK_ROW_LENGTH),At=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Sn=j.getParameter(j.UNPACK_SKIP_PIXELS),mi=j.getParameter(j.UNPACK_SKIP_ROWS),tn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,yt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,yt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,qe),j.pixelStorei(j.UNPACK_SKIP_ROWS,ot),j.pixelStorei(j.UNPACK_SKIP_IMAGES,ct);const Li=L.isDataArrayTexture||L.isData3DTexture,Ut=q.isDataArrayTexture||q.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const ti=Ee.get(L),Xi=Ee.get(q),Rn=Ee.get(ti.__renderTarget),ni=Ee.get(Xi.__renderTarget);pe.bindFramebuffer(j.READ_FRAMEBUFFER,Rn.__webglFramebuffer),pe.bindFramebuffer(j.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let Un=0;Un<Ze;Un++)Li&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ee.get(L).__webglTexture,K,ct+Un),L.isDepthTexture?(Ut&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ee.get(q).__webglTexture,K,bt+Un),j.blitFramebuffer(qe,ot,Le,Re,Je,St,Le,Re,j.DEPTH_BUFFER_BIT,j.NEAREST)):Ut?j.copyTexSubImage3D(et,K,Je,St,bt+Un,qe,ot,Le,Re):j.copyTexSubImage2D(et,K,Je,St,bt+Un,qe,ot,Le,Re);pe.bindFramebuffer(j.READ_FRAMEBUFFER,null),pe.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ut?L.isDataTexture||L.isData3DTexture?j.texSubImage3D(et,K,Je,St,bt,Le,Re,Ze,yn,ht,yt.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(et,K,Je,St,bt,Le,Re,Ze,yn,yt.data):j.texSubImage3D(et,K,Je,St,bt,Le,Re,Ze,yn,ht,yt):L.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,K,Je,St,Le,Re,yn,ht,yt.data):L.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,K,Je,St,yt.width,yt.height,yn,yt.data):j.texSubImage2D(j.TEXTURE_2D,K,Je,St,Le,Re,yn,ht,yt);j.pixelStorei(j.UNPACK_ROW_LENGTH,pi),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,At),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Sn),j.pixelStorei(j.UNPACK_SKIP_ROWS,mi),j.pixelStorei(j.UNPACK_SKIP_IMAGES,tn),K===0&&q.generateMipmaps&&j.generateMipmap(et),pe.unbindTexture()},this.copyTextureToTexture3D=function(L,q,le=null,ce=null,K=0){return L.isTexture!==!0&&(fa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,L=arguments[2],q=arguments[3],K=arguments[4]||0),fa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,q,le,ce,K)},this.initRenderTarget=function(L){Ee.get(L).__webglFramebuffer===void 0&&D.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?D.setTextureCube(L,0):L.isData3DTexture?D.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?D.setTexture2DArray(L,0):D.setTexture2D(L,0),pe.unbindTexture()},this.resetState=function(){N=0,U=0,k=null,pe.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}class Qd{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(e),this.density=t}clone(){return new Qd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pw extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fd,this.updateRanges=[],this.version=0,this.uuid=lr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=lr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dn=new I;class Vr{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=Ti(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Dt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),o=Dt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),o=Dt(o,this.array),l=Dt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new Ri(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ea extends Ma{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xc=new I,yc=new I,U0=new jt,ca=new Kd,Jl=new To,kf=new I,O0=new I;class gw extends Yn{constructor(e=new pn,t=new Ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)xc.fromBufferAttribute(t,o-1),yc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=xc.distanceTo(yc);e.setAttribute("lineDistance",new Rt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Jl.copy(r.boundingSphere),Jl.applyMatrix4(o),Jl.radius+=l,e.ray.intersectsSphere(Jl)===!1)return;U0.copy(o).invert(),ca.copy(e.ray).applyMatrix4(U0);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,p=this.isLineSegments?2:1,m=r.index,x=r.attributes.position;if(m!==null){const S=Math.max(0,u.start),M=Math.min(m.count,u.start+u.count);for(let E=S,y=M-1;E<y;E+=p){const _=m.getX(E),b=m.getX(E+1),P=Ql(this,e,ca,h,_,b);P&&t.push(P)}if(this.isLineLoop){const E=m.getX(M-1),y=m.getX(S),_=Ql(this,e,ca,h,E,y);_&&t.push(_)}}else{const S=Math.max(0,u.start),M=Math.min(x.count,u.start+u.count);for(let E=S,y=M-1;E<y;E+=p){const _=Ql(this,e,ca,h,E,E+1);_&&t.push(_)}if(this.isLineLoop){const E=Ql(this,e,ca,h,M-1,S);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Ql(s,e,t,r,o,l){const u=s.geometry.attributes.position;if(xc.fromBufferAttribute(u,o),yc.fromBufferAttribute(u,l),t.distanceSqToSegment(xc,yc,kf,O0)>r)return;kf.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(kf);if(!(h<e.near||h>e.far))return{distance:h,point:O0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const F0=new I,z0=new I;class wc extends gw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)F0.fromBufferAttribute(t,o),z0.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+F0.distanceTo(z0);e.setAttribute("lineDistance",new Rt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let f=0,h=l-1,p;for(;f<=h;)if(o=Math.floor(f+(h-f)/2),p=r[o]-u,p<0)f=o+1;else if(p>0)h=o-1;else{h=o;break}if(o=h,r[o]===u)return o/(l-1);const m=r[o],x=r[o+1]-m,S=(u-m)/x;return(o+S)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),f=this.getPoint(l),h=t||(u.isVector2?new ke:new I);return h.copy(f).sub(u).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new I,o=[],l=[],u=[],f=new I,h=new jt;for(let S=0;S<=e;S++){const M=S/e;o[S]=this.getTangentAt(M,new I)}l[0]=new I,u[0]=new I;let p=Number.MAX_VALUE;const m=Math.abs(o[0].x),v=Math.abs(o[0].y),x=Math.abs(o[0].z);m<=p&&(p=m,r.set(1,0,0)),v<=p&&(p=v,r.set(0,1,0)),x<=p&&r.set(0,0,1),f.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],f),u[0].crossVectors(o[0],l[0]);for(let S=1;S<=e;S++){if(l[S]=l[S-1].clone(),u[S]=u[S-1].clone(),f.crossVectors(o[S-1],o[S]),f.length()>Number.EPSILON){f.normalize();const M=Math.acos(Qt(o[S-1].dot(o[S]),-1,1));l[S].applyMatrix4(h.makeRotationAxis(f,M))}u[S].crossVectors(o[S],l[S])}if(t===!0){let S=Math.acos(Qt(l[0].dot(l[e]),-1,1));S/=e,o[0].dot(f.crossVectors(l[0],l[e]))>0&&(S=-S);for(let M=1;M<=e;M++)l[M].applyMatrix4(h.makeRotationAxis(o[M],S*M)),u[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class eh extends Vi{constructor(e=0,t=0,r=1,o=1,l=0,u=Math.PI*2,f=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=f,this.aRotation=h}getPoint(e,t=new ke){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const f=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(f),p=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){const m=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=h-this.aX,S=p-this.aY;h=x*m-S*v+this.aX,p=x*v+S*m+this.aY}return r.set(h,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vw extends eh{constructor(e,t,r,o,l,u){super(e,t,r,r,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function th(){let s=0,e=0,t=0,r=0;function o(l,u,f,h){s=l,e=f,t=-3*l+3*u-2*f-h,r=2*l-2*u+f+h}return{initCatmullRom:function(l,u,f,h,p){o(u,f,p*(f-l),p*(h-u))},initNonuniformCatmullRom:function(l,u,f,h,p,m,v){let x=(u-l)/p-(f-l)/(p+m)+(f-u)/m,S=(f-u)/m-(h-u)/(m+v)+(h-f)/v;x*=m,S*=m,o(u,f,x,S)},calc:function(l){const u=l*l,f=u*l;return s+e*l+t*u+r*f}}}const ec=new I,Bf=new th,Hf=new th,Vf=new th;class _w extends Vi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new I){const r=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let f=Math.floor(u),h=u-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/l)+1)*l:h===0&&f===l-1&&(f=l-2,h=1);let p,m;this.closed||f>0?p=o[(f-1)%l]:(ec.subVectors(o[0],o[1]).add(o[0]),p=ec);const v=o[f%l],x=o[(f+1)%l];if(this.closed||f+2<l?m=o[(f+2)%l]:(ec.subVectors(o[l-1],o[l-2]).add(o[l-1]),m=ec),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let M=Math.pow(p.distanceToSquared(v),S),E=Math.pow(v.distanceToSquared(x),S),y=Math.pow(x.distanceToSquared(m),S);E<1e-4&&(E=1),M<1e-4&&(M=E),y<1e-4&&(y=E),Bf.initNonuniformCatmullRom(p.x,v.x,x.x,m.x,M,E,y),Hf.initNonuniformCatmullRom(p.y,v.y,x.y,m.y,M,E,y),Vf.initNonuniformCatmullRom(p.z,v.z,x.z,m.z,M,E,y)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(p.x,v.x,x.x,m.x,this.tension),Hf.initCatmullRom(p.y,v.y,x.y,m.y,this.tension),Vf.initCatmullRom(p.z,v.z,x.z,m.z,this.tension));return r.set(Bf.calc(h),Hf.calc(h),Vf.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new I().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function k0(s,e,t,r,o){const l=(r-e)*.5,u=(o-t)*.5,f=s*s,h=s*f;return(2*t-2*r+l+u)*h+(-3*t+3*r-2*l-u)*f+l*s+t}function xw(s,e){const t=1-s;return t*t*e}function yw(s,e){return 2*(1-s)*s*e}function Sw(s,e){return s*s*e}function ma(s,e,t,r){return xw(s,e)+yw(s,t)+Sw(s,r)}function Mw(s,e){const t=1-s;return t*t*t*e}function Ew(s,e){const t=1-s;return 3*t*t*s*e}function ww(s,e){return 3*(1-s)*s*s*e}function Tw(s,e){return s*s*s*e}function ga(s,e,t,r,o){return Mw(s,e)+Ew(s,t)+ww(s,r)+Tw(s,o)}class kg extends Vi{constructor(e=new ke,t=new ke,r=new ke,o=new ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new ke){const r=t,o=this.v0,l=this.v1,u=this.v2,f=this.v3;return r.set(ga(e,o.x,l.x,u.x,f.x),ga(e,o.y,l.y,u.y,f.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Aw extends Vi{constructor(e=new I,t=new I,r=new I,o=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new I){const r=t,o=this.v0,l=this.v1,u=this.v2,f=this.v3;return r.set(ga(e,o.x,l.x,u.x,f.x),ga(e,o.y,l.y,u.y,f.y),ga(e,o.z,l.z,u.z,f.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bg extends Vi{constructor(e=new ke,t=new ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ke){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cw extends Vi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hg extends Vi{constructor(e=new ke,t=new ke,r=new ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new ke){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(ma(e,o.x,l.x,u.x),ma(e,o.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bw extends Vi{constructor(e=new I,t=new I,r=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new I){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(ma(e,o.x,l.x,u.x),ma(e,o.y,l.y,u.y),ma(e,o.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vg extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ke){const r=t,o=this.points,l=(o.length-1)*e,u=Math.floor(l),f=l-u,h=o[u===0?u:u-1],p=o[u],m=o[u>o.length-2?o.length-1:u+1],v=o[u>o.length-3?o.length-1:u+2];return r.set(k0(f,h.x,p.x,m.x,v.x),k0(f,h.y,p.y,m.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new ke().fromArray(o))}return this}}var B0=Object.freeze({__proto__:null,ArcCurve:vw,CatmullRomCurve3:_w,CubicBezierCurve:kg,CubicBezierCurve3:Aw,EllipseCurve:eh,LineCurve:Bg,LineCurve3:Cw,QuadraticBezierCurve:Hg,QuadraticBezierCurve3:bw,SplineCurve:Vg});class Rw extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new B0[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const u=o[l]-r,f=this.curves[l],h=f.getLength(),p=h===0?0:1-u/h;return f.getPointAt(p,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const u=l[o],f=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,h=u.getPoints(f);for(let p=0;p<h.length;p++){const m=h[p];r&&r.equals(m)||(t.push(m),r=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new B0[o.type]().fromJSON(o))}return this}}class Pw extends Rw{constructor(e){super(),this.type="Path",this.currentPoint=new ke,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new Bg(this.currentPoint.clone(),new ke(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new Hg(this.currentPoint.clone(),new ke(e,t),new ke(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,u){const f=new kg(this.currentPoint.clone(),new ke(e,t),new ke(r,o),new ke(l,u));return this.curves.push(f),this.currentPoint.set(l,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new Vg(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,u){const f=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+f,t+h,r,o,l,u),this}absarc(e,t,r,o,l,u){return this.absellipse(e,t,r,r,o,l,u),this}ellipse(e,t,r,o,l,u,f,h){const p=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+p,t+m,r,o,l,u,f,h),this}absellipse(e,t,r,o,l,u,f,h){const p=new eh(e,t,r,o,l,u,f,h);if(this.curves.length>0){const v=p.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(p);const m=p.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class nh extends pn{constructor(e=[new ke(0,-.5),new ke(.5,0),new ke(0,.5)],t=12,r=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:o},t=Math.floor(t),o=Qt(o,0,Math.PI*2);const l=[],u=[],f=[],h=[],p=[],m=1/t,v=new I,x=new ke,S=new I,M=new I,E=new I;let y=0,_=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:y=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,S.x=_*1,S.y=-y,S.z=_*0,E.copy(S),S.normalize(),h.push(S.x,S.y,S.z);break;case e.length-1:h.push(E.x,E.y,E.z);break;default:y=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,S.x=_*1,S.y=-y,S.z=_*0,M.copy(S),S.x+=E.x,S.y+=E.y,S.z+=E.z,S.normalize(),h.push(S.x,S.y,S.z),E.copy(M)}for(let b=0;b<=t;b++){const P=r+b*m*o,T=Math.sin(P),H=Math.cos(P);for(let N=0;N<=e.length-1;N++){v.x=e[N].x*T,v.y=e[N].y,v.z=e[N].x*H,u.push(v.x,v.y,v.z),x.x=b/t,x.y=N/(e.length-1),f.push(x.x,x.y);const U=h[3*N+0]*T,k=h[3*N+1],R=h[3*N+0]*H;p.push(U,k,R)}}for(let b=0;b<t;b++)for(let P=0;P<e.length-1;P++){const T=P+b*e.length,H=T,N=T+e.length,U=T+e.length+1,k=T+1;l.push(H,N,k),l.push(U,k,N)}this.setIndex(l),this.setAttribute("position",new Rt(u,3)),this.setAttribute("uv",new Rt(f,2)),this.setAttribute("normal",new Rt(p,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nh(e.points,e.segments,e.phiStart,e.phiLength)}}class fo extends nh{constructor(e=1,t=1,r=4,o=8){const l=new Pw;l.absarc(0,-t/2,e,Math.PI*1.5,0),l.absarc(0,t/2,e,0,Math.PI*.5),super(l.getPoints(r),o),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:r,radialSegments:o}}static fromJSON(e){return new fo(e.radius,e.length,e.capSegments,e.radialSegments)}}class _s extends pn{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,f=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:f,thetaLength:h};const p=this;o=Math.floor(o),l=Math.floor(l);const m=[],v=[],x=[],S=[];let M=0;const E=[],y=r/2;let _=0;b(),u===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(m),this.setAttribute("position",new Rt(v,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(S,2));function b(){const T=new I,H=new I;let N=0;const U=(t-e)/r;for(let k=0;k<=l;k++){const R=[],C=k/l,B=C*(t-e)+e;for(let Z=0;Z<=o;Z++){const Y=Z/o,re=Y*h+f,ue=Math.sin(re),ee=Math.cos(re);H.x=B*ue,H.y=-C*r+y,H.z=B*ee,v.push(H.x,H.y,H.z),T.set(ue,U,ee).normalize(),x.push(T.x,T.y,T.z),S.push(Y,1-C),R.push(M++)}E.push(R)}for(let k=0;k<o;k++)for(let R=0;R<l;R++){const C=E[R][k],B=E[R+1][k],Z=E[R+1][k+1],Y=E[R][k+1];(e>0||R!==0)&&(m.push(C,B,Y),N+=3),(t>0||R!==l-1)&&(m.push(B,Z,Y),N+=3)}p.addGroup(_,N,0),_+=N}function P(T){const H=M,N=new ke,U=new I;let k=0;const R=T===!0?e:t,C=T===!0?1:-1;for(let Z=1;Z<=o;Z++)v.push(0,y*C,0),x.push(0,C,0),S.push(.5,.5),M++;const B=M;for(let Z=0;Z<=o;Z++){const re=Z/o*h+f,ue=Math.cos(re),ee=Math.sin(re);U.x=R*ee,U.y=y*C,U.z=R*ue,v.push(U.x,U.y,U.z),x.push(0,C,0),N.x=ue*.5+.5,N.y=ee*.5*C+.5,S.push(N.x,N.y),M++}for(let Z=0;Z<o;Z++){const Y=H+Z,re=B+Z;T===!0?m.push(re,re+1,Y):m.push(re+1,re,Y),k+=3}p.addGroup(_,k,T===!0?1:2),_+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tc extends pn{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],u=[];f(o),p(r),m(),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(l.slice(),3)),this.setAttribute("uv",new Rt(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function f(b){const P=new I,T=new I,H=new I;for(let N=0;N<t.length;N+=3)S(t[N+0],P),S(t[N+1],T),S(t[N+2],H),h(P,T,H,b)}function h(b,P,T,H){const N=H+1,U=[];for(let k=0;k<=N;k++){U[k]=[];const R=b.clone().lerp(T,k/N),C=P.clone().lerp(T,k/N),B=N-k;for(let Z=0;Z<=B;Z++)Z===0&&k===N?U[k][Z]=R:U[k][Z]=R.clone().lerp(C,Z/B)}for(let k=0;k<N;k++)for(let R=0;R<2*(N-k)-1;R++){const C=Math.floor(R/2);R%2===0?(x(U[k][C+1]),x(U[k+1][C]),x(U[k][C])):(x(U[k][C+1]),x(U[k+1][C+1]),x(U[k+1][C]))}}function p(b){const P=new I;for(let T=0;T<l.length;T+=3)P.x=l[T+0],P.y=l[T+1],P.z=l[T+2],P.normalize().multiplyScalar(b),l[T+0]=P.x,l[T+1]=P.y,l[T+2]=P.z}function m(){const b=new I;for(let P=0;P<l.length;P+=3){b.x=l[P+0],b.y=l[P+1],b.z=l[P+2];const T=y(b)/2/Math.PI+.5,H=_(b)/Math.PI+.5;u.push(T,1-H)}M(),v()}function v(){for(let b=0;b<u.length;b+=6){const P=u[b+0],T=u[b+2],H=u[b+4],N=Math.max(P,T,H),U=Math.min(P,T,H);N>.9&&U<.1&&(P<.2&&(u[b+0]+=1),T<.2&&(u[b+2]+=1),H<.2&&(u[b+4]+=1))}}function x(b){l.push(b.x,b.y,b.z)}function S(b,P){const T=b*3;P.x=e[T+0],P.y=e[T+1],P.z=e[T+2]}function M(){const b=new I,P=new I,T=new I,H=new I,N=new ke,U=new ke,k=new ke;for(let R=0,C=0;R<l.length;R+=9,C+=6){b.set(l[R+0],l[R+1],l[R+2]),P.set(l[R+3],l[R+4],l[R+5]),T.set(l[R+6],l[R+7],l[R+8]),N.set(u[C+0],u[C+1]),U.set(u[C+2],u[C+3]),k.set(u[C+4],u[C+5]),H.copy(b).add(P).add(T).divideScalar(3);const B=y(H);E(N,C+0,b,B),E(U,C+2,P,B),E(k,C+4,T,B)}}function E(b,P,T,H){H<0&&b.x===1&&(u[P]=b.x-1),T.x===0&&T.z===0&&(u[P]=H/2/Math.PI+.5)}function y(b){return Math.atan2(b.z,-b.x)}function _(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tc(e.vertices,e.indices,e.radius,e.details)}}const tc=new I,nc=new I,Gf=new I,ic=new hi;class Gg extends pn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const o=Math.pow(10,4),l=Math.cos(go*t),u=e.getIndex(),f=e.getAttribute("position"),h=u?u.count:f.count,p=[0,0,0],m=["a","b","c"],v=new Array(3),x={},S=[];for(let M=0;M<h;M+=3){u?(p[0]=u.getX(M),p[1]=u.getX(M+1),p[2]=u.getX(M+2)):(p[0]=M,p[1]=M+1,p[2]=M+2);const{a:E,b:y,c:_}=ic;if(E.fromBufferAttribute(f,p[0]),y.fromBufferAttribute(f,p[1]),_.fromBufferAttribute(f,p[2]),ic.getNormal(Gf),v[0]=`${Math.round(E.x*o)},${Math.round(E.y*o)},${Math.round(E.z*o)}`,v[1]=`${Math.round(y.x*o)},${Math.round(y.y*o)},${Math.round(y.z*o)}`,v[2]=`${Math.round(_.x*o)},${Math.round(_.y*o)},${Math.round(_.z*o)}`,!(v[0]===v[1]||v[1]===v[2]||v[2]===v[0]))for(let b=0;b<3;b++){const P=(b+1)%3,T=v[b],H=v[P],N=ic[m[b]],U=ic[m[P]],k=`${T}_${H}`,R=`${H}_${T}`;R in x&&x[R]?(Gf.dot(x[R].normal)<=l&&(S.push(N.x,N.y,N.z),S.push(U.x,U.y,U.z)),x[R]=null):k in x||(x[k]={index0:p[b],index1:p[P],normal:Gf.clone()})}}for(const M in x)if(x[M]){const{index0:E,index1:y}=x[M];tc.fromBufferAttribute(f,E),nc.fromBufferAttribute(f,y),S.push(tc.x,tc.y,tc.z),S.push(nc.x,nc.y,nc.z)}this.setAttribute("position",new Rt(S,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ih extends Tc{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ih(e.radius,e.detail)}}class Ac extends Tc{constructor(e=1,t=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ac(e.radius,e.detail)}}class wa extends pn{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const f=[],h=[],p=[],m=[];let v=e;const x=(t-e)/o,S=new I,M=new ke;for(let E=0;E<=o;E++){for(let y=0;y<=r;y++){const _=l+y/r*u;S.x=v*Math.cos(_),S.y=v*Math.sin(_),h.push(S.x,S.y,S.z),p.push(0,0,1),M.x=(S.x/t+1)/2,M.y=(S.y/t+1)/2,m.push(M.x,M.y)}v+=x}for(let E=0;E<o;E++){const y=E*(r+1);for(let _=0;_<r;_++){const b=_+y,P=b,T=b+r+1,H=b+r+2,N=b+1;f.push(P,T,N),f.push(T,H,N)}}this.setIndex(f),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class rh extends pn{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+f,Math.PI);let p=0;const m=[],v=new I,x=new I,S=[],M=[],E=[],y=[];for(let _=0;_<=r;_++){const b=[],P=_/r;let T=0;_===0&&u===0?T=.5/t:_===r&&h===Math.PI&&(T=-.5/t);for(let H=0;H<=t;H++){const N=H/t;v.x=-e*Math.cos(o+N*l)*Math.sin(u+P*f),v.y=e*Math.cos(u+P*f),v.z=e*Math.sin(o+N*l)*Math.sin(u+P*f),M.push(v.x,v.y,v.z),x.copy(v).normalize(),E.push(x.x,x.y,x.z),y.push(N+T,1-P),b.push(p++)}m.push(b)}for(let _=0;_<r;_++)for(let b=0;b<t;b++){const P=m[_][b+1],T=m[_][b],H=m[_+1][b],N=m[_+1][b+1];(_!==0||u>0)&&S.push(P,T,N),(_!==r-1||h<Math.PI)&&S.push(T,H,N)}this.setIndex(S),this.setAttribute("position",new Rt(M,3)),this.setAttribute("normal",new Rt(E,3)),this.setAttribute("uv",new Rt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class sh extends pn{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],f=[],h=[],p=[],m=new I,v=new I,x=new I;for(let S=0;S<=r;S++)for(let M=0;M<=o;M++){const E=M/o*l,y=S/r*Math.PI*2;v.x=(e+t*Math.cos(y))*Math.cos(E),v.y=(e+t*Math.cos(y))*Math.sin(E),v.z=t*Math.sin(y),f.push(v.x,v.y,v.z),m.x=e*Math.cos(E),m.y=e*Math.sin(E),x.subVectors(v,m).normalize(),h.push(x.x,x.y,x.z),p.push(M/o),p.push(S/r)}for(let S=1;S<=r;S++)for(let M=1;M<=o;M++){const E=(o+1)*S+M-1,y=(o+1)*(S-1)+M-1,_=(o+1)*(S-1)+M,b=(o+1)*S+M;u.push(E,y,b),u.push(y,_,b)}this.setIndex(u),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Wg extends pn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],r=new Set,o=new I,l=new I;if(e.index!==null){const u=e.attributes.position,f=e.index;let h=e.groups;h.length===0&&(h=[{start:0,count:f.count,materialIndex:0}]);for(let p=0,m=h.length;p<m;++p){const v=h[p],x=v.start,S=v.count;for(let M=x,E=x+S;M<E;M+=3)for(let y=0;y<3;y++){const _=f.getX(M+y),b=f.getX(M+(y+1)%3);o.fromBufferAttribute(u,_),l.fromBufferAttribute(u,b),H0(o,l,r)===!0&&(t.push(o.x,o.y,o.z),t.push(l.x,l.y,l.z))}}}else{const u=e.attributes.position;for(let f=0,h=u.count/3;f<h;f++)for(let p=0;p<3;p++){const m=3*f+p,v=3*f+(p+1)%3;o.fromBufferAttribute(u,m),l.fromBufferAttribute(u,v),H0(o,l,r)===!0&&(t.push(o.x,o.y,o.z),t.push(l.x,l.y,l.z))}}this.setAttribute("position",new Rt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function H0(s,e,t){const r=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,o=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(r)===!0||t.has(o)===!0?!1:(t.add(r),t.add(o),!0)}class Lw extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class kd extends mw{constructor(e,t,r=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class V0{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const G0=new I,rc=new I;class Dw{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){G0.subVectors(e,this.start),rc.subVectors(this.end,this.start);const r=rc.dot(rc);let l=rc.dot(G0)/r;return t&&(l=Qt(l,0,1)),l}closestPointToPoint(e,t,r){const o=this.closestPointToPointParameter(e,t);return this.delta(r).multiplyScalar(o).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Nw extends Es{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vd);const W0={type:"change"},oh={type:"start"},Xg={type:"end"},sc=new Kd,X0=new kr,Iw=Math.cos(70*Sg.DEG2RAD),sn=new I,Vn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wf=1e-6;class Uw extends Nw{constructor(e,t=null){super(e,t),this.state=It.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ho.ROTATE,MIDDLE:ho.DOLLY,RIGHT:ho.PAN},this.touches={ONE:co.ROTATE,TWO:co.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Ms,this._lastTargetPosition=new I,this._quat=new Ms().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new V0,this._sphericalDelta=new V0,this._scale=1,this._panOffset=new I,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new I,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fw.bind(this),this._onPointerDown=Ow.bind(this),this._onPointerUp=zw.bind(this),this._onContextMenu=Xw.bind(this),this._onMouseWheel=Hw.bind(this),this._onKeyDown=Vw.bind(this),this._onTouchStart=Gw.bind(this),this._onTouchMove=Ww.bind(this),this._onMouseDown=kw.bind(this),this._onMouseMove=Bw.bind(this),this._interceptControlDown=jw.bind(this),this._interceptControlUp=Yw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(W0),this.update(),this.state=It.NONE}update(e=null){const t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Vn:r>Math.PI&&(r-=Vn),o<-Math.PI?o+=Vn:o>Math.PI&&(o-=Vn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const f=sn.length();u=this._clampDistance(f*this._scale);const h=f-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const f=new I(this._mouse.x,this._mouse.y,0);f.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const p=new I(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(f),this.object.updateMatrixWorld(),u=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(sc.origin.copy(this.object.position),sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sc.direction))<Iw?this.object.lookAt(this.target):(X0.setFromNormalAndCoplanarPoint(this.object.up,this.target),sc.intersectPlane(X0,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Wf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wf||this._lastTargetPosition.distanceToSquared(this.target)>Wf?(this.dispatchEvent(W0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;sn.copy(o).sub(this.target);let l=sn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,f=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/f)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,f=(e.pageY+t.y)*.5;this._updateZoomParameters(u,f)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Ow(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Fw(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function zw(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xg),this.state=It.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function kw(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ho.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=It.DOLLY;break;case ho.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}break;case ho.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(oh)}function Bw(s){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Hw(s){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(s.preventDefault(),this.dispatchEvent(oh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Xg))}function Vw(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Gw(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case co.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=It.TOUCH_ROTATE;break;case co.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case co.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=It.TOUCH_DOLLY_PAN;break;case co.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(oh)}function Ww(s){switch(this._trackPointer(s),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=It.NONE}}function Xw(s){this.enabled!==!1&&s.preventDefault()}function jw(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yw(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const j0=new jr,oc=new I;class jg extends Lw{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new Rt(e,3)),this.setAttribute("uv",new Rt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,r=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),r.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const r=new kd(t,6,1);return this.setAttribute("instanceStart",new Vr(r,3,0)),this.setAttribute("instanceEnd",new Vr(r,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const r=new kd(t,6,1);return this.setAttribute("instanceColorStart",new Vr(r,3,0)),this.setAttribute("instanceColorEnd",new Vr(r,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Wg(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),j0.setFromBufferAttribute(t),this.boundingBox.union(j0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)oc.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(oc)),oc.fromBufferAttribute(t,l),o=Math.max(o,r.distanceToSquared(oc));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}De.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ke(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Gn.line={uniforms:Zd.merge([De.common,De.fog,De.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class va extends Hi{static get type(){return"LineMaterial"}constructor(e){super({uniforms:Zd.clone(Gn.line.uniforms),vertexShader:Gn.line.vertexShader,fragmentShader:Gn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Xf=new Ft,Y0=new I,q0=new I,vn=new Ft,_n=new Ft,Oi=new Ft,jf=new I,Yf=new jt,xn=new Dw,$0=new I,ac=new jr,lc=new To,Fi=new Ft;let ki,xs;function K0(s,e,t){return Fi.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),Fi.multiplyScalar(1/Fi.w),Fi.x=xs/t.width,Fi.y=xs/t.height,Fi.applyMatrix4(s.projectionMatrixInverse),Fi.multiplyScalar(1/Fi.w),Math.abs(Math.max(Fi.x,Fi.y))}function qw(s,e){const t=s.matrixWorld,r=s.geometry,o=r.attributes.instanceStart,l=r.attributes.instanceEnd,u=Math.min(r.instanceCount,o.count);for(let f=0,h=u;f<h;f++){xn.start.fromBufferAttribute(o,f),xn.end.fromBufferAttribute(l,f),xn.applyMatrix4(t);const p=new I,m=new I;ki.distanceSqToSegment(xn.start,xn.end,m,p),m.distanceTo(p)<xs*.5&&e.push({point:m,pointOnLine:p,distance:ki.origin.distanceTo(m),object:s,face:null,faceIndex:f,uv:null,uv1:null})}}function $w(s,e,t){const r=e.projectionMatrix,l=s.material.resolution,u=s.matrixWorld,f=s.geometry,h=f.attributes.instanceStart,p=f.attributes.instanceEnd,m=Math.min(f.instanceCount,h.count),v=-e.near;ki.at(1,Oi),Oi.w=1,Oi.applyMatrix4(e.matrixWorldInverse),Oi.applyMatrix4(r),Oi.multiplyScalar(1/Oi.w),Oi.x*=l.x/2,Oi.y*=l.y/2,Oi.z=0,jf.copy(Oi),Yf.multiplyMatrices(e.matrixWorldInverse,u);for(let x=0,S=m;x<S;x++){if(vn.fromBufferAttribute(h,x),_n.fromBufferAttribute(p,x),vn.w=1,_n.w=1,vn.applyMatrix4(Yf),_n.applyMatrix4(Yf),vn.z>v&&_n.z>v)continue;if(vn.z>v){const P=vn.z-_n.z,T=(vn.z-v)/P;vn.lerp(_n,T)}else if(_n.z>v){const P=_n.z-vn.z,T=(_n.z-v)/P;_n.lerp(vn,T)}vn.applyMatrix4(r),_n.applyMatrix4(r),vn.multiplyScalar(1/vn.w),_n.multiplyScalar(1/_n.w),vn.x*=l.x/2,vn.y*=l.y/2,_n.x*=l.x/2,_n.y*=l.y/2,xn.start.copy(vn),xn.start.z=0,xn.end.copy(_n),xn.end.z=0;const E=xn.closestPointToPointParameter(jf,!0);xn.at(E,$0);const y=Sg.lerp(vn.z,_n.z,E),_=y>=-1&&y<=1,b=jf.distanceTo($0)<xs*.5;if(_&&b){xn.start.fromBufferAttribute(h,x),xn.end.fromBufferAttribute(p,x),xn.start.applyMatrix4(u),xn.end.applyMatrix4(u);const P=new I,T=new I;ki.distanceSqToSegment(xn.start,xn.end,T,P),t.push({point:T,pointOnLine:P,distance:ki.origin.distanceTo(T),object:s,face:null,faceIndex:x,uv:null,uv1:null})}}}class Kw extends Xt{constructor(e=new jg,t=new va({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,o=new Float32Array(2*t.count);for(let u=0,f=0,h=t.count;u<h;u++,f+=2)Y0.fromBufferAttribute(t,u),q0.fromBufferAttribute(r,u),o[f]=f===0?0:o[f-1],o[f+1]=o[f]+Y0.distanceTo(q0);const l=new kd(o,2,1);return e.setAttribute("instanceDistanceStart",new Vr(l,1,0)),e.setAttribute("instanceDistanceEnd",new Vr(l,1,1)),this}raycast(e,t){const r=this.material.worldUnits,o=e.camera;o===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const l=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ki=e.ray;const u=this.matrixWorld,f=this.geometry,h=this.material;xs=h.linewidth+l,f.boundingSphere===null&&f.computeBoundingSphere(),lc.copy(f.boundingSphere).applyMatrix4(u);let p;if(r)p=xs*.5;else{const v=Math.max(o.near,lc.distanceToPoint(ki.origin));p=K0(o,v,h.resolution)}if(lc.radius+=p,ki.intersectsSphere(lc)===!1)return;f.boundingBox===null&&f.computeBoundingBox(),ac.copy(f.boundingBox).applyMatrix4(u);let m;if(r)m=xs*.5;else{const v=Math.max(o.near,ac.distanceToPoint(ki.origin));m=K0(o,v,h.resolution)}ac.expandByScalar(m),ki.intersectsBox(ac)!==!1&&(r?qw(this,t):$w(this,o,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Xf),this.material.uniforms.resolution.value.set(Xf.z,Xf.w))}}class gc extends jg{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,r=new Float32Array(2*t);for(let o=0;o<t;o+=3)r[2*o]=e[o],r[2*o+1]=e[o+1],r[2*o+2]=e[o+2],r[2*o+3]=e[o+3],r[2*o+4]=e[o+4],r[2*o+5]=e[o+5];return super.setPositions(r),this}setColors(e){const t=e.length-3,r=new Float32Array(2*t);for(let o=0;o<t;o+=3)r[2*o]=e[o],r[2*o+1]=e[o+1],r[2*o+2]=e[o+2],r[2*o+3]=e[o+3],r[2*o+4]=e[o+4],r[2*o+5]=e[o+5];return super.setColors(r),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class qf extends Kw{constructor(e=new gc,t=new va({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}const _a=14,ha=10,on=5,hn=new I(0,1.48,-4.25),qt=new I(3.65,1.3,1.35);function Kt(s,e,t,r="#38bdf8",o=.82,l=.22){const u=new Wt,f=new ws(s,e,t);if(l>0){const v=new fi({color:"#071b30",transparent:!0,opacity:l,depthWrite:!1}),x=new Xt(f,v);u.add(x)}const h=new Gg(f),p=new Ea({color:r,transparent:!0,opacity:o}),m=new wc(h,p);return u.add(m),u}function Zw(s,e,t,r=12,o="#38bdf8",l=.8){const u=new _s(s,e,t,r),f=new Gg(u,18),h=new Ea({color:o,transparent:!0,opacity:l}),p=new wc(f,h);return u.dispose(),p}function $f(s,e="#1e3a5f",t=.55){const r=new pn().setFromPoints(s),o=new Ea({color:e,transparent:!0,opacity:t});return new wc(r,o)}function Jw(){const s=new Wt,e=_a/2,t=ha/2,r=new Hr(_a,ha);r.rotateX(-Math.PI/2);const o=new fi({color:"#071324",transparent:!0,opacity:.92}),l=new Xt(r,o);l.position.y=-.01,s.add(l);const u=[];for(let $=-e;$<=e+.001;$+=.5)u.push(new I($,.005,-t),new I($,.005,t));for(let $=-t;$<=t+.001;$+=.5)u.push(new I(-e,.005,$),new I(e,.005,$));s.add($f(u,"#1e3a5f",.52));const f=new fi({color:"#09182c",transparent:!0,opacity:.36,side:Wn,depthWrite:!1}),h=new Xt(new Hr(_a,on),f);h.position.set(0,on/2,-t),s.add(h);const p=new Xt(new Hr(ha,on),f);p.rotation.y=Math.PI/2,p.position.set(-e,on/2,0),s.add(p);const m=new Xt(new Hr(ha,on),f);m.rotation.y=-Math.PI/2,m.position.set(e,on/2,0),s.add(m);const v=[];for(let $=-e;$<=e+.001;$+=1)v.push(new I($,0,-t),new I($,on,-t));for(let $=0;$<=on+.001;$+=1)v.push(new I(-e,$,-t),new I(e,$,-t)),v.push(new I(-e,$,-t),new I(-e,$,t)),v.push(new I(e,$,-t),new I(e,$,t));for(let $=-t;$<=t+.001;$+=1)v.push(new I(-e,0,$),new I(-e,on,$)),v.push(new I(e,0,$),new I(e,on,$));s.add($f(v,"#1e3a5f",.48));const x=[new I(-e,.01,-t),new I(e,.01,-t),new I(e,.01,-t),new I(e,.01,t),new I(e,.01,t),new I(-e,.01,t),new I(-e,.01,t),new I(-e,.01,-t),new I(-e,on,-t),new I(e,on,-t),new I(-e,on,-t),new I(-e,on,t),new I(e,on,-t),new I(e,on,t),new I(-e,0,-t),new I(-e,on,-t),new I(e,0,-t),new I(e,on,-t),new I(-e,0,t),new I(-e,1.1,t),new I(e,0,t),new I(e,1.1,t)];s.add($f(x,"#38bdf8",.62));const S=Kt(.08,2.1,3.4,"#38bdf8",.55,.05);S.position.set(-e+.04,2.75,-.5),s.add(S);const M=new Wt;M.position.set(-4.9,0,.7);const E=Kt(1.55,.34,3.6,"#38bdf8",.85,.24);E.position.set(0,.22,0),M.add(E);for(let $=-1;$<=1;$+=1){const ve=Kt(1.25,.2,1.05,"#38bdf8",.72,.16);ve.position.set(.1,.49,$*1.08),M.add(ve)}const y=Kt(.32,.85,3.6,"#38bdf8",.88,.25);y.position.set(-.62,.78,0),M.add(y);for(const $ of[-1,1]){const ve=Kt(1.55,.56,.24,"#38bdf8",.85,.22);ve.position.set(0,.55,$*1.72),M.add(ve)}for(const $ of[-.65,.65])for(const ve of[-1.65,1.65]){const Me=Kt(.08,.08,.08,"#38bdf8",.7,0);Me.position.set($,.04,ve),M.add(Me)}s.add(M);const _=new Wt;_.position.set(-2.75,0,.7);const b=Kt(1.05,.08,1.9,"#38bdf8",.88,.22);b.position.set(0,.52,0),_.add(b);for(const $ of[-.44,.44])for(const ve of[-.82,.82]){const Me=Kt(.06,.48,.06,"#38bdf8",.7,.1);Me.position.set($,.24,ve),_.add(Me)}s.add(_);const P=new Wt;P.position.set(4.5,0,-4.35);const T=Kt(2.7,3.7,.75,"#38bdf8",.88,.14);T.position.set(0,1.85,0),P.add(T),[.45,1.15,1.85,2.55,3.25].forEach(($,ve)=>{const Me=Kt(2.64,.05,.7,"#38bdf8",.75,.18);Me.position.set(0,$,0),P.add(Me);const ze=4+ve%3;for(let Ve=0;Ve<ze;Ve+=1){const tt=.12+(Ve+ve)%2*.05,xt=.34+(Ve*3+ve)%4*.06,j=Kt(tt,xt,.44,"#0ea5e9",.62,.14);j.position.set(-1.05+Ve*.26+ve%2*.2,$+xt/2+.03,.04),P.add(j)}}),s.add(P);const N=new Wt;N.position.set(3.9,0,1.5);const U=Kt(2.3,.09,1.55,"#38bdf8",.9,.22);U.position.set(0,1.02,0),N.add(U);for(const $ of[-1.02,1.02])for(const ve of[-.65,.65]){const Me=Kt(.08,.98,.08,"#38bdf8",.75,.1);Me.position.set($,.49,ve),N.add(Me)}[{x:.45,z:1.15,rotY:Math.PI},{x:-1.45,z:-.1,rotY:Math.PI/2}].forEach(({x:$,z:ve,rotY:Me})=>{const ze=new Wt;ze.position.set($,0,ve),ze.rotation.y=Me;const Ve=Kt(.62,.07,.6,"#38bdf8",.78,.16);Ve.position.set(0,.56,0),ze.add(Ve);const tt=Kt(.62,.64,.07,"#38bdf8",.78,.16);tt.position.set(0,.9,-.26),ze.add(tt);for(const xt of[-.26,.26])for(const j of[-.25,.25]){const Pt=Kt(.05,.54,.05,"#38bdf8",.65,0);Pt.position.set(xt,.27,j),ze.add(Pt)}N.add(ze)}),s.add(N);const R=new Wt;R.position.set(qt.x,1.07,qt.z),R.rotation.y=-.58;const C=Kt(.64,.035,.44,"#00f5d4",.95,.3);C.position.set(0,.02,0),R.add(C);const B=new Wt;B.position.set(0,.035,-.21),B.rotation.x=-.34;const Z=Kt(.64,.42,.025,"#00f5d4",.98,.25);Z.position.set(0,.21,0),B.add(Z),R.add(B);const Y=new Ac(.11,0),re=new fi({color:"#00f5d4",transparent:!0,opacity:.95}),ue=new Xt(Y,re);ue.position.set(0,.34,.02),R.add(ue);const ee=new wa(.24,.3,32);ee.rotateX(-Math.PI/2);const he=new fi({color:"#00f5d4",transparent:!0,opacity:.78,side:Wn,blending:Ai,depthWrite:!1}),G=new Xt(ee,he);G.position.set(0,.045,.04),R.add(G),s.add(R);const de=new Wt;de.position.set(hn.x,0,hn.z);const fe=Kt(1.35,.07,.7,"#38bdf8",.85,.2);fe.position.set(0,1.15,0),de.add(fe);for(const $ of[-.58,.58])for(const ve of[-.26,.26]){const Me=Kt(.06,1.12,.06,"#38bdf8",.72,.1);Me.position.set($,.56,ve),de.add(Me)}const z=Kt(.86,.14,.42,"#00f5d4",.98,.35);z.position.set(0,1.26,0),de.add(z);for(const $ of[-.3,0,.3]){const ve=Zw(.018,.025,.42,8,"#00f5d4",.95);ve.position.set($,1.52,-.14),de.add(ve)}const se=new rh(.11,14,14),Oe=new fi({color:"#00f5d4",transparent:!0,opacity:.95}),J=new Xt(se,Oe);J.position.set(0,1.48,0),de.add(J);const me=[],Se=new sh(1,.018,10,48);for(let $=0;$<4;$+=1){const ve=new fi({color:"#00f5d4",transparent:!0,opacity:.65,blending:Ai,depthWrite:!1}),Me=new Xt(Se,ve);Me.position.set(0,1.48,0),Me.rotation.x=$%2===0?Math.PI*.42:-Math.PI*.25,Me.rotation.y=$*Math.PI/4,de.add(Me),me.push({mesh:Me,mat:ve,phaseOffset:$/4})}return s.add(de),{group:s,rxOrb:ue,rxOrbMat:re,rxHalo:G,rxHaloMat:he,txCore:J,txCoreMat:Oe,routerWaves:me}}const Qw=`
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,eT=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uPower;

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    float ndotv = abs(dot(normalize(vNormalWorld), normalize(vViewDir)));
    float rim = pow(clamp(1.0 - ndotv, 0.0, 1.0), uPower);
    float core = 0.08;
    float alpha = (core + rim * 0.92) * uOpacity;
    gl_FragColor = vec4(uColor * (0.55 + rim * 1.35), clamp(alpha, 0.0, 1.0));
  }
`;function zi(s,e,t,r,o,l){const u=new Wt;o&&u.position.set(o[0],o[1],o[2]);const f=new Xt(e,t);u.add(f);const h=new Wg(e),p=new wc(h,r);return u.add(p),s.add(u),u}function tT(){const s=new Wt;s.position.set(1.1,0,-1.2);const e=new Hi({vertexShader:Qw,fragmentShader:eT,uniforms:{uColor:{value:new vt("#38bdf8")},uOpacity:{value:.16},uPower:{value:1.85}},transparent:!0,depthWrite:!1,side:Wn,blending:Ai}),t=new Ea({color:"#38bdf8",transparent:!0,opacity:.2,blending:Ai,depthWrite:!1}),r=new Wt;r.position.set(0,.94,0),s.add(r);const o=new _s(.16,.14,.18,10);zi(r,o,e,t,[0,0,0]);const l=new Wt;l.position.set(0,.1,0),r.add(l);const u=new _s(.22,.15,.48,10,2);zi(l,u,e,t,[0,.24,0]);const f=new _s(.06,.06,.46,8);f.rotateZ(Math.PI/2),zi(l,f,e,t,[0,.45,0]);const h=new Wt;h.position.set(0,.5,0),l.add(h);const p=new _s(.055,.065,.11,8);zi(h,p,e,t,[0,.05,0]);const m=new ih(.135,1);m.scale(.88,1.12,.95),zi(h,m,e,t,[0,.21,.01]);const v=Z=>{const Y=new Wt;Y.position.set(Z*.26,.44,0),l.add(Y);const re=new fo(.052,.24,4,8);zi(Y,re,e,t,[0,-.15,0]);const ue=new Wt;ue.position.set(0,-.3,0),Y.add(ue);const ee=new fo(.044,.23,4,8);return zi(ue,ee,e,t,[0,-.14,0]),{shoulder:Y,elbow:ue}},x=v(-1),S=v(1),M=Z=>{const Y=new Wt;Y.position.set(Z*.11,-.05,0),r.add(Y);const re=new fo(.072,.34,4,8);zi(Y,re,e,t,[0,-.21,0]);const ue=new Wt;ue.position.set(0,-.43,0),Y.add(ue);const ee=new fo(.055,.36,4,8);zi(ue,ee,e,t,[0,-.22,0]);const he=new ws(.09,.06,.2);return zi(ue,he,e,t,[0,-.43,.05]),{hip:Y,knee:ue}},E=M(-1),y=M(1),_=new wa(.32,.39,36);_.rotateX(-Math.PI/2);const b=new fi({color:"#38bdf8",transparent:!0,opacity:.25,side:Wn,blending:Ai,depthWrite:!1}),P=new Xt(_,b);P.position.set(0,.025,0),s.add(P);let T=0,H=.6,N=0;const U=new I(1.1,1.15,-1.2),k=new vt("#38bdf8"),R=new vt("#ff2a6d"),C=new vt("#38bdf8");return{group:s,torsoWorldPos:U,update:(Z,Y,re,ue,ee)=>{const he=ee?Math.min(1,.55+Math.max(0,re-ue*.5)/65):Math.min(.22,re/Math.max(15,ue)*.16);N+=(he-N)*(1-Math.exp(-5.5*Y));const G=ee?.52+N*.55:.04;H+=Y*G,T+=Y*(ee?4.8+N*2.8:.9);const de=.45+Math.sin(H)*1.95,fe=-1.25+Math.sin(H*2)*1.25,z=s.position.x,se=s.position.z,Oe=1-Math.exp(-(ee?3.2:.8)*Y);s.position.x+=(de-s.position.x)*Oe,s.position.z+=(fe-s.position.z)*Oe;const J=s.position.x-z,me=s.position.z-se;if(J*J+me*me>1e-7&&ee){let Ve=Math.atan2(J,me)-s.rotation.y;for(;Ve>Math.PI;)Ve-=Math.PI*2;for(;Ve<-Math.PI;)Ve+=Math.PI*2;s.rotation.y+=Ve*(1-Math.exp(-7*Y))}const Se=ee?.46*N:.03,$=Math.sin(T)*Se,ve=ee?Math.abs(Math.cos(T))*.045*N:Math.sin(Z*1.6)*.008;r.position.y=.94+ve,l.rotation.y=Math.sin(T)*.09*N,l.rotation.x=ee?.06*N:0,E.hip.rotation.x=$,y.hip.rotation.x=-$,E.knee.rotation.x=Math.max(0,-$*.85),y.knee.rotation.x=Math.max(0,$*.85),x.shoulder.rotation.x=-$*.82,S.shoulder.rotation.x=$*.82,x.elbow.rotation.x=-.22-Math.max(0,$*.45),S.elbow.rotation.x=-.22-Math.max(0,-$*.45);const Me=ee?Math.min(1,.35+N*.65):0;return C.copy(k).lerp(R,Me),e.uniforms.uColor.value.copy(C),e.uniforms.uOpacity.value=ee?.72+N*.25:.14+N*.18,t.color.copy(C),t.opacity=ee?.62+N*.33:.15+N*.14,b.color.copy(C),b.opacity=ee?.78:.18,P.scale.setScalar(1+.12*Math.sin(Z*4.5)),U.set(s.position.x,1.15,s.position.z),U}}}function nT(s){const e=String(s||"00:00:00:00:00:00").toLowerCase().trim();let t=2166136261;for(let o=0;o<e.length;o+=1)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return(t>>>0)/4294967295*Math.PI*2}function iT(s,e){const t=s!=null&&s.calibrated?Math.max(s.mean+3.5,s.peak*.92):12,o=38-Math.max(1,Math.min(100,Number(e)||65))/100*32;return Math.round(Math.max(8,Math.min(94,t+o))*10)/10}const Z0=new vt("#00f5d4"),J0=new vt("#38bdf8"),ua=new vt("#ff2a6d"),Q0=new vt("#ff7b3b"),cc={ISOMETRIC:{pos:new I(-9.4,8.8,11.6),target:new I(.2,1.15,-.4)},TOP_DOWN:{pos:new I(0,17.8,.02),target:new I(0,0,-.2)}},Bd=26;function Kf(s,e,t){const r=s.clone();return r[e]=2*t-s[e],r}function Zf(s,e,t,r){const o=e[t]-s[t];if(Math.abs(o)<1e-5)return s.clone().lerp(e,.5);const l=Math.max(.05,Math.min(.95,(r-s[t])/o));return s.clone().lerp(e,l)}function rT(s,e,t,r,o,l,u){const f=[];let h=0;for(let x=0;x<s.length-1;x+=1){const S=s[x].distanceTo(s[x+1]);f.push(S),h+=S}let p=999;const m=new I,v=new I;for(let x=0;x<Bd;x+=1){const S=x/(Bd-1);let M=S*h,E=0;for(;E<f.length-1&&M>f[E];)M-=f[E],E+=1;const y=f[E]>1e-5?M/f[E]:0;m.copy(s[E]).lerp(s[E+1],y);const _=Math.sin(Math.PI*S),b=Math.sin(S*14-t*5.2+r*1.7)*u*_;m.y+=b,m.x+=Math.cos(S*10-t*4.1+r)*u*.45*_;const P=m.x-o.x,T=(m.y-o.y)*.65,H=m.z-o.z,N=Math.sqrt(P*P+T*T+H*H);N<p&&(p=N);const U=1.15;if(l>.02&&N<U){const k=1-N/U;v.set(P,(m.y-o.y)*.35+.18,H),v.lengthSq()<1e-5&&v.set(1,.3,0),v.normalize();const R=k*k*(.35+l*.72)*_;m.addScaledVector(v,R)}e[x*3]=m.x,e[x*3+1]=Math.max(.03,m.y),e[x*3+2]=m.z}return p}function eg(s,e){const t=nT(s),r=_a/2-.12,o=ha/2-.12,l=Math.cos(t),u=Math.sin(t),f=Math.abs(l)>1e-4?r/Math.abs(l):999,h=Math.abs(u)>1e-4?o/Math.abs(u):999,p=Math.min(f,h),m=l*p,v=u*p,S=1.4+Math.max(0,Math.min(1,(e+95)/65))*2.2;return new I(m,S,v)}function sT({aps:s=[],rfDisturbance:e=0,threshold:t=30,isMotionDetected:r=!1,selectedBssid:o=null,cinematic:l=!1,cameraPreset:u="ISOMETRIC",presetTrigger:f=0,onUserOrbit:h=null,onSelectBssid:p=null}){const m=ut.useRef(null),v=ut.useRef(null),x=ut.useRef({active:!1,preset:"ISOMETRIC"}),S=ut.useRef({aps:s,rfDisturbance:e,threshold:t,isMotionDetected:r,selectedBssid:o,cinematic:l,cameraPreset:u,onUserOrbit:h,onSelectBssid:p});return ut.useEffect(()=>{S.current={aps:s,rfDisturbance:e,threshold:t,isMotionDetected:r,selectedBssid:o,cinematic:l,cameraPreset:u,onUserOrbit:h,onSelectBssid:p}},[s,e,t,r,o,l,u,h,p]),ut.useEffect(()=>{u==="ISOMETRIC"||u==="TOP_DOWN"?x.current={active:!0,preset:u}:x.current.active=!1},[u,f]),ut.useEffect(()=>{const M=m.current,E=v.current;if(!M||!E)return;const y=new pw;y.background=new vt("#0a192f"),y.fog=new Qd("#0a192f",.018);const _=M.clientWidth||window.innerWidth,b=M.clientHeight||window.innerHeight,P=new di(44,_/b,.1,140);P.position.copy(cc.ISOMETRIC.pos);const T=new hw({antialias:!0,powerPreference:"high-performance"});T.setSize(_,b),T.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),T.toneMapping=lg,T.toneMappingExposure=1.15,M.appendChild(T.domElement);const H=new Uw(P,T.domElement);H.enableDamping=!0,H.dampingFactor=.065,H.maxPolarAngle=Math.PI*.48,H.minPolarAngle=.04,H.minDistance=6.5,H.maxDistance=30,H.target.copy(cc.ISOMETRIC.target);const N=()=>{x.current.active=!1,S.current.cameraPreset!=="FREE"&&S.current.onUserOrbit&&S.current.onUserOrbit()};H.addEventListener("start",N);const U=Jw();y.add(U.group);const k=tT();y.add(k.group);const R=_a/2,C=Kf(qt,"x",-R),B=Zf(hn,C,"x",-R),Z=Kf(qt,"x",R),Y=Zf(hn,Z,"x",R),re=Kf(qt,"y",.02),ue=Zf(hn,re,"y",.02),ee=[{waypoints:[hn.clone(),qt.clone()],baseWidth:2.9},{waypoints:[hn.clone(),B,qt.clone()],baseWidth:2.1},{waypoints:[hn.clone(),Y,qt.clone()],baseWidth:2.1},{waypoints:[hn.clone(),ue,qt.clone()],baseWidth:1.85},{waypoints:[hn.clone(),new I(-2.75,.72,.7),qt.clone()],baseWidth:1.65},{waypoints:[hn.clone(),new I(4.35,2.35,-3.95),new I(6.88,1.9,-1.1),qt.clone()],baseWidth:1.55},{waypoints:[hn.clone(),new I(1.85,on-.35,-4.85),qt.clone()],baseWidth:1.45}],he=[],G=ee.map(be=>{const pe=new Float32Array(Bd*3),Ie=new gc;Ie.setPositions(pe);const Ee=new va({color:62932,linewidth:be.baseWidth,transparent:!0,opacity:.65,blending:Ai,depthWrite:!1});Ee.resolution.set(_,b),he.push(Ee);const D=new qf(Ie,Ee);return y.add(D),{waypoints:be.waypoints,baseWidth:be.baseWidth,positions:pe,geo:Ie,mat:Ee,line:D}}),fe=[new I(-6.9,1.6,-1.2),new I(6.9,1.8,-.5),new I(-3.2,.6,.8),qt.clone(),new I(4.4,2.5,-4.2)].map(be=>{const pe=new gc,Ie=new Float32Array(6);pe.setPositions(Ie);const Ee=new va({color:16722541,linewidth:1.8,transparent:!0,opacity:0,blending:Ai,depthWrite:!1});Ee.resolution.set(_,b),he.push(Ee);const D=new qf(pe,Ee);return y.add(D),{target:be,arr:Ie,geo:pe,mat:Ee,line:D}}),z=new Map,se=new Ac(.16,0),J=((be,pe,Ie)=>{const Ee=document.createElement("div");return Ee.className="absolute left-0 top-0 rounded border px-2 py-0.5 font-mono-tech text-[10px] leading-tight backdrop-blur-sm pointer-events-none select-none whitespace-nowrap",Ee.style.borderColor=pe,Ee.style.backgroundColor="rgba(7, 19, 36, 0.82)",Ee.style.color=Ie,Ee.textContent=be,E.appendChild(Ee),Ee})("RX // RTL8188FTV LAPTOP","rgba(0, 245, 212, 0.72)","#a5fff2"),me=be=>{const pe=!!be.connected||be.ssid==="SPPL29",Ie=pe?new I(hn.x,hn.y+.45,hn.z):eg(be.bssid,be.rssi_dbm),Ee=new fi({color:pe?"#00f5d4":"#38bdf8",transparent:!0,opacity:pe?0:.78}),D=new Xt(se,Ee);D.position.copy(Ie),y.add(D);const A=new gc;A.setPositions([Ie.x,Ie.y,Ie.z,qt.x,qt.y,qt.z]);const X=new va({color:3718648,linewidth:1.15,transparent:!0,opacity:pe?0:.16,blending:Ai,depthWrite:!1});X.resolution.set(_,b),he.push(X);const _e=new qf(A,X);y.add(_e);const ye=document.createElement("button");return ye.type="button",ye.className="absolute left-0 top-0 rounded border px-2 py-0.5 text-left font-mono-tech text-[10px] leading-tight backdrop-blur-sm transition-colors pointer-events-auto cursor-pointer select-none whitespace-nowrap",ye.addEventListener("click",()=>{S.current.onSelectBssid&&S.current.onSelectBssid(be.bssid)}),E.appendChild(ye),{bssid:be.bssid,isPrimary:pe,pos:Ie,mesh:D,meshMat:Ee,rayGeo:A,rayMat:X,rayLine:_e,labelEl:ye,lastSeen:performance.now(),lastAp:be}},Se=[],$=new wa(.84,1,56);$.rotateX(-Math.PI/2);const ve=(be,pe,Ie,Ee=4.8,D=1.5)=>{const A=new fi({color:Ie,transparent:!0,opacity:.88,side:Wn,blending:Ai,depthWrite:!1}),X=new Xt($,A);X.position.set(be,.035,pe),X.scale.setScalar(.35),y.add(X),Se.push({mesh:X,mat:A,startTime:performance.now()/1e3,duration:D,maxScale:Ee})};let Me=0,ze=performance.now(),Ve=0;const tt=new I,xt=new vt,j=be=>{Me=requestAnimationFrame(j);const pe=Math.min(.05,(be-ze)/1e3);ze=be;const Ie=be/1e3,{aps:Ee,rfDisturbance:D,threshold:A,isMotionDetected:X,selectedBssid:_e,cinematic:ye,cameraPreset:xe}=S.current;if(x.current.active&&cc[x.current.preset]){const O=cc[x.current.preset],ie=1-Math.exp(-5*pe);P.position.lerp(O.pos,ie),H.target.lerp(O.target,ie),P.position.distanceTo(O.pos)<.04&&H.target.distanceTo(O.target)<.04&&(x.current.active=!1)}H.autoRotate=ye&&xe==="FREE",H.autoRotateSpeed=.55,H.update();const We=Ee.find(O=>O.connected)||Ee.find(O=>O.ssid==="SPPL29")||Ee[0]||null,Ne=(We==null?void 0:We.rssi_dbm)??-62,Ge=(We==null?void 0:We.drssi_dt)??0,dt=Math.max(.1,Math.min(1,(Ne+95)/65)),Ce=Math.max(0,Math.min(1,D/100)),Be=X?ua:Z0;U.txCoreMat.color.lerp(Be,.16),U.rxOrbMat.color.lerp(Be,.16),U.rxOrb.rotation.y+=pe*1.8,U.rxHaloMat.color.lerp(Be,.16),U.rxHalo.scale.setScalar(1+.18*Math.sin(Ie*4.2)),U.routerWaves.forEach(O=>{const ie=(Ie*(X?.72:.38)+O.phaseOffset)%1,oe=.25+ie*(X?2.4:1.7);O.mesh.scale.setScalar(oe),O.mat.color.lerp(Be,.18),O.mat.opacity=(1-ie)*(X?.75:.45)});const Ke=k.update(Ie,pe,D,A,X);X&&be-Ve>340&&(Ve=be,ve(Ke.x,Ke.z,"#ff2a6d",4.6,1.55),ve(Ke.x,Ke.z,"#00f5d4",3.9,1.35));for(let O=Se.length-1;O>=0;O-=1){const ie=Se[O],oe=(Ie-ie.startTime)/ie.duration;if(oe>=1){y.remove(ie.mesh),ie.mat.dispose(),Se.splice(O,1);continue}const ge=1-Math.pow(1-oe,2.2);ie.mesh.scale.setScalar(.35+ge*ie.maxScale),ie.mat.opacity=(1-oe)*.85}const rt=.018+Math.min(.11,Ge/55*.09)+(X?.035:0),Xe=X?.45+Ce*.55:0;G.forEach((O,ie)=>{const oe=rT(O.waypoints,O.positions,Ie,ie,Ke,Xe,rt);O.geo.setPositions(O.positions);const ge=Math.max(0,Math.min(1,1-(oe-.45)/1.45)),Ue=X?Math.max(.35,ge):0;xt.copy(Z0),Ue>.05&&xt.lerp(ge>.45?ua:Q0,Ue),O.mat.color.copy(xt),O.mat.linewidth=O.baseWidth*(.72+dt*.55)+(X?ge*1.45:0),O.mat.opacity=(.34+dt*.42)*(X?.8+ge*.25:.82)}),fe.forEach((O,ie)=>{if(!X){O.mat.opacity=Math.max(0,O.mat.opacity-pe*2.5);return}const oe=Math.sin(Ie*9+ie*2.1)*.18;O.arr[0]=Ke.x,O.arr[1]=Ke.y+.1+oe*.3,O.arr[2]=Ke.z,O.arr[3]=O.target.x,O.arr[4]=O.target.y+oe,O.arr[5]=O.target.z,O.geo.setPositions(O.arr),O.mat.color.copy(ie%2===0?ua:Q0),O.mat.opacity=.28+.34*Math.abs(Math.sin(Ie*6.5+ie))});const pt=M.clientWidth||_,st=M.clientHeight||b,Mt=new Set;for(const O of Ee){Mt.add(O.bssid);let ie=z.get(O.bssid);if(ie||(ie=me(O),z.set(O.bssid,ie)),ie.lastSeen=be,ie.lastAp=O,ie.isPrimary=!!O.connected||O.ssid==="SPPL29",ie.isPrimary)ie.pos.set(hn.x,hn.y+.65,hn.z),ie.meshMat.opacity=0,ie.rayMat.opacity=0;else{const oe=eg(O.bssid,O.rssi_dbm);ie.pos.lerp(oe,.12),ie.mesh.position.copy(ie.pos),ie.mesh.rotation.y+=pe*1.4,ie.meshMat.opacity=.72;const ge=X&&(O.disturbance||0)>=A*.65;ie.meshMat.color.copy(ge?ua:J0),ie.rayGeo.setPositions([ie.pos.x,ie.pos.y,ie.pos.z,qt.x,qt.y,qt.z]),ie.rayMat.color.copy(ge?ua:J0),ie.rayMat.opacity=ge?.38:.14}if(tt.copy(ie.pos),tt.y+=ie.isPrimary?.32:.26,tt.project(P),tt.z<-1||tt.z>1)ie.labelEl.style.opacity="0";else{const oe=(tt.x*.5+.5)*pt,ge=(-tt.y*.5+.5)*st,Ue=_e&&_e===O.bssid,Fe=X&&(O.disturbance||0)>=A*.65;ie.labelEl.style.opacity=ye&&!ie.isPrimary&&!Fe?"0.42":"0.96",ie.labelEl.style.transform=`translate3d(${oe.toFixed(1)}px, ${ge.toFixed(1)}px, 0) translate(-50%, -100%)`,Fe?(ie.labelEl.style.borderColor="rgba(255, 42, 109, 0.85)",ie.labelEl.style.backgroundColor="rgba(34, 6, 18, 0.84)",ie.labelEl.style.color="#ffd6e4"):ie.isPrimary?(ie.labelEl.style.borderColor="rgba(0, 245, 212, 0.85)",ie.labelEl.style.backgroundColor="rgba(4, 24, 34, 0.86)",ie.labelEl.style.color="#d9fff9"):Ue?(ie.labelEl.style.borderColor="rgba(56, 189, 248, 0.85)",ie.labelEl.style.backgroundColor="rgba(8, 22, 42, 0.86)",ie.labelEl.style.color="#e0f2fe"):(ie.labelEl.style.borderColor="rgba(56, 189, 248, 0.32)",ie.labelEl.style.backgroundColor="rgba(7, 16, 30, 0.72)",ie.labelEl.style.color="#cbd5e1");const lt=ie.isPrimary?"TX // ":"";ie.labelEl.textContent=`${lt}${O.ssid} · ${O.rssi_dbm} dBm`}}for(const[O,ie]of z.entries())!Mt.has(O)&&be-ie.lastSeen>12e3&&(y.remove(ie.mesh),y.remove(ie.rayLine),ie.meshMat.dispose(),ie.rayGeo.dispose(),ie.rayMat.dispose(),ie.labelEl.parentNode&&ie.labelEl.parentNode.removeChild(ie.labelEl),z.delete(O));if(tt.set(qt.x,qt.y+.45,qt.z),tt.project(P),tt.z<-1||tt.z>1)J.style.opacity="0";else{const O=(tt.x*.5+.5)*pt,ie=(-tt.y*.5+.5)*st;J.style.opacity=ye?"0.78":"0.95",J.style.transform=`translate3d(${O.toFixed(1)}px, ${ie.toFixed(1)}px, 0) translate(-50%, -100%)`}T.render(y,P)};Me=requestAnimationFrame(j);const Pt=()=>{const be=M.clientWidth,pe=M.clientHeight;if(!(!be||!pe)){P.aspect=be/pe,P.updateProjectionMatrix(),T.setSize(be,pe);for(const Ie of he)Ie.resolution.set(be,pe)}},ft=new ResizeObserver(Pt);return ft.observe(M),()=>{cancelAnimationFrame(Me),ft.disconnect(),H.removeEventListener("start",N),H.dispose();for(const be of z.values())y.remove(be.mesh),y.remove(be.rayLine),be.meshMat.dispose(),be.rayGeo.dispose(),be.rayMat.dispose(),be.labelEl.parentNode&&be.labelEl.parentNode.removeChild(be.labelEl);z.clear(),J.parentNode&&J.parentNode.removeChild(J);for(const be of Se)y.remove(be.mesh),be.mat.dispose();Se.length=0,G.forEach(be=>{y.remove(be.line),be.geo.dispose(),be.mat.dispose()}),fe.forEach(be=>{y.remove(be.line),be.geo.dispose(),be.mat.dispose()}),se.dispose(),$.dispose(),T.dispose(),T.domElement.parentNode===M&&M.removeChild(T.domElement)}},[]),ne.jsxs("div",{className:"relative h-full w-full overflow-hidden",children:[ne.jsx("div",{ref:m,className:"h-full w-full cursor-grab active:cursor-grabbing"}),ne.jsx("div",{ref:v,className:"pointer-events-none absolute inset-0 overflow-hidden"})]})}function oT({samples:s=[],apLabel:e="PRIMARY AP",currentRssi:t=null,disturbance:r=0,threshold:o=30,isAlert:l=!1}){const m=ut.useMemo(()=>{if(!s.length)return{rssiPath:"",areaPath:"",distPath:"",minRssi:-90,maxRssi:-30,latestX:332,latestY:54};const x=s.map(Z=>Z.rssi),S=Math.min(...x),M=Math.max(...x),E=Math.max(8,M-S+4),y=Math.max(-96,S-2),_=Math.min(-24,y+E),b=324,P=84,T=Math.max(1,s.length-1),H=s.map((Z,Y)=>{const re=8+Y/T*b,ue=(Z.rssi-y)/Math.max(1,_-y),ee=12+(1-Math.max(0,Math.min(1,ue)))*P;return[re,ee]}),N=s.map((Z,Y)=>{const re=8+Y/T*b,ee=12+(1-Math.max(0,Math.min(1,(Z.disturbance||0)/100)))*P;return[re,ee]}),U=H.map(([Z,Y],re)=>`${re===0?"M":"L"}${Z.toFixed(1)},${Y.toFixed(1)}`).join(" "),k=`${U} L${H[H.length-1][0].toFixed(1)},96 L${H[0][0].toFixed(1)},96 Z`,R=N.map(([Z,Y],re)=>`${re===0?"M":"L"}${Z.toFixed(1)},${Y.toFixed(1)}`).join(" "),[C,B]=H[H.length-1];return{rssiPath:U,areaPath:k,distPath:R,minRssi:S,maxRssi:M,latestX:C,latestY:B}},[s]),v=12+(1-Math.max(0,Math.min(1,o/100)))*84;return ne.jsxs("div",{className:"rounded-lg border border-cyan-500/20 bg-[#070d18]/90 p-3 backdrop-blur-md",children:[ne.jsxs("div",{className:"mb-2 flex items-center justify-between gap-2",children:[ne.jsxs("div",{className:"min-w-0",children:[ne.jsx("div",{className:"font-mono-tech text-[10px] tracking-[0.18em] text-cyan-400/75 uppercase",children:"LIVE RSSI WAVEFORM (10 Hz)"}),ne.jsx("div",{className:"truncate text-sm font-semibold tracking-wide text-slate-100",children:e})]}),ne.jsxs("div",{className:"text-right font-mono-tech",children:[ne.jsx("div",{className:`text-base font-bold leading-tight ${l?"text-[#ff2a6d]":"text-[#00f5d4]"}`,children:t!==null?`${t} dBm`:"-- dBm"}),ne.jsx("div",{className:"text-[10px] text-slate-400",children:s.length?`${m.minRssi}..${m.maxRssi} dBm`:"Awaiting stream"})]})]}),ne.jsxs("div",{className:"relative overflow-hidden rounded border border-cyan-500/15 bg-[#03070f]",children:[ne.jsxs("svg",{viewBox:"0 0 340 108",className:"block h-24 w-full",children:[ne.jsx("defs",{children:ne.jsxs("linearGradient",{id:"rssiFill",x1:"0",y1:"0",x2:"0",y2:"1",children:[ne.jsx("stop",{offset:"0%",stopColor:l?"#ff2a6d":"#00f5d4",stopOpacity:"0.34"}),ne.jsx("stop",{offset:"100%",stopColor:l?"#ff2a6d":"#00f5d4",stopOpacity:"0.02"})]})}),[.25,.5,.75].map(x=>{const S=12+x*84;return ne.jsx("line",{x1:8,y1:S,x2:332,y2:S,stroke:"rgba(0,245,212,0.09)",strokeDasharray:"3 3"},x)}),ne.jsx("line",{x1:8,y1:v,x2:332,y2:v,stroke:"rgba(255,42,109,0.38)",strokeWidth:"1",strokeDasharray:"4 3"}),m.distPath&&ne.jsx("path",{d:m.distPath,fill:"none",stroke:"rgba(255,42,109,0.55)",strokeWidth:"1.25"}),m.areaPath&&ne.jsx("path",{d:m.areaPath,fill:"url(#rssiFill)"}),m.rssiPath&&ne.jsx("path",{d:m.rssiPath,fill:"none",stroke:l?"#ff2a6d":"#00f5d4",strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round"}),s.length>0&&ne.jsxs("g",{children:[ne.jsx("circle",{cx:m.latestX,cy:m.latestY,r:"5",fill:l?"rgba(255,42,109,0.3)":"rgba(0,245,212,0.28)"}),ne.jsx("circle",{cx:m.latestX,cy:m.latestY,r:"2.4",fill:l?"#ff2a6d":"#00f5d4"})]})]}),ne.jsxs("div",{className:"flex items-center justify-between border-t border-cyan-500/10 bg-[#050a14]/80 px-2 py-1 font-mono-tech text-[10px] text-slate-400",children:[ne.jsxs("span",{className:"flex items-center gap-1.5",children:[ne.jsx("span",{className:"inline-block h-1.5 w-3 rounded-full bg-[#00f5d4]"}),"RSSI (dBm)"]}),ne.jsxs("span",{className:"flex items-center gap-1.5",children:[ne.jsx("span",{className:"inline-block h-1.5 w-3 rounded-full bg-[#ff2a6d]"}),"DISTURB (",r.toFixed(1),"%)"]})]})]})]})}const tg=150,ng=3e3,aT=950;function ig(){if(typeof window>"u")return"localhost";const s=window.localStorage.getItem("ether_synth_ws_host");return s&&s.trim()?s.trim():window.location.hostname||"localhost"}function lT(){var ft,be;const[s,e]=ut.useState(ig),[t,r]=ut.useState(ig),[o,l]=ut.useState("8765"),[u,f]=ut.useState("connecting"),[h,p]=ut.useState(0),[m,v]=ut.useState(null),[x,S]=ut.useState(null),[M,E]=ut.useState([]),[y,_]=ut.useState(68),[b,P]=ut.useState({calibrated:!1,mean:10,peak:14,samples:0}),[T,H]=ut.useState(!1),[N,U]=ut.useState(0),k=ut.useRef([]),R=ut.useRef(0),[C,B]=ut.useState(0),[Z,Y]=ut.useState(()=>Date.now()),[re,ue]=ut.useState(!1),[ee,he]=ut.useState("ISOMETRIC"),[G,de]=ut.useState(0),[fe,z]=ut.useState(!1),se=[{id:"ISOMETRIC",label:"ISOMETRIC ROOM"},{id:"TOP_DOWN",label:"TOP-DOWN FLOORPLAN"},{id:"FREE",label:"FREE ORBIT"}],Oe=((ft=se.find(pe=>pe.id===ee))==null?void 0:ft.label)||"ISOMETRIC ROOM",J=ut.useRef(null),me=ut.useRef(null),Se=ut.useMemo(()=>iT(b,y),[b,y]),$=(m==null?void 0:m.rf_disturbance)??0,ve=(m==null?void 0:m.access_points)??[],Me=(m==null?void 0:m.interface)??null,ze=(m==null?void 0:m.disturbance_metrics)??null,Ve=ut.useMemo(()=>{if(!ve.length)return null;if(x){const pe=ve.find(Ie=>Ie.bssid===x);if(pe)return pe}return ve.find(pe=>pe.connected)||ve[0]},[ve,x]);ut.useEffect(()=>{const pe=Ie=>{var D,A;const Ee=(A=(D=Ie.target)==null?void 0:D.tagName)==null?void 0:A.toLowerCase();Ee==="input"||Ee==="textarea"||(Ie.key==="c"||Ie.key==="C"?ue(X=>!X):Ie.key==="Escape"&&ue(!1))};return window.addEventListener("keydown",pe),()=>window.removeEventListener("keydown",pe)},[]),ut.useEffect(()=>{const pe=setInterval(()=>Y(Date.now()),120);return()=>clearInterval(pe)},[]),ut.useEffect(()=>{let pe=!1;const Ie=()=>{if(pe)return;const Ee=(s||"localhost").replace(/^wss?:\/\//i,"").split("/")[0].trim(),D=(o||"8765").trim(),A=`ws://${Ee}:${D}`;f("connecting");const X=new WebSocket(A);J.current=X,X.onopen=()=>{pe||f("connected")},X.onmessage=_e=>{if(!pe)try{const ye=JSON.parse(_e.data);v(ye)}catch{}},X.onerror=()=>{pe||X.close()},X.onclose=()=>{pe||(f("disconnected"),me.current=setTimeout(Ie,1800))}};return Ie(),()=>{pe=!0,me.current&&clearTimeout(me.current),J.current&&(J.current.onclose=null,J.current.close())}},[s,o,h]),ut.useEffect(()=>{if(!m)return;const pe=m.access_points||[],Ie=x&&pe.find(Ee=>Ee.bssid===x)||pe.find(Ee=>Ee.connected)||pe[0];if(Ie&&E(Ee=>{const D=[...Ee,{t:m.timestamp,rssi:Ie.rssi_dbm,disturbance:m.rf_disturbance??0}];return D.length>tg?D.slice(D.length-tg):D}),(m.rf_disturbance??0)>=Se&&!T&&B(Date.now()+aT),T){const Ee=performance.now()-R.current;k.current.push(m.rf_disturbance??0);const D=Math.min(100,Ee/ng*100);if(U(D),Ee>=ng){const A=k.current,X=A.length?A.reduce((ye,xe)=>ye+xe,0)/A.length:10,_e=A.length?Math.max(...A):14;P({calibrated:!0,mean:Math.round(X*10)/10,peak:Math.round(_e*10)/10,samples:A.length}),H(!1),U(100)}}},[m,x,Se,T]);const tt=ut.useCallback(()=>{k.current=[],R.current=performance.now(),U(0),H(!0),B(0)},[]),xt=pe=>{pe.preventDefault();const Ie=t.trim()||"localhost";window.localStorage.setItem("ether_synth_ws_host",Ie),e(Ie),p(Ee=>Ee+1)},j=ut.useCallback(pe=>{S(pe),E([])},[]),Pt=!T&&u==="connected"&&($>=Se||Z<C);return ne.jsxs("div",{className:"relative h-screen w-screen overflow-hidden bg-[#04070d] text-slate-100 select-none",children:[ne.jsx("div",{className:"absolute inset-0 z-0",children:ne.jsx(sT,{aps:ve,rfDisturbance:$,threshold:Se,isMotionDetected:Pt,selectedBssid:(Ve==null?void 0:Ve.bssid)??null,cinematic:re,cameraPreset:ee,presetTrigger:G,onUserOrbit:()=>he("FREE"),onSelectBssid:j})}),ne.jsx("div",{className:"cyber-scanlines pointer-events-none absolute inset-0 z-10"}),ne.jsx("div",{className:"pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_48%,rgba(2,5,12,0.72)_100%)]"}),ne.jsxs("header",{className:"pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6",children:[ne.jsxs("div",{className:"pointer-events-auto flex items-center gap-3 rounded-lg border border-cyan-500/25 bg-[#060d18]/80 px-3.5 py-2 backdrop-blur-md",children:[ne.jsxs("div",{className:"relative flex h-8 w-8 items-center justify-center rounded border border-[#00f5d4]/40 bg-[#00f5d4]/10 text-[#00f5d4]",children:[ne.jsx(X_,{className:"h-4 w-4"}),ne.jsx("span",{className:`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full ${u==="connected"?"bg-[#00f5d4] shadow-[0_0_8px_#00f5d4]":"bg-rose-500"}`})]}),ne.jsxs("div",{children:[ne.jsx("div",{className:"font-display text-xs font-extrabold tracking-[0.22em] text-slate-100 sm:text-sm",children:"ETHER-SYNTH"}),ne.jsxs("div",{className:"font-mono-tech text-[10px] tracking-[0.16em] text-cyan-300/75",children:["WI-FI CSI DIGITAL TWIN // ",(m==null?void 0:m.mode)==="simulate"?"SIMULATION":"RTL8188FTV LIVE"]})]})]}),ne.jsx("div",{className:`pointer-events-auto flex items-center gap-2.5 rounded-lg border px-4 py-2 backdrop-blur-md transition-all duration-200 ${T?"border-amber-400/60 bg-amber-950/60 text-amber-200":Pt?"alert-glow border-[#ff2a6d] bg-[#2a0616]/90 text-[#ffd6e4]":"border-[#00f5d4]/45 bg-[#041820]/80 text-[#a5fff2]"}`,children:T?ne.jsxs(ne.Fragment,{children:[ne.jsx(j_,{className:"h-4 w-4 animate-spin text-amber-300"}),ne.jsxs("span",{className:"font-display text-xs font-bold tracking-[0.2em] sm:text-sm",children:["CALIBRATING STATIC ROOM (",((100-N)*.03).toFixed(1),"S)"]})]}):Pt?ne.jsxs(ne.Fragment,{children:[ne.jsx(Y_,{className:"h-5 w-5 animate-pulse text-[#ff2a6d]"}),ne.jsx("span",{className:"font-display text-xs font-black tracking-[0.2em] text-[#ff2a6d] sm:text-sm",children:"THROUGH-WALL MOTION DETECTED"}),ne.jsxs("span",{className:"rounded bg-[#ff2a6d]/25 px-1.5 py-0.5 font-mono-tech text-[11px] font-bold text-[#ff709d]",children:[$.toFixed(0),"%"]})]}):ne.jsxs(ne.Fragment,{children:[ne.jsx(V_,{className:"h-4 w-4 text-[#00f5d4]"}),ne.jsx("span",{className:"font-display text-xs font-bold tracking-[0.2em] sm:text-sm",children:u==="connected"?"RF FIELD NOMINAL":"AWAITING TELEMETRY"}),ne.jsxs("span",{className:"font-mono-tech text-[11px] text-[#00f5d4]",children:[$.toFixed(1),"%"]})]})}),ne.jsxs("div",{className:"pointer-events-auto flex items-center gap-2",children:[!re&&ne.jsxs("div",{className:"relative",children:[ne.jsxs("button",{type:"button",onClick:()=>z(pe=>!pe),title:"Camera Angle Presets",className:"flex items-center gap-1.5 rounded-lg border border-cyan-500/25 bg-[#060d18]/80 px-2.5 py-2 font-mono-tech text-[11px] text-slate-200 backdrop-blur-md transition hover:border-cyan-400/60 hover:text-[#00f5d4]",children:[ne.jsx($_,{className:"h-3.5 w-3.5 text-[#00f5d4]"}),ne.jsxs("span",{children:["VIEW: ",Oe]}),ne.jsx(H_,{className:"h-3 w-3 text-slate-400"})]}),fe&&ne.jsx("div",{className:"absolute right-0 top-full z-30 mt-1.5 w-48 overflow-hidden rounded-lg border border-cyan-500/35 bg-[#06101f]/95 py-1 shadow-xl backdrop-blur-md",children:se.map(pe=>{const Ie=ee===pe.id;return ne.jsxs("button",{type:"button",onClick:()=>{he(pe.id),de(Ee=>Ee+1),z(!1)},className:`flex w-full items-center justify-between px-3 py-1.5 text-left font-mono-tech text-[11px] transition ${Ie?"bg-cyan-500/20 text-[#00f5d4]":"text-slate-300 hover:bg-cyan-500/10 hover:text-white"}`,children:[ne.jsx("span",{children:pe.label}),Ie&&ne.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#00f5d4] shadow-[0_0_6px_#00f5d4]"})]},pe.id)})})]}),ne.jsx("button",{type:"button",onClick:()=>ue(pe=>!pe),className:`flex items-center gap-2 rounded-lg border px-3 py-2 font-mono-tech text-[11px] font-semibold tracking-wider backdrop-blur-md transition ${re?"border-[#ff2a6d]/60 bg-[#230816]/75 text-[#ff8cb0] opacity-75 hover:opacity-100":"border-cyan-400/40 bg-cyan-950/50 text-[#00f5d4] hover:border-[#00f5d4] hover:bg-cyan-900/50"}`,children:re?ne.jsxs(ne.Fragment,{children:[ne.jsx(W_,{className:"h-3.5 w-3.5"}),ne.jsx("span",{children:"EXIT CINEMATIC [C]"})]}):ne.jsxs(ne.Fragment,{children:[ne.jsx(B_,{className:"h-3.5 w-3.5"}),ne.jsx("span",{children:"CINEMATIC RECORD VIEW"})]})})]})]}),!re&&ne.jsxs(ne.Fragment,{children:[ne.jsxs("aside",{className:"pointer-events-auto absolute bottom-3 left-3 right-3 z-20 flex max-h-[46vh] flex-col gap-2.5 overflow-y-auto md:bottom-5 md:left-5 md:right-auto md:top-20 md:max-h-none md:w-[340px]",children:[ne.jsxs("form",{onSubmit:xt,className:"rounded-lg border border-cyan-500/20 bg-[#070d18]/90 p-3 backdrop-blur-md",children:[ne.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[ne.jsx("span",{className:"font-mono-tech text-[10px] tracking-[0.18em] text-cyan-400/80 uppercase",children:"TELEMETRY SOCKET (WS)"}),ne.jsxs("span",{className:`flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold ${u==="connected"?"text-[#00f5d4]":u==="connecting"?"text-amber-300":"text-rose-400"}`,children:[u==="connected"?ne.jsx(Z_,{className:"h-3 w-3"}):ne.jsx(K_,{className:"h-3 w-3"}),u.toUpperCase(),m!=null&&m.tick_hz?` · ${m.tick_hz.toFixed(1)} Hz`:""]})]}),ne.jsxs("div",{className:"flex gap-1.5",children:[ne.jsxs("div",{className:"flex flex-1 items-center rounded border border-cyan-500/25 bg-[#03070f] px-2 font-mono-tech text-xs",children:[ne.jsx("span",{className:"mr-1 text-slate-500",children:"ws://"}),ne.jsx("input",{type:"text",value:t,onChange:pe=>r(pe.target.value),placeholder:"localhost or LAN IP","aria-label":"WebSocket Host IP",className:"w-full bg-transparent py-1.5 text-slate-100 outline-none placeholder:text-slate-600"}),ne.jsx("span",{className:"mx-1 text-slate-500",children:":"}),ne.jsx("input",{type:"text",value:o,onChange:pe=>l(pe.target.value),"aria-label":"WebSocket Port",className:"w-12 bg-transparent py-1.5 text-right text-cyan-300 outline-none"})]}),ne.jsx("button",{type:"submit",className:"rounded border border-[#00f5d4]/45 bg-[#00f5d4]/15 px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#00f5d4] transition hover:bg-[#00f5d4]/25",children:"LINK"})]}),ne.jsxs("div",{className:"mt-1.5 font-mono-tech text-[10px] text-slate-400",children:["Adapter:"," ",ne.jsxs("span",{className:"text-slate-200",children:[(Me==null?void 0:Me.name)||"Wi-Fi"," (",(Me==null?void 0:Me.state)||"offline",")"]}),Me!=null&&Me.connected_ssid?ne.jsxs("span",{className:"text-[#00f5d4]",children:[" · ",Me.connected_ssid]}):null]})]}),ne.jsxs("div",{className:"rounded-lg border border-cyan-500/20 bg-[#070d18]/90 p-3 backdrop-blur-md",children:[ne.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[ne.jsxs("div",{className:"flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.18em] text-cyan-400/80 uppercase",children:[ne.jsx(k_,{className:"h-3.5 w-3.5 text-[#00f5d4]"}),ne.jsx("span",{children:"MULTIPATH RF DISTURBANCE"})]}),ne.jsxs("span",{className:"font-mono-tech text-[10px] text-slate-400",children:["WIN ",(ze==null?void 0:ze.window_sec)??1.5,"s"]})]}),ne.jsxs("div",{className:"mb-2.5 flex items-baseline justify-between",children:[ne.jsxs("div",{className:`font-display text-3xl font-black tracking-tight ${Pt?"text-[#ff2a6d]":"text-[#00f5d4]"}`,children:[$.toFixed(1),ne.jsx("span",{className:"ml-0.5 text-base font-semibold",children:"%"})]}),ne.jsxs("div",{className:"text-right font-mono-tech text-[10px] text-slate-400",children:[ne.jsxs("div",{children:["σ:"," ",ne.jsxs("span",{className:"text-slate-200",children:[((ze==null?void 0:ze.weighted_std_dev)??0).toFixed(2)," dBm"]})]}),ne.jsxs("div",{children:["|dRSSI/dt|:"," ",ne.jsxs("span",{className:"text-slate-200",children:[((ze==null?void 0:ze.max_drssi_dt)??0).toFixed(1)," dB/s"]})]})]})]}),ne.jsxs("div",{className:"relative mb-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-900",children:[ne.jsx("div",{className:`h-full transition-all duration-100 ${Pt?"bg-gradient-to-r from-[#00f5d4] via-amber-400 to-[#ff2a6d]":"bg-gradient-to-r from-cyan-600 to-[#00f5d4]"}`,style:{width:`${Math.min(100,$)}%`}}),ne.jsx("div",{className:"absolute bottom-0 top-0 w-0.5 bg-white shadow-[0_0_6px_#fff]",style:{left:`${Math.min(99,Se)}%`},title:`Trigger Threshold: ${Se}%`})]}),ne.jsxs("button",{type:"button",disabled:T||u!=="connected",onClick:tt,className:`relative mb-3 flex w-full items-center justify-center gap-2 overflow-hidden rounded border px-3 py-2 font-mono-tech text-xs font-bold tracking-wider transition ${T?"border-amber-400/60 bg-amber-950/40 text-amber-200":u!=="connected"?"cursor-not-allowed border-slate-700 bg-slate-900/50 text-slate-500":"border-[#00f5d4]/50 bg-[#00f5d4]/10 text-[#00f5d4] hover:border-[#00f5d4] hover:bg-[#00f5d4]/20"}`,children:[T&&ne.jsx("div",{className:"absolute inset-y-0 left-0 bg-amber-400/20 transition-all duration-100",style:{width:`${N}%`}}),ne.jsx(G_,{className:"relative z-10 h-3.5 w-3.5"}),ne.jsx("span",{className:"relative z-10",children:T?`CAPTURING BASELINE... ${Math.round(N)}%`:"CALIBRATE STATIC ROOM (3s)"})]}),ne.jsxs("div",{children:[ne.jsxs("div",{className:"mb-1 flex items-center justify-between font-mono-tech text-[10px]",children:[ne.jsxs("span",{className:"flex items-center gap-1 text-slate-300",children:[ne.jsx(q_,{className:"h-3 w-3 text-cyan-400"}),"SENSITIVITY (",y,"%)"]}),ne.jsxs("span",{className:"text-slate-400",children:["BASE ",b.calibrated?`${b.mean}%`:"AUTO"," · TRIG"," ",ne.jsxs("span",{className:"text-[#ff709d]",children:[Se.toFixed(1),"%"]})]})]}),ne.jsx("input",{type:"range",min:1,max:100,value:y,onChange:pe=>_(Number(pe.target.value)),"aria-label":"Motion Sensitivity",className:"h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-[#00f5d4]"})]})]}),ne.jsx(oT,{samples:M,apLabel:Ve?`${Ve.ssid} (${Ve.bssid})`:"AWAITING AP TELEMETRY",currentRssi:Ve?Ve.rssi_dbm:null,disturbance:$,threshold:Se,isAlert:Pt})]}),ne.jsxs("aside",{className:"pointer-events-auto absolute bottom-5 right-5 top-20 z-20 hidden w-[300px] flex-col overflow-hidden rounded-lg border border-cyan-500/20 bg-[#070d18]/88 backdrop-blur-md lg:flex",children:[ne.jsxs("div",{className:"flex items-center justify-between border-b border-cyan-500/15 px-3.5 py-2.5",children:[ne.jsxs("div",{children:[ne.jsx("div",{className:"font-mono-tech text-[10px] tracking-[0.18em] text-cyan-400/80 uppercase",children:"DETECTED RF BEACONS"}),ne.jsxs("div",{className:"font-mono-tech text-[11px] text-slate-400",children:[ve.length," BSSIDs · RAY-TRACE ANCHORS"]})]}),ne.jsxs("span",{className:"rounded border border-cyan-500/25 bg-cyan-950/50 px-2 py-0.5 font-mono-tech text-[10px] text-[#00f5d4]",children:["CH ",(Ve==null?void 0:Ve.channel)??"--"]})]}),ne.jsxs("div",{className:"flex-1 space-y-1.5 overflow-y-auto p-2.5",children:[ve.length===0&&ne.jsx("div",{className:"py-12 text-center font-mono-tech text-xs text-slate-500",children:"Waiting for 10 Hz WLAN scan telemetry..."}),ve.map(pe=>{const Ie=(Ve==null?void 0:Ve.bssid)===pe.bssid,Ee=Pt&&(pe.disturbance||0)>=Se*.65;return ne.jsxs("button",{type:"button",onClick:()=>j(pe.bssid),className:`w-full rounded-md border p-2 text-left transition ${Ee?"border-[#ff2a6d]/70 bg-[#2a0717]/75":Ie?"border-[#00f5d4]/65 bg-cyan-950/45":"border-cyan-500/15 bg-[#040a14]/75 hover:border-cyan-400/40"}`,children:[ne.jsxs("div",{className:"flex items-center justify-between gap-2",children:[ne.jsxs("span",{className:"truncate text-xs font-bold tracking-wide text-slate-100",children:[pe.ssid,pe.connected&&ne.jsx("span",{className:"ml-1.5 rounded bg-[#00f5d4]/20 px-1 py-0.5 font-mono-tech text-[9px] text-[#00f5d4]",children:"LINKED"})]}),ne.jsxs("span",{className:`font-mono-tech text-xs font-bold ${Ee?"text-[#ff2a6d]":"text-[#00f5d4]"}`,children:[pe.rssi_dbm," dBm"]})]}),ne.jsxs("div",{className:"mt-1 flex items-center justify-between font-mono-tech text-[10px] text-slate-400",children:[ne.jsx("span",{children:pe.bssid}),ne.jsxs("span",{children:["CH ",pe.channel||"?"," · ",pe.link_quality,"% LQ"]})]}),ne.jsx("div",{className:"mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-900",children:ne.jsx("div",{className:`h-full transition-all duration-100 ${Ee?"bg-[#ff2a6d]":"bg-cyan-400/80"}`,style:{width:`${Math.min(100,pe.disturbance||0)}%`}})})]},pe.bssid)})]})]})]}),re&&ne.jsxs("div",{className:"pointer-events-none absolute bottom-5 left-6 right-6 z-20 flex items-end justify-between",children:[ne.jsxs("div",{className:"rounded-lg border border-cyan-500/25 bg-[#050b16]/75 px-4 py-2.5 backdrop-blur-md",children:[ne.jsxs("div",{className:"font-mono-tech text-[10px] tracking-[0.2em] text-cyan-400/80",children:["PRIMARY RF CARRIER // ",(Ve==null?void 0:Ve.ssid)||"SCANNING"," (",(Ve==null?void 0:Ve.bssid)||"--",")"]}),ne.jsxs("div",{className:"mt-0.5 flex items-baseline gap-4 font-mono-tech",children:[ne.jsx("span",{className:"text-lg font-bold text-[#00f5d4]",children:Ve?`${Ve.rssi_dbm} dBm`:"-- dBm"}),ne.jsxs("span",{className:`text-sm font-semibold ${Pt?"text-[#ff2a6d]":"text-slate-300"}`,children:["DISTURBANCE ",$.toFixed(1),"%"]}),ne.jsxs("span",{className:"text-xs text-slate-400",children:[ve.length," BEACONS · ",((be=m==null?void 0:m.tick_hz)==null?void 0:be.toFixed(1))??"10.0"," Hz"]})]})]}),ne.jsxs("div",{className:"hidden rounded border border-cyan-500/20 bg-[#050b16]/65 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.2em] text-slate-400 backdrop-blur-md sm:block",children:["GUID ",(Me==null?void 0:Me.guid)||"a7faa865-bce2-4c10-8b46-9523293ff3e5"]})]})]})}U_.createRoot(document.getElementById("root")).render(ne.jsx(b_.StrictMode,{children:ne.jsx(lT,{})}));
